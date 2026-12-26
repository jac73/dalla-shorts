// Puts the lesson videos in the Dalla app.
//
//   node tools/publish_app.mjs              every new or changed lesson video
//   node tools/publish_app.mjs --out dir    only make the files (a dry run)
//   … <lesson_id> <lesson_id>              only these lessons
//
// For each renders/lessons/<lesson_id>_<len>s.mp4: cut the YouTube end card
// (APP_END in lessons/<lesson_id>/index.html), shrink to 720p, make the
// picture shown before Play from cover.png, upload both to Cloudflare R2 and
// register the video. The app shows it at once, no release needed.
//
// Runs in GitHub Actions (app-lesson-videos.yml), which proves who it is with
// GitHub's own token: there is no key to keep in this public repository.
// Unchanged videos are skipped, so running it again is safe.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const REGISTER = 'https://mxipaxeckzmlhwmmldvt.supabase.co/functions/v1/lesson-videos';
const AUDIENCE = 'dalla-lesson-videos';
// Change the number to make every video again (new size or quality).
const RECIPE = 'v1';

/** renders/lessons file names → one entry per lesson. */
export function lessonVideos(names, only = []) {
  const found = new Map();
  for (const name of names) {
    const match = /^([a-z0-9_]+)_\d+s\.mp4$/.exec(name);
    if (!match) continue;
    const [, id] = match;
    if (found.has(id)) {
      throw new Error(`Two videos for ${id}: ${found.get(id)} and ${name}. Delete the old one.`);
    }
    found.set(id, name);
  }
  const missing = only.filter((id) => !found.has(id));
  if (missing.length) throw new Error(`No video in renders/lessons for ${missing.join(', ')}`);
  return [...found].sort().map(([id, name]) => ({ id, name })).filter(({ id }) => !only.length || only.includes(id));
}

/** Where the app's version ends: just before the YouTube end card. */
export function appEnd(sceneHtml) {
  const match = /\bAPP_END\s*=\s*([\d.]+)/.exec(sceneHtml);
  if (!match) throw new Error('APP_END is missing');
  return Number(match[1]);
}

export const versionOf = (...parts) =>
  parts.reduce((hash, part) => hash.update(part), createHash('sha256')).digest('hex').slice(0, 12);

const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: ['ignore', 'inherit', 'inherit'] });

function make(source, cover, end, dir) {
  mkdirSync(dir, { recursive: true });
  const video = join(dir, 'video.mp4');
  const poster = join(dir, 'poster.jpg');
  ffmpeg('-i', source, '-t', `${end}`, '-vf', 'scale=720:-2', '-c:v', 'libx264',
    '-preset', 'slow', '-crf', '26', '-profile:v', 'main', '-pix_fmt', 'yuv420p',
    // A key frame at least every 5 s, so a 10 s skip lands quickly.
    '-g', '150', '-c:a', 'aac', '-b:a', '64k', '-ac', '1',
    // The index first, so playback starts before the download ends.
    '-movflags', '+faststart', video);
  const picture = existsSync(cover) ? ['-i', cover] : ['-ss', '3', '-i', source];
  ffmpeg(...picture, '-frames:v', '1', '-vf', 'scale=720:-2', '-q:v', '5', poster);
  const { streams: [{ width, height }], format } = JSON.parse(execFileSync('ffprobe', ['-v', 'error',
    '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', video]));
  return {
    video, poster, width, height,
    duration_ms: Math.round(Number(format.duration) * 1000),
    bytes: statSync(video).size,
  };
}

/** A fresh GitHub token for each step: one lasts only a few minutes. */
async function githubToken() {
  const { ACTIONS_ID_TOKEN_REQUEST_URL: url, ACTIONS_ID_TOKEN_REQUEST_TOKEN: key } = process.env;
  if (!url) throw new Error('Run this in the "App lesson videos" workflow, or use --out.');
  const response = await fetch(`${url}&audience=${AUDIENCE}`, { headers: { authorization: `Bearer ${key}` } });
  if (!response.ok) throw new Error(`GitHub token: ${response.status}`);
  return (await response.json()).value;
}

async function send(url, options) {
  const response = await fetch(url, {
    ...options,
    headers: { ...options.headers, authorization: `Bearer ${await githubToken()}` },
  });
  const text = await response.text();
  if (!response.ok) throw new Error(`${options.method} ${new URL(url).pathname}: ${response.status} ${text.slice(0, 200)}`);
  return text;
}
const register = async (body) => JSON.parse(await send(REGISTER, {
  method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body),
}));

/** Reads the video back like a phone does, so a broken one never goes live. */
export async function playable(url, bytes, { get = fetch, tries = 10, pause = 15_000 } = {}) {
  let seen;
  for (let left = tries; left > 0; left--) {
    try {
      const response = await get(url, { headers: { range: 'bytes=0-99' } });
      const range = response.headers.get('content-range');
      const type = response.headers.get('content-type');
      await response.arrayBuffer();
      if (response.status === 206 && range === `bytes 0-99/${bytes}` && type === 'video/mp4') return;
      seen = `${response.status} ${range} ${type}`;
    } catch (error) {
      seen = error.message;
    }
    if (left > 1) await new Promise((done) => setTimeout(done, pause));
  }
  throw new Error(`The uploaded video doesn't play: ${seen}`);
}

async function main() {
  const at = process.argv.indexOf('--out');
  const out = at > 0 ? process.argv[at + 1] : null;
  const only = process.argv.slice(2).filter((arg, i, args) => arg !== '--out' && args[i - 1] !== '--out');
  const plan = out ? { versions: {} } : await register({ action: 'plan' });
  if (!out && !plan.base_url) throw new Error('No video host yet: set lesson_video_settings.base_url (dalla, docs/lesson_videos.md).');

  const failed = [];
  for (const { id, name } of lessonVideos(readdirSync('renders/lessons'), only)) {
    try {
      const source = join('renders/lessons', name);
      const cover = join('lessons', id, 'cover.png');
      const end = appEnd(readFileSync(join('lessons', id, 'index.html'), 'utf8'));
      const version = versionOf(RECIPE, `${end}`, readFileSync(source), existsSync(cover) ? readFileSync(cover) : '');
      if (plan.versions[id] === version) {
        console.log(`${id}: already in the app`);
        continue;
      }
      const dir = join(out ?? mkdtempSync(join(tmpdir(), 'dalla-app-')), id);
      const { video, poster, ...facts } = make(source, cover, end, dir);
      console.log(`${id}: ${(facts.bytes / 1e6).toFixed(1)} MB, ${facts.duration_ms / 1000} s, ${facts.width}×${facts.height}`);
      if (out) continue;
      const folder = `${plan.base_url}/lessons/${id}/${version}`;
      await send(`${folder}/video.mp4`, { method: 'PUT', body: readFileSync(video) });
      await send(`${folder}/poster.jpg`, { method: 'PUT', body: readFileSync(poster) });
      await playable(`${folder}/video.mp4`, facts.bytes);
      await register({ action: 'register', lesson_id: id, version, ...facts });
      console.log(`${id}: in the app`);
    } catch (error) {
      failed.push(id);
      console.error(`::error::${id}: ${error.message}`);
    }
  }
  if (failed.length) process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
