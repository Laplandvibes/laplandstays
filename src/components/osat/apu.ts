import type { CSSProperties } from 'react';
import { erotinOsat } from '../../shared/Erotin';

/** Osion alaväri (`ala`) on aina seuraavan osion yläväri (`yla`), joten rajakohdassa väri ei taitu. */
const VARIT = { lumi: 'var(--ev-lumi)', jaa: 'var(--ev-jaa)' } as const;
export type Vari = keyof typeof VARIT;

export const taustat = (yla: Vari, ala: Vari): CSSProperties =>
  ({ '--yla': VARIT[yla], '--ala': VARIT[ala], ...(yla === ala ? { '--keski': VARIT[ala] } : {}) }) as CSSProperties;

/** Luku ja sen yksikkö, pykälämerkki, tuhansien väli, puhelinnumero, katuosoite ja lukuväli (1–9) pysyvät samalla rivillä. Käy myös HTML-tekstiin. */
export const sidoLuvut = (t: string): string => t
  .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
  .replace(/(\d{3}) (?=\d{4}(?!\d))/g, '$1\u00a0')
  .replace(/(\d\.?)–(?=\d)/g, '$1–\u2060')
  .replace(/(\d)([~〜～])(?=\d)/g, '$1\u2060$2\u2060') // japanin lukuväli "6〜10名"
  .replace(/ -(?=\p{L})/gu, '\u00a0-\u2060') // "Levi Black -rinteessä": rivi ei katkea ennen tavuviivaa eikä sen jälkeen
  .replace(/(?<=(?:^|[\s(])(?:klo|kello|kl\.)) (?=\d)/giu, '\u00a0') // "kello 10–20": kellonaika samalla rivillä
  .replace(/ (?=\(\d{1,3}[ \u00a0]km\))/g, '\u00a0')
  .replace(/(\p{L}{2,12})–(\p{L}{2,12})(?!\p{L})/gu, (koko, a: string, b: string) => (a.length + b.length <= 14 ? `${a}–\u2060${b}` : koko))
  .replace(/(\p{L}(?:tie|katu|raitti)) (\d+)(?: ([A-Z])(?!\p{L}))?/gu, (_, tie: string, nro: string, rappu?: string) => `${tie}\u00a0${nro}${rappu ? `\u00a0${rappu}` : ''}`)
  .replace(/(\d) (?=(?:€|Std|Min|km|cm|mm|min|h|m²|m|%|§|°C|kWh)(?![\p{L}\d])|l\/)/gu, '$1\u00a0')
  .replace(/<[^>]*>|(\d) (?=\p{Script=Latin}{2,14}(?!\p{L}))/gu, (koko, luku?: string) => (luku ? `${luku}\u00a0` : koko)); // "5 mökkiä": luku ja sen sana samalla rivillä, HTML-tagit ennallaan

/**
 * Sama kuin sidoLuvut, ja lisäksi viimeinen sana tulee samalle riville edellisen kanssa, kun pari on lyhyt.
 * Kiinan, japanin ja korean otsikot rivittää shared/cjk fraaseittain, joten niihin ei lisätä sitovaa väliä.
 */
export const sido = (t: string, raja = 15): string => (/[\u3000-\u9fff\uac00-\ud7af]/.test(t) ? sidoLuvut(t) : sidoLuvut(t)
  .replace(/(?<![\p{L}-])(\p{L}{2,8})-(?=\p{L}{2,8}(?![\p{L}-]))/gu, '$1-\u2060') // "lasi-iglut", "Pyhä-Luosto": lyhyt sana ei katkea viivasta
  .replace(/([.!?] \p{Lu}\p{L}{0,4}) (?=\p{L})/gu, '$1\u00a0') // "No hum. No traffic.": virkkeen lyhyt ensimmäinen sana ei jää rivin loppuun
  .replace(/(\S+) (\S+)$/, (koko, a: string, b: string) => (a.length + b.length <= raja ? `${a}\u00a0${b}` : koko)));

/** Merkin leveys em-yksiköissä, Schibsted Grotesk 760 (mitattu puhelimen kuvista, ei alle todellisen). */
const merkinLeveys = (c: string): number => (/[mwMW@]/.test(c) ? 0.87 : /[ijlI.,:;'’!|]/.test(c) ? 0.28 : /[tfr()\-–]/.test(c) ? 0.38 : c === '\u00a0' ? 0.24 : /\p{Lu}/u.test(c) ? 0.68 : 0.57);
/**
 * Otsikon pisin katkeamaton pala em-yksiköissä. Puhelimella otsikon koko sovitetaan sen mukaan (ls.css --pisin), jotta sana ei katkea
 * keskeltä ("Accommodation Type / s"). Kiina, japani ja korea rivittyvät merkkien välistä, joten niille riittää perusarvo.
 */
export const pisinPala = (t: string): number => (/[\u3000-\u9fff\uac00-\ud7af]/.test(t) ? 8
  : Math.max(1, ...t.split(/[ \u00ad\u200b]|(?<=[-–/])(?!\u2060)/).map((p) => [...p.replace(/\u2060/g, '')].reduce((w, c) => w + merkinLeveys(c), 0))));

/** Onko jokin nimi liian pitkä puolikkaaseen puhelimen riviin? Kiinan, japanin ja korean merkki on leveämpi. */
const LEVEA = /[\u3000-\u9fff\uac00-\ud7af]/g;
const pitka = (nimet: readonly string[], raja: number) => nimet.some((n) => n.length + (n.match(LEVEA)?.length ?? 0) * 0.8 > raja);

/** Nappien ja linkkiruutujen luokat: pitkät nimet ovat puhelimella yhtenä palstana, jotta mikään nappi ei mene kahdelle riville. */
export const valinnat = (nimet: readonly string[]): string => (pitka(nimet, 15) ? 'st-valinnat st-valinnat--pitka' : 'st-valinnat');
export const ruudut = (nimet: readonly string[]): string => (pitka(nimet, 10) ? 'st-ruudut st-ruudut--pitka' : 'st-ruudut');

/** Lyhyt luettelo pilkuilla. Näkyvissä teksteissä ei ole välipisteitä, joten vanhat " · " -rivit puretaan osiin ennen tätä (shared/Erotin erotinOsat). */
export const luettelo = (osat: readonly string[], lang: string): string => osat.join(lang === 'ja' || lang === 'zh-CN' ? '、' : ', ');
/** Vanha rivi, jossa osien välissä on " · ", pilkuilla kirjoitettuna. */
export const pilkuin = (teksti: string, lang: string): string => luettelo(erotinOsat(teksti), lang);
/** Rivinvaihdoilla erotetut virkkeet omina kohtinaan. */
export const rivit = (teksti: string): string[] => teksti.split(/\n+/).map((r) => r.trim()).filter(Boolean);

/** Toistaako pieni lisärivi otsikon alun tai koko otsikon? */
export const toistaa = (otsikko: string, pikku: string): boolean => {
  const a = otsikko.toLocaleLowerCase(), b = pikku.toLocaleLowerCase();
  return a.startsWith(b) || b.startsWith(a);
};
