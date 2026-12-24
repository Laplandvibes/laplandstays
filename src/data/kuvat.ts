import { isSummerSeason } from '../lib/seasonal';

/**
 * Sivuston kuvat yhdessä paikassa: osoite, leveydet ja puhelimen oma rajaus. Kuvan tiedostonimi ilman kokoa on sama tunnus, jolla
 * tekijä, lisenssi ja kuitti löytyvät (photoCredits.ts). Osoitteet on kirjoitettu auki, jotta scripts/version-images.mjs leimaa ne
 * (mallipohjaiseen polkuun se ei yllä). Yläkuva 768–2560 px, kortti 1200 px ja 400 px:n kopio puhelimen riveille.
 */
export type Ylakuva = { src: string; webp: string; avif?: string; /** Puhelimen oma rajaus, jossa kuvan aihe näkyy kokonaan. */ puhelin?: string };
export type Korttikuva = { src: string; srcSet: string };

export const YLAKUVAT = {
  etusivu: { src: '/images/hero.webp', webp: '/images/hero-800.webp 800w, /images/hero-1200.webp 1200w, /images/hero.webp 1920w, /images/hero-2560.webp 2560w', avif: '/images/hero-800.avif 800w, /images/hero-1200.avif 1200w, /images/hero.avif 1920w, /images/hero-2560.avif 2560w' },
  'etusivu-kesa': { src: '/images/hero-whentogo-1920.webp', webp: '/images/hero-whentogo-800.webp 800w, /images/hero-whentogo-1200.webp 1200w, /images/hero-whentogo-1920.webp 1920w, /images/hero-whentogo-2560.webp 2560w', avif: '/images/hero-whentogo-800.avif 800w, /images/hero-whentogo-1200.avif 1200w, /images/hero-whentogo-1920.avif 1920w, /images/hero-whentogo-2560.avif 2560w' },
  'levi-talvi': { src: '/images/uusi/levi-talvi.webp', webp: '/images/uusi/levi-talvi-768.webp 768w, /images/uusi/levi-talvi.webp 1920w, /images/uusi/levi-talvi-2560.webp 2560w', puhelin: '/images/uusi/levi-talvi-puhelin.webp' },
  'levi-kesa': { src: '/images/uusi/levi-kesa.webp', webp: '/images/uusi/levi-kesa-768.webp 768w, /images/uusi/levi-kesa.webp 1920w, /images/uusi/levi-kesa-2560.webp 2560w', puhelin: '/images/uusi/levi-kesa-puhelin.webp' },
  yllas: { src: '/images/uusi/yllas-talvi.webp', webp: '/images/uusi/yllas-talvi-768.webp 768w, /images/uusi/yllas-talvi.webp 1920w, /images/uusi/yllas-talvi-2560.webp 2560w', puhelin: '/images/uusi/yllas-talvi-puhelin.webp' },
  ruka: { src: '/images/ruka-hero.webp', webp: '/images/ruka-hero-800.webp 800w, /images/ruka-hero-1200.webp 1200w, /images/ruka-hero.webp 1920w, /images/ruka-hero-2560.webp 2560w' },
  'pyha-luosto': { src: '/images/pyha-luosto-hero.webp', webp: '/images/pyha-luosto-hero-800.webp 800w, /images/pyha-luosto-hero-1200.webp 1200w, /images/pyha-luosto-hero.webp 1920w, /images/pyha-luosto-hero-2560.webp 2560w' },
  rovaniemi: { src: '/images/uusi/rovaniemi-talvi.webp', webp: '/images/uusi/rovaniemi-talvi-768.webp 768w, /images/uusi/rovaniemi-talvi.webp 1920w, /images/uusi/rovaniemi-talvi-2560.webp 2560w', puhelin: '/images/uusi/rovaniemi-talvi-puhelin.webp' },
  saariselka: { src: '/images/saariselka-hero.webp', webp: '/images/saariselka-hero-800.webp 800w, /images/saariselka-hero-1200.webp 1200w, /images/saariselka-hero.webp 1920w' },
  inari: { src: '/images/uusi/inari-talvi.webp', webp: '/images/uusi/inari-talvi-768.webp 768w, /images/uusi/inari-talvi.webp 1920w, /images/uusi/inari-talvi-2560.webp 2560w', puhelin: '/images/uusi/inari-talvi-puhelin.webp' },
  mokit: { src: '/images/hero-cabins-1920.webp', webp: '/images/hero-cabins-800.webp 800w, /images/hero-cabins-1200.webp 1200w, /images/hero-cabins-1920.webp 1920w, /images/hero-cabins-2560.webp 2560w', avif: '/images/hero-cabins-800.avif 800w, /images/hero-cabins-1200.avif 1200w, /images/hero-cabins-1920.avif 1920w, /images/hero-cabins-2560.avif 2560w' },
  milloin: { src: '/images/hero-whentogo-1920.webp', webp: '/images/hero-whentogo-800.webp 800w, /images/hero-whentogo-1200.webp 1200w, /images/hero-whentogo-1920.webp 1920w, /images/hero-whentogo-2560.webp 2560w', avif: '/images/hero-whentogo-800.avif 800w, /images/hero-whentogo-1200.avif 1200w, /images/hero-whentogo-1920.avif 1920w, /images/hero-whentogo-2560.avif 2560w' },
  liikenne: { src: '/images/hero-transport-1920.webp', webp: '/images/hero-transport-800.webp 800w, /images/hero-transport-1200.webp 1200w, /images/hero-transport-1920.webp 1920w, /images/hero-transport-2560.webp 2560w', avif: '/images/hero-transport-800.avif 800w, /images/hero-transport-1200.avif 1200w, /images/hero-transport-1920.avif 1920w, /images/hero-transport-2560.avif 2560w' },
  tietoa: { src: '/images/hero-about-1920.webp', webp: '/images/hero-about-800.webp 800w, /images/hero-about-1200.webp 1200w, /images/hero-about-1920.webp 1920w, /images/hero-about-2560.webp 2560w', avif: '/images/hero-about-800.avif 800w, /images/hero-about-1200.avif 1200w, /images/hero-about-1920.avif 1920w, /images/hero-about-2560.avif 2560w' },
  'lasi-iglut': { src: '/images/hero-glass-igloos-1920.webp', webp: '/images/hero-glass-igloos-800.webp 800w, /images/hero-glass-igloos-1200.webp 1200w, /images/hero-glass-igloos-1920.webp 1920w', avif: '/images/hero-glass-igloos-800.avif 800w, /images/hero-glass-igloos-1200.avif 1200w, /images/hero-glass-igloos-1920.avif 1920w' },
  jaahotellit: { src: '/images/hero-ice-hotels-1920.webp', webp: '/images/hero-ice-hotels-800.webp 800w, /images/hero-ice-hotels-1200.webp 1200w, /images/hero-ice-hotels-1920.webp 1920w', avif: '/images/hero-ice-hotels-800.avif 800w, /images/hero-ice-hotels-1200.avif 1200w, /images/hero-ice-hotels-1920.avif 1920w' },
  majoitustyypit: { src: '/images/hero-alt.webp', webp: '/images/hero-alt-800.webp 800w, /images/hero-alt-1200.webp 1200w, /images/hero-alt.webp 1920w, /images/hero-alt-2560.webp 2560w', avif: '/images/hero-alt-800.avif 800w, /images/hero-alt-1200.avif 1200w, /images/hero-alt.avif 1920w, /images/hero-alt-2560.avif 2560w' },
  iglut: { src: '/images/uusi/iglut-hero.webp', webp: '/images/uusi/iglut-hero-768.webp 768w, /images/uusi/iglut-hero.webp 1920w, /images/uusi/iglut-hero-2560.webp 2560w', puhelin: '/images/uusi/iglut-hero-puhelin.webp' },
  toimitus: { src: '/images/uusi/toimitus-hero.webp', webp: '/images/uusi/toimitus-hero-768.webp 768w, /images/uusi/toimitus-hero.webp 1920w, /images/uusi/toimitus-hero-2560.webp 2560w', puhelin: '/images/uusi/toimitus-hero-puhelin.webp' },
  'alue-enontekio': { src: '/images/uusi/alue-enontekio.webp', webp: '/images/uusi/alue-enontekio-768.webp 768w, /images/uusi/alue-enontekio.webp 1920w, /images/uusi/alue-enontekio-2560.webp 2560w', puhelin: '/images/uusi/alue-enontekio-puhelin.webp' },
  'alue-utsjoki': { src: '/images/uusi/alue-utsjoki.webp', webp: '/images/uusi/alue-utsjoki-768.webp 768w, /images/uusi/alue-utsjoki.webp 1920w, /images/uusi/alue-utsjoki-2560.webp 2560w', puhelin: '/images/uusi/alue-utsjoki-puhelin.webp' },
  'alue-muonio': { src: '/images/uusi/alue-muonio.webp', webp: '/images/uusi/alue-muonio-768.webp 768w, /images/uusi/alue-muonio.webp 1920w, /images/uusi/alue-muonio-2560.webp 2560w', puhelin: '/images/uusi/alue-muonio-puhelin.webp' },
  'alue-kittila': { src: '/images/uusi/alue-kittila.webp', webp: '/images/uusi/alue-kittila-768.webp 768w, /images/uusi/alue-kittila.webp 1920w, /images/uusi/alue-kittila-2560.webp 2560w', puhelin: '/images/uusi/alue-kittila-puhelin.webp' },
  'alue-sodankyla': { src: '/images/uusi/alue-sodankyla.webp', webp: '/images/uusi/alue-sodankyla-768.webp 768w, /images/uusi/alue-sodankyla.webp 1920w, /images/uusi/alue-sodankyla-2560.webp 2560w', puhelin: '/images/uusi/alue-sodankyla-puhelin.webp' },
  'alue-salla': { src: '/images/ruka-hero.webp', webp: '/images/ruka-hero-800.webp 800w, /images/ruka-hero-1200.webp 1200w, /images/ruka-hero.webp 1920w, /images/ruka-hero-2560.webp 2560w' },
  'alue-kemijarvi': { src: '/images/uusi/alue-kemijarvi.webp', webp: '/images/uusi/alue-kemijarvi-768.webp 768w, /images/uusi/alue-kemijarvi.webp 1920w, /images/uusi/alue-kemijarvi-2560.webp 2560w', puhelin: '/images/uusi/alue-kemijarvi-puhelin.webp' },
  'alue-posio': { src: '/images/uusi/alue-posio.webp', webp: '/images/uusi/alue-posio-768.webp 768w, /images/uusi/alue-posio.webp 1920w, /images/uusi/alue-posio-2560.webp 2560w', puhelin: '/images/uusi/alue-posio-puhelin.webp' },
  'alue-pello': { src: '/images/uusi/alue-pello.webp', webp: '/images/uusi/alue-pello-768.webp 768w, /images/uusi/alue-pello.webp 1920w, /images/uusi/alue-pello-2560.webp 2560w', puhelin: '/images/uusi/alue-pello-puhelin.webp' },
} satisfies Record<string, Ylakuva>;
export type YlakuvaTunnus = keyof typeof YLAKUVAT;

export const KORTTIKUVAT = {
  'tyyppi-iglu': { src: '/images/uusi/tyyppi-iglu.webp', srcSet: '/images/uusi/tyyppi-iglu-400.webp 400w, /images/uusi/tyyppi-iglu.webp 1200w' },
  'tyyppi-rantamokki': { src: '/images/uusi/tyyppi-rantamokki.webp', srcSet: '/images/uusi/tyyppi-rantamokki-400.webp 400w, /images/uusi/tyyppi-rantamokki.webp 1200w' },
  'tyyppi-rinne': { src: '/images/uusi/tyyppi-rinne.webp', srcSet: '/images/uusi/tyyppi-rinne-400.webp 400w, /images/uusi/tyyppi-rinne.webp 1200w' },
  'tyyppi-puumaja': { src: '/images/uusi/tyyppi-puumaja.webp', srcSet: '/images/uusi/tyyppi-puumaja-400.webp 400w, /images/uusi/tyyppi-puumaja.webp 1200w' },
  'varaus-tupa': { src: '/images/uusi/varaus-tupa.webp', srcSet: '/images/uusi/varaus-tupa-400.webp 400w, /images/uusi/varaus-tupa.webp 1200w' },
  'muisto-hiljaisuus': { src: '/images/uusi/muisto-hiljaisuus.webp', srcSet: '/images/uusi/muisto-hiljaisuus-400.webp 400w, /images/uusi/muisto-hiljaisuus.webp 1200w' },
  'muisto-sauna': { src: '/images/uusi/muisto-sauna.webp', srcSet: '/images/uusi/muisto-sauna-400.webp 400w, /images/uusi/muisto-sauna.webp 1200w' },
  'muisto-taivas': { src: '/images/uusi/muisto-taivas.webp', srcSet: '/images/uusi/muisto-taivas-400.webp 400w, /images/uusi/muisto-taivas.webp 1200w' },
  'mukavuus-revontuli': { src: '/images/uusi/mukavuus-revontuli.webp', srcSet: '/images/uusi/mukavuus-revontuli-400.webp 400w, /images/uusi/mukavuus-revontuli.webp 1200w' },
  'mukavuus-rinne': { src: '/images/uusi/mukavuus-rinne.webp', srcSet: '/images/uusi/mukavuus-rinne-400.webp 400w, /images/uusi/mukavuus-rinne.webp 1200w' },
  'kausi-revontuli': { src: '/images/uusi/kausi-revontuli.webp', srcSet: '/images/uusi/kausi-revontuli-400.webp 400w, /images/uusi/kausi-revontuli.webp 1200w' },
  'kausi-hiihto': { src: '/images/uusi/kausi-hiihto.webp', srcSet: '/images/uusi/kausi-hiihto-400.webp 400w, /images/uusi/kausi-hiihto.webp 1200w' },
  'kausi-keskiyo': { src: '/images/uusi/kausi-keskiyo.webp', srcSet: '/images/uusi/kausi-keskiyo-400.webp 400w, /images/uusi/kausi-keskiyo.webp 1200w' },
  'kausi-ruska': { src: '/images/uusi/kausi-ruska.webp', srcSet: '/images/uusi/kausi-ruska-400.webp 400w, /images/uusi/kausi-ruska.webp 1200w' },
  'mukavuus-sauna': { src: '/images/uusi/mukavuus-sauna.webp', srcSet: '/images/uusi/mukavuus-sauna-400.webp 400w, /images/uusi/mukavuus-sauna.webp 1200w' },
  'mukavuus-takka': { src: '/images/amenities/amenity-fireplace.webp', srcSet: '/images/amenities/amenity-fireplace.webp 900w' },
  'mukavuus-keittio': { src: '/images/uusi/mukavuus-keittio.webp', srcSet: '/images/uusi/mukavuus-keittio-400.webp 400w, /images/uusi/mukavuus-keittio.webp 1200w' },
  'mukavuus-palju': { src: '/images/amenities/amenity-hot-tub.webp', srcSet: '/images/amenities/amenity-hot-tub.webp 900w' },
  'kohde-levi': { src: '/images/uusi/kohde-levi.webp', srcSet: '/images/uusi/kohde-levi-400.webp 400w, /images/uusi/kohde-levi.webp 1200w' },
  'kohde-levi-talvi': { src: '/images/uusi/kohde-levi-talvi.webp', srcSet: '/images/uusi/kohde-levi-talvi-400.webp 400w, /images/uusi/kohde-levi-talvi.webp 1200w' },
  'kohde-yllas': { src: '/images/uusi/kohde-yllas-talvi.webp', srcSet: '/images/uusi/kohde-yllas-talvi-400.webp 400w, /images/uusi/kohde-yllas-talvi.webp 1200w' },
  'kohde-yllas-talvi': { src: '/images/uusi/kohde-yllas-talvi.webp', srcSet: '/images/uusi/kohde-yllas-talvi-400.webp 400w, /images/uusi/kohde-yllas-talvi.webp 1200w' },
  'kohde-ruka': { src: '/images/uusi/kohde-ruka.webp', srcSet: '/images/uusi/kohde-ruka-400.webp 400w, /images/uusi/kohde-ruka.webp 1200w' },
  'kohde-ruka-talvi': { src: '/images/uusi/kohde-ruka-talvi.webp', srcSet: '/images/uusi/kohde-ruka-talvi-400.webp 400w, /images/uusi/kohde-ruka-talvi.webp 1200w' },
  'kohde-pyha-luosto': { src: '/images/uusi/kohde-pyha-luosto.webp', srcSet: '/images/uusi/kohde-pyha-luosto-400.webp 400w, /images/uusi/kohde-pyha-luosto.webp 1200w' },
  'kohde-pyha-luosto-talvi': { src: '/images/uusi/kohde-pyha-luosto-talvi.webp', srcSet: '/images/uusi/kohde-pyha-luosto-talvi-400.webp 400w, /images/uusi/kohde-pyha-luosto-talvi.webp 1200w' },
  'kohde-rovaniemi': { src: '/images/uusi/kohde-rovaniemi.webp', srcSet: '/images/uusi/kohde-rovaniemi-400.webp 400w, /images/uusi/kohde-rovaniemi.webp 1200w' },
  'kohde-rovaniemi-talvi': { src: '/images/uusi/kohde-rovaniemi.webp', srcSet: '/images/uusi/kohde-rovaniemi-400.webp 400w, /images/uusi/kohde-rovaniemi.webp 1200w' },
  'kohde-saariselka': { src: '/images/uusi/kohde-saariselka-talvi.webp', srcSet: '/images/uusi/kohde-saariselka-talvi-400.webp 400w, /images/uusi/kohde-saariselka-talvi.webp 1200w' },
  'kohde-inari': { src: '/images/uusi/kohde-inari-talvi.webp', srcSet: '/images/uusi/kohde-inari-talvi-400.webp 400w, /images/uusi/kohde-inari-talvi.webp 1200w' },
} satisfies Record<string, Korttikuva>;
export type KorttiTunnus = keyof typeof KORTTIKUVAT;

export const korttikuva = (tunnus: KorttiTunnus): Korttikuva => KORTTIKUVAT[tunnus];
/** Kortti, joka käyttää yläkuvan pieniä kopioita. */
export const ylakuvaKortissa = (tunnus: YlakuvaTunnus): Korttikuva => ({ src: YLAKUVAT[tunnus].src, srcSet: YLAKUVAT[tunnus].webp });
/** Kohteen kortti kauden mukaan: kesällä oma kesäkuva, muuten talvikuva. Saariselästä ja Inarista on yksi kuva. */
export const kohdekuva = (kohde: 'levi' | 'yllas' | 'ruka' | 'pyha-luosto' | 'rovaniemi' | 'saariselka' | 'inari'): Korttikuva =>
  isSummerSeason() || kohde === 'saariselka' || kohde === 'inari' ? KORTTIKUVAT[`kohde-${kohde}`] : KORTTIKUVAT[`kohde-${kohde}-talvi`];
