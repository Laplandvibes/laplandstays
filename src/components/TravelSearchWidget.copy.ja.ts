import type { Copy } from './TravelSearchWidget.copy.types'

const copy: Copy = {
    destination: '目的地',
    guests: 'ゲスト',
    checkIn: 'チェックイン',
    checkOut: 'チェックアウト',
    helsinkiTo: 'ヘルシンキ発',
    depart: '出発',
    return: '復路',
    pickUpLocation: '受取場所',
    carsDatesNote: '検索はDiscoverCarsで、選んだ場所に最も近い空港から始まります。日程はそちらで選んでください。',
    tabs: { hotels: 'ホテルとコテージ', flights: '航空券', cars: 'レンタカー' },
    searchHotels: 'ホテルとコテージを検索',
    searchFlights: '航空券を検索',
    compareCars: 'レンタカーを比較',
    poweredBy: (provider: string) => `${provider}より提供。同社のプラットフォームから安全にご予約いただけます`,
    guestSingular: '名',
    guestPlural: '名',
    destOptions: {
      all: 'フィンランド・ラップランド全域（ロヴァニエミ）',
    },
    groups: {
      resorts: 'スキーリゾートと村',
      municipalities: '市町村',
      airports: '空港',
      towns: '市街地と駅',
    },
  }

export default copy