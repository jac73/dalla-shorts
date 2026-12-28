// CHROMIUM_PATH=/opt/pw-browsers/chromium node posts/01-exam-simulation/make.js [slide numbers] → 1080×1350 PNGs, in posting order
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const only = process.argv.slice(2).map(Number);
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + path.join(__dirname, 'index.html'));
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const over = await p.$$eval('h1,h2,p,.bar,.hw,.r,.kw,.fr', e => e.filter(x => x.scrollWidth > x.clientWidth + 1).map(x => x.closest('.s').id + ': ' + x.textContent.trim().slice(0, 40)));
  if (over.length) console.log('text too wide:\n' + over.join('\n'));
  const all = await p.$$('.s');
  for (let i = 0; i < all.length; i++) if (!only.length || only.includes(i + 1)) await all[i].screenshot({ path: path.join(__dirname, await all[i].getAttribute('data-f') + '.png') });
  await b.close();
})();
