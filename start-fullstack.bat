@echo off
chcp 65001 >nul
echo ╔════════════════════════════════════════╗
echo ║   🎨 ArtSquare Full Stack Launch     ║
echo ╚════════════════════════════════════════╝
echo.
echo Запуск Backend сервера...
start cmd /k "cd backend && npm install && node server.js"

timeout /t 3 /nobreak >nul

echo.
echo Запуск Frontend сервера...
start cmd /k "npm install && npm run dev"

echo.
echo ╔════════════════════════════════════════╗
echo ║   ✓ Backend:  http://localhost:3001   ║
echo ║   ✓ Frontend: http://localhost:5173   ║
echo ╚════════════════════════════════════════╝
echo.
pause








