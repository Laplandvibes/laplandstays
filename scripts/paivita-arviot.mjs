#!/usr/bin/env node
/**
 * Googlen arvosanat ja arvostelumäärät sovelluksen viikkotiedoista tiedostoon src/data/generated/stays-from-maps.json (1.1.2027).
 * Ajetaan jokaisen rakennuksen alussa, jotta sivun ensimmäinen luku on sama kuin /api/arviot-nyt antaa. Maksuton, ei kutsu Googlea.
 *
 * Paikka, jota viikkotiedoissa ei ole, pitää vanhan lukunsa ja lukupäivänsä. Jos lähde ei vastaa tai se on vajaa, tiedosto jää ennalleen
 * ja rakennus jatkuu. Lippu --tarkista näyttää muutokset, mutta ei kirjoita.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { yhdistaArviot } from './lib/arviot.mjs';

const TIEDOSTO = fileURLToPath(new URL('../src/data/generated/stays-from-maps.json', import.meta.url));
const LAHDE = 'https://app.laplandvibes.com/data/openhours.json';

try {
  const res = await fetch(LAHDE, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const teksti = readFileSync(TIEDOSTO, 'utf8');
  const data = JSON.parse(teksti);
  const avaimet = Object.keys(data.properties);
  const { rivit, muutokset, loytyi } = yhdistaArviot(
    avaimet.map((k) => { const p = data.properties[k]; return { name: p.matchedName, matched: true, placeId: p.googlePlaceId, rating: p.rating, reviewCount: p.reviewCount, fetchedAt: p.lastVerified }; }),
    await res.json(),
  );
  avaimet.forEach((k, i) => Object.assign(data.properties[k], { rating: rivit[i].rating, reviewCount: rivit[i].reviewCount, lastVerified: rivit[i].fetchedAt }));
  const uusi = JSON.stringify(data, null, 2) + (teksti.endsWith('\n') ? '\n' : '');
  if (!process.argv.includes('--tarkista') && uusi !== teksti.replace(/\r\n/g, '\n')) writeFileSync(TIEDOSTO, uusi);
  for (const m of muutokset) console.log(`  ${m}`);
  console.log(`[arviot] viikkotiedoissa ${loytyi}/${rivit.length} paikkaa, lukuja muuttui ${muutokset.length}`);
} catch (e) {
  console.warn(`[arviot] viikkotietoja ei saatu (${e.message}), tiedoston luvut jäävät voimaan`);
}
