@echo off
chcp 65001 >nul
color 0A
cls
echo.
echo     ╔══════════════════════════════════════════════════════╗
echo     ║                                                      ║
echo     ║      🎨 ИСПРАВЛЕННЫЙ ЗАПУСК ARTSQUARE 🎨            ║
echo     ║                                                      ║
echo     ╚══════════════════════════════════════════════════════╝
echo.
echo     ⚠️  Закройте все предыдущие окна cmd!
echo     ⚠️  Нажмите любую клавишу когда закроете...
echo.
pause >nul

cls
echo.
echo     ⏳ Запускаем Backend сервер...
echo.

cd /d "%~dp0\backend"
start "🎨 ArtSquare Backend" cmd /c "color 0E && npm install >nul 2>&1 && cls && echo. && echo ╔════════════════════════════════════════╗ && echo ║   Backend запущен на порту 3001       ║ && echo ║   НЕ ЗАКРЫВАЙТЕ ЭТО ОКНО!            ║ && echo ╚════════════════════════════════════════╝ && echo. && npm start"

timeout /t 5 /nobreak >nul

echo     ✓ Backend запущен!
echo.
echo     ⏳ Запускаем Frontend сервер на порту 5173...
echo.

cd /d "%~dp0"
start "🎨 ArtSquare Frontend" cmd /c "color 0B && npm install >nul 2>&1 && cls && echo. && echo ╔════════════════════════════════════════╗ && echo ║   Frontend запущен на порту 5173!    ║ && echo ║   Откройте: http://localhost:5173     ║ && echo ║   НЕ ЗАКРЫВАЙТЕ ЭТО ОКНО!            ║ && echo ╚════════════════════════════════════════╝ && echo. && npx vite --port 5173"

timeout /t 5 /nobreak >nul

cls
echo.
echo     ╔══════════════════════════════════════════════════════╗
echo     ║                                                      ║
echo     ║              ✅ ВСЁ ГОТОВО! ✅                       ║
echo     ║                                                      ║
echo     ╚══════════════════════════════════════════════════════╝
echo.
echo     📱 Backend:  http://localhost:3001
echo     🎨 Frontend: http://localhost:5173
echo.
echo     ⏰ Подождите 10 секунд, затем откройте в браузере:
echo.
echo        👉 http://localhost:5173 👈
echo.
echo     💡 Откроются 2 окна cmd - НЕ ЗАКРЫВАЙТЕ ИХ!
echo.
timeout /t 10

echo     🚀 Открываем браузер...
start http://localhost:5173

echo.
echo     ✨ Готово! Браузер должен открыться автоматически.
echo.
echo     Можно закрыть это окно.
echo.
pause







