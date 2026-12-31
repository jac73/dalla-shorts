// Makes a voiceover livelier: long pauses shortened, then played a little
// faster at the same pitch. The owner asked for it on reels 22, 23 and 24, so it
// is the default for shareable reels.
//
//   node tools/tighten.mjs <voice-raw.flac> <voice.flac> [--speed 1.18] [--pause 0.3]
//
// A pause longer than --pause keeps that length plus 35 % of the rest. The
// start is cut to 0.05 s and the end to 0.2 s of silence.

import { execFileSync, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const RATE = 48000;
const REST = 0.35;

/** [start, end] of what is kept, in seconds, from the pauses of the recording. */
export function keptRanges(pauses, total, pause = 0.3) {
  const kept = [];
  let from = 0;
  for (const [a, b] of pauses) {
    const start = a <= 0.01, end = b >= total - 0.01;
    const length = b - a;
    const keep = start ? 0.05 : end ? 0.2 : pause + REST * (length - pause);
    if (length <= keep) continue;
    const head = start ? 0 : end ? keep : keep / 2;
    if (a + head > from) kept.push([from, a + head]);
    from = b - (keep - head);
    if (end) from = total;
  }
  if (from < total) kept.push([from, total]);
  return kept;
}

const ffmpeg = (args, input) =>
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { input, maxBuffer: 1 << 30, stdio: ['pipe', 'pipe', 'inherit'] });

export function pausesOf(file, pause) {
  const { stderr } = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', `silencedetect=noise=-35dB:d=${pause}`, '-f', 'null', '-'], { encoding: 'utf8' });
  const times = (name) => [...stderr.matchAll(new RegExp(`silence_${name}: (-?[\\d.]+)`, 'g'))].map((m) => Math.max(0, +m[1]));
  const ends = times('end');
  return times('start').map((start, i) => [start, ends[i] ?? Infinity]);
}

/** Writes [to] and returns the seconds before and after. */
export function tighten(from, to, { speed = 1.18, pause = 0.3 } = {}) {
  const sound = ffmpeg(['-i', from, '-ac', '1', '-ar', String(RATE), '-f', 's16le', '-']);
  const total = sound.length / 2 / RATE;
  const pauses = pausesOf(from, pause).map(([a, b]) => [a, Math.min(b, total)]);
  const at = (seconds) => 2 * Math.round(seconds * RATE);
  const kept = Buffer.concat(keptRanges(pauses, total, pause).map(([a, b]) => sound.subarray(at(a), at(b))));
  ffmpeg(['-f', 's16le', '-ar', String(RATE), '-ac', '1', '-i', '-', '-af', `atempo=${speed}`, to], kept);
  return { before: total, after: kept.length / 2 / RATE / speed };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const option = (name, fallback) => {
    const i = args.indexOf(name);
    return i < 0 ? fallback : +args.splice(i, 2)[1];
  };
  const options = { speed: option('--speed', 1.18), pause: option('--pause', 0.3) };
  if (args.length !== 2) {
    console.error('usage: node tools/tighten.mjs <in> <out.flac> [--speed 1.18] [--pause 0.3]');
    process.exit(1);
  }
  const { before, after } = tighten(...args, options);
  console.log(`${before.toFixed(1)} s → ${after.toFixed(1)} s`);
}
