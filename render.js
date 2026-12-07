// Usage: node render.js <scene.html> <out.mp4> [fps]   |   node render.js <scene.html> <out_prefix> --preview t1,t2,...
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');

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

  const tmp = fs.mkdtempSync('/tmp/claude-0/s/625635936060/scratchpad/frames-');
  const N = Math.round(DUR * FPS);
  for (let i = 0; i < N; i++) {
    await page.evaluate(t => renderAt(t), i / FPS);
    await page.screenshot({ path: path.join(tmp, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
    if (i % 150 === 0) console.log(`frame ${i}/${N}`);
  }
  const sfx = await page.evaluate(() => window.SFX.filter(s => s.s !== 'none'));
  const voiceRel = await page.evaluate(() => window.VOICE || null);
  const voice = voiceRel ? path.resolve(path.dirname(page_), voiceRel) : null;
  await browser.close();

  // audio: mix sfx cues
  sfxLib(tmp);
  const args = ['-y', '-loglevel', 'error', '-f', 'lavfi', '-t', String(DUR), '-i', 'anullsrc=r=44100:cl=stereo'];
  sfx.forEach(s => args.push('-i', path.join(tmp, s.s + '.wav')));
  const parts = sfx.map((s, i) => `[${i + 1}]adelay=${Math.round(s.t * 1000)}|${Math.round(s.t * 1000)}[a${i}]`);
  let fc;
  if (voice) {
    // voiceover on top; sound effects ducked so the voice stays clear
    args.push('-i', voice);
    const vi = sfx.length + 1;
    fc = [...parts,
      `[0]${sfx.map((_, i) => `[a${i}]`).join('')}amix=inputs=${sfx.length + 1}:normalize=0,volume=-4dB[fx]`,
      `[${vi}]aresample=44100,aformat=channel_layouts=stereo,volume=1.0[v]`,
      `[v][fx]amix=inputs=2:normalize=0:duration=longest,atrim=0:${DUR},alimiter=limit=0.95[aout]`].join(';');
  } else {
    fc = [...parts, `[0]${sfx.map((_, i) => `[a${i}]`).join('')}amix=inputs=${sfx.length + 1}:normalize=0,volume=8dB,atrim=0:${DUR}[aout]`].join(';');
  }
  args.push('-filter_complex', fc, '-map', '[aout]', path.join(tmp, 'audio.wav'));
  execFileSync('ffmpeg', args);

  fs.mkdirSync(path.dirname(out), { recursive: true });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, '%05d.jpg'),
    '-i', path.join(tmp, 'audio.wav'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium',
    '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', '-shortest', out]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('wrote', out);
})();
