// 60 latausta: 30 kpl 390 px ja 30 kpl 1280 px. Yhtään React- tai sivuvirhettä ei saa tulla.
import { chromium } from 'playwright-core';
const U = (process.argv[2] || '').replace(/\/+$/, '');
if (!U) { console.error('osoite puuttuu'); process.exit(2); }
const POLUT = [
  '/', '/fi/', '/de/', '/ja/', '/sv/', '/fr/', '/nl/',
  '/fi/destinations/levi/', '/de/destinations/yllas/', '/ja/destinations/saariselka/', '/fi/property-types/', '/fi/when-to-go/',
  '/fi/cabins/', '/fi/cabins/levi/', '/de/cabins/enontekio/', '/de/cabins/muonio/', '/es/cabins/rovaniemi/',
  '/es/cabins/inari/', '/es/cabins/kemijarvi/', '/fi/cabins/ruka/', '/de/cabins/ruka/', '/ja/cabins/saariselka/',
  '/fi/cabins/sodankyla/', '/fr/cabins/ruka/', '/it/cabins/yllas/', '/pt/cabins/levi/', '/fi/news/',
  '/fi/news/hiihtoloma-2027-weeks-lapland-accommodation/', '/fi/iglumajoitus/', '/glass-igloos/',
  '/fi/ice-hotels/', '/fi/about/', '/fi/transport/', '/fi/privacy/', '/fi/terms/', '/fi/cookie-policy/',
];
const b = await chromium.launch({ channel: 'chrome', args: ['--disable-dev-shm-usage'] });
const tulos = { avauksia: 0, virheita: 0, virheet: [] };
const aja = async (w, amount) => {
  const c = await b.newContext({ viewport: { width: w, height: w < 700 ? 844 : 800 }, locale: 'en-GB', isMobile: w < 700, hasTouch: w < 700 });
  await c.route(/\.(webp|avif|png|jpe?g|woff2?|mp4)(\?|$)/, (r) => r.abort());
  const p = await c.newPage();
  p.on('pageerror', (e) => { tulos.virheet.push(`${w} ${p.url()} PAGEERROR ${String(e).slice(0, 400)}`); });
  p.on('console', (m) => { if (m.type() === 'error' && /Minified React error|React error|#\d{3}/.test(m.text())) tulos.virheet.push(`${w} ${p.url()} CONSOLE ${m.text().slice(0, 400)}`); });
  for (let i = 0; i < amount; i++) {
    const polku = POLUT[i % POLUT.length];
    try {
      await p.goto(U + polku, { waitUntil: 'load', timeout: 60000 });
      await p.waitForSelector('main h1, h1', { timeout: 30000 });
      await p.waitForTimeout(900);
      await p.evaluate(() => document.querySelector('main')?.innerText.length > 100).catch(() => {});
    } catch (e) { tulos.virheet.push(`${w} ${polku} NAVIGOINTI ${String(e).split('\n')[0].slice(0, 200)}`); }
    tulos.avauksia++;
    if ((i + 1) % 10 === 0) console.log(`valmis ${w}px ${i + 1}/${amount}`);
  }
  await c.close();
};
await aja(390, 30); await aja(1280, 30);
await b.close();
tulos.virheita = tulos.virheet.length;
console.log(`TULOS avauksia ${tulos.avauksia}, virheita ${tulos.virheita}`);
for (const v of tulos.virheet) console.log('VIRHE', v);
if (tulos.avauksia !== 60 || tulos.virheita !== 0) process.exit(1);
