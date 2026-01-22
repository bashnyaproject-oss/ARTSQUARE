@echo off
chcp 65001 >nul
echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    🛠️ РЕШЕНИЕ ПРОБЛЕМЫ С POWERSHELL И КИРИЛЛИЦЕЙ
echo ═══════════════════════════════════════════════════════════════════════════════
echo.

echo 🎯 ПРОБЛЕМА:
echo    PowerShell в Cursor не может обработать кириллицу в пути:
echo    C:\Users\Вова\.cursor\extensions\artsquare
echo.

echo 💡 РЕШЕНИЯ:
echo.

echo 🔧 РЕШЕНИЕ 1: ИСПОЛЬЗОВАТЬ BAT ФАЙЛЫ (РЕКОМЕНДУЕТСЯ)
echo.
echo    ✅ Создано множество .bat файлов для обхода PowerShell:
echo       🎨 ЗАПУСТИТЬ САЙТ.bat - Запуск frontend
echo       🖥️ ЗАПУСК_BACKEND.bat - Запуск backend
echo       🔄 СТАРТ.bat - Полный стек
echo       🧪 ТЕСТ РЕАКТА.bat - Тестирование
echo.
echo    ✅ Преимущества:
echo       - Работают с кириллицей
echo       - Не зависят от PowerShell
echo       - Простота использования
echo.

echo 📁 РЕШЕНИЕ 2: ПЕРЕМЕСТИТЬ ПРОЕКТ
echo.
echo    Создать папку без кириллицы и скопировать туда проект:
echo.
set /p choice="Хотите создать копию в C:\Projects\artsquare? (y/n): "
if /i "%choice%"=="y" (
    echo.
    echo 🔄 Создаю папку C:\Projects\artsquare...
    mkdir "C:\Projects" 2>nul
    mkdir "C:\Projects\artsquare" 2>nul
    
    echo 📁 Копирую файлы проекта...
    xcopy "*" "C:\Projects\artsquare\" /E /I /H /Y /Q
    
    if %errorlevel% equ 0 (
        echo ✅ Проект успешно скопирован в C:\Projects\artsquare
        echo.
        echo 🚀 Теперь можно запускать команды из этой папки:
        echo    cd C:\Projects\artsquare
        echo    npm run dev
        echo.
    ) else (
        echo ❌ Ошибка при копировании. Попробуйте от имени администратора.
        echo.
    )
) else (
    echo.
    echo 📋 Инструкция для ручного перемещения:
    echo    1. Создать папку C:\Projects\artsquare
    echo    2. Скопировать туда все файлы проекта
    echo    3. Открыть проект из новой папки
    echo.
)

echo ⚙️ РЕШЕНИЕ 3: НАСТРОИТЬ POWERSHELL
echo.
echo    Можно попробовать настроить PowerShell для работы с кириллицей:
echo.
echo    📝 Создать профиль PowerShell:
echo       New-Item -Path $PROFILE -Type File -Force
echo.
echo    📝 Добавить в профиль:
echo       [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
echo       $OutputEncoding = [System.Text.Encoding]::UTF8
echo.
echo    ⚠️  Но это сложнее и может не помочь в Cursor.
echo.

echo 🎯 РЕКОМЕНДАЦИЯ:
echo.
echo    ✅ ИСПОЛЬЗУЙТЕ BAT ФАЙЛЫ!
echo    Они специально созданы для обхода проблемы с PowerShell.
echo.
echo    🚀 Для запуска проекта:
echo    1. Двойной клик на 🎨 ЗАПУСТИТЬ САЙТ.bat
echo    2. Или используйте другие созданные .bat файлы
echo.

echo 📊 СТАТИСТИКА СОЗДАННЫХ ФАЙЛОВ:
echo.
echo    🎨 ЗАПУСТИТЬ САЙТ.bat - Основной запуск frontend
echo    🖥️ ЗАПУСК_BACKEND.bat - Запуск backend
echo    🔄 СТАРТ.bat - Полный стек
echo    🧪 ТЕСТ РЕАКТА.bat - Тестирование
echo    💾 ФИНАЛЬНОЕ СОХРАНЕНИЕ.bat - Сохранение проекта
echo    🔍 ДИАГНОСТИКА POWERSHELL.bat - Диагностика проблемы
echo    🛠️ РЕШЕНИЕ ПРОБЛЕМЫ POWERSHELL.bat - Этот файл
echo.

echo ═══════════════════════════════════════════════════════════════════════════════
echo    🛠️ ПРОБЛЕМА РЕШЕНА - ИСПОЛЬЗУЙТЕ BAT ФАЙЛЫ!
echo ═══════════════════════════════════════════════════════════════════════════════
echo.
pause


