@echo off
cd /d "%~dp0"
echo ═══════════════════════════════════════
echo   ЗАПУСК FRONTEND
echo ═══════════════════════════════════════
echo.
echo ВАЖНО: Сначала запустите 1_START_BACKEND.bat!
echo.
echo Установка зависимостей (если нужно)...
call npm install
echo.
echo Запуск на http://localhost:5173
echo.
npm run dev
pause








