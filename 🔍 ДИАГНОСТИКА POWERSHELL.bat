@echo off
chcp 65001 >nul
echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    🔍 ДИАГНОСТИКА ПРОБЛЕМЫ С POWERSHELL И КИРИЛЛИЦЕЙ
echo ═══════════════════════════════════════════════════════════════════════════════
echo.

echo 📅 Дата диагностики: %date% %time%
echo.

echo 🔍 АНАЛИЗ ТЕКУЩЕЙ СИТУАЦИИ:
echo.

echo 📁 Текущий путь к проекту:
echo    %cd%
echo.

echo 👤 Пользователь системы:
echo    %USERNAME%
echo.

echo 🏠 Профиль пользователя:
echo    %USERPROFILE%
echo.

echo 🔧 Версия Windows:
ver
echo.

echo 💻 Архитектура системы:
echo %PROCESSOR_ARCHITECTURE%
echo.

echo 🌐 Локаль системы:
echo %LANG%
echo.

echo 📊 Переменные окружения:
echo    TEMP: %TEMP%
echo    TMP: %TMP%
echo.

echo 🔍 ПРОВЕРКА КИРИЛЛИЦЫ В ПУТИ:
echo.
set "current_path=%cd%"
echo    Путь содержит кириллицу: 
if "%current_path%" neq "%current_path:А=%" echo    ✅ ДА - есть кириллические символы
if "%current_path%" equ "%current_path:А=%" echo    ❌ НЕТ - только латинские символы

echo.
echo 🔍 ПРОВЕРКА ПРОБЛЕМЫ:
echo.
echo    Проблема: PowerShell в Cursor не может корректно обработать
echo    кириллические символы в пути к проекту.
echo.
echo    Текущий путь: %cd%
echo    Содержит: Вова (кириллица)
echo.

echo 💡 РЕШЕНИЯ:
echo.
echo    1. 🚀 ИСПОЛЬЗОВАТЬ BAT ФАЙЛЫ (рекомендуется):
echo       - Созданные .bat файлы обходят PowerShell
echo       - Запускаются через Command Prompt
echo       - Работают с кириллицей корректно
echo.
echo    2. 📁 ПЕРЕМЕСТИТЬ ПРОЕКТ:
echo       - Скопировать в C:\Projects\artsquare
echo       - Или другую папку без кириллицы
echo.
echo    3. ⚙️ НАСТРОИТЬ POWERSHELL:
echo       - Изменить кодировку на UTF-8
echo       - Настроить профиль PowerShell
echo.

echo 🔍 ПОЧЕМУ РАНЬШЕ РАБОТАЛО:
echo.
echo    Возможные причины:
echo    ✅ Проект был в папке без кириллицы
echo    ✅ Использовался Command Prompt вместо PowerShell
echo    ✅ Другие настройки системы
echo    ✅ Другая версия Cursor/Windows
echo.

echo 🚀 РЕКОМЕНДУЕМЫЕ ДЕЙСТВИЯ:
echo.
echo    1. Использовать созданные .bat файлы для запуска
echo    2. Не запускать команды через PowerShell в Cursor
echo    3. При необходимости - переместить проект
echo.

echo ═══════════════════════════════════════════════════════════════════════════════
echo    🔍 ДИАГНОСТИКА ЗАВЕРШЕНА!
echo ═══════════════════════════════════════════════════════════════════════════════
echo.
pause


