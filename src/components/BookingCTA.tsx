import { HOTEL_SEARCH_FOR } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, type Lang } from '../i18n/useLang'
import { useCopy } from '../i18n/useCopy'
import { preloadLazyCopy } from '../i18n/lazyCopy'
import enCopy from './BookingCTA.copy.en'
import type { Copy } from './BookingCTA.copy.types'
import { korttikuva } from '../data/kuvat'
import { KuvanTekija } from './KuvienTekijat'
import { Nuoli, Osio } from './osat/osat'
import { pilkuin, sido, sidoLuvut } from './osat/apu'


const loaders: Record<Lang, () => Promise<{ default: Copy }>> = {
  'en': () => import('./BookingCTA.copy.en'),
  'fi': () => import('./BookingCTA.copy.fi'),
  'de': () => import('./BookingCTA.copy.de'),
  'ja': () => import('./BookingCTA.copy.ja'),
  'es': () => import('./BookingCTA.copy.es'),
  'pt-BR': () => import('./BookingCTA.copy.ptBR'),
  'zh-CN': () => import('./BookingCTA.copy.zhCN'),
  'ko': () => import('./BookingCTA.copy.ko'),
  'fr': () => import('./BookingCTA.copy.fr'),
  'it': () => import('./BookingCTA.copy.it'),
  'nl': () => import('./BookingCTA.copy.nl'),
  'sv': () => import('./BookingCTA.copy.sv'),
}

const cache: Partial<Record<Lang, Copy>> = {}

/**
 * Oma sid tälle osiolle (13.11.2026). HOTEL_SEARCH_FOR antaa linkit valmiilla sidillä `hero_cta` / `destination_levi`, joten
 * tämän osion klikit ja näytöt sekoittuivat Workerin lokissa heron ja kohdekorttien kanssa: osion paikkaa ei voinut mitata.
 */
function omaSid(href: string, sid: string): string {
  const u = new URL(href)
  u.searchParams.set('sid', sid)
  return u.toString()
}
preloadLazyCopy(cache, loaders)

const POSTI = 'info@laplandvibes.com'
/** Tekstissä oleva sähköpostiosoite linkkinä. */
const sahkoposti = (teksti: string) => {
  const [ennen, jalkeen] = teksti.split(POSTI)
  return jalkeen === undefined ? teksti : <>{ennen}<a href={`mailto:${POSTI}`}>{POSTI}</a>{jalkeen}</>
}

export default function BookingCTA() {
  const lang = useLang()
  const c = useCopy<Copy>(enCopy, loaders, cache)
  const primaryHref = omaSid(HOTEL_SEARCH_FOR(lang).lapland, 'final_cta_primary')
  const secondaryHref = omaSid(HOTEL_SEARCH_FOR(lang).levi, 'final_cta_secondary')
  const onPrimary = () => trackAffiliateClick('lodging', 'final_cta_primary', primaryHref)
  const onSecondary = () => trackAffiliateClick('lodging', 'final_cta_secondary', secondaryHref)

  const kuva = korttikuva('varaus-tupa')

  return (
    <Osio yla="jaa" ala="lumi">
      <div className="ev-paneeli">
        <div className="ev-jako">
          <div className="ev-jako-kuva">
            <img src={kuva.src} srcSet={kuva.srcSet} sizes="(max-width: 1023px) 100vw, 780px" alt={c.h2} loading="lazy" decoding="async" />
            <KuvanTekija src={kuva.src} />
          </div>
          <div className="ev-jako-teksti ev-jako-teksti--vasen">
            <h2 className="ev-h2">{sido(c.h2)}</h2>
            <p>{sidoLuvut(c.lead)}</p>
            <div className="st-napit">
              <a href={primaryHref} target="_blank" rel="sponsored nofollow noopener" onClick={onPrimary} className="ev-nappi ev-nappi--teko">{c.primaryCta}<Nuoli suunta="ulos" /></a>
              <a href={secondaryHref} target="_blank" rel="sponsored nofollow noopener" onClick={onSecondary} className="ev-nappi ev-nappi--toinen">{c.secondaryCta}<Nuoli suunta="ulos" /></a>
            </div>
          </div>
        </div>
        <dl className="st-ankkurit">
          {c.seasonAnchors.map((a) => (
            <div key={a.label}>
              <dt>{a.label}</dt>
              <dd>{pilkuin(a.value, lang)}{a.sub && <small>{a.sub}</small>}</dd>
            </div>
          ))}
        </dl>
        <ul className="st-lupaukset">
          {c.trust.map((t) => <li key={t.title}><b>{t.title}</b><span className="st-vain-iso">{sahkoposti(t.body)}</span></li>)}
        </ul>
      </div>
      <p className="st-pieni mt-4">{c.bestTimeLabel}</p>
    </Osio>
  )
}
