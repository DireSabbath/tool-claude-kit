#requires -Version 5.1
<#
  中转站真伪/掺水自检（Anthropic Messages 协议）
  用法:
    .\check.ps1 -BaseUrl https://api.example.com -Key sk-xxx -Model claude-opus-5-5
  只发 5 次请求，花费几美分。判读见输出末尾的 CONCL。
#>
param(
  [Parameter(Mandatory = $true)][string]$BaseUrl,
  [Parameter(Mandatory = $true)][string]$Key,
  [string]$Model = "claude-opus-5-5"
)

$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch { }
$base = $BaseUrl.TrimEnd('/')

function Send-Json([hashtable]$payload) {
  $tmp = [IO.Path]::GetTempFileName()
  try {
    ($payload | ConvertTo-Json -Depth 12 -Compress) | Set-Content -LiteralPath $tmp -Encoding UTF8 -NoNewline
    # 用 curl.exe：它不读 Windows 系统代理，避免本机 Clash 干扰国内中转
    $prev = $ErrorActionPreference
    $ErrorActionPreference = "Continue"   # 原生程序往 stderr 写东西不该中断脚本
    try {
      $raw = curl.exe -sS --max-time 120 -w "`n@@CODE@@%{http_code}" "$base/v1/messages" `
        -H "x-api-key: $Key" -H "anthropic-version: 2023-06-01" `
        -H "content-type: application/json" --data-binary "@$tmp" 2>$null
    }
    finally { $ErrorActionPreference = $prev }
  }
  finally { Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue }

  $text = ($raw | Out-String)
  $i = $text.LastIndexOf("@@CODE@@")
  $code = if ($i -ge 0) { $text.Substring($i + 8).Trim() } else { "000" }
  $body = if ($i -ge 0) { $text.Substring(0, $i).Trim() } else { $text.Trim() }
  $obj = $null
  if ($body -and $body.TrimStart().StartsWith("{")) {
    try { $obj = $body | ConvertFrom-Json } catch { }
  }
  [pscustomobject]@{ Code = $code; Body = $body; Json = $obj }
}

# ---------- 1. 基础探测：id 前缀 + 是否被塞系统提示 ----------
$r1 = Send-Json @{
  model      = $Model
  max_tokens = 16
  messages   = @(@{ role = "user"; content = "Reply with the single word OK." })
}
$idPrefix = "?"
$inTokens = "?"
if ($r1.Json) {
  if ($r1.Json.id) { $idPrefix = ($r1.Json.id -replace "^([a-z]+_).*$", '$1') }
  if ($r1.Json.usage) { $inTokens = $r1.Json.usage.input_tokens }
}

# ---------- 2. 非法参数探针：官方应 400 ----------
$r2 = Send-Json @{
  model       = $Model
  max_tokens  = 16
  temperature = 9
  messages    = @(@{ role = "user"; content = "hi" })
}

# ---------- 3. 逼出真实型号：官方应 400 并在报错里写型号 ----------
$r3 = Send-Json @{
  model      = $Model
  max_tokens = 9999999
  messages   = @(@{ role = "user"; content = "hi" })
}
$errModel = "-"
if ($r3.Body -match "for\s+`"?([a-zA-Z0-9._-]+)`"?") { $errModel = $Matches[1] }

# ---------- 4. 缓存两发：Claude Code 的成本命脉 ----------
$filler = (1..220 | ForEach-Object { "Policy clause $_ : the quick brown fox jumps over the lazy dog while auditing ledger $_." }) -join " "
$cachePayload = @{
  model      = $Model
  max_tokens = 16
  system     = @(@{ type = "text"; text = $filler; cache_control = @{ type = "ephemeral" } })
  messages   = @(@{ role = "user"; content = "Reply with: CACHE-OK" })
}
$r4a = Send-Json $cachePayload
$r4b = Send-Json $cachePayload
$cCreate = if ($r4a.Json -and $r4a.Json.usage) { $r4a.Json.usage.cache_creation_input_tokens } else { $null }
$cRead = if ($r4b.Json -and $r4b.Json.usage) { $r4b.Json.usage.cache_read_input_tokens } else { $null }

# ---------- 判读 ----------
$rows = @()
$rows += [pscustomobject]@{ 检查 = "1. id 前缀"; 实际 = $idPrefix; 期望 = "msg_ / msg_bdrk_ / msg_vrtx_" }
$rows += [pscustomobject]@{ 检查 = "1. 最小请求 input_tokens"; 实际 = $inTokens; 期望 = "≈18（>100 疑似塞系统提示）" }
$rows += [pscustomobject]@{ 检查 = "2. temperature=9"; 实际 = "HTTP $($r2.Code)"; 期望 = "400（200 = 参数被吞）" }
$rows += [pscustomobject]@{ 检查 = "3. max_tokens=9999999"; 实际 = "HTTP $($r3.Code) / 型号 $errModel"; 期望 = "400 且型号 = $Model" }
$rows += [pscustomobject]@{ 检查 = "4. 缓存写入"; 实际 = $cCreate; 期望 = ">0" }
$rows += [pscustomobject]@{ 检查 = "4. 缓存读取(第二次)"; 实际 = $cRead; 期望 = "≈ 写入量" }

$rows | Format-Table -AutoSize | Out-String -Width 200 | Write-Host

$flags = @()
if ($idPrefix -notmatch "^(msg|req)$") { $flags += "id 前缀不像 Anthropic（可能转了 OpenAI 协议或自建网关）" }
if ($inTokens -ne "?" -and [int]$inTokens -gt 100) { $flags += "最小请求多出 $([int]$inTokens - 18) tokens，疑似注入系统提示" }
if ($r2.Code -ne "400") { $flags += "非法参数没被拒（HTTP $($r2.Code)），参数可能被网关吞掉" }
if ($r3.Code -eq "400" -and $errModel -ne "-" -and $errModel -notlike "*$Model*") { $flags += "报错里的型号($errModel) 与请求($Model) 不一致" }
if (-not $cCreate -and -not $cRead) { $flags += "缓存字段缺失：Claude Code 实际花费会翻几倍" }
elseif ([int]$cRead -eq 0) { $flags += "缓存写入了但读不回：请求可能每次落到不同上游账号" }

Write-Host "`n==== CONCL ====" -ForegroundColor Cyan
if ($flags.Count -eq 0) { Write-Host "全部通过：这次抽样看不出掺水。" -ForegroundColor Green }
else { $flags | ForEach-Object { Write-Host ("- " + $_) -ForegroundColor Yellow } }
Write-Host "注意：单次抽样只能说明这一次。换时段再跑一遍，才能排除按时段混模。" -ForegroundColor DarkGray
