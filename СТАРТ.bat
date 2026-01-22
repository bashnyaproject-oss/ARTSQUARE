@echo off
chcp 65001 >nul
cls
echo.
echo ════════════════════════════════════════════════
echo    🎨 ARTSQUARE - ПОЛНЫЙ СТЕК
echo ════════════════════════════════════════════════
echo.
echo 📦 Запускаем Backend + Frontend...
echo.
echo 🔧 Backend API: http://localhost:3001
echo 🎨 Frontend:    http://localhost:5173
echo.
echo ⚠️  ВАЖНО: Откроются 2 окна!
echo    - Одно для Backend
echo    - Одно для Frontend
echo.
echo 🚀 Запуск через 3 секунды...
timeout /t 3 /nobreak >nul
echo.

cd /d "%~dp0"

:: Запускаем backend в новом окне
start "ArtSquare Backend" cmd /k "cd backend && node server.js"

:: Ждем 2 секунды чтобы backend успел запуститься
timeout /t 2 /nobreak >nul

:: Запускаем frontend в текущем окне
echo.
echo ✅ Backend запущен!
echo 🎨 Запускаем Frontend...
echo.
npm run dev

pause



