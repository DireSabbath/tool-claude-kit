> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

Claude Code 周辺のローカルツールです。レジデンシャルプロキシを維持するランチャー、使用量の集計、リレーのセルフチェックをまとめています。

| ツール | ディレクトリ | 役割 |
|---|---|---|
| Environment | [`env/`](env/) | レジデンシャルプロキシ経由で Claude Code を起動し、実際のトークン使用量を報告する |
| Relay check | [`relay-check/`](relay-check/) | Claude リレーに 5 回リクエストを送り、スロットリングやモデルの差し替えを検出する |

## 使い方

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## 補足

- `env/cc.ps1` は `tool-temu/proxy/start-resi.ps1` にあるレジデンシャルプロキシの起動スクリプトを前提としています。ここには含まれていません。
- リレーチェックはリクエストごとの判定と最終結論を出します。データを他のどこかへ送ることはありません。
- このリポジトリは、以前は別々だった環境設定とリレーチェックのリポジトリを統合したものです。

## ライセンス

MIT。
