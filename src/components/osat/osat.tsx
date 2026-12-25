import { Link } from 'react-router-dom';
import type { CSSProperties, ReactNode } from 'react';
import { johdantoPitka } from '../../shared/uusiIlme/johdanto';
import { fraasiLapset } from '../../shared/cjk/otsikko';
import { YLAKUVAT, type Korttikuva, type Ylakuva, type YlakuvaTunnus } from '../../data/kuvat';
import { KuvanTekija } from '../KuvienTekijat';
import { pisinPala, sido, sidoLuvut, taustat, toistaa, type Vari } from './apu';

/**
 * Sivujen yhteiset osat hubin järjestelmästä (shared/uusiIlme/osat.css, luokat ev-*). Majoitussivustojen omat tyylit ovat
 * st.css:ssä (st-*), samat kuin stayinlapland.comissa. Taustat, sidonta ja muut apufunktiot ovat tiedostossa apu.ts.
 */
const NUOLI = { oikea: 'M5 12h14M13 6l6 6-6 6', ulos: 'M7 17 17 7M8 7h9v9', alas: 'M12 5v14M6 13l6 6 6-6' } as const;
export function Nuoli({ suunta = 'oikea' }: { suunta?: keyof typeof NUOLI }) {
  return (
    <svg className={`ev-nuoli${suunta === 'oikea' ? '' : ' st-nuoli--paikallaan'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={NUOLI[suunta]} />
    </svg>
  );
}

/** Otsikossa aihe isona ja sen lause heti alla. Molemmat ovat samassa otsikossa, joten hakusana ja väite pysyvät yhdessä. */
export function Pari({ aihe, lause }: { aihe?: string; lause?: string }) {
  return aihe && lause ? <>{sido(aihe)} <small>{sido(lause)}</small></> : <>{sido(aihe ?? lause ?? '')}</>;
}

export function OsionOtsikko({ otsikko, johdanto, children }: { otsikko: ReactNode; johdanto?: string; children?: ReactNode }) {
  return (
    <header className={johdantoPitka(johdanto) ? 'ev-ots ev-ots--vasen' : 'ev-ots'}>
      <div>
        <h2>{typeof otsikko === 'string' ? sido(otsikko) : otsikko}</h2>
        {johdanto && <p className="ev-ots-johdanto">{sido(johdanto, 28)}</p>}
      </div>
      {children && <div className="ev-ots-oikea">{children}</div>}
    </header>
  );
}

/** Sivun osio: otsikko, johdanto ja sisältö yhdessä 1472 px:n palstassa. `yla` ja `ala` ovat taustan värit etusivulla. */
export function Osio({ id, yla = 'lumi', ala = 'lumi', luokka = '', otsikko, johdanto, oikea, children }: {
  id?: string; yla?: Vari; ala?: Vari; luokka?: string; otsikko?: ReactNode; johdanto?: string; /** Nappi tai logo otsikon oikealla puolella. */ oikea?: ReactNode; children: ReactNode;
}) {
  return (
    <section id={id} className={`ev-osio${id ? ' st-osa' : ''}${luokka ? ` ${luokka}` : ''}`} style={taustat(yla, ala)}>
      <div className="ev-sisus">
        {otsikko && <div className="st-otsake"><OsionOtsikko otsikko={otsikko} johdanto={johdanto}>{oikea}</OsionOtsikko></div>}
        {children}
      </div>
    </section>
  );
}

/** Kiinan kysymys katkeaa vain fraasien välistä (st.css .st-ukk). Japanille ja korealle selaimen oma sanarivitys riittää. */
const kiinaksi = (t: string): ReactNode => (/[\u4e00-\u9fff]/.test(t) && !/[\u3040-\u30ff\uac00-\ud7af]/.test(t) ? fraasiLapset(t) : t);

/** Usein kysytyt: kaksi palstaa. Parittomassa määrässä ensimmäinen on koko leveä ja valmiiksi auki, joten viimeinen rivi on täysi. */
export function Kysymykset({ items }: { items: readonly { q: string; a: ReactNode }[] }) {
  const pariton = items.length % 2 === 1;
  return (
    <div className="st-ukk">
      {items.map((f, i) => (
        <details key={f.q} className={pariton && i === 0 ? 'st-ukk-leve' : undefined} open={pariton && i === 0 ? true : undefined}>
          <summary><span>{kiinaksi(f.q)}</span><i aria-hidden="true" /></summary>
          <div>{typeof f.a === 'string' ? <p>{sidoLuvut(f.a)}</p> : f.a}</div>
        </details>
      ))}
    </div>
  );
}

/**
 * Sivun yläosa: koko leveä kuva, otsikko ja yksi päänappi (SAANNOT 113 ja 117). Puhelimella kuva häipyy vaaleaan taustaan ja teksti on
 * sen alla ilman laatikkoa, tietokoneella teksti on kuvan päällä samassa palstassa kuin yläpalkki. Alasivun yläosa on matalampi, ja sen
 * alareunan päälle tulee sivun etukortti (`st-etu`). Kuvan tekijä on alaosan luettelossa, ei kuvan päällä (SAANNOT 121).
 */
export function Ylaosa({ etusivu, kuva, alt, sijainti, murut, ylarivi, otsikko, johdanto, children }: {
  etusivu?: boolean; kuva: YlakuvaTunnus; alt?: string; sijainti?: string; murut?: ReactNode; ylarivi?: ReactNode; otsikko: ReactNode; johdanto?: ReactNode; children?: ReactNode;
}) {
  const k = YLAKUVAT[kuva] as Ylakuva;
  // Pitkälle johdannolle leveämpi palsta. Kiinan, japanin ja korean merkki vie kahden kirjaimen tilan.
  const pitka = typeof johdanto === 'string' && johdanto.length + (johdanto.match(/[\u3000-\u9fff\uac00-\ud7af]/g)?.length ?? 0) > 150;
  const pitkaOtsikko = typeof otsikko === 'string' && otsikko.length > 36;
  return (
    <section className={`st-hero st-hero--iso${etusivu ? '' : ' st-hero--sivu'}${pitka ? ' st-hero--pitka' : ''}${pitkaOtsikko ? ' st-hero--pitkaotsikko' : ''}${k.oikealle ? ' st-hero--oikealle' : ''}`} style={k.oikealle ? ({ '--oikealle': k.oikealle } as CSSProperties) : undefined}>
      <div className="st-hero-kuva">
        <picture>
          {k.puhelin && <source media="(max-width: 639.98px)" srcSet={k.puhelin} type="image/webp" />}
          {k.avif && <source srcSet={k.avif} sizes="100vw" type="image/avif" />}
          <img src={k.src} srcSet={k.webp} sizes="100vw" alt={alt ?? ''} style={sijainti ?? k.kohta ? { objectPosition: sijainti ?? k.kohta } : undefined} fetchPriority="high" decoding="async" />
        </picture>
        <KuvanTekija src={k.src} />
      </div>
      <div className="ev-sisus">
        <div className="st-levy">
          {murut && <div className="st-murut">{murut}</div>}
          <div>
            {ylarivi && <p className="st-ylarivi">{ylarivi}</p>}
            <h1 style={typeof otsikko === 'string' ? ({ '--pisin': pisinPala(sido(otsikko, 18)) } as CSSProperties) : undefined}>{typeof otsikko === 'string' ? sido(otsikko, 18) : otsikko}</h1>
          </div>
          {children && <div className="st-teko">{children}</div>}
          {johdanto && <p className="st-levy-johdanto">{typeof johdanto === 'string' ? sido(johdanto, 28) : johdanto}</p>}
        </div>
      </div>
    </section>
  );
}

/** Linkki, joka on sivuston oma (`to`) tai varauskumppanin (`href`). Kumppanin linkki avautuu uuteen välilehteen ja klikkaus mitataan. */
export type Linkki = { to?: string; href?: string; onClick?: () => void; 'aria-label'?: string };
export function LinkkiKehys({ to, href, onClick, className, children, ...muut }: Linkki & { className?: string; children: ReactNode }) {
  if (to) return <Link to={to} onClick={onClick} className={className} {...muut}>{children}</Link>;
  return <a href={href} target="_blank" rel="sponsored nofollow noopener" onClick={onClick} className={className} {...muut}>{children}</a>;
}

/** Kuvakortti, joka on kokonaan yksi linkki. `kausi` on lyhyt tieto nimen alla. Kuvien tekijät ovat alaosan luettelossa. */
export function KuvaLinkki({ kuva, alt, sijainti, nimi, kausi, teksti, linkki, koot = '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 480px', ...kohde }: Linkki & {
  kuva: Korttikuva; alt: string; sijainti?: string; nimi: string; kausi?: string; teksti?: ReactNode; linkki: string; /** Kuvan leveys ruudulla (sizes). */ koot?: string;
}) {
  return (
    <LinkkiKehys {...kohde} className="ev-kortti">
      <div className="ev-kortti-kuva" style={kuva.kapea ? ({ '--kapea': kuva.kapea } as CSSProperties) : undefined}>
        <img src={kuva.src} srcSet={kuva.srcSet} sizes={koot} alt={alt} style={sijainti ? { objectPosition: sijainti } : undefined} loading="lazy" decoding="async" />
        <KuvanTekija src={kuva.src} />
      </div>
      <div className="ev-kortti-teksti">
        <h3>{sido(nimi)}</h3>
        {kausi && <p className="st-kausi">{kausi}</p>}
        {teksti && <p>{typeof teksti === 'string' ? sidoLuvut(teksti) : teksti}</p>}
        <span className="ev-linkki"><span>{linkki}</span><Nuoli suunta={kohde.href ? 'ulos' : 'oikea'} /></span>
      </div>
    </LinkkiKehys>
  );
}

/** Kuva paneelissa tai osiossa: täyttää paikkansa. */
export function OsaKuva({ kuva, alt, sijainti, koot = '(max-width: 1023px) 100vw, 720px' }: { kuva: Korttikuva; alt: string; sijainti?: string; koot?: string }) {
  return (
    <div className="st-osakuva">
      <img src={kuva.src} srcSet={kuva.srcSet} sizes={koot} alt={alt} style={sijainti ?? kuva.kapea ? { objectPosition: sijainti ?? kuva.kapea } : undefined} loading="lazy" decoding="async" />
      <KuvanTekija src={kuva.src} />
    </div>
  );
}

/** Vinkki keltaisella pohjalla. Samaa väriä ei käytetä muualla (SAANNOT 65). */
export function Vinkki({ otsikko, children }: { otsikko?: string; children: ReactNode }) {
  return <div className="st-vinkki">{otsikko && <b>{otsikko.replace(/[.:：。]\s*$/, '')}</b>}<p>{children}</p></div>;
}

/** Lomakekenttä: nimi kentän yläpuolella. `valitsin` piirtää vetovalikolle oman nuolen, joka on irti reunasta (SAANNOT 64). */
export function Kentta({ nimi, valitsin, children }: { nimi: string; valitsin?: boolean; children: ReactNode }) {
  return (
    <label className="st-kentta">
      <span>{nimi}</span>
      {valitsin ? <span className="st-valitsin">{children}</span> : children}
    </label>
  );
}

/**
 * Sisältösivun osio valkoisessa paneelissa: otsikko, sen alla pieni lisärivi ja johdanto, sitten sisältö. Lisärivi jää pois, kun se
 * toistaisi otsikon alun ("Saapuminen" ja "Saapuminen: lennot ja yöjuna", SAANNOT 19).
 */
export function Paneeli({ id, otsikko, pikku, johdanto, luokka = '', children }: { id?: string; otsikko: string; pikku?: string; johdanto?: string; luokka?: string; children?: ReactNode }) {
  return (
    <Osio id={id}>
      <div className={`st-paneeli ${luokka}`.trim()}>
        <div className="st-paneeli-otsake">
          <h2>{pikku && !toistaa(otsikko, pikku) ? <Pari aihe={otsikko} lause={pikku} /> : sido(otsikko)}</h2>
          {johdanto && <p className="st-teksti">{sido(johdanto, 28)}</p>}
        </div>
        {children}
      </div>
    </Osio>
  );
}

/** Sivun teksti, jossa on linkkejä: oma sivu (`to`) tai verkoston toinen sivusto (`href`). */
export type Rikas = readonly (string | { to: string; label: string } | { href: string; label: string })[];
export function RikasTeksti({ osat, to }: { osat: Rikas; to: (polku: string) => string }) {
  return (
    <>
      {osat.map((o, i) => {
        if (typeof o === 'string') return <span key={i}>{sidoLuvut(o)}</span>;
        return 'to' in o ? <Link key={i} to={to(o.to)} className="st-linkki">{o.label}</Link> : <a key={i} href={o.href} className="st-linkki">{o.label}</a>;
      })}
    </>
  );
}

/**
 * Vertailu riveinä: puhelimella ja tabletilla jokainen kohde on omana lohkonaan ja tiedon nimi sen edessä, tietokoneella sama rakenne on
 * taulukko. Leveä <table> venytti puhelimen näkymää (mitattu 18.10.2026), joten yksi rakenne riittää kaikille leveyksille.
 */
export function Vertailu({ otsikot, rivit, palstat }: { /** Ensimmäinen on kohteen nimen palsta. */ otsikot: readonly string[]; rivit: readonly { id?: string; nimi: string; solut: readonly ReactNode[]; linkki?: ReactNode }[]; /** Palstojen leveydet tietokoneella (grid-template-columns). */ palstat: string }) {
  return (
    <div className="st-vertailu" role="table" style={{ '--palstat': palstat } as CSSProperties}>
      <div className="st-vertailu-ots" role="row">{otsikot.map((o, i) => <span key={i} role="columnheader">{o}</span>)}{rivit[0]?.linkki && <span aria-hidden="true" />}</div>
      {rivit.map((r) => (
        <div key={r.nimi} id={r.id} className="st-vertailu-rivi" role="row">
          <h3 role="rowheader" translate="no">{r.nimi}</h3>
          {r.solut.map((s, i) => <div key={i} role="cell"><small>{otsikot[i + 1]}</small><span>{typeof s === 'string' ? sidoLuvut(s) : s}</span></div>)}
          {r.linkki && <div role="cell" className="st-vertailu-linkki">{r.linkki}</div>}
        </div>
      ))}
    </div>
  );
}

/** Numeroidut kohdat: nimi ja sen alla lause. */
export function Askeleet({ kohdat }: { kohdat: readonly { title: string; body: string }[] }) {
  return (
    <ol className="st-askeleet">
      {kohdat.map((k, i) => (
        <li key={k.title}>
          <span className="st-numero" aria-hidden="true">{i + 1}</span>
          <div><h3>{k.title}</h3><p>{sidoLuvut(k.body)}</p></div>
        </li>
      ))}
    </ol>
  );
}

/** Aika tai nimi vasemmalla, teksti oikealla. */
export function Jaksot({ rivit }: { rivit: readonly { period: string; body: string }[] }) {
  return <dl className="st-jaksot">{rivit.map((r) => <div key={r.period}><dt>{r.period}</dt><dd>{sidoLuvut(r.body)}</dd></div>)}</dl>;
}
