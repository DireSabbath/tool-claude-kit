> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

圍繞 Claude Code 的本地工具：讓住宅代理持續在線的啟動器、用量統計，以及中轉站自檢。

| 工具 | 目錄 | 作用 |
|---|---|---|
| Environment | [`env/`](env/) | 在住宅代理後面啟動 Claude Code，並回報真實的 token 用量 |
| Relay check | [`relay-check/`](relay-check/) | 向 Claude 中轉站送出五次請求，偵測限流或模型替換 |

## 用法

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## 說明

- `env/cc.ps1` 依賴位於 `tool-temu/proxy/start-resi.ps1` 的住宅代理啟動腳本，本儲存庫不包含該檔案。
- 自檢會給出每次請求的判定與最終結論；它不會把你的資料送到其他任何地方。
- 本儲存庫合併了先前獨立的環境設定儲存庫與中轉站自檢儲存庫。

## 授權

MIT。
