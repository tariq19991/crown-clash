@echo off
cd /d "%~dp0"
title Crown Clash - Server

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo [ERROR] Node.js is not installed. Download it from https://nodejs.org
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\express" (
  echo Installing game packages for the first time...
  call npm install
)

powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"
if errorlevel 1 (
  echo Starting Crown Clash server...
  start "Crown Clash Server" cmd /k "chcp 65001 >nul & node server.js"
  ping -n 3 127.0.0.1 >nul
) else (
  echo Server is already running on port 3000.
)

echo Opening Crown Clash in your browser...
start "" "http://localhost:3000"
exit /b 0
