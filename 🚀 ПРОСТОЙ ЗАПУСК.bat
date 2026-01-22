@echo off
title ArtSquare Launcher
color 0A

echo.
echo ========================================
echo    🚀 ArtSquare Simple Launcher 🚀
echo ========================================
echo.

echo 📂 Current directory: %CD%
echo.

echo 🔍 Checking Node.js...
node --version
if errorlevel 1 (
    echo ❌ Node.js not found! Please install Node.js first.
    echo 📥 Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo 🔍 Checking if backend is running...
curl -s http://localhost:3001/health >nul 2>&1
if errorlevel 1 (
    echo ⚠️  Backend not running. Starting backend...
    echo.
    start "Backend Server" cmd /c "cd /d %~dp0backend && npm start"
    echo ⏳ Waiting for backend to start...
    timeout /t 3 /nobreak >nul
) else (
    echo ✅ Backend is already running
)

echo.
echo 🚀 Starting frontend...
echo 📱 Frontend will open at: http://localhost:5173
echo.

cd /d "%~dp0"
npm run dev

pause







