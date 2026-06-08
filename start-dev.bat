@echo off
cd /d "%~dp0"
echo.
echo  Elevate Careers - Starting dev server...
echo.

if not exist "node_modules\" (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo npm install failed.
    pause
    exit /b 1
  )
)

echo.
echo  Open in browser:  http://localhost:3000
echo  Press Ctrl+C to stop.
echo.

call npm run dev
pause
