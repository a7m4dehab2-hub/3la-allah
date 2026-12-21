@echo off
cd /d "%~dp0"
if not exist node_modules\qrcode call npm install --ignore-scripts --no-audit --no-fund
if errorlevel 1 exit /b 1
node server.js
