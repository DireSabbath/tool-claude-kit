> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

围绕 Claude Code 的本地工具：让住宅代理持续在线的启动器、用量统计，以及中转站自检。

| 工具 | 目录 | 作用 |
|---|---|---|
| Environment | [`env/`](env/) | 在住宅代理后面启动 Claude Code，并报告真实的 token 用量 |
| Relay check | [`relay-check/`](relay-check/) | 向 Claude 中转站发送五次请求，检测限流或模型替换 |

## 用法

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## 说明

- `env/cc.ps1` 依赖位于 `tool-temu/proxy/start-resi.ps1` 的住宅代理启动脚本，本仓库不包含该文件。
- 自检会给出每次请求的判定和最终结论；它不会把你的数据发送到其他任何地方。
- 本仓库合并了此前独立的环境配置仓库与中转站自检仓库。

## 许可证

MIT。
