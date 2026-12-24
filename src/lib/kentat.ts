import type { Lang } from '../i18n/useLang'

/**
 * Lentoaseman koodi näkyvässä tekstissä vaihtuu kaupungin nimeksi lukijan kielellä (SAANNOT 129: lyhenne ei ole paikan nimen tilalla).
 * Nimen perässä suluissa oleva koodi, "Kittilä (KTT)", jää ennalleen. Suomen taivutetut muodot on kirjoitettu suoraan teksteihin.
 */
const NIMET: Record<string, { latin: string } & Partial<Record<Lang, string>>> = {
  KTT: { latin: 'Kittilä', ja: 'キッティラ', ko: '키틸래', 'zh-CN': '基蒂萊' },
  RVN: { latin: 'Rovaniemi', ja: 'ロヴァニエミ', ko: '로바니에미', 'zh-CN': '羅瓦涅米' },
  IVL: { latin: 'Ivalo', ja: 'イヴァロ', ko: '이발로', 'zh-CN': '伊瓦洛' },
  KAO: { latin: 'Kuusamo', ja: 'クーサモ', ko: '쿠사모', 'zh-CN': '庫薩莫' },
  ENF: { latin: 'Enontekiö', ja: 'エノンテキオ', ko: '에논테키외', 'zh-CN': '埃農泰基厄' },
  HEL: { latin: 'Helsinki', sv: 'Helsingfors', 'pt-BR': 'Helsinque', ja: 'ヘルシンキ', ko: '헬싱키', 'zh-CN': '赫爾辛基' },
  LHR: { latin: 'London', fi: 'Lontoo', fr: 'Londres', es: 'Londres', 'pt-BR': 'Londres', it: 'Londra', nl: 'Londen', ja: 'ロンドン', ko: '런던', 'zh-CN': '倫敦' },
  CDG: { latin: 'Paris', fi: 'Pariisi', es: 'París', it: 'Parigi', nl: 'Parijs', ja: 'パリ', ko: '파리', 'zh-CN': '巴黎' },
  AMS: { latin: 'Amsterdam', es: 'Ámsterdam', 'pt-BR': 'Amsterdã', ja: 'アムステルダム', ko: '암스테르담', 'zh-CN': '阿姆斯特丹' },
  FRA: { latin: 'Frankfurt', fr: 'Francfort', es: 'Fráncfort', it: 'Francoforte', ja: 'フランクフルト', ko: '프랑크푸르트', 'zh-CN': '法蘭克福' },
  ZRH: { latin: 'Zürich', en: 'Zurich', fr: 'Zurich', es: 'Zúrich', 'pt-BR': 'Zurique', it: 'Zurigo', ja: 'チューリッヒ', ko: '취리히', 'zh-CN': '蘇黎世' },
  BCN: { latin: 'Barcelona', fr: 'Barcelone', it: 'Barcellona', ja: 'バルセロナ', ko: '바르셀로나', 'zh-CN': '巴塞隆納' },
  MAD: { latin: 'Madrid', 'pt-BR': 'Madri', ja: 'マドリード', ko: '마드리드', 'zh-CN': '馬德里' },
}

export const kentanNimi = (koodi: string, lang: Lang): string => NIMET[koodi]?.[lang] ?? NIMET[koodi]?.latin ?? koodi

export const kentat = (teksti: string, lang: Lang): string =>
  teksti.replace(/(?<![(（A-Za-z])(KTT|RVN|IVL|KAO|ENF|HEL|LHR|CDG|AMS|FRA|ZRH|BCN|MAD)(?![)）A-Za-z])/g, (k) => kentanNimi(k, lang))
