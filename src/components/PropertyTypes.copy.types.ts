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
    eyebrow: 'The collection',
    h2: 'Four types of Lapland accommodation',
    lead: 'Glass igloos, northern lights cabins, ski-in chalets or designer wilderness lodges. Pick the kind of night you came for. Current prices and availability for your dates come straight from our booking partners.',
    checkAvailability: 'Check availability',
    types: [
      {
        title: 'Glass Igloos & Aurora Cabins',
        short: 'Fall asleep beneath the Northern Lights.',
        body: 'Glass igloos at their purest: glass-roofed rooms at Kakslauttanen, Levin Iglut, Star Arctic and Aurora Village, built for travellers chasing the aurora forecast.',
      },
      {
        title: 'Lakeside Northern Lights Cabins',
        short: 'Sauna, frozen lake, silence.',
        body: 'Classic Lapland cabin stays: waterfront log cottages with private saunas, pine forest at the door and an open sky for the northern lights over the still water.',
      },
      {
        title: 'Ski-in Chalets & Lapland Hotels',
        short: 'Wake up on the slope.',
        body: 'Cabins and apartments at the Levi, Ylläs and Pyhä ski resorts. From some of them you ski straight onto the slope, and restaurants are close by.',
      },
      {
        title: 'Arctic Treehouses & Designer Lodges',
        short: 'Quiet luxury in the wilderness.',
        body: 'Arctic TreeHouse Hotel, Wilderness Hotel Muotka and Wilderness Hotel Nellim were designed around the landscape. Plenty of wood, big windows and forest all around.',
      },
    ],
  }

export type Copy = Widen<typeof en>
