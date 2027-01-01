@echo off
cd /d "%~dp0"
title Crown Clash - Launcher

set "NODE=%~dp0runtime\node.exe"
if not exist "%NODE%" set "NODE=node"

powershell -NoProfile -Command "if (Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"
if errorlevel 1 (
  echo Starting Crown Clash server...
  if exist "%~dp0runtime\node.exe" (
    start "Crown Clash Server" /min "%~dp0runtime\node.exe" server.js
  ) else (
    start "Crown Clash Server" /min cmd /c "node server.js"
  )
  ping -n 3 127.0.0.1 >nul
) else (
  echo Crown Clash server is already running on port 3000.
)

rem Prefer a dedicated app window (Edge / Chrome app mode: no tabs, no address bar)
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%LocalAppData%\Microsoft\Edge\Application\msedge.exe"
set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME%" set "CHROME=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME%" set "CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe"

if exist "%EDGE%" goto :launch_edge
if exist "%CHROME%" goto :launch_chrome
start "" "http://localhost:3000"
exit /b 0

:launch_edge
start "" "%EDGE%" --app=http://localhost:3000 --window-size=600,920 --disable-features=Translate
exit /b 0

:launch_chrome
start "" "%CHROME%" --app=http://localhost:3000 --window-size=600,920 --disable-features=Translate
exit /b 0
