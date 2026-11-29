const { chromium } = require('playwright');
(async () => { const [mode, ...ts] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1100, height: 460 } });
  await p.goto('file://' + __dirname + '/book.html'); await p.evaluate(() => window.ready);
  const st = await p.$('#stage');
  const shot = async (t, path) => { await p.evaluate(t => render(t), t); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); await st.screenshot({ path, omitBackground: true }); };
  if (mode === 'keys') for (const t of ts) await shot(+t, `k-${t}.png`);
  else { require('fs').mkdirSync('fr', { recursive: true }); const fps = +ts[0]; const n = Math.round(await p.evaluate(() => DUR) * fps);
    for (let i = 0; i < n; i++) await shot(i / fps, `fr/f${String(i).padStart(4, '0')}.png`); }
  console.log('DUR', await p.evaluate(() => DUR));
  await b.close(); })();
