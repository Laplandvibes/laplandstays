import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo';
import '../shared/uusiIlme/ylapalkki.css';
import { HOTEL_SEARCH_FOR } from '../lib/affiliate';
import { trackAffiliateClick } from '../lib/analytics';
import { useLang, useLocalePath, pick } from '../i18n/useLang';
import { useCopy } from '../locales/copy';
import EcosystemMenu from '../shared/EcosystemMenu';
import LanguageSwitcher from '../i18n/LanguageSwitcher';

/** Sama sivu loppukauttaviivasta riippumatta: sisääntulo on `/x/`, linkki voi olla `/x` (18.9.2026). */
const samePath = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

/**
 * Yläpalkki samalla mallilla kuin laplandvibes.comissa ja stayinlapland.comissa (valkoinen palkki, logo sinisen kulman päällä).
 * Seitsemän kohdetta ei mahdu 1280 px:n riville, joten ne ovat yhden "Kohteet"-painikkeen alla (Vesa 24.10.2026: "navista puuttuu").
 * Uutiset, matkan ajankohta ja liikenne ovat puhelimen valikossa ja alaosassa: yksi linkki lisää rivittäisi varausnapin (mitattu 25.9.).
 */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const destRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const lang = useLang();
  const to = useLocalePath();
  const c = useCopy().nav;

  const destinations = [
    { href: to('/destinations/levi'), label: c.levi },
    { href: to('/destinations/yllas'), label: c.yllas },
    { href: to('/destinations/ruka'), label: c.ruka },
    { href: to('/destinations/pyha-luosto'), label: c.pyhaLuosto },
    { href: to('/destinations/rovaniemi'), label: c.rovaniemi },
    { href: to('/destinations/saariselka'), label: c.saariselka },
    { href: to('/destinations/inari'), label: c.inari },
  ];
  const home = { href: to('/'), label: c.home };
  const links = [
    { href: to('/property-types'), label: c.propertyTypes },
    { href: to('/cabins'), label: c.cabins },
  ];
  /** Puhelimen valikossa on tilaa myös näille. */
  const menuLinks = [home, ...links, { href: to('/when-to-go'), label: c.whenToGo }, { href: to('/transport'), label: c.transport }, { href: to('/news'), label: c.news }];
  const destLabel = pick(lang,
    'Destinations', 'Kohteet', 'Reiseziele', 'エリア', 'Destinos',
    'Destinos', '目的地', '여행지', 'Destinations', 'Destinazioni', 'Bestemmingen', 'Resmål');
  const ariaToggleMenu = pick(lang,
    'Toggle menu', 'Avaa/sulje valikko', 'Menü umschalten', 'メニューを開閉する', 'Alternar menú',
    'Alternar menu', '切換選單', '메뉴 열기/닫기', 'Basculer le menu', 'Apri/chiudi menu', 'Menu wisselen', 'Växla meny');

  // Uusi sivu sulkee valikot heti (asetetaan renderöinnin aikana, ei efektissä, jotta vanha valikko ei välähdä uuden sivun päällä).
  const [auki, setAuki] = useState(pathname);
  if (auki !== pathname) { setAuki(pathname); setOpen(false); setDestOpen(false); }

  useEffect(() => {
    if (!destOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDestOpen(false); };
    const onDown = (e: MouseEvent) => { if (!destRef.current?.contains(e.target as Node)) setDestOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); };
  }, [destOpen]);

  const nyt = (href: string) => samePath(pathname, href);
  const linkki = (active: boolean) => `st-navlinkki text-sm${active ? ' lv-nav-nyt' : ''}`;
  const isHome = nyt(home.href);
  // Klikkaus logoon etusivulla vie sivun alkuun (ScrollToTop kuuntelee vain osoitteen vaihtumista).
  const alkuun = () => { if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const bookHref = isHome ? '#search' : HOTEL_SEARCH_FOR(lang).navBookNow;
  const varaus = (sid: 'nav_book_now' | 'nav_book_now_mobile') => (isHome
    ? { onClick: () => setOpen(false) }
    : {
        target: '_blank' as const,
        rel: 'sponsored nofollow noopener',
        onClick: () => { trackAffiliateClick('lodging', sid, HOTEL_SEARCH_FOR(lang).navBookNow); setOpen(false); },
      });

  return (
    <header className="yp fixed top-0 left-0 right-0 z-50">
      <div className="lv-navrivi max-w-screen-2xl mx-auto px-4 xl:px-8 h-16 flex items-center justify-between gap-3">
        <div className="lv-navvasen flex items-center gap-3 sm:gap-5 shrink-0">
          <EcosystemMenu lang={lang} currentDomain="laplandstays.com" variant="light" />
          <div className="lv-wm-paikka">
            <Link to={home.href} onClick={alkuun} className="shrink-0 inline-flex items-center min-h-11" aria-label={c.homeAria}>
              <Logo />
            </Link>
          </div>
        </div>

        <nav className="hidden xl:flex items-center gap-4 min-[90rem]:gap-6">
          <Link to={home.href} aria-current={isHome ? 'page' : undefined} className={linkki(isHome)}>{home.label}</Link>
          <div ref={destRef} className="relative">
            <button type="button" onClick={() => setDestOpen((v) => !v)} aria-haspopup="true" aria-expanded={destOpen} className={linkki(destinations.some((d) => nyt(d.href)))}>
              {destLabel}
              <ChevronDown size={13} className={`transition-transform${destOpen ? ' rotate-180' : ''}`} />
            </button>
            {destOpen && (
              <ul className="st-alavalikko">
                {destinations.map((d) => (
                  <li key={d.href}>
                    <Link to={d.href} aria-current={nyt(d.href) ? 'page' : undefined} onClick={() => setDestOpen(false)}>{d.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {links.map((l) => (
            <Link key={l.href} to={l.href} aria-current={nyt(l.href) ? 'page' : undefined} className={linkki(nyt(l.href))}>{l.label}</Link>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-3 ml-2">
          <LanguageSwitcher tone="light" />
          <a
            href={bookHref}
            {...varaus('nav_book_now')}
            className="shrink-0 whitespace-nowrap inline-flex items-center min-h-10 px-5 py-2 bg-[#DB2777] hover:bg-[#BE185D] text-white text-sm font-semibold rounded-full transition-colors"
          >
            {c.bookNow}
          </a>
        </div>

        <div className="xl:hidden flex items-center gap-2">
          <LanguageSwitcher tone="light" />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="yp-nappi rounded-full p-2 inline-flex items-center justify-center min-h-11 min-w-11"
            aria-label={ariaToggleMenu}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="xl:hidden st-valikko px-4 sm:px-8 pt-4 pb-6 max-h-[calc(100svh-67px)] overflow-y-auto overscroll-contain">
          <div className="st-valikko-ruudut">
            {menuLinks.map((l) => (
              <Link key={l.href} to={l.href} aria-current={nyt(l.href) ? 'page' : undefined} onClick={() => setOpen(false)}><span>{l.label}</span></Link>
            ))}
          </div>
          <p className="st-valikko-otsake">{destLabel}</p>
          <div className="st-valikko-ruudut">
            {destinations.map((d) => (
              <Link key={d.href} to={d.href} aria-current={nyt(d.href) ? 'page' : undefined} onClick={() => setOpen(false)}><span>{d.label}</span></Link>
            ))}
          </div>
          <a href={bookHref} {...varaus('nav_book_now_mobile')} className="ev-nappi ev-nappi--teko mt-5 w-full">{c.bookNow}</a>
        </nav>
      )}
    </header>
  );
}
