> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

Ferramentas locais em torno do Claude Code: um lançador que mantém um proxy residencial ativo, contabilização de uso e uma autoverificação do relay.

| Ferramenta | Diretório | O que faz |
|---|---|---|
| Environment | [`env/`](env/) | Inicia o Claude Code atrás de um proxy residencial e informa o uso real de tokens |
| Relay check | [`relay-check/`](relay-check/) | Envia cinco requisições a um relay do Claude para detectar limitação ou substituição de modelo |

## Uso

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## Notas

- `env/cc.ps1` espera o iniciador do proxy residencial em `tool-temu/proxy/start-resi.ps1`; ele não é fornecido aqui.
- A verificação do relay mostra um veredito por requisição e uma conclusão final; ela não envia seus dados para nenhum outro lugar.
- Este repositório une os repositórios de ambiente e de verificação de relay antes separados.

## Licença

MIT.
