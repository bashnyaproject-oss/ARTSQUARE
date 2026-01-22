@echo off
cd /d "%~dp0"
echo ================================
echo  ArtSquare Backend Server
echo ================================
echo.
echo Установка зависимостей...
call npm install
echo.
echo Запуск сервера...
node server.js
pause








