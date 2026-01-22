@echo off
chcp 65001 >nul
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║          ➡️  ПЕРЕХОД В НОВУЮ ПАПКУ ➡️                    ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo ⚠️  ВЫ В СТАРОЙ ПАПКЕ С КИРИЛЛИЦЕЙ!
echo.
echo 📁 Старая папка: %~dp0
echo 📁 Новая папка:  C:\Projects\artsquare
echo.
echo ✅ Открываем новую папку...
echo.

start explorer.exe "C:\Projects\artsquare"

timeout /t 2 /nobreak >nul

echo.
echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║          ✅ НОВАЯ ПАПКА ОТКРЫТА! ✅                      ║
echo ║                                                           ║
echo ║          📁 C:\Projects\artsquare                         ║
echo ║                                                           ║
echo ║          Дважды кликните:                                 ║
echo ║          🚀 ПРОСТОЙ ЗАПУСК.bat                           ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.

pause



