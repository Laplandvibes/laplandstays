// Copy for the PriceGuide home-page section (lang: ja).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'ラップランドの宿の価格帯',
  heading: '高い順に',
  lead: 'ガラス天井を流れるオーロラ、温まったサウナ、朝食時に窓の外に広がる雪の森。ラップランドの夜は五つのタイプに分かれます。一生に一度のものから日常的なものまで順に並べ、それぞれの代表的な宿を添えました。一泊の料金は季節と週によって動くため、ご希望の日程の料金は予約ページからご確認いただけます。',
  scale: { low: '手ごろ', high: '高め' },
  tiers: [
    {
      name: 'ガラスイグルー',
      examples: ['Kakslauttanen Arctic Resort', 'Levin Iglut', 'Star Arctic Hotel', 'Aurora Village Ivalo', 'Santa’s Igloos Arctic Circle'],
      ctaLabel: 'ガラスイグルーを探す',
    },
    {
      name: 'オーロラキャビン',
      examples: ['Apukka Resort', 'Arctic TreeHouse Hotel', 'Arctic SnowHotel & Glass Igloos'],
      ctaLabel: 'オーロラキャビンを探す',
    },
    {
      name: 'スノーホテル・アイスホテル',
      examples: ['Arctic SnowHotel (Rovaniemi)', 'Lapland Hotels SnowVillage (Kittilä)', 'Lucky Ranch (Pyhä)'],
      ctaLabel: 'スノーホテルを探す',
    },
    {
      name: 'ウィルダネスロッジ',
      examples: ['Wilderness Hotel Muotka (Saariselkä)', 'Wilderness Hotel Nellim', 'Wilderness Hotel Inari'],
      ctaLabel: 'ウィルダネスロッジを探す',
    },
    {
      name: 'ラップランドのホテル・キャビンチェーン',
      examples: ['Lapland Hotels （複数リゾート）', 'Harriniva (Muonio)'],
      ctaLabel: 'ホテル・キャビンを探す',
    },
  ],
  tip: {
    label: '予約のヒント:',
    pre: 'KakslauttanenとLevin Iglutでは、人気の週から',
    strong: '先に埋まります',
    post: '。冬にイグルーに泊まりたいなら、ほかの旅程より先に予約しましょう。',
  },
}

export default copy
