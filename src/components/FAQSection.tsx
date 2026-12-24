import { Link } from 'react-router-dom'
import { useLang, useLocalePath, pick } from '../i18n/useLang'
import { useCopy } from '../locales/copy'
import { Kysymykset, Osio } from './osat/osat'

export interface FAQItem {
  q: string
  a: string
}

// Per-question deep links into the pages that back each answer (network FAQ
// model, same as laplandsnowmobile). Indexes follow the 6-question order in
// Home.copy.*.ts; link labels come from the localized nav strings.
const FAQ_ROUTE = {
  propertyTypes: '/property-types',
  whenToGo: '/when-to-go',
  levi: '/destinations/levi',
  saariselka: '/destinations/saariselka',
  inari: '/destinations/inari',
} as const
const FAQ_LINKS: (keyof typeof FAQ_ROUTE)[][] = [
  ['propertyTypes'], // 1 glass igloo cost → price windows per property type
  ['saariselka', 'inari'], // 2 best aurora base → the two auroral-oval destinations
  ['propertyTypes'], // 3 budget stays → entry-price tiers
  ['whenToGo'], // 4 best time for aurora → month-by-month calendar
  ['propertyTypes'], // 5 private saunas → cabin & villa amenities
  ['levi'], // 6 first-timers → Levi guide
]

const COPY = {
  en: {
    eyebrow: 'Lapland accommodation FAQ',
    h2: 'The questions travellers ask us most',
    lead: 'How the types of stay compare in price, when the northern lights show and where to start.',
  },
  fi: {
    eyebrow: 'Majoituksen UKK',
    h2: 'Kysymykset, joita meiltä kysytään useimmin',
    lead: 'Mikä on kallista ja mikä edullista, milloin revontulet näkyvät ja mistä kannattaa aloittaa.',
  },
  de: {
    eyebrow: 'FAQ zur Unterkunft',
    h2: 'Die Fragen, die uns Reisende am häufigsten stellen',
    lead: 'Was teuer ist und was nicht, wann Polarlichter zu sehen sind und wo Sie am besten anfangen.',
  },
  ja: {
    eyebrow: '宿泊のよくある質問',
    h2: '旅行者から最も多く寄せられる質問',
    lead: '料金の高い宿と手頃な宿、オーロラが見える時期、何から始めればよいかをまとめました。',
  },
  es: {
    eyebrow: 'Preguntas frecuentes',
    h2: 'Las preguntas que más nos hacen los viajeros',
    lead: 'Qué es caro y qué no, cuándo se ven las auroras y por dónde conviene empezar.',
  },
  'pt-BR': {
    eyebrow: 'Perguntas frequentes',
    h2: 'As perguntas que os viajantes mais nos fazem',
    lead: 'O que é caro e o que não é, quando a aurora aparece e por onde começar.',
  },
  'zh-CN': {
    eyebrow: '住宿常見問題',
    h2: '旅行者最常問我們的問題',
    lead: '哪些住宿較貴、哪些較實惠，何時看得到極光，以及該從哪裡開始。',
  },
  ko: {
    eyebrow: '숙박 FAQ',
    h2: '여행자들이 가장 자주 묻는 질문',
    lead: '어떤 숙소가 비싸고 어떤 숙소가 저렴한지, 오로라는 언제 보이는지, 어디서부터 시작하면 좋은지 정리했습니다.',
  },
  fr: {
    eyebrow: 'FAQ hébergement',
    h2: 'Les questions que les voyageurs nous posent le plus',
    lead: "Ce qui est cher et ce qui l'est moins, quand on voit des aurores et par où commencer.",
  },
  it: {
    eyebrow: 'FAQ sugli alloggi',
    h2: 'Le domande che i viaggiatori ci fanno più spesso',
    lead: "Che cosa costa di più e che cosa meno, quando si vede l'aurora e da dove conviene cominciare.",
  },
  nl: {
    eyebrow: 'Veelgestelde vragen',
    h2: 'De vragen die reizigers ons het vaakst stellen',
    lead: 'Wat duur is en wat niet, wanneer u het noorderlicht ziet en waar u het beste begint.',
  },
  sv: {
    eyebrow: 'Vanliga frågor om boende',
    h2: 'Frågorna som resenärer ställer oftast',
    lead: 'Vad som är dyrt och vad som är billigare, när norrskenet syns och var du bäst börjar.',
  },
}

/** Visible counterpart of the FAQPage JSON-LD emitted by Home. `items` comes
 * from the same localized Home.copy.*.ts schema block, so the on-page text
 * always matches the structured data. */
export default function FAQSection({ items }: { items: FAQItem[] }) {
  const lang = useLang()
  const to = useLocalePath()
  const chrome = useCopy()
  const c = pick(lang, COPY.en, COPY.fi, COPY.de, COPY.ja, COPY.es, COPY['pt-BR'], COPY['zh-CN'], COPY.ko, COPY.fr, COPY.it, COPY.nl, COPY.sv)

  if (items.length === 0) return null

  const navLabels: Record<keyof typeof FAQ_ROUTE, string> = {
    propertyTypes: chrome.nav.propertyTypes,
    whenToGo: chrome.nav.whenToGo,
    levi: chrome.nav.levi,
    saariselka: chrome.nav.saariselka,
    inari: chrome.nav.inari,
  }

  return (
    <Osio id="faq" yla="lumi" ala="jaa" otsikko={c.h2} johdanto={c.lead}>
      <Kysymykset
        items={items.map((f, i) => ({
          q: f.q,
          a: (
            <>
              <p>{f.a}</p>
              {(FAQ_LINKS[i] ?? []).length > 0 && (
                <p className="st-ukk-linkit">{FAQ_LINKS[i].map((key) => <Link key={key} to={to(FAQ_ROUTE[key])}>{navLabels[key]}</Link>)}</p>
              )}
            </>
          ),
        }))}
      />
    </Osio>
  )
}
