# claude-relay-check

> [English](README.en.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

Claude 中转站（Anthropic Messages 协议）真伪与“脱水”自检：只发 5 次请求，判断是否缩水或偷换模型。

## 用法

```powershell
.\check.ps1 -BaseUrl https://api.example.com -Key sk-xxx -Model claude-opus-5-5
```

输出逐项判定，末尾打印结论。
