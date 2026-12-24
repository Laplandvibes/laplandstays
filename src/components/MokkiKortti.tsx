import { useState } from 'react';
import { buildLomarengasCabinUrl } from '../lib/affiliate';
import { trackAffiliateClick } from '../lib/analytics';
import type { Lang } from '../i18n/useLang';
import { mokinNimi } from '../lib/mokinNimi';
import { Nuoli } from './osat/osat';

/** Lomarenkaan mökki: tiedot tulevat suoraan syötteestä tai sivuston päivätystä luettelosta. */
export type Mokki = {
  id: string; name: string; /** null = tuoretta kuvaa haetaan vielä. */ img: string | null; slug: string; place: string; muni: string;
  p: number | null; pe: number; sqm: number | null; br: number | null; stars: number | null; weeklyFrom: number | null;
};
export type MokkiTekstit = { weekFrom: string; sizeLabel: string; viewCabin: string };

/** Vieraat ja makuuhuoneet sanoina lukijan kielellä. `v` on teksti, koska lisävuoteet näkyvät muodossa 6+2. */
const MAARAT: Record<Lang, { vieraat: (v: string) => string; huoneet: (n: number) => string }> = {
  en: { vieraat: (v) => `${v} ${v === '1' ? 'guest' : 'guests'}`, huoneet: (n) => `${n} ${n === 1 ? 'bedroom' : 'bedrooms'}` },
  fi: { vieraat: (v) => `${v} ${v === '1' ? 'henkilö' : 'henkilöä'}`, huoneet: (n) => `${n} ${n === 1 ? 'makuuhuone' : 'makuuhuonetta'}` },
  de: { vieraat: (v) => `${v} ${v === '1' ? 'Person' : 'Personen'}`, huoneet: (n) => `${n} Schlafzimmer` },
  ja: { vieraat: (v) => `定員${v}名`, huoneet: (n) => `寝室${n}室` },
  es: { vieraat: (v) => `${v} ${v === '1' ? 'persona' : 'personas'}`, huoneet: (n) => `${n} ${n === 1 ? 'dormitorio' : 'dormitorios'}` },
  'pt-BR': { vieraat: (v) => `${v} ${v === '1' ? 'pessoa' : 'pessoas'}`, huoneet: (n) => `${n} ${n === 1 ? 'quarto' : 'quartos'}` },
  'zh-CN': { vieraat: (v) => `${v} 人`, huoneet: (n) => `${n} 間臥室` },
  ko: { vieraat: (v) => `${v}명`, huoneet: (n) => `침실 ${n}개` },
  fr: { vieraat: (v) => `${v} ${v === '1' ? 'personne' : 'personnes'}`, huoneet: (n) => `${n} ${n === 1 ? 'chambre' : 'chambres'}` },
  it: { vieraat: (v) => `${v} ${v === '1' ? 'persona' : 'persone'}`, huoneet: (n) => `${n} ${n === 1 ? 'camera' : 'camere'}` },
  nl: { vieraat: (v) => `${v} ${v === '1' ? 'persoon' : 'personen'}`, huoneet: (n) => `${n} ${n === 1 ? 'slaapkamer' : 'slaapkamers'}` },
  sv: { vieraat: (v) => `${v} ${v === '1' ? 'person' : 'personer'}`, huoneet: (n) => `${n} sovrum` },
};

/** Malli kuten 'vko alkaen {price} €': hinta lihavoituna. */
function Hinta({ malli, hinta }: { malli: string; hinta: string }) {
  const [ennen, jalkeen = ''] = malli.split('{price}');
  return <p>{ennen}<b>{hinta}{jalkeen}</b></p>;
}

/**
 * Yksi mökki kuvakorttina. Tiedot ovat jokaisessa kortissa samassa järjestyksessä samalla rivillä sanoina (SAANNOT 108): vieraat,
 * makuuhuoneet, koko. Alarivissä on viikkohinta ja linkki. Mökin nimi on erisnimi, joten sitä ei käännetä (translate="no").
 */
export default function MokkiKortti({ m, sid, lang, t, nf, otsikko: Otsikko = 'h3', etaisyys, eiHintaa, tahdet }: {
  m: Mokki; sid: string; lang: Lang; t: MokkiTekstit; nf: Intl.NumberFormat; otsikko?: 'h2' | 'h3';
  /** "noin 4 km Leviltä" aluelistoissa. */ etaisyys?: string; /** Teksti hinnan paikalla, kun hintaa ei ole. */ eiHintaa?: string; /** Tähtiluokituksen nimi ruudunlukijalle. */ tahdet?: string;
}) {
  const [rikki, setRikki] = useState<string | null>(null);
  const href = buildLomarengasCabinUrl(m.slug, sid, lang);
  const maarat = MAARAT[lang];
  const nimi = mokinNimi(m.name);
  const kuva = m.img && m.img !== rikki ? m.img : null;
  return (
    <a href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lomarengas', sid, href)} className="ev-kortti st-mokki">
      <div className="ev-kortti-kuva">{kuva && <img src={kuva} alt={`${nimi}, ${m.place}`} translate="no" loading="lazy" decoding="async" onError={() => setRikki(kuva)} />}</div>
      <div className="ev-kortti-teksti">
        <Otsikko translate="no">{nimi}</Otsikko>
        <p className="st-mokki-paikka">
          <span>{m.place === m.muni ? m.place : `${m.place}, ${m.muni}`}</span>
          {!!m.stars && <span className="st-tahdet" role="img" aria-label={`${m.stars}/5${tahdet ? ` ${tahdet}` : ''}`}>{'★'.repeat(m.stars)}</span>}
        </p>
        {etaisyys && <p className="st-mokki-paikka">{etaisyys}</p>}
        <ul className="st-mokki-tiedot">
          {m.p != null && <li>{maarat.vieraat(`${m.p}${m.pe ? `+${m.pe}` : ''}`)}</li>}
          {!!m.br && <li>{maarat.huoneet(m.br)}</li>}
          {!!m.sqm && <li><span className="sr-only">{t.sizeLabel} </span>{nf.format(Math.round(m.sqm))} m²</li>}
        </ul>
        <div className="st-mokki-ala">
          {m.weeklyFrom ? <Hinta malli={t.weekFrom} hinta={nf.format(Math.round(m.weeklyFrom))} /> : <p>{eiHintaa}</p>}
          <span className="ev-linkki"><span>{t.viewCabin}</span><Nuoli suunta="ulos" /></span>
        </div>
      </div>
    </a>
  );
}
