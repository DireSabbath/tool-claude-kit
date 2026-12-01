> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

أدوات محلية حول Claude Code: مشغّل يحافظ على بقاء وسيط سكني (residential proxy) حيًّا، وحساب للاستخدام، وفحص ذاتي للـ relay.

| الأداة | المجلد | الوظيفة |
|---|---|---|
| Environment | [`env/`](env/) | يشغّل Claude Code خلف وسيط سكني ويبلّغ عن الاستهلاك الفعلي للتوكنات |
| Relay check | [`relay-check/`](relay-check/) | يرسل خمسة طلبات إلى relay الخاص بـ Claude لكشف الخنق أو استبدال النموذج |

## الاستخدام

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## ملاحظات

- يتوقع `env/cc.ps1` مشغّل الوسيط السكني في `tool-temu/proxy/start-resi.ps1`، وهو غير مرفق هنا.
- يعرض فحص الـ relay حكمًا لكل طلب ونتيجة نهائية، ولا يرسل بياناتك إلى أي مكان آخر.
- يجمع هذا المستودع مستودعي البيئة وفحص الـ relay المنفصلين سابقًا.

## الترخيص

MIT.
