@echo off
chcp 65001 >nul
title ArtSquare Backend - CMD
color 0B

echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    🖥️ ART SQUARE BACKEND - CMD ТЕРМИНАЛ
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

echo 📁 Перехожу в папку backend...
cd backend
if %errorlevel% neq 0 (
    echo ❌ Папка backend не найдена!
    echo.
    pause
    exit /b 1
)

echo ✅ Перешел в папку backend: %cd%
echo.

echo 📦 Проверяю зависимости backend...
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
echo 🚀 Запускаю backend сервер...
echo 🌐 API будет доступен по адресу: http://localhost:3001
echo.
echo ═══════════════════════════════════════════════════════════════════════════════
echo    🖥️ BACKEND ЗАПУЩЕН ЧЕРЕЗ CMD!
echo ═══════════════════════════════════════════════════════════════════════════════
echo.

npm start


