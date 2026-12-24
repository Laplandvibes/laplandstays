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
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Nova Skyland Rovaniemi'],
      ctaLabel: 'Katso lasi-iglut',
    },
    {
      name: 'Revontulimökit',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'Katso revontulimökit',
    },
    {
      name: 'Lumi- ja jäähotellit',
      examples: ['Lainio Snow Village (Kittilä)', 'Torassieppi Winter Village (Muonio)'],
      ctaLabel: 'Katso lumihotellit',
    },
    {
      name: 'Erämaahotellit',
      examples: ['Muotka Wilderness Lodge (Inari)', 'Nellim Wilderness Hotel', 'Lumi Resort (Kittilä)'],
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
    pre: 'Kakslauttasen ja Levin Iglujen lasi-iglut varataan loppuun ',
    strong: '8–12 kuukautta etukäteen',
    post: ' talvelle eli marraskuusta maaliskuuhun. Jos haluat sellaisen, varaa se ensin ja sovita muu matka sen ympärille.',
  },
}

export default copy
