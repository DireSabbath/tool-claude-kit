> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

Outillage local autour de Claude Code : un lanceur qui maintient un proxy résidentiel en vie, la comptabilité d'usage et une auto-vérification du relais.

| Outil | Répertoire | Rôle |
|---|---|---|
| Environment | [`env/`](env/) | Lance Claude Code derrière un proxy résidentiel et rapporte la consommation réelle de tokens |
| Relay check | [`relay-check/`](relay-check/) | Envoie cinq requêtes à un relais Claude pour détecter la limitation de débit ou la substitution de modèle |

## Utilisation

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## Remarques

- `env/cc.ps1` attend le lanceur du proxy résidentiel dans `tool-temu/proxy/start-resi.ps1` ; il n'est pas fourni ici.
- La vérification du relais donne un verdict par requête et une conclusion finale ; elle n'envoie vos données nulle part ailleurs.
- Ce dépôt fusionne les dépôts d'environnement et de vérification du relais auparavant séparés.

## Licence

MIT.
