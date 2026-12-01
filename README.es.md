> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

Herramientas locales alrededor de Claude Code: un lanzador que mantiene vivo un proxy residencial, contabilidad de uso y una autocomprobación del relay.

| Herramienta | Directorio | Qué hace |
|---|---|---|
| Environment | [`env/`](env/) | Inicia Claude Code detrás de un proxy residencial e informa el uso real de tokens |
| Relay check | [`relay-check/`](relay-check/) | Envía cinco peticiones a un relay de Claude para detectar limitación o sustitución de modelo |

## Uso

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## Notas

- `env/cc.ps1` espera el iniciador del proxy residencial en `tool-temu/proxy/start-resi.ps1`; no se incluye aquí.
- La comprobación del relay muestra un veredicto por petición y una conclusión final; no envía tus datos a ningún otro sitio.
- Este repositorio fusiona los repositorios de entorno y de autocomprobación del relay que antes estaban separados.

## Licencia

MIT.
