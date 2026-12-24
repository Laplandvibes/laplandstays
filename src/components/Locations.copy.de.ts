import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Wo Sie in Lappland übernachten',
    h2: 'Vier Reiseziele, vier verschiedene Reisen',
    lead: 'Levi für einfache Erreichbarkeit und Dorfleben. Ylläs für Stille. Saariselkä für Glasiglus unter dem Polarlicht. Inari für die Ruhe des hohen Nordens, die die meisten Reisenden nie erreichen.',
    checkAvailability: 'Verfügbarkeit prüfen',
    guideTo: (name: string) => `Reiseführer ${name}`,
    locations: [
      {
        name: 'Levi',
        tagline: 'Das Herz des Lappland-Luxus',
        description: 'Eines der größten Skizentren Finnlands mit einem Dorf am Fuß des Fjälls, in dem alles zu Fuß erreichbar ist. Die Unterkünfte in Levi reichen von Apartments der Lapland Hotels im Zentrum bis zu Chalets an der Piste und verglasten Hütten von Levin Iglut, nah genug fürs Abendessen im Ort, weit genug für Polarlichter bei dunklem Himmel.',
        highlights: ['Pisten-Chalets', 'Restaurants & Nachtleben', 'Große Auswahl an Safaris'],
      },
      {
        name: 'Ylläs',
        tagline: 'Unberührte nordische Wildnis',
        description: 'Zwei kleine Dörfer, die längsten Skipisten Finnlands und kein gemeinsames Zentrum. Die Hütten liegen im Wald am Rand des Pallas-Yllästunturi-Nationalparks. Ylläs passt zu Ihnen, wenn Ihnen Loipen und Stille wichtiger sind als Nachtleben.',
        highlights: ['Königreich des Langlaufs', 'Chalets mit Fjäll-Blick', 'Keine Menschenmassen'],
      },
      {
        name: 'Saariselkä',
        tagline: 'Tor zur Arktis',
        description: 'Direkt am Urho-Kekkonen-Nationalpark, mehr als 200 km nördlich des Polarkreises. Hier liegen Kakslauttanen, Star Arctic und Muotka. Saariselkä bietet sich deshalb an, wenn Sie unter einem Glasdach schlafen möchten.',
        highlights: ['Glasiglu-Land', 'Nationalpark-Zugang', 'Häufige Polarlichter'],
      },
      {
        name: 'Inari',
        tagline: 'Sámi-Kultur, arktische Seen',
        description: 'Von den vier Zielen am weitesten von allem entfernt. Im Dorf Inari steht das Sámi-Museum Siida, und die Hütten liegen an den Ufern des Inarisees. In Nellim und Ivalo gibt es Hotels, in denen Sie den Himmel vom Bett aus sehen.',
        highlights: ['Inarisee', 'Sámi-Kultur', 'Abgeschiedenheit im hohen Norden'],
      },
    ],
  }

export default copy