# Power Fault Detection System - PowerShell Launcher
# This script uses the full Python path to work around PATH issues

$PYTHON_PATH = "C:\Users\edson\AppData\Local\Programs\Python\Python314\python.exe"
$PROJECT_DIR = "c:\Users\edson\Documents\Power Fault Detection"

# Change to project directory
Set-Location $PROJECT_DIR

Write-Host "============================================================" -ForegroundColor Green
Write-Host "Power Fault Detection System - Dashboard Launcher" -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Green
Write-Host ""

# Check if Python exists
if (-not (Test-Path $PYTHON_PATH)) {
    Write-Host "ERROR: Python not found at $PYTHON_PATH" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✓ Python found: $PYTHON_PATH" -ForegroundColor Green
Write-Host ""

# Show menu
Write-Host "What would you like to do?" -ForegroundColor Cyan
Write-Host ""
Write-Host "1) Launch Dashboard (RECOMMENDED)" -ForegroundColor Yellow
Write-Host "2) Generate Data" -ForegroundColor Yellow
Write-Host "3) Train Models" -ForegroundColor Yellow
Write-Host "4) Start REST API" -ForegroundColor Yellow
Write-Host "5) View Configuration" -ForegroundColor Yellow
Write-Host "6) Exit" -ForegroundColor Yellow
Write-Host ""

$choice = Read-Host "Enter your choice (1-6)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Launching Streamlit Dashboard..." -ForegroundColor Green
        Write-Host "Opening: http://localhost:8501" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "This may take 10-20 seconds on first run..." -ForegroundColor Yellow
        Write-Host ""
        & $PYTHON_PATH -m streamlit run dashboard/app.py
        break
    }
    "2" {
        Write-Host ""
        Write-Host "Generating synthetic data..." -ForegroundColor Green
        & $PYTHON_PATH src/data_generator.py
        Read-Host "Press Enter to continue"
        break
    }
    "3" {
        Write-Host ""
        Write-Host "Training ML models..." -ForegroundColor Green
        & $PYTHON_PATH src/model_training.py
        Read-Host "Press Enter to continue"
        break
    }
    "4" {
        Write-Host ""
        Write-Host "Starting REST API..." -ForegroundColor Green
        Write-Host "API available at: http://localhost:5000" -ForegroundColor Cyan
        & $PYTHON_PATH backend/app.py
        break
    }
    "5" {
        Write-Host ""
        Write-Host "Viewing configuration..." -ForegroundColor Green
        & $PYTHON_PATH config.py
        Read-Host "Press Enter to continue"
        break
    }
    "6" {
        exit 0
    }
    default {
        Write-Host "Invalid choice" -ForegroundColor Red
    }
}
