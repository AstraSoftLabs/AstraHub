@echo off
chcp 65001 >nul
title Centrum dowodzenia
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
if not "%WEZEL%"=="node" start "Centrum dowodzenia" cmd /c "echo Panel się nie uruchomił. Powód jest w zminimalizowanym oknie „Centrum dowodzenia” na pasku zadań.&pause"
pause
