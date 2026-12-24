import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: '拉普蘭住宿地點',
    h2: '4個目的地、4種不同旅程',
    lead: '萊維：便捷抵達與村莊生活。於拉斯：靜謐。薩利色爾卡：極光下的玻璃屋。伊納里：大多數旅行者無緣的極北寧靜。',
    checkAvailability: '檢視空房',
    guideTo: (name: string) => `${name}指南`,
    locations: [
      { name: '萊維', tagline: '拉普蘭奢華住宿的核心', description: '芬蘭數一數二的滑雪勝地，山腳下的村莊步行就能逛遍。萊維的住宿從中心的Lapland Hotels公寓，到滑入式木屋和Levin Iglut的玻璃小屋都有。離村子近，方便去吃晚餐，又遠離光害，適合觀賞極光。', highlights: ['雪道旁木屋', '餐廳與夜生活', '豐富的極地活動'] },
      { name: '於拉斯', tagline: '純淨的北歐荒野', description: '兩座小村莊、芬蘭最長的雪道，沒有共同的中心。小屋位於帕拉斯-於拉斯通圖里國家公園邊緣的森林裡。如果您更看重越野雪道和安靜，而不是夜生活，於拉斯就很適合。', highlights: ['越野滑雪王國', '遠眺雪山的木屋', '無人潮'] },
      { name: '薩利色爾卡', tagline: '通往北極的門戶', description: '緊鄰烏爾霍·凱科寧國家公園，位於北極圈以北200多公里。Kakslauttanen、Star Arctic和Muotka都在這裡，想在玻璃屋頂下過夜的話，薩利色爾卡是很自然的選擇。', highlights: ['玻璃屋之地', '國家公園入口', '極光頻繁地帶'] },
      { name: '伊納里', tagline: '薩米文化與北極湖泊', description: '四個目的地中最遠離塵囂的一個。伊納里村有薩米博物館Siida，小屋座落在伊納里湖畔。Nellim和伊瓦洛有飯店讓您躺在床上就能看到天空。', highlights: ['伊納里湖', '薩米文化', '遠在極北的僻靜'] },
    ],
  }

export default copy