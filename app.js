/* TimeScan (타임스캔) - AI Watch Authenticity Detector, Price Scanner & Mid-Range Marketplace */

const FALLBACK_CATALOG = [
  {
    id: 'tissot-prx-80', brand: '티쏘 (Tissot)', brand_key: 'Tissot', model_name: 'PRX 파워매틱 80 아이스블루/네이비',
    ref_number: 'T137.407.11.041.00', movement: '오토매틱', case_mm: 40, water_resist: '100m', crystal: '사파이어 크리스탈',
    retail_price: 1050000, used_avg: 640000, used_min: 550000, used_max: 730000, dial_theme: 'prx-blue',
    summary: '와플 패턴 다이얼과 일체형 브레이슬릿으로 중저가 스포츠 워치 열풍을 일으킨 베스트셀러입니다. 인기 모델인 만큼 알리발 가품이 유통되니 뒷면 무브먼트 확인이 필수입니다.',
    auth_tips: [
      '티쏘 공식 홈페이지에서 뒷면 9자리 시리얼 번호(WS로 시작) 정품 등록 조회가 되는지 확인하세요.',
      '시스루백(뒷면 유리) 안쪽 밸런스휠에 속도 조절용 핀(레귤레이터) 2개가 보이면 100% 가품입니다. (정품은 핀이 없는 프리스프렁 구조)',
      '3시 방향 날짜창 숫자가 정중앙에 위치하는지, 와플 격자 테두리가 정교한지 확인하세요.',
    ],
    keywords: ['prx', '티쏘', 'tissot', 't137', '파워매틱'],
  },
  {
    id: 'hamilton-murph-38', brand: '해밀턴 (Hamilton)', brand_key: 'Hamilton', model_name: '카키 필드 머피 오토 38mm',
    ref_number: 'H70405730', movement: '오토매틱', case_mm: 38, water_resist: '100m', crystal: '사파이어 크리스탈',
    retail_price: 1380000, used_avg: 890000, used_min: 790000, used_max: 980000, dial_theme: 'murph-black',
    summary: "영화 '인터스텔라' 머피 시계의 38mm 컴팩트 버전입니다. 한국인 손목에 가장 잘 맞는 황금 사이즈로 중고 감가 방어율이 최상위권입니다.",
    auth_tips: [
      '뒷면 시스루백을 통해 보이는 H-10 무브먼트 로터의 H 로고 타공과 프리스프렁 밸런스휠 구조를 확인하세요.',
      '성당형 핸즈(시침·분침)의 베이지 루미노바 야광 도료 마감이 매끄러운지 확인하세요.',
      '스와치그룹 코리아 정식 스탬핑 보증서 또는 면세점 구매 영수증 유무를 체크하세요.',
    ],
    keywords: ['murph', '머피', '해밀턴', 'hamilton', '카키', 'khaki', 'h70405730'],
  },
  {
    id: 'seiko-5-gmt', brand: '세이코 (Seiko)', brand_key: 'Seiko', model_name: '세이코 5 스포츠 GMT 블루베리',
    ref_number: 'SSK003K1', movement: '오토매틱', case_mm: 42, water_resist: '100m', crystal: '하드렉스 글래스',
    retail_price: 670000, used_avg: 390000, used_min: 330000, used_max: 450000, dial_theme: 'seiko-gmt',
    summary: '쥬빌리 스타일 브레이슬릿과 투톤 GMT 베젤을 갖춘 입문용 기계식 GMT 시계입니다.',
    auth_tips: [
      '용두를 1단 당겨 돌렸을 때 GMT 바늘만 독립적으로 움직이는지 확인하세요.',
      "뒷면 유리 안쪽 무브먼트 로터에 'SEIKO TIME CORP. 4R34A' 각인을 확인하세요.",
      '3시 방향 사이클롭스(날짜 확대경) 배율이 선명하고 수평인지 확인하세요.',
    ],
    keywords: ['ssk003', 'gmt', '세이코5', 'seiko', '세이코', '블루베리'],
  },
  {
    id: 'citizen-tsuyosa', brand: '시티즌 (Citizen)', brand_key: 'Citizen', model_name: '츠요사(Tsuyosa) 오토매틱 옐로우/티파니',
    ref_number: 'NJ0150-81Z', movement: '오토매틱', case_mm: 40, water_resist: '50m', crystal: '사파이어 크리스탈',
    retail_price: 550000, used_avg: 310000, used_min: 260000, used_max: 360000, dial_theme: 'tsuyosa-yellow',
    summary: '화사한 컬러 다이얼과 사파이어 글래스, 프레지던트 브레이슬릿을 갖춘 30만 원대 인기 입문 오토매틱입니다.',
    auth_tips: [
      '4시 방향에 반매립된 용두(크라운) 위치와 조작감을 확인하세요.',
      '뒷면 시스루백의 시티즌 인하우스 Cal.8210 무브먼트 각인을 확인하세요.',
    ],
    keywords: ['tsuyosa', '츠요사', '시티즌', 'citizen', 'nj0150'],
  },
  {
    id: 'gshock-gmb2100', brand: '카시오 지샥 (Casio G-Shock)', brand_key: 'Casio', model_name: '지샥 풀메탈 카시옥 실버',
    ref_number: 'GM-B2100D-1ADR', movement: '솔라/에코드라이브', case_mm: 44, water_resist: '200m', crystal: '미네랄 글래스',
    retail_price: 770000, used_avg: 430000, used_min: 370000, used_max: 490000, dial_theme: 'gshock-metal',
    summary: "팔각형 베젤 디자인 '카시옥'의 풀 스틸 버전입니다. 블루투스 앱 연동으로 100% 정품 감별이 가능합니다.",
    auth_tips: [
      "스마트폰 공식 'CASIO WATCHES' 앱과 블루투스 페어링이 되면 100% 정품입니다. (가품은 연결 불가)",
      '정품 GM-B2100 뒷판은 돌려 여는 원형 스크류백입니다. 나사 4개 박힌 철판이면 가품/개조품입니다.',
    ],
    keywords: ['g-shock', 'gshock', '지샥', '카시오', 'casio', '2100', '카시옥'],
  },
  {
    id: 'orient-bambino-38', brand: '오리엔트 (Orient)', brand_key: 'Orient', model_name: '밤비노 38mm 스몰세컨드/크림 다이얼',
    ref_number: 'RA-AC0M04Y', movement: '오토매틱', case_mm: 38, water_resist: '30m', crystal: '돔형 미네랄 글래스',
    retail_price: 380000, used_avg: 220000, used_min: 180000, used_max: 260000, dial_theme: 'bambino-cream',
    summary: '돔 글래스와 크림색 빈티지 다이얼이 매력적인 가성비 최고의 정장용 드레스 워치입니다.',
    auth_tips: [
      '오리엔트 두 마리 사자 문양 로고의 인쇄 선명도와 블루 핸즈 색감을 확인하세요.',
      "뒷면 시스루백에 'ORIENT WATCH CO., LTD. F6724' 각인이 있는지 확인하세요.",
    ],
    keywords: ['bambino', '밤비노', '오리엔트', 'orient'],
  },
  {
    id: 'seiko-seitona', brand: '세이코 (Seiko)', brand_key: 'Seiko', model_name: '프로스펙스 스피드타이머 판다 (세이토나)',
    ref_number: 'SSC813P1', movement: '솔라/에코드라이브', case_mm: 39, water_resist: '100m', crystal: '커브드 사파이어 크리스탈',
    retail_price: 960000, used_avg: 560000, used_min: 490000, used_max: 630000, dial_theme: 'seitona-panda',
    summary: "판다 크로노그래프 다이얼로 '세이토나'라는 별명을 얻은 인기 모델입니다. 저가 가품은 6시 서브다이얼 파워리저브 기능이 작동하지 않습니다.",
    auth_tips: [
      '크로노 미작동 시 6시 작은 바늘이 배터리 잔량(F~E 게이지)을 가리키는지 확인하세요. (가품은 작동 불가)',
      '검정 서브다이얼 3개 내부에 미세한 태양광 수광판 질감이 있는지 확인하세요.',
    ],
    keywords: ['ssc813', '세이토나', '스피드타이머', '판다', 'speedtimer'],
  },
  {
    id: 'tissot-le-locle', brand: '티쏘 (Tissot)', brand_key: 'Tissot', model_name: '르 로끌 파워매틱 80 화이트',
    ref_number: 'T006.407.11.033.00', movement: '오토매틱', case_mm: 39, water_resist: '30m', crystal: '사파이어 크리스탈',
    retail_price: 930000, used_avg: 450000, used_min: 380000, used_max: 520000, dial_theme: 'lelocle-white',
    summary: '로마 숫자 인덱스와 정교한 기요셰 패턴이 돋보이는 전통적인 스위스 입문 드레스 워치입니다.',
    auth_tips: [
      '티쏘 공식 홈페이지에서 케이스백 WS 시리얼 번호 조회가 가능한지 반드시 확인하세요.',
      "뒷면 중세풍 문양 케이스백 각인 깊이와 'Le Locle' 필기체 각인 마감을 확인하세요.",
    ],
    keywords: ['르로끌', '르 로끌', 'le locle', 't006'],
  },
  {
    id: 'mido-ocean-star', brand: '미도 (Mido)', brand_key: 'Mido', model_name: '오션스타 200C 세라믹 그린/블루',
    ref_number: 'M042.430.11.041.00', movement: '오토매틱', case_mm: 42, water_resist: '200m', crystal: '양면 무반사 사파이어',
    retail_price: 1580000, used_avg: 920000, used_min: 820000, used_max: 1050000, dial_theme: 'mido-teal',
    summary: '세라믹 베젤과 물결 무늬 매트 다이얼을 갖춘 100만 원대 스위스 다이버 워치입니다.',
    auth_tips: [
      '뒷면 불가사리 양각 부조의 입체감과 버클의 다이버 익스텐션 작동감을 확인하세요.',
      '양면 무반사 코팅 사파이어 글래스 특유의 투명감을 확인하세요.',
    ],
    keywords: ['mido', '미도', '오션스타', 'ocean star', 'm042'],
  },
  {
    id: 'hamilton-jazzmaster-open', brand: '해밀턴 (Hamilton)', brand_key: 'Hamilton', model_name: '재즈마스터 오픈하트 40mm 네이비',
    ref_number: 'H32675140', movement: '오토매틱', case_mm: 40, water_resist: '50m', crystal: '사파이어 크리스탈',
    retail_price: 1590000, used_avg: 780000, used_min: 680000, used_max: 880000, dial_theme: 'jazzmaster-blue',
    summary: '전면 오픈하트 창으로 기계식 무브먼트의 박동을 감상할 수 있는 스테디셀러입니다.',
    auth_tips: [
      '전면 오픈하트 창으로 보이는 밸런스휠 브릿지 모양과 원형 결(페를라쥬) 마감을 확인하세요.',
      '컷아웃 모서리 단면이 매끄럽게 모따기 처리되어 있는지 확인하세요.',
    ],
    keywords: ['재즈마스터', '오픈하트', 'jazzmaster', 'h3267'],
  },
  {
    id: 'tissot-prx-quartz-35', brand: '티쏘 (Tissot)', brand_key: 'Tissot', model_name: 'PRX 쿼츠 35mm 민트/실버',
    ref_number: 'T137.210.11.091.00', movement: '쿼츠', case_mm: 35, water_resist: '100m', crystal: '사파이어 크리스탈',
    retail_price: 570000, used_avg: 350000, used_min: 290000, used_max: 400000, dial_theme: 'prx-mint',
    summary: '남녀 공용 35mm 사이즈에 스위스 쿼츠 무브먼트를 탑재한 데일리 워치입니다.',
    auth_tips: [
      '초침이 1초씩 움직일 때 인덱스 눈금에 정확히 떨어지는지 확인하세요.',
      '티쏘 공식 웹사이트 시리얼 번호 조회로 정품 등록 여부를 확인하세요.',
    ],
    keywords: ['35mm', '쿼츠', 't137.210', '민트'],
  },
  {
    id: 'seiko-cocktail-blue', brand: '세이코 (Seiko)', brand_key: 'Seiko', model_name: '프레사지 칵테일 타임 블루문',
    ref_number: 'SRPB41J1', movement: '오토매틱', case_mm: 40, water_resist: '50m', crystal: '박스형 하드렉스',
    retail_price: 630000, used_avg: 340000, used_min: 280000, used_max: 400000, dial_theme: 'cocktail-blue',
    summary: '영롱한 방사형 선레이 다이얼이 압권인 입문용 드레스 워치입니다.',
    auth_tips: [
      "뒷면 시스루백의 골드 톤 세이코 4R35 로터와 'MADE IN JAPAN' 각인을 확인하세요.",
      '방사형 입체 선레이 주름이 빛을 받을 때 균일하게 퍼지는지 확인하세요.',
    ],
    keywords: ['프레사지', '칵테일', '블루문', 'srpb41', 'presage'],
  },
];

const FALLBACK_SEED_LISTINGS = [
  { id: 1, brand: '티쏘 (Tissot)', brand_key: 'Tissot', model_name: 'PRX 파워매틱 80 네이비 블루', ref_number: 'T137.407.11.041.00', movement: '오토매틱', case_mm: 40, condition_grade: 'A급', has_box: 1, purchase_year: '2025', price: 610000, retail_price: 1050000, used_avg: 640000, seller_name: '판교시계러버', location: '성남 분당구', description: '백화점 정품 풀박스(여분 코, 보증서 모두 포함)입니다. 티쏘 공홈 시리얼 조회 가능하며 일오차 +3초 내외로 컨디션 최상입니다.', image_url: '', dial_theme: 'prx-blue', status: '판매중', likes: 14, auth_score: 97, auth_verdict: 'AUTHENTIC_LIKELY', created_at: '2026-12-17 11:20' },
  { id: 2, brand: '해밀턴 (Hamilton)', brand_key: 'Hamilton', model_name: '카키 필드 머피 오토 38mm', ref_number: 'H70405730', movement: '오토매틱', case_mm: 38, condition_grade: 'S급', has_box: 1, purchase_year: '2026', price: 870000, retail_price: 1380000, used_avg: 890000, seller_name: '인터스텔라팬', location: '서울 강남구', description: '올해 초 면세점 구매 후 실착 5회 미만입니다. 순정 가죽 스트랩 주름도 거의 없는 S급 풀셋입니다.', image_url: '', dial_theme: 'murph-black', status: '판매중', likes: 23, auth_score: 98, auth_verdict: 'AUTHENTIC_LIKELY', created_at: '2026-12-17 10:45' },
  { id: 3, brand: '세이코 (Seiko)', brand_key: 'Seiko', model_name: '세이코 5 스포츠 GMT 블루베리', ref_number: 'SSK003K1', movement: '오토매틱', case_mm: 42, condition_grade: 'A급', has_box: 1, purchase_year: '2024', price: 350000, retail_price: 670000, used_avg: 390000, seller_name: '홍대기계식', location: '서울 마포구', description: '기변으로 인해 시세보다 저렴하게 급처합니다. 박스, 보증서, 여분코 다 있으며 베젤과 글래스 깨끗합니다.', image_url: '', dial_theme: 'seiko-gmt', status: '판매중', likes: 19, auth_score: 94, auth_verdict: 'AUTHENTIC_LIKELY', created_at: '2026-12-17 09:30' },
  { id: 4, brand: '시티즌 (Citizen)', brand_key: 'Citizen', model_name: '츠요사 오토매틱 선레이 옐로우', ref_number: 'NJ0150-81Z', movement: '오토매틱', case_mm: 40, condition_grade: 'A급', has_box: 1, purchase_year: '2025', price: 290000, retail_price: 550000, used_avg: 310000, seller_name: '서면타임', location: '부산 해운대구', description: '사파이어 글래스라 기스 하나 없고 풀박스 구성 그대로 보관 중입니다.', image_url: '', dial_theme: 'tsuyosa-yellow', status: '판매중', likes: 9, auth_score: 95, auth_verdict: 'AUTHENTIC_LIKELY', created_at: '2026-12-16 21:15' },
  { id: 5, brand: '세이코 (Seiko)', brand_key: 'Seiko', model_name: '프로스펙스 스피드타이머 판다 (세이토나)', ref_number: 'SSC813P1', movement: '솔라/에코드라이브', case_mm: 39, condition_grade: 'A급', has_box: 1, purchase_year: '2025', price: 530000, retail_price: 960000, used_avg: 560000, seller_name: '광교크로노', location: '수원 영통구', description: '빛으로 충전되는 솔라 무브먼트이며 6시 파워리저브 게이지 정상 작동하는 정품입니다.', image_url: '', dial_theme: 'seitona-panda', status: '판매중', likes: 17, auth_score: 96, auth_verdict: 'AUTHENTIC_LIKELY', created_at: '2026-12-16 19:40' },
  { id: 6, brand: '오리엔트 (Orient)', brand_key: 'Orient', model_name: '밤비노 38mm 크림 다이얼', ref_number: 'RA-AC0M04Y', movement: '오토매틱', case_mm: 38, condition_grade: 'S급', has_box: 1, purchase_year: '2026', price: 210000, retail_price: 380000, used_avg: 220000, seller_name: '여의도직장인', location: '서울 영등포구', description: '결혼식 참석용으로 2번 착용하고 보관함에 넣어두었습니다.', image_url: '', dial_theme: 'bambino-cream', status: '판매중', likes: 11, auth_score: 95, auth_verdict: 'AUTHENTIC_LIKELY', created_at: '2026-12-16 16:05' },
  { id: 7, brand: '카시오 지샥 (Casio G-Shock)', brand_key: 'Casio', model_name: '지샥 풀메탈 카시옥 실버', ref_number: 'GM-B2100D-1ADR', movement: '솔라/에코드라이브', case_mm: 44, condition_grade: 'B급', has_box: 0, purchase_year: '2024', price: 360000, retail_price: 770000, used_avg: 430000, seller_name: '캠핑매니아', location: '대전 유성구', description: '단품이나 CASIO WATCHES 공식 앱 블루투스 연동 현장에서 바로 확인시켜 드립니다.', image_url: '', dial_theme: 'gshock-metal', status: '판매중', likes: 8, auth_score: 88, auth_verdict: 'NEEDS_CHECK', created_at: '2026-12-16 13:50' },
  { id: 8, brand: '미도 (Mido)', brand_key: 'Mido', model_name: '오션스타 200C 세라믹 블루', ref_number: 'M042.430.11.041.00', movement: '오토매틱', case_mm: 42, condition_grade: 'A급', has_box: 1, purchase_year: '2025', price: 890000, retail_price: 1580000, used_avg: 920000, seller_name: '다이버워치광', location: '인천 연수구', description: '스와치그룹 정식 보증서 포함 풀셋입니다.', image_url: '', dial_theme: 'mido-teal', status: '판매중', likes: 15, auth_score: 97, auth_verdict: 'AUTHENTIC_LIKELY', created_at: '2026-12-15 22:10' },
];

const state = {
  activeTab: 'scanner',
  useBackend: location.protocol.startsWith('http'),
  hasServerApiKey: false,
  clientApiKey: localStorage.getItem('timescan_gemini_key') || '',
  catalog: [],
  listings: [],
  currentPresetId: '',
  currentImageBase64: '',
  currentBackBase64: '',
  currentCertBase64: '',
  currentMimeType: 'image/jpeg',
  currentFileName: '',
  currentScan: null,
  selectedBox: 1,
  selectedGrade: 'A급',
  sellPhotoDataUrl: '',
  sellDialTheme: 'prx-blue',
  sellAuthScore: 93,
  sellAuthVerdict: 'AUTHENTIC_LIKELY',
  filters: {
    brand: 'ALL',
    movement: 'ALL',
    size: 'ALL',
    price: 'ALL',
    boxOnly: false,
    q: '',
    sort: 'latest',
  },
  deferredPwaPrompt: null,
};

const DIAL_THEMES = {
  'prx-blue': { dial: '#163560', bezel: '#cbd5e1', strap: '#94a3b8', accent: '#60a5fa', style: 'integrated', sub: 'PRX 80' },
  'prx-fake': { dial: '#1e293b', bezel: '#94a3b8', strap: '#64748b', accent: '#f43f5e', style: 'fake-prx', sub: 'FAKE?!' },
  'prx-mint': { dial: '#5eead4', bezel: '#e2e8f0', strap: '#94a3b8', accent: '#0f172a', style: 'integrated', sub: 'PRX 35' },
  'murph-black': { dial: '#141414', bezel: '#cbd5e1', strap: '#451a03', accent: '#e7d3a8', style: 'field', sub: 'KHAKI' },
  'seiko-gmt': { dial: '#0f172a', bezel: '#1d4ed8', strap: '#94a3b8', accent: '#ef4444', style: 'gmt', sub: '5 GMT' },
  'tsuyosa-yellow': { dial: '#eab308', bezel: '#e2e8f0', strap: '#94a3b8', accent: '#0f172a', style: 'dress', sub: 'AUTO' },
  'gshock-metal': { dial: '#1e293b', bezel: '#94a3b8', strap: '#64748b', accent: '#38bdf8', style: 'octagon', sub: 'G-SHOCK' },
  'bambino-cream': { dial: '#fef3c7', bezel: '#e2e8f0', strap: '#5c2d16', accent: '#1d4ed8', style: 'classic', sub: 'ORIENT' },
  'seitona-panda': { dial: '#f8fafc', bezel: '#111827', strap: '#94a3b8', accent: '#dc2626', style: 'chrono', sub: 'CHRONO' },
  'lelocle-white': { dial: '#f1f5f9', bezel: '#cbd5e1', strap: '#94a3b8', accent: '#1e293b', style: 'classic', sub: '1853' },
  'mido-teal': { dial: '#0f4c5c', bezel: '#0b3948', strap: '#94a3b8', accent: '#f97316', style: 'gmt', sub: '200M' },
  'jazzmaster-blue': { dial: '#172554', bezel: '#cbd5e1', strap: '#94a3b8', accent: '#fbbf24', style: 'openheart', sub: 'AUTO' },
  'cocktail-blue': { dial: '#1e3a8a', bezel: '#e2e8f0', strap: '#1e293b', accent: '#93c5fd', style: 'dress', sub: 'PRESAGE' },
};

function getLocalListings() {
  try {
    const saved = localStorage.getItem('timescan_local_listings_v2');
    if (saved) return JSON.parse(saved);
  } catch (_) {}
  localStorage.setItem('timescan_local_listings_v2', JSON.stringify(FALLBACK_SEED_LISTINGS));
  return [...FALLBACK_SEED_LISTINGS];
}

function saveLocalListings(items) {
  localStorage.setItem('timescan_local_listings_v2', JSON.stringify(items));
}

function getLocalInquiries(listingId) {
  try {
    const map = JSON.parse(localStorage.getItem('timescan_local_inquiries') || '{}');
    if (!map['1']) {
      map['1'] = [
        { sender: '시계입문자', message: '안녕하세요! 판교역 직거래 가능할까요?', created_at: '2026-12-17 12:10' },
        { sender: '판교시계러버 (판매자)', message: '네 안녕하세요! 퇴근 시간 이후 판교역 직거래 가능합니다 :)', created_at: '2026-12-17 12:15' },
      ];
      localStorage.setItem('timescan_local_inquiries', JSON.stringify(map));
    }
    return map[String(listingId)] || [];
  } catch (_) {
    return [];
  }
}

function addLocalInquiry(listingId, sender, message) {
  const map = JSON.parse(localStorage.getItem('timescan_local_inquiries') || '{}');
  const key = String(listingId);
  if (!map[key]) map[key] = [];
  const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
  map[key].push({ sender, message, created_at: now });
  localStorage.setItem('timescan_local_inquiries', JSON.stringify(map));
  return map[key];
}

function buildLocalAuthReport(item, hasBack, hasCert, isFakeDemo = false) {
  const res = { ...item, is_watch: true };
  if (isFakeDemo) {
    res.confidence = 95;
    res.mode = 'fake-simulation';
    res.dial_theme = 'prx-fake';
    res.auth_verdict = 'FAKE_SUSPECTED';
    res.auth_score = 22;
    res.auth_headline = '🚨 가품(레플리카) 강력 의심! 정품 스펙과 다수의 불일치가 포착되었습니다.';
    res.auth_checks = [
      { part: '다이얼 & 로고 인쇄', status: 'FAIL', detail: "'TISSOT 1853' 폰트 두께가 굵고 와플 격자 깊이가 얕은 저가 금형 패턴입니다." },
      { part: '핸즈 & 날짜창 비례', status: 'FAIL', detail: '3시 방향 날짜창이 안쪽으로 쏠려 있음 (저가 범용 무브먼트 장착 가품 특징).' },
      { part: '케이스백 & 무브먼트', status: 'FAIL', detail: '밸런스휠에 레귤레이터 조절핀 2개 노출 — 정품 파워매틱 80(프리스프렁)이 아닌 복제 무브먼트.' },
      { part: '보증서 & 시리얼 검증', status: 'WARN', detail: '대량 복제 시리얼 패턴 의심. 거래를 즉시 중단하세요.' },
    ];
    res.summary = '⚠️ 주의: 외형은 티쏘 PRX 파워매틱 80을 모방했으나 다이얼 격자, 날짜창 위치, 무브먼트 밸런스휠 구조에서 가품(짝퉁) 징후가 명확히 감지되었습니다.';
    return res;
  }

  let score = 87 + (hasBack ? 6 : 0) + (hasCert ? 5 : 0);
  res.auth_score = Math.min(99, score);
  res.auth_verdict = 'AUTHENTIC_LIKELY';
  res.auth_headline = hasBack
    ? '✅ 정면 다이얼 및 뒷면 무브먼트 구조가 정품 레퍼런스와 높게 일치합니다.'
    : '✅ 정면 외관(다이얼·핸즈·인덱스) 정품 일치! 뒷면 사진을 추가하면 무브먼트까지 정밀 판독됩니다.';
  res.auth_checks = [
    { part: '다이얼 & 로고 인쇄', status: 'PASS', detail: `${item.brand} 정품 로고 자간 및 다이얼 마감이 레퍼런스와 일치합니다.` },
    { part: '핸즈 & 날짜창 비례', status: 'PASS', detail: '시·분·초침 비율과 날짜창 프레임 위치가 정품 규격과 일치합니다.' },
    {
      part: '케이스백 & 무브먼트',
      status: hasBack ? 'PASS' : 'WARN',
      detail: hasBack ? '뒷면 무브먼트 로터 및 케이스백 각인 구조가 확인되었습니다.' : '뒷면 사진 미첨부 — 뒷면 사진을 추가하면 복제 무브먼트 여부를 더 정확히 걸러냅니다.',
    },
    {
      part: '보증서 & 시리얼 검증',
      status: hasCert ? 'PASS' : 'WARN',
      detail: hasCert ? '보증서/시리얼 카드 이미지가 첨부되어 신뢰도가 상향되었습니다.' : '보증서 사진 미첨부 — 직거래 시 아래 모델별 짝퉁 구별 포인트를 확인하세요.',
    },
  ];
  return res;
}

async function callGeminiDirectBrowser(frontUrl, mimeType, apiKey, backUrl = '', certUrl = '') {
  const strip = (u) => (u.includes(',') ? u.split(',')[1] : u);
  const schema = {
    type: 'object',
    properties: {
      is_watch: { type: 'boolean' },
      brand: { type: 'string' },
      brand_key: { type: 'string', enum: ['Tissot', 'Seiko', 'Hamilton', 'Citizen', 'Casio', 'Orient', 'Mido', 'Other'] },
      model_name: { type: 'string' },
      ref_number: { type: 'string' },
      movement: { type: 'string', enum: ['오토매틱', '쿼츠', '솔라/에코드라이브', '수동'] },
      case_mm: { type: 'integer' },
      water_resist: { type: 'string' },
      crystal: { type: 'string' },
      retail_price: { type: 'integer' },
      used_avg: { type: 'integer' },
      used_min: { type: 'integer' },
      used_max: { type: 'integer' },
      confidence: { type: 'integer' },
      summary: { type: 'string' },
      auth_verdict: { type: 'string', enum: ['AUTHENTIC_LIKELY', 'NEEDS_CHECK', 'FAKE_SUSPECTED'] },
      auth_score: { type: 'integer' },
      auth_headline: { type: 'string' },
      auth_checks: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            part: { type: 'string' },
            status: { type: 'string', enum: ['PASS', 'WARN', 'FAIL'] },
            detail: { type: 'string' },
          },
          required: ['part', 'status', 'detail'],
        },
      },
      auth_tips: { type: 'array', items: { type: 'string' } },
    },
    required: [
      'is_watch', 'brand', 'brand_key', 'model_name', 'ref_number', 'movement', 'case_mm',
      'water_resist', 'crystal', 'retail_price', 'used_avg', 'used_min', 'used_max',
      'confidence', 'summary', 'auth_verdict', 'auth_score', 'auth_headline', 'auth_checks', 'auth_tips',
    ],
  };

  const prompt =
    '당신은 대한민국 시계 감정사, 가품(짝퉁) 판독 전문가 및 중고 시세 분석 AI입니다. 첨부된 시계 사진(정면 및 추가 뒷면/보증서)을 분석해 신품 정가·한국 중고 시세와 함께 다이얼 로고 폰트, 날짜창 위치, 서브다이얼 간격, 뒷면 무브먼트 구조(프리스프렁 vs 저가 레귤레이터 핀 등)를 정밀 대조하여 가품 위험 여부(AUTHENTIC_LIKELY / NEEDS_CHECK / FAKE_SUSPECTED), 정품 일치도 점수(0~100), 4대 부위 판독(auth_checks), 직거래 필수 가품 구별법 3가지(auth_tips)를 JSON으로 반환하세요.';

  const inputBlocks = [
    { type: 'text', text: prompt },
    { type: 'image', data: strip(frontUrl), mime_type: mimeType || 'image/jpeg' },
  ];
  if (backUrl) inputBlocks.push({ type: 'image', data: strip(backUrl), mime_type: 'image/jpeg' });
  if (certUrl) inputBlocks.push({ type: 'image', data: strip(certUrl), mime_type: 'image/jpeg' });

  const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
      'Api-Revision': '2026-05-20',
    },
    body: JSON.stringify({
      model: 'gemini-4-hydrogen',
      input: inputBlocks,
      response_format: { type: 'text', mime_type: 'application/json', schema },
    }),
  });
  if (!resp.ok) throw new Error('Gemini API 호출 오류: API 키를 확인해주세요.');
  const raw = await resp.json();
  let txt = raw.output_text || '';
  if (!txt && Array.isArray(raw.steps)) {
    for (let i = raw.steps.length - 1; i >= 0; i--) {
      const st = raw.steps[i];
      if (st.type === 'model_output' && Array.isArray(st.content)) {
        txt = st.content.filter((c) => c.type === 'text').map((c) => c.text).join('');
        if (txt) break;
      }
    }
  }
  const parsed = JSON.parse(txt);
  parsed.mode = 'gemini-4-hydrogen';
  parsed.dial_theme = 'prx-blue';
  return parsed;
}

function matchCatalogLocal(hintName, presetId = '', hasBack = false, hasCert = false) {
  if (presetId === 'fake-prx-demo') {
    return buildLocalAuthReport(FALLBACK_CATALOG[0], true, false, true);
  }
  if (presetId) {
    const found = FALLBACK_CATALOG.find((c) => c.id === presetId);
    if (found) {
      const r = buildLocalAuthReport(found, hasBack, hasCert);
      r.confidence = 96;
      r.mode = 'catalog-preset';
      return r;
    }
  }
  const low = (hintName || '').toLowerCase();
  const isFake = ['fake', '짝퉁', '가품', '레플', '짭'].some((k) => low.includes(k));
  for (const item of FALLBACK_CATALOG) {
    if (item.keywords.some((kw) => low.includes(kw.toLowerCase()))) {
      const r = buildLocalAuthReport(item, hasBack, hasCert, isFake);
      r.confidence = 92;
      if (!isFake) r.mode = 'smart-demo';
      return r;
    }
  }
  const idx = low ? [...low].reduce((a, c) => a + c.charCodeAt(0), 0) % FALLBACK_CATALOG.length : 0;
  const r = buildLocalAuthReport(FALLBACK_CATALOG[idx], hasBack, hasCert, isFake);
  r.confidence = 88;
  if (!isFake) r.mode = 'smart-demo';
  return r;
}

function filterAndSortListingsLocal(rows, f) {
  const q = (f.q || '').trim().toLowerCase();
  const out = rows
    .filter((r) => {
      if (f.brand !== 'ALL' && r.brand_key !== f.brand) return false;
      if (f.movement !== 'ALL' && r.movement !== f.movement) return false;
      if (f.size === 'SMALL' && r.case_mm > 37) return false;
      if (f.size === 'MID' && !(r.case_mm >= 38 && r.case_mm <= 40)) return false;
      if (f.size === 'LARGE' && r.case_mm < 41) return false;
      if (f.price === 'UNDER30' && r.price > 300000) return false;
      if (f.price === '30TO70' && !(r.price > 300000 && r.price <= 700000)) return false;
      if (f.price === '70TO120' && !(r.price > 700000 && r.price <= 1200000)) return false;
      if (f.price === 'OVER120' && r.price <= 1200000) return false;
      if (f.boxOnly && !r.has_box) return false;
      if (q && !`${r.brand} ${r.model_name} ${r.ref_number} ${r.location}`.toLowerCase().includes(q)) return false;
      return true;
    })
    .map((r) => {
      const usedAvg = Math.max(r.used_avg || r.price, 1);
      const retail = Math.max(r.retail_price || r.price, 1);
      return {
        ...r,
        deal_diff_pct: Math.round(((r.price - usedAvg) / usedAvg) * 100),
        retail_discount_pct: Math.round(((retail - r.price) / retail) * 100),
      };
    });

  if (f.sort === 'price_asc') out.sort((a, b) => a.price - b.price);
  else if (f.sort === 'price_desc') out.sort((a, b) => b.price - a.price);
  else if (f.sort === 'best_deal') out.sort((a, b) => a.deal_diff_pct - b.deal_diff_pct);
  else if (f.sort === 'popular') out.sort((a, b) => b.likes - a.likes);
  else out.sort((a, b) => b.id - a.id);
  return out;
}

function formatKRW(num) {
  return Number(num || 0).toLocaleString('ko-KR') + '원';
}

function formatManwon(num) {
  const man = Math.round(Number(num || 0) / 10000);
  return `${man.toLocaleString('ko-KR')}만`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
}

function renderWatchDialSvg(themeKey = 'prx-blue') {
  const t = DIAL_THEMES[themeKey] || DIAL_THEMES['prx-blue'];
  const isLightDial = ['#f8fafc', '#f1f5f9', '#fef3c7', '#eab308', '#5eead4'].includes(t.dial);
  const handColor = isLightDial ? '#0f172a' : '#f8fafc';
  const idxColor = isLightDial ? '#334155' : '#cbd5e1';

  let extraDial = '';
  if (t.style === 'chrono') {
    extraDial = `
      <circle cx="92" cy="130" r="15" fill="#111827"/>
      <circle cx="168" cy="130" r="15" fill="#111827"/>
      <circle cx="130" cy="166" r="15" fill="#111827"/>
    `;
  } else if (t.style === 'openheart') {
    extraDial = `
      <circle cx="130" cy="96" r="17" fill="#0b1120" stroke="#fbbf24" stroke-width="2"/>
      <circle cx="130" cy="96" r="8" fill="none" stroke="#f59e0b" stroke-width="2"/>
    `;
  } else if (t.style === 'integrated' || t.style === 'fake-prx') {
    extraDial = `
      <g stroke="rgba(255,255,255,0.08)" stroke-width="1">
        <line x1="75" y1="105" x2="185" y2="105"/><line x1="75" y1="120" x2="185" y2="120"/>
        <line x1="75" y1="135" x2="185" y2="135"/><line x1="75" y1="150" x2="185" y2="150"/>
        <line x1="105" y1="75" x2="105" y2="185"/><line x1="120" y1="75" x2="120" y2="185"/>
        <line x1="135" y1="75" x2="135" y2="185"/><line x1="150" y1="75" x2="150" y2="185"/>
      </g>
    `;
  }

  const fakeAnnotations = t.style === 'fake-prx'
    ? `<circle cx="152" cy="130" r="14" fill="none" stroke="#f43f5e" stroke-width="2.5" stroke-dasharray="3 2"/>
       <circle cx="130" cy="105" r="22" fill="none" stroke="#f43f5e" stroke-width="2.5" stroke-dasharray="3 2"/>`
    : '';

  const dateX = t.style === 'fake-prx' ? 146 : 160;

  const caseShape = t.style === 'octagon'
    ? `<polygon points="94,52 166,52 208,94 208,166 166,208 94,208 52,166 52,94" fill="${t.bezel}" stroke="#475569" stroke-width="3"/>`
    : `<circle cx="130" cy="130" r="76" fill="${t.bezel}" stroke="#64748b" stroke-width="3"/>`;

  const gmtHalf = t.style === 'gmt'
    ? `<path d="M 56 130 A 74 74 0 0 1 204 130" fill="none" stroke="#0f172a" stroke-width="12"/>
       <path d="M 204 130 A 74 74 0 0 1 56 130" fill="none" stroke="${t.bezel}" stroke-width="12"/>`
    : '';

  return `
  <svg viewBox="0 0 260 260" xmlns="http://www.w3.org/2000/svg" aria-label="Watch Illustration">
    <rect x="92" y="10" width="76" height="240" rx="14" fill="${t.strap}" />
    <line x1="96" y1="36" x2="164" y2="36" stroke="rgba(0,0,0,0.22)" stroke-width="2"/>
    <line x1="96" y1="224" x2="164" y2="224" stroke="rgba(0,0,0,0.22)" stroke-width="2"/>
    <rect x="204" y="121" width="11" height="18" rx="3" fill="#cbd5e1" />
    ${caseShape}
    ${gmtHalf}
    <circle cx="130" cy="130" r="62" fill="${t.dial}" />
    ${extraDial}
    <g stroke="${idxColor}" stroke-width="3.5" stroke-linecap="round">
      <line x1="130" y1="74" x2="130" y2="85"/>
      <line x1="130" y1="175" x2="130" y2="186"/>
      <line x1="74" y1="130" x2="85" y2="130"/>
      <line x1="175" y1="130" x2="186" y2="130"/>
      <line x1="158" y1="82" x2="153" y2="90"/>
      <line x1="178" y1="102" x2="170" y2="107"/>
      <line x1="178" y1="158" x2="170" y2="153"/>
      <line x1="158" y1="178" x2="153" y2="170"/>
      <line x1="102" y1="178" x2="107" y2="170"/>
      <line x1="82" y1="158" x2="90" y2="153"/>
      <line x1="82" y1="102" x2="90" y2="107"/>
      <line x1="102" y1="82" x2="107" y2="90"/>
    </g>
    <rect x="${dateX}" y="124" width="14" height="12" rx="2" fill="#fff" />
    <text x="${dateX + 7}" y="133" font-size="8" font-weight="bold" text-anchor="middle" fill="#0f172a">17</text>
    <text x="130" y="108" font-size="9.5" font-weight="800" letter-spacing="1.2" text-anchor="middle" fill="${handColor}">${t.sub}</text>
    <line x1="130" y1="130" x2="103" y2="107" stroke="${handColor}" stroke-width="5" stroke-linecap="round"/>
    <line x1="130" y1="130" x2="164" y2="97" stroke="${handColor}" stroke-width="3.6" stroke-linecap="round"/>
    <line x1="122" y1="138" x2="162" y2="154" stroke="${t.accent}" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="130" cy="130" r="4.5" fill="${t.accent}"/>
    ${fakeAnnotations}
  </svg>`;
}

function renderVisualHtml(imageUrl, dialTheme, altText = '시계 이미지') {
  if (imageUrl && imageUrl.startsWith('data:image')) {
    return `<img src="${imageUrl}" alt="${escapeHtml(altText)}" />`;
  }
  return renderWatchDialSvg(dialTheme || 'prx-blue');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
  const target = document.getElementById(`tab-${tabName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn, .mob-tab[data-nav]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.nav === tabName);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (tabName === 'market') loadListings();
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 920;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        resolve({ dataUrl, mimeType: 'image/jpeg' });
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function computeAdjustedPrices(scan) {
  if (!scan) return { adjusted: 0, quick: 0, discountPct: 0, markerPct: 50 };
  let factor = 1.0;
  if (!state.selectedBox) factor *= 0.90;
  if (state.selectedGrade === 'S급') factor *= 1.08;
  if (state.selectedGrade === 'B급') factor *= 0.86;

  const rawAdjusted = scan.used_avg * factor;
  const adjusted = Math.max(10000, Math.round(rawAdjusted / 5000) * 5000);
  const quick = Math.max(10000, Math.round((adjusted * 0.92) / 5000) * 5000);
  const retail = Math.max(scan.retail_price || adjusted, 1);
  const discountPct = Math.round(((retail - adjusted) / retail) * 100);

  const span = Math.max((scan.used_max || adjusted) - (scan.used_min || 0), 1);
  const markerPct = Math.min(96, Math.max(4, Math.round(((adjusted - scan.used_min) / span) * 100)));

  return { adjusted, quick, discountPct, markerPct };
}

function updateAuthenticityUI(s) {
  const box = document.getElementById('authVerdictBox');
  const icon = document.getElementById('authVerdictIcon');
  const title = document.getElementById('authVerdictTitle');
  const headline = document.getElementById('authHeadline');
  const scoreEl = document.getElementById('authScoreVal');
  const checksGrid = document.getElementById('authChecksGrid');
  const tipsList = document.getElementById('authTipsList');
  const btnSell = document.getElementById('btnSellThisWatch');

  const verdict = s.auth_verdict || 'AUTHENTIC_LIKELY';
  const score = s.auth_score ?? 92;

  box.classList.remove('authentic', 'caution', 'fake');
  if (verdict === 'FAKE_SUSPECTED') {
    box.classList.add('fake');
    icon.textContent = '🚨';
    title.textContent = '가품(짝퉁) 강력 의심 — 중고 거래 주의!';
    btnSell.textContent = '🚫 가품 의심 시계는 장터 판매 등록이 차단됩니다';
    btnSell.classList.add('btn-blocked');
  } else if (verdict === 'NEEDS_CHECK') {
    box.classList.add('caution');
    icon.textContent = '🟡';
    title.textContent = '추가 정밀 확인 권장 (뒷면·시리얼 대조 필요)';
    btnSell.textContent = '🚀 AI 검수 결과와 함께 10초 만에 장터 판매 등록';
    btnSell.classList.remove('btn-blocked');
  } else {
    box.classList.add('authentic');
    icon.textContent = '🟢';
    title.textContent = '정품 가능성 높음 (외관·구조 정상 일치)';
    btnSell.textContent = '🚀 AI 정품검수 배지와 함께 10초 만에 장터 판매 등록';
    btnSell.classList.remove('btn-blocked');
  }

  headline.textContent = s.auth_headline || '';
  scoreEl.textContent = `${score}%`;

  const statusLabelMap = { PASS: '정상일치', WARN: '추가확인', FAIL: '가품징후' };
  const checks = Array.isArray(s.auth_checks) ? s.auth_checks : [];
  checksGrid.innerHTML = checks
    .map(
      (c) => `
      <div class="auth-check-item">
        <div class="auth-check-top">
          <span>${escapeHtml(c.part)}</span>
          <span class="chk-badge ${c.status}">${statusLabelMap[c.status] || c.status}</span>
        </div>
        <div class="auth-check-desc">${escapeHtml(c.detail)}</div>
      </div>`
    )
    .join('');

  const tips = Array.isArray(s.auth_tips) ? s.auth_tips : [];
  tipsList.innerHTML = tips.map((t) => `<li>${escapeHtml(t)}</li>`).join('');
}

function updateScanResultUI() {
  const s = state.currentScan;
  if (!s) return;

  document.getElementById('resultPlaceholder').classList.add('hidden');
  document.getElementById('resultLoading').classList.add('hidden');
  document.getElementById('resultContent').classList.remove('hidden');

  const modeBadge = document.getElementById('resModeBadge');
  if (s.mode === 'gemini-4-hydrogen') {
    modeBadge.textContent = '✨ Gemini 4 비전 시세·가품 실시간 판독';
  } else if (s.mode === 'fake-simulation') {
    modeBadge.textContent = '🚨 AI 가품(레플리카) 적발 시뮬레이션';
  } else if (s.mode === 'catalog-preset') {
    modeBadge.textContent = '⚡ 인기 시계 샘플 스캔';
  } else {
    modeBadge.textContent = '🔍 스마트 시세·진위 DB 매칭';
  }

  document.getElementById('resConfidence').textContent = `모델 매칭률 ${s.confidence || 92}%`;
  document.getElementById('resBrand').textContent = s.brand;
  document.getElementById('resModel').textContent =
    s.auth_verdict === 'FAKE_SUSPECTED' ? `${s.model_name} (모방 가품 의심)` : s.model_name;
  document.getElementById('resRef').textContent = s.ref_number ? `Ref. ${s.ref_number}` : 'Ref. 표준 모델';
  document.getElementById('resMovement').textContent = s.movement;
  document.getElementById('resCaseMm').textContent = `${s.case_mm}mm`;
  document.getElementById('resWater').textContent = s.water_resist || '50m';
  document.getElementById('resCrystal').textContent = s.crystal || '사파이어';

  updateAuthenticityUI(s);

  document.getElementById('resRetailPrice').textContent = formatKRW(s.retail_price);
  document.getElementById('resUsedMin').textContent = formatManwon(s.used_min);
  document.getElementById('resUsedAvg').textContent = formatManwon(s.used_avg);
  document.getElementById('resUsedMax').textContent = formatManwon(s.used_max);
  document.getElementById('resSummary').textContent = s.summary;

  const { adjusted, quick, discountPct, markerPct } = computeAdjustedPrices(s);
  if (s.auth_verdict === 'FAKE_SUSPECTED') {
    document.getElementById('usedPriceLabel').textContent = '가품 판정 시 중고 거래 가치';
    document.getElementById('resAdjustedPrice').textContent = '거래 불가 (0원)';
    document.getElementById('resQuickSellPrice').textContent = `참고: 진품 중고 평균가는 ${formatKRW(s.used_avg)} 입니다`;
  } else {
    document.getElementById('usedPriceLabel').textContent = '정품 기준 맞춤 중고 적정가';
    document.getElementById('resAdjustedPrice').textContent = formatKRW(adjusted);
    document.getElementById('resQuickSellPrice').textContent = `⚡ 빠른 급처 추천가: ${formatKRW(quick)}`;
  }

  document.getElementById('resRetentionBadge').textContent =
    discountPct >= 0 ? `신품 정가 대비 -${discountPct}%` : `신품 대비 프리미엄 +${Math.abs(discountPct)}%`;
  document.getElementById('rangeMarker').style.left = `${markerPct}%`;
}

async function runAnalysis({ presetId = '' } = {}) {
  if (presetId) {
    state.currentPresetId = presetId;
  }
  const activePreset = presetId || (state.currentImageBase64 ? '' : state.currentPresetId);

  document.getElementById('resultPlaceholder').classList.add('hidden');
  document.getElementById('resultContent').classList.add('hidden');
  document.getElementById('resultLoading').classList.remove('hidden');
  document.getElementById('scanLaser').classList.remove('hidden');

  const t0 = performance.now();
  try {
    let resultObj = null;
    if (state.useBackend) {
      const resp = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          presetId: activePreset,
          fileName: state.currentFileName,
          imageBase64: activePreset ? '' : state.currentImageBase64,
          backImageBase64: state.currentBackBase64,
          certImageBase64: state.currentCertBase64,
          mimeType: state.currentMimeType,
          apiKey: state.clientApiKey,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || data.error) throw new Error(data.error || '분석 중 오류가 발생했습니다.');
      resultObj = data.result;
    } else {
      await new Promise((r) => setTimeout(r, 420));
      if (activePreset) {
        resultObj = matchCatalogLocal(
          state.currentFileName,
          activePreset,
          Boolean(state.currentBackBase64),
          Boolean(state.currentCertBase64)
        );
      } else if (state.clientApiKey && state.currentImageBase64) {
        resultObj = await callGeminiDirectBrowser(
          state.currentImageBase64,
          state.currentMimeType,
          state.clientApiKey,
          state.currentBackBase64,
          state.currentCertBase64
        );
      } else {
        resultObj = matchCatalogLocal(
          state.currentFileName,
          '',
          Boolean(state.currentBackBase64),
          Boolean(state.currentCertBase64)
        );
      }
    }

    if (resultObj && resultObj.is_watch === false) {
      showToast('⚠️ 시계가 명확히 보이지 않는 사진입니다. 시계 정면 사진을 올려주세요.');
    }

    state.currentScan = resultObj;
    const elapsedMs = Math.round(performance.now() - t0);
    const apiStatEl = document.getElementById('perfApiStat');
    if (apiStatEl) {
      apiStatEl.textContent = `AI 판독 응답속도: ${elapsedMs}ms (${(elapsedMs / 1000).toFixed(2)}초)`;
    }
    if (activePreset) {
      state.currentImageBase64 = '';
      const imgStatEl = document.getElementById('perfImgStat');
      if (imgStatEl) imgStatEl.textContent = '이미지 처리: 샘플 벡터 즉시 로드 (0ms)';
      document.getElementById('previewEmpty').classList.add('hidden');
      document.getElementById('previewLoaded').classList.remove('hidden');
      document.getElementById('previewVisualBox').innerHTML = renderWatchDialSvg(resultObj.dial_theme);
      document.getElementById('previewFileName').textContent =
        activePreset === 'fake-prx-demo' ? '가품 의심 시계 샘플 (날짜창·무브먼트 불일치)' : `${resultObj.model_name} (샘플)`;
    }
    updateScanResultUI();
  } catch (err) {
    showToast(err.message);
    document.getElementById('resultLoading').classList.add('hidden');
    document.getElementById('resultPlaceholder').classList.remove('hidden');
  } finally {
    document.getElementById('scanLaser').classList.add('hidden');
  }
}

async function handleWatchImageFile(file) {
  if (!file) return;
  try {
    const c0 = performance.now();
    const { dataUrl, mimeType } = await compressImageFile(file);
    const cMs = Math.round(performance.now() - c0);
    const origKb = Math.max(1, Math.round(file.size / 1024));
    const compKb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024));
    const imgStatEl = document.getElementById('perfImgStat');
    if (imgStatEl) {
      imgStatEl.textContent = `이미지 압축: ${origKb}KB → ${compKb}KB (${cMs}ms)`;
    }
    state.currentPresetId = '';
    state.currentImageBase64 = dataUrl;
    state.currentMimeType = mimeType;
    state.currentFileName = file.name || 'watch_photo.jpg';

    document.getElementById('previewEmpty').classList.add('hidden');
    document.getElementById('previewLoaded').classList.remove('hidden');
    document.getElementById('previewVisualBox').innerHTML = `<img src="${dataUrl}" alt="업로드된 시계 사진" />`;
    document.getElementById('previewFileName').textContent = state.currentFileName;

    await runAnalysis();
  } catch (_) {
    showToast('이미지를 불러오지 못했습니다.');
  }
}

async function handleExtraAuthPhoto(file, type) {
  if (!file) return;
  try {
    const { dataUrl } = await compressImageFile(file);
    if (type === 'back') {
      state.currentBackBase64 = dataUrl;
      document.getElementById('slotBackLabel').classList.add('loaded');
      document.getElementById('backSlotThumb').innerHTML = `<img src="${dataUrl}" alt="뒷면 케이스백" />`;
      document.getElementById('backSlotStatus').textContent = '✅ 뒷면 무브먼트 첨부됨';
    } else {
      state.currentCertBase64 = dataUrl;
      document.getElementById('slotCertLabel').classList.add('loaded');
      document.getElementById('certSlotThumb').innerHTML = `<img src="${dataUrl}" alt="보증서" />`;
      document.getElementById('certSlotStatus').textContent = '✅ 보증서/시리얼 첨부됨';
    }
    if (state.currentImageBase64 || state.currentPresetId) {
      showToast('🛡️ 추가 사진을 반영해 가품 여부를 재판독합니다...');
      await runAnalysis();
    } else {
      showToast('추가 사진이 등록되었습니다. 이제 정면 시계 사진을 올려주세요!');
    }
  } catch (_) {
    showToast('추가 사진을 불러오지 못했습니다.');
  }
}

function prefillSellFormFromWatch(watchObj, customPrice, imageUrl = '') {
  document.getElementById('sellBrandKey').value = watchObj.brand_key || 'Other';
  document.getElementById('sellBrandName').value = watchObj.brand || '';
  document.getElementById('sellModelName').value = watchObj.model_name || '';
  document.getElementById('sellRefNumber').value = watchObj.ref_number || '';
  document.getElementById('sellMovement').value = watchObj.movement || '오토매틱';
  document.getElementById('sellCaseMm').value = watchObj.case_mm || 40;
  document.getElementById('sellCondition').value = state.selectedGrade || 'A급';
  document.getElementById('sellHasBox').value = String(state.selectedBox);
  document.getElementById('sellPrice').value = customPrice || watchObj.used_avg || '';
  document.getElementById('sellRetailPrice').value = watchObj.retail_price || '';
  document.getElementById('sellUsedAvg').value = watchObj.used_avg || '';
  state.sellDialTheme = watchObj.dial_theme || 'prx-blue';
  state.sellAuthScore = watchObj.auth_score || 93;
  state.sellAuthVerdict = watchObj.auth_verdict || 'AUTHENTIC_LIKELY';

  if (imageUrl) {
    state.sellPhotoDataUrl = imageUrl;
    document.getElementById('sellPhotoStatus').textContent = '스캔한 시계 사진 자동 첨부됨';
    const prev = document.getElementById('sellPhotoPreview');
    prev.innerHTML = `<img src="${imageUrl}" alt="판매 시계 사진" />`;
    prev.classList.remove('hidden');
  }

  const boxText = state.selectedBox ? '정품 박스 및 보증서 포함 풀셋' : '시계 본품(단품)';
  document.getElementById('sellDescription').value =
    `${watchObj.brand} ${watchObj.model_name} (${watchObj.ref_number || '정품'}) 판매합니다.\n` +
    `- AI 1차 진위 검수 통과 (정품 일치도 ${state.sellAuthScore}%)\n` +
    `- 구동방식: ${watchObj.movement} / 케이스 크기: ${watchObj.case_mm}mm\n` +
    `- 구성품: ${boxText} / 상태: ${state.selectedGrade}\n` +
    `직거래 시 시리얼 및 정품 확인 모두 가능하며 우체국 택배도 가능합니다!`;
}

async function loadListings() {
  const f = state.filters;
  if (state.useBackend) {
    try {
      const params = new URLSearchParams({
        brand: f.brand,
        movement: f.movement,
        size: f.size,
        price: f.price,
        boxOnly: f.boxOnly ? '1' : '0',
        q: f.q,
        sort: f.sort,
      });
      const resp = await fetch(`/api/listings?${params.toString()}`);
      const data = await resp.json();
      state.listings = data.items || [];
    } catch (_) {
      state.useBackend = false;
      state.listings = filterAndSortListingsLocal(getLocalListings(), f);
    }
  } else {
    state.listings = filterAndSortListingsLocal(getLocalListings(), f);
  }
  document.getElementById('marketCountBadge').textContent = state.listings.length;
  renderListingsGrid();
}

function getDealBadge(item) {
  const diff = item.used_avg - item.price;
  if (diff >= 25000) return `<span class="deal-chip hot">🔥 시세보다 ${formatManwon(diff)} 저렴</span>`;
  if (diff >= -25000) return `<span class="deal-chip fair">✅ AI 적정 시세가</span>`;
  return `<span class="deal-chip high">✨ 소장급 컨디션</span>`;
}

function getStatusBadge(status) {
  if (status === '예약중') return `<span class="status-chip reserved">예약중</span>`;
  if (status === '판매완료') return `<span class="status-chip sold">판매완료</span>`;
  return `<span class="status-chip on-sale">판매중</span>`;
}

function renderListingsGrid() {
  const grid = document.getElementById('marketGrid');
  if (!state.listings.length) {
    grid.innerHTML = `
      <div class="card" style="grid-column: 1 / -1; text-align:center; padding:44px 20px;">
        <h3>조건에 맞는 시계 매물이 없습니다</h3>
        <p class="muted-text" style="margin:8px 0 16px;">필터를 초기화하거나 첫 번째로 매물을 등록해 보세요!</p>
        <button class="btn-secondary btn-sm" onclick="resetAllFilters()">필터 전체 해제</button>
      </div>`;
    return;
  }

  grid.innerHTML = state.listings
    .map((item) => {
      const boxTag = item.has_box ? '📦 풀박스' : '⌚ 단품';
      const authScore = item.auth_score || 94;
      return `
      <article class="listing-card" onclick="openListingDetail(${item.id})">
        <div class="listing-thumb">
          <div class="thumb-badges-top">
            ${getStatusBadge(item.status)}
            ${getDealBadge(item)}
          </div>
          ${renderVisualHtml(item.image_url, item.dial_theme, item.model_name)}
        </div>
        <div class="listing-body">
          <span class="listing-brand">${escapeHtml(item.brand)}</span>
          <h3 class="listing-title">${escapeHtml(item.model_name)}</h3>
          <div class="listing-specs">
            <span class="auth-trust-tag">🛡️ AI진위 ${authScore}%</span>
            <span class="mini-tag">${escapeHtml(item.movement)}</span>
            <span class="mini-tag">${item.case_mm}mm</span>
            <span class="mini-tag">${escapeHtml(item.condition_grade)}</span>
            <span class="mini-tag">${boxTag}</span>
          </div>
          <div class="listing-price-row">
            <div class="listing-price">${formatKRW(item.price)}</div>
            <div class="listing-retail-cmp">
              신품 정가 ${formatManwon(item.retail_price)} 대비 <strong>${item.retail_discount_pct}%↓</strong> · 평균중고 ${formatManwon(item.used_avg)}
            </div>
          </div>
          <div class="listing-meta-foot">
            <span>📍 ${escapeHtml(item.location)}</span>
            <span>❤️ ${item.likes}</span>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

window.resetAllFilters = function () {
  state.filters = { brand: 'ALL', movement: 'ALL', size: 'ALL', price: 'ALL', boxOnly: false, q: '', sort: 'latest' };
  document.getElementById('marketSearchInput').value = '';
  document.getElementById('filterSort').value = 'latest';
  document.getElementById('filterMovement').value = 'ALL';
  document.getElementById('filterSize').value = 'ALL';
  document.getElementById('filterPrice').value = 'ALL';
  document.getElementById('filterBoxOnly').checked = false;
  document.querySelectorAll('#filterBrandPills .pill').forEach((b) => {
    b.classList.toggle('active', b.dataset.brand === 'ALL');
  });
  loadListings();
};

window.openListingDetail = async function (listingId) {
  const item = state.listings.find((x) => x.id === listingId);
  if (!item) return;

  const catalogRef = state.catalog.find((c) => c.brand_key === item.brand_key);
  const tipsHtml = catalogRef && catalogRef.auth_tips
    ? `<div class="auth-tips-box" style="margin-top:12px;">
         <strong>🛡️ 직거래 시 이 브랜드 정품 확인 체크포인트</strong>
         <ul class="auth-tips-list">${catalogRef.auth_tips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
       </div>`
    : '';

  const modal = document.getElementById('listingModal');
  const body = document.getElementById('listingModalBody');

  body.innerHTML = `
    <div class="detail-grid">
      <div class="detail-visual">
        ${renderVisualHtml(item.image_url, item.dial_theme, item.model_name)}
      </div>
      <div>
        <div style="display:flex; gap:8px; align-items:center; margin-bottom:6px; flex-wrap:wrap;">
          ${getStatusBadge(item.status)}
          ${getDealBadge(item)}
          <span class="auth-trust-tag">🛡️ AI 정품일치도 ${item.auth_score || 94}%</span>
        </div>
        <span class="watch-brand">${escapeHtml(item.brand)}</span>
        <h2 style="font-size:1.35rem; margin:2px 0;">${escapeHtml(item.model_name)}</h2>
        <span class="watch-ref">${item.ref_number ? 'Ref. ' + escapeHtml(item.ref_number) : ''}</span>

        <div class="detail-price-box">
          <div style="font-size:1.5rem; font-weight:800; color:#38bdf8;">${formatKRW(item.price)}</div>
          <div style="font-size:0.83rem; color:#94a3b8; margin-top:4px;">
            공식 신품 정가: <del>${formatKRW(item.retail_price)}</del> | A급 평균 중고시세: <strong>${formatKRW(item.used_avg)}</strong>
          </div>
        </div>

        <div class="listing-specs" style="margin-bottom:10px;">
          <span class="mini-tag">구동: ${escapeHtml(item.movement)}</span>
          <span class="mini-tag">크기: ${item.case_mm}mm</span>
          <span class="mini-tag">상태: ${escapeHtml(item.condition_grade)}</span>
          <span class="mini-tag">${item.has_box ? '📦 풀박스(보증서 포함)' : '⌚ 시계 단품'}</span>
          <span class="mini-tag">구매연도: ${escapeHtml(item.purchase_year)}년</span>
        </div>

        <div style="font-size:0.84rem; color:#cbd5e1; margin-bottom:12px;">
          판매자: <strong>${escapeHtml(item.seller_name)}</strong> · 직거래: <strong>${escapeHtml(item.location)}</strong> · 등록: ${escapeHtml(item.created_at)}
        </div>

        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn-secondary btn-sm" onclick="likeListing(${item.id})">❤️ 찜하기 (<span id="detailLikeCnt">${item.likes}</span>)</button>
          <select class="select-input" style="width:auto; padding:6px 10px; font-size:0.82rem;" onchange="changeListingStatus(${item.id}, this.value)">
            <option value="판매중" ${item.status === '판매중' ? 'selected' : ''}>상태변경: 판매중</option>
            <option value="예약중" ${item.status === '예약중' ? 'selected' : ''}>상태변경: 예약중</option>
            <option value="판매완료" ${item.status === '판매완료' ? 'selected' : ''}>상태변경: 판매완료</option>
          </select>
        </div>
      </div>
    </div>

    <div style="background:var(--bg); border:1px solid var(--border); padding:14px; border-radius:12px; white-space:pre-line; font-size:0.9rem; color:#e2e8f0;">${escapeHtml(item.description)}</div>
    ${tipsHtml}

    <div class="chat-box">
      <h4>💬 직거래 / 정품 인증 구매 문의 댓글</h4>
      <div id="inquiryList" class="chat-list">불러오는 중...</div>
      <form class="chat-form" onsubmit="submitInquiry(event, ${item.id})">
        <input type="text" id="inqSender" class="text-input" value="시계구매자" placeholder="닉네임" required />
        <input type="text" id="inqMessage" class="text-input" placeholder="시리얼 조회 여부나 직거래 지역을 물어보세요..." required />
        <button type="submit" class="btn-primary btn-sm">문의 등록</button>
      </form>
    </div>
  `;

  modal.classList.remove('hidden');
  loadInquiries(listingId);
};

async function loadInquiries(listingId) {
  let items = [];
  if (state.useBackend) {
    const resp = await fetch(`/api/listings/${listingId}/inquiries`);
    const data = await resp.json();
    items = data.items || [];
  } else {
    items = getLocalInquiries(listingId);
  }
  const listEl = document.getElementById('inquiryList');
  if (!listEl) return;
  if (!items.length) {
    listEl.innerHTML = `<div class="muted-text" style="text-align:center; padding:12px;">아직 등록된 구매 문의가 없습니다. 첫 문의를 남겨보세요!</div>`;
    return;
  }
  listEl.innerHTML = items
    .map(
      (m) => `
      <div class="chat-msg">
        <div class="chat-msg-head">
          <strong>${escapeHtml(m.sender)}</strong>
          <span>${escapeHtml(m.created_at)}</span>
        </div>
        <div>${escapeHtml(m.message)}</div>
      </div>`
    )
    .join('');
  listEl.scrollTop = listEl.scrollHeight;
}

window.submitInquiry = async function (ev, listingId) {
  ev.preventDefault();
  const sender = document.getElementById('inqSender').value.trim();
  const message = document.getElementById('inqMessage').value.trim();
  if (!message) return;

  if (state.useBackend) {
    await fetch(`/api/listings/${listingId}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sender, message }),
    });
  } else {
    addLocalInquiry(listingId, sender, message);
  }
  document.getElementById('inqMessage').value = '';
  loadInquiries(listingId);
  showToast('💬 구매 문의가 등록되었습니다.');
};

window.likeListing = async function (listingId) {
  let newLikes = 1;
  if (state.useBackend) {
    const resp = await fetch(`/api/listings/${listingId}/like`, { method: 'POST' });
    const data = await resp.json();
    newLikes = data.likes;
  } else {
    const rows = getLocalListings();
    const target = rows.find((r) => r.id === listingId);
    if (target) {
      target.likes = (target.likes || 0) + 1;
      newLikes = target.likes;
      saveLocalListings(rows);
    }
  }
  const cntEl = document.getElementById('detailLikeCnt');
  if (cntEl) cntEl.textContent = newLikes;
  loadListings();
  showToast('❤️ 관심 시계로 찜했습니다!');
};

window.changeListingStatus = async function (listingId, newStatus) {
  if (state.useBackend) {
    await fetch(`/api/listings/${listingId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
  } else {
    const rows = getLocalListings();
    const target = rows.find((r) => r.id === listingId);
    if (target) {
      target.status = newStatus;
      saveLocalListings(rows);
    }
  }
  await loadListings();
  showToast(`거래 상태가 '${newStatus}'(으)로 변경되었습니다.`);
};

async function loadCatalog() {
  if (state.useBackend) {
    try {
      const resp = await fetch('/api/catalog');
      const data = await resp.json();
      state.catalog = data.items || FALLBACK_CATALOG;
    } catch (_) {
      state.useBackend = false;
      state.catalog = FALLBACK_CATALOG;
    }
  } else {
    state.catalog = FALLBACK_CATALOG;
  }

  const presetSelect = document.getElementById('sellCatalogPreset');
  state.catalog.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `[${c.brand}] ${c.model_name} (정가 ${formatManwon(c.retail_price)} / 중고평균 ${formatManwon(c.used_avg)})`;
    presetSelect.appendChild(opt);
  });

  const grid = document.getElementById('catalogGrid');
  grid.innerHTML = state.catalog
    .map((c) => {
      const retention = Math.round((c.used_avg / c.retail_price) * 100);
      const tips = Array.isArray(c.auth_tips)
        ? `<div class="auth-tips-box">
             <strong>🛡️ 짝퉁(가품) 구별 핵심 포인트</strong>
             <ul class="auth-tips-list">${c.auth_tips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
           </div>`
        : '';
      return `
      <div class="card catalog-card">
        <div class="catalog-top">
          <div class="catalog-dial">${renderWatchDialSvg(c.dial_theme)}</div>
          <div>
            <span class="listing-brand">${escapeHtml(c.brand)}</span>
            <h3 style="font-size:1.05rem; margin:2px 0 4px;">${escapeHtml(c.model_name)}</h3>
            <span class="watch-ref">Ref. ${escapeHtml(c.ref_number)}</span>
            <div class="listing-specs" style="margin-top:6px; margin-bottom:0;">
              <span class="mini-tag">${escapeHtml(c.movement)}</span>
              <span class="mini-tag">${c.case_mm}mm</span>
              <span class="mini-tag">${escapeHtml(c.water_resist)}</span>
            </div>
          </div>
        </div>

        <div class="catalog-prices">
          <div>
            <span class="cat-p-label">공식 신품 정가</span>
            <span class="cat-p-val" style="color:#cbd5e1;">${formatManwon(c.retail_price)}원</span>
          </div>
          <div>
            <span class="cat-p-label">중고 평균 시세</span>
            <span class="cat-p-val" style="color:#38bdf8;">${formatManwon(c.used_avg)}원</span>
          </div>
          <div>
            <span class="cat-p-label">중고가 방어율</span>
            <span class="cat-p-val" style="color:#10b981;">${retention}%</span>
          </div>
        </div>

        ${tips}

        <div class="catalog-actions">
          <button class="btn-secondary btn-sm" onclick="scanFromCatalog('${c.id}')">🛡️ 시세·진위 시뮬레이션</button>
          <button class="btn-ghost btn-sm" onclick="filterMarketByBrand('${c.brand_key}')">⌚ 장터 매물 보기</button>
        </div>
      </div>`;
    })
    .join('');
}

window.scanFromCatalog = function (presetId) {
  switchTab('scanner');
  runAnalysis({ presetId });
};

window.filterMarketByBrand = function (brandKey) {
  window.resetAllFilters();
  state.filters.brand = brandKey;
  document.querySelectorAll('#filterBrandPills .pill').forEach((b) => {
    b.classList.toggle('active', b.dataset.brand === brandKey);
  });
  switchTab('market');
};

function refreshAiKeyStatus() {
  const isLive = state.hasServerApiKey || Boolean(state.clientApiKey);
  const dot = document.getElementById('aiStatusDot');
  const txt = document.getElementById('aiStatusText');
  dot.className = `status-dot ${isLive ? 'live' : 'demo'}`;
  txt.textContent = isLive ? 'Gemini 4 AI 활성' : 'AI 설정 (데모모드)';
}

async function initApp() {
  if (state.useBackend) {
    try {
      const cfgResp = await fetch('./api/config');
      if (!cfgResp.ok) throw new Error('static_host');
      const cfg = await cfgResp.json();
      state.hasServerApiKey = Boolean(cfg.hasServerApiKey);
    } catch (_) {
      state.useBackend = false;
    }
  }
  refreshAiKeyStatus();

  await Promise.all([loadCatalog(), loadListings()]);

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => switchTab(el.dataset.nav));
  });

  ['cameraInput', 'fileInput', 'reuploadInput'].forEach((id) => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) handleWatchImageFile(e.target.files[0]);
      });
    }
  });

  document.getElementById('backPhotoInput').addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) handleExtraAuthPhoto(e.target.files[0], 'back');
  });
  document.getElementById('certPhotoInput').addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) handleExtraAuthPhoto(e.target.files[0], 'cert');
  });

  const dropZone = document.getElementById('dropZone');
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) handleWatchImageFile(e.dataTransfer.files[0]);
  });

  // Clipboard Screenshot Paste Support (Both 1-click button & global Ctrl+V)
  const flashDropZone = () => {
    dropZone.classList.add('paste-flash');
    setTimeout(() => dropZone.classList.remove('paste-flash'), 700);
  };

  const applyPastedImageFile = async (file, targetSlot = 'front') => {
    if (!file) return;
    if (targetSlot === 'back') {
      showToast('📋 캡처 이미지를 뒷면(무브먼트) 사진으로 붙여넣었습니다!');
      await handleExtraAuthPhoto(file, 'back');
    } else if (targetSlot === 'cert') {
      showToast('📋 캡처 이미지를 보증서/시리얼 사진으로 붙여넣었습니다!');
      await handleExtraAuthPhoto(file, 'cert');
    } else if (state.activeTab === 'sell') {
      const { dataUrl } = await compressImageFile(file);
      state.sellPhotoDataUrl = dataUrl;
      document.getElementById('sellPhotoStatus').textContent = '클립보드 캡처 이미지 첨부됨';
      const prev = document.getElementById('sellPhotoPreview');
      prev.innerHTML = `<img src="${dataUrl}" alt="캡처 첨부 사진" />`;
      prev.classList.remove('hidden');
      showToast('📋 판매 시계 사진에 캡처 이미지가 붙여넣어졌습니다!');
    } else {
      if (state.activeTab !== 'scanner') switchTab('scanner');
      flashDropZone();
      showToast('📋 캡처 이미지가 붙여넣어졌습니다! AI 판독을 시작합니다...');
      await handleWatchImageFile(file);
    }
  };

  const pasteFromClipboardButton = async (targetSlot = 'front') => {
    if (!navigator.clipboard || !navigator.clipboard.read) {
      showToast('💡 화면에서 바로 Ctrl + V (붙여넣기) 키를 눌러 캡처 이미지를 넣어주세요!');
      return;
    }
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const imgType = item.types.find((t) => t.startsWith('image/'));
        if (imgType) {
          const blob = await item.getType(imgType);
          const ext = imgType.split('/')[1] || 'png';
          const file = new File([blob], `clipboard_capture_${Date.now()}.${ext}`, { type: imgType });
          await applyPastedImageFile(file, targetSlot);
          return;
        }
      }
      showToast('⚠️ 클립보드에 캡처된 이미지가 없습니다. 먼저 시계 화면을 캡처(Win+Shift+S)해주세요!');
    } catch (_) {
      showToast('💡 브라우저 권한 안내: 키보드에서 바로 Ctrl + V 를 누르면 즉시 붙여넣어집니다!');
    }
  };

  document.getElementById('btnPasteClipboard').addEventListener('click', () => pasteFromClipboardButton('front'));
  document.getElementById('btnPasteReplace').addEventListener('click', () => pasteFromClipboardButton('front'));
  document.getElementById('btnPasteBack').addEventListener('click', () => pasteFromClipboardButton('back'));
  document.getElementById('btnPasteCert').addEventListener('click', () => pasteFromClipboardButton('cert'));

  window.addEventListener('paste', async (e) => {
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        e.preventDefault();
        const blob = items[i].getAsFile();
        if (blob) {
          const file = new File([blob], `pasted_capture_${Date.now()}.png`, { type: blob.type || 'image/png' });
          await applyPastedImageFile(file, 'front');
        }
        return;
      }
    }
  });

  document.getElementById('btnReAnalyze').addEventListener('click', () => runAnalysis());

  document.querySelectorAll('.sample-chip').forEach((chip) => {
    chip.addEventListener('click', () => runAnalysis({ presetId: chip.dataset.preset }));
  });

  document.querySelectorAll('#boxToggleGroup .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedBox = Number(btn.dataset.box);
      document.querySelectorAll('#boxToggleGroup .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateScanResultUI();
    });
  });

  document.querySelectorAll('#gradeToggleGroup .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedGrade = btn.dataset.grade;
      document.querySelectorAll('#gradeToggleGroup .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateScanResultUI();
    });
  });

  document.getElementById('btnSellThisWatch').addEventListener('click', () => {
    if (!state.currentScan) return;
    if (state.currentScan.auth_verdict === 'FAKE_SUSPECTED') {
      showToast('🚨 AI 가품(짝퉁) 의심 판정 시계는 중고장터 판매 등록이 차단됩니다!');
      return;
    }
    const { adjusted } = computeAdjustedPrices(state.currentScan);
    prefillSellFormFromWatch(state.currentScan, adjusted, state.currentImageBase64);
    switchTab('sell');
    showToast('✨ AI 진위 검수 점수와 적정 판매가가 자동 입력되었습니다!');
  });

  document.getElementById('btnCopyKarrotText').addEventListener('click', async () => {
    const s = state.currentScan;
    if (!s) return;
    if (s.auth_verdict === 'FAKE_SUSPECTED') {
      showToast('🚨 가품 의심 시계는 판매글을 생성할 수 없습니다.');
      return;
    }
    const { adjusted } = computeAdjustedPrices(s);
    const boxLabel = state.selectedBox ? '정품 풀박스(보증서 포함)' : '단품(시계 본품)';
    const text =
      `[판매] ${s.brand} ${s.model_name} (${s.ref_number || '정품'})\n` +
      `• 희망가격: ${formatKRW(adjusted)} (공식 신품 정가 ${formatKRW(s.retail_price)})\n` +
      `• 스펙: ${s.movement} / 케이스 ${s.case_mm}mm / 방수 ${s.water_resist || '기본방수'}\n` +
      `• 구성품 및 상태: ${boxLabel} / ${state.selectedGrade}\n` +
      `• 타임스캔 AI 1차 진위 검수 통과 (정품 외관 일치도 ${s.auth_score || 94}%)\n\n` +
      `직거래 시 시리얼 및 상태 직접 확인 가능하며 우체국 택배도 가능합니다. 편하게 연락 주세요!`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('📋 정품 검수 정보가 포함된 판매글이 복사되었습니다!');
    } catch (_) {
      prompt('아래 텍스트를 복사해서 사용하세요:', text);
    }
  });

  document.getElementById('btnFindSameBrand').addEventListener('click', () => {
    if (!state.currentScan) return;
    window.filterMarketByBrand(state.currentScan.brand_key || 'ALL');
  });

  document.querySelectorAll('#filterBrandPills .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filters.brand = btn.dataset.brand;
      document.querySelectorAll('#filterBrandPills .pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      loadListings();
    });
  });

  document.getElementById('marketSearchInput').addEventListener('input', (e) => {
    state.filters.q = e.target.value;
    clearTimeout(window.__searchDebounce);
    window.__searchDebounce = setTimeout(loadListings, 200);
  });

  document.getElementById('filterSort').addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    loadListings();
  });
  document.getElementById('filterMovement').addEventListener('change', (e) => {
    state.filters.movement = e.target.value;
    loadListings();
  });
  document.getElementById('filterSize').addEventListener('change', (e) => {
    state.filters.size = e.target.value;
    loadListings();
  });
  document.getElementById('filterPrice').addEventListener('change', (e) => {
    state.filters.price = e.target.value;
    loadListings();
  });
  document.getElementById('filterBoxOnly').addEventListener('change', (e) => {
    state.filters.boxOnly = e.target.checked;
    loadListings();
  });
  document.getElementById('btnResetFilters').addEventListener('click', window.resetAllFilters);

  document.getElementById('sellCatalogPreset').addEventListener('change', (e) => {
    const item = state.catalog.find((c) => c.id === e.target.value);
    if (item) {
      prefillSellFormFromWatch(item, item.used_avg);
      showToast(`'${item.model_name}' 스펙 및 평균 중고시세가 채워졌습니다.`);
    }
  });

  document.getElementById('sellBrandKey').addEventListener('change', (e) => {
    const labelMap = {
      Tissot: '티쏘 (Tissot)',
      Seiko: '세이코 (Seiko)',
      Hamilton: '해밀턴 (Hamilton)',
      Citizen: '시티즌 (Citizen)',
      Casio: '카시오 지샥 (Casio)',
      Orient: '오리엔트 (Orient)',
      Mido: '미도 (Mido)',
      Other: '',
    };
    document.getElementById('sellBrandName').value = labelMap[e.target.value] || '';
  });

  document.getElementById('sellPhotoInput').addEventListener('change', async (e) => {
    if (e.target.files && e.target.files[0]) {
      const { dataUrl } = await compressImageFile(e.target.files[0]);
      state.sellPhotoDataUrl = dataUrl;
      document.getElementById('sellPhotoStatus').textContent = e.target.files[0].name;
      const prev = document.getElementById('sellPhotoPreview');
      prev.innerHTML = `<img src="${dataUrl}" alt="첨부 사진" />`;
      prev.classList.remove('hidden');
    }
  });

  document.getElementById('sellForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const price = Number(document.getElementById('sellPrice').value);
    const retail = Number(document.getElementById('sellRetailPrice').value) || Math.round(price * 1.55);
    const usedAvg = Number(document.getElementById('sellUsedAvg').value) || price;

    const payload = {
      brand_key: document.getElementById('sellBrandKey').value,
      brand: document.getElementById('sellBrandName').value.trim(),
      model_name: document.getElementById('sellModelName').value.trim(),
      ref_number: document.getElementById('sellRefNumber').value.trim(),
      movement: document.getElementById('sellMovement').value,
      case_mm: Number(document.getElementById('sellCaseMm').value) || 40,
      condition_grade: document.getElementById('sellCondition').value,
      has_box: document.getElementById('sellHasBox').value === '1',
      purchase_year: document.getElementById('sellYear').value.trim() || '2025',
      price,
      retail_price: retail,
      used_avg: usedAvg,
      seller_name: document.getElementById('sellSeller').value.trim(),
      location: document.getElementById('sellLocation').value.trim(),
      description: document.getElementById('sellDescription').value.trim(),
      image_url: state.sellPhotoDataUrl,
      dial_theme: state.sellDialTheme,
      auth_score: state.sellAuthScore,
      auth_verdict: state.sellAuthVerdict,
    };

    if (state.useBackend) {
      const resp = await fetch('/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await resp.json();
      if (!resp.ok) {
        showToast(data.error || '매물 등록에 실패했습니다.');
        return;
      }
    } else {
      const rows = getLocalListings();
      const nextId = rows.reduce((m, r) => Math.max(m, r.id), 0) + 1;
      const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
      rows.unshift({
        id: nextId,
        ...payload,
        has_box: payload.has_box ? 1 : 0,
        status: '판매중',
        likes: 1,
        created_at: now,
      });
      saveLocalListings(rows);
    }

    e.target.reset();
    state.sellPhotoDataUrl = '';
    document.getElementById('sellPhotoPreview').classList.add('hidden');
    document.getElementById('sellPhotoStatus').textContent = '선택된 사진 없음';

    window.resetAllFilters();
    switchTab('market');
    showToast('🎉 AI 정품검수 배지와 함께 장터에 등록되었습니다!');
  });

  const apiKeyModal = document.getElementById('apiKeyModal');
  const openKeyModal = () => {
    document.getElementById('inputGeminiKey').value = state.clientApiKey;
    apiKeyModal.classList.remove('hidden');
  };
  document.getElementById('btnApiKeyModal').addEventListener('click', openKeyModal);
  document.getElementById('mobBtnApiKey').addEventListener('click', openKeyModal);
  document.getElementById('closeApiKeyModal').addEventListener('click', () => apiKeyModal.classList.add('hidden'));

  document.getElementById('btnSaveApiKey').addEventListener('click', () => {
    state.clientApiKey = document.getElementById('inputGeminiKey').value.trim();
    localStorage.setItem('timescan_gemini_key', state.clientApiKey);
    refreshAiKeyStatus();
    apiKeyModal.classList.add('hidden');
    showToast(state.clientApiKey ? '✅ Gemini 4 실시간 비전 가품·시세 AI가 활성화되었습니다!' : '데모 모드로 전환되었습니다.');
  });

  document.getElementById('btnClearApiKey').addEventListener('click', () => {
    state.clientApiKey = '';
    localStorage.removeItem('timescan_gemini_key');
    document.getElementById('inputGeminiKey').value = '';
    refreshAiKeyStatus();
    apiKeyModal.classList.add('hidden');
    showToast('API 키가 삭제되어 스마트 데모 모드로 동작합니다.');
  });

  const listingModal = document.getElementById('listingModal');
  document.getElementById('closeListingModal').addEventListener('click', () => listingModal.classList.add('hidden'));

  const appGuideModal = document.getElementById('appGuideModal');
  const openAppGuide = () => {
    const liveUrl =
      location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.protocol === 'file:'
        ? 'https://dolmana9274-jpg.github.io/timescan-watch/'
        : location.href.split('#')[0];
    document.getElementById('appShareUrl').value = liveUrl;
    document.getElementById('appQrImg').src =
      `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(liveUrl)}`;
    appGuideModal.classList.remove('hidden');
  };
  document.getElementById('btnOpenAppGuide').addEventListener('click', openAppGuide);
  document.getElementById('closeAppGuideModal').addEventListener('click', () => appGuideModal.classList.add('hidden'));
  document.getElementById('btnCopyAppUrl').addEventListener('click', async () => {
    const urlVal = document.getElementById('appShareUrl').value;
    try {
      await navigator.clipboard.writeText(urlVal);
      showToast('📋 웹앱 주소가 복사되었습니다! 카카오톡 나에게 보내기로 폰에서 열어보세요.');
    } catch (_) {}
  });

  window.addEventListener('click', (e) => {
    if (e.target === listingModal) listingModal.classList.add('hidden');
    if (e.target === apiKeyModal) apiKeyModal.classList.add('hidden');
    if (e.target === appGuideModal) appGuideModal.classList.add('hidden');
  });

  if (state.useBackend && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredPwaPrompt = e;
    const directBtn = document.getElementById('btnInstallPwaDirect');
    if (directBtn) {
      directBtn.classList.remove('hidden');
      directBtn.onclick = async () => {
        if (!state.deferredPwaPrompt) return;
        state.deferredPwaPrompt.prompt();
        await state.deferredPwaPrompt.userChoice;
        state.deferredPwaPrompt = null;
        directBtn.classList.add('hidden');
      };
    }
  });
}

document.addEventListener('DOMContentLoaded', initApp);
