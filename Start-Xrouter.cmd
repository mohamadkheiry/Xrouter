@echo off
setlocal
cd /d "%~dp0"
if not exist ".next\standalone\custom-server.js" (
  echo Build Xrouter first with npm run build
  pause
  exit /b 1
)
echo Xrouter dashboard: http://127.0.0.1:21128/dashboard
echo Press Ctrl+C to stop the server.
node scripts\start-xrouter.cjs
if errorlevel 1 pause
