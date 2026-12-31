// Usage: node render.js <scene.html[?query]> <out.mp4> [fps]   |   node render.js <scene.html> <out_prefix> --preview t1,t2,...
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
    bell: "aevalsrc='0.3*sin(2*PI*1250*t)*(0.55+0.45*sin(2*PI*26*t))*exp(-2.8*t)':d=0.9", // school bell trill (reel 07)
    notif: "aevalsrc='0.3*sin(2*PI*if(lt(t,0.07),1046,1568)*t)*exp(-6*t)':d=0.35",     // two-tone message chime (reel 07)
    thud: "aevalsrc='sin(2*PI*t*(55+110*exp(-28*t)))*exp(-11*t)':d=0.32,volume=0.3,afade=t=out:st=0.2:d=0.12", // a low kick for impacts (reel 08)
    // softer UI sounds for the 16:9 promo (reel 19)
    swoosh: 'anoisesrc=d=0.6:c=pink:a=0.5,highpass=f=250,lowpass=f=2600,afade=t=in:st=0:d=0.32:curve=qsin,afade=t=out:st=0.32:d=0.28:curve=qsin,volume=0.7',
    blip: "aevalsrc='0.32*sin(2*PI*(600*t+2400*t*t))*exp(-18*t)':d=0.2",
    click: "aevalsrc='0.45*sin(2*PI*1900*t)*exp(-120*t)+0.2*sin(2*PI*3800*t)*exp(-160*t)':d=0.06",
    chime: "aevalsrc='0.2*sin(2*PI*1046.5*t)*exp(-4*t)+0.2*gte(t,0.09)*sin(2*PI*1568*(t-0.09))*exp(-4*(t-0.09))':d=1.0",
    shimmer: "aevalsrc='0.09*(sin(2*PI*2093*t)*exp(-4*t)+gte(t,0.07)*sin(2*PI*2637*(t-0.07))*exp(-4*(t-0.07))+gte(t,0.14)*sin(2*PI*3136*(t-0.14))*exp(-4*(t-0.14))+gte(t,0.21)*sin(2*PI*4186*(t-0.21))*exp(-4*(t-0.21)))':d=1.2",
    rise: 'anoisesrc=d=1.0:c=white:a=0.3,highpass=f=1500,lowpass=f=7000,afade=t=in:st=0:d=0.95:curve=exp,afade=t=out:st=0.95:d=0.05,volume=0.6',
    coin: "aevalsrc='0.18*sin(2*PI*1975.5*t)*exp(-10*t)+0.18*gte(t,0.06)*sin(2*PI*2637*(t-0.06))*exp(-7*(t-0.06))':d=0.5",
    boom: "aevalsrc='0.7*sin(2*PI*t*(42+60*exp(-14*t)))*exp(-4.5*t)':d=0.9",
    wrong: "aevalsrc='0.22*sin(2*PI*220*t)*exp(-6*t)+0.16*gte(t,0.09)*sin(2*PI*196*(t-0.09))*exp(-6*(t-0.09))':d=0.5",
    // the train of lesson mt_seq_l5
    whistle: "aevalsrc='(0.12*sin(2*PI*740*t+2*sin(2*PI*6*t))+0.1*sin(2*PI*880*t+2*sin(2*PI*6*t))+0.08*sin(2*PI*1109*t))*min(1,t*14)*min(1,(0.75-t)*6)':d=0.75",
    chug: 'anoisesrc=d=0.2:c=pink:a=0.6,highpass=f=180,lowpass=f=1500,afade=t=in:d=0.02,afade=t=out:st=0.04:d=0.16,volume=0.8',
    // the water of lesson mt_seq_l6
    pour: "anoisesrc=d=1.6:c=pink:a=0.5,highpass=f=500,lowpass=f=3200,tremolo=f=11:d=0.35,afade=t=in:d=0.25,afade=t=out:st=1.3:d=0.3,volume=0.3",
    drop: "aevalsrc='0.4*sin(2*PI*(420*t+1500*t*t))*exp(-13*t)+0.25*gte(t,0.11)*sin(2*PI*(560*(t-0.11)+2100*(t-0.11)*(t-0.11)))*exp(-15*(t-0.11))':d=0.4",
    // the walls of lesson mt_seq_l7
    grind: 'anoisesrc=d=0.5:c=brown:a=0.9,highpass=f=70,lowpass=f=900,tremolo=f=24:d=0.6,afade=t=in:d=0.06,afade=t=out:st=0.3:d=0.2,volume=0.8',
    // the cars of reel 23
    horn: "aevalsrc='0.1*(sin(2*PI*415*t)+sin(2*PI*523*t)+0.4*sin(2*PI*830*t)+0.4*sin(2*PI*1046*t))*min(1,t*60)*min(1,(0.28-t)*25)':d=0.28",
    pass: 'anoisesrc=d=0.34:c=pink:a=0.6,highpass=f=220,lowpass=f=1700,afade=t=in:d=0.15,afade=t=out:st=0.16:d=0.18,volume=0.7',
    // the football pitch of reel 24: a referee's whistle, the crowd, a kick
    ref: "aevalsrc='0.16*(sin(2*PI*2350*t+5*sin(2*PI*42*t))+0.5*sin(2*PI*2840*t+5*sin(2*PI*42*t)))*min(1,t*60)*min(1,(0.32-t)*16)':d=0.32",
    crowd: 'anoisesrc=d=1.8:c=pink:a=0.6,highpass=f=350,lowpass=f=2100,tremolo=f=7:d=0.25,afade=t=in:d=0.25,afade=t=out:st=0.7:d=1.1,volume=0.5',
    kick: "aevalsrc='0.5*sin(2*PI*t*(90+240*exp(-45*t)))*exp(-26*t)':d=0.16",
  };
  for (const [k, f] of Object.entries(defs)) {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'lavfi', '-i', f, '-ar', '44100', '-ac', '2', path.join(dir, k + '.wav')]);
  }
}

(async () => {
  const open = async () => {
    // set CHROMIUM_PATH to use an already-installed Chromium instead of 'npx playwright install'
    const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    await page.addInitScript(() => { window.__RENDER__ = true; });
    await page.goto('file://' + path.resolve(page_));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    // optional frame size: window.SIZE = { w: 1920, h: 1080 } (unit compilations); default 1080×1920
    const size = await page.evaluate(() => window.SIZE || null);
    if (size) await page.setViewportSize({ width: size.w, height: size.h });
    return [browser, page];
  };
  const [browser, page] = await open();
  const DUR = await page.evaluate(() => window.DUR);

  if (flag === '--preview') {
    for (const t of list.split(',').map(Number)) {
      await page.evaluate(t => renderAt(t), t);
      await page.screenshot({ path: `${out}_${t}.png` });
    }
    await browser.close(); return;
  }

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dalla-frames-'));
  const N = Math.round(DUR * FPS);
  // JOBS=4 draws the frames in 4 browsers at once (each frame depends only on its time); default 1
  const JOBS = Math.max(1, +(process.env.JOBS || 1));
  let done = 0;
  await Promise.all(Array.from({ length: JOBS }, async (_, j) => {
    const [b, p] = j ? await open() : [null, page];
    for (let i = Math.floor(N * j / JOBS); i < Math.floor(N * (j + 1) / JOBS); i++) {
      await p.evaluate(t => renderAt(t), i / FPS);
      await p.screenshot({ path: path.join(tmp, String(i).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
      if (done++ % 150 === 0) console.log(`frame ${done}/${N}`);
    }
    if (b) await b.close();
  }));
  const sfx = await page.evaluate(() => window.SFX.filter(s => s.s !== 'none'));
  // optional voiceover: window.VOICE = { src: 'voice.flac' (relative to the scene), t: 0, db: 0 }, window.SFX_GAIN = dB
  // older scenes: VOICE as a plain path (reel 11), SFX_GAIN as '1dB' (reel 11), or VOICE.sfxDb (reels 12 and 03)
  let voice = await page.evaluate(() => window.VOICE || null);
  if (typeof voice === 'string') voice = { src: voice };
  const sfxGain = parseFloat(await page.evaluate(() => window.SFX_GAIN ?? (window.VOICE && window.VOICE.sfxDb) ?? 8));
  // window.LOUDNORM = false keeps the sfx at SFX_GAIN (title cards spliced between voiced videos)
  const norm = await page.evaluate(() => window.LOUDNORM !== false);
  await browser.close();

  // audio: mix sfx cues (+ voiceover), then normalise loudness for social platforms
  sfxLib(tmp);
  const args = ['-y', '-loglevel', 'error', '-f', 'lavfi', '-t', String(DUR), '-i', 'anullsrc=r=44100:cl=stereo'];
  sfx.forEach(s => args.push('-i', path.join(tmp, s.s + '.wav')));
  const parts = sfx.map((s, i) => `[${i + 1}]adelay=${Math.round(s.t * 1000)}|${Math.round(s.t * 1000)}[a${i}]`);
  parts.push(`[0]${sfx.map((_, i) => `[a${i}]`).join('')}amix=inputs=${sfx.length + 1}:normalize=0,volume=${sfxGain}dB[sfx]`);
  let bus = '[sfx]';
  if (voice) {
    const vi = sfx.length + 1, ms = Math.round((voice.t || 0) * 1000);
    args.push('-i', path.resolve(path.dirname(page_), voice.src));
    parts.push(`[${vi}]aresample=44100,aformat=channel_layouts=stereo,adelay=${ms}|${ms},volume=${voice.db || 0}dB[vo]`, `[vo][sfx]amix=inputs=2:normalize=0:duration=longest[mix]`);
    bus = '[mix]';
  }
  parts.push(`${bus}apad,atrim=0:${DUR}${norm ? ',loudnorm=I=-14:TP=-1.5:LRA=11' : ''},aresample=44100${norm ? ',alimiter=limit=0.8:level=false' : ''}[aout]`);
  args.push('-filter_complex', parts.join(';'), '-map', '[aout]', path.join(tmp, 'audio.wav'));
  execFileSync('ffmpeg', args);

  fs.mkdirSync(path.dirname(out), { recursive: true });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(tmp, '%05d.jpg'),
    '-i', path.join(tmp, 'audio.wav'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium',
    '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', '-shortest', out]);
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('wrote', out);
})();
