import type { IceHotelsCopy } from './IceHotels.copy.types'

/**
 * Chinese ice- and snow-hotel page, /cn/ice-hotels: Taiwan Traditional (zh-Hant), the site's /cn/ line
 * since 18.9.2026 (scripts/zh-hant.mjs). Translated from IceHotels.copy.en.ts on 22.10.2026.
 *
 * Terms measured with OpenSEO, Taiwan 2158 / zh-TW, 22.10.2026: 冰屋 1 300/month and 雪屋 880 (generic
 * words), 雪村 170, 冰旅館 50, 瑞典冰旅館 50, 芬蘭冰屋 50, 凱米冰雪城堡 30, 冰屋飯店 20. 冰旅館 alone is the
 * ICEHOTEL in Sweden, so the title leads with 芬蘭冰旅館. The page's own word for snow hotel is 冰雪飯店 and for
 * a snow room 雪屋, as on the glass-igloo page. SnowCastle of Kemi gets 凱米冰雪城堡 in brackets once (measured).
 *
 * Address form: 您, as in this site's zh copy. Same facts as EN, no number EN does not have. The booking
 * partner named in `arctic.ctaNote` is Trip.com, because zh buttons open Trip.com. Property and brand
 * names stay in Latin script; Lainio, Pyhäjärvi and Jukkasjärvi stay Latin as elsewhere in the network.
 */
const zhCN: IceHotelsCopy = {
  seo: {
    title: '芬蘭冰旅館，拉普蘭哪裡能在雪屋過夜',
    description:
      '芬蘭拉普蘭的冰雪飯店，例如於拉斯附近的SnowVillage和皮哈附近的雪屋，說明一晚包含哪些內容，另附白天就能參觀的地方。',
  },
  breadcrumbHome: '首頁',
  breadcrumbPage: '芬蘭拉普蘭冰雪飯店',
  keywords: ['芬蘭冰旅館', '冰雪飯店', '冰屋飯店', '芬蘭冰屋', '雪屋', '雪村'],
  adBadge: '包含聯盟連結',
  h1: '芬蘭冰旅館',
  lead:
    '2026–27年冬季，您可以在芬蘭拉普蘭睡在用雪砌成的房間裡，例如於拉斯附近的SnowVillage，以及皮哈附近Lucky Ranch的雪屋。名氣最大的冰旅館ICEHOTEL在瑞典。本頁說明每個地方的住宿包含哪些內容，以及不過夜也能參觀的地點。',
  heroAlt: "於拉斯附近Lainio的SnowVillage，有拱形入口的雪造建築與藍天",

  staysEyebrow: '拉普蘭雪飯店',
  staysH2: '可以在雪屋過夜的地方',
  staysIntro:
    '這裡介紹芬蘭拉普蘭的兩個地方。這兩處每年冬天都會重建，所以房間、主題和日期年年不同。以下是各家官網針對即將到來的這一季所做的說明。',
  snowVillage: {
    name: 'Lapland Hotels SnowVillage',
    place: '基蒂萊的Lainio，於拉斯附近',
    facts: [
      '開放期間為2026年12月25日至2027年4月4日，每天10:00–22:00。',
      '自2001年起，每年都用雪和天然冰從頭打造。2026–27年冬季以電影系列《冰原歷險記》（Ice Age）為主題。',
      '能過夜的只有一間雙人雪屋套房，以套裝行程販售，內容包括導覽、在冰餐廳享用晚餐、一間附桑拿與熱水浴缸的拉普蘭傳統小屋（kota），以及在溫暖的餐廳吃早餐。這間套房需以電子郵件向SnowVillage預訂，而且套房頁面上寫的仍是2025–26年冬季的內容。',
      '開放時間內，每天都有巴士從萊維和於拉斯開往這裡。',
    ],
  },
  luckyRanch: {
    name: 'Lucky Ranch雪屋',
    place: '佩爾科森涅米的Pyhäjärvi村，距皮哈約10公里',
    facts: [
      '雪屋每年12月重建，屋內溫度始終低於0°C。',
      '您睡在一般的床上，配有保暖睡袋和熱水袋，並附簡單的早餐。',
      '雪屋旁有一間溫暖的休息小屋，牧場酒館裡的廁所和淋浴間整夜開放給雪屋住客使用。',
      '牧場推薦身體健康的大人和小孩入住雪屋，並在自家網站上販售住宿。',
    ],
  },

  nearby: { title: "附近有暖氣的住宿", yllas: "於拉斯全部住宿", pyha: "皮哈全部住宿", yllasGuide: "於拉斯指南", pyhaGuide: "皮哈與盧奧斯托指南" },

  nightEyebrow: '訂房之前',
  nightH2: '在雪屋過夜是什麼感覺',
  night: [
    { title: '整夜都在零度以下', body: "Lucky Ranch的雪屋內始終低於0°C。寒冷也是這一晚的一部分。想要有暖氣的房間，請選玻璃屋。" },
    { title: '保暖靠睡袋', body: "Lucky Ranch提供保暖睡袋和熱水袋。您不必自備。" },
    { title: '溫暖的地方就在隔壁', body: "Lucky Ranch的雪屋旁有溫暖的休息小屋。夜裡如果太冷，隨時有地方可去。" },
    { title: '兒童', body: "Lucky Ranch推薦身體健康的大人和小孩入住雪屋。SnowVillage沒有說明年齡規定，請在訂房前先詢問。" },
  ],

  visitsEyebrow: '不過夜也能去',
  visitsH2: '白天就能參觀的冰雪景點',
  visitsIntro:
    '不過夜也能走進冰雪打造的空間參觀。SnowVillage有販售日間門票。Snowman World和凱米的冰雪城堡只供參觀，不能過夜。',
  visitHeaders: { name: '地點', place: '位置', season: '開放期間', what: '參觀內容' },
  visits: [
    {
      name: 'Lapland Hotels SnowVillage',
      place: '基蒂萊的Lainio',
      season: '2026年12月25日–2027年4月4日，每天10:00–22:00',
      what: '冰雪藝術、冰吧、婚禮場地、雪屋套房、電影院和冰滑梯。門票只在櫃檯販售，導覽必須事先預約。',
    },
    {
      name: 'Snowman World',
      place: '聖誕老人村，距羅瓦涅米市中心8公里',
      season: '2026年12月6日–2027年3月17日',
      what: '有各種活動和餐飲的冰雪樂園。這裡不提供過夜住宿。',
    },
    {
      name: 'SnowCastle of Kemi',
      place: '凱米，距凱米-托爾尼奧機場8公里',
      season: '冬季樂園1月至4月初開放（2027年的日期尚未公布），SnowExperience全年開放',
      what: '雪堡本身已經多年沒有再建造，目前也沒有冰雪飯店。室內的SnowExperience全年維持在−5°C。',
    },
  ],

  swedenEyebrow: '小提醒',
  swedenH2: 'ICEHOTEL冰旅館在瑞典',
  swedenBody: [
    '大家說到「冰旅館」，指的往往是瑞典拉普蘭基律納附近、位於Jukkasjärvi的ICEHOTEL。它的冬季飯店從12月開放到4月，ICEHOTEL 365則全年都有冰雪打造的房間。',
    '它不在芬蘭，所以沒有列在上面的清單中。本站介紹的是芬蘭拉普蘭。',
  ],

  nextEyebrow: '溫暖一點的選擇',
  nextH2: '如果冷一晚就夠了',
  next: [
    [
      '玻璃屋是有暖氣的房間，躺在床上就能看到天空。我們在',
      { to: '/glass-igloos', label: '玻璃屋頁面' },
      '比較了10間玻璃屋度假村。',
    ],
    [
      '這一週其餘的日子，可以參考',
      { to: '/cabins', label: '木屋頁面' },
      '：依地區列出拉普蘭各地的出租木屋，並標明到最近村莊的距離。',
    ],
  ],

  checkedNote:
    '各地點資訊已於2026年10月22日在各家官網查核。冰雪飯店每年冬天重建，日期和一晚包含的內容都可能變動。訂房前請查看該住宿自己的頁面。',
}

export default zhCN
