> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

Strumenti locali attorno a Claude Code: un launcher che mantiene attivo un proxy residenziale, la contabilità dell'uso e un'auto-verifica del relay.

| Strumento | Cartella | Cosa fa |
|---|---|---|
| Environment | [`env/`](env/) | Avvia Claude Code dietro un proxy residenziale e riporta il consumo reale di token |
| Relay check | [`relay-check/`](relay-check/) | Invia cinque richieste a un relay Claude per rilevare throttling o sostituzione del modello |

## Uso

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## Note

- `env/cc.ps1` si aspetta l'avviatore del proxy residenziale in `tool-temu/proxy/start-resi.ps1`; non è incluso qui.
- La verifica del relay riporta un verdetto per richiesta e una conclusione finale; non invia i tuoi dati da nessun'altra parte.
- Questo repository unisce i repository di ambiente e di verifica del relay prima separati.

## Licenza

MIT.
