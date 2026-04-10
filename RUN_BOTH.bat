@echo off
echo ========================================
echo   Starting CareerNavigator
echo ========================================
echo.
echo Starting Backend Server...
echo.

start "CareerNavigator Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
echo.

start "CareerNavigator Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo   Both servers are starting!
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
echo Two new windows will open.
echo Close this window or press any key...
pause >nul
