@echo off
title Super Toolbox Bootstrapper
echo ==========================================================
echo                 Super Toolbox Starter
echo ==========================================================
echo.

:: 1. Start Java Spring Boot Backend on port 8000
echo [1/3] Starting Java (Spring Boot) Backend Service on port 8000...
start "SuperBox-Java-Backend" cmd /c "cd backend && mvn spring-boot:run"

:: 2. Start Frontend server on port 3000
echo [2/3] Starting static Frontend Web Server on port 3000...
start "SuperBox-Static-Frontend" cmd /c "cd frontend && python -m http.server 3000"

:: 3. Wait for ports to boot up and open browser
echo [3/3] Waiting 5 seconds for services to initialize...
timeout /t 5 > nul

echo Opening Super Toolbox Dashboard in browser...
start http://localhost:3000

echo.
echo ==========================================================
echo Launcher completed successfully! Both servers are running.
echo ----------------------------------------------------------
echo * Dashboard URL: http://localhost:3000
echo * Java API URL:  http://localhost:8000
echo * To stop all services, run [stop.bat] in this directory.
echo ==========================================================
echo.
pause
