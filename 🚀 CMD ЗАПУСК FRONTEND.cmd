@echo off
chcp 65001 >nul
title ArtSquare Frontend - CMD
color 0A

echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    🚀 ART SQUARE FRONTEND - CMD ТЕРМИНАЛ
echo ═══════════════════════════════════════════════════════════════════════════════
echo.

echo 📅 Запуск: %date% %time%
echo 📁 Папка: %cd%
echo.

echo 🔍 Проверяю наличие Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js не найден! Установите Node.js с https://nodejs.org
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js найден:
node --version
echo.

echo 🔍 Проверяю наличие npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm не найден!
    echo.
    pause
    exit /b 1
)

echo ✅ npm найден:
npm --version
echo.

echo 📦 Проверяю зависимости...
if not exist "node_modules" (
    echo 📥 Устанавливаю зависимости...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Ошибка установки зависимостей!
        pause
        exit /b 1
    )
    echo ✅ Зависимости установлены!
) else (
    echo ✅ Зависимости найдены!
)

echo.
echo 🚀 Запускаю frontend сервер...
echo 🌐 Сайт будет доступен по адресу: http://localhost:5173
echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    🎨 FRONTEND ЗАПУЩЕН ЧЕРЕЗ CMD!
echo ═══════════════════════════════════════════════════════════════════════════════
echo.

npm run dev


