@echo off
chcp 65001 >nul
color 0C
cls
echo.
echo     ╔══════════════════════════════════════════════════════╗
echo     ║                                                      ║
echo     ║         🔧 ПОЛНЫЙ РЕСТАРТ ARTSQUARE 🔧               ║
echo     ║                                                      ║
echo     ╚══════════════════════════════════════════════════════╝
echo.
echo     ⚠️  Закрываем все процессы Node.js...
taskkill /f /im node.exe >nul 2>&1
echo     ✓ Процессы закрыты
echo.
echo     ⚠️  Закрываем все процессы Vite...
taskkill /f /im vite.exe >nul 2>&1
echo     ✓ Процессы закрыты
echo.
echo     ⏳ Устанавливаем зависимости backend...
cd /d "%~dp0\backend"
npm install >nul 2>&1
echo     ✓ Backend зависимости установлены
echo.
echo     ⏳ Устанавливаем зависимости frontend...
cd /d "%~dp0"
npm install >nul 2>&1
echo     ✓ Frontend зависимости установлены
echo.
echo     ⏳ Запускаем Backend сервер...
cd /d "%~dp0\backend"
start "🎨 ArtSquare Backend" cmd /c "color 0E && cls && echo. && echo ╔════════════════════════════════════════╗ && echo ║   Backend запущен на порту 3001       ║ && echo ║   НЕ ЗАКРЫВАЙТЕ ЭТО ОКНО!            ║ && echo ║   Тест: http://localhost:3001/api/people ║ && echo ╚════════════════════════════════════════╝ && echo. && npm start"

timeout /t 8 /nobreak >nul

echo     ✓ Backend запущен!
echo.
echo     ⏳ Проверяем backend...
curl -s http://localhost:3001/api/people >nul 2>&1
if %errorlevel% equ 0 (
    echo     ✅ Backend работает!
) else (
    echo     ❌ Backend не отвечает!
    echo     ⏳ Подождите еще 5 секунд...
    timeout /t 5 /nobreak >nul
)

echo.
echo     ⏳ Запускаем Frontend сервер...
cd /d "%~dp0"
start "🎨 ArtSquare Frontend" cmd /c "color 0B && cls && echo. && echo ╔════════════════════════════════════════╗ && echo ║   Frontend запущен!                   ║ && echo ║   Откройте: http://localhost:5173     ║ && echo ║   НЕ ЗАКРЫВАЙТЕ ЭТО ОКНО!            ║ && echo ╚════════════════════════════════════════╝ && echo. && npx vite --port 5173 --force"

timeout /t 8 /nobreak >nul

cls
echo.
echo     ╔══════════════════════════════════════════════════════╗
echo     ║                                                      ║
echo     ║              ✅ ПОЛНЫЙ РЕСТАРТ ЗАВЕРШЕН! ✅          ║
echo     ║                                                      ║
echo     ╚══════════════════════════════════════════════════════╝
echo.
echo     📱 Backend:  http://localhost:3001
echo     🎨 Frontend: http://localhost:5173
echo.
echo     🔍 ТЕСТ BACKEND:
echo        http://localhost:3001/api/people
echo.
echo     🎯 ОСНОВНОЙ САЙТ:
echo        http://localhost:5173
echo.
echo     ⏰ Подождите 5 секунд, затем откроется браузер...
timeout /t 5

echo     🚀 Открываем браузер...
start http://localhost:5173

echo.
echo     ✨ Готово! Если страница пустая:
echo     1. Проверьте backend: http://localhost:3001/api/people
echo     2. Обновите страницу: F5
echo     3. Проверьте консоль браузера: F12
echo.
pause







