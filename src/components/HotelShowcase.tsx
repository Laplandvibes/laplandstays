import { Link } from 'react-router-dom'
import { HOTEL_SEARCH_FOR, hakuPaivilla, hotellinHinnat, hotellipalvelut } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useValinta, useMatkapaivat } from '../lib/matkapaivat'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { useCopy } from '../i18n/useCopy'
import { preloadLazyCopy } from '../i18n/lazyCopy'
import { useCopy as useSiteCopy } from '../locales/copy'
import { PROPERTY_BOOKING } from '../data/propertyBooking'
import { HOTELLIT, PAIKAT, POIMINNAT, type HotelliAvain, type HotelliPaikka } from '../data/etusivunHotellit'
import { KuvanTekija } from './KuvienTekijat'
import enCopy from './HotelShowcase.copy.en'
import type { HotelShowcaseCopy } from './HotelShowcase.copy.types'
import { Nuoli } from './osat/osat'
import { sido, sidoLuvut, taustat } from './osat/apu'

const loaders: Record<Lang, () => Promise<{ default: HotelShowcaseCopy }>> = {
  en: () => import('./HotelShowcase.copy.en'),
  fi: () => import('./HotelShowcase.copy.fi'),
  de: () => import('./HotelShowcase.copy.de'),
  ja: () => import('./HotelShowcase.copy.ja'),
  es: () => import('./HotelShowcase.copy.es'),
  'pt-BR': () => import('./HotelShowcase.copy.ptBR'),
  'zh-CN': () => import('./HotelShowcase.copy.zhCN'),
  ko: () => import('./HotelShowcase.copy.ko'),
  fr: () => import('./HotelShowcase.copy.fr'),
  it: () => import('./HotelShowcase.copy.it'),
  nl: () => import('./HotelShowcase.copy.nl'),
  sv: () => import('./HotelShowcase.copy.sv'),
}
const cache: Partial<Record<Lang, HotelShowcaseCopy>> = { en: enCopy }
preloadLazyCopy(cache, loaders)

const NAVI = { rovaniemi: 'rovaniemi', levi: 'levi', yllas: 'yllas', saariselka: 'saariselka', ruka: 'ruka', inari: 'inari', 'pyha-luosto': 'pyhaLuosto' } as const satisfies Record<HotelliPaikka, string>
/** Kumppanien viralliset logot omissa väreissään (sääntö 150). Trip.com: sivuston oma logo 2.1.2027, Sembo: kumppaniaineisto. */
const LOGOT = { Sembo: { src: '/images/partners/sembo-nappi.webp', width: 350, height: 96 }, 'Trip.com': { src: '/images/partners/tripcom.webp', width: 282, height: 68 } } as const
function Logo({ palvelu, alt = '' }: { palvelu: keyof typeof LOGOT; alt?: string }) {
  return <img {...LOGOT[palvelu]} alt={alt} className={palvelu === 'Sembo' ? 'st-logo st-logo--sembo' : 'st-logo'} loading="lazy" decoding="async" />
}
/** Kuvan kulmassa palvelu, johon kortin ainoa nappi vie. */
function Palvelut({ lang }: { lang: Lang }) {
  return <span className="st-palvelut">{hotellipalvelut(lang).map((p) => <Logo key={p} palvelu={p} alt={p} />)}</span>
}

const KOOT = '(max-width: 639px) 88vw, (max-width: 1023px) 46vw, 480px'

/**
 * Etusivun hotellit ja iglut: välilehti jokaiselle paikkakunnalle ja poiminnat ensimmäisenä. Hinnan linkkiin tulevat hakukortissa valitut
 * päivät ja vieraat. Kun sama hotelli on lukijan kielellä kahdessa palvelussa, kortissa on nappi kumpaankin.
 */
export default function HotelShowcase() {
  const lang = useLang()
  const to = useLocalePath()
  const c = useCopy<HotelShowcaseCopy>(enCopy, loaders, cache)
  const nav = useSiteCopy().nav
  const [valinta, setValinta] = useValinta<HotelliPaikka | 'poiminnat'>('hotellipaikka', () => 'poiminnat')
  const [, , paivat] = useMatkapaivat()

  const paikka = PAIKAT.find((p) => p.paikka === valinta)
  const avaimet: readonly HotelliAvain[] = paikka?.hotellit ?? POIMINNAT
  const haut = paikka ? c.all[paikka.paikka].map((h) => ({ ...h, sid: `home_all_${h.haku}`, href: hakuPaivilla(HOTEL_SEARCH_FOR(lang)[h.haku], paivat) })) : []
  // Kahden hotellin paikassa kolmas kortti on kaikkien majoitusten haku, joten rivi on täysi.
  const hakukortti = avaimet.length % 3 === 2 && haut[0]

  return (
    <section id="hotellit" className="ev-osio st-osa st-hotelliosio" style={taustat('jaa', 'jaa')}>
      <div className="ev-sisus">
        <div className="st-mokit-otsake">
          <div>
            <h2 className="ev-h2">{sido(c.h2)}</h2>
            <p>{c.lead}</p>
          </div>
        </div>

        <div className="st-valilehdet st-valilehdet--kohteet" role="tablist" aria-label={c.h2}>
          <button type="button" role="tab" aria-selected={!paikka} onClick={() => setValinta('poiminnat')}>{c.picks}</button>
          {PAIKAT.map((p) => (
            <button key={p.paikka} type="button" role="tab" aria-selected={valinta === p.paikka} onClick={() => setValinta(p.paikka)}>{nav[NAVI[p.paikka]]}</button>
          ))}
        </div>

        <div className="st-mokit st-mokit--rivi" key={valinta}>
          {avaimet.map((k) => {
            const h = HOTELLIT[k]
            const b = PROPERTY_BOOKING[k]!
            const kuva = `/images/uusi/hotelli-${k}`
            const hinnat = hotellinHinnat(b, `home_${b.slug}`, lang, paivat)
            return (
              <article key={k} className="ev-kortti st-hotelliruutu">
                <div className="ev-kortti-kuva">
                  <img src={`${kuva}.webp`} srcSet={`${kuva}-640.webp 640w, ${kuva}.webp 1200w`} sizes={KOOT} alt={h.nimi} translate="no" loading="lazy" decoding="async" />
                  <KuvanTekija src={`${kuva}.webp`} />
                  {hinnat.length === 1 && <Palvelut lang={lang} />}
                </div>
                <div className="ev-kortti-teksti">
                  <p className="st-hotelliruutu-paikka">{nav[NAVI[h.paikka]]}</p>
                  <h3 translate="no">{h.nimi}</h3>
                  <p>{sidoLuvut(c.notes[k])}</p>
                  <div className="st-hotellihinta">
                    {hinnat.length > 1 && <span aria-hidden="true">{c.cta}</span>}
                    {hinnat.map((n) => (
                      <a key={n.sid} href={n.href} target="_blank" rel="sponsored nofollow noopener" aria-label={`${h.nimi}: ${c.cta}${n.palvelu ? `, ${n.palvelu}` : ''}`} onClick={() => trackAffiliateClick('lodging', n.sid, n.href)} className={n.palvelu ? 'ev-nappi ev-nappi--toinen st-logonappi' : 'ev-nappi'}>{n.palvelu ? <Logo palvelu={n.palvelu} /> : c.cta}<Nuoli suunta="ulos" /></a>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
          {hakukortti && paikka && (
            <article className="ev-kortti st-hotelliruutu">
              <div className="ev-kortti-kuva"><img src={`/images/uusi/yla-${paikka.paikka}-1200.webp`} srcSet={`/images/uusi/yla-${paikka.paikka}-768.webp 768w, /images/uusi/yla-${paikka.paikka}-1200.webp 1200w`} sizes={KOOT} alt="" loading="lazy" decoding="async" /><KuvanTekija src={`/images/uusi/yla-${paikka.paikka}.webp`} /><Palvelut lang={lang} /></div>
              <div className="ev-kortti-teksti">
                <p className="st-hotelliruutu-paikka">{nav[NAVI[paikka.paikka]]}</p>
                <h3>{hakukortti.nimi}</h3>
                <p>{c.allNote}</p>
                <div className="st-hotellihinta">
                  <a href={hakukortti.href} target="_blank" rel="sponsored nofollow noopener" aria-label={`${hakukortti.nimi}: ${c.cta}`} onClick={() => trackAffiliateClick('lodging', hakukortti.sid, hakukortti.href)} className="ev-nappi">{c.cta}<Nuoli suunta="ulos" /></a>
                </div>
              </div>
            </article>
          )}
        </div>

        {paikka && (
          <div className="st-mokit-ala">
            <Link to={to(`/destinations/${paikka.paikka}`)} className="ev-nappi ev-nappi--toinen">{c.guide[paikka.paikka]}<Nuoli /></Link>
            {!hakukortti && haut.map((h) => (
              <a key={h.haku} href={h.href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', h.sid, h.href)} className="ev-linkki"><span>{h.nimi}</span><Nuoli suunta="ulos" /></a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
