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
    lead: 'Think first about which of these matter to you. We tell you where they come with the stay and where you should check.',
    lookForLabel: 'Found in',
    cta: 'See available stays',

    ctaByDestination: 'or pick a destination:',
    items: [
      {
        title: 'Private sauna',
        body: 'Cabins and villas almost always have their own sauna. By the lake it is often heated with wood, in apartments with electricity. At many lakeside cabins you can go straight from the sauna into the ice hole.',
        lookForIn: 'Lakeside cabins and slope-side apartments. In hotel rooms a private sauna is less common.',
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
        body: 'The firewood is ready next to the fireplace. All you have to do is light it.',
        lookForIn: 'Design cabins and lakeside cabins. Look for the word fireplace on the booking page. In Finnish it is "takka" or "tulisija".',
        exampleNames: ['Design wilderness lodges', 'Wilderness Hotel Muotka'],
      },
      {
        title: 'Self-catering kitchen',
        body: 'An oven, a hob, a fridge and often a dishwasher. Bring coffee and the basics with you and buy the rest at the village shop.',
        lookForIn: 'Cabins and apartments. Hotels and glass igloos usually have no kitchen, but they serve breakfast.',
        exampleNames: ['Lakeside cabins', 'Slope-side apartments'],
      },
      {
        title: 'Outdoor hot tub',
        body: 'The water is about 40 °C, even when it is 20 degrees below zero outside. On a clear evening you may see the northern lights from the tub. Ask when you book whether the tub is heated before you arrive.',
        lookForIn: 'Many slope-side apartments and lakeside cabins, and some wilderness hotels. On Finnish booking pages look for the word "palju". The photo is from Arctic SnowHotel.',
        exampleNames: ['Levi slope-side apartments', 'Apukka Resort'],
      },
      {
        title: 'Ski-in / ski-out',
        body: 'Put your skis on at your own door and glide to the lift. There is no gear to carry, and over a five-day holiday you notice it.',
        lookForIn: 'Levi, both sides of Ylläs, and Pyhä. Saariselkä is above all a village for cross-country skiing.',
        exampleNames: ['Levi slope-side apartments', 'Ylläs lodges'],
      },
    ],
  }

export type Copy = Widen<typeof en>
