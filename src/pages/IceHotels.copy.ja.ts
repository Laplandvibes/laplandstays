import type { IceHotelsCopy } from './IceHotels.copy.types'

/**
 * アイスホテル・雪のホテル /ja/ice-hotels: translated from the English source on 22.10.2026, です・ます.
 * Measured terms (OpenSEO 22.10.2026, Japan): 氷のホテル 1 000/month, アイスホテル 1 000 (SERP: the Swedish
 * ICEHOTEL and Hokkaido), スノービレッジ 210, スノーホテル 50. The title (28 chars:
 * Japanese titles are cut at about 30) leads with アイスホテル・氷のホテル and names フィンランド, because アイスホテル
 * alone means Sweden; フィンランド・ラップランド is in the h1, the description and the breadcrumb.
 * Prose uses the glass-igloo page's words: 雪のホテル, ガラスイグルー, 送迎, サンタクロース村. Property and brand
 * names stay in Latin script; their katakana search forms appear only in `keywords`.
 * Number gate: EN number words are kanji where idiomatic (三か所, 二人用, 一室); months are written as N月 (locale
 * date format), every other digit is the EN source's. Partner in arctic.ctaNote: Trip.com.
 */
const ja: IceHotelsCopy = {
  seo: {
    title: 'アイスホテル・氷のホテル｜フィンランドで雪の部屋に泊まる',
    description:
      'フィンランド・ラップランドで泊まれるアイスホテルと雪のホテル。ユッラス近くのSnowVillageやピュハ近くの雪のイグルーなどの例と、宿泊に含まれる内容、日中の見学先を紹介します。',
  },
  breadcrumbHome: 'ホーム',
  breadcrumbPage: 'フィンランド・ラップランドのアイスホテル',
  keywords: ['アイスホテル フィンランド', 'アイスホテル ラップランド', '氷のホテル', 'スノービレッジ', 'アイスホテル ロヴァニエミ', 'スノーホテル'],
  adBadge: '広告リンクを含みます',
  h1: 'アイスホテル・氷のホテル',
  lead:
    '2026〜27年の冬、フィンランド・ラップランドでは雪で造られた部屋に泊まれます。たとえば、ユッラス近くのSnowVillageや、ピュハ近くにあるLucky Ranchの雪のイグルーです。最もよく知られたアイスホテルのICEHOTELは、スウェーデンにあります。このページでは、それぞれの宿泊に何が含まれるかと、泊まらずに見学できる場所を紹介します。',
  heroAlt: "ユッラス近く、ライニオのSnowVillage。アーチ形の入り口がある雪の建物と青空",

  staysEyebrow: 'ラップランドのスノーホテル',
  staysH2: '雪の中で眠れる場所',
  staysIntro:
    'ここでは、フィンランド・ラップランドの施設を二つ紹介します。どちらも毎冬造り直されるため、客室もテーマも営業期間も年ごとに変わります。以下は、この冬のシーズンについて各施設が公式サイトで案内している内容です。',
  snowVillage: {
    name: 'Lapland Hotels SnowVillage',
    place: 'キッティラのライニオ（ユッラス近く）',
    facts: [
      '営業期間は2026年12月25日から2027年4月4日まで、毎日10:00〜22:00です。',
      '2001年から毎年、雪と天然氷で一から造られています。2026〜27年の冬のテーマは、映画シリーズにちなんだ「アイス・エイジ」です。',
      '宿泊できるのは二人用のスノースイート一室だけで、ガイドツアー、アイスレストランでの夕食、サウナとホットタブ付きのコタ（小屋）、暖かいレストランでの朝食がセットになったパッケージとして販売されています。予約はSnowVillageへのメールで受け付けていますが、スイートの案内ページはまだ2025〜26年の冬の内容のままです。',
      '営業時間中は、レヴィとユッラスから毎日バスが運行しています。',
    ],
  },
  luckyRanch: {
    name: 'Lucky Ranchの雪のイグルー',
    place: 'ペルコセンニエミのピュハヤルヴィ村、ピュハから約10 km',
    facts: [
      '雪のイグルーは毎年12月に造り直され、室内は常に0 °Cを下回ります。',
      '眠るのは通常のベッドで、暖かい寝袋と湯たんぽが用意されます。軽い朝食付きです。',
      'イグルーの隣には暖かいベースキャンプがあり、敷地内のサルーンにあるトイレとシャワーは、イグルーの宿泊客なら一晩中使えます。',
      'Lucky Ranchはこのイグルーを健康な大人と子どもに勧めており、宿泊は自社サイトで販売しています。',
    ],
  },

  nearby: { title: "近くの暖かい宿", yllas: "ユッラスのすべての宿泊施設", pyha: "ピュハのすべての宿泊施設", yllasGuide: "ユッラスのガイド", pyhaGuide: "ピュハ・ルオストのガイド" },

  nightEyebrow: '予約の前に',
  nightH2: '雪の中で過ごす一夜とは',
  night: [
    { title: '室温は氷点下のまま', body: "Lucky Ranchの雪のイグルーは、室内が常に0 °Cを下回ります。寒さも、雪の中で過ごす夜の一部です。暖房のある部屋がよければ、ガラスイグルーを選んでください。" },
    { title: '暖かさは寝袋が頼り', body: "Lucky Ranchでは暖かい寝袋と湯たんぽが用意されています。自分で持っていく必要はありません。" },
    { title: 'すぐ隣に暖かい部屋がある', body: "Lucky Ranchにはイグルーの隣に暖かいベースキャンプがあります。夜中に寒さがつらくなっても、移れる場所があります。" },
    { title: '子ども連れの場合', body: "Lucky Ranchは、健康な大人と子どもにイグルーを勧めています。SnowVillageは年齢に関する規定を案内していないので、予約の前に問い合わせてください。" },
  ],

  visitsEyebrow: '宿泊しなくても',
  visitsH2: '日中に見学できる雪と氷の施設',
  visitsIntro:
    '泊まらなくても、雪と氷でできた部屋を歩いて見て回れます。SnowVillageは日中の入場券を販売しています。Snowman Worldとケミの雪の城は見学のみで、宿泊はできません。',
  visitHeaders: { name: '施設', place: '場所', season: '営業期間', what: '見られるもの' },
  visits: [
    {
      name: 'Lapland Hotels SnowVillage',
      place: 'キッティラのライニオ',
      season: '2026年12月25日〜2027年4月4日、毎日10:00〜22:00',
      what: '雪と氷のアート、アイスバー、結婚式用のスペース、スノースイート、映画館、氷の滑り台があります。入場券は受付だけで販売していて、ガイドツアーは事前の予約が必要です。',
    },
    {
      name: 'Snowman World',
      place: 'サンタクロース村（ロヴァニエミ中心部から8 km）',
      season: '2026年12月6日〜2027年3月17日',
      what: 'アクティビティや飲食も楽しめる雪と氷のパークです。宿泊の取り扱いはありません。',
    },
    {
      name: 'SnowCastle of Kemi',
      place: 'ケミ（ケミ・トルニオ空港から8 km）',
      season: 'ウィンターパークは1月〜4月上旬（2027年の日程は未発表）、SnowExperienceは通年',
      what: '雪の城そのものは何年も建てられておらず、現在は雪のホテルもありません。屋内のSnowExperienceは、一年中−5 °Cに保たれています。',
    },
  ],

  swedenEyebrow: '知っておきたいこと',
  swedenH2: 'ICEHOTELはスウェーデンにあります',
  swedenBody: [
    '「アイスホテル」という言葉は、多くの場合、スウェーデン・ラップランドのキルナ近郊、ユッカスヤルヴィにあるICEHOTELを指します。冬のホテルは12月から4月まで営業し、ICEHOTEL 365には一年中泊まれる氷と雪の客室があります。',
    'フィンランドにはないため、上の一覧には入れていません。当サイトが扱うのはフィンランド・ラップランドです。',
  ],

  nextEyebrow: 'もっと暖かい選択肢',
  nextH2: '寒い夜は一晩で十分という方へ',
  next: [
    [
      'ガラスイグルーは、ベッドの上に空が広がる暖房付きの客室です。当サイトの',
      { to: '/glass-igloos', label: 'ガラスイグルー比較ページ' },
      'では、ガラスイグルーの10施設を比べています。',
    ],
    [
      '残りの日程の宿は、',
      { to: '/cabins', label: 'コテージのページ' },
      'で探せます。ラップランドの各エリアの貸コテージを、最寄りの村までの距離とともに掲載しています。',
    ],
  ],

  checkedNote:
    '情報は2026年10月22日に各施設の公式サイトで確認しました。雪のホテルは毎冬造り直されるため、営業期間や宿泊に含まれる内容は変わることがあります。予約の前に、施設のページを確認してください。',
}

export default ja
