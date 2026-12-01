# claude-env

> [English](README.en.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

Claude Code 本地环境脚本。

| 文件 | 用途 |
|---|---|
| `cc.ps1` | 启动 Claude Code 前确保住宅代理在线，并注入代理配置 |
| `start-claude-browser.ps1` | 用可控 profile 启动 Chrome，设置时区/语言与 CDP 端口 |
| `cdp-override.js` | 通过 CDP 覆盖浏览器时区与语言（Windows 下 Chrome 不认 TZ 环境变量） |
| `usage-claude.js` | 统计 Claude Code 本地会话的真实消耗，对比订阅额度 |
| `usage-stats.js` | 统计 OpenCode 会话 token 消耗，换算成 Claude 订阅额度做套餐选型 |

注意：`cc.ps1` 依赖 `tool-temu/proxy/start-resi.ps1`，该文件不随本仓库提供。
