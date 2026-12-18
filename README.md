# ⌚ 타임스캔 (TimeScan) - 앱 설치 없이 바로 쓰는 AI 시계 가품(짝퉁) 판독 & 시장 가격 웹

시계 사진을 휴대폰으로 촬영하거나 화면 캡처를 붙여넣으면 **① 가품(짝퉁) 위험 여부**와 **② 공식 신품 정가 vs 현재 중고 시장 적정 가격**을 한눈에 알려주는 모바일·PC 웹 애플리케이션입니다.

---

## 🌐 1. Cloudflare 모바일·PC 웹페이지 (앱 설치 불필요)
- **Cloudflare 실시간 웹 접속 주소**: **https://timescan-watch.dolmana1.workers.dev**
- **GitHub Pages 백업 주소**: https://dolmana9274-jpg.github.io/timescan-watch/
- **주요 기능**:
  1. **📷 휴대폰 카메라 원터치 촬영 (`capture="environment"`)**: 아이폰(Safari)·갤럭시(Chrome/카톡 브라우저)에서 어플 설치 없이 후면 카메라를 바로 띄워 시계 촬영 및 판독
  2. **🎥 브라우저 실시간 뷰파인더 & 📋 캡처 붙여넣기 (`Ctrl+V`)**: 당근·번개장터·쇼핑몰 시계 화면을 캡처해 바로 붙여넣기 지원
  3. **🛡️ 다각도 가품(짝퉁) 정밀 판독**: 정면 다이얼 + 뒷면 무브먼트 + 보증서/시리얼 최대 3장 대조 및 4대 부위 가품 위험도 리포트 (`gemini-4-hydrogen` 멀티모달 비전 AI 연동)
  4. **💰 실시간 시장 가격 계산기**: 공식 신품 출시 정가 vs 한국 중고 시장 적정가, 구성품(`풀셋/단품`) 및 상태(`S급/A급/B급`)별 실시간 시세·급처 추천가 계산
  5. **📱 휴대폰 QR 코드 즉시 연결**: 상단 `📱 휴대폰 열기` 버튼으로 QR 스캔 시 스마트폰에서 즉시 실행

---

## 📱 2. 네이티브 안드로이드 앱 버전 (`android-app/`)
- **APK 다운로드**: [GitHub Releases 최신 APK](https://github.com/dolmana9274-jpg/timescan-watch/releases/latest)
- 로컬 서버 실행: `python server.py` (`http://localhost:8000`)
