import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: 'Waar verblijven in Lapland',
    h2: 'Vier bestemmingen, vier verschillende reizen',
    lead: 'Levi is de makkelijkste plek om te beginnen, want alles ligt er op loopafstand. Ylläs is rustiger. In Saariselkä kunt u onder een glazen dak slapen, en Inari ligt ver van alles.',
    checkAvailability: 'Beschikbaarheid',
    guideTo: (name: string) => `Gids voor ${name}`,
    locations: [
      { name: 'Levi', tagline: 'Alles op loopafstand', description: 'Een van de grootste skigebieden van Finland, met een dorp aan de voet van de pistes. U kunt kiezen voor een hotel of appartement in het centrum, een woning aan de piste of een glazen iglo van Levin Iglut op de fjäll. Naar de restaurants kunt u lopen, en voor het noorderlicht is een korte rit naar het donker genoeg.', highlights: ['Appartementen aan de piste', 'Restaurants en uitgaan', 'Safari\'s vanuit het dorp'] },
      { name: 'Ylläs', tagline: 'Rust en lange pistes', description: 'Twee kleine dorpen, de langste pistes van Finland en geen gezamenlijk centrum. De huisjes liggen in het bos aan de rand van het nationaal park Pallas-Yllästunturi. Ylläs past bij u als loipes en rust belangrijker zijn dan het nachtleven.', highlights: ['330 km langlaufloipes', 'Huisjes met uitzicht op de fjäll', 'Geen drukte'] },
      { name: 'Saariselkä', tagline: "Glazen iglo's naast het nationaal park", description: 'Naast het nationaal park Urho Kekkonen, meer dan 200 km ten noorden van de poolcirkel. Kakslauttanen, Star Arctic en Muotka liggen hier, dus Saariselkä is een logische keuze als u onder een glazen dak wilt slapen.', highlights: ['Glazen iglo\'s en glazen daken', 'Nationaal park om de hoek', 'Vaak noorderlicht'] },
      { name: 'Inari', tagline: 'Sámi-cultuur aan een groot meer', description: 'Van de vier bestemmingen ligt deze het verst van alles vandaan. In het dorp Inari staat het Sámi-museum Siida, en de huisjes liggen aan de oevers van het Inarimeer. In Nellim en Ivalo zijn er hotels waar u de hemel vanuit bed ziet.', highlights: ['Inarimeer', 'Sámi-cultuur', 'Ver van alles'] },
    ],
  }

export default copy