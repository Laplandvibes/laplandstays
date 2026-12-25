// Sovelluksen näkymät mainoskortteihin, 480 × 1039. Käyttö: kuvat-github.py https://app.laplandvibes.com <suunnitelma.json> --kuvaaja sovellus --cjk --haara <haara>
// Suunnitelma: {"kielet": ["pt-BR", "zh-CN"], "nakymat": ["near", "taxi", ...], "sivut": ["x=/br/"]}
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
const [U, OUT] = process.argv.slice(2); const S = JSON.parse(readFileSync(OUT + '.json', 'utf8')); mkdirSync(OUT, { recursive: true });
const N = { near: ['near&view=places', 'Rovaniemi', '2026-12-29T12:40:00+02:00'], now: ['now', 'Rovaniemi', 0], weather: ['near&view=weather', 'Rovaniemi', 0], sos: ['near&view=sos', 'Rovaniemi', 0], aurora: ['near&view=aurora', 'Rovaniemi', 0],
  carhelp: ['near&view=carhelp', 'Levi', 0], taxi: ['near&view=taxi', 'Levi', '2027-02-03T12:40:00+02:00'], events: ['do&view=events', 'Levi', '2027-03-17T12:40:00+02:00'], ski: ['do&view=outdoors&mode=ski', 'Pyhä', '2027-02-03T12:40:00+02:00'] };
// Kello on lukittu, jotta paikat näkyvät auki, jouluvalot puuttuvat ja tapahtumissa lukee "2 viikon päästä" kuten muilla kielillä.
const b = await chromium.launch({ channel: 'chrome' }); const tulos = [];
const jono = S.kielet.flatMap((k) => S.nakymat.map((v) => [k, v]));
const ota = async ([k, v]) => {
  const [q, paikka, kello] = N[v];
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: k, timezoneId: 'Europe/Helsinki', reducedMotion: 'reduce', isMobile: true, hasTouch: true });
  await c.addInitScript(([kieli, p]) => { try { localStorage.setItem('laplandvibes_app_lang', kieli); localStorage.setItem('lv_here', p); localStorage.setItem('laplandvibes_app_cookie_consent', 'declined'); localStorage.setItem('lv_install_prompt_dismissed', String(Date.now())); localStorage.setItem('lv_whatyoucando_seen', '1'); localStorage.setItem('lv_geo_prompt_dismissed', String(Date.now())); for (const x of ['lv_eco_hint_seen', 'lv_eco_hint_seen_2']) localStorage.setItem(x, '1'); } catch { /* */ } }, [k, paikka]);
  await c.route(/(umami|clarity\.ms|googletagmanager|google-analytics|doubleclick|facebook|tpwdg|travelpayouts|tp\.media)/, (r) => r.abort());
  const s = await c.newPage(); if (kello) await s.clock.setFixedTime(new Date(kello));
  try {
    await s.goto(`${U}/?tab=${q}&lang=${k}`, { waitUntil: 'load', timeout: 60000 }); await s.waitForSelector('nav', { timeout: 30000 }); await s.evaluate(() => document.fonts.ready); await s.waitForTimeout(7000);
    for (let i = 0; i < 20; i++) { const kesken = await s.evaluate(() => [...document.images].filter((x) => { const r = x.getBoundingClientRect(); return r.width > 30 && r.top < innerHeight && r.bottom > 0 && !(x.complete && x.naturalWidth); }).length); if (!kesken) break; await s.waitForTimeout(500); }
    await s.addStyleTag({ content: '.nw-garland,[class*="nw-drift"],[class*="nw-snow"]{display:none!important}' }); // joulukoristeet pois, kuva elää ympäri vuoden
    await s.evaluate(() => { for (const e of document.querySelectorAll('.lv-eco-hint')) e.style.setProperty('display', 'none', 'important'); scrollTo(0, 0); }); await s.waitForTimeout(400);
    await s.screenshot({ path: `${OUT}/${v}-${k}.png` }); tulos.push([v, k, await s.evaluate(() => [document.documentElement.lang, (document.querySelector('h1,h2')?.innerText || '').slice(0, 60)])]);
  } catch (e) { tulos.push([v, k, 'VIRHE ' + String(e).slice(0, 200)]); } await c.close();
};
await Promise.all(Array.from({ length: 4 }, async () => { while (jono.length) await ota(jono.shift()); }));
await b.close(); writeFileSync(`${OUT}/tulos.json`, JSON.stringify(tulos, null, 1)); console.log(JSON.stringify(tulos));
