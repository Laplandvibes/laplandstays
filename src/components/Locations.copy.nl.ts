import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Waar verblijven in Lapland',
    h2: 'Vier bestemmingen, vier verschillende reizen',
    lead: 'Levi voor makkelijke bereikbaarheid en dorpsleven. Ylläs voor stilte. Saariselkä voor glasiglo\'s onder het noorderlicht. Inari voor de rust van het hoge noorden waar bijna geen reiziger komt.',
    checkAvailability: 'Beschikbaarheid bekijken',
    guideTo: (name: string) => `Gids voor ${name}`,
    locations: [
      { name: 'Levi', tagline: 'Het hart van Laplandse luxe', description: 'Een van de grootste skigebieden van Finland, met een dorp aan de voet van de fjäll waar alles op loopafstand ligt. De accommodaties lopen uiteen van appartementen van Lapland Hotels in het centrum tot ski-in-chalets en glazen hutten van Levin Iglut, dicht genoeg bij het dorp voor het diner, ver genoeg voor noorderlicht onder een donkere hemel.', highlights: ['Ski-in chalets', 'Restaurants en uitgaan', 'Volledig safariaanbod'] },
      { name: 'Ylläs', tagline: 'Onaangetaste Noord-Europese wildernis', description: 'Twee kleine dorpen, de langste pistes van Finland en geen gezamenlijk centrum. De huisjes liggen in het bos aan de rand van het nationaal park Pallas-Yllästunturi. Ylläs past bij u als loipes en rust belangrijker zijn dan het nachtleven.', highlights: ['Koninkrijk van langlauf', 'Chalets met fjällzicht', 'Geen drukte'] },
      { name: 'Saariselkä', tagline: 'Poort naar het Noordpoolgebied', description: 'Naast het nationaal park Urho Kekkonen, meer dan 200 km ten noorden van de Poolcirkel. Kakslauttanen, Star Arctic en Muotka liggen hier, dus Saariselkä is een logische keuze als u onder een glazen dak wilt slapen.', highlights: ['Land van glasiglo\'s', 'Toegang tot nationaal park', 'Diepe noorderlichtzone'] },
      { name: 'Inari', tagline: 'Sámi-cultuur, arctische meren', description: 'Van de vier bestemmingen ligt deze het verst van alles vandaan. In het dorp Inari staat het Sámi-museum Siida, en de huisjes liggen aan de oevers van het Inarimeer. In Nellim en Ivalo zijn er hotels waar u de hemel vanuit bed ziet.', highlights: ['Inari-meer', 'Sámi-cultuur', 'Afgelegenheid van het hoge noorden'] },
    ],
  }

export default copy