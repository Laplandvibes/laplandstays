import type { Copy } from './AmenitiesShowcase.copy.types'

const copy: Copy = {
    eyebrow: 'Che cosa comprende l’alloggio',
    h2: 'Sei cose che decidono il viaggio',
    lead: "Li usi come filtri di ricerca, non come lista dei desideri. Ognuno indica le categorie di alloggio in cui quella dotazione è davvero di serie, e gli operatori che la dichiarano in modo chiaro.",
    lookForLabel: 'Disponibile in',
    cta: 'Vedi alloggi disponibili',

    ctaByDestination: 'oppure scelga una destinazione:',
    items: [
      { title: 'Sauna privata', body: "Di serie negli chalet e nelle ville, a legna nelle strutture premium, elettrica negli appartamenti. Molti chalet sul lago si aprono direttamente sul pontile per il tuffo nel foro nel ghiaccio (avanto).", lookForIn: 'Di serie negli chalet sul lago e negli appartamenti sulle piste. Rara nelle normali camere d\'albergo.', exampleNames: ['Chalet sul lago', 'Wilderness Hotel Nellim'] },
      { title: 'Allerta aurora', body: "Alcune strutture hanno un allarme in camera, altre mandano gli avvisi tramite un'app sul telefono. Quando prenota, chieda come funziona.", lookForIn: 'Gli igloo di vetro di Arctic SnowHotel, Santa’s Igloos Arctic Circle e Aurora Village Ivalo.', exampleNames: ['Arctic SnowHotel & Glass Igloos', 'Aurora Village Ivalo'] },
      { title: 'Camino a legna', body: "Un vero camino, non una fiamma a gas. La legna è già accatastata, basta un fiammifero e la serata d'inverno può cominciare.", lookForIn: 'Lodge di design e chalet sul lago. Sulla pagina della struttura è indicato come "tulisija" o "takka".', exampleNames: ['Lodge di design', 'Wilderness Hotel Muotka'] },
      { title: 'Cucina attrezzata', body: 'Forno, piano cottura, frigorifero e spesso una lavastoviglie. Porti con sé il caffè e l\'essenziale, il resto si compra al negozio del paese.', lookForIn: 'Chalet in affitto. Hotel e igloo di vetro di solito non hanno la cucina. Prenoti un hotel se desidera la colazione al ristorante.', exampleNames: ['Chalet sul lago', 'Appartamenti sulle piste'] },
      { title: 'Vasca esterna riscaldata', body: 'L\'acqua è a 40 °C, l\'aria a circa 20 gradi sotto zero e l\'aurora sopra la testa. Quando prenota, chieda se la vasca viene riscaldata prima dell\'arrivo.', lookForIn: 'La maggior parte degli appartamenti sulle piste, gli chalet premium sul lago e alcune strutture nella natura. Indicata come "palju" sui siti di prenotazione finlandesi.', exampleNames: ['Appartamenti sulle piste a Levi', 'Apukka Resort'] },
      { title: 'Ski-in / ski-out', body: 'Si mettono gli sci davanti alla porta e si scivola fino all\'impianto. Non c\'è attrezzatura da trasportare, e in una vacanza di cinque giorni la differenza si sente.', lookForIn: 'Levi (Levitunturi), Ylläs (entrambi i versanti) e Pyhä. Saariselkä è soprattutto una meta per lo sci di fondo.', exampleNames: ['Appartamenti sulle piste a Levi', 'Lodge a Ylläs'] },
    ],
  }

export default copy