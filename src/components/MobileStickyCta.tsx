import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { buildAffiliateUrl } from '../lib/affiliate'
import { useLang, type Lang } from '../i18n/useLang'
import { trackAffiliateClick } from '../lib/analytics'
import { useCopy } from '../locales/copy'
import { Nuoli } from './osat/osat'

// Dedicated SID so partner reports / GA4 can attribute mobile sticky-bar clicks
// separately from the hero CTA (different placement, different intent).
// Built per language, not per module load: `locale` decides whether the Worker
// sends the visitor to Sembo (fi) or Trip.com.
const stickyHrefFor = (lang: Lang) => buildAffiliateUrl({
  partner: 'hotels',
  sid: 'mobile_sticky_cta',
  destination: 'Rovaniemi, Finland',
  lang,
})

/**
 * Mobile-only sticky bottom CTA, surfaces the primary booking action so
 * users who never scroll past the hero still have one tap to the lodging partner.
 *
 * - Shows after the user scrolls past the hero search widget (~600 px).
 * - Hidden on desktop (≥ lg breakpoint) since the nav "Book Now" pill is
 *   always visible there.
 * - Hidden on policy / utility routes, those are read-only legal pages.
 * - While the cookie question is open the bar sits right above it: src/shared/evasteet/lippu.ts sets
 *   --lv-lippu-korkeus on <html> (the question is full width at the bottom of a phone screen).
 */

// Matches /privacy, /terms, /cookie-policy under any locale prefix
// (en '', /fi, /de, /ja, /es, /br, /cn, /kr, /fr, /it, /nl), trailing slash optional.
const HIDE_ON_PATHS = /\/(privacy|terms|cookie-policy)\/?$/

export default function MobileStickyCta() {
  const [visible, setVisible] = useState(false)
  const lang = useLang()
  const stickyHref = stickyHrefFor(lang)
  const { pathname } = useLocation()
  const c = useCopy().mobileStickyCta

  useEffect(() => {
    if (HIDE_ON_PATHS.test(pathname)) {
      setVisible(false)
      return
    }
    const onScroll = () => {
      setVisible(window.scrollY > 600)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  if (HIDE_ON_PATHS.test(pathname) || !visible) return null

  return (
    <div className="st-alanappi" style={{ bottom: 'var(--lv-lippu-korkeus, 0px)', paddingBottom: 'max(0px, env(safe-area-inset-bottom) - var(--lv-lippu-korkeus, 0px))' }}>
      <p>{c.headline}</p>
      <a href={stickyHref} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lodging', 'mobile_sticky_cta', stickyHref)} className="ev-nappi ev-nappi--teko">{c.cta}<Nuoli suunta="ulos" /></a>
    </div>
  )
}
