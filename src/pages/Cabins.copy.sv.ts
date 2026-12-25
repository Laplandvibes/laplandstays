// Stugsemesterguide (Lomarengas-partnerartikel), svenska.
import type { PageCopy } from './Cabins.copy.types'

const copy: PageCopy = {
  seo: {
    title: 'Stugsemester i Lappland. Levi, Ylläs, Ruka, Saariselkä',
    description: 'Så fungerar en finsk stugsemester. Vad en mökki innehåller, hur Levi, Ylläs, Ruka och Saariselkä skiljer sig åt och hur du bläddrar bland stugor via Lomarengas.',
  },
  ui: {
    adNotice: 'Innehåller reklamlänkar · Lomarengas-samarbete',
    eyebrow: 'Stugsemester',
    h1: 'Stugsemester i Lappland',
    heroAlt: "En timmerstuga i vildmarken i djup snö under blå himmel i Käsivarsi vildmark, finska Lappland",
    lead: 'Egna timmerväggar, egen bastu och ingen ovanför, under eller bakom väggen.',

    whyEyebrow: 'Varför stuga',
    whyH2: 'Det en mökki ger dig som ett hotell inte kan',
    whyLead: 'En mökki är en finsk semesterstuga. Här är fyra skäl att välja en sådan i stället för ett hotellrum för en vecka.',
    whyCards: [
      {
        title: 'Din egen bastu',
        body: 'De flesta hyrstugor har egen bastu, och i de bättre eldas den med ved. Skidåkning, bastu, matlagning och spaning efter norrsken fyller en stugvecka.',
      },
      {
        title: 'Plats för hela gänget',
        body: 'Stugor rymmer allt från två till tolv personer eller fler. Ett kök, en braskamin och en räkning delad mellan vänner slår oftast tre eller fyra hotellrum.',
      },
      {
        title: 'Ditt eget kök',
        body: 'Att äta på restaurang på en skidort blir dyrt på en vecka. Med ett stugkök får du lugna frukostar och matsäck till backen, och du klarar dig med en stor handling i byns mataffär.',
      },
      {
        title: 'Tystnaden',
        body: 'Du kliver från verandan rakt ut i snön, under stjärnorna. En klar natt kan du få se norrsken. Här finns inga korridorer, ingen lobby och inga andra gäster.',
      },
    ],

    partnerEyebrow: 'Där vi letar först',
    partnerH2: 'Sök stuga hos Lomarengas',
    partnerBody: 'Lomarengas är en finsk stugförmedling med stugor i hela landet, från skidstugor vid Levis backar till stugor vid sjöarna längst i norr. Annonserna visar foton, exakt läge och pris vecka för vecka, och för varje stuga står det vad som ingår.',
    partnerNote: 'Länkarna nedan tar dig till lomarengas.fi, där Lomarengas sköter sökning, priser och bokning. Om du bokar via länkarna får LaplandStays en provision, och det kostar dig inget.',
    partnerCta: 'Bläddra bland stugorna',

    areasEyebrow: 'De fyra klassikerna',
    areasH2: 'Levi, Ylläs, Ruka eller Saariselkä?',
    areasLead: 'Alla fyra har backar, längdspår och stugor en kort bilresa från en by. Skillnaden är stämningen och hur mycket byliv du vill ha utanför stugdörren.',
    areas: [
      {
        name: 'Levi',
        tagline: 'All service nära',
        body: 'En av Finlands livligaste skidorter, med världscupslalom varje november och en by där restauranger, skiduthyrning och safariernas upphämtningsplatser ligger på gångavstånd. Det finns stugor runt hela fjället, så du kan välja en nära gondolen, där du åker rakt ut i backen, eller en lugnare några kilometer bort.',
        bullets: [
          'Passar bäst för dig som är här första gången och för gäng som vill ha restauranger och nattliv nära stugan',
          'Byns service på gångavstånd från de närmaste stugområdena',
          'Kittilä flygplats ligger cirka 15 minuter bort, den kortaste transfern av de fyra',
        ],
        note: '',
        cta: 'Levi-stugor · Lomarengas',
      },
      {
        name: 'Ylläs',
        tagline: 'Ett stilla fjäll och två byar',
        body: 'Finlands längsta backar, två lugna byar (Äkäslompolo och Ylläsjärvi) vid fjällets fot och Pallas-Yllästunturi nationalpark precis intill längdspåren. Här ger du dig ut i spåret från stugdörren, och någon större afterski finns inte.',
        bullets: [
          'Passar bäst för längdskidåkare, familjer och alla som undviker trängsel',
          'Två byar med butiker och restauranger, utan skidortens stoj',
          'Samma Kittilä flygplats som Levi, cirka 50 minuters transfer',
        ],
        note: '',
        cta: 'Ylläs-stugor · Lomarengas',
      },
      {
        name: 'Ruka',
        tagline: 'Säsongen börjar i oktober',
        body: 'Ruka öppnar i oktober och håller öppet in i maj. Det är en av Finlands längsta säsonger, och i den kompakta skidbyn ligger allt nära. Nedanför fjället är Kuusamos sjölandskap en traditionell stugtrakt, och Oulanka nationalpark och vandringsleden Karhunkierros ligger nära för dagarna utan skidor.',
        bullets: [
          'Passar bäst för skidåkning tidigt och sent på säsongen, höstvandringar och fiske',
          'Kuusamo flygplats ligger cirka 30 minuter från backarna',
          'Gott om stugor vid sjöarna på landsbygden runt Kuusamo',
        ],
        note: 'Strängt taget ligger Ruka i Kuusamo, strax söder om Lapplands administrativa gräns. Snö finns det ändå lika mycket av.',
        cta: 'Ruka-stugor · Lomarengas',
      },
      {
        name: 'Saariselkä',
        tagline: 'Den nordligaste av de fyra',
        body: 'Den nordligaste av de fyra, på ungefär 68° N. Norrskenet syns ungefär varannan klar natt, lika ofta som i Levi och Ylläs och omkring dubbelt så ofta som i Kuusamo. Byn är kompakt, och alldeles bakom den börjar Urho Kekkonens nationalpark. Österut fortsätter fjällen i flera mil utan en enda väg.',
        bullets: [
          'Passar bäst för norrsken, snöskovandring och dig som har varit i Lappland förut',
          'Ivalo flygplats ligger 25 km bort, ungefär 25 minuter',
          'Kaunispääs topp och en lång pulkabacke ligger precis ovanför byn',
        ],
        note: '',
        cta: 'Saariselkä-stugor · Lomarengas',
      },
    ],

    practicalEyebrow: 'Innan du bokar',
    practicalH2: 'Så läser du en stugannons',
    practicalLead: 'Finska stugannonser är ofta korta. Kolla de här sakerna innan du bokar en vecka.',
    checkTitle: 'Kolla i annonsen',
    checkList: [
      'Typen av bastu. En vedeldad ger mjukare ånga, en elektrisk är enklare',
      'Sänglinne och slutstädning. De betalas ofta separat, så räkna med dem när du jämför priser',
      'Avståndet i kilometer till backarna, längdspåren och närmaste mataffär',
      'Öppen spis och ved. De ingår oftast, men kolla innan du bokar',
      'Snöröjning av vägen och parkering, särskilt för stugor utanför byarna',
    ],
    knowTitle: 'Bra att veta',
    knowList: [
      'Bil lönar sig för stugor utanför gångavstånd från en by, se vår transportguide',
      'Stugveckor löper oftast från lördag till lördag under högsäsong',
      'December till mars är högsäsong. Boka populära veckor många månader i förväg',
      'September med höstfärgerna (ruska) och juni med midnattssolen är bra tider om du vill slippa trängsel',
      'Ta med tofflor. I finska stugor tar man av sig skorna inomhus.',
    ],

    seasonEyebrow: 'Tajming',
    seasonH2: 'När du ska ta din stugvecka',
    seasonLead: 'Alla årstider passar för en stugsemester, men semestern blir olika varje gång.',
    seasons: [
      { period: 'December till mars', body: 'Full vinter. I december öppnas backar och spår fortfarande efter hand, beroende på snöläget, och nätterna är mörka nog för norrsken. Efterfrågan på stugor är stor, så boka tidigt om du vill kunna välja.' },
      { period: 'April', body: 'Vårskidåkning, långa dagar, fast snö och solglasögon på terrassen. Många tycker att det är skidårets bästa tid.' },
      { period: 'Juni till augusti', body: 'Under den ljusa sommaren kan du vandra, fiska och bada från stugans brygga. Midnattssolen varar till mitten av juli, och kvällarna är ljusa långt in i augusti. Då är stugorna vid sjön som bäst.' },
      { period: 'September till oktober', body: 'På hösten blir fjällen röda och guldgula, det som finnarna kallar ruska. Luften är frisk, och det första norrskenet kommer tillbaka när nätterna blir mörkare.' },
    ],

    ctaH2: 'Välj fjäll först, sedan stuga',
    ctaLead: 'Börja med regionen som passar ditt sällskap och jämför sedan stugorna på Lomarengas sidor. Bokningen sker på lomarengas.fi.',
    ctaPrimary: 'Alla stugor på Lomarengas',
    ctaSecondary: 'När du ska åka',

    showcase: {
      eyebrow: 'Lediga stugor vid skidorterna',
      h2: 'Egen stuga, egen bastu, hela veckan',
      lead: 'Timmerstugor och lägenheter vid backen med plats för hela sällskapet. Urvalet uppdateras varje dag från Lomarengas utbud. Öppna stugans sida för att se lediga veckor och priset för din vecka.',
      weekFrom: 'vecka från {price} €',
      guestsLabel: 'personer',
      bedroomsLabel: 'sovrum',
      sizeLabel: 'storlek',
      viewCabin: 'Se stugan',
      browseAll: 'Bläddra bland områdets alla {count} stugor',
      dataNote: 'Bilderna kommer från Lomarengas produktdata och uppdateras dagligen.',
    },
  },
}

export default copy
