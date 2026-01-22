@echo off
chcp 65001 >nul
echo.
echo ╔════════════════════════════════════════════╗
echo ║   💾 СОХРАНЕНИЕ И ЗАПУСК ARTSQUARE        ║
echo ╚════════════════════════════════════════════╝
echo.

cd /d "%~dp0"

echo ✅ Проект находится в папке:
cd
echo.

echo 📂 Файлы проекта:
dir /b src\*.jsx
echo.

echo ✨ Всё готово! Запускаю проект...
echo.

npm run dev

pause

