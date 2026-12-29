@echo off
chcp 65001 >nul
title Astra Hub
set "WEZEL=node"
if exist "%~dp0node.exe" set "WEZEL=%~dp0node.exe"
if not "%WEZEL%"=="node" goto start
where node >nul 2>nul
if not errorlevel 1 goto start
echo Brakuje programu Node.js. Najprościej zainstaluj panel z pliku MSI, który ma go w środku.
echo Możesz też pobrać Node.js w wersji LTS ze strony https://nodejs.org i uruchomić ten plik ponownie.
pause
exit /b 1
:start
"%WEZEL%" "%~dp0serwer.mjs"
if not errorlevel 1 exit /b
if not "%WEZEL%"=="node" start "Astra Hub" cmd /c "echo Panel się nie uruchomił. Powód jest w zminimalizowanym oknie „Astra Hub” na pasku zadań.&pause"
pause
