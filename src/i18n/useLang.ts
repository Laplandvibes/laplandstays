import { clusterOf } from './pageClusters'
import { useLocation } from 'react-router-dom'

export type Lang = 'en' | 'fi' | 'de' | 'ja' | 'es' | 'pt-BR' | 'zh-CN' | 'ko' | 'fr' | 'it' | 'nl' | 'sv'

/** The language a path belongs to. Usable outside the router (main.tsx warms the copy chunk with it). */
export function langFromPath(pathname: string): Lang {
  if (pathname === '/fi' || pathname.startsWith('/fi/')) return 'fi'
  if (pathname === '/de' || pathname.startsWith('/de/')) return 'de'
  if (pathname === '/ja' || pathname.startsWith('/ja/')) return 'ja'
  if (pathname === '/es' || pathname.startsWith('/es/')) return 'es'
  if (pathname === '/br' || pathname.startsWith('/br/')) return 'pt-BR'
  if (pathname === '/cn' || pathname.startsWith('/cn/')) return 'zh-CN'
  if (pathname === '/kr' || pathname.startsWith('/kr/')) return 'ko'
  if (pathname === '/fr' || pathname.startsWith('/fr/')) return 'fr'
  if (pathname === '/it' || pathname.startsWith('/it/')) return 'it'
  if (pathname === '/nl' || pathname.startsWith('/nl/')) return 'nl'
  if (pathname === '/sv' || pathname.startsWith('/sv/')) return 'sv'
  return 'en'
}

export function useLang(): Lang {
  const { pathname } = useLocation()
  return langFromPath(pathname)
}

const URL_PREFIX: Record<Lang, string> = {
  en: '',
  fi: '/fi',
  de: '/de',
  ja: '/ja',
  es: '/es',
  'pt-BR': '/br',
  'zh-CN': '/cn',
  ko: '/kr',
  fr: '/fr',
  it: '/it',
  nl: '/nl',
  sv: '/sv',
}

export function useLocalePath() {
  const lang = useLang()
  return (path: string): string => {
    if (lang === 'en') return path
    const prefix = URL_PREFIX[lang]
    if (path === '/') return prefix
    // Sivulla voi olla tällä kielellä oma polku (/glass-igloos on suomeksi /iglumajoitus). Uutisen linkki vei ennen tätä 404-sivulle.
    const oma = clusterOf('en', path)?.paths[lang] ?? path
    return `${prefix}${oma.startsWith('/') ? oma : `/${oma}`}`
  }
}

export function useHtmlLang(): string {
  const lang = useLang()
  if (lang === 'fi') return 'fi-FI'
  if (lang === 'de') return 'de-DE'
  if (lang === 'ja') return 'ja-JP'
  if (lang === 'es') return 'es-ES'
  if (lang === 'pt-BR') return 'pt-BR'
  // /cn/ on Taiwanin perinteistä kiinaa (17.9.2026, scripts/zh-hant.mjs): koodin avain pysyy zh-CN,
  // sivun kieli on zh-Hant. Sama koodi prerenderissä (bcp47) ja SEO.tsx:ssä.
  if (lang === 'zh-CN') return 'zh-Hant'
  if (lang === 'ko') return 'ko-KR'
  if (lang === 'fr') return 'fr-FR'
  if (lang === 'it') return 'it-IT'
  if (lang === 'nl') return 'nl-NL'
  if (lang === 'sv') return 'sv-SE'
  return 'en-US'
}

/** Strip the locale prefix from a path, returning the EN equivalent. */
export function stripLocale(path: string): string {
  const m = path.match(/^\/(fi|de|ja|es|br|cn|kr|fr|it|nl|sv)(\/|$)/)
  if (m) {
    return path.replace(/^\/(fi|de|ja|es|br|cn|kr|fr|it|nl|sv)/, '') || '/'
  }
  return path
}

/** Build a locale-prefixed path for the given lang. */
export function localePath(lang: Lang, path: string): string {
  if (lang === 'en') return path
  const prefix = URL_PREFIX[lang]
  if (path === '/') return prefix
  return `${prefix}${path.startsWith('/') ? path : `/${path}`}`
}

/**
 * Pick a string for the current lang. If a locale is omitted, it falls back to EN.
 */
export function pick<T>(
  lang: Lang,
  en: T,
  fi: T,
  de?: T,
  ja?: T,
  es?: T,
  ptBR?: T,
  zhCN?: T,
  ko?: T,
  fr?: T,
  it?: T,
  nl?: T,
  sv?: T,
): T {
  if (lang === 'fi') return fi
  if (lang === 'de') return de !== undefined ? de : en
  if (lang === 'ja') return ja !== undefined ? ja : en
  if (lang === 'es') return es !== undefined ? es : en
  if (lang === 'pt-BR') return ptBR !== undefined ? ptBR : en
  if (lang === 'zh-CN') return zhCN !== undefined ? zhCN : en
  if (lang === 'ko') return ko !== undefined ? ko : en
  if (lang === 'fr') return fr !== undefined ? fr : en
  if (lang === 'it') return it !== undefined ? it : en
  if (lang === 'nl') return nl !== undefined ? nl : en
  if (lang === 'sv') return sv !== undefined ? sv : en
  return en
}
