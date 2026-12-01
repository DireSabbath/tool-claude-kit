> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

Lokale Werkzeuge rund um Claude Code: ein Launcher, der einen Residential-Proxy am Leben hält, Nutzungsabrechnung und eine Relay-Selbstprüfung.

| Werkzeug | Verzeichnis | Funktion |
|---|---|---|
| Environment | [`env/`](env/) | Startet Claude Code hinter einem Residential-Proxy und meldet den tatsächlichen Token-Verbrauch |
| Relay check | [`relay-check/`](relay-check/) | Sendet fünf Anfragen an ein Claude-Relay, um Drosselung oder Modellaustausch zu erkennen |

## Verwendung

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## Hinweise

- `env/cc.ps1` erwartet den Starter des Residential-Proxys unter `tool-temu/proxy/start-resi.ps1`; er wird hier nicht mitgeliefert.
- Die Relay-Prüfung liefert ein Urteil pro Anfrage und eine abschließende Bewertung; sie sendet Ihre Daten nirgendwo anders hin.
- Dieses Repository führt die zuvor getrennten Repositories für Umgebung und Relay-Prüfung zusammen.

## Lizenz

MIT.
