param(
  [string]$Url = "https://claude.ai/login",
  [string]$Tz = "America/New_York",
  [string]$Lang = "en-US",
  [int]$CdpPort = 9223,
  [switch]$Headless
)
# 给 Claude 用的独立浏览器：独立配置、只走住宅出口、语言/时区与环境对齐
# 依赖: 住宅出口 127.0.0.1:22993（temu-spider\proxy\start-resi.ps1）
$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch { }

$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$proxyPort = 22993
$profile = Join-Path $env:USERPROFILE ".claude\browser-profile"

if (-not (Get-NetTCPConnection -State Listen -LocalPort $proxyPort -ErrorAction SilentlyContinue)) {
    Write-Error "住宅出口 $proxyPort 没在跑。先执行: C:\Users\tianc\Project\temu-spider\proxy\start-resi.ps1"
    exit 1
}

$args = @(
    "--proxy-server=http://127.0.0.1:$proxyPort",
    "--user-data-dir=$profile",
    "--lang=$Lang",
    "--remote-debugging-port=$CdpPort",
    "--force-webrtc-ip-handling-policy=disable_non_proxied_udp",
    "--no-first-run",
    "--no-default-browser-check",
    "--no-service-autorun",
    "--disable-features=Translate,MediaRouter"
)
if ($Headless) { $args += @("--headless=new", "--disable-gpu") }
$args += "about:blank"

Start-Process -FilePath $chrome -ArgumentList $args | Out-Null

# 等 CDP 端口就绪，再注入时区/语言并跳转
for ($i = 0; $i -lt 40; $i++) {
    if (Get-NetTCPConnection -State Listen -LocalPort $CdpPort -ErrorAction SilentlyContinue) { break }
    Start-Sleep -Milliseconds 250
}
if (-not (Get-NetTCPConnection -State Listen -LocalPort $CdpPort -ErrorAction SilentlyContinue)) {
    Write-Error "Chrome 的调试端口 $CdpPort 没起来"
    exit 1
}

node (Join-Path $PSScriptRoot "cdp-override.js") $CdpPort $Tz $Lang $Url
"配置目录: $profile"
