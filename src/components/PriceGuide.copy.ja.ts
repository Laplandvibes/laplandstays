// Copy for the PriceGuide home-page section (lang: ja).
import type { PriceGuideCopy } from './PriceGuide.copy.en'

const copy: PriceGuideCopy = {
  eyebrow: 'ラップランドの宿の価格帯',
  heading: '高い順に',
  lead: 'ラップランドの夜を五つのタイプに分け、いちばん高いものからいちばん手ごろなものまで例とともに並べました。料金は季節と週によって変わるので、ご希望の日程の料金は予約サービスで確認できます。',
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
