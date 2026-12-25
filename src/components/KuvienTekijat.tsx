import { useEffect, useSyncExternalStore } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLang, type Lang } from '../i18n/useLang';
import { PHOTO_CREDITS, photoIdFromSrc, type PhotoEntry } from '../data/photoCredits';

/**
 * Sivulla näkyvien kuvien paikat, tekijät ja lisenssit yhtenä avattavana rivinä alaosassa (SAANNOT 121: kuvan päällä ei ole tekijää).
 * Jokainen kuvakomponentti ilmoittaa kuvansa (`KuvanTekija`), joten luettelo on aina sama kuin sivun kuvat.
 */
const sivunKuvat = new Map<string, number>();
const kuuntelijat = new Set<() => void>();
let luettelo: readonly string[] = [];
let ajastettu = false;
function ilmoita() {
  if (ajastettu) return;
  ajastettu = true;
  queueMicrotask(() => {
    ajastettu = false;
    luettelo = [...sivunKuvat.keys()];
    kuuntelijat.forEach((f) => f());
  });
}
const tilaa = (f: () => void) => {
  kuuntelijat.add(f);
  return () => { kuuntelijat.delete(f); };
};

/** Ilmoittaa kuvan alaosan luetteloon. Ei piirrä mitään kuvan kohdalle. */
export function KuvanTekija({ src }: { src?: string }) {
  const id = src ? photoIdFromSrc(src) : '';
  const avain = PHOTO_CREDITS[id] ? id : null;
  useEffect(() => {
    if (!avain) return;
    sivunKuvat.set(avain, (sivunKuvat.get(avain) ?? 0) + 1);
    ilmoita();
    return () => {
      const n = (sivunKuvat.get(avain) ?? 1) - 1;
      if (n > 0) sivunKuvat.set(avain, n);
      else sivunKuvat.delete(avain);
      ilmoita();
    };
  }, [avain]);
  return null;
}

const OTSIKKO: Record<Lang, string> = {
  en: 'Photo credits', fi: 'Kuvien tekijät', de: 'Bildnachweise', ja: '写真のクレジット', es: 'Créditos de las fotos', 'pt-BR': 'Créditos das fotos',
  'zh-CN': '圖片來源', ko: '사진 출처', fr: 'Crédits photo', it: 'Crediti fotografici', nl: 'Fotocredits', sv: 'Fotografer',
};
// CC-nimet ja "Pexels License" ovat nimiä. "Public domain" on kuvaus, joten se sanotaan lukijan kielellä.
const VAPAA: Record<Lang, string> = {
  en: 'Public domain', fi: 'Tekijänoikeuksista vapaa', sv: 'Allmän egendom', de: 'Gemeinfrei', es: 'Dominio público', fr: 'Domaine public',
  it: 'Pubblico dominio', nl: 'Publiek domein', ja: 'パブリックドメイン', ko: '퍼블릭 도메인', 'zh-CN': '公有領域', 'pt-BR': 'Domínio público',
};
// CC BY vaatii, että kuvaan tehty muutos mainitaan.
const RAJATTU: Record<Lang, string> = {
  en: 'cropped', fi: 'rajattu', sv: 'beskuren', de: 'zugeschnitten', es: 'recortada', fr: 'recadrée', it: 'ritagliata', nl: 'bijgesneden',
  ja: 'トリミング済み', ko: '일부 잘라냄', 'zh-CN': '已裁切', 'pt-BR': 'recortada',
};
const LISENSSISIVU: Record<string, string> = {
  'CC0 1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'Public domain': 'https://creativecommons.org/publicdomain/mark/1.0/',
  'Pexels License': 'https://www.pexels.com/license/',
  'Pixabay Content License': 'https://pixabay.com/service/license-summary/',
  'Unsplash License': 'https://unsplash.com/license',
};

const paikka = (e: PhotoEntry, lang: Lang) => e.place && ((lang === 'ja' || lang === 'ko' || lang === 'zh-CN' ? e.place[lang] : undefined) ?? e.place.latin);

function Rivi({ e, lang }: { e: PhotoEntry; lang: Lang }) {
  const vali = lang === 'ja' || lang === 'zh-CN' ? '、' : ', ';
  const p = paikka(e, lang);
  const lisenssi = e.credit?.license ?? e.receipt.license;
  const lisenssisivu = e.credit?.licenseUrl ?? LISENSSISIVU[lisenssi];
  // Kumppanin ja oma kuva: nimi ilman linkkiä. Suora kumppanilinkki ohittaisi varauslinkin.
  if (!lisenssisivu) return <li>{p && <>{p}{vali}</>}{e.partnerCredit ?? e.receipt.author}</li>;
  return (
    <li>
      {p && <>{p}{vali}</>}
      <a href={e.credit?.sourceUrl ?? e.receipt.url} target="_blank" rel="noopener">{e.credit?.author ?? e.receipt.author}</a>
      {vali}
      <a href={lisenssisivu} target="_blank" rel="license noopener">{lisenssi === 'Public domain' ? VAPAA[lang] : lisenssi}</a>
      {e.credit?.cropped && <>{vali}{RAJATTU[lang]}</>}
    </li>
  );
}

export default function KuvienTekijat() {
  const lang = useLang();
  const kuvat = useSyncExternalStore(tilaa, () => luettelo, () => luettelo);
  // Sama kuva kahdessa koossa tai kahdella tunnuksella (Ylläksen yläkuva ja kortti) mainitaan kerran.
  const rivit = [...new Map(kuvat.map((id) => [PHOTO_CREDITS[id].receipt.id, PHOTO_CREDITS[id]])).values()];
  if (!rivit.length) return null;
  return (
    <details>
      <summary>{OTSIKKO[lang]} ({rivit.length})<ChevronDown aria-hidden="true" /></summary>
      <ul>{rivit.map((e) => <Rivi key={e.receipt.id} e={e} lang={lang} />)}</ul>
    </details>
  );
}
