import TravelSearchWidget from './TravelSearchWidget';
import { useCopy } from '../locales/copy';
import { isSummerSeason } from '../lib/seasonal';
import { Ylaosa } from './osat/osat';
import { sido } from './osat/apu';

/**
 * Etusivun yläosa: kuva koko leveydellä, otsikko ja johdanto. Päänappi on heti alla olevassa majoitushaussa, joten yläosassa ei ole
 * toista nappia (SAANNOT 113). Kuva ja johdanto vaihtuvat kauden mukaan samalla rajalla kuin index.html:n esilataus.
 */
export default function Hero() {
  const c = useCopy().hero;
  const kesa = isSummerSeason();
  return (
    <>
      <Ylaosa
        etusivu
        kuva={kesa ? 'etusivu-kesa' : 'etusivu'}
        alt={kesa ? c.altSummer ?? c.alt : c.alt}
        otsikko={sido(c.h1)}
        johdanto={kesa ? c.leadSummer ?? c.lead : c.lead}
      />
      <section className="st-haku-osio">
        <div className="ev-sisus"><TravelSearchWidget defaultTab="hotels" huomautus={c.disclosure} /></div>
      </section>
    </>
  );
}
