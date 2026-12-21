// Join a unit's lesson videos into one 16:9 YouTube video (1920×1080, 30 fps).
// Usage: CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/compile_unit.js compilations/mt_func/index.html [--thumb]
//   --thumb: only the thumbnail (and the panels), no video.
//
// The scene (window.UNIT) lists the lessons, where each one is cut (its APP_END, so the
// lesson's own end card is left out) and the frame around them. This tool:
//   1. screenshots one still frame per lesson (roadmap + "في هذا الدرس" + app badge, the video window transparent);
//   2. renders the animated parts with render.js: the intro, a card before lessons 2..n, the outro (app footer);
//   3. lays each lesson video (scaled 0.55) into its frame;
//   4. joins everything with 0.5 s cross-fades and a progress bar along the bottom;
//   5. writes the YouTube thumbnail and the chapter list (for the description).
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');

const sceneArg = process.argv[2];
if (!sceneArg) { console.error('usage: node tools/compile_unit.js <compilations/<unit>/index.html>'); process.exit(1); }
const ROOT = path.resolve(__dirname, '..');
const scene = path.resolve(sceneArg), sceneDir = path.dirname(scene);
const url = q => 'file://' + scene + '?' + q;
const ff = args => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' });
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim();
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const lessonVideo = id => {
  const f = fs.readdirSync(path.join(ROOT, 'renders/lessons')).find(n => n.startsWith(id + '_') && n.endsWith('.mp4'));
  if (!f) throw new Error('no render for ' + id);
  return path.join(ROOT, 'renders/lessons', f);
};

(async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dalla-unit-'));
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await page.addInitScript(() => { window.__RENDER__ = true; });
  const open = async q => { await page.goto(url(q)); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(250); };

  await open('part=panel&i=1');
  const U = await page.evaluate(() => window.UNIT), HOLE = await page.evaluate(() => window.HOLE), X = U.xfade;
  const N = U.lessons.length;

  // 1. one still frame per lesson
  for (let k = 1; k <= N; k++) {
    await open(`part=panel&i=${k}`);
    await page.evaluate(() => renderAt(0));
    await page.screenshot({ path: path.join(tmp, `panel_${k}.png`), omitBackground: true });
  }
  // the thumbnail: one frame of each lesson, fanned out
  fs.mkdirSync(path.join(sceneDir, 'thumb'), { recursive: true });
  U.lessons.forEach((l, k) => ff(['-ss', String(l.thumb), '-i', lessonVideo(l.id), '-frames:v', '1', '-vf', 'scale=540:960', '-q:v', '3', path.join(sceneDir, 'thumb', `l${k + 1}.jpg`)]));
  await open('part=thumb');
  await page.evaluate(() => renderAt(0));
  await page.screenshot({ path: path.join(tmp, 'thumb.png') });
  ff(['-i', path.join(tmp, 'thumb.png'), '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', path.join(sceneDir, 'thumbnail.jpg')]);
  await browser.close();
  console.log('panels and thumbnail done');
  if (process.argv.includes('--thumb')) { fs.rmSync(tmp, { recursive: true, force: true }); return; }

  // 2. the animated parts (render.js reads window.SIZE and window.LOUDNORM from the scene)
  const part = (q, out) => execFileSync('node', [path.join(ROOT, 'render.js'), scene + '?' + q, out, '30'], { stdio: 'inherit', env: process.env });
  part('part=intro', path.join(tmp, 'intro.mp4'));
  for (let k = 2; k <= N; k++) part(`part=card&i=${k}`, path.join(tmp, `card_${k}.mp4`));
  part('part=outro', path.join(tmp, 'outro.mp4'));

  // 3. each lesson in its frame
  const W = Math.round(HOLE.w / 2) * 2, H = Math.round(HOLE.h / 2) * 2;
  U.lessons.forEach((l, k) => {
    const c = l.cut;
    ff(['-f', 'lavfi', '-i', 'color=c=0x0b1626:s=1920x1080:r=30', '-i', lessonVideo(l.id), '-loop', '1', '-i', path.join(tmp, `panel_${k + 1}.png`),
      '-filter_complex',
      `[1:v]trim=0:${c},setpts=PTS-STARTPTS,scale=${W}:${H}:flags=lanczos,fps=30[v];[0:v][v]overlay=${HOLE.x}:${HOLE.y}:shortest=1[b];` +
      `[b][2:v]overlay=0:0:shortest=1,format=yuv420p[o];` +
      `[1:a]atrim=0:${c},asetpts=PTS-STARTPTS,afade=t=out:st=${(c - .3).toFixed(2)}:d=0.3,aresample=44100,aformat=channel_layouts=stereo[a]`,
      '-map', '[o]', '-map', '[a]', '-t', String(c), '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-c:a', 'aac', '-b:a', '192k',
      path.join(tmp, `lesson_${k + 1}.mp4`)]);
    console.log('lesson', k + 1, 'framed');
  });

  // 4. join: intro, L1, card 2, L2, …, card n, Ln, outro
  const segs = [{ f: 'intro.mp4', chapter: 1 }];   // chapter 1 starts at 0:00 (YouTube needs it)
  for (let k = 1; k <= N; k++) { if (k > 1) segs.push({ f: `card_${k}.mp4`, chapter: k }); segs.push({ f: `lesson_${k}.mp4` }); }
  segs.push({ f: 'outro.mp4' });
  segs.forEach(s => { s.d = dur(path.join(tmp, s.f)); });
  let t = 0; segs.forEach((s, i) => { s.start = i ? t - X : 0; t = s.start + s.d; });
  const TOTAL = t;
  const inputs = segs.flatMap(s => ['-i', path.join(tmp, s.f)]);
  const fc = [];
  segs.forEach((_, i) => { fc.push(`[${i}:v]settb=AVTB,fps=30,format=yuv420p[v${i}]`, `[${i}:a]aresample=44100,aformat=channel_layouts=stereo[a${i}]`); });
  let vprev = 'v0', aprev = 'a0';
  segs.slice(1).forEach((s, j) => {
    const i = j + 1;
    fc.push(`[${vprev}][v${i}]xfade=transition=fade:duration=${X}:offset=${s.start.toFixed(3)}[x${i}]`, `[${aprev}][a${i}]acrossfade=d=${X}:c1=tri:c2=tri[y${i}]`);
    vprev = `x${i}`; aprev = `y${i}`;
  });
  fc.push(`color=c=0x38d6ff:s=1920x8:r=30[bar]`, `[${vprev}]drawbox=x=0:y=1072:w=1920:h=8:color=white@0.08:t=fill[vb]`,
    `[vb][bar]overlay=x='-overlay_w+overlay_w*t/${TOTAL.toFixed(3)}':y=1072:eval=frame:shortest=1[vout]`);
  const out = path.join(ROOT, `${U.out}_${Math.floor(TOTAL)}s.mp4`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  ff([...inputs, '-filter_complex', fc.join(';'), '-map', '[vout]', '-map', `[${aprev}]`, '-c:v', 'libx264', '-crf', '20', '-preset', 'medium',
    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out]);

  // 5. YouTube chapters (the first at 0:00, each at least 10 s, so the short outro stays in the last lesson's chapter)
  const ch = segs.filter(s => s.chapter).map(s => `${mmss(s.start)} الدرس ${s.chapter}: ${U.lessons[s.chapter - 1].full}`);
  fs.writeFileSync(path.join(sceneDir, 'chapters.txt'), ch.join('\n') + '\n');
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(ch.join('\n'));
  console.log('wrote', path.relative(ROOT, out), TOTAL.toFixed(2) + ' s');
})();
