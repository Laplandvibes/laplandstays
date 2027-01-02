// Auto-generated copy types for PropertyTypes.
// EN copy is the canonical source; Copy is its widened type so other
// locales can supply different strings with the same shape.

// Recursively widen literal string/number types.
type Widen<T> = T extends string ? string
  : T extends number ? number
  : T extends boolean ? boolean
  : T extends ReadonlyArray<infer U> ? Widen<U>[]
  : T extends (...args: infer A) => infer R ? (...args: A) => R
  : T extends object ? { [K in keyof T]: Widen<T[K]> }
  : T

export const en = {
    eyebrow: 'Types of stay',
    h2: 'Four types of Lapland accommodation',
    lead: 'A glass igloo, a lakeside cabin, a slope-side apartment or a treehouse? Choose the kind of night you want. You see prices and available dates on our booking partner\'s site.',
    checkAvailability: 'Check availability',
    types: [
      {
        title: 'Glass Igloos & Aurora Cabins',
        short: 'Fall asleep under the northern lights.',
        body: 'Glass-roofed rooms where you see the sky from bed. You find them at Kakslauttanen, Levin Iglut, Star Arctic and Aurora Village.',
      },
      {
        title: 'Lakeside Northern Lights Cabins',
        short: 'A sauna, a frozen lake and quiet.',
        body: 'A traditional log cabin with its own sauna and the shore right outside the door. You can see far across the lake, so there is plenty of sky.',
      },
      {
        title: 'Ski-in Chalets & Lapland Hotels',
        short: 'Wake up next to the slope.',
        body: 'Cabins and apartments at the Levi, Ylläs and Pyhä ski resorts. From some of them you ski straight onto the slope, and restaurants are close by.',
      },
      {
        title: 'Arctic Treehouses & Designer Lodges',
        short: 'A beautiful room in the middle of the forest.',
        body: 'Arctic TreeHouse Hotel, Muotka and Nellim were designed around the landscape. Plenty of wood, big windows and forest all around.',
      },
    ],
  }

export type Copy = Widen<typeof en>
