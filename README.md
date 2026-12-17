# ⌚ 타임스캔 (TimeScan) - AI 시계 가품(짝퉁) 판독 & 시장 가격 감정 앱

시계 사진을 촬영하거나 불러오면 **가품(짝퉁) 위험 여부**와 **공식 신품 정가 vs 현재 중고 시장 가격**을 한눈에 알려주는 **네이티브 안드로이드 앱(`Kotlin + Jetpack Compose`)** 및 **웹앱(PWA)** 프로젝트입니다.

---

## 📱 1. 네이티브 안드로이드 어플 (`android-app/`)
- **다운로드**: [GitHub Releases 최신 APK 바로 받기](https://github.com/dolmana9274-jpg/timescan-watch/releases/latest)
- **기술 스택**: Kotlin, Jetpack Compose (Material 3), Android Camera (`FileProvider`) & Photo Picker, Gemini 4 Hydrogen Multimodal Interactions API (`gemini-4-hydrogen`)
- **핵심 기능**:
  1. **카메라 뷰파인더 촬영 & 앨범 불러오기**: 시계 정면 다이얼 + 뒷면(케이스백/무브먼트) + 보증서/시리얼 최대 3장 다각도 판독 (EXIF 회전 자동 보정)
  2. **🛡️ 진품 / 가품(짝퉁) 정밀 판독 리포트**: `정품 가능성 높음 / 추가 확인 권장 / 가품 강력 의심` 3단계 판정, 정품 일치도(%), 4대 핵심 부위(다이얼·핸즈·무브먼트·시리얼) 검수 결과 및 모델별 가품 구별 포인트 안내
  3. **💰 시장 가격 리포트 & 상태별 실시간 보정**: 공식 신품 정가 vs 한국 중고 시장 적정가, `풀셋/단품` 및 `S급/A급/B급` 터치 시 실시간 시세·급처 추천가 계산 및 카카오톡/메시지 공유 시트 연동
  4. **📖 시세·구별 도감 & 🕘 내 판독 기록**: 대표 인기 모델 시세 방어율 도감 및 로컬 판독 히스토리 자동 저장

### 안드로이드 APK 직접 빌드 방법
```powershell
cd android-app
.\gradlew.bat assembleDebug
```

---

## 🌐 2. 웹앱 버전 (PWA & 중고시계 거래 프로토타입)
- **온라인 테스트 주소**: https://dolmana9274-jpg.github.io/timescan-watch/
- 화면 캡처 즉시 붙여넣기(`Ctrl+V`), 실시간 압축·응답속도(`ms`) 성능 측정 바, 중저가 시계 전문 중고장터 프로토타입 포함
- 로컬 서버 실행: `python server.py` (`http://localhost:8000`)
