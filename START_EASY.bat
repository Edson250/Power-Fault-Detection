@echo off
COLOR 0B
title Power Fault Detection System - Easy Launcher

echo.
echo ================================================================
echo           POWER FAULT DETECTION SYSTEM
echo           Easy One-Click Launcher
echo ================================================================
echo.

:: Change to project directory
cd /d "%~dp0"

:: Step 1: Check Python
echo [1/5] Checking Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python not found!
    echo Please install Python from: https://www.python.org/downloads/
    pause
    exit /b 1
)
echo     ✓ Python found
echo.

:: Step 2: Install Python packages
echo [2/5] Installing Python packages...
pip install -q fastapi uvicorn pydantic scikit-learn pandas numpy joblib 2>nul
echo     ✓ Python packages ready
echo.

:: Step 3: Check if model exists, train if not
echo [3/5] Checking ML model...
if not exist "models\fault_detection_model.pkl" (
    echo     → Model not found, training now...
    echo     → This will take 1-2 minutes...
    
    :: Generate data first
    if not exist "data\raw\power_system_data.csv" (
        python src\data_generator.py
    )
    
    :: Train model
    python train.py
    if errorlevel 1 (
        echo ERROR: Model training failed!
        pause
        exit /b 1
    )
    echo     ✓ Model trained successfully
) else (
    echo     ✓ Model already exists
)
echo.

:: Step 4: Check Node.js and install web dependencies
echo [4/5] Checking Node.js...
where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo ================================================================
    echo WARNING: Node.js not found!
    echo.
    echo You have two options:
    echo   1. Use Streamlit (Simple, No Node.js needed)
    echo   2. Install Node.js for React dashboard
    echo ================================================================
    echo.
    set /p choice="Choose option (1 or 2): "
    
    if "!choice!"=="1" (
        echo.
        echo Starting Streamlit Dashboard...
        echo Open: http://localhost:8501
        echo.
        streamlit run app.py
        pause
        exit /b 0
    ) else (
        echo.
        echo Please install Node.js from: https://nodejs.org/
        echo Then run this script again.
        pause
        exit /b 1
    )
)

echo     ✓ Node.js found

:: Install web dependencies if needed
if not exist "web\node_modules" (
    echo     → Installing web packages (first time only)...
    cd web
    call npm install --silent
    cd ..
    echo     ✓ Web packages installed
) else (
    echo     ✓ Web packages already installed
)
echo.

:: Step 5: Start everything
echo [5/5] Starting servers...
echo.
echo ================================================================
echo   🚀 Starting Power Fault Detection System
echo ================================================================
echo.
echo   API Server:  http://127.0.0.1:8000
echo   API Docs:    http://127.0.0.1:8000/docs
echo   Dashboard:   http://localhost:3000
echo.
echo   Press Ctrl+C in any window to stop
echo ================================================================
echo.

:: Start API in new window
start "Power Fault API Server" cmd /k "cd /d "%~dp0api" && echo Starting API Server... && python main.py"

:: Wait a bit for API to start
timeout /t 3 /nobreak >nul

:: Start React in new window and open browser
start "Power Fault Dashboard" cmd /k "cd /d "%~dp0web" && echo Starting React Dashboard... && timeout /t 2 /nobreak >nul && start http://localhost:3000 && npm run dev"

echo.
echo ✓ Both servers started!
echo ✓ Dashboard will open in your browser automatically
echo.
echo This window can be closed.
echo.
pause
