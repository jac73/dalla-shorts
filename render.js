// Usage: node render.js <scene.html> <out.mp4> [fps]   |   node render.js <scene.html> <out_prefix> --preview t1,t2,...
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');

const argv = process.argv.slice(2);
const pi = argv.indexOf('--preview');
const flag = pi >= 0 ? '--preview' : null, list = pi >= 0 ? argv[pi + 1] : null;
const [page_, out, fpsArg] = argv.filter((a, i) => pi < 0 || (i !== pi && i !== pi + 1));
const FPS = +(fpsArg || 30);
const W = 1080, H = 1920;

function sfxLib(dir) {
  // tiny synthesized sound effects (no external assets needed)
  const defs = {
    pop: 'sine=f=880:d=0.12,volume=0.55,afade=t=out:st=0.02:d=0.10',
    tick: 'sine=f=1500:d=0.06,volume=0.35,afade=t=out:st=0.01:d=0.05',
    ding: 'sine=f=1320:d=0.7,volume=0.4,afade=t=out:st=0.05:d=0.65',
    whoosh: 'anoisesrc=d=0.35:c=pink:a=0.5,highpass=f=600,lowpass=f=4000,afade=t=in:d=0.15,afade=t=out:st=0.15:d=0.2',
  };
  for (const [k, f] of Object.entries(defs)) {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', f, '-ar', '44100', '-ac', '2', path.join(dir, k + '.wav')]);
  }
}

(async () => {
  // set CHROMIUM_PATH to use an already-installed Chromium instead of 'npx playwright install'
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.addInitScript(() => { window.__RENDER__ = true; });
  await page.goto('file://' + path.resolve(page_));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const DUR = await page.evaluate(() => window.DUR);

  if (flag === '--preview') {
    for (const t of list.split(',').map(Number)) {
      await page.evaluate(t => renderAt(t), t);
      await page.screenshot({ path: `${out}_${t}.png` });
    }
    await browser.close(); return;
  }

  const tmp = fs.mkdtempSync(path.join(process.env.FRAMES_TMP || os.tmpdir(), 'frames-'));
  const N = Math.round(DUR * FPS);
  for (let i = 0; i < N; i++) {
    await page.evaluate(t => renderAt(t), i / FPS);
    await page.screenshot({ path: path.join(tmp, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
    if (i % 150 === 0) console.log(`frame ${i}/${N}`);
  }
  const sfx = await page.evaluate(() => window.SFX.filter(s => s.s !== 'none'));
  // optional voiceover: window.VOICE = { src: 'voice.wav' (relative to the scene), t: start time, db: gain }
  const voice = await page.evaluate(() => window.VOICE || null);
  await browser.close();

  // audio: voiceover (if any) + sfx cues
  sfxLib(tmp);
  const args = ['-y', '-loglevel', 'error', '-f', 'lavfi', '-t', String(DUR), '-i', 'anullsrc=r=44100:cl=stereo'];
  sfx.forEach(s => args.push('-i', path.join(tmp, s.s + '.wav')));
  const sfxDb = voice ? (voice.sfxDb ?? -2) : 8;
  const parts = sfx.map((s, i) => `[${i + 1}]adelay=${Math.round(s.t * 1000)}|${Math.round(s.t * 1000)},volume=${sfxDb}dB[a${i}]`);
  const ins = sfx.map((_, i) => `[a${i}]`);
  if (voice) {
    args.push('-i', path.resolve(path.dirname(page_), voice.src));
    const ms = Math.round((voice.t || 0) * 1000);
    parts.push(`[${sfx.length + 1}]aresample=44100,aformat=channel_layouts=stereo,adelay=${ms}|${ms},volume=${voice.db || 0}dB[v]`);
    ins.push('[v]');
  }
  const post = voice ? ',loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100' : '';
  const mix = `[0]${ins.join('')}amix=inputs=${ins.length + 1}:normalize=0${post},atrim=0:${DUR}[aout]`;
  args.push('-filter_complex', [...parts, mix].join(';'), '-map', '[aout]', path.join(tmp, 'audio.wav'));
  execFileSync('ffmpeg', args);

  fs.mkdirSync(path.dirname(out), { recursive: true });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, '%05d.jpg'),
    '-i', path.join(tmp, 'audio.wav'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium',
    '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', '-shortest', out]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('wrote', out);
})();
