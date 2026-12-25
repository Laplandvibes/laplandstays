/**
 * Mökin näkyvä nimi. Lomarenkaan syötteessä nimet ovat pienillä kirjaimilla ("levi star west a", "huvila tornionjoen rannalla"), ja
 * joissakin on HTML-merkintöjä (&apos;). Nimen sanat isolla alkukirjaimella, huoneistojen tunnukset ja roomalaiset numerot isoina,
 * yleissanat pienellä. Sama funktio kortissa ja hakukoneelle luettavassa luettelossa (scripts/gen-cabin-areas.mjs).
 */
const PIENELLA = new Set(['ja', 'and', 'of', 'by', 'rannalla', 'eräkämppä', 'mökki', 'huoneisto', 'päätyhuoneisto', 'yhteismetsä', 'as', 'as.', 'sis.', 'mh', 'c/o', 'loppusiivous', 'viikoilla', 'käyttöoikeus', 'sisältyy', 'golf-osakkeen', 'ent.'])
const ROOMALAINEN = /^(?:i{1,3}|iv|vi{0,3}|ix|x)$/

const sana = (s: string, ensimmainen: boolean): string => {
  const pieni = s.toLowerCase()
  if (!ensimmainen && PIENELLA.has(pieni)) return pieni
  if (/^[a-zåäö]$/.test(pieni) || (/\d/.test(pieni) && /^[a-zåäö\d.-]+$/.test(pieni))) return pieni.toUpperCase()
  // Roomalainen numero voi olla pilkun tai pisteen perässä ("Ruka chalets ii, 2505"): iso kirjain vain itse numerossa.
  const ydin = pieni.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '')
  if (ROOMALAINEN.test(ydin)) return pieni.replace(ydin, ydin.toUpperCase())
  return pieni.replace(/^[^\p{L}]*\p{L}/u, (a) => a.toUpperCase())
}

export const mokinNimi = (nimi: string): string => {
  let alku = true
  return nimi.replace(/&apos;|&#39;|´/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/(?<!\bc)\s*\/\s*(?!o\b)/g, ' / ').replace(/\s+/g, ' ').trim()
    .replace(/\bas\.(?=\d)/gi, 'as. ')
    .replace(/c\/o|[^\s/()]+/gi, (s) => { const t = sana(s, alku); alku = false; return t })
}
