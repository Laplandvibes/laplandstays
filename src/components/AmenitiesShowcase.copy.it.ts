import type { Copy } from './AmenitiesShowcase.copy.types'

const copy: Copy = {
    eyebrow: 'Che cosa comprende l’alloggio',
    h2: 'Sei cose che decidono il viaggio',
    lead: "Li usi come filtri di ricerca, non come lista dei desideri. Ognuno indica le categorie di alloggio in cui quel dotazione è davvero di serie, e gli operatori che la dichiarano in modo chiaro.",
    lookForLabel: 'Da cercare presso',
    cta: 'Vedi alloggi disponibili',

    ctaByDestination: 'oppure scegli una destinazione:',
    items: [
      { title: 'Sauna privata', body: "Lo standard negli chalet e nelle ville, a legna nelle fasce premium, elettrica negli appartamenti. Molti chalet sul lago si aprono direttamente sul pontile per il tuffo nel foro nel ghiaccio (avanto).", lookForIn: 'Di serie negli chalet sul lago e negli chalet ski-in. Rara nelle camere d\'albergo standard.', exampleNames: ['Chalet sul lago', 'Wilderness Hotel Nellim'] },
      { title: 'Allerta aurora', body: "Alcune strutture hanno un allarme in camera, altre mandano gli avvisi tramite un'app sul telefono. Quando prenota, chieda come funziona.", lookForIn: 'Gli igloo di vetro di Arctic SnowHotel, Santa’s Igloos Arctic Circle e Aurora Village Ivalo.', exampleNames: ['Arctic SnowHotel & Glass Igloos', 'Aurora Village Ivalo'] },
      { title: 'Camino a legna', body: "Una vera takka, niente inserto a gas. La struttura impila la legna; Lei accende. Lo scarico dei fumi è di serie negli chalet moderni.", lookForIn: 'Lodge di design e chalet sul lago. Sulla pagina della struttura è indicato come "tulisija" o "fireplace".', exampleNames: ['Lodge di design', 'Wilderness Hotel Muotka'] },
      { title: 'Cucina attrezzata', body: 'Forno, piano cottura, frigorifero e spesso una lavastoviglie. Porti con sé il caffè e l\'essenziale, il resto si compra al negozio del paese.', lookForIn: 'Affitti di chalet. Hotel e igloo di vetro di solito ne fanno a meno, prenoti un hotel se desidera la colazione al ristorante.', exampleNames: ['Chalet sul lago', 'Chalet sciistici'] },
      { title: 'Vasca esterna riscaldata', body: 'L\'acqua è a 40 °C, l\'aria a circa 20 gradi sotto zero e l\'aurora sopra la testa. Quando prenota, chieda se la vasca viene riscaldata prima dell\'arrivo.', lookForIn: 'La maggior parte degli chalet sciistici, gli chalet premium sul lago e alcuni lodge selezionati. Indicata come "palju" sulle pagine degli operatori finlandesi.', exampleNames: ['Chalet sciistici a Levi', 'Apukka Resort'] },
      { title: 'Ski-in / ski-out', body: 'Si mettono gli sci davanti alla porta e si scivola fino all\'impianto. Non c\'è attrezzatura da trasportare, e in una vacanza di cinque giorni la differenza si sente.', lookForIn: 'Levi (piste di Levitunturi), Ylläs (entrambi i fjäll), Pyhä. Saariselkä è perlopiù sci di fondo.', exampleNames: ['Chalet sciistici a Levi', 'Lodge a Ylläs'] },
    ],
  }

export default copy