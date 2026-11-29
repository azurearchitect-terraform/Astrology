# Start Vedic Astrology Platform (FastAPI Backend + Next.js Frontend)
Write-Host "==========================================================" -ForegroundColor Yellow
Write-Host "  VEDIC ASTROLOGY PLATFORM - LAUNCHING LIVE STACK" -ForegroundColor Gold
Write-Host "==========================================================" -ForegroundColor Yellow

$scriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendDir = Join-Path $scriptRoot "vedic-engine"
$frontendDir = Join-Path $scriptRoot "astro-hybrid-next"

# 1. Start FastAPI Backend (Port 8000)
Write-Host "`n[1/3] Starting Vedic Engine API (FastAPI) on Port 8000..." -ForegroundColor Cyan
$backendJob = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendDir'; python -m uvicorn app.routes.kundli:app --host 127.0.0.1 --port 8000 --reload" -PassThru

# 2. Start Next.js Frontend (Port 3000)
Write-Host "[2/3] Starting Next.js Frontend on Port 3000..." -ForegroundColor Cyan
$frontendJob = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendDir'; npm run dev" -PassThru

# 3. Wait and Open Browser
Write-Host "[3/3] Waiting for servers to initialize..." -ForegroundColor Green
Start-Sleep -Seconds 4

Write-Host "`n✔ FastAPI Backend: http://127.0.0.1:8000" -ForegroundColor Green
Write-Host "✔ Next.js Frontend: http://localhost:3000/freekundli" -ForegroundColor Green
Write-Host "`nLaunching browser..." -ForegroundColor Yellow
Start-Process "http://localhost:3000/freekundli"

Write-Host "`nPress Ctrl+C in server windows to stop.`n" -ForegroundColor DarkGray
