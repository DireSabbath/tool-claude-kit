> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

Локальные инструменты вокруг Claude Code: лаунчер, поддерживающий резидентный прокси, учёт расхода и самопроверка релея.

| Инструмент | Каталог | Что делает |
|---|---|---|
| Environment | [`env/`](env/) | Запускает Claude Code через резидентный прокси и сообщает фактический расход токенов |
| Relay check | [`relay-check/`](relay-check/) | Отправляет пять запросов на релей Claude, чтобы выявить троттлинг или подмену модели |

## Использование

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## Примечания

- `env/cc.ps1` ожидает скрипт запуска резидентного прокси в `tool-temu/proxy/start-resi.ps1`; здесь он не поставляется.
- Проверка релея выдаёт вердикт по каждому запросу и итоговый вывод; ваши данные она никуда больше не отправляет.
- Этот репозиторий объединяет ранее раздельные репозитории окружения и проверки релея.

## Лицензия

MIT.
