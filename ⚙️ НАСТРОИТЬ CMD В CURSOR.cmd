@echo off
chcp 65001 >nul
title Настройка CMD в Cursor
color 0C

echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    ⚙️ НАСТРОЙКА CMD В CURSOR ВМЕСТО POWERSHELL
echo ═══════════════════════════════════════════════════════════════════════════════
echo.

echo 🎯 ПРОБЛЕМА:
echo    PowerShell в Cursor не может обработать кириллицу в пути:
echo    C:\Users\Вова\.cursor\extensions\artsquare
echo.

echo 💡 РЕШЕНИЕ:
echo    Настроить Cursor для использования CMD (Command Prompt) вместо PowerShell
echo.

echo.
echo 📋 ИНСТРУКЦИЯ ПО НАСТРОЙКЕ:
echo.

echo 1️⃣ ОТКРЫТЬ НАСТРОЙКИ CURSOR:
echo    • Нажмите Ctrl + , (запятая)
echo    • Или File → Preferences → Settings
echo.

echo 2️⃣ НАЙТИ РАЗДЕЛ TERMINAL:
echo    • В поиске введите: terminal
echo    • Найдите "Terminal › Integrated › Default Profile: Windows"
echo.

echo 3️⃣ ИЗМЕНИТЬ НА CMD:
echo    • Выберите "Command Prompt" вместо "PowerShell"
echo    • Или "cmd.exe"
echo.

echo 4️⃣ АЛЬТЕРНАТИВНЫЙ СПОСОБ:
echo    • Откройте Command Palette (Ctrl + Shift + P)
echo    • Введите: Terminal: Select Default Profile
echo    • Выберите "Command Prompt"
echo.

echo 5️⃣ ПЕРЕЗАПУСТИТЬ CURSOR:
echo    • Закройте и откройте Cursor заново
echo    • Проверьте, что терминал теперь CMD
echo.

echo.
echo ✅ ПРЕИМУЩЕСТВА CMD:
echo    • Отлично работает с кириллицей
echo    • Простой и надежный
echo    • Совместим с Windows
echo    • Не имеет проблем с кодировкой
echo.

echo 🚀 ГОТОВЫЕ CMD СКРИПТЫ:
echo    • 🚀 CMD ЗАПУСК FRONTEND.cmd
echo    • 🖥️ CMD ЗАПУСК BACKEND.cmd  
echo    • 🔄 CMD ПОЛНЫЙ СТЕК.cmd
echo.

echo 🔍 ПРОВЕРКА НАСТРОЙКИ:
echo    После настройки откройте терминал в Cursor:
echo    • Должен показать: Microsoft Windows [Version ...]
echo    • Вместо: PowerShell 7.x.x
echo.

echo 📝 ДОПОЛНИТЕЛЬНЫЕ НАСТРОЙКИ:
echo    В настройках Cursor можно также установить:
echo    • "Terminal › Integrated › Shell: Windows" → cmd.exe
echo    • "Terminal › Integrated › Shell Args: Windows" → []
echo.

echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    ⚙️ НАСТРОЙКА ЗАВЕРШЕНА!
echo ═══════════════════════════════════════════════════════════════════════════════
echo.

echo 🎯 РЕЗУЛЬТАТ:
echo    После настройки Cursor будет использовать CMD вместо PowerShell,
echo    что решит проблему с кириллицей в путях!
echo.

pause


