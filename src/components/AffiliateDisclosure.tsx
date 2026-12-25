import { useLang, type Lang } from '../i18n/useLang'

interface AffiliateDisclosureProps {
  /** Override the auto-detected language. If omitted, uses the current route's lang. */
  lang?: Lang
  className?: string
  /** `compact` for inline-near-CTA placement, `full` for footer/page-top blocks. */
  variant?: 'compact' | 'full'
}

const TEXT: Record<Lang, { compact: string; full: string }> = {
  fi: {
    compact: 'Kumppanuuslinkkejä. Saamme varauksestasi pienen provision, eikä se maksa sinulle mitään.',
    full: 'Sivulla on kumppanuuslinkkejä. Kun varaat niiden kautta, saamme pienen provision, eikä se maksa sinulle mitään.',
  },
  en: {
    compact: 'This page has affiliate links. We earn a small commission when you book, and it costs you nothing.',
    full: 'This page has affiliate links. If you book through them, LaplandStays earns a small commission, and it costs you nothing.',
  },
  de: {
    compact: 'Diese Seite enthält Partnerlinks. Wenn Sie buchen, erhalten wir eine kleine Provision, und das kostet Sie nichts.',
    full: 'Diese Seite enthält Partnerlinks. Wenn Sie darüber buchen, erhält LaplandStays eine kleine Provision, und das kostet Sie nichts.',
  },
  ja: {
    compact: 'このページにはアフィリエイトリンクがあります。ご予約いただくと当サイトが少額の手数料を受け取りますが、お客様の負担はありません。',
    full: 'このページにはアフィリエイトリンクがあります。リンク経由でご予約いただくと、LaplandStaysが少額の手数料を受け取りますが、お客様の負担はありません。',
  },
  es: {
    compact: 'Esta página contiene enlaces de afiliación. Cuando reserva, recibimos una pequeña comisión, y a usted no le cuesta nada.',
    full: 'Esta página contiene enlaces de afiliación. Si reserva a través de ellos, LaplandStays recibe una pequeña comisión, y a usted no le cuesta nada.',
  },
  'pt-BR': {
    compact: 'Esta página contém links de afiliados. Quando você reserva, recebemos uma pequena comissão, e isso não custa nada para você.',
    full: 'Esta página contém links de afiliados. Se você reservar por eles, o LaplandStays recebe uma pequena comissão, e isso não custa nada para você.',
  },
  'zh-CN': {
    compact: '本頁包含聯盟行銷連結。您預訂時，我們會獲得少量佣金，您不必多付任何費用。',
    full: '本頁包含聯盟行銷連結。如果您透過這些連結預訂，LaplandStays會獲得少量佣金，您不必多付任何費用。',
  },
  ko: {
    compact: '이 페이지에는 제휴 링크가 있습니다. 예약하시면 저희가 소액의 수수료를 받으며, 고객님이 추가로 내시는 비용은 없습니다.',
    full: '이 페이지에는 제휴 링크가 있습니다. 이 링크로 예약하시면 LaplandStays가 소액의 수수료를 받으며, 고객님이 추가로 내시는 비용은 없습니다.',
  },
  fr: {
    compact: "Cette page contient des liens d'affiliation. Quand vous réservez, nous touchons une petite commission, et cela ne vous coûte rien.",
    full: "Cette page contient des liens d'affiliation. Si vous réservez via ces liens, LaplandStays touche une petite commission, et cela ne vous coûte rien.",
  },
  it: {
    compact: 'Questa pagina contiene link di affiliazione. Quando prenota riceviamo una piccola commissione, e a Lei non costa nulla.',
    full: 'Questa pagina contiene link di affiliazione. Se prenota tramite questi link, LaplandStays riceve una piccola commissione, e a Lei non costa nulla.',
  },
  nl: {
    compact: 'Deze pagina bevat affiliatelinks. Als u boekt, krijgen wij een kleine commissie, en dat kost u niets.',
    full: 'Deze pagina bevat affiliatelinks. Als u via deze links boekt, krijgt LaplandStays een kleine commissie, en dat kost u niets.',
  },
  sv: {
    compact: 'Sidan har affiliatelänkar. Vi får en liten provision när du bokar, och det kostar dig inget.',
    full: 'Sidan har affiliatelänkar. Om du bokar via dem får LaplandStays en liten provision, och det kostar dig inget.',
  },
}

export default function AffiliateDisclosure({
  lang,
  className = '',
  variant = 'full',
}: AffiliateDisclosureProps) {
  const auto = useLang()
  const resolved: Lang = lang ?? auto
  const text = TEXT[resolved][variant]

  return <p className={`st-pieni ${className}`.trim()} role="note">{text}</p>
}
