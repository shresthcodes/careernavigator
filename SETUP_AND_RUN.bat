@echo off
echo ========================================
echo   CareerNavigator - 40%% Setup Script
echo ========================================
echo.

echo [1/5] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download from: https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js is installed
echo.

echo [2/5] Checking PostgreSQL installation...
psql --version >nul 2>&1
if errorlevel 1 (
    echo WARNING: PostgreSQL not found in PATH
    echo Please install from: https://www.postgresql.org/download/windows/
    echo.
)
echo.

echo [3/5] Installing Backend Dependencies...
cd backend
if not exist node_modules (
    echo Installing backend packages...
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install backend dependencies
        pause
        exit /b 1
    )
) else (
    echo ✓ Backend dependencies already installed
)
cd ..
echo.

echo [4/5] Installing Frontend Dependencies...
cd frontend
if not exist node_modules (
    echo Installing frontend packages...
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install frontend dependencies
        pause
        exit /b 1
    )
) else (
    echo ✓ Frontend dependencies already installed
)
cd ..
echo.

echo [5/5] Checking Environment Files...
if not exist backend\.env (
    echo Creating backend .env file...
    (
        echo PORT=5000
        echo DATABASE_URL=postgresql://postgres:postgres@localhost:5432/careernavigator
        echo JWT_SECRET=your_super_secret_key_change_this_in_production_12345
        echo NODE_ENV=development
        echo FRONTEND_URL=http://localhost:5173
    ) > backend\.env
    echo ✓ Created backend/.env
) else (
    echo ✓ backend/.env exists
)

if not exist frontend\.env (
    echo Creating frontend .env file...
    (
        echo VITE_API_URL=http://localhost:5000/api
    ) > frontend\.env
    echo ✓ Created frontend/.env
) else (
    echo ✓ frontend/.env exists
)
echo.

echo ========================================
echo   Setup Complete! 🎉
echo ========================================
echo.
echo NEXT STEPS:
echo.
echo 1. Make sure PostgreSQL is running
echo 2. Create database: CREATE DATABASE careernavigator;
echo 3. Run database schema from database-schema.sql
echo.
echo TO START THE APPLICATION:
echo.
echo Option 1 - Run both (recommended):
echo   Double-click: RUN_BOTH.bat
echo.
echo Option 2 - Run separately:
echo   Terminal 1: cd backend ^&^& npm run dev
echo   Terminal 2: cd frontend ^&^& npm run dev
echo.
echo Frontend will be at: http://localhost:5173
echo Backend will be at: http://localhost:5000
echo.
pause
