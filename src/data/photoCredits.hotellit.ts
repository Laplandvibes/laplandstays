import type { PhotoEntry } from './photoCredits'

/** Etusivun hotellikorttien kuvat: hotellien omat kuvat Sembon kuvapalvelusta, katsottu yksitellen 2.1.2027. Ei rajausta tiedostossa. */
const hotelli = (nimi: string, koodi: string, kuva: string): PhotoEntry => ({
  partnerCredit: 'Sembo',
  place: { latin: nimi },
  receipt: {
    source: 'Sembo', id: `i.travelapi.com/lodging/${kuva}`, url: `https://www.sembo.fi/travel/plan/hotel-selection/h0/hotel-details/${koodi}`,
    license: 'Kohteen oma kuva Sembon hotellisivulla (affiliate-kumppani); jos Sembo tai Adtraction kieltää, kuva pois', author: `${nimi} / Sembo`, date: 'ei tiedossa', retrieved: '2027-01-02', priceEur: 0,
  },
})

export const HOTELLIKUVAT: Record<string, PhotoEntry> = {
  'hotelli-arcticTreeHouse': hotelli("Arctic TreeHouse Hotel", '922953', '30000000/29970000/29968600/29968502/d0e31fd7.jpg'),
  'hotelli-laplandHotelsSaaga': hotelli("Lapland Hotels Saaga", '1741117', '8000000/7770000/7760900/7760823/02099752.jpg'),
  'hotelli-kakslauttanen': hotelli("Kakslauttanen Arctic Resort", '1679682', '13000000/12320000/12318200/12318138/edac6273.jpg'),
  'hotelli-hotelLeviPanorama': hotelli("Hotel Levi Panorama", '18138', '4000000/3310000/3300400/3300308/8d958d2f.jpg'),
  'hotelli-apukka': hotelli("Apukka Resort", '656849', '21000000/20060000/20059200/20059117/6d3f9877.jpg'),
  'hotelli-starArctic': hotelli("Star Arctic Hotel", '1595634', '20000000/19370000/19362400/19362341/4bce6f28.jpg'),
  'hotelli-santasIgloosArcticCircle': hotelli("Santa's Igloos Arctic Circle", 'FI-H233226', '28000000/27090000/27086700/27086620/363d5fa7.jpg'),
  'hotelli-novaSkyland': hotelli("Nova Skyland Hotel", '905083', '22000000/21040000/21030200/21030116/2bb1b7c4.jpg'),
  'hotelli-arcticLight': hotelli("Arctic Light Hotel", '102498', '10000000/9360000/9359900/9359896/be518d2f.jpg'),
  'hotelli-santaClausHolidayVillage': hotelli("Santa Claus Holiday Village", '1659057', '5000000/4400000/4399800/4399778/4d0eda62.jpg'),
  'hotelli-leviSpirit': hotelli("Levi Spirit", '504783', '9000000/8180000/8170300/8170262/13133bf6.jpg'),
  'hotelli-laplandHotelsSirkantahti': hotelli("Lapland Hotels Sirkantähti", '1726789', '2000000/1640000/1636400/1636387/a9b1aab7.jpg'),
  'hotelli-laplandHotelsYllaskaltio': hotelli("Lapland Hotels Ylläskaltio", '34815', '2000000/1640000/1636500/1636414/c566c789.jpg'),
  'hotelli-muotka': hotelli("Wilderness Hotel Muotka", '766605', '25000000/24050000/24043800/24043751/99ce48b5.jpg'),
  'hotelli-scandicRukahovi': hotelli("Scandic Rukahovi", '3195914', '1000000/190000/182600/182562/7c8649c9.jpg'),
  'hotelli-skiInnRukaVillage': hotelli("Ski-Inn RukaVillage", '1955345', '54000000/53420000/53416600/53416555/890286aa.jpg'),
  'hotelli-royalRuka': hotelli("Hotel Royal Ruka", '271270', '13000000/12090000/12083500/12083494/49e921c1.jpg'),
  'hotelli-skiInnRukaValley': hotelli("Ski-Inn RukaValley", '1782098', '43000000/42700000/42692200/42692152/07126741.jpg'),
  'hotelli-northernSenses': hotelli("House of Northern Senses", '3321846', '84000000/83190000/83180100/83180004/be55fb23.jpg'),
  'hotelli-kuusamonTropiikki': hotelli("Holiday Club Kuusamon Tropiikki", 'FI-H70651', '1000000/70000/63600/63511/8003fadc.jpg'),
  'hotelli-nellim': hotelli("Wilderness Hotel Nellim", '754136', '25000000/24050000/24043900/24043818/abca8560.jpg'),
  'hotelli-auroraVillage': hotelli("Aurora Village Ivalo", '422560', '18000000/17460000/17452700/17452695/7e1b5587.jpg'),
  'hotelli-wildernessInari': hotelli("Wilderness Hotel Inari", '766602', '25000000/24050000/24043700/24043653/29f6910f.jpg'),
  'hotelli-pyhaIgloos': hotelli("Pyhä Igloos", '901011', '29000000/28930000/28927700/28927628/f58a6515.jpg'),
  'hotelli-northernLightsVillagePyha': hotelli("Northern Lights Village Pyhä", '24807846', '97000000/96360000/96358600/96358592/729770f5.jpg'),
  'hotelli-santasHotelAurora': hotelli("Santa's Hotel Aurora & Igloos", '282349', '13000000/12890000/12885800/12885749/f0f27c7f.jpg'),
  'hotelli-hotelPyhatunturi': hotelli("Hotel Pyhätunturi", '480856', '3000000/2470000/2469100/2469006/10cbeae3.jpg'),
  'hotelli-luostotunturi': hotelli("Lapland Hotels Luostotunturi", '1727124', '3000000/2400000/2398400/2398365/730a3b59.jpg'),
  'hotelli-sundayMorning': hotelli("Sunday Morning Resort", '24893950', '124000000/123380000/123374000/123373980/dc7e2796.jpg'),
  'jako-milloin': hotelli('Wilderness Hotel Muotka', '766605', '25000000/24050000/24043800/24043751/e60668fc.jpg'),
}
