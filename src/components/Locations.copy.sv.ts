import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Var du bor i Lappland',
    h2: 'Fyra destinationer, fyra olika resor',
    lead: 'Levi för enkel tillgänglighet och byliv. Ylläs för tystnaden. Saariselkä för glasigloor under norrskenet. Inari för lugnet i höga norr som de flesta resenärer aldrig når.',
    checkAvailability: 'Kontrollera tillgänglighet',
    guideTo: (name: string) => `Guide till ${name}`,
    locations: [
      { name: 'Levi', tagline: 'Hjärtat av Lapplands lyx', description: 'En av Finlands största skidorter, med en by vid fjällets fot där allt ligger på gångavstånd. Boendet i Levi sträcker sig från Lapland Hotels lägenheter i centrum till ski-in-chalets och glasstugor på Levin Iglut, nära nog för middag i byn och långt nog bort för norrsken under mörk himmel.', highlights: ['Ski-in-stugor', 'Restauranger och uteliv', 'Många slags safarier'] },
      { name: 'Ylläs', tagline: 'Orörd nordisk vildmark', description: 'Två små byar, Finlands längsta nedfarter och inget gemensamt centrum. Stugorna ligger i skogen i kanten av Pallas-Yllästunturi nationalpark. Ylläs passar dig om längdspår och tystnad är viktigare än uteliv.', highlights: ['Längdåkningens rike', 'Stugor med fjällutsikt', 'Inga folkmassor'] },
      { name: 'Saariselkä', tagline: 'Porten till Arktis', description: 'Intill Urho Kekkonens nationalpark, över 200 km norr om polcirkeln. Här ligger Kakslauttanen, Star Arctic och Muotka, så Saariselkä är ett naturligt val om du vill sova under glastak.', highlights: ['Glasigloornas land', 'Nära nationalparken', 'Ofta norrsken'] },
      { name: 'Inari', tagline: 'Samisk kultur, arktiska sjöar', description: 'Längst bort från allt av de fyra. I Inari by finns samemuseet Siida, och stugorna ligger längs Inarisjöns stränder. I Nellim och Ivalo finns hotell där du ser himlen från sängen.', highlights: ['Inarisjön', 'Samisk kultur', 'Avskildhet i höga norr'] },
    ],
  }

export default copy