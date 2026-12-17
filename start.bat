@echo off
chcp 65001 >nul
echo ==================================================
echo   타임스캔 (TimeScan) AI 시계 시세 ^& 중고장터 서버 시작
echo   브라우저에서 http://localhost:8000 으로 접속하세요.
echo ==================================================
start "" "http://localhost:8000"
python server.py
pause
