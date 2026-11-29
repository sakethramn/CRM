@echo off
title Mahivar INC. CRM Launcher
color 0A
cls
echo ========================================================
echo         MAHIVAR INC. - CRM & BUSINESS SUITE             
echo             Revolutionising Technology                   
echo ========================================================
echo.
echo Launching local server...
echo.

cd /d "C:\Users\saket\Desktop\Mahivar-INC-CRM"

:: Delay 2 seconds then open browser automatically
timeout /t 2 /nobreak >nul
start "" "http://localhost:5173"

:: Start Vite Dev Server
npm run dev
