@echo off
title Super Toolbox Stopper
echo ==========================================================
echo                 Super Toolbox Stopper
echo ==========================================================
echo.

:: 1. Shutdown Java Backend (Port 8000)
echo Detecting and stopping Java service on port 8000...
set "found_backend=0"
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8000" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>nul
    echo Successfully killed Java process on port 8000 with PID %%a
    set "found_backend=1"
)
if "%found_backend%"=="0" (
    echo No active process found on port 8000.
)

echo.

:: 2. Shutdown Frontend (Port 3000)
echo Detecting and stopping Frontend service on port 3000...
set "found_frontend=0"
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3000" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>nul
    echo Successfully killed Frontend process on port 3000 with PID %%a
    set "found_frontend=1"
)
if "%found_frontend%"=="0" (
    echo No active process found on port 3000.
)

echo.
echo ==========================================================
echo All services have been successfully stopped!
echo ==========================================================
echo.
pause
