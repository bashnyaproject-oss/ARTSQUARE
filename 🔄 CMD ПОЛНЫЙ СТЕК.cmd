@echo off
chcp 65001 >nul
title ArtSquare Full Stack - CMD
color 0E

echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    🔄 ART SQUARE FULL STACK - CMD ТЕРМИНАЛ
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

echo 📦 Проверяю зависимости frontend...
if not exist "node_modules" (
    echo 📥 Устанавливаю зависимости frontend...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Ошибка установки зависимостей frontend!
        pause
        exit /b 1
    )
    echo ✅ Зависимости frontend установлены!
) else (
    echo ✅ Зависимости frontend найдены!
)

echo.
echo 📦 Проверяю зависимости backend...
cd backend
if not exist "node_modules" (
    echo 📥 Устанавливаю зависимости backend...
    npm install
    if %errorlevel% neq 0 (
        echo ❌ Ошибка установки зависимостей backend!
        pause
        exit /b 1
    )
    echo ✅ Зависимости backend установлены!
) else (
    echo ✅ Зависимости backend найдены!
)

echo.
echo 🚀 Запускаю backend сервер в фоне...
start "ArtSquare Backend" cmd /k "cd /d %cd% && npm start"

echo ⏳ Жду 3 секунды для запуска backend...
timeout /t 3 /nobreak >nul

echo.
echo 🚀 Запускаю frontend сервер...
cd ..
echo.
echo 🌐 Сайт будет доступен по адресу: http://localhost:5173
echo 🌐 API будет доступен по адресу: http://localhost:3001
echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    🔄 FULL STACK ЗАПУЩЕН ЧЕРЕЗ CMD!
echo ═══════════════════════════════════════════════════════════════════════════════
echo.

npm run dev


