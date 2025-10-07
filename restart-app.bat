@echo off
echo Restarting E-Commerce Application...
echo.

echo Stopping any running processes...
taskkill /f /im node.exe 2>nul

echo.
echo Starting Backend...
start "Backend" cmd /k "cd backend && npm run dev"

echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul

echo.
echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo Application is starting...
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo.
echo Press any key to exit...
pause >nul
