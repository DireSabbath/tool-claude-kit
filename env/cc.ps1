param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Rest)
# 启动 Claude Code 前先确保住宅出口在线，避免带着死代理启动
$ErrorActionPreference = "Continue"
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch { }

$port = 22993
$starter = "C:\Users\tianc\Project\tool-temu\proxy\start-resi.ps1"

if (-not (Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue)) {
    Write-Host "住宅出口未运行，正在启动..." -ForegroundColor DarkGray
    & powershell -NoProfile -ExecutionPolicy Bypass -File $starter | Out-Null
    Start-Sleep -Seconds 2
}

$ip = curl.exe -sS --max-time 15 -x "http://127.0.0.1:$port" https://ipinfo.io/ip 2>$null
if (-not $ip) {
    Write-Host "住宅出口 $port 不可用，已中止（不会回落到直连）。" -ForegroundColor Red
    exit 1
}
Write-Host "出口 IP: $ip" -ForegroundColor DarkGray

& "C:\Users\tianc\.local\bin\claude.exe" @Rest
