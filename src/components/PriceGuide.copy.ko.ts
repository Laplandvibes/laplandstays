// Copy for the PriceGuide home-page section (lang: ko).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: '라플란드 숙소 가격대',
  heading: '비싼 순서대로',
  lead: '라플란드의 밤 다섯 가지를 가장 비싼 것부터 가장 저렴한 것까지, 예시 숙소와 함께 소개합니다. 요금은 계절과 주에 따라 달라지므로, 원하시는 날짜의 요금은 예약 서비스에서 확인하실 수 있습니다.',
  scale: { low: '저렴한 편', high: '비싼 편' },
  tiers: [
    {
      name: '글래스 이글루',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: '글래스 이글루 찾기',
    },
    {
      name: '오로라 캐빈',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: '오로라 캐빈 찾기',
    },
    {
      name: '스노호텔 & 아이스 호텔',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: '스노호텔 찾기',
    },
    {
      name: '윌더니스 로지',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: '윌더니스 로지 찾기',
    },
    {
      name: '라플란드 호텔 & 캐빈 체인',
      examples: ['Lapland Hotels (여러 리조트)', 'Harriniva (Muonio)'],
      ctaLabel: '호텔 & 캐빈 찾기',
    },
  ],
  tip: {
    label: '예약 팁.',
    pre: 'Kakslauttanen과 Levin Iglut은 인기 있는 주간부터 ',
    strong: '먼저 찹니다',
    post: '. 겨울에 이글루에 묵고 싶다면 나머지 일정보다 먼저 예약하세요.',
  },
}

export default copy
