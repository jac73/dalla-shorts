import assert from 'node:assert/strict';
import { test } from 'node:test';
import { appEnd, lessonVideos, versionOf } from './publish_app.mjs';

test('finds one video per lesson and ignores other files', () => {
  assert.deepEqual(lessonVideos(['mt_func_l2_91s.mp4', 'mt_func_l1_102s.mp4', '.DS_Store', 'preview_1.png']), [
    { id: 'mt_func_l1', name: 'mt_func_l1_102s.mp4' },
    { id: 'mt_func_l2', name: 'mt_func_l2_91s.mp4' },
  ]);
  assert.throws(() => lessonVideos(['mt_func_l1_102s.mp4', 'mt_func_l1_99s.mp4']), /Two videos for mt_func_l1/);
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
