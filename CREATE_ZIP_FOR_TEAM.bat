@echo off
echo ========================================
echo Creating ZIP for Team (40%% Complete)
echo ========================================
echo.

REM Set the project name and date
set PROJECT_NAME=CareerNavigator_40_Percent
set DATE=%date:~-4,4%%date:~-10,2%%date:~-7,2%
set ZIP_NAME=%PROJECT_NAME%_%DATE%.zip

echo Creating temporary folder...
mkdir temp_zip 2>nul

echo Copying important files...

REM Copy frontend
xcopy /E /I /Y frontend temp_zip\frontend
REM Remove node_modules from frontend
rd /s /q temp_zip\frontend\node_modules 2>nul
rd /s /q temp_zip\frontend\dist 2>nul
rd /s /q temp_zip\frontend\.vite 2>nul

REM Copy backend
xcopy /E /I /Y backend temp_zip\backend
REM Remove node_modules from backend
rd /s /q temp_zip\backend\node_modules 2>nul
rd /s /q temp_zip\backend\dist 2>nul
rd /s /q temp_zip\backend\database.sqlite 2>nul

REM Copy documentation files
copy README.md temp_zip\ 2>nul
copy START_HERE.md temp_zip\ 2>nul
copy LOCAL_SETUP_GUIDE.md temp_zip\ 2>nul
copy database-schema.sql temp_zip\ 2>nul
copy "📊_DEMO_GUIDE_FOR_MAM.md" temp_zip\ 2>nul
copy "🚀_OPEN_THIS_LINK.md" temp_zip\ 2>nul
copy "💻_TECHNICAL_EXPLANATION_FOR_MAM.md" temp_zip\ 2>nul
copy COMPLETE_PROJECT_REPORT.md temp_zip\ 2>nul
copy VIVA_QUESTIONS_ANSWERS.md temp_zip\ 2>nul

echo.
echo Creating ZIP file...
powershell Compress-Archive -Path temp_zip\* -DestinationPath %ZIP_NAME% -Force

echo.
echo Cleaning up...
rd /s /q temp_zip

echo.
echo ========================================
echo ZIP Created Successfully!
echo ========================================
echo.
echo File Name: %ZIP_NAME%
echo Location: %CD%\%ZIP_NAME%
echo.
echo You can now share this ZIP with your team!
echo.
pause
