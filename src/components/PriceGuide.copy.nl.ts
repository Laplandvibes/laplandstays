// Copy for the PriceGuide home-page section (lang: nl).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Accommodaties in Lapland op prijs',
  heading: 'Van duur naar goedkoop',
  lead: 'Noorderlicht dat over het glazen dak trekt, een sauna die al warm is en bij het ontbijt een sneeuwstil bos achter het raam. Vijf soorten Laplandnacht, gerangschikt van eenmalig tot alledaags, met de accommodaties achter elke soort. Wat een nacht kost hangt af van het seizoen en de week, dus het tarief komt van de boekingspagina, voor uw eigen data.',
  scale: { low: 'Goedkoper', high: 'Duurder' },
  tiers: [
    {
      name: "Glazen iglo's",
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: "Vind glazen iglo's",
    },
    {
      name: 'Noorderlichthuisjes',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Vind noorderlichthuisjes',
    },
    {
      name: 'Sneeuw- en ijshotels',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'Vind sneeuwhotels',
    },
    {
      name: 'Wildernislodges',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'Vind wildernislodges',
    },
    {
      name: 'Hotel- en huisjesketens in Lapland',
      examples: ['Lapland Hotels (meerdere resorts)', 'Harriniva (Muonio)'],
      ctaLabel: 'Vind hotels en huisjes',
    },
  ],
  tip: {
    label: 'Boekingstip.',
    pre: "De populairste weken bij Kakslauttanen en Levin Iglut ",
    strong: 'raken het eerst vol',
    post: '. Wilt u in de winter een iglo, boek die dan vóór de rest van de reis.',
  },
}

export default copy
