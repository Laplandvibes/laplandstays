import ProductRail, { type RailLang } from '../shared/ads/ProductRail'
import finlaysonRail from '../shared/ads/rails/finlayson'
import finlaysonPicks from '../shared/ads/data/finlaysonPicks'
import AffiliateDisclosure from '../components/AffiliateDisclosure'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { localizeArticle } from '../lib/jsonLd'
import Newsletter from '../components/Newsletter'
import PageBreadcrumb from '../components/PageBreadcrumb'
import CabinShowcase from '../components/CabinShowcase'
import { buildLomarengasUrl, type LomarengasArea } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, type Lang } from '../i18n/useLang'
import { preloadLazyCopy, useLazyCopy } from '../i18n/lazyCopy'
import { useLocalePath } from '../i18n/useLang'
import type { PageCopy } from './Cabins.copy.types'
import enCopy from './Cabins.copy.en'
import AREA_INDEX from '../data/cabins/areas.json'
import { korttikuva, type Korttikuva } from '../data/kuvat'
import { KuvanTekija } from '../components/KuvienTekijat'
import { Nuoli, Osio, Pari, Ylaosa } from '../components/osat/osat'
import { pilkuin, sido } from '../components/osat/apu'

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'The Lapland Cabin Holiday: Levi, Ylläs, Ruka and Saariselkä',
  description:
    'How a Finnish cabin holiday works: what a mökki includes, how Levi, Ylläs, Ruka and Saariselkä differ, and how to browse cabins through Lomarengas.',
  author: {
    '@type': 'Person',
    name: 'Vesa Pesola',
    jobTitle: 'Editor / operator',
    worksFor: { '@type': 'Organization', name: 'LaPeso Oy' },
    url: 'https://laplandstays.com/editorial-policy',
  },
  publisher: { '@type': 'Organization', name: 'LaplandStays' },
  datePublished: '2026-07-23',
  dateModified: '2026-07-23',
  mainEntityOfPage: 'https://laplandstays.com/cabins',
  image: 'https://laplandstays.com/og-default.jpg',
}

// ---------- copy (lazy-loaded per locale) ----------

const cache: Partial<Record<Lang, PageCopy>> = { en: enCopy }
const loaders: Record<Lang, () => Promise<{ default: PageCopy }>> = {
  en: () => import('./Cabins.copy.en'),
  fi: () => import('./Cabins.copy.fi'),
  de: () => import('./Cabins.copy.de'),
  ja: () => import('./Cabins.copy.ja'),
  es: () => import('./Cabins.copy.es'),
  'pt-BR': () => import('./Cabins.copy.ptBR'),
  'zh-CN': () => import('./Cabins.copy.zhCN'),
  ko: () => import('./Cabins.copy.ko'),
  fr: () => import('./Cabins.copy.fr'),
  it: () => import('./Cabins.copy.it'),
  nl: () => import('./Cabins.copy.nl'),
  sv: () => import('./Cabins.copy.sv'),
}
preloadLazyCopy(cache, loaders)

function usePageCopy(): PageCopy {
  const lang = useLang()
  const copy: PageCopy = useLazyCopy(lang, cache, loaders)
  return copy
}

const AREA_META: { area: LomarengasArea; sid: string; kuva: Korttikuva }[] = [
  { area: 'levi', sid: 'article_cabin_levi', kuva: korttikuva('kohde-levi') },
  { area: 'yllas', sid: 'article_cabin_yllas', kuva: korttikuva('kohde-yllas') },
  { area: 'ruka', sid: 'article_cabin_ruka', kuva: korttikuva('kohde-ruka') },
  { area: 'saariselka', sid: 'article_cabin_saariselka', kuva: { src: '/images/saariselka-card.webp', srcSet: '/images/saariselka-card.webp 1200w' } },
]

export default function Cabins() {
  const to = useLocalePath()
  const lang = useLang()
  const copy = usePageCopy()
  const { seo, ui } = copy
  const onLomarengas = (sid: string, href: string) => () => trackAffiliateClick('lomarengas', sid, href)

  const heroHref = buildLomarengasUrl('lapland', 'article_cabin_partner', lang)
  // Internal link to /cabins/<area>, the crawlable inventory page (every site language since 19.10.2026).
  const AREA_PAGE_LABEL: Partial<Record<string, string>> = {
    fi: 'Kaikki alueen mökit tällä sivustolla',
    en: 'All cabins in the area on this site',
    de: 'Alle Hütten der Region auf dieser Website',
    ja: 'このエリアの全コテージを当サイトで見る',
    es: 'Todas las cabañas de la zona en este sitio',
    'pt-BR': 'Todas as cabanas da região neste site',
    'zh-CN': '本站該地區全部木屋',
    ko: '이 사이트의 지역 코티지 전체 목록',
    fr: 'Tous les chalets de la région sur ce site',
    it: 'Tutti gli chalet della zona su questo sito',
    nl: 'Alle huisjes in het gebied op deze website',
    sv: 'Alla stugor i området här på sajten',
  }
  const areaPageLabel = AREA_PAGE_LABEL[lang]
  // Every /cabins/<area> page with its cabin count, biggest selection first (18.10.2026: the hub
  // linked only the four areas above, 4 of 16 pages). Counts come from gen-cabin-areas.mjs.
  const BY_AREA: Partial<Record<string, { h2: string; lead: string; count: string }>> = {
    fi: { h2: 'Mökit paikkakunnittain', lead: 'Jokaisella sivulla ovat paikkakunnan kaikki Lomarenkaan mökit kuvineen ja jokaisen mökin etäisyys lähimpään kylään tai keskukseen.', count: '{n} mökkiä' },
    en: { h2: 'Cabins by area', lead: 'Each page lists every Lomarengas cabin in the area, with photos and each cabin’s distance to the nearest village or resort.', count: '{n} cabins' },
    de: { h2: 'Ferienhäuser nach Ort', lead: 'Jede Seite zeigt alle Ferienhäuser von Lomarengas in der Gegend, mit Fotos und der Entfernung jedes Hauses zum nächsten Ort oder Skigebiet.', count: '{n} Ferienhäuser' },
    ja: { h2: 'エリア別のコテージ', lead: '各ページに、そのエリアにあるLomarengasのコテージをすべて写真付きで掲載し、コテージごとに最寄りの村またはリゾートまでの距離を示しています。', count: 'コテージ{n}軒' },
    es: { h2: 'Cabañas por zona', lead: 'Cada página reúne todas las cabañas de Lomarengas en la zona, con fotos y la distancia de cada cabaña al pueblo o la estación de esquí más cercanos.', count: '{n} cabañas' },
    'pt-BR': { h2: 'Cabanas por região', lead: 'Cada página reúne todas as cabanas da Lomarengas na região, com fotos e a distância de cada cabana até o vilarejo ou a estação de esqui mais próxima.', count: '{n} cabanas' },
    'zh-CN': { h2: '各地區木屋', lead: '每個頁面都列出該地區所有Lomarengas木屋，附照片，並標明每棟木屋到最近村莊或度假區的距離。', count: '{n}棟木屋' },
    ko: { h2: '지역별 코티지', lead: '각 페이지에서 해당 지역의 Lomarengas 코티지를 모두 사진과 함께 보여 드리며, 코티지마다 가장 가까운 마을이나 리조트까지의 거리를 표시합니다.', count: '코티지 {n}곳' },
    fr: { h2: 'Chalets par destination', lead: 'Chaque page présente tous les chalets Lomarengas de la région, avec leurs photos et la distance de chacun jusqu’au village ou à la station la plus proche.', count: '{n} chalets' },
    it: { h2: 'Chalet per località', lead: 'Ogni pagina elenca tutti gli chalet di Lomarengas della zona, con foto e la distanza di ogni chalet dal paese o dalla stazione sciistica più vicina.', count: '{n} chalet' },
    nl: { h2: 'Vakantiehuisjes per gebied', lead: 'Elke pagina toont alle huisjes van Lomarengas in het gebied, met foto’s en per huisje de afstand tot het dichtstbijzijnde dorp of skigebied.', count: '{n} huisjes' },
    sv: { h2: 'Stugor ort för ort', lead: 'Varje sida visar alla Lomarengas stugor i området, med bilder och varje stugas avstånd till närmaste by eller skidort.', count: '{n} stugor' },
  }
  const byArea = BY_AREA[lang]
  const areaIndex = [...AREA_INDEX].sort((a, b) => b.count - a.count)
  const ctaHref = buildLomarengasUrl('lapland', 'article_cabin_lapland', lang)

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath="/cabins"
        ogImage="https://laplandstays.com/og-default.jpg"
        keywords={['lapland cabin holiday', 'lapland log cabin', 'levi cabin', 'yllas cabin', 'ruka cabin', 'saariselka cabin', 'finnish mokki', 'lomarengas lapland']}
        jsonLd={[localizeArticle(articleJsonLd, seo)]}
      />

      <div className="st-sivu">
        {/* Mainosmerkintä heti otsikon yllä: KKV ja Lomarenkaan ehdot, näkyy ennen kaupallista sisältöä. Yksi merkintä riittää
            (Vesa 2026-07-23: yläosassa oli kaksi linkki-ilmoitusta). */}
        <Ylaosa kuva="mokit" alt={ui.heroAlt} sijainti="50% 34%" murut={<PageBreadcrumb />} ylarivi={pilkuin(ui.adNotice, lang)} otsikko={sido(ui.h1)} johdanto={ui.lead}>
          <a href={heroHref} target="_blank" rel="sponsored nofollow noopener" onClick={onLomarengas('article_cabin_partner', heroHref)} className="ev-nappi ev-nappi--teko">{ui.partnerCta}<Nuoli suunta="ulos" /></a>
        </Ylaosa>

        {/* Every area page, biggest selection first. */}
        {byArea && (
          <section className="ev-osio st-etu">
            <div className="ev-sisus">
              <div className="st-etukortti">
                <h2 className="st-etukortti-otsake">{byArea.h2}</h2>
                <nav className="st-valinnat st-alueet" aria-label={byArea.h2}>
                  {areaIndex.map((a) => (
                    <Link key={a.area} to={to(`/cabins/${a.area}`)}><span><span translate="no">{a.place}</span><small>{byArea.count.replace('{n}', String(a.count))}</small></span><Nuoli /></Link>
                  ))}
                </nav>
                <p className="st-tunnusluvut-ajat">{byArea.lead}</p>
              </div>
            </div>
          </section>
        )}

        {/* Live cabin showcase: real Lomarengas photos from the /_cabins feed API */}
        <CabinShowcase
          copy={ui.showcase}
          areaNames={ui.areas.map((a) => a.name)}
          lang={lang}
          areaHrefs={areaPageLabel ? { levi: to('/cabins/levi'), yllas: to('/cabins/yllas'), ruka: to('/cabins/ruka'), saariselka: to('/cabins/saariselka') } : undefined}
          areaLinkLabel={areaPageLabel}
        />

        <Osio>
          <div className="st-paneeli">
            <div className="st-paneeli-otsake">
              <h2>{sido(ui.whyH2)}</h2>
              <p className="st-teksti">{ui.whyLead}</p>
            </div>
            <ul className="st-pallot st-palstat">{ui.whyCards.map((card) => <li key={card.title}><strong>{card.title}</strong><br />{card.body}</li>)}</ul>
          </div>
        </Osio>

        {/* The four regions */}
        <Osio otsikko={<Pari aihe={ui.areasH2} lause={ui.areasEyebrow} />} johdanto={ui.areasLead}>
          <div className="st-ruudukko">
            {ui.areas.map((a, i) => {
              const meta = AREA_META[i]
              const href = buildLomarengasUrl(meta.area, meta.sid, lang)
              return (
                <article key={a.name} className="ev-kortti st-aluekortti">
                  <div className="ev-kortti-kuva">
                    <img src={meta.kuva.src} srcSet={meta.kuva.srcSet} sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 730px" alt={a.name} loading="lazy" decoding="async" />
                    <KuvanTekija src={meta.kuva.src} />
                  </div>
                  <div className="ev-kortti-teksti">
                    <h3>{a.name}</h3>
                    <p className="st-kausi">{a.tagline}</p>
                    <p>{a.body}</p>
                    <ul className="st-pallot st-pallot--sini">{a.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                    {a.note && <p className="st-kortti-tieto">{a.note}</p>}
                    <div className="st-kortti-linkit">
                      {areaPageLabel && <Link to={to(`/cabins/${meta.area}`)}>{areaPageLabel}<Nuoli /></Link>}
                      <a href={href} target="_blank" rel="sponsored nofollow noopener" onClick={onLomarengas(meta.sid, href)}>{pilkuin(a.cta, lang)}<Nuoli suunta="ulos" /></a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </Osio>

        {/* Practical: how to read a listing */}
        <Osio otsikko={<Pari aihe={ui.practicalH2} lause={ui.practicalEyebrow} />} johdanto={ui.practicalLead}>
          <div className="st-kaksi">
            {[{ nimi: ui.checkTitle, lista: ui.checkList }, { nimi: ui.knowTitle, lista: ui.knowList }].map((k) => (
              <div key={k.nimi} className="st-paneeli">
                <h3 className="st-valiotsikko mt-0">{k.nimi}</h3>
                <ul className="st-pallot">{k.lista.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            ))}
          </div>
        </Osio>

        <Osio>
          <div className="st-paneeli">
            <div className="st-paneeli-otsake">
              <h2><Pari aihe={ui.seasonH2} lause={ui.seasonEyebrow} /></h2>
              <p className="st-teksti">{ui.seasonLead}</p>
            </div>
            <dl className="st-jaksot">{ui.seasons.map((s) => <div key={s.period}><dt>{s.period}</dt><dd>{s.body}</dd></div>)}</dl>
          </div>
        </Osio>

        {/* Partner block and closing action together: Lomarengas name and logo visible next to the cabin content (programme terms). */}
        <Osio>
          <div className="st-paneeli">
            <div className="st-mokit-otsake">
              <div>
                <h2><Pari aihe={ui.partnerH2} lause={ui.partnerEyebrow} /></h2>
                <p>{ui.partnerBody}</p>
              </div>
              <img src="/images/partners/lomarengas.png" alt="Lomarengas" width={472} height={150} loading="lazy" decoding="async" />
            </div>
            <p className="st-pieni">{ui.partnerNote}</p>
            <div className="st-kehotus st-kehotus--paneeli">
              <div>
                <h3>{ui.ctaH2}</h3>
                <p>{ui.ctaLead}</p>
              </div>
              <div className="st-napit">
                <a href={ctaHref} target="_blank" rel="sponsored nofollow noopener" onClick={onLomarengas('article_cabin_lapland', ctaHref)} className="ev-nappi ev-nappi--teko">{ui.ctaPrimary}<Nuoli suunta="ulos" /></a>
                <Link to={to('/when-to-go')} className="ev-nappi ev-nappi--toinen">{ui.ctaSecondary}<Nuoli /></Link>
              </div>
            </div>
          </div>
        </Osio>

        {/* Tuoterivi sivulle, jolla ei ollut yhtään mainosta (Vesa 4.9.: lisää potentiaalisille sivuille). */}
        <Osio luokka="st-ads">
          <ProductRail partner={finlaysonRail} snapshot={finlaysonPicks} lang={lang as RailLang} sid="cabins_bed_linen" variant="light" disclosure={<AffiliateDisclosure />} />
        </Osio>

        <Newsletter />
      </div>
    </>
  )
}
