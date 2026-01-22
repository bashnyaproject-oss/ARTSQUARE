@echo off
chcp 65001 >nul
cls
echo.
echo ════════════════════════════════════════════════
echo    🔧 BACKEND API SERVER
echo ════════════════════════════════════════════════
echo.
echo 📂 Запуск из: %CD%
echo 🌐 API будет доступен на: http://localhost:3001
echo.
echo ⏳ Запускаем backend...
echo.

cd /d "%~dp0\backend"
node server.js

pause



