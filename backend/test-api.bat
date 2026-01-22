@echo off
chcp 65001 >nul
echo ═══════════════════════════════════════════════
echo   🔧 ТЕСТ API ENDPOINTS
echo ═══════════════════════════════════════════════
echo.

echo ✓ Проверка: Health Check
curl -s http://localhost:3001/api/health
echo.
echo.

echo ✓ Проверка: Artists
curl -s http://localhost:3001/api/artists
echo.
echo.

echo ✓ Проверка: Galleries
curl -s http://localhost:3001/api/galleries
echo.
echo.

echo ✓ Проверка: Events
curl -s http://localhost:3001/api/events
echo.
echo.

echo ✓ Проверка: People
curl -s http://localhost:3001/api/people
echo.
echo.

echo ═══════════════════════════════════════════════
echo   ✅ Все тесты завершены!
echo ═══════════════════════════════════════════════
echo.
pause








