@echo off
echo ======================================================
echo  AI Resume Analyzer - Setup & Launch Script
echo ======================================================
echo.
echo Step 1: Installing Node.js dependencies...
call npm install --legacy-peer-deps
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: npm install failed. Please check Node.js installation.
    pause
    exit /b 1
)

echo.
echo Step 2: Starting Next.js 15 Dev Server...
echo The app will open at http://localhost:3000
echo.
call npm run dev
