@echo off
chcp 65001 >nul
color 0A
cls
echo.
echo     ╔══════════════════════════════════════════════════════╗
echo     ║                                                      ║
echo     ║         📦 ПЕРЕНОС ПРОЕКТА 📦                       ║
echo     ║                                                      ║
echo     ╚══════════════════════════════════════════════════════╝
echo.
echo     ⚠️  ПРОБЛЕМА: Кириллица в пути (C:\Users\Вова\...)
echo     ✅ РЕШЕНИЕ: Переносим проект в папку без кириллицы
echo.
echo     📁 ВАРИАНТЫ НОВОЙ ПАПКИ:
echo     1. C:\Projects\artsquare
echo     2. C:\Dev\artsquare
echo     3. C:\Coding\artsquare
echo     4. D:\Projects\artsquare (если есть диск D:)
echo.
echo     💡 РЕКОМЕНДУЕМ: C:\Projects\artsquare
echo.
set /p NEW_PATH="Введите путь (например: C:\Projects): "

if "%NEW_PATH%"=="" (
    echo ❌ Путь не указан! Используем по умолчанию C:\Projects
    set NEW_PATH=C:\Projects
)

echo.
echo 📁 Создаем папку: %NEW_PATH%
mkdir "%NEW_PATH%" 2>nul

echo.
echo 📦 Копируем artsquare в: %NEW_PATH%\artsquare
echo ⏳ Это может занять некоторое время...
echo.

xcopy "%~dp0" "%NEW_PATH%\artsquare\" /E /I /H /Y

if errorlevel 0 (
    echo.
    echo ╔══════════════════════════════════════════════════════╗
    echo ║              ✅ УСПЕШНО! ✅                         ║
    echo ╚══════════════════════════════════════════════════════╝
    echo.
    echo ✅ Проект скопирован в: %NEW_PATH%\artsquare
    echo.
    echo 📋 ЧТО ДЕЛАТЬ ДАЛЬШЕ:
    echo 1. Откройте папку: %NEW_PATH%\artsquare
    echo 2. Запустите: ⭐ ЗАПУСТИТЬ СЮДА.bat
    echo 3. Теперь все должно работать!
    echo.
    echo 💡 Можете удалить старую папку из:
    echo    C:\Users\Вова\.cursor\extensions\artsquare
    echo.
    set /p OPEN_FOLDER="Открыть новую папку? (y/n): "
    if /i "%OPEN_FOLDER%"=="y" (
        explorer "%NEW_PATH%\artsquare"
    )
) else (
    echo.
    echo ❌ Ошибка при копировании!
    echo Попробуйте скопировать папку вручную.
)

echo.
pause





