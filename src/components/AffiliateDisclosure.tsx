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
    compact: 'Diese Seite enthält Partnerlinks. Bei Buchungen erhalten wir eine kleine Provision. Das kostet Sie nichts.',
    full: 'Diese Seite enthält Partnerlinks. Wenn Sie darüber buchen, erhält LaplandStays eine kleine Provision. Das kostet Sie nichts.',
  },
  ja: {
    compact: 'アフィリエイトリンクを含みます。予約で少額の手数料を得ますが、追加費用はありません。',
    full: 'このページにはアフィリエイトリンクが含まれます。リンク経由でご予約いただくと、LaplandStaysが少額の手数料を受け取ります。お客様に追加費用はかかりません。',
  },
  es: {
    compact: 'Esta página tiene enlaces de afiliación. Si reserva, recibimos una pequeña comisión sin coste para usted.',
    full: 'Esta página contiene enlaces de afiliación. Si reserva a través de ellos, LaplandStays recibe una pequeña comisión y a usted no le cuesta nada.',
  },
  'pt-BR': {
    compact: 'Esta página tem links de afiliados. Ganhamos uma pequena comissão na sua reserva, sem custo para você.',
    full: 'Esta página contém links de afiliados. Se você reservar por eles, o LaplandStays recebe uma pequena comissão, sem custo para você.',
  },
  'zh-CN': {
    compact: '本頁有聯盟行銷連結。您預訂時我們會獲得少量佣金，您不必多付費用。',
    full: '本頁面包含聯盟行銷連結。如果您透過這些連結預訂，LaplandStays會獲得少量佣金，您不必多付任何費用。',
  },
  ko: {
    compact: '제휴 링크가 있습니다. 예약하시면 저희가 소액의 수수료를 받으며, 추가 비용은 들지 않습니다.',
    full: '이 페이지에는 제휴 링크가 있습니다. 이 링크로 예약하시면 LaplandStays가 소액의 수수료를 받으며, 추가 비용은 들지 않습니다.',
  },
  fr: {
    compact: "Cette page contient des liens d'affiliation. Nous touchons une petite commission si vous réservez, et cela ne vous coûte rien.",
    full: "Cette page contient des liens d'affiliation. Si vous réservez via ces liens, LaplandStays touche une petite commission et cela ne vous coûte rien.",
  },
  it: {
    compact: 'Questa pagina contiene link di affiliazione. Se prenota, riceviamo una piccola commissione. Non Le costa nulla.',
    full: 'Questa pagina contiene link di affiliazione. Se prenota tramite questi link, LaplandStays riceve una piccola commissione. Non Le costa nulla.',
  },
  nl: {
    compact: 'Deze pagina bevat affiliatelinks. Als u boekt, krijgen we een kleine commissie. Dat kost u niets.',
    full: 'Deze pagina bevat affiliatelinks. Als u via deze links boekt, krijgt LaplandStays een kleine commissie. Dat kost u niets.',
  },
  sv: {
    compact: 'Sidan har affiliatelänkar. Vi får en liten provision när du bokar, utan kostnad för dig.',
    full: 'Den här sidan innehåller affiliatelänkar. Om du bokar via dem får LaplandStays en liten provision, utan extra kostnad för dig.',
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
