# PowerShell script to get the exact path for Cursor MCP configuration

Write-Host "`n=== Ollama MCP Server Path Finder ===" -ForegroundColor Cyan
Write-Host ""

$scriptPath = $PSScriptRoot
if (-not $scriptPath) {
    $scriptPath = Get-Location
}

$serverPath = Join-Path $scriptPath "dist\index.js"
$absolutePath = Resolve-Path $serverPath -ErrorAction SilentlyContinue

if ($absolutePath) {
    Write-Host "✅ Server file found!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Absolute path (for Cursor config):" -ForegroundColor Yellow
    Write-Host $absolutePath.Path -ForegroundColor White
    Write-Host ""
    Write-Host "Path with forward slashes (recommended):" -ForegroundColor Yellow
    $forwardSlashPath = $absolutePath.Path -replace '\\', '/'
    Write-Host $forwardSlashPath -ForegroundColor White
    Write-Host ""
    
    # Check if Node.js is available
    $nodePath = Get-Command node -ErrorAction SilentlyContinue
    if ($nodePath) {
        Write-Host "✅ Node.js found at: $($nodePath.Source)" -ForegroundColor Green
    } else {
        Write-Host "⚠️  Node.js not found in PATH" -ForegroundColor Yellow
        Write-Host "   You may need to use the full path to node.exe in your config" -ForegroundColor Yellow
    }
    
    Write-Host ""
    Write-Host "=== Cursor MCP Configuration ===" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Add this to your Cursor mcp.json file:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host @"
{
  "mcpServers": {
    "ollama": {
      "command": "node",
      "args": ["$forwardSlashPath"],
      "env": {
        "OLLAMA_BASE_URL": "http://localhost:11434"
      }
    }
  }
}
"@ -ForegroundColor White
    Write-Host ""
} else {
    Write-Host "❌ Server file not found at: $serverPath" -ForegroundColor Red
    Write-Host ""
    Write-Host "Make sure you've built the project:" -ForegroundColor Yellow
    Write-Host "  npm run build" -ForegroundColor White
    Write-Host ""
}

