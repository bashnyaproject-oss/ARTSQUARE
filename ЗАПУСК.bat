@echo off
chcp 65001 >nul
cls
echo.
echo ════════════════════════════════════════════════
echo    🎨 ARTSQUARE - ПОЛНАЯ ВЕРСИЯ С API
echo ════════════════════════════════════════════════
echo.
echo 📂 Запуск из: %CD%
echo.
echo ⏳ Запускаем сервер разработки...
echo.

cd /d "%~dp0"
npm run dev

pause



