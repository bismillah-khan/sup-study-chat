@echo off
REM Setup script for Sup Study Chat development environment (Windows)

echo ======================================
echo Sup Study Chat - Development Setup (Windows)
echo ======================================

REM Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python is not installed or not in PATH
    exit /b 1
)

for /f "tokens=2" %%i in ('python --version 2^>^&1') do set PYTHON_VERSION=%%i
echo Python Version: %PYTHON_VERSION%

REM Check Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo Warning: Node.js is not installed (required for frontend)
) else (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo Node Version: !NODE_VERSION!
)

REM Backend Setup
echo.
echo Setting up Backend...
cd backend

REM Create virtual environment
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies
echo Installing Python dependencies...
python -m pip install --upgrade pip setuptools wheel
pip install -r requirements.txt

REM Copy env file
if not exist ".env" (
    echo Creating .env file...
    copy ..\\.env.example .env
    echo Please edit .env with your configuration
)

echo ✓ Backend setup complete

REM Frontend Setup
echo.
echo Setting up Frontend...
cd ..\frontend

REM Install dependencies
if not exist "node_modules" (
    echo Installing Node.js dependencies...
    call npm install
)

REM Copy env file
if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
    echo Please edit .env with your configuration
)

cd ..

echo ✓ Frontend setup complete

echo.
echo ======================================
echo Setup Complete!
echo ======================================
echo.
echo Next steps:
echo 1. Configure backend\.env
echo 2. Configure frontend\.env
echo 3. Download models: python scripts\download_models.py
echo 4. Start backend: cd backend ^&^& python src\main.py
echo 5. Start frontend: cd frontend ^&^& npm start
echo.
pause
