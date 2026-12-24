// Copy for the PriceGuide home-page section (lang: zh-CN).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: '拉普蘭住宿價位',
  heading: '從最頂級到最平價',
  lead: '極光從玻璃屋頂流過，桑拿已經燒熱，早餐時窗外是一片靜默的雪林。拉普蘭的夜晚分成五種，從一生一次到日常，依序排列，並附上各自的代表住宿。一晚要多少錢會隨季節與週次變動，因此房價請在預訂頁面查看您所選的日期。',
  scale: { low: '較平價', high: '較高價' },
  tiers: [
    {
      name: '玻璃屋',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: '查詢玻璃屋',
    },
    {
      name: '極光小木屋',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: '查詢極光木屋',
    },
    {
      name: '冰雪飯店',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: '查詢冰雪飯店',
    },
    {
      name: '荒野度假屋',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: '查詢荒野度假屋',
    },
    {
      name: '拉普蘭連鎖飯店與木屋',
      examples: ['Lapland Hotels （多家度假村）', 'Harriniva (Muonio)'],
      ctaLabel: '查詢飯店與木屋',
    },
  ],
  tip: {
    label: '預訂提示：',
    pre: 'Kakslauttanen和Levin Iglut最熱門的週次',
    strong: '會最先客滿',
    post: '。如果冬天想住玻璃屋，請先訂好，再安排其餘行程。',
  },
}

export default copy
