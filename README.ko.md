> [English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md) | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Português](README.pt.md) | [한국어](README.ko.md) | [العربية](README.ar.md) | [Русский](README.ru.md) | [Italiano](README.it.md)

# Claude Toolkit

Claude Code 주변의 로컬 도구 모음입니다. 레지덴셜 프록시를 유지하는 런처, 사용량 집계, 릴레이 자체 점검을 담고 있습니다.

| 도구 | 디렉터리 | 역할 |
|---|---|---|
| Environment | [`env/`](env/) | 레지덴셜 프록시 뒤에서 Claude Code를 실행하고 실제 토큰 사용량을 보고한다 |
| Relay check | [`relay-check/`](relay-check/) | Claude 릴레이에 다섯 번 요청을 보내 스로틀링이나 모델 교체를 감지한다 |

## 사용법

```
env/cc.ps1                     # launch Claude Code after ensuring the residential exit is online
env/start-claude-browser.ps1   # start Chrome with a controlled profile, timezone and CDP port
node env/usage-claude.js       # summarize Claude Code session usage
node env/usage-stats.js        # summarize OpenCode token usage
powershell relay-check/check.ps1 -BaseUrl https://api.example.com -Key sk-xxx
```

## 참고

- `env/cc.ps1`은 `tool-temu/proxy/start-resi.ps1`에 있는 레지덴셜 프록시 시작 스크립트를 전제로 하며, 이 저장소에는 포함되지 않습니다.
- 릴레이 점검은 요청별 판정과 최종 결론을 보여 주며, 데이터를 다른 곳으로 보내지 않습니다.
- 이 저장소는 이전에 따로 있던 환경 설정 저장소와 릴레이 점검 저장소를 합친 것입니다.

## 라이선스

MIT.
