@echo off
chcp 65001 >nul
color 0E
cls
echo.
echo     ╔══════════════════════════════════════════════════════╗
echo     ║                                                      ║
echo     ║        🔍 ДИАГНОСТИКА ПРОБЛЕМЫ 🔍                  ║
echo     ║                                                      ║
echo     ╚══════════════════════════════════════════════════════╝
echo.
echo     ❌ ПРОБЛЕМА: Страница пустая, приложение не загружается
echo.
echo     🔧 ПЛАН ДИАГНОСТИКИ:
echo     1. Проверим backend сервер
echo     2. Проверим frontend сервер  
echo     3. Проверим консоль браузера на ошибки
echo.
echo     📊 ШАГ 1 - ПРОВЕРКА BACKEND:
echo     • Откройте: http://localhost:3001/health
echo     • Должно показать: {"status":"ok","timestamp":"..."}
echo     • Если не открывается - backend не работает
echo.
echo     📊 ШАГ 2 - ПРОВЕРКА FRONTEND:
echo     • Откройте: http://localhost:5173
echo     • Должна загрузиться React страница
echo     • Если пустая - проблема в React коде
echo.
echo     📊 ШАГ 3 - ПРОВЕРКА КОНСОЛИ:
echo     • Нажмите F12 в браузере
echo     • Откройте вкладку "Console"
echo     • Найдите ошибки (красные сообщения)
echo     • Сделайте скриншот ошибок
echo.
echo     🎯 ДОПОЛНИТЕЛЬНЫЙ ТЕСТ:
echo     • Откройте: artsquare/test-backend.html
echo     • Это покажет статус всех API endpoints
echo.
echo     📝 ЧТО НУЖНО СДЕЛАТЬ:
echo     1. Запустите backend: artsquare/backend/start-backend.bat
echo     2. Запустите frontend: artsquare/run-dev.bat
echo     3. Откройте http://localhost:5173
echo     4. Нажмите F12 и посмотрите консоль
echo     5. Напишите мне что видите в консоли
echo.
pause







