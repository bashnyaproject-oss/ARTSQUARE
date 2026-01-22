@echo off
cd /d "%~dp0"
echo.
echo ╔═══════════════════════════════════════════════╗
echo ║     ЗАПУСК ARTSQUARE FULL STACK              ║
echo ╚═══════════════════════════════════════════════╝
echo.
echo [1/3] Запуск Backend...
start "ArtSquare Backend" cmd /k "cd backend && npm start"

timeout /t 3 /nobreak >nul

echo.
echo [2/3] Запуск Frontend...
start "ArtSquare Frontend" cmd /k "npm run dev"

echo.
echo [3/3] Готово!
echo.
echo ╔═══════════════════════════════════════════════╗
echo ║  Backend:  http://localhost:3001             ║
echo ║  Frontend: http://localhost:5173             ║
echo ╚═══════════════════════════════════════════════╝
echo.
echo Откройте браузер: http://localhost:5173
echo.
pause








