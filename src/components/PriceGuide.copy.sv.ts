// Copy for the PriceGuide home-page section (lang: sv).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Boenden i Lappland efter pris',
  heading: 'Från dyrast till billigast',
  lead: 'Norrsken som glider förbi glastaket, en bastu som redan är varm och vid frukosten en snötyst skog utanför fönstret. Fem sorters Lapplandsnatt, ordnade från det som händer en gång i livet till det vardagliga, med boendena bakom varje sort. Vad en natt kostar svänger med säsongen och veckan, så priset kommer från bokningssidan, för dina egna datum.',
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
