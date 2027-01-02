import type { IceHotelsCopy } from './IceHotels.copy.types'

/**
 * Pagina italiana sugli hotel di ghiaccio e di neve, /it/ice-hotels. Tradotta da IceHotels.copy.en.ts il
 * 22.10.2026, stessi fatti dell'inglese (letti sui siti delle strutture il 22.10.2026); nessun numero che
 * non sia nel testo inglese (numeroportti), nessun prezzo.
 * Domanda misurata con OpenSEO (22.10.2026, ricerche/mese): hotel di ghiaccio 720, hotel di ghiaccio
 * lapponia 390 (SERP: ICEHOTEL svedese), hotel di ghiaccio svezia 320, hotel di ghiaccio rovaniemi 260,
 * hotel di ghiaccio finlandia 140, snowcastle kemi 90; icehotel 1 000 = ICEHOTEL in Svezia. Per questo
 * titolo e h1 dicono «Lapponia finlandese», e la descrizione nomina Rovaniemi per prima.
 * Termini come nella pagina sugli igloo di vetro: hotel di neve, igloo di vetro, sauna in comune,
 * trasferimenti, Villaggio di Babbo Natale. Forma di cortesia: Lei (maiuscolo: Lei, Le, Suo, Sua).
 * Il partner di prenotazione nominato è Trip.com: il pulsante italiano apre Trip.com.
 */
const it: IceHotelsCopy = {
  seo: {
    title: "Hotel di ghiaccio nella Lapponia finlandese. Notti nella neve",
    description:
      "Hotel di ghiaccio nella Lapponia finlandese, per esempio SnowVillage vicino a Ylläs e igloo di neve vicino a Pyhä. Cosa comprende la notte e visite di giorno.",
  },
  breadcrumbHome: "Home",
  breadcrumbPage: "Hotel di ghiaccio in Lapponia finlandese",
  keywords: ["hotel di ghiaccio", "hotel di ghiaccio lapponia", "hotel di ghiaccio rovaniemi", "hotel di ghiaccio finlandia", "hotel di neve", "snowcastle kemi"],
  adBadge: "Contiene link pubblicitari",
  h1: "Hotel di ghiaccio nella Lapponia finlandese",
  lead:
    "Nell'inverno 2026–27 nella Lapponia finlandese si può dormire in una camera costruita con la neve, per esempio allo SnowVillage nei pressi di Ylläs e negli igloo di neve del Lucky Ranch vicino a Pyhä. L'hotel di ghiaccio più conosciuto, l'ICEHOTEL, si trova in Svezia. Questa pagina spiega cosa comprende ogni notte e quali posti si possono visitare senza dormirci.",
  heroAlt: "Un edificio di neve con l'ingresso ad arco allo SnowVillage di Lainio, vicino a Ylläs, sotto un cielo azzurro",

  staysEyebrow: "Hotel di neve in Lapponia",
  staysH2: "Dove si può dormire nella neve",
  staysIntro:
    "Ecco due posti nella Lapponia finlandese. Entrambi vengono ricostruiti ogni inverno, quindi camere, temi e date cambiano di anno in anno. Qui sotto riportiamo ciò che ciascuna struttura indica sul proprio sito per la prossima stagione.",
  snowVillage: {
    name: "Lapland Hotels SnowVillage",
    place: "Lainio, Kittilä, vicino a Ylläs",
    facts: [
      "Aperto dal 25 dicembre 2026 al 4 aprile 2027, tutti i giorni dalle 10:00 alle 22:00.",
      "Dal 2001 viene ricostruito da zero ogni anno con neve e ghiaccio naturale. Il tema dell'inverno 2026–27 è L'era glaciale, ispirato alla serie di film.",
      "I pernottamenti si limitano a una sola suite di neve per due persone, venduta in pacchetto con visita guidata, cena nel ristorante di ghiaccio, una capanna kota con sauna e vasca idromassaggio, e colazione in un ristorante riscaldato. Si prenota scrivendo un'e-mail allo SnowVillage, e la sua pagina descrive ancora l'inverno 2025–26.",
      "Durante l'orario di apertura un autobus parte ogni giorno da Levi e da Ylläs.",
    ],
  },
  luckyRanch: {
    name: "Igloo di neve del Lucky Ranch",
    place: "Villaggio di Pyhäjärvi, Pelkosenniemi, a circa 10 km da Pyhä",
    facts: [
      "Gli igloo di neve vengono ricostruiti ogni dicembre e all'interno la temperatura è sempre sotto 0 °C.",
      "Si dorme in un letto normale, con un sacco a pelo caldo e una borsa dell'acqua calda; è inclusa una colazione leggera.",
      "Accanto agli igloo c'è un campo base riscaldato, e i bagni e le docce del saloon del ranch restano aperti tutta la notte per chi dorme negli igloo.",
      "Il ranch consiglia gli igloo ad adulti e bambini in buona salute e vende i pernottamenti sul proprio sito.",
    ],
  },

  nearby: { title: "Una camera calda nelle vicinanze", yllas: "Tutti gli alloggi di Ylläs", pyha: "Tutti gli alloggi di Pyhä", yllasGuide: "Guida a Ylläs", pyhaGuide: "Guida a Pyhä e Luosto" },

  nightEyebrow: "Prima di prenotare",
  nightH2: "Com'è una notte nella neve",
  night: [
    { title: "La camera resta sotto zero", body: "Negli igloo di neve del Lucky Ranch la temperatura è sempre sotto 0 °C. Il freddo fa parte della notte. Se vuole una camera riscaldata, scelga un igloo di vetro." },
    { title: "A tenere caldo è il sacco a pelo", body: "Il Lucky Ranch fornisce sacchi a pelo caldi e borse dell'acqua calda. Non occorre portare il proprio." },
    { title: "Accanto c'è un ambiente caldo", body: "Il Lucky Ranch ha un campo base riscaldato accanto agli igloo. Se la notte si fa troppo fredda, c'è un posto dove rifugiarsi." },
    { title: "Bambini", body: "Il Lucky Ranch consiglia i suoi igloo ad adulti e bambini in buona salute. Lo SnowVillage non indica limiti di età, quindi chieda prima di prenotare." },
  ],

  visitsEyebrow: "Senza pernottare",
  visitsH2: "Neve e ghiaccio da visitare di giorno",
  visitsIntro:
    "Può anche attraversare sale di neve e ghiaccio senza dormirci. Lo SnowVillage vende biglietti giornalieri. Snowman World e il castello di neve di Kemi si possono solo visitare, senza pernottamento.",
  visitHeaders: { name: "Nome", place: "Dove", season: "Stagione", what: "Che cosa si vede" },
  visits: [
    {
      name: "Lapland Hotels SnowVillage",
      place: "Lainio, Kittilä",
      season: "25 dicembre 2026 – 4 aprile 2027, tutti i giorni 10:00–22:00",
      what: "Opere di neve e ghiaccio, il bar di ghiaccio, uno spazio per matrimoni, una suite di neve, un cinema e uno scivolo di ghiaccio. I biglietti si comprano solo alla reception, e le visite guidate si prenotano in anticipo.",
    },
    {
      name: "Snowman World",
      place: "Villaggio di Babbo Natale, a 8 km dal centro di Rovaniemi",
      season: "6 dicembre 2026 – 17 marzo 2027",
      what: "Un parco di neve e ghiaccio con attività, cibo e bevande. Non offre pernottamenti.",
    },
    {
      name: "SnowCastle of Kemi",
      place: "Kemi, a 8 km dall'aeroporto di Kemi-Tornio",
      season: "Parco invernale da gennaio a inizio aprile (date del 2027 non ancora pubblicate), SnowExperience tutto l'anno",
      what: "Il castello di neve vero e proprio non viene costruito da anni e al momento non c'è un hotel di neve. La SnowExperience, al chiuso, resta a −5 °C tutto l'anno.",
    },
  ],

  swedenEyebrow: "Buono a sapersi",
  swedenH2: "L'ICEHOTEL è in Svezia",
  swedenBody: [
    "Quando si parla di «hotel di ghiaccio» spesso si intende l'ICEHOTEL di Jukkasjärvi, vicino a Kiruna, nella Lapponia svedese. Il suo hotel invernale è aperto da dicembre ad aprile, e l'ICEHOTEL 365 ha camere di ghiaccio e neve tutto l'anno.",
    "Non si trova in Finlandia, quindi non compare nell'elenco qui sopra. Questo sito si occupa della Lapponia finlandese.",
  ],

  nextEyebrow: "Alternative più calde",
  nextH2: "Se basta una notte al freddo",
  next: [
    [
      "Un igloo di vetro è una camera riscaldata con il cielo sopra il letto. Mettiamo a confronto 10 resort nella ",
      { to: '/glass-igloos', label: "pagina sugli igloo di vetro" },
      ".",
    ],
    [
      "Per il resto della settimana, le ",
      { to: '/cabins', label: "pagine sugli chalet" },
      " elencano gli chalet in affitto di ogni zona della Lapponia, con la distanza dal paese più vicino.",
    ],
  ],

  checkedNote:
    "Informazioni verificate sul sito di ciascun posto il 22 ottobre 2026. Gli hotel di neve si ricostruiscono ogni inverno, quindi le date e ciò che comprende una notte possono cambiare. Controlli la pagina della struttura prima di prenotare.",
}

export default it
