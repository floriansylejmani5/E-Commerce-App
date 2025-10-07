@echo off
echo Starting E-Commerce Application...
echo.

echo Starting Backend Server...
start "Backend" cmd /k "cd /d %~dp0backend && npm run dev"

echo Waiting 3 seconds...
timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Application is starting...
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5001
echo.
echo Press any key to exit...
pause >nul
