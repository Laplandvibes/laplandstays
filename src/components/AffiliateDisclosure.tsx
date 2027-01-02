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
    compact: 'Sivulla on mainoslinkkejä.',
    full: 'Sivulla on mainoslinkkejä.',
  },
  en: {
    compact: 'This page contains advertising links.',
    full: 'This page contains advertising links.',
  },
  de: {
    compact: 'Diese Seite enthält Werbelinks.',
    full: 'Diese Seite enthält Werbelinks.',
  },
  ja: {
    compact: 'このページには広告リンクが含まれます。',
    full: 'このページには広告リンクが含まれます。',
  },
  es: {
    compact: 'Esta página contiene enlaces publicitarios.',
    full: 'Esta página contiene enlaces publicitarios.',
  },
  'pt-BR': {
    compact: 'Esta página contém links publicitários.',
    full: 'Esta página contém links publicitários.',
  },
  'zh-CN': {
    compact: '本頁面包含廣告連結。',
    full: '本頁面包含廣告連結。',
  },
  ko: {
    compact: '이 페이지에는 광고 링크가 있습니다.',
    full: '이 페이지에는 광고 링크가 있습니다.',
  },
  fr: {
    compact: "Cette page contient des liens publicitaires.",
    full: "Cette page contient des liens publicitaires.",
  },
  it: {
    compact: 'Questa pagina contiene link pubblicitari.',
    full: 'Questa pagina contiene link pubblicitari.',
  },
  nl: {
    compact: 'Deze pagina bevat advertentielinks.',
    full: 'Deze pagina bevat advertentielinks.',
  },
  sv: {
    compact: 'Sidan innehåller annonslänkar.',
    full: 'Sidan innehåller annonslänkar.',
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
