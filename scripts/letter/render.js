const { chromium } = require('playwright');
(async () => { const [mode, ...ts] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1100, height: 640 } });
  await p.goto('file://' + __dirname + '/paper.html'); await p.evaluate(() => window.ready);
  const c = await p.$('#c');
  if (mode === 'keys') for (const t of ts) { await p.evaluate(t => render(+t), t); await c.screenshot({ path: `k-${t}.png` }); }
  else { require('fs').mkdirSync('fr', { recursive: true }); const fps = +ts[0]; const n = await p.evaluate(() => DUR) * fps;
    for (let i = 0; i < n; i++) { await p.evaluate(t => render(t), i / fps); await c.screenshot({ path: `fr/f${String(i).padStart(4,'0')}.png`, omitBackground: true }); } }
  await b.close(); })();
