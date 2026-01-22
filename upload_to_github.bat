@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ========================================
echo    ЗАГРУЗКА ARTSQUARE НА GITHUB
echo ========================================
echo.

REM Проверяем, инициализирован ли git
if not exist ".git" (
    echo Инициализация Git репозитория...
    git init
    echo.
)

REM Добавляем все файлы
echo Добавление файлов...
git add .
echo.

REM Создаем коммит
echo Создание коммита...
git commit -m "ARTSQUARE - Art Social Network Platform v1.0"
echo.

REM Устанавливаем основную ветку
git branch -M main

REM Добавляем remote (если еще нет)
git remote remove origin 2>nul
git remote add origin https://github.com/bashnyaproject-oss/ARTSQUARE.git
echo.

REM Пушим на GitHub
echo Загрузка на GitHub...
git push -u origin main --force
echo.

echo ========================================
echo    ГОТОВО! Проект загружен на GitHub
echo    https://github.com/bashnyaproject-oss/ARTSQUARE
echo ========================================
echo.
pause

