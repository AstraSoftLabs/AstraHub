@echo off
chcp 65001 >nul
title Astra Hub
where node >nul 2>nul
if not errorlevel 1 goto start
echo Brakuje programu Node.js 22 lub nowszego: https://nodejs.org
echo Bez Node.js zainstaluj Astra Hub z pliku MSI.
echo.
echo Node.js 22 or newer is missing: https://nodejs.org
echo Without Node.js, install Astra Hub from the MSI file.
pause
exit /b 1
:start
node "%~dp0serwer.mjs"
if errorlevel 1 pause
