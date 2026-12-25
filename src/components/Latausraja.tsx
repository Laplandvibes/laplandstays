import { Component, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useLang, type Lang } from '../i18n/useLang'

const TEKSTIT: Record<Lang, [otsikko: string, nappi: string]> = {
  en: ['This page didn’t load', 'Reload the page'],
  fi: ['Sivu ei latautunut', 'Lataa sivu uudelleen'],
  de: ['Die Seite wurde nicht geladen', 'Seite neu laden'],
  ja: ['ページを読み込めませんでした', 'ページを再読み込み'],
  es: ['La página no se ha cargado', 'Volver a cargar la página'],
  'pt-BR': ['A página não carregou', 'Recarregar a página'],
  'zh-CN': ['頁面載入失敗', '重新載入頁面'],
  ko: ['페이지를 불러오지 못했습니다', '페이지 다시 불러오기'],
  fr: ['La page ne s’est pas chargée', 'Recharger la page'],
  it: ['La pagina non si è caricata', 'Ricarica la pagina'],
  nl: ['De pagina is niet geladen', 'Pagina opnieuw laden'],
  sv: ['Sidan laddades inte', 'Ladda om sidan'],
}

function EiLatautunut() {
  const [otsikko, nappi] = TEKSTIT[useLang()]
  return (
    <section className="st-latausvirhe">
      <h1>{otsikko}</h1>
      <button type="button" className="ev-nappi ev-nappi--teko" onClick={() => window.location.reload()}>{nappi}</button>
    </section>
  )
}

class Raja extends Component<{ polku: string; children: ReactNode }, { virhe: boolean }> {
  state = { virhe: false }
  static getDerivedStateFromError() { return { virhe: true } }
  // Lukija siirtyi toiselle sivulle: yritetään näyttää se.
  componentDidUpdate(ennen: { polku: string }) { if (this.state.virhe && ennen.polku !== this.props.polku) this.setState({ virhe: false }) }
  render() { return this.state.virhe ? <EiLatautunut /> : this.props.children }
}

/** Jos sivu ei lataudu (src/lib/lataus.ts), lukija näkee viestin ja napin eikä tyhjää ruutua. */
export default function Latausraja({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  return <Raja polku={pathname}>{children}</Raja>
}
