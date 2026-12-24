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
      { title: 'Allerta aurora', body: "La struttura La sveglia quando il cielo è sereno e l'aurora si accende. Il servizio fa parte del soggiorno, nessuna app da ricordarsi di installare.", lookForIn: 'Kakslauttanen, Aurora Village Ivalo, Star Arctic, Levin Iglut, Apukka Resort.', exampleNames: ['Kakslauttanen Arctic Resort', 'Aurora Village Ivalo'] },
      { title: 'Camino a legna', body: "Una vera takka, niente inserto a gas. La struttura impila la legna; Lei accende. Lo scarico dei fumi è di serie negli chalet moderni.", lookForIn: 'Lodge di design e chalet sul lago. Sulla pagina della struttura è indicato come "tulisija" o "fireplace".', exampleNames: ['Lodge di design', 'Wilderness Hotel Muotka'] },
      { title: 'Cucina attrezzata', body: 'Forno a misura intera, piano cottura, frigorifero, spesso lavastoviglie. Le catene di chalet lasciano caffè/sale/olio di benvenuto; il resto si compra al K-Market del paese.', lookForIn: 'Affitti di chalet. Hotel e igloo di vetro di solito ne fanno a meno, prenoti un hotel se desidera la colazione al ristorante.', exampleNames: ['Chalet sul lago', 'Chalet sciistici'] },
      { title: 'Vasca esterna riscaldata', body: 'Acqua a 40 °C, aria a –20 °C, aurora sopra la testa, la fotografia che fanno tutti. Riscaldata in continuo; pronta al Suo arrivo.', lookForIn: 'La maggior parte degli chalet sciistici, gli chalet premium sul lago e alcuni lodge selezionati. Indicata come "palju" sulle pagine degli operatori finlandesi.', exampleNames: ['Chalet sciistici a Levi', 'Apukka Resort'] },
      { title: 'Ski-in / ski-out', body: 'Si aggancia gli sci sulla porta, prende la cabinovia in cima alla pista. Risparmia 20 minuti di trasporto attrezzatura ogni mattina, su cinque giorni fa la differenza.', lookForIn: 'Levi (piste di Levitunturi), Ylläs (entrambi i fjäll), Pyhä. Saariselkä è perlopiù sci di fondo.', exampleNames: ['Chalet sciistici a Levi', 'Lodge a Ylläs'] },
    ],
  }

export default copy