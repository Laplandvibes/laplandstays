// Copy for the PriceGuide home-page section (lang: sv).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Boenden i Lappland efter pris',
  heading: 'Från dyrast till billigast',
  lead: 'Fem sorters nätter i Lappland, från den dyraste till den billigaste, med exempel på varje sort. Priset beror på säsongen och veckan, så du ser det i bokningstjänsten för dina egna datum.',
  scale: { low: 'Billigare', high: 'Dyrare' },
  tiers: [
    {
      name: 'Glasigloor',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'Hitta glasigloor',
    },
    {
      name: 'Norrskensstugor',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Hitta norrskensstugor',
    },
    {
      name: 'Snö- och ishotell',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'Hitta snöhotell',
    },
    {
      name: 'Vildmarkslodger',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'Hitta vildmarkslodger',
    },
    {
      name: 'Lapplandshotell och stugkedjor',
      examples: ['Lapland Hotels (flera orter)', 'Harriniva (Muonio)'],
      ctaLabel: 'Hitta hotell och stugor',
    },
  ],
  tip: {
    label: 'Bokningstips.',
    pre: 'De populäraste veckorna på Kakslauttanen och Levin Iglut ',
    strong: 'blir fullbokade först',
    post: '. Vill du ha en igloo på vintern bör du boka den före resten av resan.',
  },
}

export default copy
