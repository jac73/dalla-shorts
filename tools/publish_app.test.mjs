import assert from 'node:assert/strict';
import { test } from 'node:test';
import { appEnd, lessonVideos, playable, versionOf } from './publish_app.mjs';

test('finds one video per lesson and ignores other files', () => {
  assert.deepEqual(lessonVideos(['mt_func_l2_91s.mp4', 'mt_func_l1_102s.mp4', '.DS_Store', 'preview_1.png']), [
    { id: 'mt_func_l1', name: 'mt_func_l1_102s.mp4' },
    { id: 'mt_func_l2', name: 'mt_func_l2_91s.mp4' },
  ]);
  assert.throws(() => lessonVideos(['mt_func_l1_102s.mp4', 'mt_func_l1_99s.mp4']), /Two videos for mt_func_l1/);
});

test('can be limited to the lessons named', () => {
  const names = ['mt_func_l1_102s.mp4', 'mt_seq_l4_119s.mp4'];
  assert.deepEqual(lessonVideos(names, ['mt_seq_l4']), [{ id: 'mt_seq_l4', name: 'mt_seq_l4_119s.mp4' }]);
  assert.throws(() => lessonVideos(names, ['mt_seq_l9']), /No video in renders\/lessons for mt_seq_l9/);
});

test('reads where the app version ends', () => {
  assert.equal(appEnd('const VOICE_END = 96.82, APP_END = 98.5, DUR = 102.5;'), 98.5);
  assert.throws(() => appEnd('const DUR = 90;'), /APP_END is missing/);
});

test('a change in the video, cover or cut makes a new version', () => {
  const version = versionOf('v1', '98.5', Buffer.from('video'), Buffer.from('cover'));
  assert.match(version, /^[0-9a-f]{12}$/);
  assert.equal(version, versionOf('v1', '98.5', Buffer.from('video'), Buffer.from('cover')));
  assert.notEqual(version, versionOf('v1', '98', Buffer.from('video'), Buffer.from('cover')));
});

test('only registers a video that reads back whole', async () => {
  const reply = (status, range) => async (_, { headers }) => {
    assert.equal(headers.range, 'bytes=0-99');
    return new Response('x', { status, headers: { 'content-range': range, 'content-type': 'video/mp4' } });
  };
  const quick = { tries: 2, pause: 0 };
  await playable('https://v.test/a', 500, { get: reply(206, 'bytes 0-99/500'), ...quick });
  await assert.rejects(playable('https://v.test/a', 500, { get: reply(206, 'bytes 0-99/499'), ...quick }), /doesn't play/);
  await assert.rejects(playable('https://v.test/a', 500, { get: reply(404, 'none'), ...quick }), /404/);
  // A new address can take a moment to answer.
  let calls = 0;
  const late = async (...args) => (++calls === 1 ? Promise.reject(new Error('tls')) : reply(206, 'bytes 0-99/500')(...args));
  await playable('https://v.test/a', 500, { get: late, ...quick });
  assert.equal(calls, 2);
});
