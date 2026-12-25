/**
 * Esirenderöidyn HTML:n H1 samaksi kuin sivun näkyvä H1, kaikki sivupohjat ja 12 kieltä.
 *
 * Yhteinen esirenderöijä kirjoittaa H1:ksi titlen. Näkyvä H1 on eri asia (esimerkiksi /fi/destinations/levi/: H1 "Levin majoitus",
 * title "Levin majoitus. Hotellit, mökit ja iglut"), ja tekoälyrobotit lukevat usein vain HTML:n (SEO-asiantuntija 24.12.2026: ero 358
 * sivulla). Otsikot luetaan samoista kielitiedostoista kuin sivu itse, joten erillistä luetteloa ei tarvitse ylläpitää. Ajetaan heti
 * _prerender_routes.mjs:n jälkeen. Kaataa rakennuksen, jos otsikko puuttuu tai sivulla ei ole tasan yhtä H1:tä. Lakisivuilla
 * on oma esirenderöijänsä.
 *
 *   node scripts/nakyvat-h1.mjs [dist-kansio]
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

const DIST = process.argv[2] ?? 'dist';
/** Kieli → [kansio distissä, kielitiedoston pääte]. */
const KIELET = {
  en: ['', 'en'], fi: ['fi', 'fi'], de: ['de', 'de'], ja: ['ja', 'ja'], es: ['es', 'es'], 'pt-BR': ['br', 'ptBR'], 'zh-CN': ['cn', 'zhCN'],
  ko: ['kr', 'ko'], fr: ['fr', 'fr'], it: ['it', 'it'], nl: ['nl', 'nl'], sv: ['sv', 'sv'],
};
/** Sivu → [tiedosto, polku]. `*` = kielikohtainen tiedosto, muuten kielet ovat saman tiedoston avaimina (COPY[kieli]). */
const SIVUT = {
  '': ['locales/copy.*.ts', 'hero.h1'],
  ...Object.fromEntries([['levi', 'Levi'], ['yllas', 'Yllas'], ['ruka', 'Ruka'], ['pyha-luosto', 'PyhaLuosto'], ['rovaniemi', 'Rovaniemi'], ['saariselka', 'Saariselka'], ['inari', 'Inari']]
    .map(([polku, sivu]) => [`destinations/${polku}`, [`pages/${sivu}.tsx`, 'heroH1']])),
  ...Object.fromEntries([['cabins', 'Cabins'], ['property-types', 'PropertyTypesPage'], ['when-to-go', 'WhenToGo'], ['transport', 'Transport'], ['about', 'About'], ['editorial-policy', 'EditorialPolicy']]
    .map(([polku, sivu]) => [polku, [`pages/${sivu}.copy.*.ts`, 'ui.h1']])),
  'glass-igloos': ['pages/GlassIgloos.copy.*.ts', 'h1'],
  'ice-hotels': ['pages/IceHotels.copy.*.ts', 'h1'],
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Kielen tunnus koodissa (avain tai muuttuja): 'pt-BR' tai ptBR → 'pt-BR'. */
const kieleksi = (a) => (a in KIELET ? a : Object.keys(KIELET).find((k) => KIELET[k][1] === a));
const avain = (n) => (n && (ts.isIdentifier(n) || ts.isStringLiteral(n)) ? n.text : undefined);

/** Tekstit polun mukaan: `{ 'fi heroH1': 'Levin majoitus' }`. Kieli on tiedoston oma tai lähin ylempi kieliavain. */
const luettu = new Map();
function tekstit(tiedosto, omaKieli) {
  if (luettu.has(tiedosto)) return luettu.get(tiedosto);
  const puu = ts.createSourceFile(tiedosto, readFileSync(join('src', tiedosto), 'utf8'), ts.ScriptTarget.Latest, true, tiedosto.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const ulos = new Map();
  const kulje = (n, polku, kieli) => {
    let p = polku; let k = kieli;
    if (ts.isPropertyAssignment(n)) { const a = avain(n.name); const l = omaKieli ? undefined : kieleksi(a); if (l) { k = l; p = []; } else p = [...polku, a]; } else if (!omaKieli && ts.isVariableDeclaration(n)) { const l = kieleksi(avain(n.name)); if (l) { k = l; p = []; } }
    if ((ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) && ts.isPropertyAssignment(n.parent) && n.parent.initializer === n) { const t = `${k ?? ''} ${p.join('.')}`; if (!ulos.has(t)) ulos.set(t, n.text); }
    ts.forEachChild(n, (lapsi) => kulje(lapsi, p, k));
  };
  kulje(puu, [], omaKieli ?? null);
  luettu.set(tiedosto, ulos);
  return ulos;
}
/** Englanti on osassa sivuista types-tiedostossa (`export const en`), ja copy.en vain vie sen eteenpäin. */
function kopio(malli, kieli, paate) {
  const oma = malli.replace('*', paate);
  const tyypit = malli.replace('*', 'types');
  if (kieli === 'en' && existsSync(join('src', tyypit)) && /export const en\b/.test(readFileSync(join('src', tyypit), 'utf8'))) return tyypit;
  return existsSync(join('src', oma)) ? oma : null;
}

const viat = []; let muutettu = 0; let sama = 0;
const vaihda = (reitti, kansio, h1) => {
  const polku = join(DIST, kansio, reitti, 'index.html');
  if (!existsSync(polku)) { viat.push(`${polku}: sivua ei ole`); return; }
  const html = readFileSync(polku, 'utf8');
  const osumat = html.match(/<h1[\s>][\s\S]*?<\/h1>/g) ?? [];
  if (osumat.length !== 1) { viat.push(`${polku}: H1-otsikoita ${osumat.length}, pitää olla 1`); return; }
  const uusi = html.replace(/(<h1[^>]*>)[\s\S]*?(<\/h1>)/, (_, alku, loppu) => `${alku}${esc(h1.replace(/\u00AD/g, ''))}${loppu}`);
  if (uusi === html) sama += 1; else { muutettu += 1; writeFileSync(polku, uusi); }
};
for (const [kieli, [kansio, paate]] of Object.entries(KIELET)) {
  for (const [reitti, [malli, polku]] of Object.entries(SIVUT)) {
    const tiedosto = malli.includes('*') ? kopio(malli, kieli, paate) : malli;
    if (!tiedosto) { if (reitti === 'glass-igloos' && kieli === 'fi') continue; viat.push(`${kieli} /${reitti}: kielitiedosto puuttuu`); continue; }
    const h1 = tekstit(tiedosto, malli.includes('*') ? kieli : null).get(`${kieli} ${polku}`);
    if (!h1) { viat.push(`${kieli} /${reitti}: ${polku} puuttuu (${tiedosto})`); continue; }
    vaihda(reitti, kansio, h1);
  }
  // Mökkilistat: CabinArea.copy.<kieli>.ts, areas.<alue>.h1
  const alueet = kopio('pages/CabinArea.copy.*.ts', kieli, paate);
  for (const [avainTeksti, h1] of tekstit(alueet, kieli)) { const m = /^\S+ areas\.([a-z-]+)\.h1$/.exec(avainTeksti); if (m) vaihda(`cabins/${m[1]}`, kansio, h1); }
}
// Uutislista ja jutut: näkyvä otsikko on kielitiedoston index.h1 ja jutun title, hakutulokseen menee oma seoTitle.
for (const [kieli, [kansio]] of Object.entries(KIELET)) {
  const lue = (polku) => JSON.parse(readFileSync(polku, 'utf8'));
  vaihda('news', kansio, lue(`src/news/i18n/${kieli}.json`).index.h1);
  for (const juttu of readdirSync('src/news/articles')) {
    const tiedosto = `src/news/articles/${juttu}/${kieli}.json`;
    if (existsSync(tiedosto) && existsSync(join(DIST, kansio, 'news', juttu, 'index.html'))) vaihda(`news/${juttu}`, kansio, lue(tiedosto).title);
  }
}
// Suomen iglusivu on oma sivunsa ilman kielitiedostoa.
const iglut = /otsikko="([^"]+)"/.exec(readFileSync('src/pages/Igloos.tsx', 'utf8').split('<Ylaosa')[1] ?? '')?.[1];
if (iglut) vaihda('iglumajoitus', 'fi', iglut); else viat.push('fi /iglumajoitus: otsikkoa ei löydy');
// Lakisivut: näkyvä H1 tulee shared/Legal-komponentin COPY-taulusta (ei title-sivun otsikkoa).
const LAKISIVUT = { privacy: 'shared/Legal/PrivacyContent.tsx', terms: 'shared/Legal/TermsContent.tsx', 'cookie-policy': 'shared/Legal/CookieContent.tsx' };
for (const [kieli, [kansio]] of Object.entries(KIELET)) {
  for (const [reitti, tiedosto] of Object.entries(LAKISIVUT)) {
    const h1 = tekstit(tiedosto, null).get(`${kieli} h1`);
    if (!h1) viat.push(`${kieli} /${reitti}: h1 puuttuu (${tiedosto})`);
    else vaihda(reitti, kansio, h1);
  }
}

if (viat.length) { console.error(`[nakyvat-h1] ${viat.join('\n')}`); process.exit(1); }
console.log(`[nakyvat-h1] OK, muutettu ${muutettu}, ennallaan ${sama}, ${Object.keys(KIELET).length} kieltä`);
