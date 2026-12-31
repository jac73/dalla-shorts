// node --test tools/studio.test.mjs
// A pretend studio (HTTP) and a throwaway git repository: nothing real is
// touched. Needs git, curl and ffmpeg.

import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, beforeEach, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { folderProblems, postProblems, sceneProblems, scriptProblems, videoProblems } from './studio_checks.mjs';
import { keptRanges } from './tighten.mjs';

// ---------------------------------------------------------------------------
// The checks
// ---------------------------------------------------------------------------

const post = { caption: 'تمرين المتتاليات فالباك #باك #رياضيات #دالة', first_comment: 'اكتب «رابط» 👇' };
const good = { title: 'المتتاليات', hook: 'خزنة', script: Array(45).fill('كلمة').join(' '), ...post };
const says = (problems, text) => assert.ok(problems.some((p) => p.includes(text)), `${text} not in ${JSON.stringify(problems)}`);

test('a good script passes', () => {
  assert.deepEqual(scriptProblems(good, 'viral'), []);
  assert.deepEqual(scriptProblems({ ...good, script: Array(200).fill('كلمة').join(' ') }, 'lesson'), []);
});

test('a script is words only, of the right length', () => {
  says(scriptProblems({ ...good, script: `${good.script} u_n + 1 = 5` }, 'viral'), 'u _ n + 1 = 5');
  says(scriptProblems({ ...good, script: 'قصير بزاف' }, 'viral'), '2 words');
  says(scriptProblems({ ...good, script: Array(200).fill('كلمة').join(' ') }, 'viral'), '200 words');
  says(scriptProblems({ ...good, script: `${good.script} #باك` }, 'viral'), 'hashtag');
  says(scriptProblems({ ...good, title: ' ' }, 'viral'), '"title"');
});

test('«رابط»: in the first comment, and not in a shareable caption', () => {
  says(postProblems({ ...post, caption: `رابط ${post.caption}` }, 'viral'), 'first_comment');
  assert.deepEqual(postProblems({ ...post, caption: `اكتب رابط ${post.caption}` }, 'lesson'), []);
  says(postProblems({ ...post, first_comment: '' }, 'viral'), '«رابط»');
  says(postProblems({ ...post, caption: 'بلا هاشتاغ' }, 'viral'), '0 hashtags');
  says(postProblems({ ...post, caption: `${'كلمة '.repeat(50)} #باك #رياضيات #دالة` }, 'viral'), 'one short sentence');
});

test('a video is a phone video with a voice, light enough to send', () => {
  const info = (video, format) => ({
    streams: [{ codec_type: 'video', codec_name: 'h264', pix_fmt: 'yuv420p', width: 1080, height: 1920, ...video }, { codec_type: 'audio', codec_name: 'aac' }],
    format: { duration: '24.5', size: '8000000', ...format },
  });
  assert.deepEqual(videoProblems(info(), 'viral'), []);
  says(videoProblems(info({ width: 1920, height: 1080 }), 'viral'), '1920×1080');
  says(videoProblems(info({}, { duration: '133' }), 'viral'), '133.0 s');
  assert.deepEqual(videoProblems(info({}, { duration: '133' }), 'lesson'), []);
  says(videoProblems(info({}, { size: '60000000' }), 'viral'), '60 MB');
  says(videoProblems({ streams: [info().streams[0]], format: info().format }, 'viral'), 'AAC');
});

test('the two rules of CLAUDE.md, and APP_END for a lesson', () => {
  assert.deepEqual(sceneProblems({ 'index.html': '<div>' }, 'viral'), []);
  says(sceneProblems({ 'index.html': '<div id="hdr">' }, 'viral'), 'header strip');
  says(sceneProblems({ 'index.html': 'تابع دالة باش' }, 'viral'), 'old footer');
  says(sceneProblems({ 'index.html': '' }, 'viral'), 'missing');
  says(sceneProblems({ 'index.html': '<div>' }, 'lesson'), 'APP_END');
  assert.deepEqual(sceneProblems({ 'index.html': 'const APP_END = 98.5;' }, 'lesson'), []);
});

test('a reel number is used once', () => {
  const taken = ['reels/24-bac-league', 'reels/25-birthday'];
  assert.deepEqual(folderProblems('reels/26-calc-limit', { kind: 'viral', taken }), []);
  assert.deepEqual(folderProblems('reels/25-birthday', { kind: 'viral', taken }), []);
  says(folderProblems('reels/25-calc-limit', { kind: 'viral', taken }), 'taken by reels/25-birthday');
  says(folderProblems('reels/birthday', { kind: 'viral', taken }), 'must look like');
  says(folderProblems('lessons/x', { kind: 'lesson', lesson: { id: 'mt_func_l6' } }), 'lessons/mt_func_l6');
});

test('pauses: the long ones shortened, the edges trimmed', () => {
  const total = (ranges) => +ranges.reduce((sum, [a, b]) => sum + b - a, 0).toFixed(3);
  assert.deepEqual(keptRanges([[5, 5.25]], 10), [[0, 10]]);
  // 1.3 s becomes 0.3 + 35 % of 1.
  assert.equal(total(keptRanges([[5, 6.3]], 10)), 9.35);
  assert.equal(total(keptRanges([[0, 1], [9, 10]], 10)), 8.25);
});

// ---------------------------------------------------------------------------
// The whole path, against a pretend studio
// ---------------------------------------------------------------------------

const here = dirname(fileURLToPath(import.meta.url));
const TOKEN = 'ab'.repeat(32);
let dir, server, api, asked, answers, received;

before(async () => {
  server = createServer((request, response) => {
    const chunks = [];
    request.on('data', (chunk) => chunks.push(chunk)).on('end', () => {
      const body = Buffer.concat(chunks);
      if (request.method === 'PUT') {
        received.push([request.url, request.headers['content-type'], body.length]);
        return response.end('{}');
      }
      if (request.method === 'GET') return response.end(readFileSync(join(dir, 'sound.wav')));
      const call = JSON.parse(body);
      asked.push(call);
      const answer = answers[call.action];
      const reply = (typeof answer === 'function' ? answer(call) : answer) ?? { ok: true };
      response.statusCode = reply.error ? (reply.error === 'token' ? 403 : 409) : 200;
      response.end(JSON.stringify(reply));
    });
  }).listen(0, '127.0.0.1');
  await new Promise((done) => server.once('listening', done));
  api = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const work = () => join(dir, 'work');
const write = (name, text) => {
  mkdirSync(dirname(join(work(), name)), { recursive: true });
  writeFileSync(join(work(), name), text);
};
const commit = (message) => {
  git(work(), 'add', '-A');
  git(work(), 'commit', '-qm', message);
};
const log = (ref) => git(join(dir, 'origin.git'), 'log', '--format=%s', '--no-merges', ref).split('\n').sort();
const actions = () => asked.map((call) => call.action);

/** Runs the tool in the work copy. */
const studio = (...args) => new Promise((done) => {
  const child = spawn('node', [join(work(), 'tools/studio.mjs'), ...args], {
    cwd: work(),
    env: { ...process.env, STUDIO_API: `${api}/studio`, STUDIO_STATE: join(dir, 'job.json'), STUDIO_WAIT: '0' },
  });
  let out = '';
  child.stdout.on('data', (text) => out += text);
  child.stderr.on('data', (text) => out += text);
  child.on('close', (code) => done({ code, out }));
});

beforeEach(() => {
  if (dir) rmSync(dir, { recursive: true, force: true });
  dir = mkdtempSync(join(tmpdir(), 'studio-'));
  asked = [];
  received = [];
  answers = {};
  execFileSync('git', ['init', '-q', '--bare', '-b', 'main', join(dir, 'origin.git')]);
  execFileSync('git', ['clone', '-q', join(dir, 'origin.git'), work()], { stdio: 'ignore' });
  git(work(), 'config', 'user.email', 'test@example.com');
  git(work(), 'config', 'user.name', 'test');
  git(work(), 'checkout', '-q', '-b', 'main');
  for (const tool of ['studio.mjs', 'studio_checks.mjs', 'tighten.mjs']) {
    mkdirSync(join(work(), 'tools'), { recursive: true });
    cpSync(join(here, tool), join(work(), 'tools', tool));
  }
  write('reels/24-bac-league/script.md', 'x');
  write('list.md', 'one\n');
  commit('main so far');
  git(work(), 'push', '-q', 'origin', 'main');
});
after(() => rmSync(dir, { recursive: true, force: true }));

/** A published reel, still on its own branch. */
function published(code, folder, change = () => {}) {
  git(work(), 'checkout', '-q', '-b', `claude/studio-${code}`, 'main');
  write(`${folder}/script.md`, 'done');
  change();
  commit(`reel ${folder}`);
  git(work(), 'push', '-q', 'origin', `claude/studio-${code}`);
  git(work(), 'checkout', '-q', 'main');
  return { code, folder, branch: `claude/studio-${code}` };
}
const open = (brief) => {
  answers.brief = { job: 'aa11bb22', to_merge: [], other_folders: [], ...brief };
  return studio('open', 'job=aa11bb22', `token=${TOKEN}`);
};

test('a script: from the message to the owner', async () => {
  const reel = published('00000001', 'reels/25-birthday');
  const opened = await open({ stage: 'script', kind: 'viral', to_merge: [reel], other_folders: ['reels/26-calc-limit'] });
  assert.equal(opened.code, 0, opened.out);
  assert.ok(!opened.out.includes(TOKEN));
  assert.deepEqual([asked[0].job, asked[0].token], ['aa11bb22', TOKEN]);

  const started = await studio('start');
  assert.equal(started.code, 0, started.out);
  assert.match(started.out, /next free number: 27/);
  // The published reel is in main now, and the studio knows.
  assert.deepEqual(log('main'), ['main so far', 'reel reels/25-birthday']);
  assert.deepEqual(asked.find((c) => c.action === 'merged').data, { codes: ['00000001'] });

  write('../data.json', JSON.stringify({ ...good, folder: 'reels/27-point-999', seconds: 24 }));
  assert.match((await studio('script', '../data.json')).out, /script\.md is missing/);
  write('reels/27-point-999/script.md', 'النص');
  assert.match((await studio('script', '../data.json')).out, /Commit first/);
  assert.ok(!actions().includes('script'));
  commit('reel 27, script');
  const handed = await studio('script', '../data.json');
  assert.equal(handed.code, 0, handed.out);
  const { data } = asked.at(-1);
  assert.equal(data.branch, 'claude/studio-aa11bb22');
  assert.equal(data.folder, 'reels/27-point-999');
  assert.equal(data.script, good.script);
  assert.ok(log('claude/studio-aa11bb22').includes('reel 27, script'));
  assert.ok(!log('main').includes('reel 27, script'));
  // The key never enters the repository, which is public.
  assert.throws(() => git(work(), 'grep', '-q', TOKEN, 'HEAD'));
});

test('main closed to this run: the work goes on, and nothing is said to be merged', async () => {
  writeFileSync(join(dir, 'origin.git/hooks/update'), '#!/bin/sh\n[ "$1" = refs/heads/main ] && echo "not allowed" && exit 1\nexit 0\n', { mode: 0o755 });
  const reel = published('00000001', 'reels/25-birthday');
  await open({ stage: 'script', kind: 'viral', to_merge: [reel] });
  const started = await studio('start');
  assert.equal(started.code, 0, started.out);
  assert.match(started.out, /main was left as it is/);
  assert.ok(!actions().includes('merged'));
  assert.deepEqual(log('main'), ['main so far']);
  assert.ok(existsSync(join(work(), 'reels/25-birthday')));
});

test('two reels that touched the same list: the run is told what to do', async () => {
  const reel = published('00000001', 'reels/25-birthday', () => write('list.md', 'one\ntwo\n'));
  write('list.md', 'one\nthree\n');
  commit('another line');
  git(work(), 'push', '-q', 'origin', 'main');
  await open({ stage: 'script', kind: 'viral', to_merge: [reel] });
  const stopped = await studio('start');
  assert.equal(stopped.code, 1);
  assert.match(stopped.out, /stopped on: list\.md[\s\S]*keep both sides/);
  assert.match((await studio('start')).out, /merge in progress/);
  write('list.md', 'one\ntwo\nthree\n');
  git(work(), 'add', '-A');
  git(work(), 'commit', '-q', '--no-edit');
  assert.equal((await studio('start')).code, 0);
});

const makeVideo = (name, seconds, size = '1080x1920') =>
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', `color=c=navy:s=${size}:r=5:d=${seconds}`, '-f', 'lavfi', '-i', `sine=d=${seconds}`,
    '-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', name]);

test('a film: the voice comes in, the video and its cover go out', async () => {
  git(work(), 'checkout', '-q', '-b', 'claude/studio-aa11bb22', 'main');
  write('reels/25-birthday/script.md', 'النص');
  commit('reel 25, script');
  git(work(), 'push', '-q', 'origin', 'claude/studio-aa11bb22');
  git(work(), 'checkout', '-q', 'main');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=d=4', '-af', "volume=enable='between(t,1,3)':volume=0", join(dir, 'sound.wav')]);
  await open({
    stage: 'film', kind: 'viral', folder: 'reels/25-birthday', branch: 'claude/studio-aa11bb22', ...post,
    voice: { source: 'gemini', seconds: 4, path: 'aa11bb22/voice-1.wav', url: `${api}/voice.wav` },
  });
  assert.equal((await studio('start')).code, 0);
  const voiced = await studio('voice');
  assert.equal(voiced.code, 0, voiced.out);
  // 4 s, its 2 s pause down to 0.895 s, then 1.18 times faster.
  assert.match(voiced.out, /voice\.flac: 2\.5 s \(voice-raw\.flac: 4\.0 s/);

  write('reels/25-birthday/index.html', '<div id="hdr">');
  mkdirSync(join(work(), 'renders'), { recursive: true });
  const video = join(work(), 'renders/25-birthday_15s.mp4'), cover = join(work(), 'reels/25-birthday/cover.png');
  makeVideo(video, 15);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', video, '-frames:v', '1', cover]);
  commit('reel 25');
  answers.upload = { video: { path: 'aa11bb22/1-video.mp4', url: `${api}/up/video` }, cover: { path: 'aa11bb22/1-cover.png', url: `${api}/up/cover` } };
  assert.match((await studio('video', video, cover)).out, /header strip/);
  assert.deepEqual(received, []);
  write('reels/25-birthday/index.html', '<div>');
  commit('reel 25, no strip');
  const handed = await studio('video', video, cover);
  assert.equal(handed.code, 0, handed.out);
  assert.deepEqual(received.map(([url, type]) => [url, type]), [['/up/video', 'video/mp4'], ['/up/cover', 'image/png']]);
  assert.ok(received.every(([, , size]) => size > 100));
  assert.deepEqual(asked.at(-1).data, {
    video_path: 'aa11bb22/1-video.mp4', cover_path: 'aa11bb22/1-cover.png', seconds: 15, folder: 'reels/25-birthday', branch: 'claude/studio-aa11bb22',
  });
});

test('a lesson goes to main, then waits for the app', async () => {
  git(work(), 'checkout', '-q', '-b', 'claude/studio-aa11bb22', 'main');
  write('lessons/mt_func_l6/script.md', 'درس');
  commit('lesson mt_func_l6');
  git(work(), 'push', '-q', 'origin', 'claude/studio-aa11bb22');
  git(work(), 'checkout', '-q', 'main');
  await open({
    stage: 'release', kind: 'lesson', lesson: { id: 'mt_func_l6' }, folder: 'lessons/mt_func_l6', branch: 'claude/studio-aa11bb22',
    other_streams: [{ id: 'es_func_l6' }],
  });
  assert.match((await studio('release', '--share', 'es_other')).out, /Not among other_streams/);
  assert.deepEqual(log('main'), ['main so far']);
  answers.released = { error: 'not_yet' };
  const waiting = await studio('release', '--share', 'es_func_l6');
  assert.equal(waiting.code, 2, waiting.out);
  assert.ok(log('main').includes('lesson mt_func_l6'));
  answers.released = { ok: true };
  assert.equal((await studio('release', '--share', 'es_func_l6', '--note', 'نفس الدرس')).code, 0);
  assert.deepEqual(asked.at(-1).data, { shares: ['es_func_l6'], note: 'نفس الدرس' });
});

test('the owner stopped this step: the run stops too', async () => {
  answers.brief = { error: 'token' };
  const { code, out } = await studio('open', 'job=aa11bb22', `token=${TOKEN}`);
  assert.equal(code, 3);
  assert.match(out, /Stop here/);
  assert.ok(!existsSync(join(dir, 'job.json')));
});

test('a failure is told in words', async () => {
  await open({ stage: 'script', kind: 'viral' });
  assert.equal((await studio('fail')).code, 1);
  assert.equal((await studio('fail', 'لم أجد الدرس')).code, 0);
  assert.deepEqual(asked.at(-1).data, { error: 'لم أجد الدرس' });
});
