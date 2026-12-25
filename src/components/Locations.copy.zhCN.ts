import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: '拉普蘭住宿地點',
    h2: '4個目的地、4種不同旅程',
    lead: '從萊維開始最容易，因為去哪裡都走路就到。於拉斯比較安靜。在薩利色爾卡可以睡在玻璃屋頂下，伊納里則遠離人煙。',
    checkAvailability: '檢視空房',
    guideTo: (name: string) => `${name}指南`,
    locations: [
      { name: '萊維', tagline: '走路就能到', description: '芬蘭數一數二的滑雪度假區，村莊就在雪道下方。您可以選村中心的飯店或公寓、雪道旁的住處，或是山上Levin Iglut的玻璃屋。餐廳走路就到，開一小段車就能到黑暗的地方看極光。', highlights: ['雪道旁的公寓', '餐廳與夜生活', '從村裡出發的極地活動'] },
      { name: '於拉斯', tagline: '安靜，雪道又長', description: '兩座小村莊、芬蘭最長的雪道，沒有共同的中心。小屋位於帕拉斯-於拉斯通圖里國家公園邊緣的森林裡。如果您更看重越野雪道和安靜，而不是夜生活，於拉斯就很適合。', highlights: ['330公里越野滑雪道', '看得見山景的小屋', '無人潮'] },
      { name: '薩利色爾卡', tagline: '緊鄰國家公園的玻璃屋', description: '緊鄰烏爾霍·凱科寧國家公園，位於北極圈以北200多公里。Kakslauttanen、Star Arctic和Muotka都在這裡，想在玻璃屋頂下過夜的話，薩利色爾卡是很自然的選擇。', highlights: ['玻璃屋和玻璃屋頂', '國家公園就在旁邊', '極光頻繁地帶'] },
      { name: '伊納里', tagline: '大湖畔的薩米文化', description: '四個目的地中最遠離塵囂的一個。伊納里村有薩米博物館Siida，小屋座落在伊納里湖畔。Nellim和伊瓦洛有飯店讓您躺在床上就能看到天空。', highlights: ['伊納里湖', '薩米文化', '遠離人煙'] },
    ],
  }

export default copy