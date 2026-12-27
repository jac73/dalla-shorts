// node store/google-play-1.7.0/make.js → the 8 phone screenshots (1080×1920 PNG)
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(__dirname, 'index.html'));
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  for (const id of await p.$$eval('.s', e => e.map(x => x.id))) await p.locator(`[id="${id}"]`).screenshot({ path: path.join(__dirname, id + '.png') });
  await b.close();
})();
