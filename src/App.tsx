import type { ReactNode } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AppPromoNudge } from './components/AppPromo'
import { useEffect, Suspense } from 'react'
import Latausraja from './components/Latausraja'
import { sivu } from './lib/lataus'
import Nav from './components/Nav'
import Footer from './components/Footer'
import KuvienTekijat from './components/KuvienTekijat'
import { ALAOSA_TEKSTIT } from './components/alaosaTekstit'
import Evastelippu from './shared/evasteet/Evastelippu';
import OsioonVieritys from './shared/OsioonVieritys';
import { EVASTEET } from './evasteasetukset';
import MobileStickyCta from './components/MobileStickyCta'
import NewsletterPopup from './components/NewsletterPopup'
import { useLang, useLocalePath, useHtmlLang } from './i18n/useLang'
import LocaleAutoRedirect from './i18n/LocaleAutoRedirect'
import { useCopy } from './locales/copy'

/**
 * 🔴 The app layout's landmark, EXCEPT on /terms.
 *
 * shared/Legal/TermsContent opens its own <main>; nesting it inside this one is
 * invalid HTML and gives a screen reader two "main" regions. Its siblings
 * PrivacyContent/CookieContent open a <div>, so only /terms is affected.
 * Measured from the rendered DOM 2026-08-13 (12 network sites) -- the raw HTML
 * has zero <main> elements, so this is invisible to grep.
 *
 * Do NOT "simplify" this back to a plain <main>.
 */
function MainOrDiv({ children }: { children?: ReactNode }) {
  const { pathname } = useLocation();
  const Tag = /(^|\/)terms\/?$/.test(pathname) ? 'div' : 'main';
  const etusivu = /^\/(?:[a-z]{2}\/?)?$/.test(pathname);
  // Yläosa (.st-hero) varaa itse kiinteän yläpalkin korkeuden, muut sivut saavat sen st-main-luokasta (st.css).
  return <Tag className={`st-main flex-1 bg-lumi${etusivu ? ' st-etusivu' : ''}`}>{children}</Tag>;
}

/** Alaosan tietorivin osat näkyvät omina riveinään, joten jokainen niistä alkaa isolla kirjaimella. */
const isotAlut = (t: string) => t.split(' · ').map((o) => o.charAt(0).toLocaleUpperCase() + o.slice(1)).join(' · ')

function FooterWrapper() {
  const lang = useLang()
  const to = useLocalePath()
  const c = useCopy()
  const FOOTER_PILLARS = [
    { name: c.nav.news, href: to('/news') },
    { name: c.nav.propertyTypes, href: to('/property-types') },
    { name: c.nav.whenToGo, href: to('/when-to-go') },
    { name: c.nav.transport, href: to('/transport') },
    { name: c.nav.cabins, href: to('/cabins') },
    { name: c.nav.about, href: to('/about') },
    { name: c.networkHub.huskySafaris, href: 'https://laplandhuskysafaris.com' },
    { name: c.networkHub.skiResorts, href: 'https://laplandskiresorts.com' },
  ]
  const FOOTER_EXTRA_LEGAL = [
    { to: to('/editorial-policy'), label: c.footerExtraLegal.editorialPolicy },
    { to: to('/about'), label: c.footerExtraLegal.about },
  ]
  return (
    <Footer
      pillarLinks={FOOTER_PILLARS}
      editorialNote={isotAlut(c.footerEditorialNote)}
      extraLegalLinks={FOOTER_EXTRA_LEGAL}
      // Tekstit samat kuin laplandvibes.comin alaosassa (SAANNOT 103). Vain omien linkkien otsikko on sivuston oma aihe.
      dict={{ ...ALAOSA_TEKSTIT[lang], travelGuideKicker: c.hero.eyebrow.split(' · ')[0] }}
      photoCredits={<KuvienTekijat />}
    />
  )
}

const Home = sivu(() => import('./pages/Home'))
const Levi = sivu(() => import('./pages/Levi'))
const Yllas = sivu(() => import('./pages/Yllas'))
const Saariselka = sivu(() => import('./pages/Saariselka'))
const Inari = sivu(() => import('./pages/Inari'))
const Ruka = sivu(() => import('./pages/Ruka'))
const PyhaLuosto = sivu(() => import('./pages/PyhaLuosto'))
const Rovaniemi = sivu(() => import('./pages/Rovaniemi'))
const CabinArea = sivu(() => import('./pages/CabinArea'))
const PropertyTypesPage = sivu(() => import('./pages/PropertyTypesPage'))
const About = sivu(() => import('./pages/About'))
const WhenToGo = sivu(() => import('./pages/WhenToGo'))
const Transport = sivu(() => import('./pages/Transport'))
const Cabins = sivu(() => import('./pages/Cabins'))
// FI-only vertailusivu — reitti on olemassa VAIN /fi/-puolella (ks. Igloos.tsx).
const Igloos = sivu(() => import('./pages/Igloos'))
// Lasi-iglusivu en + de + ja (18.10.2026; fi = /fi/iglumajoitus). Ks. GlassIgloos.tsx, i18n/pageClusters.ts.
const GlassIgloos = sivu(() => import('./pages/GlassIgloos'))
// Jää- ja lumihotellit kaikilla 12 kielellä (22.10.2026, tehtävä C). Ks. IceHotels.tsx.
const IceHotels = sivu(() => import('./pages/IceHotels'))
const NewsIndex = sivu(() => import('./news/NewsIndex'))
const NewsArticle = sivu(() => import('./news/NewsArticle'))
const EditorialPolicy = sivu(() => import('./pages/EditorialPolicy'))
const PrivacyPolicy = sivu(() => import('./pages/PrivacyPolicy'))
const Terms = sivu(() => import('./pages/Terms'))
const CookiePolicy = sivu(() => import('./pages/CookiePolicy'))
const NotFound = sivu(() => import('./pages/NotFound'))
import { trackPageView, initScrollDepth, initOutboundTracking } from './lib/analytics'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    trackPageView(pathname)
  }, [pathname])
  return null
}

function LocaleSync() {
  const lang = useHtmlLang()
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return null
}

function AnalyticsBootstrap() {
  useEffect(() => {
    initScrollDepth()
    initOutboundTracking()
  }, [])
  return null
}

// Re-arm the TLS connection to the affiliate redirect on hover. The static
// <link rel="preconnect"> in index.html dies after ~10s idle, so users who
// scroll/read for a while would otherwise eat a full handshake on click.
// Hovering means a click is imminent — kick off a fresh preconnect.
function AffiliateLinkWarmup() {
  useEffect(() => {
    let last = 0
    const onHover = (e: Event) => {
      const a = (e.target as HTMLElement).closest?.('a[href*="go.laplandvibes.com"]')
      if (!a) return
      const now = Date.now()
      if (now - last < 5000) return // throttle to one warmup per 5s
      last = now
      const link = document.createElement('link')
      link.rel = 'preconnect'
      link.href = 'https://go.laplandvibes.com'
      link.crossOrigin = 'anonymous'
      document.head.appendChild(link)
      setTimeout(() => link.remove(), 12000)
    }
    document.addEventListener('mouseover', onHover, { passive: true })
    document.addEventListener('touchstart', onHover, { passive: true })
    return () => {
      document.removeEventListener('mouseover', onHover)
      document.removeEventListener('touchstart', onHover)
    }
  }, [])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <OsioonVieritys />
      <LocaleAutoRedirect />
      <LocaleSync />
      <AnalyticsBootstrap />
      <AffiliateLinkWarmup />
      <Nav />
      <div className="min-h-screen flex flex-col">
        <MainOrDiv>
          {/* Reserve viewport height while the lazy route chunk loads, otherwise
              the app-level Footer pins to the viewport bottom and then jumps down
              a full page when content arrives (CLS up to 1.0). */}
          <Latausraja>
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
            {/* EN routes */}
            <Route path="/" element={<Home />} />
            <Route path="/destinations/levi" element={<Levi />} />
            <Route path="/destinations/yllas" element={<Yllas />} />
            <Route path="/destinations/saariselka" element={<Saariselka />} />
            <Route path="/destinations/inari" element={<Inari />} />
            <Route path="/destinations/ruka" element={<Ruka />} />
            <Route path="/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/property-types" element={<PropertyTypesPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/when-to-go" element={<WhenToGo />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/cabins" element={<Cabins />} />
            <Route path="/cabins/:area" element={<CabinArea />} />
            <Route path="/glass-igloos" element={<GlassIgloos />} />
            <Route path="/ice-hotels" element={<IceHotels />} />
            <Route path="/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />

            {/* FI routes */}
            <Route path="/fi" element={<Home />} />
            <Route path="/fi/destinations/levi" element={<Levi />} />
            <Route path="/fi/destinations/yllas" element={<Yllas />} />
            <Route path="/fi/destinations/saariselka" element={<Saariselka />} />
            <Route path="/fi/destinations/inari" element={<Inari />} />
            <Route path="/fi/destinations/ruka" element={<Ruka />} />
            <Route path="/fi/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/fi/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/fi/property-types" element={<PropertyTypesPage />} />
            <Route path="/fi/about" element={<About />} />
            <Route path="/fi/when-to-go" element={<WhenToGo />} />
            <Route path="/fi/transport" element={<Transport />} />
            <Route path="/fi/cabins" element={<Cabins />} />
            <Route path="/fi/cabins/:area" element={<CabinArea />} />
            <Route path="/fi/iglumajoitus" element={<Igloos />} />
            <Route path="/fi/ice-hotels" element={<IceHotels />} />
            <Route path="/fi/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/fi/privacy" element={<PrivacyPolicy />} />
            <Route path="/fi/terms" element={<Terms />} />
            <Route path="/fi/cookie-policy" element={<CookiePolicy />} />

            {/* DE routes */}
            <Route path="/de" element={<Home />} />
            <Route path="/de/destinations/levi" element={<Levi />} />
            <Route path="/de/destinations/yllas" element={<Yllas />} />
            <Route path="/de/destinations/saariselka" element={<Saariselka />} />
            <Route path="/de/destinations/inari" element={<Inari />} />
            <Route path="/de/destinations/ruka" element={<Ruka />} />
            <Route path="/de/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/de/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/de/property-types" element={<PropertyTypesPage />} />
            <Route path="/de/about" element={<About />} />
            <Route path="/de/when-to-go" element={<WhenToGo />} />
            <Route path="/de/transport" element={<Transport />} />
            <Route path="/de/cabins" element={<Cabins />} />
            <Route path="/de/cabins/:area" element={<CabinArea />} />
            <Route path="/de/glass-igloos" element={<GlassIgloos />} />
            <Route path="/de/ice-hotels" element={<IceHotels />} />
            <Route path="/de/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/de/privacy" element={<PrivacyPolicy />} />
            <Route path="/de/terms" element={<Terms />} />
            <Route path="/de/cookie-policy" element={<CookiePolicy />} />

            {/* JA routes */}
            <Route path="/ja" element={<Home />} />
            <Route path="/ja/destinations/levi" element={<Levi />} />
            <Route path="/ja/destinations/yllas" element={<Yllas />} />
            <Route path="/ja/destinations/saariselka" element={<Saariselka />} />
            <Route path="/ja/destinations/inari" element={<Inari />} />
            <Route path="/ja/destinations/ruka" element={<Ruka />} />
            <Route path="/ja/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/ja/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/ja/property-types" element={<PropertyTypesPage />} />
            <Route path="/ja/about" element={<About />} />
            <Route path="/ja/when-to-go" element={<WhenToGo />} />
            <Route path="/ja/transport" element={<Transport />} />
            <Route path="/ja/cabins" element={<Cabins />} />
            <Route path="/ja/cabins/:area" element={<CabinArea />} />
            <Route path="/ja/glass-igloos" element={<GlassIgloos />} />
            <Route path="/ja/ice-hotels" element={<IceHotels />} />
            <Route path="/ja/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/ja/privacy" element={<PrivacyPolicy />} />
            <Route path="/ja/terms" element={<Terms />} />
            <Route path="/ja/cookie-policy" element={<CookiePolicy />} />

            {/* ES routes */}
            <Route path="/es" element={<Home />} />
            <Route path="/es/destinations/levi" element={<Levi />} />
            <Route path="/es/destinations/yllas" element={<Yllas />} />
            <Route path="/es/destinations/saariselka" element={<Saariselka />} />
            <Route path="/es/destinations/inari" element={<Inari />} />
            <Route path="/es/destinations/ruka" element={<Ruka />} />
            <Route path="/es/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/es/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/es/property-types" element={<PropertyTypesPage />} />
            <Route path="/es/about" element={<About />} />
            <Route path="/es/when-to-go" element={<WhenToGo />} />
            <Route path="/es/transport" element={<Transport />} />
            <Route path="/es/cabins" element={<Cabins />} />
            <Route path="/es/cabins/:area" element={<CabinArea />} />
            <Route path="/es/glass-igloos" element={<GlassIgloos />} />
            <Route path="/es/ice-hotels" element={<IceHotels />} />
            <Route path="/es/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/es/privacy" element={<PrivacyPolicy />} />
            <Route path="/es/terms" element={<Terms />} />
            <Route path="/es/cookie-policy" element={<CookiePolicy />} />

            {/* PT-BR routes (/br/...) */}
            <Route path="/br" element={<Home />} />
            <Route path="/br/destinations/levi" element={<Levi />} />
            <Route path="/br/destinations/yllas" element={<Yllas />} />
            <Route path="/br/destinations/saariselka" element={<Saariselka />} />
            <Route path="/br/destinations/inari" element={<Inari />} />
            <Route path="/br/destinations/ruka" element={<Ruka />} />
            <Route path="/br/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/br/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/br/property-types" element={<PropertyTypesPage />} />
            <Route path="/br/about" element={<About />} />
            <Route path="/br/when-to-go" element={<WhenToGo />} />
            <Route path="/br/transport" element={<Transport />} />
            <Route path="/br/cabins" element={<Cabins />} />
            <Route path="/br/cabins/:area" element={<CabinArea />} />
            <Route path="/br/glass-igloos" element={<GlassIgloos />} />
            <Route path="/br/ice-hotels" element={<IceHotels />} />
            <Route path="/br/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/br/privacy" element={<PrivacyPolicy />} />
            <Route path="/br/terms" element={<Terms />} />
            <Route path="/br/cookie-policy" element={<CookiePolicy />} />

            {/* ZH-CN routes (/cn/...) */}
            <Route path="/cn" element={<Home />} />
            <Route path="/cn/destinations/levi" element={<Levi />} />
            <Route path="/cn/destinations/yllas" element={<Yllas />} />
            <Route path="/cn/destinations/saariselka" element={<Saariselka />} />
            <Route path="/cn/destinations/inari" element={<Inari />} />
            <Route path="/cn/destinations/ruka" element={<Ruka />} />
            <Route path="/cn/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/cn/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/cn/property-types" element={<PropertyTypesPage />} />
            <Route path="/cn/about" element={<About />} />
            <Route path="/cn/when-to-go" element={<WhenToGo />} />
            <Route path="/cn/transport" element={<Transport />} />
            <Route path="/cn/cabins" element={<Cabins />} />
            <Route path="/cn/cabins/:area" element={<CabinArea />} />
            <Route path="/cn/glass-igloos" element={<GlassIgloos />} />
            <Route path="/cn/ice-hotels" element={<IceHotels />} />
            <Route path="/cn/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/cn/privacy" element={<PrivacyPolicy />} />
            <Route path="/cn/terms" element={<Terms />} />
            <Route path="/cn/cookie-policy" element={<CookiePolicy />} />

            {/* KO routes (/kr/...) */}
            <Route path="/kr" element={<Home />} />
            <Route path="/kr/destinations/levi" element={<Levi />} />
            <Route path="/kr/destinations/yllas" element={<Yllas />} />
            <Route path="/kr/destinations/saariselka" element={<Saariselka />} />
            <Route path="/kr/destinations/inari" element={<Inari />} />
            <Route path="/kr/destinations/ruka" element={<Ruka />} />
            <Route path="/kr/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/kr/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/kr/property-types" element={<PropertyTypesPage />} />
            <Route path="/kr/about" element={<About />} />
            <Route path="/kr/when-to-go" element={<WhenToGo />} />
            <Route path="/kr/transport" element={<Transport />} />
            <Route path="/kr/cabins" element={<Cabins />} />
            <Route path="/kr/cabins/:area" element={<CabinArea />} />
            <Route path="/kr/glass-igloos" element={<GlassIgloos />} />
            <Route path="/kr/ice-hotels" element={<IceHotels />} />
            <Route path="/kr/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/kr/privacy" element={<PrivacyPolicy />} />
            <Route path="/kr/terms" element={<Terms />} />
            <Route path="/kr/cookie-policy" element={<CookiePolicy />} />

            {/* FR routes */}
            <Route path="/fr" element={<Home />} />
            <Route path="/fr/destinations/levi" element={<Levi />} />
            <Route path="/fr/destinations/yllas" element={<Yllas />} />
            <Route path="/fr/destinations/saariselka" element={<Saariselka />} />
            <Route path="/fr/destinations/inari" element={<Inari />} />
            <Route path="/fr/destinations/ruka" element={<Ruka />} />
            <Route path="/fr/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/fr/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/fr/property-types" element={<PropertyTypesPage />} />
            <Route path="/fr/about" element={<About />} />
            <Route path="/fr/when-to-go" element={<WhenToGo />} />
            <Route path="/fr/transport" element={<Transport />} />
            <Route path="/fr/cabins" element={<Cabins />} />
            <Route path="/fr/cabins/:area" element={<CabinArea />} />
            <Route path="/fr/glass-igloos" element={<GlassIgloos />} />
            <Route path="/fr/ice-hotels" element={<IceHotels />} />
            <Route path="/fr/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/fr/privacy" element={<PrivacyPolicy />} />
            <Route path="/fr/terms" element={<Terms />} />
            <Route path="/fr/cookie-policy" element={<CookiePolicy />} />

            {/* IT routes */}
            <Route path="/it" element={<Home />} />
            <Route path="/it/destinations/levi" element={<Levi />} />
            <Route path="/it/destinations/yllas" element={<Yllas />} />
            <Route path="/it/destinations/saariselka" element={<Saariselka />} />
            <Route path="/it/destinations/inari" element={<Inari />} />
            <Route path="/it/destinations/ruka" element={<Ruka />} />
            <Route path="/it/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/it/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/it/property-types" element={<PropertyTypesPage />} />
            <Route path="/it/about" element={<About />} />
            <Route path="/it/when-to-go" element={<WhenToGo />} />
            <Route path="/it/transport" element={<Transport />} />
            <Route path="/it/cabins" element={<Cabins />} />
            <Route path="/it/cabins/:area" element={<CabinArea />} />
            <Route path="/it/glass-igloos" element={<GlassIgloos />} />
            <Route path="/it/ice-hotels" element={<IceHotels />} />
            <Route path="/it/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/it/privacy" element={<PrivacyPolicy />} />
            <Route path="/it/terms" element={<Terms />} />
            <Route path="/it/cookie-policy" element={<CookiePolicy />} />

            {/* NL routes */}
            <Route path="/nl" element={<Home />} />
            <Route path="/nl/destinations/levi" element={<Levi />} />
            <Route path="/nl/destinations/yllas" element={<Yllas />} />
            <Route path="/nl/destinations/saariselka" element={<Saariselka />} />
            <Route path="/nl/destinations/inari" element={<Inari />} />
            <Route path="/nl/destinations/ruka" element={<Ruka />} />
            <Route path="/nl/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/nl/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/nl/property-types" element={<PropertyTypesPage />} />
            <Route path="/nl/about" element={<About />} />
            <Route path="/nl/when-to-go" element={<WhenToGo />} />
            <Route path="/nl/transport" element={<Transport />} />
            <Route path="/nl/cabins" element={<Cabins />} />
            <Route path="/nl/cabins/:area" element={<CabinArea />} />
            <Route path="/nl/glass-igloos" element={<GlassIgloos />} />
            <Route path="/nl/ice-hotels" element={<IceHotels />} />
            <Route path="/nl/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/nl/privacy" element={<PrivacyPolicy />} />
            <Route path="/nl/terms" element={<Terms />} />
            <Route path="/nl/cookie-policy" element={<CookiePolicy />} />

            {/* SV routes */}
            <Route path="/sv" element={<Home />} />
            <Route path="/sv/destinations/levi" element={<Levi />} />
            <Route path="/sv/destinations/yllas" element={<Yllas />} />
            <Route path="/sv/destinations/saariselka" element={<Saariselka />} />
            <Route path="/sv/destinations/inari" element={<Inari />} />
            <Route path="/sv/destinations/ruka" element={<Ruka />} />
            <Route path="/sv/destinations/pyha-luosto" element={<PyhaLuosto />} />
            <Route path="/sv/destinations/rovaniemi" element={<Rovaniemi />} />
            <Route path="/sv/property-types" element={<PropertyTypesPage />} />
            <Route path="/sv/about" element={<About />} />
            <Route path="/sv/when-to-go" element={<WhenToGo />} />
            <Route path="/sv/transport" element={<Transport />} />
            <Route path="/sv/cabins" element={<Cabins />} />
            <Route path="/sv/cabins/:area" element={<CabinArea />} />
            <Route path="/sv/glass-igloos" element={<GlassIgloos />} />
            <Route path="/sv/ice-hotels" element={<IceHotels />} />
            <Route path="/sv/editorial-policy" element={<EditorialPolicy />} />
            <Route path="/sv/privacy" element={<PrivacyPolicy />} />
            <Route path="/sv/terms" element={<Terms />} />
            <Route path="/sv/cookie-policy" element={<CookiePolicy />} />

            {/* Uutisosio (src/news/) — sama reittipari jokaiselle kieliprefiksille.
                Kirjoitettu silmukkana eikä 12 kertaa käsin: prefiksilista on sama kuin
                scripts/news-prerender.mjs:n LOCALES, ja käsin kirjoitettuna yhden kielen
                unohtaminen olisi hiljainen 404 vain siinä kielessä. */}
            {['', '/fi', '/de', '/ja', '/es', '/br', '/cn', '/kr', '/fr', '/it', '/nl', '/sv'].flatMap((prefix) => [
              <Route key={`${prefix}/news`} path={`${prefix}/news`} element={<NewsIndex />} />,
              <Route key={`${prefix}/news/:slug`} path={`${prefix}/news/:slug`} element={<NewsArticle />} />,
            ])}

            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          </Latausraja>
        </MainOrDiv>
        <FooterWrapper />
      </div>
      <MobileStickyCta />
      <Evastelippu asetukset={EVASTEET} />
      <NewsletterPopup />
    <AppPromoNudge />
    </BrowserRouter>
  )
}
