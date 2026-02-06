@echo off
COLOR 0A
title Setting Up React Dashboard

cd /d "%~dp0"

echo.
echo ========================================================
echo   REACT DASHBOARD - AUTOMATED SETUP
echo ========================================================
echo.

:: Step 1: Check Node.js
echo [1/5] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ❌ NODE.JS NOT FOUND!
    echo.
    echo Please install Node.js first:
    echo 1. Visit: https://nodejs.org/
    echo 2. Download LTS version
    echo 3. Install it
    echo 4. Run this script again
    echo.
    pause
    exit /b 1
)
node --version
echo ✓ Node.js is installed
echo.

:: Step 2: Stop any running processes
echo [2/5] Stopping previous servers...
taskkill /F /IM streamlit.exe >nul 2>&1
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul
echo ✓ Previous servers stopped
echo.

:: Step 3: Install React dependencies
echo [3/5] Installing React packages (may take 2-3 minutes first time)...
cd web
if not exist "node_modules" (
    echo    Installing packages...
    call npm install
    if errorlevel 1 (
        echo.
        echo ❌ Failed to install packages
        echo Try manually: cd web ^&^& npm install
        cd ..
        pause
        exit /b 1
    )
) else (
    echo ✓ Packages already installed
)
cd ..
echo ✓ React packages ready
echo.

:: Step 4: Ensure model is trained
echo [4/5] Checking AI model...
if not exist "models\fault_detection_model.pkl" (
    echo    Training model...
    if not exist "data\raw\power_system_data.csv" (
        python src\data_generator.py
    )
    python train.py
)
echo ✓ Model ready
echo.

:: Step 5: Start servers
echo [5/5] Starting servers...
echo.
echo ========================================================
echo   🚀 LAUNCHING REACT DASHBOARD
echo ========================================================
echo.
echo   API Server:  http://127.0.0.1:8000
echo   API Docs:    http://127.0.0.1:8000/docs
echo   Dashboard:   http://localhost:3000
echo.
echo   Two windows will open - keep both running!
echo ========================================================
echo.

:: Start API server
start "⚡ Power Fault API" cmd /k "cd /d "%~dp0" && cd api && echo Starting API Server... && python main.py"

:: Wait for API to start
timeout /t 4 /nobreak >nul

:: Start React dashboard
cd web
start "⚡ Power Fault Dashboard" cmd /k "echo Starting React Dashboard... && timeout /t 2 /nobreak >nul && start http://localhost:3000 && npm run dev"
cd ..

echo.
echo ✓ Servers starting...
echo ✓ Browser will open automatically
echo.
echo This window can be closed.
timeout /t 3
exit
