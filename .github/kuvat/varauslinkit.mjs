// Varauslinkit, mainokset ja verkoston linkit: elävä sivu ja esikatselu sivu sivulta. node varauslinkit.mjs <esikatselu> [kieliprefiksit pilkuin]
// Kerää selaimessa piirtyneet kumppanilinkit (rel=sponsored) ja vertaa niitä. Päivämäärät jätetään pois, koska ne lasketaan tästä päivästä.
import { chromium } from 'playwright-core';
const U = process.argv[2].replace(/\/+$/, ''), OMA = 'https://laplandstays.com', K = (process.argv[3] ?? process.env.KIELET ?? 'fi,,de,ja,es,br,cn,kr,fr,it,nl,sv').split(',').map((k) => (k ? '/' + k : '')), RINNAN = +(process.env.RINNAN || 12), t0 = Date.now();
const kartta = await (await fetch(U + '/sitemap.xml')).text(); const polut = [...kartta.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const osa = polut.filter((p) => { const m = p.match(/^\/(fi|de|ja|es|br|cn|kr|fr|it|nl|sv)(\/|$)/); return K.includes(m ? '/' + m[1] : ''); });
const puhdas = (h) => { const u = new URL(h); for (const k of [...u.searchParams.keys()]) if (/^(checkin|checkout|check_in|check_out|ddate|rdate|depdate|arrdate|v)$/i.test(k)) u.searchParams.delete(k); return u.href.replace(U, OMA); };
const b = await chromium.launch({ channel: 'chrome' });
const c = await b.newContext({ viewport: { width: 1360, height: 1000 }, locale: 'en-US' });
await c.route('**/*', (r) => { const u = r.request().url(); return /\.(webp|avif|png|jpe?g|woff2?|mp4|svg)(\?|$)/.test(u) || !(u.startsWith(U) || u.startsWith(OMA) || u.startsWith('data:') || /_cabins/.test(u)) ? r.abort() : r.continue(); });
await c.addInitScript(() => { try { localStorage.setItem('lv_locale_choice', 'x'); localStorage.setItem('lv_qa', '1'); } catch {} });
async function linkit(s, u) {
  await s.goto(u, { waitUntil: 'domcontentloaded', timeout: 45000 }); await s.waitForSelector('h1', { timeout: 30000 }); await s.waitForFunction(() => document.querySelectorAll('footer a').length > 3, null, { timeout: 15000 });
  await s.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 900) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } }); await s.waitForTimeout(700);
  return await s.evaluate(() => [...document.querySelectorAll('main a[href], [data-lv-main] a[href], #root > div a[href]')].filter((a) => !a.closest('header, footer')).map((a) => ({ h: a.href, r: a.rel })));
}
const tulos = []; const jono = [...osa]; let ok = 0;
await Promise.all(Array.from({ length: RINNAN }, async () => { const s = await c.newPage(); while (true) { const p = jono.shift(); if (!p) break;
  try { const v = await linkit(s, OMA + p), n = await linkit(s, U + p); const j = (l, f) => new Set(l.filter(f).map((x) => puhdas(x.h).split('#')[0]).filter((h) => /^https?:/.test(h)));
    // Pois vertailusta: kuvien tekijät (siirtyivät alaosaan), jutun jakopainikkeet (uusi yhteinen pohja), sovelluksen vinkki ja alareunan varausnappi, jotka näkyvät vasta vierityksen jälkeen.
    const pois = (h) => /commons\.wikimedia\.org|creativecommons\.org|unsplash\.com|pexels\.com|flickr\.com|api\.whatsapp\.com|wa\.me|facebook\.com\/sharer|linkedin\.com\/sharing|twitter\.com\/intent|x\.com\/intent|utm_content=nudge|sid=mobile_sticky_cta/.test(h);
    const sp = (x) => /sponsored/.test(x.r) && !pois(x.h); const om = (x) => !/sponsored/.test(x.r) && !pois(x.h);
    const vs = j(v, sp), ns = j(n, sp), vo = j(v, om), no = j(n, om);
    // Mökkikortit vaihtuvat syötteen mukana: verrataan vain sijaintitunnusta.
    const mokki = (h) => /lomarengas|track\.adtraction|epi=/.test(h);
    const e = { p, puuttuu: [...vs].filter((h) => !ns.has(h) && !mokki(h)), uusi: [...ns].filter((h) => !vs.has(h) && !mokki(h)), mokit: [[...vs].filter(mokki).length, [...ns].filter(mokki).length], omaPuuttuu: [...vo].filter((h) => !no.has(h)), n: [vs.size, ns.size] };
    if (e.puuttuu.length || e.omaPuuttuu.length || Math.abs(e.mokit[0] - e.mokit[1]) > 2) tulos.push(e); else ok++; if (e.uusi.length) tulos.push({ p, uusia: e.uusi }); } catch (e) { tulos.push({ p, virhe: String(e).split('\n')[0].slice(0, 160) }); } } await s.close(); }));
await b.close();
console.log(`sivuja ${osa.length}, kunnossa ${ok}`);
for (const e of tulos.sort((a, b) => a.p.localeCompare(b.p))) { if (e.virhe) { console.log('VIRHE', e.p, e.virhe); continue; } if (e.uusia) { console.log('UUSIA', e.p); e.uusia.slice(0, 8).forEach((h) => console.log('   +', h.slice(0, 230))); continue; } console.log('ERO', e.p, 'kumppanilinkkejä', e.n.join(' -> '), 'mökkejä', e.mokit.join(' -> ')); e.puuttuu.slice(0, 14).forEach((h) => console.log('   -', h.slice(0, 230))); e.omaPuuttuu.slice(0, 14).forEach((h) => console.log('   - oma', h.slice(0, 200))); }
console.log(`aikaa ${Math.round((Date.now() - t0) / 1000)} s`);
