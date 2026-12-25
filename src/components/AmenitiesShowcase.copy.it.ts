import type { Copy } from './AmenitiesShowcase.copy.types'

const copy: Copy = {
    eyebrow: 'Che cosa comprende l’alloggio',
    h2: 'Sei cose che decidono il viaggio',
    lead: "Pensi prima a quali di queste cose contano per Lei. Le diciamo dove fanno parte del soggiorno e dove conviene controllare.",
    lookForLabel: 'Disponibile in',
    cta: 'Vedi alloggi disponibili',

    ctaByDestination: 'oppure scelga una destinazione:',
    items: [
      { title: 'Sauna privata', body: "Chalet e ville hanno quasi sempre una sauna propria. In riva al lago è spesso a legna, negli appartamenti è elettrica. In molti chalet sul lago si passa direttamente dalla sauna al buco nel ghiaccio.", lookForIn: "Chalet sul lago e appartamenti accanto alle piste. Nelle camere d'albergo la sauna privata è meno comune.", exampleNames: ['Chalet sul lago', 'Wilderness Hotel Nellim'] },
      { title: 'Allerta aurora boreale', body: "Alcune strutture hanno un allarme in camera, altre mandano gli avvisi tramite un'app sul telefono. Quando prenota, chieda come funziona.", lookForIn: 'Gli igloo di vetro di Arctic SnowHotel, Santa’s Igloos Arctic Circle e Aurora Village Ivalo.', exampleNames: ['Arctic SnowHotel & Glass Igloos', 'Aurora Village Ivalo'] },
      { title: 'Camino a legna', body: "La legna è pronta accanto al camino. Deve solo accenderla.", lookForIn: 'Chalet di design e chalet sul lago. Sulla pagina di prenotazione cerchi la parola camino. In finlandese è "takka" o "tulisija".', exampleNames: ['Lodge di design', 'Wilderness Hotel Muotka'] },
      { title: 'Cucina attrezzata', body: 'Forno, piano cottura, frigorifero e spesso una lavastoviglie. Porti con sé il caffè e l\'essenziale, il resto si compra al negozio del paese.', lookForIn: 'Chalet e appartamenti. Hotel e igloo di vetro di solito non hanno la cucina, ma servono la colazione.', exampleNames: ['Chalet sul lago', 'Appartamenti sulle piste'] },
      { title: 'Vasca esterna riscaldata', body: "L'acqua è a circa 40 °C, anche quando fuori ci sono 20 gradi sotto zero. In una sera serena potrebbe vedere l'aurora boreale dalla vasca. Quando prenota, chieda se la vasca viene riscaldata prima del Suo arrivo.", lookForIn: 'Molti appartamenti accanto alle piste e chalet sul lago, e alcuni hotel nella natura. Sulle pagine di prenotazione finlandesi cerchi la parola "palju".', exampleNames: ['Appartamenti sulle piste a Levi', 'Apukka Resort'] },
      { title: 'Ski-in / ski-out', body: 'Si mettono gli sci davanti alla porta e si scivola fino all\'impianto. Non c\'è attrezzatura da trasportare, e in una vacanza di cinque giorni la differenza si sente.', lookForIn: 'Levi, entrambi i versanti di Ylläs e Pyhä. Saariselkä è soprattutto un paese per lo sci di fondo.', exampleNames: ['Appartamenti sulle piste a Levi', 'Lodge a Ylläs'] },
    ],
  }

export default copy