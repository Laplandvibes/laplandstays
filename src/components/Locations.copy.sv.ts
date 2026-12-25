import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Var du bor i Lappland',
    h2: 'Fyra destinationer, fyra olika resor',
    lead: 'Levi är enklast att börja med, för där ligger allt på gångavstånd. Ylläs är lugnare. I Saariselkä kan du sova under glastak, och Inari ligger långt från allt.',
    checkAvailability: 'Se tillgänglighet',
    guideTo: (name: string) => `Guide till ${name}`,
    locations: [
      { name: 'Levi', tagline: 'Allt på gångavstånd', description: 'En av Finlands största skidorter, med en by vid foten av backarna. Du kan välja hotell eller lägenhet i centrum, en lägenhet vid backen eller en glasigloo på Levin Iglut uppe på fjället. Till restaurangerna går du, och för norrskenet räcker det med en kort bilresa ut i mörkret.', highlights: ['Lägenheter vid backen', 'Restauranger och uteliv', 'Safarier direkt från byn'] },
      { name: 'Ylläs', tagline: 'Lugn och långa backar', description: 'Två små byar, Finlands längsta nedfarter och inget gemensamt centrum. Stugorna ligger i skogen i kanten av Pallas-Yllästunturi nationalpark. Ylläs passar dig om längdspår och tystnad är viktigare än uteliv.', highlights: ['330 km längdspår', 'Stugor med fjällutsikt', 'Inga folkmassor'] },
      { name: 'Saariselkä', tagline: 'Glasigloor intill nationalparken', description: 'Intill Urho Kekkonens nationalpark, över 200 km norr om polcirkeln. Här ligger Kakslauttanen, Star Arctic och Muotka, så Saariselkä är ett naturligt val om du vill sova under glastak.', highlights: ['Glasigloor och glastak', 'Nationalparken alldeles intill', 'Ofta norrsken'] },
      { name: 'Inari', tagline: 'Samisk kultur vid en stor sjö', description: 'Längst bort från allt av de fyra. I Inari by finns samemuseet Siida, och stugorna ligger längs Inarisjöns stränder. I Nellim och Ivalo finns hotell där du ser himlen från sängen.', highlights: ['Inarisjön', 'Samisk kultur', 'Långt från allt'] },
    ],
  }

export default copy