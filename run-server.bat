@echo off
title MOIZYSHOP Backend Server
color 0B
echo =========================================================
echo    MENJALANKAN MOIZYSHOP REST API BACKEND SERVER...
echo =========================================================
echo.
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0backend\server.ps1"
pause

