/**
 * Etusivun esirenderöity H1 samaksi kuin sivun näkyvä H1 (src/locales/copy.<kieli>.ts, hero.h1), 12 kieltä. Sama askel kuin
 * laplandwork.comissa.
 *
 * Yhteinen esirenderöijä kirjoittaa H1:ksi titlen. Etusivulla ne ovat eri asia (SEO-asiantuntija 24.12.2026: H1 "Lapin majoitus",
 * title "Lapin majoitus, kohteina Levi, Ylläs, Saariselkä ja Inari"), joten vaihto tehdään tässä eikä yhteisessä tiedostossa. Ajetaan
 * heti _prerender_routes.mjs:n jälkeen. Kaataa rakennuksen, jos jokin kieli puuttuu tai sivulla ei ole tasan yhtä H1:tä.
 *
 *   node scripts/etusivun-h1.mjs [dist-kansio]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = process.argv[2] ?? 'dist';
/** Kieli → [kansio distissä, kielitiedoston pääte]. */
const KIELET = {
  en: ['', 'en'], fi: ['fi', 'fi'], de: ['de', 'de'], ja: ['ja', 'ja'], es: ['es', 'es'], 'pt-BR': ['br', 'ptBR'], 'zh-CN': ['cn', 'zhCN'],
  ko: ['kr', 'ko'], fr: ['fr', 'fr'], it: ['it', 'it'], nl: ['nl', 'nl'], sv: ['sv', 'sv'],
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const viat = [];
for (const [kieli, [kansio, paate]] of Object.entries(KIELET)) {
  const h1 = readFileSync(`src/locales/copy.${paate}.ts`, 'utf8').match(/\bhero: \{[\s\S]*?\bh1: (['"`])(.*?)\1/)?.[2];
  if (!h1) { viat.push(`${kieli}: hero.h1 puuttuu`); continue; }
  const polku = join(DIST, kansio, 'index.html');
  const html = readFileSync(polku, 'utf8');
  const osumat = html.match(/<h1[\s>][\s\S]*?<\/h1>/g) ?? [];
  if (osumat.length !== 1) { viat.push(`${polku}: H1-otsikoita ${osumat.length}, pitää olla 1`); continue; }
  writeFileSync(polku, html.replace(/(<h1[^>]*>)[\s\S]*?(<\/h1>)/, (_, alku, loppu) => `${alku}${esc(h1)}${loppu}`));
}
if (viat.length) { console.error(`[etusivun-h1] ${viat.join('\n')}`); process.exit(1); }
console.log(`[etusivun-h1] OK, ${Object.keys(KIELET).length} kieltä`);
