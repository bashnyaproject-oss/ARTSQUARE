@echo off
cd /d "%~dp0\backend"
echo ═══════════════════════════════════════
echo   ЗАПУСК BACKEND
echo ═══════════════════════════════════════
echo.
echo Установка зависимостей (если нужно)...
call npm install
echo.
echo Запуск сервера на http://localhost:3001
echo.
node server.js
pause








