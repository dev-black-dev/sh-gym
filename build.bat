@echo off
title SH.FITNESS CLUB - Production Build
cd /d "%~dp0"

rem ---------- Check Node.js ----------
where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js is NOT installed. Get the free LTS from https://nodejs.org
  echo.
  pause
  exit /b 1
)

rem ---------- Install dependencies if missing ----------
if not exist "node_modules\vite" (
  echo [*] Installing dependencies first...
  echo.
  call npm install
  if errorlevel 1 (
    echo [X] Installation failed. Check your internet connection.
    pause
    exit /b 1
  )
  echo.
)

rem ---------- Build ----------
echo [*] Building the production site into the "dist" folder...
echo.
call npm run build
if errorlevel 1 (
  echo.
  echo [X] Build failed.
  pause
  exit /b 1
)

echo.
echo ============================================
echo    [OK] Build complete!
echo.
echo    Ready-to-upload folder:  dist
echo    Upload its contents to any web host
echo    ^(Netlify, Vercel, cPanel, etc.^)
echo.
echo    Preview it on this PC first:
echo       1. Run:  npm run preview
echo       2. Open: http://localhost:4173
echo ============================================
echo.
pause
