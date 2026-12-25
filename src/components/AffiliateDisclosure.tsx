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
    compact: 'Partnerlinks: Wir erhalten eine kleine Provision ohne Mehrkosten für Sie, wenn Sie buchen.',
    full: 'Diese Seite enthält Partnerlinks. Wenn Sie darüber buchen, erhält LaplandStays möglicherweise eine Provision ohne Mehrkosten für Sie.',
  },
  ja: {
    compact: 'アフィリエイトリンク：ご予約いただくと追加費用なしで手数料を受け取ります。',
    full: 'このページにはアフィリエイトリンクが含まれます。リンク経由でご予約いただいた場合、追加費用なしでLaplandStaysに手数料が支払われることがあります。',
  },
  es: {
    compact: 'Enlaces de afiliación: recibimos una pequeña comisión sin coste adicional cuando reserva.',
    full: 'Esta página contiene enlaces de afiliación. Si reserva a través de ellos, LaplandStays puede recibir una comisión sin coste adicional para usted.',
  },
  'pt-BR': {
    compact: 'Links de afiliados: recebemos uma pequena comissão sem custo extra quando você reserva.',
    full: 'Esta página contém links de afiliados. Se você reservar por eles, o LaplandStays pode receber uma comissão sem custo adicional para você.',
  },
  'zh-CN': {
    compact: '聯盟行銷連結：您預訂時我們獲得少量佣金，您不會有額外費用。',
    full: '本頁面包含聯盟行銷連結。如果您透過這些連結預訂，LaplandStays可能獲得佣金，您不會產生額外費用。',
  },
  ko: {
    compact: '제휴 링크: 예약 시 추가 비용 없이 소액의 수수료를 받습니다.',
    full: '이 페이지에는 제휴 링크가 포함되어 있습니다. 이 링크를 통해 예약하시면 귀하에게 추가 비용이 발생하지 않으며, LaplandStays가 수수료를 받습니다.',
  },
  fr: {
    compact: "Liens d'affiliation : nous percevons une petite commission sans coût supplémentaire lorsque vous réservez.",
    full: "Cette page contient des liens d'affiliation. Si vous réservez via ces liens, LaplandStays peut percevoir une commission sans coût supplémentaire pour vous.",
  },
  it: {
    compact: 'Link di affiliazione: riceviamo una piccola commissione senza costi aggiuntivi quando prenota.',
    full: 'Questa pagina contiene link di affiliazione. Se prenota tramite questi link, LaplandStays può ricevere una commissione senza costi aggiuntivi per Lei.',
  },
  nl: {
    compact: 'Affiliatelinks: we ontvangen een kleine commissie zonder extra kosten wanneer u boekt.',
    full: 'Deze pagina bevat affiliatelinks. Als u via deze links boekt, kan LaplandStays een commissie ontvangen zonder extra kosten voor u.',
  },
  sv: {
    compact: 'Affiliatelänkar: vi får en liten provision utan extra kostnad när du bokar.',
    full: 'Den här sidan innehåller affiliatelänkar. Om du bokar via dem kan LaplandStays få en provision utan extra kostnad för dig.',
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
