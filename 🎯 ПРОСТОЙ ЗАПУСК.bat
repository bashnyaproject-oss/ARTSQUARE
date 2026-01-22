@echo off
chcp 65001 >nul
color 0A
cls
echo.
echo     ╔══════════════════════════════════════════════════════╗
echo     ║                                                      ║
echo     ║         🎯 ПРОСТОЙ ЗАПУСК ARTSQUARE 🎯              ║
echo     ║                                                      ║
echo     ╚══════════════════════════════════════════════════════╝
echo.
echo     ⚠️  Закрываем все старые процессы...
taskkill /f /im node.exe >nul 2>&1
echo     ✓ Процессы закрыты
echo.
echo     ⏳ Запускаем Backend...
cd /d "%~dp0\backend"
start "🎨 Backend" cmd /c "color 0E && echo ╔════════════════════════════════════════╗ && echo ║   Backend запущен на порту 3001       ║ && echo ║   НЕ ЗАКРЫВАЙТЕ ЭТО ОКНО!            ║ && echo ╚════════════════════════════════════════╝ && npm start"

timeout /t 6 /nobreak >nul
echo     ✓ Backend запущен
echo.
echo     ⏳ Запускаем Frontend...
cd /d "%~dp0"
start "🎨 Frontend" cmd /c "color 0B && echo ╔════════════════════════════════════════╗ && echo ║   Frontend запущен!                   ║ && echo ║   Откройте: http://localhost:5173     ║ && echo ║   НЕ ЗАКРЫВАЙТЕ ЭТО ОКНО!            ║ && echo ╚════════════════════════════════════════╝ && npm run dev"

timeout /t 8 /nobreak >nul
echo     ✓ Frontend запущен
echo.
echo     🚀 Открываем браузер...
start http://localhost:5173
echo     ✓ Браузер открыт
echo.
echo     ╔══════════════════════════════════════════════════════╗
echo     ║                                                      ║
echo     ║              ✅ ГОТОВО! ✅                          ║
echo     ║                                                      ║
echo     ║  Если страница пустая:                              ║
echo     ║  1. Обновите страницу (F5)                          ║
echo     ║  2. Проверьте backend: http://localhost:3001/api/people ║
echo     ║  3. Проверьте консоль браузера (F12)                ║
echo     ║                                                      ║
echo     ╚══════════════════════════════════════════════════════╝
echo.
echo     Нажмите любую клавишу для выхода...
pause >nul







