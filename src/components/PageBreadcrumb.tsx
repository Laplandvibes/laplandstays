import Breadcrumbs from '../shared/Breadcrumbs'
import { useLang, useLocalePath } from '../i18n/useLang'
import { useCopy } from '../locales/copy'

/** Murupolku yläosan tekstin ensimmäisenä rivinä (components/osat Ylaosa). Etusivulla ja tuntemattomilla reiteillä tyhjä. `nimi` on sivun oma nimi, kun reitti ei ole valikossa. */
export default function PageBreadcrumb({ nimi }: { nimi?: string }) {
  const lang = useLang()
  const to = useLocalePath()
  const c = useCopy().nav
  const labelMap: Record<string, string> = {
    '/property-types': c.propertyTypes,
    '/destinations/levi': c.levi,
    '/destinations/yllas': c.yllas,
    '/destinations/saariselka': c.saariselka,
    '/destinations/inari': c.inari,
    '/destinations/ruka': c.ruka,
    '/destinations/pyha-luosto': c.pyhaLuosto,
    '/destinations/rovaniemi': c.rovaniemi,
    '/when-to-go': c.whenToGo,
    '/transport': c.transport,
    '/cabins': c.cabins,
    '/about': c.about,
  }
  return (
    <Breadcrumbs
      lang={lang}
      to={to}
      labelMap={labelMap}
      currentLabel={nimi}
      className=""
      accentClassName="hover:underline"
      containerClassName=""
    />
  )
}
