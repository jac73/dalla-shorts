// Draw the app's video lesson screen (LessonVideoIntro) with a lesson's own title and text, for the outro.
// Usage: node tools/lesson-screen.js <out dir> "<title>" "<hook text, math in $…$>" <m:ss>
//   Writes screen-poster.png and screen-playing.png (900×1805, the video area is transparent) and prints
//   where the video goes, in % of the screen. The bottom bar comes from assets/app-screens/lesson-video-poster.png.
const path = require('path');
const { chromium } = require('playwright');
const katex = require('katex');
const [out, title, hook, len] = process.argv.slice(2);
if (!len) { console.error('usage: node tools/lesson-screen.js <out dir> "<title>" "<hook text>" <m:ss>'); process.exit(1); }
const root = path.resolve(__dirname, '..'), u = p => 'file://' + path.join(root, p);
const math = s => s.replace(/\$([^$]+)\$/g, (_, x) => `<span dir="ltr" style="display:inline-block">${katex.renderToString(x, { throwOnError: false })}</span>`);
const html = `<!DOCTYPE html><html dir="rtl"><head><meta charset="utf-8"><link rel="stylesheet" href="${u('node_modules/katex/dist/katex.min.css')}"><style>
@font-face{font-family:Taj;src:url(${u('assets/fonts/Tajawal-Regular.ttf')})}
@font-face{font-family:Cai;font-weight:700;src:url(${u('node_modules/@fontsource/cairo/files/cairo-arabic-700-normal.woff2')})}
@font-face{font-family:CaiL;font-weight:700;src:url(${u('node_modules/@fontsource/cairo/files/cairo-latin-700-normal.woff2')})}
*{margin:0;box-sizing:border-box}html,body{width:900px;height:1805px;background:transparent;overflow:hidden}
#top{position:absolute;inset:0 0 auto 0;background:#f7f7fa}
#h{display:flex;align-items:center;min-height:110px;padding-left:46px}#h svg{flex:none;width:110px;padding:33px}
#h b{font:700 39px/1.35 Cai,CaiL;color:#1a1b20;margin-right:9px}
#d{font:32.3px/1.6 Taj;color:#5a5c68;padding:0 46px 18px}#d .katex{font-size:1em}
#v{position:absolute;box-shadow:0 0 0 2000px #f7f7fa;border-radius:46px}
#clip{position:absolute;left:0;top:0;width:900px;height:1582px;overflow:hidden}
#t{position:absolute;left:28px;top:34px;background:#4a5266;color:#fff;font:700 27px/62px CaiL;border-radius:18px;padding:0 20px}
#p{position:absolute;left:50%;top:50%;width:174px;height:174px;margin:-87px;border-radius:50%;background:#a8c7ff;display:flex;align-items:center;justify-content:center}
#b{position:absolute;left:0;top:1582px;width:900px;height:223px;background:url(${u('assets/app-screens/lesson-video-poster.png')}) 0 -1582px/900px 1805px}
#pr{position:absolute;left:0;bottom:0;height:8px;width:12%;background:#a8c7ff}
</style></head><body><div id="clip"><div id="v"><i id="pr"></i><div id="t">${len}</div><div id="p"><svg width="60" height="64" viewBox="0 0 60 64"><path d="M10 8 L52 32 L10 56Z" fill="#00296b" stroke="#00296b" stroke-width="7" stroke-linejoin="round"/></svg></div></div>
<div id="top"><div id="h"><svg viewBox="0 0 44 44"><path d="M8 8L36 36M36 8L8 36" stroke="#44474f" stroke-width="5.5"/></svg><b>${title}</b></div><div id="d">${math(hook)}</div></div></div><div id="b"></div></body></html>`;
(async () => {
  const fs = require('fs'), tmp = path.join(path.resolve(out), '.screen.html'); fs.writeFileSync(tmp, html);
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  try {
    const p = await b.newPage({ viewport: { width: 900, height: 1805 } }); await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    const r = await p.evaluate(() => { const y0 = document.getElementById('top').offsetHeight + 14, h = 1552 - y0, w = h * 9 / 16, v = document.getElementById('v'); Object.assign(v.style, { top: y0 + 'px', height: h + 'px', width: w + 'px', left: (900 - w) / 2 + 'px' }); v.style.overflow = 'hidden'; return { left: (900 - w) / 9, top: y0 / 18.05, width: w / 9, height: h / 18.05 }; });
    r.left /= 2; await p.evaluate(() => { document.getElementById('pr').style.display = 'none'; });
    await p.screenshot({ path: path.join(out, 'screen-poster.png'), omitBackground: true });
    await p.evaluate(() => { document.getElementById('pr').style.display = 'block'; ['t', 'p'].forEach(i => { document.getElementById(i).style.display = 'none'; }); });
    await p.screenshot({ path: path.join(out, 'screen-playing.png'), omitBackground: true });
    console.log(Object.entries(r).map(([k, v]) => `${k}:${v.toFixed(2)}%`).join(';'));
  } finally { await b.close(); fs.unlinkSync(tmp); }
})();
