// Auto-generated copy types for AmenitiesShowcase.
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
    eyebrow: 'What the stay includes',
    h2: 'Six things that decide the trip',
    lead: 'Use these as search criteria, not a wishlist. For each one we tell you which property types have it as standard, and who clearly promises it.',
    lookForLabel: 'Found in',
    cta: 'See available stays',

    ctaByDestination: 'or pick a destination:',
    items: [
      {
        title: 'Private sauna',
        body: 'In cabins and villas the sauna is standard: wood-fired at premium properties, an electric stove in apartments. In many lakeside cabins you step from the sauna bench straight onto the dock and into the ice hole.',
        lookForIn: 'Standard in lakeside cabins and slope-side apartments, a rarity in ordinary hotel rooms.',
        exampleNames: ['Lakeside cabins', 'Wilderness Hotel Nellim'],
      },
      {
        title: 'Aurora alarm',
        body: 'Some places have an alarm in the room, others send alerts through a phone app. Ask how it works when you book.',
        lookForIn: 'The glass igloos of Arctic SnowHotel, Santa’s Igloos Arctic Circle and Aurora Village Ivalo.',
        exampleNames: ['Arctic SnowHotel & Glass Igloos', 'Aurora Village Ivalo'],
      },
      {
        title: 'Wood-burning fireplace',
        body: 'A real fireplace, not a gas flame. The firewood waits ready stacked; you strike a match and the winter evening is set.',
        lookForIn: 'Design cabins and lakeside cabins. Listed on the property page as "tulisija" or "takka".',
        exampleNames: ['Design wilderness lodges', 'Wilderness Hotel Muotka'],
      },
      {
        title: 'Self-catering kitchen',
        body: 'An oven, a hob, a fridge and often a dishwasher. Bring coffee and the basics with you and buy the rest at the village shop.',
        lookForIn: 'Cabin and chalet rentals. Hotels and glass igloos usually have no kitchen. Book a hotel if you want a restaurant breakfast.',
        exampleNames: ['Lakeside cabins', 'Slope-side apartments'],
      },
      {
        title: 'Outdoor hot tub',
        body: 'The water is 40 °C, the air some 20 degrees below zero, and the northern lights are above your head. Ask when you book whether the tub is heated before you arrive.',
        lookForIn: 'Most slope-side apartments, premium lakeside cabins and selected wilderness properties. Listed as "palju" on Finnish booking sites.',
        exampleNames: ['Levi slope-side apartments', 'Apukka Resort'],
      },
      {
        title: 'Ski-in / ski-out',
        body: 'Put your skis on at your own door and glide to the lift. There is no gear to carry, and over a five-day holiday you notice it.',
        lookForIn: 'Levi (Levitunturi), Ylläs (both sides) and Pyhä. Saariselkä is first and foremost a cross-country destination.',
        exampleNames: ['Levi slope-side apartments', 'Ylläs lodges'],
      },
    ],
  }

export type Copy = Widen<typeof en>
