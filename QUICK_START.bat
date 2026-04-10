@echo off
echo ========================================
echo CareerNavigator - Quick Start
echo ========================================
echo.

echo Step 1: Installing Backend Dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo Step 2: Installing Frontend Dependencies...
cd ../frontend
call npm install
if errorlevel 1 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Setup your database (see LOCAL_SETUP_GUIDE.md)
echo 2. Configure .env files
echo 3. Run: npm run dev (in backend folder)
echo 4. Run: npm run dev (in frontend folder)
echo.
echo Press any key to exit...
pause >nul
