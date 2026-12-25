// Guida alla vacanza in chalet (articolo partner Lomarengas), italiano.
import type { PageCopy } from './Cabins.copy.types'

const copy: PageCopy = {
  seo: {
    title: 'Chalet in Lapponia. Levi, Ylläs, Ruka, Saariselkä',
    description: 'Come funziona la vacanza in chalet finlandese. Cosa offre un mökki, come si distinguono Levi, Ylläs, Ruka e Saariselkä e come cercare gli chalet con Lomarengas.',
  },
  ui: {
    adNotice: 'Contiene link pubblicitari · Partnership con Lomarengas',
    eyebrow: 'Vacanze in chalet',
    h1: 'Chalet in Lapponia',
    heroAlt: "Un rifugio di tronchi nella neve alta sotto un cielo azzurro nella zona selvaggia di Käsivarsi, in Lapponia finlandese",
    lead: "Pareti di tronchi tutte per Lei, la Sua sauna privata e nessuno sopra, sotto o dietro la parete.",

    whyEyebrow: 'Perché uno chalet',
    whyH2: 'Cosa Le dà un mökki che un hotel non può dare',
    whyLead: 'Il mökki è lo chalet di vacanza finlandese. Ecco quattro motivi per sceglierlo al posto di una camera d\'albergo per una settimana.',
    whyCards: [
      {
        title: 'La Sua sauna privata',
        body: "La maggior parte degli chalet in affitto ha una sauna privata, e nei migliori è riscaldata a legna. Sci, sauna, cucina e attesa dell'aurora boreale riempiono una settimana in chalet.",
      },
      {
        title: 'Spazio per tutto il gruppo',
        body: "Gli chalet ospitano da due a dodici persone o più. Una cucina, un camino e un conto diviso tra amici di solito battono tre o quattro camere d'albergo.",
      },
      {
        title: 'La Sua cucina',
        body: 'In una settimana il conto dei ristoranti della stazione sale in fretta. Con la cucina dello chalet fa colazione con calma, porta il pranzo al sacco sulle piste e Le basta una grande spesa al supermercato del paese.',
      },
      {
        title: 'Il silenzio',
        body: "Dal portico mette piede direttamente nella neve, sotto le stelle. In una notte serena potrebbe vedere l'aurora boreale. Non ci sono corridoi, né hall, né altri ospiti.",
      },
    ],

    partnerEyebrow: 'Dove cerchiamo per prima cosa',
    partnerH2: 'Ricerca di chalet su Lomarengas',
    partnerBody: "Lomarengas è un'agenzia finlandese di affitto di chalet con alloggi in tutto il Paese, dagli chalet da sci accanto alle piste di Levi a quelli in riva al lago nell'estremo nord. Gli annunci mostrano foto, posizione esatta e prezzi settimana per settimana, e per ogni chalet è indicato cosa è incluso.",
    partnerNote: 'I link qui sotto portano a lomarengas.fi, dove ricerca, prezzi e prenotazione sono gestiti da Lomarengas. Se prenota tramite questi link, LaplandStays riceve una commissione, e a Lei non costa nulla.',
    partnerCta: 'Sfoglia gli chalet',

    areasEyebrow: 'I quattro classici',
    areasH2: 'Levi, Ylläs, Ruka o Saariselkä?',
    areasLead: "Tutti e quattro hanno piste da sci, piste da fondo e chalet a breve distanza in auto da un paese. La differenza sta nell'atmosfera e in quanta vita di paese vuole fuori dalla porta dello chalet.",
    areas: [
      {
        name: 'Levi',
        tagline: 'Tutti i servizi vicini',
        body: "Una delle stazioni sciistiche più vivaci della Finlandia, con lo slalom di Coppa del Mondo ogni novembre e un paese dove ristoranti, noleggi e punti di ritrovo dei safari si raggiungono a piedi. Ci sono chalet su ogni lato del fjäll, quindi può sceglierne uno vicino alla cabinovia, da cui si va in pista con gli sci ai piedi, o uno più tranquillo a qualche chilometro.",
        bullets: [
          'Ideale per chi viene per la prima volta e per i gruppi che vogliono ristoranti e vita serale vicino allo chalet',
          'Servizi del paese a piedi dalle zone chalet più vicine',
          "L'aeroporto di Kittilä è a circa 15 minuti, il transfer più breve tra questi quattro",
        ],
        note: '',
        cta: 'Chalet a Levi · Lomarengas',
      },
      {
        name: 'Ylläs',
        tagline: 'Un fjäll tranquillo e due paesi',
        body: "Le piste più lunghe della Finlandia, due paesi tranquilli (Äkäslompolo e Ylläsjärvi) ai piedi del fjäll e il parco nazionale Pallas-Yllästunturi proprio accanto alle piste da fondo. Qui si parte con gli sci dalla porta dello chalet, e di après-ski ce n'è poco.",
        bullets: [
          'Ideale per fondisti, famiglie e chi evita la folla',
          'Due paesi con negozi e ristoranti, senza la confusione di una grande stazione',
          'Lo stesso aeroporto di Kittilä di Levi, transfer di circa 50 minuti',
        ],
        note: '',
        cta: 'Chalet a Ylläs · Lomarengas',
      },
      {
        name: 'Ruka',
        tagline: 'La stagione comincia a ottobre',
        body: "Ruka apre a ottobre e si scia fino a maggio, in una delle stagioni più lunghe della Finlandia, e nel compatto villaggio ai piedi delle piste è tutto vicino. Sotto il fjäll, la zona dei laghi di Kuusamo è da sempre terra di chalet, con il parco nazionale di Oulanka e il sentiero Karhunkierros nei dintorni per i giorni senza sci.",
        bullets: [
          "Ideale per sciare a inizio e a fine stagione, per le escursioni d'autunno e per la pesca",
          "L'aeroporto di Kuusamo è a circa 30 minuti dalle piste",
          'Molti chalet in riva ai laghi nella campagna intorno a Kuusamo',
        ],
        note: "A rigore Ruka si trova a Kuusamo, appena a sud del confine amministrativo della Lapponia. Di neve ce n'è altrettanta.",
        cta: 'Chalet a Ruka · Lomarengas',
      },
      {
        name: 'Saariselkä',
        tagline: "Il più a nord dei quattro",
        body: "La più settentrionale delle quattro, a circa 68° di latitudine nord. L'aurora appare in circa una notte serena su due, con la stessa frequenza di Levi e Ylläs e circa il doppio rispetto a Kuusamo. Il paese è compatto, e il parco nazionale Urho Kekkonen inizia subito dietro. Verso est i fjäll proseguono per decine di chilometri senza una sola strada.",
        bullets: [
          "Ideale per l'aurora boreale, le ciaspole e chi è già stato in Lapponia",
          "L'aeroporto di Ivalo è a 25 km, circa 25 minuti",
          'La cima del Kaunispää e una lunga pista da slittino sono proprio sopra il paese',
        ],
        note: '',
        cta: 'Chalet a Saariselkä · Lomarengas',
      },
    ],

    practicalEyebrow: 'Prima di prenotare',
    practicalH2: 'Come leggere un annuncio di chalet',
    practicalLead: 'Gli annunci di chalet finlandesi sono spesso brevi. Controlli queste cose prima di prenotare una settimana.',
    checkTitle: "Da controllare nell'annuncio",
    checkList: [
      "Il tipo di sauna. La stufa a legna dà un vapore più morbido, quella elettrica è più semplice",
      'Biancheria da letto e pulizia finale. Spesso si pagano a parte, quindi le aggiunga quando confronta i prezzi',
      'La distanza in chilometri dalle piste da sci, dalle piste da fondo e dal negozio di alimentari più vicino',
      'Camino e legna. Di solito sono inclusi, ma controlli prima di prenotare',
      'Lo sgombero della neve dalla strada e il parcheggio, soprattutto per gli chalet fuori dai paesi',
    ],
    knowTitle: 'Buono a sapersi',
    knowList: [
      'Un\'auto conviene per gli chalet lontani da un paese, veda la nostra guida ai trasporti',
      'In alta stagione le settimane in chalet vanno di solito da sabato a sabato',
      'Da dicembre a marzo è alta stagione. Prenoti le settimane più richieste con molti mesi di anticipo',
      "Settembre con la ruska, cioè i colori dell'autunno, e giugno con il sole di mezzanotte sono buoni momenti per evitare la folla",
      'Porti le pantofole. Negli chalet finlandesi si sta senza scarpe.',
    ],

    seasonEyebrow: 'Quando',
    seasonH2: 'Quando fare la settimana in chalet',
    seasonLead: 'Ogni stagione va bene per una vacanza in chalet, ma la vacanza è diversa ogni volta.',
    seasons: [
      { period: 'Da dicembre a marzo', body: "Pieno inverno. A dicembre le piste da discesa e da fondo aprono man mano che la neve lo permette, e le notti sono abbastanza buie per vedere l'aurora. Gli chalet sono molto richiesti, quindi prenoti presto se vuole poter scegliere." },
      { period: 'Aprile', body: "Sci di primavera, giornate lunghe, neve compatta e occhiali da sole in terrazza. Per molti è il momento migliore dell'anno sciistico." },
      { period: 'Da giugno ad agosto', body: "Nelle lunghe giornate d'estate può fare escursioni, pescare e fare il bagno dal pontile dello chalet. Il sole di mezzanotte dura fino a metà luglio e le serate restano chiare fino ad agosto inoltrato. È il periodo migliore per gli chalet sul lago." },
      { period: 'Da settembre a ottobre', body: "Con i colori dell'autunno, che i finlandesi chiamano ruska, i fjäll diventano rossi e dorati, l'aria è frizzante e l'aurora boreale torna a farsi vedere quando le notti si fanno più buie." },
    ],

    ctaH2: 'Scelga prima il fjäll, poi lo chalet',
    ctaLead: 'Parta dalla regione adatta al Suo gruppo e confronti poi gli chalet sulle pagine di Lomarengas. La prenotazione avviene su lomarengas.fi.',
    ctaPrimary: 'Tutti gli chalet su Lomarengas',
    ctaSecondary: 'Quando andare',

    showcase: {
      eyebrow: 'Chalet disponibili nelle località sciistiche',
      h2: 'Il Suo chalet, la Sua sauna, per tutta la settimana',
      lead: 'Chalet in tronchi e appartamenti accanto alle piste con posto per tutto il gruppo. La selezione si aggiorna ogni giorno con le offerte di Lomarengas. Apra la scheda di uno chalet per vedere le settimane libere e il prezzo della Sua settimana.',
      weekFrom: 'settimana da {price} €',
      guestsLabel: 'persone',
      bedroomsLabel: 'camere da letto',
      sizeLabel: 'superficie',
      viewCabin: 'Vedi lo chalet',
      browseAll: 'Sfoglia tutti i {count} chalet della zona',
      dataNote: 'Le foto provengono dai dati prodotto di Lomarengas e sono aggiornate ogni giorno.',
    },
  },
}

export default copy
