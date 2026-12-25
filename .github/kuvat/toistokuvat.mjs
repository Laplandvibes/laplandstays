// Toistuuko sama kuva samalla sivulla ja latautuuko jokainen kuva: node toistokuvat.mjs <osoite> (kielet KIELET, oletus fi,en,ja)
import { chromium } from 'playwright-core';
const U = process.argv[2].replace(/\/+$/, ''), K = (process.env.KIELET || 'fi,en,ja').split(','), t0 = Date.now();
const kartta = await (await fetch(U + '/sitemap.xml')).text(); const KAIKKI = ['fi', 'de', 'ja', 'es', 'br', 'cn', 'kr', 'fr', 'it', 'nl', 'sv'];
const kieli = (p) => { const s = p.split('/')[1]; return KAIKKI.includes(s) ? s : 'en'; };
const polut = [...kartta.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).filter((p) => K.includes(kieli(p)));
const b = await chromium.launch({ channel: 'chrome' }); const c = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US' });
await c.route('**/*', (r) => { const u = r.request().url(); return /\.(woff2?|mp4|webm)(\?|$)/.test(u) || /google|gstatic|adtr|travelpayouts|getyourguide/.test(u) ? r.abort() : r.continue(); });
await c.addInitScript(() => { try { localStorage.setItem('lv_qa', '1'); localStorage.setItem('laplandstays_newsletter_popup', JSON.stringify({ dismissed: Date.now() })); } catch {} });
const toisto = new Map(), rikki = new Map(); let n = 0; const vika = [], jono = [...polut];
await Promise.all(Array.from({ length: 6 }, async () => { const s = await c.newPage(); while (jono.length) { const p = jono.shift(); try {
  await s.goto(U + p, { waitUntil: 'domcontentloaded', timeout: 45000 }); await s.waitForSelector('h1', { timeout: 30000 });
  await s.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } }); await s.evaluate(async () => { const k = [...document.querySelectorAll('img')]; k.forEach((i) => { i.loading = 'eager'; }); await Promise.race([Promise.all(k.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })))), new Promise((r) => setTimeout(r, 15000))]); });
  const o = await s.evaluate(() => [...document.querySelectorAll('img')].map((i) => { const r = i.getBoundingClientRect(); const u = (i.currentSrc || i.src).split('?')[0]; return { u, nimi: u.split('/').pop().replace(/\.(avif|webp|jpe?g|png)$/i, '').replace(/-(400|768|800|1200|1920|2560|puhelin)$/, ''), w: Math.round(r.width), ok: i.complete && i.naturalWidth > 0, logo: /partners|logo|brandi|flag|lippu|icons?\//i.test(u) || u.startsWith('data:') || /\.svg$/.test(u) }; }).filter((x) => x.w > 40));
  n++; const l = {}; for (const x of o) { if (!x.ok) { if (!rikki.has(x.u)) rikki.set(x.u, new Set()); rikki.get(x.u).add(p); } if (!x.logo) (l[x.nimi] ||= []).push(x); }
  for (const [k, v] of Object.entries(l)) if (v.length > 1) { const a = `${k} x${v.length}`; if (!toisto.has(a)) toisto.set(a, new Set()); toisto.get(a).add(p); }
} catch (e) { vika.push(p + ' ' + String(e).split('\n')[0].slice(0, 100)); } } await s.close(); }));
await b.close(); console.log(`TOISTOKUVAT ${n}/${polut.length} sivua (${K.join(', ')}), toistuvia ${toisto.size}, rikki ${rikki.size}, virheitä ${vika.length}, ${Math.round((Date.now() - t0) / 1000)} s`);
[...toisto].sort((x, y) => y[1].size - x[1].size).slice(0, 80).forEach(([k, v]) => console.log(`  toisto ${v.size} sivua | ${k} | ${[...v].slice(0, 4).join(', ')}`));
[...rikki].slice(0, 40).forEach(([k, v]) => console.log(`  rikki ${v.size} sivua | ${k} | ${[...v].slice(0, 3).join(', ')}`)); vika.slice(0, 8).forEach((v) => console.log('  !', v));
