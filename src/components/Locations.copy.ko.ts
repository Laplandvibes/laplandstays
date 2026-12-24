import type { Copy } from './Locations.copy.types'

const copy: Copy = {
    eyebrow: '라플란드 어디에 머무를까',
    h2: '네 곳의 목적지, 네 가지 다른 여행',
    lead: '쉬운 접근과 마을 생활은 레비, 고요함은 윌래스, 오로라 아래 글래스 이글루는 사리셀카, 대부분의 여행자가 닿지 못하는 극북의 정적은 이나리.',
    checkAvailability: '객실 확인',
    guideTo: (name: string) => `${name} 가이드`,
    locations: [
      { name: '레비', tagline: '라플란드 럭셔리의 중심', description: '핀란드에서 손꼽히는 스키 리조트로, 산자락에 걸어서 다닐 수 있는 마을이 있습니다. 레비의 숙소는 중심부의 Lapland Hotels 아파트부터 Levin Iglut의 스키인 샬레와 글래스 캐빈까지 다양합니다. 마을에서 저녁을 먹을 만큼 가깝고, 어두운 하늘에서 오로라를 볼 만큼 떨어져 있습니다.', highlights: ['스키 인 샬레', '레스토랑과 나이트라이프', '풀 사파리 프로그램'] },
      { name: '윌래스', tagline: '때묻지 않은 노르딕 야생', description: '작은 마을 두 곳과 핀란드에서 가장 긴 슬로프가 있고, 두 마을이 함께 쓰는 중심가는 없습니다. 캐빈은 Pallas-Yllästunturi 국립공원 가장자리의 숲속에 있습니다. 밤 문화보다 스키 코스와 고요함이 더 중요하다면 윌래스가 어울립니다.', highlights: ['크로스컨트리 왕국', '봉우리 뷰 샬레', '인파 없음'] },
      { name: '사리셀카', tagline: '북극으로 가는 관문', description: 'Urho Kekkonen 국립공원 바로 옆, 북극권에서 북쪽으로 200km 넘게 떨어진 곳입니다. Kakslauttanen, Star Arctic, Muotka가 이곳에 있어, 유리 지붕 아래에서 자고 싶다면 사리셀카가 자연스러운 선택입니다.', highlights: ['글래스 이글루 영토', '국립공원 접근성', '오로라 핵심 지대'] },
      { name: '이나리', tagline: '사미 문화와 북극의 호수', description: '네 곳 가운데 모든 것에서 가장 멀리 떨어진 곳입니다. 이나리 마을에는 사미 박물관 Siida가 있고, 캐빈은 이나리 호숫가에 있습니다. Nellim과 이발로에는 침대에서 하늘이 보이는 호텔이 있습니다.', highlights: ['이나리 호수', '사미 문화', '극북의 외딴 풍경'] },
    ],
  }

export default copy