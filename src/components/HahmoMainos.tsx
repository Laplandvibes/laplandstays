import { useLang, type Lang } from '../i18n/useLang'
import { trackAffiliateClick } from '../lib/analytics'
import { buildLomarengasUrl, type LomarengasArea } from '../lib/affiliate'
import './HahmoMainos.css'

type HahmoCopy = {
  label: string;
  headline: string;
  body?: string;
  cta?: string;
  disclaimer: string;
};

/**
 * Hahmomainos (Vesa 22.12.2026 klo 13.53: "saa olla"). Runko ja tekstit ovat laplandvibes.comin src/components/HahmoMainos.tsx:stä.
 * Hahmo on LaplandVibesin tekoälyhahmo, ei suosittele eikä väitä kokeilleensa. Mainos ja kumppanin nimi näkyvät heti, logo on
 * muokkaamattomana valkoisella pohjalla. ?hahmo=0 näyttää saman mainoksen ilman hahmoa (koe 11.1.2027 alkaen). Vain esikatseluun
 * ennen Vesan julkaisulupaa.
 */
const OTSO_COPY: Record<Lang, HahmoCopy> = {
  'fi': {
    label: "Mainos Lomarengas",
    headline: "Otso nukkuu talven pesässä. Sinulle löytyy lämmin sänky.",
    body: "Lomarenkaalla on mökkejä ympäri Lappia.",
    cta: "Katso Lomarenkaan mökit",
    disclaimer: "Otso on LaplandVibesin tekoälyhahmo. Saamme palkkion, jos varaat linkin kautta.",
  },
  'en': {
    label: "Ad, Lomarengas",
    headline: "Otso sleeps through winter in a den. You get a warm bed.",
    body: "Lomarengas has cabins all over Lapland.",
    cta: "See Lomarengas cabins",
    disclaimer: "Otso is an AI character by LaplandVibes. We earn a commission if you book through the link.",
  },
  'de': {
    label: "Anzeige für Lomarengas",
    headline: "Otso verschläft den Winter in der Höhle. Auf Sie wartet ein warmes Bett.",
    body: "Lomarengas hat Ferienhäuser in ganz Lappland.",
    cta: "Ferienhäuser ansehen",
    disclaimer: "Otso ist eine KI-Figur von LaplandVibes. Wir erhalten eine Provision, wenn Sie über den Link buchen.",
  },
  'ja': {
    label: "Lomarengasの広告",
    headline: "Otsoは冬の間、巣穴で眠ります。あなたには暖かいベッドがあります。",
    body: "Lomarengasのコテージはラップランド各地にあります。",
    cta: "Lomarengasのコテージを見る",
    disclaimer: "OtsoはLaplandVibesのAIキャラクターです。リンクからご予約いただくと、私たちに手数料が入ります。",
  },
  'es': {
    label: "Anuncio de Lomarengas",
    headline: "Otso hiberna en su guarida. A usted le espera una cama caliente.",
    body: "Lomarengas tiene cabañas por toda Laponia.",
    cta: "Ver cabañas de Lomarengas",
    disclaimer: "Otso es un personaje de IA de LaplandVibes. Ganamos una comisión si reserva a través del enlace.",
  },
  'pt-BR': {
    label: "Anúncio da Lomarengas",
    headline: "Otso passa o inverno dormindo na toca. Para você, há uma cama quentinha.",
    body: "A Lomarengas tem cabanas por toda a Lapônia.",
    cta: "Ver cabanas da Lomarengas",
    disclaimer: "Otso é um personagem de IA do LaplandVibes. Recebemos uma comissão se você reservar pelo link.",
  },
  'zh-CN': {
    label: "Lomarengas 廣告",
    headline: "Otso 冬天在熊洞裡睡覺。您可以睡在溫暖的床上。",
    body: "Lomarengas 的度假屋遍佈拉普蘭各地。",
    cta: "查看 Lomarengas 度假屋",
    disclaimer: "Otso 是 LaplandVibes 的 AI 角色。透過此連結預訂，我們會獲得佣金。",
  },
  'ko': {
    label: "Lomarengas 광고",
    headline: "Otso는 겨울 내내 굴에서 잡니다. 여러분에게는 따뜻한 침대가 있습니다.",
    body: "Lomarengas는 라플란드 곳곳에 코티지를 보유하고 있습니다.",
    cta: "Lomarengas 코티지 보기",
    disclaimer: "Otso는 LaplandVibes의 AI 캐릭터입니다. 링크로 예약하시면 저희가 수수료를 받습니다.",
  },
  'fr': {
    label: "Publicité pour Lomarengas",
    headline: "Otso hiberne dans sa tanière. Pour vous, il y a un lit bien chaud.",
    body: "Lomarengas propose des chalets dans toute la Laponie.",
    cta: "Voir les chalets Lomarengas",
    disclaimer: "Otso est un personnage IA de LaplandVibes. Nous recevons une commission si vous réservez via le lien.",
  },
  'it': {
    label: "Pubblicità di Lomarengas",
    headline: "Otso dorme tutto l’inverno nella tana. Per Lei c’è un letto caldo.",
    body: "Lomarengas ha chalet in tutta la Lapponia.",
    cta: "Scopra gli chalet Lomarengas",
    disclaimer: "Otso è un personaggio IA di LaplandVibes. Riceviamo una commissione se prenota tramite il link.",
  },
  'nl': {
    label: "Advertentie voor Lomarengas",
    headline: "Otso slaapt de hele winter in zijn hol. Voor u is er een warm bed.",
    body: "Lomarengas heeft huisjes in heel Lapland.",
    cta: "Bekijk huisjes van Lomarengas",
    disclaimer: "Otso is een AI-personage van LaplandVibes. Wij ontvangen een commissie als u via de link boekt.",
  },
  'sv': {
    label: "Annons för Lomarengas",
    headline: "Otso sover i idet hela vintern. För dig finns det en varm säng.",
    body: "Lomarengas har stugor runt om i Lappland.",
    cta: "Se Lomarengas stugor",
    disclaimer: "Otso är en AI-figur från LaplandVibes. Vi får provision om du bokar via länken.",
  },
};

function resolveShowCharacter(propVal?: boolean): boolean {
  if (typeof window !== 'undefined') {
    const p = new URLSearchParams(window.location.search).get('hahmo');
    if (p === '0' || p === 'false') return false;
    if (p === '1' || p === 'true') return true;
  }
  return propVal ?? true;
}

function HahmoKortti({
  hahmo,
  label,
  logoSrc,
  logoAlt,
  logoWidth,
  logoHeight,
  logoClass = '',
  headline,
  body,
  ctaLabel,
  href,
  onCtaClick,
  disclaimer,
  experiment = false,
  showCharacter,
}: {
  hahmo: 'otso';
  label: string;
  logoSrc: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  logoClass?: string;
  headline: string;
  body?: string;
  ctaLabel: string;
  href: string;
  onCtaClick: () => void;
  disclaimer: string;
  experiment?: boolean;
  showCharacter?: boolean;
}) {
  const withChar = experiment ? resolveShowCharacter(showCharacter) : true;
  return (
    <aside
      className={`hahmo-ad hahmo-ad--${hahmo}${withChar ? '' : ' hahmo-ad--nochar'}`}
      data-hahmo-ad={hahmo}
      data-ad-variant={withChar ? `character-${hahmo}` : 'control-no-character'}
      aria-label={label}
    >
      {withChar && (
        <picture className="hahmo-ad-kuva" aria-hidden="true">
          <source media="(min-width: 768px)" srcSet={`/images/hahmot/${hahmo}-levea.webp`} />
          <img src={`/images/hahmot/${hahmo}-mobiili.webp`} alt="" width={900} height={860} loading="lazy" decoding="async" />
        </picture>
      )}
      <div className="hahmo-ad-sisus">
        <div className="hahmo-ad-yla">
          <span className={`hahmo-ad-logo ${logoClass}`.trim()}>
            <img src={logoSrc} alt={logoAlt} width={logoWidth} height={logoHeight} loading="lazy" decoding="async" />
          </span>
          <span className="hahmo-ad-merkki">{label}</span>
        </div>
        <h3 className="hahmo-ad-otsikko">{headline}</h3>
        {body && <p className="hahmo-ad-teksti">{body}</p>}
        <a
          className="hahmo-ad-nappi"
          href={href}
          target="_blank"
          rel="sponsored nofollow noopener"
          data-affbutton=""
          onClick={onCtaClick}
        >
          {ctaLabel}
        </a>
        <p className="hahmo-ad-huom">{disclaimer}</p>
      </div>
    </aside>
  );
}

/** Levin sivu, sama paikka ja sama sid kuin Lomarenkaan tavallisella mainoksella: Lomarengas ja Otso. */
export default function OtsoMainos({ sid, area }: { sid: string; area: LomarengasArea }) {
  const lang = useLang()
  const copy = OTSO_COPY[lang] ?? OTSO_COPY.en
  const href = buildLomarengasUrl(area, sid, lang)
  return (
    <HahmoKortti
      hahmo="otso"
      label={copy.label}
      logoSrc="/images/partners/lomarengas.png"
      logoAlt="Lomarengas"
      logoWidth={472}
      logoHeight={150}
      logoClass="hahmo-ad-logo--lomarengas"
      headline={copy.headline}
      body={copy.body}
      ctaLabel={copy.cta!}
      href={href}
      onCtaClick={() => trackAffiliateClick('lomarengas', `ad_unit:${sid}`, href)}
      disclaimer={copy.disclaimer}
      experiment
    />
  )
}
