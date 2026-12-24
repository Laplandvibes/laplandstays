import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Dove soggiornare in Lapponia',
    h2: 'Quattro mete, quattro viaggi diversi',
    lead: "Levi per l'accesso comodo e la vita di paese. Ylläs per il silenzio. Saariselkä per gli igloo di vetro sotto l'aurora. Inari per la quiete del profondo Nord che quasi nessuno raggiunge.",
    checkAvailability: 'Verifica disponibilità',
    guideTo: (name: string) => `Guida a ${name}`,
    locations: [
      { name: 'Levi', tagline: 'Il cuore del lusso in Lapponia', description: "Una delle più grandi stazioni sciistiche della Finlandia, con un paese ai piedi del fjäll che si gira a piedi. Le strutture vanno dagli appartamenti Lapland Hotels nel centro agli chalet ski-in e agli chalet di vetro di Levin Iglut, abbastanza vicine per cenare in paese, abbastanza lontane per vedere l'aurora con il cielo scuro.", highlights: ['Chalet ski-in', 'Ristoranti e vita notturna', 'Menù completo di safari'] },
      { name: 'Ylläs', tagline: 'Natura nordica intatta', description: "Due piccoli paesi, le piste più lunghe della Finlandia e nessun centro comune. Gli chalet sono nel bosco, ai margini del parco nazionale Pallas-Yllästunturi. Ylläs è adatta a chi dà più importanza alle piste da fondo e al silenzio che alla vita notturna.", highlights: ['Regno dello sci di fondo', 'Chalet con vista sul fjäll', 'Senza folla'] },
      { name: 'Saariselkä', tagline: "La porta dell'Artico", description: "Accanto al parco nazionale Urho Kekkonen, oltre 200 km a nord del Circolo Polare. Qui si trovano Kakslauttanen, Star Arctic e Muotka, quindi Saariselkä è una scelta naturale per chi vuole dormire sotto un tetto di vetro.", highlights: ['Terra di igloo di vetro', 'Accesso al parco nazionale', "Zona profonda dell'aurora"] },
      { name: 'Inari', tagline: 'Cultura sámi, laghi artici', description: "Delle quattro, la più lontana da tutto. Nel paese di Inari c'è il museo sámi Siida, e gli chalet sono sulle rive del lago Inari. A Nellim e a Ivalo ci sono hotel dove si vede il cielo dal letto.", highlights: ['Lago Inari', 'Cultura sámi', 'Lontananza del Nord profondo'] },
    ],
  }

export default copy