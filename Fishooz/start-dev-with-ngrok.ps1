# Script to start the dev server and ngrok in separate windows
# This allows you to keep the services running while working on other projects

Write-Host "=== Starting Fishooz Development Server ===" -ForegroundColor Green
Write-Host "`nThis will open two separate windows:" -ForegroundColor Cyan
Write-Host "1. Frontend dev server (Vite)" -ForegroundColor White
Write-Host "2. ngrok tunnel" -ForegroundColor White
Write-Host "`nKeep these windows open to maintain the external link." -ForegroundColor Yellow
Write-Host "You can close Cursor and work on other projects - the link will stay active!" -ForegroundColor Yellow
Write-Host "`nPress any key to start..." -ForegroundColor Cyan
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

# Get the project paths
$frontendPath = Join-Path $PSScriptRoot "Fishooz\frontend"
$ngrokPath = "$env:TEMP\ngrok\ngrok.exe"

# Check if ngrok exists
if (-not (Test-Path $ngrokPath)) {
    Write-Host "`nERROR: ngrok not found at $ngrokPath" -ForegroundColor Red
    Write-Host "Please ensure ngrok is installed." -ForegroundColor Yellow
    exit 1
}

# Start frontend dev server in a new window
Write-Host "`nStarting frontend dev server..." -ForegroundColor Green
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "cd '$frontendPath'; Write-Host '=== Frontend Dev Server ===' -ForegroundColor Green; Write-Host 'Running on http://localhost:5173' -ForegroundColor Cyan; Write-Host 'Keep this window open!' -ForegroundColor Yellow; npm run dev"
)

# Wait a moment for the server to start
Start-Sleep -Seconds 3

# Start ngrok in a new window
Write-Host "Starting ngrok tunnel..." -ForegroundColor Green
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "Write-Host '=== ngrok Tunnel ===' -ForegroundColor Green; Write-Host 'Tunneling http://localhost:5173' -ForegroundColor Cyan; Write-Host 'Keep this window open!' -ForegroundColor Yellow; & '$ngrokPath' http 5173"
)

Write-Host "`n=== Services Started ===" -ForegroundColor Green
Write-Host "`nTwo windows have been opened:" -ForegroundColor Cyan
Write-Host "1. Frontend dev server window" -ForegroundColor White
Write-Host "2. ngrok tunnel window" -ForegroundColor White
Write-Host "`nThe ngrok window will show the public URL (e.g., https://xxxxx.ngrok-free.dev)" -ForegroundColor Yellow
Write-Host "Share this URL with your client - it will remain active as long as both windows stay open." -ForegroundColor Yellow
Write-Host "`nYou can now close Cursor and work on other projects!" -ForegroundColor Green
Write-Host "`nTo stop the services, close both windows." -ForegroundColor Cyan

