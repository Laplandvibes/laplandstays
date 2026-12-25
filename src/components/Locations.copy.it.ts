import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Dove soggiornare in Lapponia',
    h2: 'Quattro mete, quattro viaggi diversi',
    lead: "Levi è il posto più facile da cui cominciare, perché tutto si raggiunge a piedi. Ylläs è più tranquilla. A Saariselkä può dormire sotto un tetto di vetro, e Inari è lontana da tutto.",
    checkAvailability: 'Verifica disponibilità',
    guideTo: (name: string) => `Guida a ${name}`,
    locations: [
      { name: 'Levi', tagline: 'Tutto raggiungibile a piedi', description: "Una delle più grandi stazioni sciistiche della Finlandia, con un paese ai piedi delle piste. Può scegliere un hotel o un appartamento in centro, un alloggio accanto alla pista o un igloo di vetro di Levin Iglut sul fjäll. Ai ristoranti si va a piedi, e basta un breve tragitto in auto per cercare l'aurora boreale lontano dalle luci.", highlights: ['Appartamenti accanto alle piste', 'Ristoranti e vita notturna', 'Safari direttamente dal paese'] },
      { name: 'Ylläs', tagline: 'Tranquillità e piste lunghe', description: "Due piccoli paesi, le piste più lunghe della Finlandia e nessun centro comune. Gli chalet sono nel bosco, ai margini del parco nazionale Pallas-Yllästunturi. Ylläs è adatta a chi dà più importanza alle piste da fondo e al silenzio che alla vita notturna.", highlights: ['330 km di piste da fondo', 'Chalet con vista sul fjäll', 'Senza folla'] },
      { name: 'Saariselkä', tagline: "Igloo di vetro accanto al parco nazionale", description: "Accanto al parco nazionale Urho Kekkonen, oltre 200 km a nord del Circolo Polare. Qui si trovano Kakslauttanen, Star Arctic e Muotka, quindi Saariselkä è una scelta naturale per chi vuole dormire sotto un tetto di vetro.", highlights: ['Igloo e tetti di vetro', 'Il parco nazionale a due passi', "Aurore frequenti"] },
      { name: 'Inari', tagline: 'Cultura sámi in riva a un grande lago', description: "Delle quattro, la più lontana da tutto. Nel paese di Inari c'è il museo sámi Siida, e gli chalet sono sulle rive del lago Inari. A Nellim e a Ivalo ci sono hotel dove si vede il cielo dal letto.", highlights: ['Lago Inari', 'Cultura sámi', 'Lontano da tutto'] },
    ],
  }

export default copy