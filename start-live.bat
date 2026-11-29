@echo off
title Launch Vedic Astrology Platform
echo ========================================================
echo   Launching Vedic Astrology Platform (Live Stack)
echo ========================================================
powershell -ExecutionPolicy Bypass -File "%~dp0start-dev.ps1"
pause
