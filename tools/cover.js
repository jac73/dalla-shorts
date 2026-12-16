// Export a reel cover: one frame of the scene with a big title on top.
// Usage: node tools/cover.js <scene.html> <t> <out.png> "<title line 1>" ["<title line 2>"] [--top 1120]
//   Line 1 is yellow, line 2 white. The title is placed inside the 3:4 crop that Instagram's
//   profile grid shows (y 240..1680 of the 1080x1920 frame), and the caption is hidden.
// CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/cover.js reels/16-suites-scenario/index.html 2.4 \
//   reels/16-suites-scenario/cover.png "تمرين المتتاليات" "3 أسئلة… نفس الطريقة"
const path = require('path');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const ti = args.indexOf('--top');
const top = ti >= 0 ? +args.splice(ti, 2)[1] : 1120;
const [scene, t, out, l1, l2 = ''] = args;
if (!scene || !t || !out || !l1) { console.error('usage: node tools/cover.js <scene.html> <t> <out.png> "<line 1>" ["<line 2>"] [--top y]'); process.exit(1); }

(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.addInitScript(() => { window.__RENDER__ = true; });
  await page.goto('file://' + path.resolve(scene));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.evaluate(({ t, l1, l2, top }) => {
    renderAt(t);
    const cap = document.getElementById('cap'); if (cap) cap.style.visibility = 'hidden';
    const d = document.createElement('div');
    d.style.cssText = `position:absolute;left:40px;right:40px;top:${top}px;z-index:50;text-align:center;direction:rtl;font-family:Cairo,sans-serif;font-weight:900;
      background:rgba(8,16,30,.92);border:5px solid #38d6ff;border-radius:40px;padding:26px 30px 34px;box-shadow:0 30px 90px rgba(0,0,0,.7)`;
    d.innerHTML = `<div style="color:#ffd23f;font-size:118px;line-height:1.25;text-shadow:0 6px 0 rgba(0,0,0,.5)">${l1}</div>`
      + (l2 ? `<div style="color:#eaf2ff;font-size:78px;line-height:1.3;margin-top:6px">${l2}</div>` : '');
    document.getElementById('stage').appendChild(d);
  }, { t: +t, l1, l2, top });
  await page.waitForTimeout(100);
  await page.screenshot({ path: out });
  await browser.close();
  console.log('cover:', out);
})();
