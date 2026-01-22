@echo off
chcp 65001 >nul
echo ═══════════════════════════════════════════════
echo   📊 ПРОВЕРКА ДАННЫХ В БАЗЕ
echo ═══════════════════════════════════════════════
echo.

echo 🔍 Проверяем backend/data/db.json...
echo.

if not exist "data\db.json" (
    echo ❌ Файл db.json не найден!
    pause
    exit /b
)

echo ✅ Файл найден!
echo.
echo 📈 Статистика:
echo.

type data\db.json | findstr /C:"\"id\"" | find /c "\"id\"" > temp.txt
set /p total=<temp.txt
del temp.txt

echo   Всего записей с ID: %total%

echo.
echo 📁 Структура данных:
echo.

type data\db.json | findstr /C:"\"people\":"
type data\db.json | findstr /C:"\"artists\":"
type data\db.json | findstr /C:"\"galleries\":"
type data\db.json | findstr /C:"\"events\":"
type data\db.json | findstr /C:"\"comments\":"
type data\db.json | findstr /C:"\"friends\":"

echo.
echo ═══════════════════════════════════════════════
echo   ✅ Проверка завершена!
echo ═══════════════════════════════════════════════
echo.
pause








