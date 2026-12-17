import json
import mimetypes
import os
import re
import sqlite3
import urllib.error
import urllib.request
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "timescan.db")
PORT = int(os.environ.get("PORT", "8000"))

mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("application/manifest+json", ".json")

WATCH_CATALOG = [
    {
        "id": "tissot-prx-80",
        "brand": "티쏘 (Tissot)",
        "brand_key": "Tissot",
        "model_name": "PRX 파워매틱 80 아이스블루/네이비",
        "ref_number": "T137.407.11.041.00",
        "movement": "오토매틱",
        "case_mm": 40,
        "water_resist": "100m",
        "crystal": "사파이어 크리스탈",
        "retail_price": 1050000,
        "used_avg": 640000,
        "used_min": 550000,
        "used_max": 730000,
        "dial_theme": "prx-blue",
        "summary": "와플 패턴 다이얼과 일체형 브레이슬릿으로 중저가 스포츠 워치 열풍을 일으킨 베스트셀러입니다. 인기 모델인 만큼 알리발 가품이 유통되니 뒷면 무브먼트 확인이 필수입니다.",
        "auth_tips": [
            "티쏘 공식 홈페이지에서 뒷면 9자리 시리얼 번호(WS로 시작) 정품 등록 조회가 되는지 확인하세요.",
            "시스루백(뒷면 유리) 안쪽 밸런스휠에 속도 조절용 핀(레귤레이터) 2개가 보이면 100% 가품입니다. (정품 파워매틱 80은 핀이 없는 프리스프렁 구조)",
            "3시 방향 날짜창 숫자가 정중앙에 위치하는지, 와플 격자 테두리가 정교한지 확인하세요."
        ],
        "keywords": ["prx", "티쏘", "tissot", "t137", "파워매틱"],
    },
    {
        "id": "hamilton-murph-38",
        "brand": "해밀턴 (Hamilton)",
        "brand_key": "Hamilton",
        "model_name": "카키 필드 머피 오토 38mm",
        "ref_number": "H70405730",
        "movement": "오토매틱",
        "case_mm": 38,
        "water_resist": "100m",
        "crystal": "사파이어 크리스탈",
        "retail_price": 1380000,
        "used_avg": 890000,
        "used_min": 790000,
        "used_max": 980000,
        "dial_theme": "murph-black",
        "summary": "영화 '인터스텔라' 머피 시계의 38mm 컴팩트 버전입니다. 한국인 손목에 가장 잘 맞는 황금 사이즈로 중고 감가 방어율이 중저가 시계 중 최상위권입니다.",
        "auth_tips": [
            "뒷면 시스루백을 통해 보이는 H-10 무브먼트 로터의 해밀턴 H 로고 타공과 프리스프렁 밸런스휠 구조를 확인하세요.",
            "성당형 핸즈(시침·분침)의 빈티지 베이지 루미노바 야광 도료 마감이 매끄러운지 확인하세요.",
            "스와치그룹 코리아 정식 스탬핑 보증서 또는 면세점 구매 영수증 유무를 체크하세요."
        ],
        "keywords": ["murph", "머피", "해밀턴", "hamilton", "카키", "khaki", "h70405730"],
    },
    {
        "id": "seiko-5-gmt",
        "brand": "세이코 (Seiko)",
        "brand_key": "Seiko",
        "model_name": "세이코 5 스포츠 GMT 블루베리",
        "ref_number": "SSK003K1",
        "movement": "오토매틱",
        "case_mm": 42,
        "water_resist": "100m",
        "crystal": "하드렉스 글래스",
        "retail_price": 670000,
        "used_avg": 390000,
        "used_min": 330000,
        "used_max": 450000,
        "dial_theme": "seiko-gmt",
        "summary": "쥬빌리 스타일 브레이슬릿과 투톤 GMT 베젤을 갖춘 입문용 기계식 GMT 시계입니다. 가성비가 뛰어나 입문자 거래량이 매우 높습니다.",
        "auth_tips": [
            "용두를 1단 당겨 돌렸을 때 주황색/빨간색 GMT 바늘만 독립적으로 1시간 단위로 움직이는지 확인하세요.",
            "뒷면 유리 안쪽 무브먼트 로터에 'SEIKO TIME CORP. 4R34A TWENTY-FOUR JEWELS' 각인을 확인하세요.",
            "3시 방향 사이클롭스(날짜 확대경) 배율이 선명하고 비뚤어지지 않았는지 확인하세요."
        ],
        "keywords": ["ssk003", "gmt", "세이코5", "seiko", "세이코", "블루베리"],
    },
    {
        "id": "citizen-tsuyosa",
        "brand": "시티즌 (Citizen)",
        "brand_key": "Citizen",
        "model_name": "츠요사(Tsuyosa) 오토매틱 옐로우/티파니",
        "ref_number": "NJ0150-81Z",
        "movement": "오토매틱",
        "case_mm": 40,
        "water_resist": "50m",
        "crystal": "사파이어 크리스탈",
        "retail_price": 550000,
        "used_avg": 310000,
        "used_min": 260000,
        "used_max": 360000,
        "dial_theme": "tsuyosa-yellow",
        "summary": "화사한 컬러 다이얼과 사파이어 글래스, 프레지던트 스타일 브레이슬릿을 갖춰 30만 원대 중고 오토매틱 입문용으로 인기가 높습니다.",
        "auth_tips": [
            "4시 방향에 반매립된 용두(크라운) 위치와 조작감을 확인하세요.",
            "뒷면 시스루백의 시티즌 인하우스 Cal.8210 금장/은장 무브먼트 각인을 확인하세요.",
            "다이얼 6시 방향 미세한 모델 코드 인쇄가 선명한지 확대해서 확인하세요."
        ],
        "keywords": ["tsuyosa", "츠요사", "시티즌", "citizen", "nj0150"],
    },
    {
        "id": "gshock-gmb2100",
        "brand": "카시오 지샥 (Casio G-Shock)",
        "brand_key": "Casio",
        "model_name": "지샥 풀메탈 카시옥 실버",
        "ref_number": "GM-B2100D-1ADR",
        "movement": "솔라/에코드라이브",
        "case_mm": 44,
        "water_resist": "200m",
        "crystal": "미네랄 글래스",
        "retail_price": 770000,
        "used_avg": 430000,
        "used_min": 370000,
        "used_max": 490000,
        "dial_theme": "gshock-metal",
        "summary": "팔각형 베젤 디자인으로 '카시옥'이라 불리는 모델의 풀 스테인리스 스틸 버전입니다. 지샥 가품이 많으나 블루투스 앱 연동으로 100% 감별 가능합니다.",
        "auth_tips": [
            "스마트폰 공식 'CASIO WATCHES' 앱과 블루투스 페어링이 되면 100% 정품입니다. (가품은 블루투스 연결 불가)",
            "정품 풀메탈 GM-B2100 뒷판은 원형으로 돌려 여는 '스크류백' 구조입니다. 나사 4개로 고정된 얇은 철판이면 가품 또는 개조품입니다.",
            "9시 방향 모드 서브다이얼 바늘 끝 마감과 디지털 액정 폰트 선명도를 확인하세요."
        ],
        "keywords": ["g-shock", "gshock", "지샥", "카시오", "casio", "2100", "카시옥"],
    },
    {
        "id": "orient-bambino-38",
        "brand": "오리엔트 (Orient)",
        "brand_key": "Orient",
        "model_name": "밤비노 38mm 스몰세컨드/크림 다이얼",
        "ref_number": "RA-AC0M04Y",
        "movement": "오토매틱",
        "case_mm": 38,
        "water_resist": "30m",
        "crystal": "돔형 미네랄 글래스",
        "retail_price": 380000,
        "used_avg": 220000,
        "used_min": 180000,
        "used_max": 260000,
        "dial_theme": "bambino-cream",
        "summary": "돔 글래스와 크림색 빈티지 다이얼이 매력적인 가성비 최고의 정장용 드레스 워치입니다. 사회초년생 예복 시계로 수요가 꾸준합니다.",
        "auth_tips": [
            "오리엔트 두 마리 사자 문양 로고의 인쇄 선명도와 블루 핸즈 색감을 확인하세요.",
            "뒷면 시스루백에 'ORIENT WATCH CO., LTD. F6724' 인하우스 무브먼트 각인이 있는지 확인하세요."
        ],
        "keywords": ["bambino", "밤비노", "오리엔트", "orient"],
    },
    {
        "id": "seiko-seitona",
        "brand": "세이코 (Seiko)",
        "brand_key": "Seiko",
        "model_name": "프로스펙스 스피드타이머 판다 (세이토나)",
        "ref_number": "SSC813P1",
        "movement": "솔라/에코드라이브",
        "case_mm": 39,
        "water_resist": "100m",
        "crystal": "커브드 사파이어 크리스탈",
        "retail_price": 960000,
        "used_avg": 560000,
        "used_min": 490000,
        "used_max": 630000,
        "dial_theme": "seitona-panda",
        "summary": "화이트/블랙 판다 크로노그래프 다이얼로 '세이토나'라는 별명을 얻은 인기 모델입니다. 온라인에 저가 가품이 꽤 유통되니 6시 서브다이얼 기능을 꼭 확인해야 합니다.",
        "auth_tips": [
            "크로노그래프 미작동 상태에서 6시 방향 작은 바늘이 배터리 잔량(F~E 파워리저브 게이지)을 가리키는지 확인하세요. (가품은 일반 배터리 무브먼트를 써서 이 기능이 작동하지 않음)",
            "검정색 서브다이얼 3개 내부에 미세한 태양광 수광판 질감과 동심원 결이 있는지 확인하세요.",
            "베젤의 'TACHYMETER' 각인 글씨 두께가 지나치게 굵거나 번져 있지 않은지 확인하세요."
        ],
        "keywords": ["ssc813", "세이토나", "스피드타이머", "판다", "speedtimer"],
    },
    {
        "id": "tissot-le-locle",
        "brand": "티쏘 (Tissot)",
        "brand_key": "Tissot",
        "model_name": "르 로끌 파워매틱 80 화이트",
        "ref_number": "T006.407.11.033.00",
        "movement": "오토매틱",
        "case_mm": 39,
        "water_resist": "30m",
        "crystal": "사파이어 크리스탈",
        "retail_price": 930000,
        "used_avg": 450000,
        "used_min": 380000,
        "used_max": 520000,
        "dial_theme": "lelocle-white",
        "summary": "로마 숫자 인덱스와 정교한 기요셰 패턴이 돋보이는 전통적인 스위스 입문 드레스 워치입니다. 오래전부터 가품이 존재했던 모델이라 시리얼과 뒷백 각인 확인이 중요합니다.",
        "auth_tips": [
            "티쏘 공식 홈페이지에서 케이스백 WS 시리얼 번호 조회가 가능한지 반드시 확인하세요.",
            "뒷면 중세풍 문양 케이스백 각인의 깊이와 'Le Locle' 필기체 각인이 조잡하지 않은지 확인하세요.",
            "다이얼 중앙 피라미드 기요셰 패턴이 날카롭고 균일하게 성형되어 있는지 확인하세요."
        ],
        "keywords": ["르로끌", "르 로끌", "le locle", "t006"],
    },
    {
        "id": "mido-ocean-star",
        "brand": "미도 (Mido)",
        "brand_key": "Mido",
        "model_name": "오션스타 200C 세라믹 그린/블루",
        "ref_number": "M042.430.11.041.00",
        "movement": "오토매틱",
        "case_mm": 42,
        "water_resist": "200m",
        "crystal": "양면 무반사 사파이어",
        "retail_price": 1580000,
        "used_avg": 920000,
        "used_min": 820000,
        "used_max": 1050000,
        "dial_theme": "mido-teal",
        "summary": "세라믹 베젤과 물결 무늬 매트 다이얼, 미세조정 클래스프를 갖춘 100만 원대 끝판왕 스위스 다이버 워치입니다.",
        "auth_tips": [
            "뒷면 불가사리 양각 부조의 입체감과 버클의 원터치 다이버 익스텐션 작동감을 확인하세요.",
            "양면 무반사 코팅 사파이어 글래스 특유의 투명감(유리가 없는 듯한 시인성)을 확인하세요."
        ],
        "keywords": ["mido", "미도", "오션스타", "ocean star", "m042"],
    },
    {
        "id": "hamilton-jazzmaster-open",
        "brand": "해밀턴 (Hamilton)",
        "brand_key": "Hamilton",
        "model_name": "재즈마스터 오픈하트 40mm 네이비",
        "ref_number": "H32675140",
        "movement": "오토매틱",
        "case_mm": 40,
        "water_resist": "50m",
        "crystal": "사파이어 크리스탈",
        "retail_price": 1590000,
        "used_avg": 780000,
        "used_min": 680000,
        "used_max": 880000,
        "dial_theme": "jazzmaster-blue",
        "summary": "다이얼 전면에서 기계식 무브먼트의 심장 박동을 감상할 수 있는 해밀턴의 스테디셀러 캐주얼·정장 겸용 시계입니다.",
        "auth_tips": [
            "전면 오픈하트 컷아웃 창으로 보이는 밸런스휠과 페를라쥬(원형 결) 마감 수준을 확인하세요. (가품은 중국산 무브먼트라 브릿지 모양이 완전히 다름)",
            "컷아웃 모서리 단면이 매끄럽게 모따기(베벨링) 처리되어 있는지 확인하세요."
        ],
        "keywords": ["재즈마스터", "오픈하트", "jazzmaster", "h3267"],
    },
    {
        "id": "tissot-prx-quartz-35",
        "brand": "티쏘 (Tissot)",
        "brand_key": "Tissot",
        "model_name": "PRX 쿼츠 35mm 민트/실버",
        "ref_number": "T137.210.11.091.00",
        "movement": "쿼츠",
        "case_mm": 35,
        "water_resist": "100m",
        "crystal": "사파이어 크리스탈",
        "retail_price": 570000,
        "used_avg": 350000,
        "used_min": 290000,
        "used_max": 400000,
        "dial_theme": "prx-mint",
        "summary": "남녀 공용으로 착용하기 좋은 35mm 컴팩트 사이즈에 관리가 편한 스위스 쿼츠 무브먼트를 탑재해 데일리 워치로 인기가 높습니다.",
        "auth_tips": [
            "초침이 1초씩 끊어 갈 때 인덱스 눈금에 정확히 일치해 떨어지는지(스위스 ETA 쿼츠 특징) 확인하세요.",
            "티쏘 공식 웹사이트 시리얼 번호 조회로 정품 등록 여부를 확인하세요."
        ],
        "keywords": ["35mm", "쿼츠", "t137.210", "민트"],
    },
    {
        "id": "seiko-cocktail-blue",
        "brand": "세이코 (Seiko)",
        "brand_key": "Seiko",
        "model_name": "프레사지 칵테일 타임 블루문",
        "ref_number": "SRPB41J1",
        "movement": "오토매틱",
        "case_mm": 40,
        "water_resist": "50m",
        "crystal": "박스형 하드렉스",
        "retail_price": 630000,
        "used_avg": 340000,
        "used_min": 280000,
        "used_max": 400000,
        "dial_theme": "cocktail-blue",
        "summary": "빛의 각도에 따라 영롱하게 퍼지는 선레이 다이얼이 압권인 드레스 워치로, 가격 대비 다이얼 마감 만족도가 매우 높습니다.",
        "auth_tips": [
            "뒷면 시스루백의 금색(골드 톤) 세이코 4R35 로터와 'MADE IN JAPAN' 각인을 확인하세요.",
            "방사형 입체 선레이 주름이 빛을 받을 때 일그러짐 없이 정교하게 퍼지는지 확인하세요."
        ],
        "keywords": ["프레사지", "칵테일", "블루문", "srpb41", "presage"],
    },
]


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS listings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            brand TEXT NOT NULL,
            brand_key TEXT NOT NULL,
            model_name TEXT NOT NULL,
            ref_number TEXT DEFAULT '',
            movement TEXT NOT NULL,
            case_mm INTEGER NOT NULL,
            condition_grade TEXT NOT NULL,
            has_box INTEGER NOT NULL DEFAULT 1,
            purchase_year TEXT DEFAULT '2025',
            price INTEGER NOT NULL,
            retail_price INTEGER NOT NULL,
            used_avg INTEGER NOT NULL,
            seller_name TEXT NOT NULL,
            location TEXT NOT NULL,
            description TEXT NOT NULL,
            image_url TEXT DEFAULT '',
            dial_theme TEXT DEFAULT 'prx-blue',
            status TEXT NOT NULL DEFAULT '판매중',
            likes INTEGER NOT NULL DEFAULT 0,
            is_mine INTEGER NOT NULL DEFAULT 0,
            auth_score INTEGER NOT NULL DEFAULT 95,
            auth_verdict TEXT NOT NULL DEFAULT 'AUTHENTIC_LIKELY',
            created_at TEXT NOT NULL
        )
        """
    )

    # Safe schema upgrade if table already existed from earlier version
    existing_cols = {r["name"] for r in cur.execute("PRAGMA table_info(listings)").fetchall()}
    if "auth_score" not in existing_cols:
        cur.execute("ALTER TABLE listings ADD COLUMN auth_score INTEGER NOT NULL DEFAULT 95")
    if "auth_verdict" not in existing_cols:
        cur.execute("ALTER TABLE listings ADD COLUMN auth_verdict TEXT NOT NULL DEFAULT 'AUTHENTIC_LIKELY'")

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS inquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            listing_id INTEGER NOT NULL,
            sender TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )

    cur.execute("SELECT COUNT(*) AS cnt FROM listings")
    if cur.fetchone()["cnt"] == 0:
        seed_listings = [
            (
                "티쏘 (Tissot)", "Tissot", "PRX 파워매틱 80 네이비 블루", "T137.407.11.041.00",
                "오토매틱", 40, "A급", 1, "2025", 610000, 1050000, 640000,
                "판교시계러버", "성남 분당구",
                "백화점 정품 풀박스(여분 코, 보증서 모두 포함)입니다. 티쏘 공홈 시리얼 등록 확인 가능하며 일오차 +3초 내외로 컨디션 최상입니다.",
                "", "prx-blue", "판매중", 14, 0, 97, "AUTHENTIC_LIKELY", "2026-12-17 11:20",
            ),
            (
                "해밀턴 (Hamilton)", "Hamilton", "카키 필드 머피 오토 38mm", "H70405730",
                "오토매틱", 38, "S급", 1, "2026", 870000, 1380000, 890000,
                "인터스텔라팬", "서울 강남구",
                "올해 초 면세점 구매 후 실착 5회 미만입니다. 순정 가죽 스트랩 주름도 거의 없는 S급 풀셋입니다.",
                "", "murph-black", "판매중", 23, 0, 98, "AUTHENTIC_LIKELY", "2026-12-17 10:45",
            ),
            (
                "세이코 (Seiko)", "Seiko", "세이코 5 스포츠 GMT 블루베리", "SSK003K1",
                "오토매틱", 42, "A급", 1, "2024", 350000, 670000, 390000,
                "홍대기계식", "서울 마포구",
                "기변으로 인해 시세보다 저렴하게 급처합니다. 박스, 보증서, 여분코 다 있으며 베젤과 글래스 깨끗합니다.",
                "", "seiko-gmt", "판매중", 19, 0, 94, "AUTHENTIC_LIKELY", "2026-12-17 09:30",
            ),
            (
                "시티즌 (Citizen)", "Citizen", "츠요사 오토매틱 선레이 옐로우", "NJ0150-81Z",
                "오토매틱", 40, "A급", 1, "2025", 290000, 550000, 310000,
                "서면타임", "부산 해운대구",
                "여름 포인트 시계로 최고입니다. 사파이어 글래스라 기스 하나 없고 풀박스 구성 그대로 보관 중입니다.",
                "", "tsuyosa-yellow", "판매중", 9, 0, 95, "AUTHENTIC_LIKELY", "2026-12-16 21:15",
            ),
            (
                "세이코 (Seiko)", "Seiko", "프로스펙스 스피드타이머 판다 (세이토나)", "SSC813P1",
                "솔라/에코드라이브", 39, "A급", 1, "2025", 530000, 960000, 560000,
                "광교크로노", "수원 영통구",
                "빛으로 충전되는 솔라 무브먼트라 배터리 교체 걱정 없습니다. 6시 파워리저브 게이지 정상 작동하는 정품입니다.",
                "", "seitona-panda", "판매중", 17, 0, 96, "AUTHENTIC_LIKELY", "2026-12-16 19:40",
            ),
            (
                "오리엔트 (Orient)", "Orient", "밤비노 38mm 크림 다이얼", "RA-AC0M04Y",
                "오토매틱", 38, "S급", 1, "2026", 210000, 380000, 220000,
                "여의도직장인", "서울 영등포구",
                "결혼식 참석용으로 2번 착용하고 시계 보관함에 넣어두었습니다. 입문용 정장 시계 찾으시는 분께 추천드립니다.",
                "", "bambino-cream", "판매중", 11, 0, 95, "AUTHENTIC_LIKELY", "2026-12-16 16:05",
            ),
            (
                "카시오 지샥 (Casio G-Shock)", "Casio", "지샥 풀메탈 카시옥 실버", "GM-B2100D-1ADR",
                "솔라/에코드라이브", 44, "B급", 0, "2024", 360000, 770000, 430000,
                "캠핑매니아", "대전 유성구",
                "단품(여분코 보유)이나 CASIO WATCHES 공식 앱 블루투스 연동 현장에서 바로 확인시켜 드립니다.",
                "", "gshock-metal", "판매중", 8, 0, 88, "NEEDS_CHECK", "2026-12-16 13:50",
            ),
            (
                "미도 (Mido)", "Mido", "오션스타 200C 세라믹 블루", "M042.430.11.041.00",
                "오토매틱", 42, "A급", 1, "2025", 890000, 1580000, 920000,
                "다이버워치광", "인천 연수구",
                "100만 원 언더 다이버 시계 중 마감 원탑입니다. 스와치그룹 정식 스탬핑 보증서 포함 풀셋입니다.",
                "", "mido-teal", "판매중", 15, 0, 97, "AUTHENTIC_LIKELY", "2026-12-15 22:10",
            ),
        ]
        cur.executemany(
            """
            INSERT INTO listings (
                brand, brand_key, model_name, ref_number, movement, case_mm,
                condition_grade, has_box, purchase_year, price, retail_price, used_avg,
                seller_name, location, description, image_url, dial_theme, status,
                likes, is_mine, auth_score, auth_verdict, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            seed_listings,
        )

    conn.commit()
    conn.close()


def strip_data_url(image_b64: str, default_mime: str = "image/jpeg"):
    mime_type = default_mime
    if "," in image_b64 and image_b64.startswith("data:"):
        header, image_b64 = image_b64.split(",", 1)
        m = re.match(r"data:([^;]+);base64", header)
        if m:
            mime_type = m.group(1)
    return image_b64, mime_type


def call_gemini_watch_vision(
    front_b64: str,
    front_mime: str,
    api_key: str,
    back_b64: str = "",
    cert_b64: str = "",
) -> dict:
    """Calls Gemini 4 Hydrogen with 1~3 watch photos for model valuation AND counterfeit detection."""
    f_data, f_mime = strip_data_url(front_b64, front_mime)

    schema = {
        "type": "object",
        "properties": {
            "is_watch": {"type": "boolean"},
            "brand": {"type": "string"},
            "brand_key": {
                "type": "string",
                "enum": ["Tissot", "Seiko", "Hamilton", "Citizen", "Casio", "Orient", "Mido", "Other"],
            },
            "model_name": {"type": "string"},
            "ref_number": {"type": "string"},
            "movement": {
                "type": "string",
                "enum": ["오토매틱", "쿼츠", "솔라/에코드라이브", "수동"],
            },
            "case_mm": {"type": "integer"},
            "water_resist": {"type": "string"},
            "crystal": {"type": "string"},
            "retail_price": {"type": "integer"},
            "used_avg": {"type": "integer"},
            "used_min": {"type": "integer"},
            "used_max": {"type": "integer"},
            "confidence": {"type": "integer"},
            "summary": {"type": "string"},
            "auth_verdict": {
                "type": "string",
                "enum": ["AUTHENTIC_LIKELY", "NEEDS_CHECK", "FAKE_SUSPECTED"],
            },
            "auth_score": {"type": "integer"},
            "auth_headline": {"type": "string"},
            "auth_checks": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "part": {"type": "string"},
                        "status": {"type": "string", "enum": ["PASS", "WARN", "FAIL"]},
                        "detail": {"type": "string"},
                    },
                    "required": ["part", "status", "detail"],
                },
            },
            "auth_tips": {
                "type": "array",
                "items": {"type": "string"},
            },
        },
        "required": [
            "is_watch", "brand", "brand_key", "model_name", "ref_number",
            "movement", "case_mm", "water_resist", "crystal", "retail_price",
            "used_avg", "used_min", "used_max", "confidence", "summary",
            "auth_verdict", "auth_score", "auth_headline", "auth_checks", "auth_tips",
        ],
    }

    photo_desc = "첫 번째 이미지는 시계 정면 사진입니다."
    if back_b64:
        photo_desc += " 두 번째 이미지는 시계 뒷면(케이스백/무브먼트) 사진입니다."
    if cert_b64:
        photo_desc += " 추가 이미지는 보증서/시리얼 카드 사진입니다."

    prompt = (
        f"당신은 대한민국 최고의 시계 감정사, 가품(짝퉁/레플리카) 판독 전문가 및 중고 시세 분석 AI입니다. {photo_desc} "
        "1) 브랜드(한글+영문), 모델명, 추정 Ref 번호, 무브먼트, 케이스 직경(mm), 방수, 글래스, 한국 공식 신품 정가(retail_price), "
        "한국 중고 A급 풀셋 평균 시세(used_avg)와 최저~최고 범위(used_min, used_max)를 분석하세요. "
        "2) [진품/가품 정밀 판독]: 다이얼 로고 폰트 자간, 핸즈 비율, 날짜창 정렬, 서브다이얼 간격, 와플/선레이 다이얼 마감, "
        "(뒷면 사진이 있다면) 정품 무브먼트 밸런스휠 구조(프리스프렁 vs 저가 중국산 레귤레이터 핀), 로터 각인 품질, 시리얼 각인을 정밀 대조하세요. "
        "- 가품 징후(조잡한 폰트, 날짜창 쏠림, 가짜 크로노그래프/잘못된 서브다이얼, 저가 복제 무브먼트 등)가 보이면 auth_verdict를 'FAKE_SUSPECTED', auth_score를 10~45 사이로 주세요. "
        "- 정면만 있어서 내부 무브먼트나 시리얼 추가 확인이 권장되면 외관이 정상일 때 'AUTHENTIC_LIKELY'(점수 85~92) 또는 흐릿할 때 'NEEDS_CHECK'(점수 60~79)를 주세요. "
        "- 정면+뒷면/보증서까지 정품 특징과 일치하면 'AUTHENTIC_LIKELY'(점수 93~99)를 주세요. "
        "auth_checks에는 4개 항목('다이얼 & 로고 인쇄', '핸즈 & 날짜창 비례', '케이스백 & 무브먼트', '보증서 & 시리얼 검증')의 PASS/WARN/FAIL 결과와 한국어 근거를 담고, "
        "auth_tips에는 해당 모델 직거래 시 꼭 확인해야 할 실제 가품 구별법 3가지를 한국어로 작성하세요."
    )

    input_blocks = [
        {"type": "text", "text": prompt},
        {"type": "image", "data": f_data, "mime_type": f_mime},
    ]
    if back_b64:
        b_data, b_mime = strip_data_url(back_b64)
        input_blocks.append({"type": "image", "data": b_data, "mime_type": b_mime})
    if cert_b64:
        c_data, c_mime = strip_data_url(cert_b64)
        input_blocks.append({"type": "image", "data": c_data, "mime_type": c_mime})

    payload = {
        "model": "gemini-4-hydrogen",
        "input": input_blocks,
        "response_format": {
            "type": "text",
            "mime_type": "application/json",
            "schema": schema,
        },
    }

    req = urllib.request.Request(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
            "Api-Revision": "2026-05-20",
        },
        method="POST",
    )

    with urllib.request.urlopen(req, timeout=40) as resp:
        raw = json.loads(resp.read().decode("utf-8"))

    output_text = ""
    if isinstance(raw.get("output_text"), str):
        output_text = raw["output_text"]
    elif isinstance(raw.get("steps"), list):
        for step in reversed(raw["steps"]):
            if step.get("type") == "model_output":
                parts = [
                    c.get("text", "")
                    for c in step.get("content", [])
                    if c.get("type") == "text"
                ]
                if parts:
                    output_text = "".join(parts)
                    break

    if not output_text:
        raise ValueError("AI 응답에서 텍스트 결과를 찾을 수 없습니다.")

    parsed = json.loads(output_text)
    parsed["mode"] = "gemini-4-hydrogen"
    parsed["dial_theme"] = "prx-blue"
    return parsed


def build_auth_report_for_item(item: dict, has_back: bool, has_cert: bool, is_fake_demo: bool = False) -> dict:
    res = dict(item)
    res["is_watch"] = True

    if is_fake_demo:
        res["confidence"] = 95
        res["mode"] = "fake-simulation"
        res["dial_theme"] = "prx-fake"
        res["auth_verdict"] = "FAKE_SUSPECTED"
        res["auth_score"] = 22
        res["auth_headline"] = "🚨 가품(레플리카) 강력 의심! 정품 스펙과 다수의 불일치가 포착되었습니다."
        res["auth_checks"] = [
            {
                "part": "다이얼 & 로고 인쇄",
                "status": "FAIL",
                "detail": "'TISSOT 1853' 폰트 두께가 정품보다 굵고, 와플 다이얼 격자 깊이가 얕은 저가 프레스 금형 패턴입니다.",
            },
            {
                "part": "핸즈 & 날짜창 비례",
                "status": "FAIL",
                "detail": "3시 방향 날짜창이 안쪽으로 쏠려 있음 (범용 중국산 저가 무브먼트 장착 가품의 전형적 특징).",
            },
            {
                "part": "케이스백 & 무브먼트",
                "status": "FAIL",
                "detail": "밸런스휠에 속도 조절용 레귤레이터 핀 2개가 노출됨 — 정품 파워매틱 80(프리스프렁)이 아닌 복제 무브먼트입니다.",
            },
            {
                "part": "보증서 & 시리얼 검증",
                "status": "WARN",
                "detail": "대량 복제된 동일 WS 시리얼 패턴이 의심됩니다. 중고 거래를 즉시 중단하세요.",
            },
        ]
        res["summary"] = (
            "⚠️ 주의: 외형은 티쏘 PRX 파워매틱 80을 모방했으나 다이얼 격자, 날짜창 위치, 무브먼트 밸런스휠 구조에서 "
            "가품(짝퉁) 징후가 명확히 감지되었습니다. 타임스캔 장터 등록이 자동 차단됩니다."
        )
        return res

    # Authentic / Normal flow
    base_score = 87
    if has_back:
        base_score += 6
    if has_cert:
        base_score += 5

    res["auth_score"] = min(99, base_score)
    res["auth_verdict"] = "AUTHENTIC_LIKELY" if (has_back or base_score >= 87) else "NEEDS_CHECK"
    if has_back and has_cert:
        res["auth_headline"] = "✅ 정면·뒷면 무브먼트·보증서 정밀 대조 결과 정품 특징과 높게 일치합니다."
    elif has_back:
        res["auth_headline"] = "✅ 정면 다이얼 및 뒷면 케이스백 구조가 정품 레퍼런스와 일치합니다."
    else:
        res["auth_headline"] = "✅ 정면 외관(다이얼·핸즈·인덱스) 정품 일치! 뒷면 사진을 추가하면 무브먼트까지 정밀 판독됩니다."

    res["auth_checks"] = [
        {
            "part": "다이얼 & 로고 인쇄",
            "status": "PASS",
            "detail": f"{item['brand']} 정품 로고 자간, 인덱스 정렬 및 다이얼 표면 마감이 레퍼런스와 일치합니다.",
        },
        {
            "part": "핸즈 & 날짜창 비례",
            "status": "PASS",
            "detail": "시·분·초침 길이 비율과 날짜창 프레임 위치가 정품 무브먼트 규격과 일치합니다.",
        },
        {
            "part": "케이스백 & 무브먼트",
            "status": "PASS" if has_back else "WARN",
            "detail": (
                "첨부된 뒷면 사진에서 정품 무브먼트 로터 및 케이스백 각인 구조가 확인되었습니다."
                if has_back
                else "뒷면(케이스백) 사진 미첨부 — 뒷면 사진을 추가하면 복제 무브먼트 여부를 더 정확히 걸러냅니다."
            ),
        },
        {
            "part": "보증서 & 시리얼 검증",
            "status": "PASS" if has_cert else "WARN",
            "detail": (
                "보증서/시리얼 카드 이미지가 첨부되어 정품 신뢰도가 상향되었습니다."
                if has_cert
                else "보증서 사진 미첨부 — 직거래 시 아래 모델별 짝퉁 구별 체크리스트를 꼭 확인하세요."
            ),
        },
    ]
    return res


def match_catalog_fallback(hint_text: str, preset_id: str = "", has_back: bool = False, has_cert: bool = False) -> dict:
    if preset_id == "fake-prx-demo":
        return build_auth_report_for_item(WATCH_CATALOG[0], has_back=True, has_cert=False, is_fake_demo=True)

    if preset_id:
        for item in WATCH_CATALOG:
            if item["id"] == preset_id:
                res = build_auth_report_for_item(item, has_back, has_cert)
                res["confidence"] = 96
                res["mode"] = "catalog-preset"
                return res

    lowered = (hint_text or "").lower()
    is_fake_hint = any(k in lowered for k in ["fake", "짝퉁", "가품", "레플", "짭"])
    for item in WATCH_CATALOG:
        for kw in item["keywords"]:
            if kw.lower() in lowered:
                res = build_auth_report_for_item(item, has_back, has_cert, is_fake_demo=is_fake_hint)
                res["confidence"] = 93
                if not is_fake_hint:
                    res["mode"] = "smart-demo"
                return res

    idx = sum(ord(ch) for ch in lowered) % len(WATCH_CATALOG) if lowered else 0
    res = build_auth_report_for_item(WATCH_CATALOG[idx], has_back, has_cert, is_fake_demo=is_fake_hint)
    res["confidence"] = 89
    if not is_fake_hint:
        res["mode"] = "smart-demo"
    return res


class TimeScanHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def send_json(self, data, status=200):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/config":
            has_env_key = bool(os.environ.get("GEMINI_API_KEY", "").strip())
            return self.send_json({"hasServerApiKey": has_env_key, "model": "gemini-4-hydrogen"})

        if path == "/api/catalog":
            return self.send_json({"items": WATCH_CATALOG})

        if path == "/api/listings":
            qs = parse_qs(parsed.query)
            brand = qs.get("brand", ["ALL"])[0]
            movement = qs.get("movement", ["ALL"])[0]
            size_group = qs.get("size", ["ALL"])[0]
            price_group = qs.get("price", ["ALL"])[0]
            box_only = qs.get("boxOnly", ["0"])[0] == "1"
            search_q = qs.get("q", [""])[0].strip().lower()
            sort_by = qs.get("sort", ["latest"])[0]

            conn = get_db()
            rows = [dict(r) for r in conn.execute("SELECT * FROM listings ORDER BY id DESC").fetchall()]
            conn.close()

            filtered = []
            for r in rows:
                if brand != "ALL" and r["brand_key"] != brand:
                    continue
                if movement != "ALL" and r["movement"] != movement:
                    continue
                if size_group == "SMALL" and r["case_mm"] > 37:
                    continue
                if size_group == "MID" and not (38 <= r["case_mm"] <= 40):
                    continue
                if size_group == "LARGE" and r["case_mm"] < 41:
                    continue
                if price_group == "UNDER30" and r["price"] > 300000:
                    continue
                if price_group == "30TO70" and not (300000 < r["price"] <= 700000):
                    continue
                if price_group == "70TO120" and not (700000 < r["price"] <= 1200000):
                    continue
                if price_group == "OVER120" and r["price"] <= 1200000:
                    continue
                if box_only and not r["has_box"]:
                    continue
                if search_q:
                    haystack = f"{r['brand']} {r['model_name']} {r['ref_number']} {r['location']}".lower()
                    if search_q not in haystack:
                        continue
                used_avg = max(r["used_avg"], 1)
                r["deal_diff_pct"] = round(((r["price"] - used_avg) / used_avg) * 100)
                retail = max(r["retail_price"], 1)
                r["retail_discount_pct"] = round(((retail - r["price"]) / retail) * 100)
                filtered.append(r)

            if sort_by == "price_asc":
                filtered.sort(key=lambda x: x["price"])
            elif sort_by == "price_desc":
                filtered.sort(key=lambda x: x["price"], reverse=True)
            elif sort_by == "best_deal":
                filtered.sort(key=lambda x: x["deal_diff_pct"])
            elif sort_by == "popular":
                filtered.sort(key=lambda x: x["likes"], reverse=True)

            return self.send_json({"items": filtered, "total": len(filtered)})

        m_inq = re.match(r"^/api/listings/(\d+)/inquiries$", path)
        if m_inq:
            listing_id = int(m_inq.group(1))
            conn = get_db()
            rows = [
                dict(r)
                for r in conn.execute(
                    "SELECT * FROM inquiries WHERE listing_id = ? ORDER BY id ASC",
                    (listing_id,),
                ).fetchall()
            ]
            conn.close()
            return self.send_json({"items": rows})

        return super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/analyze":
            try:
                body = self.read_json_body()
            except Exception:
                return self.send_json({"error": "잘못된 요청 형식입니다."}, status=400)

            preset_id = (body.get("presetId") or "").strip()
            hint_name = (body.get("fileName") or "").strip()
            image_b64 = body.get("imageBase64") or ""
            back_b64 = body.get("backImageBase64") or ""
            cert_b64 = body.get("certImageBase64") or ""
            mime_type = body.get("mimeType") or "image/jpeg"
            client_key = (body.get("apiKey") or "").strip()
            api_key = client_key or os.environ.get("GEMINI_API_KEY", "").strip()

            if preset_id:
                result = match_catalog_fallback(
                    hint_name,
                    preset_id=preset_id,
                    has_back=bool(back_b64),
                    has_cert=bool(cert_b64),
                )
                return self.send_json({"result": result})

            if api_key and image_b64:
                try:
                    result = call_gemini_watch_vision(
                        image_b64,
                        mime_type,
                        api_key,
                        back_b64=back_b64,
                        cert_b64=cert_b64,
                    )
                    return self.send_json({"result": result})
                except urllib.error.HTTPError as e:
                    err_detail = e.read().decode("utf-8", errors="ignore")
                    return self.send_json(
                        {
                            "error": f"Gemini API 호출 오류 (HTTP {e.code}): API 키를 확인해주세요.",
                            "detail": err_detail[:300],
                        },
                        status=400,
                    )
                except Exception as e:
                    return self.send_json(
                        {"error": f"AI 이미지 분석 중 오류가 발생했습니다: {str(e)}"},
                        status=500,
                    )

            result = match_catalog_fallback(
                hint_name,
                has_back=bool(back_b64),
                has_cert=bool(cert_b64),
            )
            return self.send_json({"result": result})

        if path == "/api/listings":
            try:
                b = self.read_json_body()
                auth_verdict = (b.get("auth_verdict") or "AUTHENTIC_LIKELY").strip()
                if auth_verdict == "FAKE_SUSPECTED":
                    return self.send_json(
                        {"error": "🚨 AI 가품 의심 판정 시계는 타임스캔 장터에 등록할 수 없습니다."},
                        status=400,
                    )

                brand = (b.get("brand") or "").strip()
                brand_key = (b.get("brand_key") or "Other").strip()
                model_name = (b.get("model_name") or "").strip()
                ref_number = (b.get("ref_number") or "").strip()
                movement = (b.get("movement") or "오토매틱").strip()
                case_mm = int(b.get("case_mm") or 40)
                condition_grade = (b.get("condition_grade") or "A급").strip()
                has_box = 1 if b.get("has_box", True) else 0
                purchase_year = str(b.get("purchase_year") or "2025").strip()
                price = int(b.get("price") or 0)
                retail_price = int(b.get("retail_price") or price)
                used_avg = int(b.get("used_avg") or price)
                seller_name = (b.get("seller_name") or "타임스캔회원").strip()
                location = (b.get("location") or "서울 강남구").strip()
                description = (b.get("description") or "").strip()
                image_url = b.get("image_url") or ""
                dial_theme = (b.get("dial_theme") or "prx-blue").strip()
                auth_score = int(b.get("auth_score") or 90)

                if not brand or not model_name or price <= 0:
                    return self.send_json({"error": "브랜드, 모델명, 판매 가격을 정확히 입력해주세요."}, status=400)

                now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
                conn = get_db()
                cur = conn.cursor()
                cur.execute(
                    """
                    INSERT INTO listings (
                        brand, brand_key, model_name, ref_number, movement, case_mm,
                        condition_grade, has_box, purchase_year, price, retail_price, used_avg,
                        seller_name, location, description, image_url, dial_theme, status,
                        likes, is_mine, auth_score, auth_verdict, created_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '판매중', 1, 1, ?, ?, ?)
                    """,
                    (
                        brand, brand_key, model_name, ref_number, movement, case_mm,
                        condition_grade, has_box, purchase_year, price, retail_price, used_avg,
                        seller_name, location, description, image_url, dial_theme,
                        auth_score, auth_verdict, now_str,
                    ),
                )
                new_id = cur.lastrowid
                conn.commit()
                row = dict(conn.execute("SELECT * FROM listings WHERE id = ?", (new_id,)).fetchone())
                conn.close()
                return self.send_json({"item": row}, status=201)
            except Exception as e:
                return self.send_json({"error": f"매물 등록 실패: {str(e)}"}, status=400)

        m_like = re.match(r"^/api/listings/(\d+)/like$", path)
        if m_like:
            listing_id = int(m_like.group(1))
            conn = get_db()
            conn.execute("UPDATE listings SET likes = likes + 1 WHERE id = ?", (listing_id,))
            conn.commit()
            row = conn.execute("SELECT likes FROM listings WHERE id = ?", (listing_id,)).fetchone()
            conn.close()
            if not row:
                return self.send_json({"error": "매물을 찾을 수 없습니다."}, status=404)
            return self.send_json({"likes": row["likes"]})

        m_inq = re.match(r"^/api/listings/(\d+)/inquiries$", path)
        if m_inq:
            listing_id = int(m_inq.group(1))
            body = self.read_json_body()
            sender = (body.get("sender") or "구매희망자").strip()
            message = (body.get("message") or "").strip()
            if not message:
                return self.send_json({"error": "메시지를 입력해주세요."}, status=400)
            now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
            conn = get_db()
            conn.execute(
                "INSERT INTO inquiries (listing_id, sender, message, created_at) VALUES (?, ?, ?, ?)",
                (listing_id, sender, message, now_str),
            )
            conn.commit()
            rows = [
                dict(r)
                for r in conn.execute(
                    "SELECT * FROM inquiries WHERE listing_id = ? ORDER BY id ASC",
                    (listing_id,),
                ).fetchall()
            ]
            conn.close()
            return self.send_json({"items": rows}, status=201)

        return self.send_json({"error": "Not found"}, status=404)

    def do_PATCH(self):
        parsed = urlparse(self.path)
        m_status = re.match(r"^/api/listings/(\d+)/status$", parsed.path)
        if m_status:
            listing_id = int(m_status.group(1))
            body = self.read_json_body()
            new_status = (body.get("status") or "판매중").strip()
            if new_status not in ("판매중", "예약중", "판매완료"):
                return self.send_json({"error": "유효하지 않은 거래 상태입니다."}, status=400)
            conn = get_db()
            conn.execute("UPDATE listings SET status = ? WHERE id = ?", (new_status, listing_id))
            conn.commit()
            conn.close()
            return self.send_json({"status": new_status})

        return self.send_json({"error": "Not found"}, status=404)


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), TimeScanHandler)
    print(f"TimeScan Server running at http://localhost:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.server_close()
