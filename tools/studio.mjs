// The errands of a reel made from the owner's Telegram bot: what to do, the
// approved voice, handing in the script and the video. Used by a Claude run that
// nobody watches (.claude/skills/reel-studio); the whole path is in jac73/dalla,
// docs/reel_studio.md.
//
//   node tools/studio.mjs open job=<code> token=<token>   what there is to do
//   node tools/studio.mjs start                 the reel's branch, up to date with main
//   node tools/studio.mjs voice [--speed 1.18]  the approved voice, in the reel's folder
//   node tools/studio.mjs script <data.json>    check the script and hand it in
//   node tools/studio.mjs video <video.mp4> <cover.png> [data.json]
//   node tools/studio.mjs release [--share id,id] [--note "…"]
//   node tools/studio.mjs fail "<why, in simple Arabic>"
//
// Exit codes: 1 something to fix, 2 not yet (run it again), 3 the key is
// refused: the owner stopped or restarted this step, so leave everything as it is.
//
// The key works for this one step only. It stays in ~/.cache, never in this
// public repository. Nothing is handed in before it is committed and pushed.

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, extname, join } from 'node:path';
import { folderProblems, postProblems, sceneProblems, scriptProblems, videoProblems } from './studio_checks.mjs';
import { tighten } from './tighten.mjs';

const API = process.env.STUDIO_API ?? 'https://mxipaxeckzmlhwmmldvt.supabase.co/functions/v1/reel-studio';
const STATE = process.env.STUDIO_STATE ?? join(homedir(), '.cache/dalla-studio/job.json');

class Stop extends Error {
  constructor(message, code = 1) {
    super(message);
    this.code = code;
  }
}

// ---------------------------------------------------------------------------
// The studio (Edge Function reel-studio). curl, because it follows the cloud
// session's proxy by itself.
// ---------------------------------------------------------------------------

const job = () => {
  if (!existsSync(STATE)) throw new Stop('No open job: node tools/studio.mjs open job=… token=…');
  return JSON.parse(readFileSync(STATE, 'utf8'));
};

const REFUSED = {
  not_waiting: 'The reel is no longer waiting for this: it was already handed in, or the owner moved on. Stop here.',
  missing_file: 'The files did not arrive. Run the same command again.',
  path: 'The studio refused the file\'s place. Run the same command again.',
  script: 'The studio refused the script: empty, or over 3000 characters.',
};

/** [quiet]: errors that are an answer, not a failure. */
function call(action, data = {}, { quiet = [], who = job() } = {}) {
  const { status, stdout, stderr } = spawnSync('curl', [
    '-sS', '--max-time', '150', '--retry', '3', '--retry-delay', '5', '-H', 'content-type: application/json',
    '--data-binary', '@-', '-w', '\n%{http_code}', API,
  ], { input: JSON.stringify({ job: who.code, token: who.token, action, data }), encoding: 'utf8' });
  const cut = stdout.lastIndexOf('\n');
  const code = +stdout.slice(cut + 1);
  let answer = null;
  try {
    answer = JSON.parse(stdout.slice(0, cut));
  } catch { /* not ours */ }
  if (status !== 0 || !answer) {
    throw new Stop(`The studio can't be reached (${stderr.trim() || `HTTP ${code}`}). If a proxy refused it, this cloud environment must allow ${new URL(API).host}.`);
  }
  if (answer.error === 'token') throw new Stop('The key is refused: the owner stopped or restarted this step. Stop here and change nothing.', 3);
  if (answer.error && !quiet.includes(answer.error)) throw new Stop(REFUSED[answer.error] ?? `The studio answered: ${answer.error}`);
  return answer;
}

function send(file, url, type) {
  const { status, stdout, stderr } = spawnSync('curl', ['-sS', '--fail-with-body', '--max-time', '600', '--retry', '3', '-X', 'PUT', '-H', `content-type: ${type}`, '-T', file, url], { encoding: 'utf8' });
  if (status !== 0) throw new Stop(`${file} was not sent: ${stderr.trim()} ${stdout.trim()}`.slice(0, 400));
}

// ---------------------------------------------------------------------------
// Git: one branch per reel, claude/studio-<code>
// ---------------------------------------------------------------------------

const run = (...args) => spawnSync('git', args, { encoding: 'utf8' });
function git(...args) {
  const { status, stdout, stderr } = run(...args);
  if (status !== 0) throw new Stop(`git ${args[0]}: ${stderr.trim() || stdout.trim()}`);
  return stdout.trim();
}
const has = (ref) => run('rev-parse', '--verify', '-q', `${ref}^{commit}`).status === 0;
const inHead = (ref) => run('merge-base', '--is-ancestor', ref, 'HEAD').status === 0;
const branchOf = ({ branch, job: code }) => branch ?? `claude/studio-${code}`;

/** Pushes, or says why not. A network hiccup is tried again. */
function push(...refs) {
  for (let i = 0; ; i++) {
    const { status, stderr } = run('push', '-q', 'origin', ...refs);
    if (status === 0) return null;
    if (i === 3 || !/timed? ?out|unable to access|early EOF|50\d|reset/i.test(stderr)) return stderr.trim();
    execFileSync('sleep', [String(3 * 2 ** i)]);
  }
}

function merge(ref) {
  if (inHead(ref)) return;
  let done = run('merge', '--no-edit', '-q', ref);
  if (/unrelated histories/.test(done.stderr)) {
    // The clone is too short to hold the common ancestor.
    git('fetch', '-q', '--unshallow', 'origin');
    done = run('merge', '--no-edit', '-q', ref);
  }
  if (done.status === 0) return;
  const files = git('diff', '--name-only', '--diff-filter=U');
  throw new Stop(files
    ? `Merging ${ref} stopped on: ${files.split('\n').join(', ')}\nTwo reels touch the same lists: keep both sides, renumber nothing, then "git add" and "git commit --no-edit", and run this command again.`
    : `git merge ${ref}: ${done.stderr.trim()}`);
}

/** The reel's branch, with main and the published reels that main lacks. */
function start(brief) {
  const branch = branchOf(brief);
  if (git('status', '--porcelain')) throw new Stop('There are uncommitted changes (or a merge in progress): finish and commit them first.');
  git('fetch', '-q', 'origin', '+refs/heads/*:refs/remotes/origin/*');
  const isNew = !has(`origin/${branch}`);
  if (git('branch', '--show-current') !== branch) git('checkout', '-q', '-B', branch, isNew ? 'origin/main' : `origin/${branch}`);
  merge('origin/main');
  const reels = (brief.to_merge ?? []).filter((reel) => has(`origin/${reel.branch}`));
  for (const reel of reels) merge(`origin/${reel.branch}`);
  // A new branch holds main and finished reels only: that is what main needs.
  if (isNew && reels.length) toMain(reels, { must: false });
  const refused = push('-u', branch);
  if (refused) throw new Stop(`git push: ${refused}`);
  return branch;
}

/** Moves main to the current commit. */
function toMain(reels, { must }) {
  const refused = push('HEAD:refs/heads/main');
  if (refused && must) {
    throw new Stop(/non-fast-forward|fetch first|stale/.test(refused)
      ? 'main moved in the meantime. Run this command again.'
      : `This run may not push to main: ${refused.slice(0, 300)}`);
  }
  if (refused) console.log(`main was left as it is (${refused.split('\n')[0].slice(0, 200)}). The published reels stay on their branches.`);
  else if (reels.length) {
    call('merged', { codes: reels.map((reel) => reel.code) });
    console.log(`In main now: ${reels.map((reel) => reel.folder).join(', ')}`);
  }
}

function pushAll(branch) {
  const left = git('status', '--porcelain');
  if (left) throw new Stop(`Commit first:\n${left}`);
  if (git('branch', '--show-current') !== branch) throw new Stop(`Work on the reel's branch: ${branch}`);
  const refused = push('-u', branch);
  if (refused) throw new Stop(`git push: ${refused}`);
}

/** Reel folders of every branch, so that no number is used twice. */
function takenFolders(brief) {
  const names = git('for-each-ref', '--format=%(refname)', 'refs/remotes/origin').split('\n').flatMap((ref) =>
    (run('ls-tree', '-d', '--name-only', ref, 'reels/').stdout ?? '').split('\n'));
  return [...new Set([...names, ...(brief.other_folders ?? [])])].filter(Boolean);
}

// ---------------------------------------------------------------------------
// The commands
// ---------------------------------------------------------------------------

const refuse = (problems) => {
  if (problems.length) throw new Stop(`Not handed in. Fix this, then run the same command again:\n- ${problems.join('\n- ')}`);
};
const readJson = (file) => {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Stop(`${file}: ${error.message}`);
  }
};
const pick = (data, fields) => Object.fromEntries(fields.filter((f) => data[f] != null).map((f) => [f, data[f]]));
const probe = (file) => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file], { encoding: 'utf8' }));
const only = (brief, stage) => {
  if (brief.stage !== stage) throw new Stop(`This is the "${brief.stage}" step, not "${stage}".`);
};

function option(args, name) {
  const i = args.indexOf(name);
  return i < 0 ? null : args.splice(i, 2)[1];
}

const commands = {
  open(...args) {
    const read = (name) => args.join(' ').match(new RegExp(`\\b${name}=([0-9a-f]+)`))?.[1];
    const who = { code: read('job'), token: read('token') };
    if (!who.code || !who.token) throw new Stop('usage: node tools/studio.mjs open job=<code> token=<token>');
    const brief = call('brief', {}, { who });
    mkdirSync(dirname(STATE), { recursive: true });
    writeFileSync(STATE, JSON.stringify(who), { mode: 0o600 });
    const { voice, ...rest } = brief;
    console.log(JSON.stringify({ ...rest, voice: voice && { source: voice.source, seconds: voice.seconds } }, null, 2));
  },

  start() {
    const brief = call('brief');
    console.log(`On ${start(brief)}, up to date.`);
    if (brief.folder) console.log(`The reel's folder: ${brief.folder}`);
    else if (brief.kind === 'viral') {
      const numbers = takenFolders(brief).map((name) => +/^reels\/(\d+)/.exec(name)?.[1]).filter(Number.isFinite);
      console.log(`The next free number: ${String(Math.max(0, ...numbers) + 1).padStart(2, '0')}`);
    }
  },

  voice(...args) {
    const brief = call('brief');
    only(brief, 'film');
    if (!brief.voice) throw new Stop('This reel has no voice yet.');
    if (!existsSync(brief.folder)) throw new Stop(`${brief.folder} is missing: run "start" first.`);
    const got = join(brief.folder, `download${extname(brief.voice.path)}`);
    const { status, stderr } = spawnSync('curl', ['-sS', '--fail', '--retry', '3', '-o', got, brief.voice.url], { encoding: 'utf8' });
    if (status !== 0) throw new Stop(`The voice was not downloaded: ${stderr.trim()}`);
    const raw = join(brief.folder, 'voice-raw.flac'), voice = join(brief.folder, 'voice.flac');
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', got, '-ac', '1', '-ar', '48000', raw]);
    rmSync(got);
    const speed = option(args, '--speed') ?? (brief.kind === 'viral' ? 1.18 : 1);
    if (+speed === 1) {
      renameSync(raw, voice);
      console.log(`${voice}: ${(+probe(voice).format.duration).toFixed(1)} s`);
    } else {
      const { before, after } = tighten(raw, voice, { speed: +speed });
      console.log(`${voice}: ${after.toFixed(1)} s (voice-raw.flac: ${before.toFixed(1)} s; pauses shortened, ×${speed})`);
    }
  },

  script(file) {
    const brief = call('brief');
    only(brief, 'script');
    const data = readJson(file);
    const folder = data.folder ?? brief.folder;
    refuse([
      ...scriptProblems(data, brief.kind),
      ...folderProblems(folder, { ...brief, taken: takenFolders(brief) }),
      ...(existsSync(join(folder ?? '', 'script.md')) ? [] : [`${folder}/script.md is missing.`]),
    ]);
    const branch = branchOf(brief);
    pushAll(branch);
    call('script', { ...pick(data, ['title', 'hook', 'script', 'notes', 'caption', 'first_comment', 'seconds']), folder, branch });
    console.log('Handed in: the owner reads it in Telegram. This step is over.');
  },

  video(video, cover, file) {
    const brief = call('brief');
    only(brief, 'film');
    const data = file ? readJson(file) : {};
    for (const path of [video, cover]) if (!path || !existsSync(path)) throw new Stop(`${path ?? 'A file'} is missing.`);
    const { folder, kind } = brief;
    const info = probe(video), picture = probe(cover).streams?.[0] ?? {};
    const scene = existsSync(join(folder, 'index.html')) ? { 'index.html': readFileSync(join(folder, 'index.html'), 'utf8') } : {};
    const renders = kind === 'lesson' ? readdirSync('renders/lessons').filter((name) => name.startsWith(`${brief.lesson.id}_`)) : [];
    refuse([
      ...videoProblems(info, kind),
      ...sceneProblems(scene, kind),
      ...postProblems({ caption: data.caption ?? brief.caption ?? '', first_comment: data.first_comment ?? brief.first_comment ?? '' }, kind),
      ...(picture.width === 1080 && picture.height === 1920 && picture.codec_name === 'png' ? [] : [`${cover} must be a PNG of 1080×1920 (tools/cover.js).`]),
      ...(kind === 'lesson' && renders.length !== 1 ? [`renders/lessons must hold one video of this lesson, not ${renders.length}: ${renders.join(', ')}`] : []),
    ]);
    const branch = branchOf(brief);
    pushAll(branch);
    const places = call('upload');
    console.log(`Sending ${(statSync(video).size / 1e6).toFixed(1)} MB…`);
    send(video, places.video.url, 'video/mp4');
    send(cover, places.cover.url, 'image/png');
    call('video', {
      ...pick(data, ['title', 'caption', 'first_comment', 'notes']),
      video_path: places.video.path, cover_path: places.cover.path,
      seconds: Math.round(+info.format.duration * 10) / 10, folder, branch,
    });
    console.log('Handed in: the owner watches it in Telegram. This step is over.');
  },

  release(...args) {
    const brief = call('brief');
    only(brief, 'release');
    const shares = (option(args, '--share') ?? '').split(',').filter(Boolean);
    const note = option(args, '--note');
    const unknown = shares.filter((id) => !(brief.other_streams ?? []).some((lesson) => lesson.id === id));
    if (unknown.length) throw new Stop(`Not among other_streams: ${unknown.join(', ')}`);
    start(brief);
    if (!inMain()) toMain(brief.to_merge ?? [], { must: true });
    // main's workflow puts the video in the app; it takes a few minutes.
    const end = Date.now() + (+(process.env.STUDIO_WAIT ?? 510)) * 1000;
    while (call('released', { shares, note }, { quiet: ['not_yet'] }).error) {
      if (Date.now() > end) throw new Stop('The app\'s workflow has not finished yet. Run this command again; after three times, look at the run of "App lesson videos" on GitHub.', 2);
      execFileSync('sleep', ['30']);
    }
    console.log('In the app. This step is over.');
  },

  fail(...why) {
    const error = why.join(' ').trim();
    if (!error) throw new Stop('Say why, in simple Arabic: the owner reads it.');
    call('failed', { error });
    console.log('The owner is told. This step is over.');
  },
};

const inMain = () => run('merge-base', '--is-ancestor', 'HEAD', 'origin/main').status === 0;

const [name, ...args] = process.argv.slice(2);
try {
  if (!Object.hasOwn(commands, name ?? '')) throw new Stop(`usage: node tools/studio.mjs ${Object.keys(commands).join(' | ')}`);
  commands[name](...args);
} catch (error) {
  if (!(error instanceof Stop)) throw error;
  console.error(error.message);
  process.exit(error.code);
}
