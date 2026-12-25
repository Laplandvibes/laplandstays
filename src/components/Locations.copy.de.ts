import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Wo Sie in Lappland übernachten',
    h2: 'Vier Reiseziele, vier verschiedene Reisen',
    lead: 'Levi ist der einfachste Einstieg, weil alles zu Fuß erreichbar ist. Ylläs ist ruhiger. In Saariselkä können Sie unter einem Glasdach schlafen, und Inari liegt weit weg von allem.',
    checkAvailability: 'Verfügbarkeit prüfen',
    guideTo: (name: string) => `Reiseführer ${name}`,
    locations: [
      {
        name: 'Levi',
        tagline: 'Alles zu Fuß erreichbar',
        description: 'Eines der größten Skizentren Finnlands mit einem Dorf am Fuß der Pisten. Sie haben die Wahl zwischen einem Hotel oder Apartment im Zentrum, einer Wohnung an der Piste und einem Glasiglu von Levin Iglut auf dem Fjäll. Restaurants erreichen Sie zu Fuß, und für Polarlichter genügt eine kurze Fahrt ins Dunkle.',
        highlights: ['Wohnungen an der Piste', 'Restaurants & Nachtleben', 'Safaris ab dem Dorf'],
      },
      {
        name: 'Ylläs',
        tagline: 'Ruhe und lange Pisten',
        description: 'Zwei kleine Dörfer, die längsten Skipisten Finnlands und kein gemeinsames Zentrum. Die Hütten liegen im Wald am Rand des Pallas-Yllästunturi-Nationalparks. Ylläs passt zu Ihnen, wenn Ihnen Loipen und Stille wichtiger sind als Nachtleben.',
        highlights: ['330 km Loipen', 'Hütten mit Fjäll-Blick', 'Keine Menschenmassen'],
      },
      {
        name: 'Saariselkä',
        tagline: 'Glasiglus am Nationalpark',
        description: 'Direkt am Urho-Kekkonen-Nationalpark, mehr als 200 km nördlich des Polarkreises. Hier liegen Kakslauttanen, Star Arctic und Muotka. Saariselkä bietet sich deshalb an, wenn Sie unter einem Glasdach schlafen möchten.',
        highlights: ['Glasiglus und Glasdächer', 'Nationalpark nebenan', 'Häufige Polarlichter'],
      },
      {
        name: 'Inari',
        tagline: 'Sámi-Kultur am großen See',
        description: 'Von den vier Zielen am weitesten von allem entfernt. Im Dorf Inari steht das Sámi-Museum Siida, und die Hütten liegen an den Ufern des Inarisees. In Nellim und Ivalo gibt es Hotels, in denen Sie den Himmel vom Bett aus sehen.',
        highlights: ['Inarisee', 'Sámi-Kultur', 'Weit weg von allem'],
      },
    ],
  }

export default copy