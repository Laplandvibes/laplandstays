/**
 * Sivuston kuvat yhdessä paikassa: osoite, leveydet ja puhelimen oma rajaus. Kuvan tunnus on tiedoston nimi ilman kokoa, ja samalla
 * tunnuksella löytyvät tekijä, lisenssi ja kuitti (photoCredits.ts). Yläkuvat ovat 1920 ja 2560 px leveitä ja puhelimelle 768–800 px.
 * Korttikuvasta on 1200 px:n kuva ja 400 px:n kopio puhelimen riveille. Vain pienennyksiä, ei rajauksia (CC BY-SA), paitsi `puhelin`.
 */
export type Ylakuva = { src: string; webp: string; avif?: string; /** Puhelimen oma rajaus, jossa kuvan aihe näkyy kokonaan. */ puhelin?: string };
export type Korttikuva = { src: string; srcSet: string };

const sarja = (polku: string, paate: 'webp' | 'avif', leveydet: number[], nimeton?: number) =>
  leveydet.map((w) => `${polku}${w === nimeton ? '' : `-${w}`}.${paate} ${w}w`).join(', ');

/** Uudet kuvat (24.12.2026): `<tunnus>.webp` on 1920 px, lisäksi -768 ja -2560. */
const uusi = (tunnus: string, puhelin = true): Ylakuva => ({
  src: `/images/uusi/${tunnus}.webp`,
  webp: sarja(`/images/uusi/${tunnus}`, 'webp', [768, 1920, 2560], 1920),
  ...(puhelin ? { puhelin: `/images/uusi/${tunnus}-puhelin.webp` } : {}),
});
/** Aiemmat yläkuvat (lokakuu 2026). `nimeton` on se leveys, jonka tiedostonimessä ei ole kokoa. */
const vanha = (tunnus: string, webp: number[], avif: number[] | null, nimeton?: number, avifNimeton = nimeton): Ylakuva => ({
  src: `/images/${tunnus}${nimeton ? '' : '-1920'}.webp`,
  webp: sarja(`/images/${tunnus}`, 'webp', webp, nimeton),
  ...(avif ? { avif: sarja(`/images/${tunnus}`, 'avif', avif, avifNimeton) } : {}),
});

export const YLAKUVAT = {
  etusivu: vanha('hero', [800, 1200, 1920, 2560], [800, 1200, 1920, 2560], 1920),
  'etusivu-kesa': uusi('etusivu-kesa'),
  'levi-talvi': uusi('levi-talvi'),
  'levi-kesa': uusi('levi-kesa'),
  yllas: vanha('yllas-hero', [800, 1200, 1920, 2560], null, 1920),
  ruka: vanha('ruka-hero', [800, 1200, 1920, 2560], null, 1920),
  'pyha-luosto': vanha('pyha-luosto-hero', [800, 1200, 1920, 2560], null, 1920),
  rovaniemi: vanha('extra-2', [800, 1200, 1920, 2560], null, 1920),
  saariselka: vanha('saariselka-hero', [800, 1200, 1920], null, 1920),
  inari: vanha('inari-hero', [800, 1200, 1920, 2560], [800, 1200, 1920], 1920),
  mokit: vanha('hero-cabins', [800, 1200, 1920, 2560], [800, 1200, 1920, 2560]),
  milloin: vanha('hero-whentogo', [800, 1200, 1920, 2560], [800, 1200, 1920, 2560]),
  liikenne: vanha('hero-transport', [800, 1200, 1920, 2560], [800, 1200, 1920, 2560]),
  tietoa: vanha('hero-about', [800, 1200, 1920, 2560], [800, 1200, 1920, 2560]),
  'lasi-iglut': vanha('hero-glass-igloos', [800, 1200, 1920], [800, 1200, 1920]),
  jaahotellit: vanha('hero-ice-hotels', [800, 1200, 1920], [800, 1200, 1920]),
  majoitustyypit: vanha('hero-alt', [800, 1200, 1920, 2560], [800, 1200, 1920, 2560], 1920),
  'iglut-hero': uusi('iglut-hero'),
  'toimitus-hero': uusi('toimitus-hero'),
  'alue-enontekio': uusi('alue-enontekio'),
  'alue-utsjoki': uusi('alue-utsjoki'),
  'alue-muonio': uusi('alue-muonio'),
  'alue-kittila': uusi('alue-kittila'),
  'alue-sodankyla': uusi('alue-sodankyla'),
  'alue-salla': uusi('alue-salla'),
  'alue-kemijarvi': uusi('alue-kemijarvi'),
  'alue-posio': uusi('alue-posio'),
  'alue-pello': uusi('alue-pello'),
} satisfies Record<string, Ylakuva>;
export type YlakuvaTunnus = keyof typeof YLAKUVAT;

/** Korttikuva: puhelimen rivissä 400 px:n kopio, muualla 1200 px. */
export const korttikuva = (tunnus: string): Korttikuva => ({
  src: `/images/uusi/${tunnus}.webp`,
  srcSet: `/images/uusi/${tunnus}-400.webp 400w, /images/uusi/${tunnus}.webp 1200w`,
});
/** Kortti, joka käyttää yläkuvan pieniä kopioita. */
export const ylakuvaKortissa = (tunnus: YlakuvaTunnus): Korttikuva => ({ src: YLAKUVAT[tunnus].src, srcSet: YLAKUVAT[tunnus].webp });
