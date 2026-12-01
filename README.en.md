> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

Local tooling around Claude Code: a launcher that keeps a residential proxy alive, usage accounting, and a relay self-check.

| Tool | Directory | What it does |
|---|---|---|
| Environment | [`env/`](env/) | Starts Claude Code behind a residential proxy and reports real token usage |
| Relay check | [`relay-check/`](relay-check/) | Sends five requests to a Claude relay to detect throttling or model substitution |

## Usage

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## Notes

- `env/cc.ps1` expects the residential proxy starter at `tool-temu/proxy/start-resi.ps1`; it is not shipped here.
- The relay check reports per-request verdicts and a final conclusion; it does not send your data anywhere else.
- This repository merges the previously separate environment and relay-check repositories.

## License

MIT.
