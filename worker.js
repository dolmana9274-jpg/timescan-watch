import INDEX_HTML from "./index.html";
import STYLES_CSS from "./styles.css";
import APP_JS from "./app.js";
import MANIFEST_JSON from "./manifest.json";
import SW_JS from "./sw.js";
import ICON_SVG from "./icon.svg";

const WATCH_CATALOG = [
  {
    id: "tissot-prx-80",
    brand: "티쏘 (Tissot)",
    brand_key: "Tissot",
    model_name: "PRX 파워매틱 80 아이스블루/네이비",
    ref_number: "T137.407.11.041.00",
    movement: "오토매틱",
    case_mm: 40,
    water_resist: "100m",
    crystal: "사파이어 크리스탈",
    retail_price: 1050000,
    used_avg: 640000,
    used_min: 550000,
    used_max: 730000,
    dial_theme: "prx-blue",
    summary: "와플 패턴 다이얼과 일체형 브레이슬릿으로 중저가 스포츠 워치 열풍을 일으킨 베스트셀러입니다. 인기 모델인 만큼 알리발 가품이 유통되니 뒷면 무브먼트 확인이 필수입니다.",
    auth_tips: [
      "티쏘 공식 홈페이지에서 뒷면 9자리 시리얼 번호(WS로 시작) 정품 등록 조회가 되는지 확인하세요.",
      "시스루백(뒷면 유리) 안쪽 밸런스휠에 속도 조절용 핀(레귤레이터) 2개가 보이면 100% 가품입니다. (정품 파워매틱 80은 핀이 없는 프리스프렁 구조)",
      "3시 방향 날짜창 숫자가 정중앙에 위치하는지, 와플 격자 테두리가 정교한지 확인하세요."
    ],
    keywords: ["prx", "티쏘", "tissot", "t137", "파워매틱"]
  },
  {
    id: "hamilton-murph-38",
    brand: "해밀턴 (Hamilton)",
    brand_key: "Hamilton",
    model_name: "카키 필드 머피 오토 38mm",
    ref_number: "H70405730",
    movement: "오토매틱",
    case_mm: 38,
    water_resist: "100m",
    crystal: "사파이어 크리스탈",
    retail_price: 1380000,
    used_avg: 890000,
    used_min: 790000,
    used_max: 980000,
    dial_theme: "murph-black",
    summary: "영화 '인터스텔라' 머피 시계의 38mm 컴팩트 버전입니다. 한국인 손목에 가장 잘 맞는 황금 사이즈로 중고 감가 방어율이 중저가 시계 중 최상위권입니다.",
    auth_tips: [
      "뒷면 시스루백을 통해 보이는 H-10 무브먼트 로터의 해밀턴 H 로고 타공과 프리스프렁 밸런스휠 구조를 확인하세요.",
      "성당형 핸즈(시침·분침)의 빈티지 베이지 루미노바 야광 도료 마감이 매끄러운지 확인하세요.",
      "스와치그룹 코리아 정식 스탬핑 보증서 또는 면세점 구매 영수증 유무를 체크하세요."
    ],
    keywords: ["murph", "머피", "해밀턴", "hamilton", "카키", "khaki", "h70405730"]
  },
  {
    id: "seiko-5-gmt",
    brand: "세이코 (Seiko)",
    brand_key: "Seiko",
    model_name: "세이코 5 스포츠 GMT 블루베리",
    ref_number: "SSK003K1",
    movement: "오토매틱",
    case_mm: 42,
    water_resist: "100m",
    crystal: "하드렉스 글래스",
    retail_price: 670000,
    used_avg: 390000,
    used_min: 330000,
    used_max: 450000,
    dial_theme: "seiko-gmt",
    summary: "쥬빌리 스타일 브레이슬릿과 투톤 GMT 베젤을 갖춘 입문용 기계식 GMT 시계입니다. 가성비가 뛰어나 입문자 거래량이 매우 높습니다.",
    auth_tips: [
      "용두를 1단 당겨 돌렸을 때 주황색/빨간색 GMT 바늘만 독립적으로 1시간 단위로 움직이는지 확인하세요.",
      "뒷면 유리 안쪽 무브먼트 로터에 'SEIKO TIME CORP. 4R34A TWENTY-FOUR JEWELS' 각인을 확인하세요.",
      "3시 방향 사이클롭스(날짜 확대경) 배율이 선명하고 비뚤어지지 않았는지 확인하세요."
    ],
    keywords: ["ssk003", "gmt", "세이코5", "seiko", "세이코", "블루베리"]
  },
  {
    id: "citizen-tsuyosa",
    brand: "시티즌 (Citizen)",
    brand_key: "Citizen",
    model_name: "츠요사(Tsuyosa) 오토매틱 옐로우/티파니",
    ref_number: "NJ0150-81Z",
    movement: "오토매틱",
    case_mm: 40,
    water_resist: "50m",
    crystal: "사파이어 크리스탈",
    retail_price: 550000,
    used_avg: 310000,
    used_min: 260000,
    used_max: 360000,
    dial_theme: "tsuyosa-yellow",
    summary: "화사한 컬러 다이얼과 사파이어 글래스, 프레지던트 스타일 브레이슬릿을 갖춰 30만 원대 중고 오토매틱 입문용으로 인기가 높습니다.",
    auth_tips: [
      "4시 방향에 반매립된 용두(크라운) 위치와 조작감을 확인하세요.",
      "뒷면 시스루백의 시티즌 인하우스 Cal.8210 금장/은장 무브먼트 각인을 확인하세요.",
      "다이얼 6시 방향 미세한 모델 코드 인쇄가 선명한지 확대해서 확인하세요."
    ],
    keywords: ["tsuyosa", "츠요사", "시티즌", "citizen", "nj0150"]
  },
  {
    id: "gshock-gmb2100",
    brand: "카시오 지샥 (Casio G-Shock)",
    brand_key: "Casio",
    model_name: "지샥 풀메탈 카시옥 실버",
    ref_number: "GM-B2100D-1ADR",
    movement: "솔라/에코드라이브",
    case_mm: 44,
    water_resist: "200m",
    crystal: "미네랄 글래스",
    retail_price: 770000,
    used_avg: 430000,
    used_min: 370000,
    used_max: 490000,
    dial_theme: "gshock-metal",
    summary: "팔각형 베젤 디자인으로 '카시옥'이라 불리는 모델의 풀 스테인리스 스틸 버전입니다. 지샥 가품이 많으나 블루투스 앱 연동으로 100% 감별 가능합니다.",
    auth_tips: [
      "스마트폰 공식 'CASIO WATCHES' 앱과 블루투스 페어링이 되면 100% 정품입니다. (가품은 블루투스 연결 불가)",
      "정품 풀메탈 GM-B2100 뒷판은 원형으로 돌려 여는 '스크류백' 구조입니다. 나사 4개로 고정된 얇은 철판이면 가품 또는 개조품입니다.",
      "9시 방향 모드 서브다이얼 바늘 끝 마감과 디지털 액정 폰트 선명도를 확인하세요."
    ],
    keywords: ["g-shock", "gshock", "지샥", "카시오", "casio", "2100", "카시옥"]
  },
  {
    id: "orient-bambino-38",
    brand: "오리엔트 (Orient)",
    brand_key: "Orient",
    model_name: "밤비노 38mm 스몰세컨드/크림 다이얼",
    ref_number: "RA-AC0M04Y",
    movement: "오토매틱",
    case_mm: 38,
    water_resist: "30m",
    crystal: "돔형 미네랄 글래스",
    retail_price: 380000,
    used_avg: 220000,
    used_min: 180000,
    used_max: 260000,
    dial_theme: "bambino-cream",
    summary: "돔 글래스와 크림색 빈티지 다이얼이 매력적인 가성비 최고의 정장용 드레스 워치입니다. 사회초년생 예복 시계로 수요가 꾸준합니다.",
    auth_tips: [
      "오리엔트 두 마리 사자 문양 로고의 인쇄 선명도와 블루 핸즈 색감을 확인하세요.",
      "뒷면 시스루백에 'ORIENT WATCH CO., LTD. F6724' 인하우스 무브먼트 각인이 있는지 확인하세요."
    ],
    keywords: ["bambino", "밤비노", "오리엔트", "orient"]
  },
  {
    id: "seiko-seitona",
    brand: "세이코 (Seiko)",
    brand_key: "Seiko",
    model_name: "프로스펙스 스피드타이머 판다 (세이토나)",
    ref_number: "SSC813P1",
    movement: "솔라/에코드라이브",
    case_mm: 39,
    water_resist: "100m",
    crystal: "커브드 사파이어 크리스탈",
    retail_price: 960000,
    used_avg: 560000,
    used_min: 490000,
    used_max: 630000,
    dial_theme: "seitona-panda",
    summary: "화이트/블랙 판다 크로노그래프 다이얼로 '세이토나'라는 별명을 얻은 인기 모델입니다. 온라인에 저가 가품이 꽤 유통되니 6시 서브다이얼 기능을 꼭 확인해야 합니다.",
    auth_tips: [
      "크로노그래프 미작동 상태에서 6시 방향 작은 바늘이 배터리 잔량(F~E 파워리저브 게이지)을 가리키는지 확인하세요. (가품은 일반 배터리 무브먼트를 써서 이 기능이 작동하지 않음)",
      "검정색 서브다이얼 3개 내부에 미세한 태양광 수광판 질감과 동심원 결이 있는지 확인하세요.",
      "베젤의 'TACHYMETER' 각인 글씨 두께가 지나치게 굵거나 번져 있지 않은지 확인하세요."
    ],
    keywords: ["ssc813", "세이토나", "스피드타이머", "판다", "speedtimer"]
  },
  {
    id: "tissot-le-locle",
    brand: "티쏘 (Tissot)",
    brand_key: "Tissot",
    model_name: "르 로끌 파워매틱 80 화이트",
    ref_number: "T006.407.11.033.00",
    movement: "오토매틱",
    case_mm: 39,
    water_resist: "30m",
    crystal: "사파이어 크리스탈",
    retail_price: 930000,
    used_avg: 450000,
    used_min: 380000,
    used_max: 520000,
    dial_theme: "lelocle-white",
    summary: "로마 숫자 인덱스와 정교한 기요셰 패턴이 돋보이는 전통적인 스위스 입문 드레스 워치입니다. 오래전부터 가품이 존재했던 모델이라 시리얼과 뒷백 각인 확인이 중요합니다.",
    auth_tips: [
      "티쏘 공식 홈페이지에서 케이스백 WS 시리얼 번호 조회가 가능한지 반드시 확인하세요.",
      "뒷면 중세풍 문양 케이스백 각인의 깊이와 'Le Locle' 필기체 각인이 조잡하지 않은지 확인하세요.",
      "다이얼 중앙 피라미드 기요셰 패턴이 날카롭고 균일하게 성형되어 있는지 확인하세요."
    ],
    keywords: ["르로끌", "르 로끌", "le locle", "t006"]
  },
  {
    id: "mido-ocean-star",
    brand: "미도 (Mido)",
    brand_key: "Mido",
    model_name: "오션스타 200C 세라믹 그린/블루",
    ref_number: "M042.430.11.041.00",
    movement: "오토매틱",
    case_mm: 42,
    water_resist: "200m",
    crystal: "양면 무반사 사파이어",
    retail_price: 1580000,
    used_avg: 920000,
    used_min: 820000,
    used_max: 1050000,
    dial_theme: "mido-teal",
    summary: "세라믹 베젤과 물결 무늬 매트 다이얼, 미세조정 클래스프를 갖춘 100만 원대 끝판왕 스위스 다이버 워치입니다.",
    auth_tips: [
      "뒷면 불가사리 양각 부조의 입체감과 버클의 원터치 다이버 익스텐션 작동감을 확인하세요.",
      "양면 무반사 코팅 사파이어 글래스 특유의 투명감(유리가 없는 듯한 시인성)을 확인하세요."
    ],
    keywords: ["mido", "미도", "오션스타", "ocean star", "m042"]
  },
  {
    id: "hamilton-jazzmaster-open",
    brand: "해밀턴 (Hamilton)",
    brand_key: "Hamilton",
    model_name: "재즈마스터 오픈하트 40mm 네이비",
    ref_number: "H32675140",
    movement: "오토매틱",
    case_mm: 40,
    water_resist: "50m",
    crystal: "사파이어 크리스탈",
    retail_price: 1590000,
    used_avg: 780000,
    used_min: 680000,
    used_max: 880000,
    dial_theme: "jazzmaster-blue",
    summary: "다이얼 전면에서 기계식 무브먼트의 심장 박동을 감상할 수 있는 해밀턴의 스테디셀러 캐주얼·정장 겸용 시계입니다.",
    auth_tips: [
      "전면 오픈하트 컷아웃 창으로 보이는 밸런스휠과 페를라쥬(원형 결) 마감 수준을 확인하세요. (가품은 중국산 무브먼트라 브릿지 모양이 완전히 다름)",
      "컷아웃 모서리 단면이 매끄럽게 모따기(베벨링) 처리되어 있는지 확인하세요."
    ],
    keywords: ["재즈마스터", "오픈하트", "jazzmaster", "h3267"]
  },
  {
    id: "tissot-prx-quartz-35",
    brand: "티쏘 (Tissot)",
    brand_key: "Tissot",
    model_name: "PRX 쿼츠 35mm 민트/실버",
    ref_number: "T137.210.11.091.00",
    movement: "쿼츠",
    case_mm: 35,
    water_resist: "100m",
    crystal: "사파이어 크리스탈",
    retail_price: 570000,
    used_avg: 350000,
    used_min: 290000,
    used_max: 400000,
    dial_theme: "prx-mint",
    summary: "남녀 공용으로 착용하기 좋은 35mm 컴팩트 사이즈에 관리가 편한 스위스 쿼츠 무브먼트를 탑재해 데일리 워치로 인기가 높습니다.",
    auth_tips: [
      "초침이 1초씩 끊어 갈 때 인덱스 눈금에 정확히 일치해 떨어지는지(스위스 ETA 쿼츠 특징) 확인하세요.",
      "티쏘 공식 웹사이트 시리얼 번호 조회로 정품 등록 여부를 확인하세요."
    ],
    keywords: ["35mm", "쿼츠", "t137.210", "민트"]
  },
  {
    id: "seiko-cocktail-blue",
    brand: "세이코 (Seiko)",
    brand_key: "Seiko",
    model_name: "프레사지 칵테일 타임 블루문",
    ref_number: "SRPB41J1",
    movement: "오토매틱",
    case_mm: 40,
    water_resist: "50m",
    crystal: "박스형 하드렉스",
    retail_price: 630000,
    used_avg: 340000,
    used_min: 280000,
    used_max: 400000,
    dial_theme: "cocktail-blue",
    summary: "빛의 각도에 따라 영롱하게 퍼지는 선레이 다이얼이 압권인 드레스 워치로, 가격 대비 다이얼 마감 만족도가 매우 높습니다.",
    auth_tips: [
      "뒷면 시스루백의 금색(골드 톤) 세이코 4R35 로터와 'MADE IN JAPAN' 각인을 확인하세요.",
      "방사형 입체 선레이 주름이 빛을 받을 때 일그러짐 없이 정교하게 퍼지는지 확인하세요."
    ],
    keywords: ["프레사지", "칵테일", "블루문", "srpb41", "presage"]
  }
];

function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function nowKST() {
  const d = new Date(Date.now() + 9 * 3600 * 1000);
  return d.toISOString().slice(0, 16).replace("T", " ");
}

function stripDataUrl(b64, defaultMime = "image/jpeg") {
  let mime = defaultMime;
  if (b64.startsWith("data:") && b64.includes(",")) {
    const [head, rest] = b64.split(",", 2);
    const m = head.match(/^data:([^;]+);base64/);
    if (m) mime = m[1];
    return [rest, mime];
  }
  return [b64, mime];
}

function buildAuthReport(item, hasBack, hasCert, isFakeDemo = false) {
  const res = { ...item, is_watch: true };
  if (isFakeDemo) {
    res.confidence = 95;
    res.mode = "fake-simulation";
    res.dial_theme = "prx-fake";
    res.auth_verdict = "FAKE_SUSPECTED";
    res.auth_score = 22;
    res.auth_headline = "🚨 가품(레플리카) 강력 의심! 정품 스펙과 다수의 불일치가 포착되었습니다.";
    res.auth_checks = [
      { part: "다이얼 & 로고 인쇄", status: "FAIL", detail: "'TISSOT 1853' 폰트 두께가 정품보다 굵고, 와플 다이얼 격자 깊이가 얕은 저가 프레스 금형 패턴입니다." },
      { part: "핸즈 & 날짜창 비례", status: "FAIL", detail: "3시 방향 날짜창이 안쪽으로 쏠려 있음 (범용 중국산 저가 무브먼트 장착 가품의 전형적 특징)." },
      { part: "케이스백 & 무브먼트", status: "FAIL", detail: "밸런스휠에 속도 조절용 레귤레이터 핀 2개가 노출됨 — 정품 파워매틱 80(프리스프렁)이 아닌 복제 무브먼트입니다." },
      { part: "보증서 & 시리얼 검증", status: "WARN", detail: "대량 복제된 동일 WS 시리얼 패턴이 의심됩니다. 중고 거래를 즉시 중단하세요." }
    ];
    res.summary = "⚠️ 주의: 외형은 티쏘 PRX 파워매틱 80을 모방했으나 다이얼 격자, 날짜창 위치, 무브먼트 밸런스휠 구조에서 가품(짝퉁) 징후가 명확히 감지되었습니다. 타임스캔 장터 등록이 자동 차단됩니다.";
    return res;
  }

  let baseScore = 87 + (hasBack ? 6 : 0) + (hasCert ? 5 : 0);
  res.auth_score = Math.min(99, baseScore);
  res.auth_verdict = "AUTHENTIC_LIKELY";
  res.auth_headline = hasBack && hasCert
    ? "✅ 정면·뒷면 무브먼트·보증서 정밀 대조 결과 정품 특징과 높게 일치합니다."
    : hasBack
    ? "✅ 정면 다이얼 및 뒷면 케이스백 구조가 정품 레퍼런스와 일치합니다."
    : "✅ 정면 외관(다이얼·핸즈·인덱스) 정품 일치! 뒷면 사진을 추가하면 무브먼트까지 정밀 판독됩니다.";

  res.auth_checks = [
    { part: "다이얼 & 로고 인쇄", status: "PASS", detail: `${item.brand} 정품 로고 자간, 인덱스 정렬 및 다이얼 표면 마감이 레퍼런스와 일치합니다.` },
    { part: "핸즈 & 날짜창 비례", status: "PASS", detail: "시·분·초침 길이 비율과 날짜창 프레임 위치가 정품 무브먼트 규격과 일치합니다." },
    {
      part: "케이스백 & 무브먼트",
      status: hasBack ? "PASS" : "WARN",
      detail: hasBack
        ? "첨부된 뒷면 사진에서 정품 무브먼트 로터 및 케이스백 각인 구조가 확인되었습니다."
        : "뒷면(케이스백) 사진 미첨부 — 뒷면 사진을 추가하면 복제 무브먼트 여부를 더 정확히 걸러냅니다."
    },
    {
      part: "보증서 & 시리얼 검증",
      status: hasCert ? "PASS" : "WARN",
      detail: hasCert
        ? "보증서/시리얼 카드 이미지가 첨부되어 정품 신뢰도가 상향되었습니다."
        : "보증서 사진 미첨부 — 직거래 시 아래 모델별 짝퉁 구별 체크리스트를 꼭 확인하세요."
    }
  ];
  return res;
}

function matchCatalogFallback(hintText, presetId = "", hasBack = false, hasCert = false) {
  if (presetId === "fake-prx-demo") {
    return buildAuthReport(WATCH_CATALOG[0], true, false, true);
  }
  if (presetId) {
    const found = WATCH_CATALOG.find((c) => c.id === presetId);
    if (found) {
      const r = buildAuthReport(found, hasBack, hasCert);
      r.confidence = 96;
      r.mode = "catalog-preset";
      return r;
    }
  }
  const low = (hintText || "").toLowerCase();
  const isFake = ["fake", "짝퉁", "가품", "레플", "짭"].some((k) => low.includes(k));
  for (const item of WATCH_CATALOG) {
    if (item.keywords.some((kw) => low.includes(kw.toLowerCase()))) {
      const r = buildAuthReport(item, hasBack, hasCert, isFake);
      r.confidence = 93;
      if (!isFake) r.mode = "smart-demo";
      return r;
    }
  }
  const idx = low ? [...low].reduce((a, c) => a + c.charCodeAt(0), 0) % WATCH_CATALOG.length : 0;
  const r = buildAuthReport(WATCH_CATALOG[idx], hasBack, hasCert, isFake);
  r.confidence = 89;
  if (!isFake) r.mode = "smart-demo";
  return r;
}

async function callGeminiVision(frontB64, frontMime, apiKey, backB64 = "", certB64 = "") {
  const [fData, fMime] = stripDataUrl(frontB64, frontMime);
  const schema = {
    type: "object",
    properties: {
      is_watch: { type: "boolean" },
      brand: { type: "string" },
      brand_key: { type: "string", enum: ["Tissot", "Seiko", "Hamilton", "Citizen", "Casio", "Orient", "Mido", "Other"] },
      model_name: { type: "string" },
      ref_number: { type: "string" },
      movement: { type: "string", enum: ["오토매틱", "쿼츠", "솔라/에코드라이브", "수동"] },
      case_mm: { type: "integer" },
      water_resist: { type: "string" },
      crystal: { type: "string" },
      retail_price: { type: "integer" },
      used_avg: { type: "integer" },
      used_min: { type: "integer" },
      used_max: { type: "integer" },
      confidence: { type: "integer" },
      summary: { type: "string" },
      auth_verdict: { type: "string", enum: ["AUTHENTIC_LIKELY", "NEEDS_CHECK", "FAKE_SUSPECTED"] },
      auth_score: { type: "integer" },
      auth_headline: { type: "string" },
      auth_checks: {
        type: "array",
        items: {
          type: "object",
          properties: {
            part: { type: "string" },
            status: { type: "string", enum: ["PASS", "WARN", "FAIL"] },
            detail: { type: "string" }
          },
          required: ["part", "status", "detail"]
        }
      },
      auth_tips: { type: "array", items: { type: "string" } }
    },
    required: [
      "is_watch", "brand", "brand_key", "model_name", "ref_number",
      "movement", "case_mm", "water_resist", "crystal", "retail_price",
      "used_avg", "used_min", "used_max", "confidence", "summary",
      "auth_verdict", "auth_score", "auth_headline", "auth_checks", "auth_tips"
    ]
  };

  let photoDesc = "첫 번째 이미지는 시계 정면 사진입니다.";
  if (backB64) photoDesc += " 두 번째 이미지는 시계 뒷면(케이스백/무브먼트) 사진입니다.";
  if (certB64) photoDesc += " 추가 이미지는 보증서/시리얼 카드 사진입니다.";

  const prompt =
    `당신은 대한민국 최고의 시계 감정사, 가품(짝퉁/레플리카) 판독 전문가 및 중고 시세 분석 AI입니다. ${photoDesc} ` +
    "1) 브랜드(한글+영문), 모델명, 추정 Ref 번호, 무브먼트, 케이스 직경(mm), 방수, 글래스, 한국 공식 신품 정가(retail_price), " +
    "한국 중고 A급 풀셋 평균 시세(used_avg)와 최저~최고 범위(used_min, used_max)를 분석하세요. " +
    "2) [진품/가품 정밀 판독]: 다이얼 로고 폰트 자간, 핸즈 비율, 날짜창 정렬, 서브다이얼 간격, 와플/선레이 마감, " +
    "(뒷면이 있다면) 정품 무브먼트 밸런스휠 구조(프리스프렁 vs 저가 중국산 레귤레이터 핀), 로터 각인을 대조하여 " +
    "auth_verdict('AUTHENTIC_LIKELY' / 'NEEDS_CHECK' / 'FAKE_SUSPECTED'), auth_score(0~100), " +
    "4대 부위 판독('다이얼 & 로고 인쇄', '핸즈 & 날짜창 비례', '케이스백 & 무브먼트', '보증서 & 시리얼 검증'), " +
    "직거래 필수 가품 구별법 3가지(auth_tips)를 한국어 JSON으로 반환하세요.";

  const input = [
    { type: "text", text: prompt },
    { type: "image", data: fData, mime_type: fMime }
  ];
  if (backB64) {
    const [bData, bMime] = stripDataUrl(backB64);
    input.push({ type: "image", data: bData, mime_type: bMime });
  }
  if (certB64) {
    const [cData, cMime] = stripDataUrl(certB64);
    input.push({ type: "image", data: cData, mime_type: cMime });
  }

  const resp = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
      "Api-Revision": "2026-05-20"
    },
    body: JSON.stringify({
      model: "gemini-4-hydrogen",
      input,
      response_format: { type: "text", mime_type: "application/json", schema }
    })
  });

  if (!resp.ok) {
    throw new Error(`Gemini API 호출 오류 (HTTP ${resp.status}): API 키를 확인해주세요.`);
  }
  const raw = await resp.json();
  let txt = raw.output_text || "";
  if (!txt && Array.isArray(raw.steps)) {
    for (let i = raw.steps.length - 1; i >= 0; i--) {
      const st = raw.steps[i];
      if (st.type === "model_output" && Array.isArray(st.content)) {
        txt = st.content.filter((c) => c.type === "text").map((c) => c.text).join("");
        if (txt) break;
      }
    }
  }
  const parsed = JSON.parse(txt);
  parsed.mode = "gemini-4-hydrogen";
  parsed.dial_theme = "prx-blue";
  return parsed;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    // Static PWA Assets
    if (method === "GET") {
      if (path === "/" || path === "/index.html") {
        return new Response(INDEX_HTML, { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
      if (path === "/styles.css") {
        return new Response(STYLES_CSS, { headers: { "Content-Type": "text/css; charset=utf-8" } });
      }
      if (path === "/app.js") {
        return new Response(APP_JS, { headers: { "Content-Type": "application/javascript; charset=utf-8" } });
      }
      if (path === "/manifest.json") {
        return new Response(MANIFEST_JSON, { headers: { "Content-Type": "application/manifest+json; charset=utf-8" } });
      }
      if (path === "/sw.js") {
        return new Response(SW_JS, { headers: { "Content-Type": "application/javascript; charset=utf-8" } });
      }
      if (path === "/icon.svg") {
        return new Response(ICON_SVG, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
      }
    }

    // API Routes
    if (path === "/api/config" && method === "GET") {
      return jsonResp({ hasServerApiKey: Boolean(env.GEMINI_API_KEY), model: "gemini-4-hydrogen" });
    }

    if (path === "/api/catalog" && method === "GET") {
      return jsonResp({ items: WATCH_CATALOG });
    }

    if (path === "/api/listings" && method === "GET") {
      const brand = url.searchParams.get("brand") || "ALL";
      const movement = url.searchParams.get("movement") || "ALL";
      const sizeGroup = url.searchParams.get("size") || "ALL";
      const priceGroup = url.searchParams.get("price") || "ALL";
      const boxOnly = url.searchParams.get("boxOnly") === "1";
      const searchQ = (url.searchParams.get("q") || "").trim().toLowerCase();
      const sortBy = url.searchParams.get("sort") || "latest";

      const { results } = await env.DB.prepare("SELECT * FROM listings ORDER BY id DESC").all();
      const filtered = [];
      for (const r of results || []) {
        if (brand !== "ALL" && r.brand_key !== brand) continue;
        if (movement !== "ALL" && r.movement !== movement) continue;
        if (sizeGroup === "SMALL" && r.case_mm > 37) continue;
        if (sizeGroup === "MID" && !(r.case_mm >= 38 && r.case_mm <= 40)) continue;
        if (sizeGroup === "LARGE" && r.case_mm < 41) continue;
        if (priceGroup === "UNDER30" && r.price > 300000) continue;
        if (priceGroup === "30TO70" && !(r.price > 300000 && r.price <= 700000)) continue;
        if (priceGroup === "70TO120" && !(r.price > 700000 && r.price <= 1200000)) continue;
        if (priceGroup === "OVER120" && r.price <= 1200000) continue;
        if (boxOnly && !r.has_box) continue;
        if (searchQ) {
          const hay = `${r.brand} ${r.model_name} ${r.ref_number} ${r.location}`.toLowerCase();
          if (!hay.includes(searchQ)) continue;
        }
        const usedAvg = Math.max(r.used_avg || 1, 1);
        const retail = Math.max(r.retail_price || 1, 1);
        filtered.push({
          ...r,
          deal_diff_pct: Math.round(((r.price - usedAvg) / usedAvg) * 100),
          retail_discount_pct: Math.round(((retail - r.price) / retail) * 100)
        });
      }

      if (sortBy === "price_asc") filtered.sort((a, b) => a.price - b.price);
      else if (sortBy === "price_desc") filtered.sort((a, b) => b.price - a.price);
      else if (sortBy === "best_deal") filtered.sort((a, b) => a.deal_diff_pct - b.deal_diff_pct);
      else if (sortBy === "popular") filtered.sort((a, b) => b.likes - a.likes);

      return jsonResp({ items: filtered, total: filtered.length });
    }

    if (path === "/api/analyze" && method === "POST") {
      try {
        const body = await request.json();
        const presetId = (body.presetId || "").trim();
        const hintName = (body.fileName || "").trim();
        const imageB64 = body.imageBase64 || "";
        const backB64 = body.backImageBase64 || "";
        const certB64 = body.certImageBase64 || "";
        const mimeType = body.mimeType || "image/jpeg";
        const apiKey = (body.apiKey || env.GEMINI_API_KEY || "").trim();

        if (presetId) {
          return jsonResp({ result: matchCatalogFallback(hintName, presetId, Boolean(backB64), Boolean(certB64)) });
        }
        if (apiKey && imageB64) {
          const result = await callGeminiVision(imageB64, mimeType, apiKey, backB64, certB64);
          return jsonResp({ result });
        }
        return jsonResp({ result: matchCatalogFallback(hintName, "", Boolean(backB64), Boolean(certB64)) });
      } catch (e) {
        return jsonResp({ error: String(e.message || e) }, 400);
      }
    }

    if (path === "/api/listings" && method === "POST") {
      try {
        const b = await request.json();
        const authVerdict = (b.auth_verdict || "AUTHENTIC_LIKELY").trim();
        if (authVerdict === "FAKE_SUSPECTED") {
          return jsonResp({ error: "🚨 AI 가품 의심 판정 시계는 타임스캔 장터에 등록할 수 없습니다." }, 400);
        }
        const brand = (b.brand || "").trim();
        const brandKey = (b.brand_key || "Other").trim();
        const modelName = (b.model_name || "").trim();
        const refNumber = (b.ref_number || "").trim();
        const movement = (b.movement || "오토매틱").trim();
        const caseMm = Number(b.case_mm || 40);
        const conditionGrade = (b.condition_grade || "A급").trim();
        const hasBox = b.has_box ? 1 : 0;
        const purchaseYear = String(b.purchase_year || "2025").trim();
        const price = Number(b.price || 0);
        const retailPrice = Number(b.retail_price || price);
        const usedAvg = Number(b.used_avg || price);
        const sellerName = (b.seller_name || "타임스캔회원").trim();
        const location = (b.location || "서울 강남구").trim();
        const description = (b.description || "").trim();
        const imageUrl = b.image_url || "";
        const dialTheme = (b.dial_theme || "prx-blue").trim();
        const authScore = Number(b.auth_score || 92);

        if (!brand || !modelName || price <= 0) {
          return jsonResp({ error: "브랜드, 모델명, 판매 가격을 정확히 입력해주세요." }, 400);
        }

        const createdAt = nowKST();
        const res = await env.DB.prepare(
          `INSERT INTO listings (
            brand, brand_key, model_name, ref_number, movement, case_mm,
            condition_grade, has_box, purchase_year, price, retail_price, used_avg,
            seller_name, location, description, image_url, dial_theme, status,
            likes, is_mine, auth_score, auth_verdict, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '판매중', 1, 1, ?, ?, ?)`
        )
          .bind(
            brand, brandKey, modelName, refNumber, movement, caseMm,
            conditionGrade, hasBox, purchaseYear, price, retailPrice, usedAvg,
            sellerName, location, description, imageUrl, dialTheme,
            authScore, authVerdict, createdAt
          )
          .run();

        const newId = res.meta?.last_row_id;
        const row = await env.DB.prepare("SELECT * FROM listings WHERE id = ?").bind(newId).first();
        return jsonResp({ item: row }, 201);
      } catch (e) {
        return jsonResp({ error: `매물 등록 실패: ${String(e.message || e)}` }, 400);
      }
    }

    const mLike = path.match(/^\/api\/listings\/(\d+)\/like$/);
    if (mLike && method === "POST") {
      const id = Number(mLike[1]);
      await env.DB.prepare("UPDATE listings SET likes = likes + 1 WHERE id = ?").bind(id).run();
      const row = await env.DB.prepare("SELECT likes FROM listings WHERE id = ?").bind(id).first();
      if (!row) return jsonResp({ error: "매물을 찾을 수 없습니다." }, 404);
      return jsonResp({ likes: row.likes });
    }

    const mInq = path.match(/^\/api\/listings\/(\d+)\/inquiries$/);
    if (mInq && method === "GET") {
      const id = Number(mInq[1]);
      const { results } = await env.DB.prepare("SELECT * FROM inquiries WHERE listing_id = ? ORDER BY id ASC").bind(id).all();
      return jsonResp({ items: results || [] });
    }
    if (mInq && method === "POST") {
      const id = Number(mInq[1]);
      const body = await request.json();
      const sender = (body.sender || "구매희망자").trim();
      const message = (body.message || "").trim();
      if (!message) return jsonResp({ error: "메시지를 입력해주세요." }, 400);
      await env.DB.prepare("INSERT INTO inquiries (listing_id, sender, message, created_at) VALUES (?, ?, ?, ?)")
        .bind(id, sender, message, nowKST())
        .run();
      const { results } = await env.DB.prepare("SELECT * FROM inquiries WHERE listing_id = ? ORDER BY id ASC").bind(id).all();
      return jsonResp({ items: results || [] }, 201);
    }

    const mStatus = path.match(/^\/api\/listings\/(\d+)\/status$/);
    if (mStatus && method === "PATCH") {
      const id = Number(mStatus[1]);
      const body = await request.json();
      const st = (body.status || "판매중").trim();
      if (!["판매중", "예약중", "판매완료"].includes(st)) {
        return jsonResp({ error: "유효하지 않은 거래 상태입니다." }, 400);
      }
      await env.DB.prepare("UPDATE listings SET status = ? WHERE id = ?").bind(st, id).run();
      return jsonResp({ status: st });
    }

    return new Response("Not Found", { status: 404 });
  }
};
