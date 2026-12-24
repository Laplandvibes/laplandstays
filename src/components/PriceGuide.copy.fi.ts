// Copy for the PriceGuide home-page section (lang: fi).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'Lapin majoituksen hintataso',
  heading: 'Majoitustyypit kalleimmasta edullisimpaan',
  lead: 'Viisi erilaista Lapin yötä kalleimmasta edullisimpaan ja esimerkkejä jokaisesta. Hinta vaihtelee kauden ja viikon mukaan, joten näet sen varauspalvelusta omille päivillesi.',
  scale: { low: 'Edullisempi', high: 'Kalliimpi' },
  tiers: [
    {
      name: 'Lasi-iglut',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'Katso lasi-iglut',
    },
    {
      name: 'Revontulimökit',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Katso revontulimökit',
    },
    {
      name: 'Lumi- ja jäähotellit',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'Katso lumihotellit',
    },
    {
      name: 'Erämaahotellit',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'Katso erämaahotellit',
    },
    {
      name: 'Lapin hotellit ja mökkiketjut',
      examples: ['Lapland Hotels (useita kohteita)', 'Harriniva (Muonio)'],
      ctaLabel: 'Katso hotellit ja mökit',
    },
  ],
  tip: {
    label: 'Varausvinkki.',
    pre: 'Kakslauttasen ja Levin Iglujen suosituimmat viikot ',
    strong: 'täyttyvät ensin',
    post: '. Jos haluat iglun talvelle, varaa se ennen muuta matkaa.',
  },
}

export default copy
