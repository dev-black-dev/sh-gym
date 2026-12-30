@echo off
setlocal
title SH.FITNESS CLUB - Launcher
cd /d "%~dp0"

echo ============================================
echo    SH.FITNESS CLUB  -  Starting up...
echo ============================================
echo.

rem ---------- 1) Check that Node.js is installed ----------
where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js is NOT installed on this PC.
  echo     1. Go to:  https://nodejs.org
  echo     2. Download the free "LTS" version and install it.
  echo     3. Then double-click this file again.
  echo.
  pause
  exit /b 1
)

for /f "delims=" %%v in ('node -v') do set NODEV=%%v
echo [OK] Node.js %NODEV% found.
echo.

rem ---------- 2) Install dependencies on first run ----------
if not exist "node_modules\vite" (
  echo [*] First run detected - installing dependencies.
  echo     This happens only once ^(1-2 minutes, needs internet^)...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo [X] Installation failed. Check your internet connection and run this file again.
    echo.
    pause
    exit /b 1
  )
  echo.
  echo [OK] Dependencies installed.
  echo.
)

rem ---------- 3) Open the browser once the server is up ----------
start "" cmd /c "timeout /t 5 /nobreak >nul && start http://localhost:5173"

rem ---------- 4) Start the site ----------
echo ============================================
echo    Site running at:   http://localhost:5173
echo    Your browser will open automatically.
echo.
echo    Keep this window OPEN while using the site.
echo    Close this window to stop the site.
echo ============================================
echo.
call npm run dev

echo.
echo Server stopped.
pause
