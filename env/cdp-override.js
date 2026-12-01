// 通过 CDP 给 Chrome 覆盖时区和语言（Windows 上 chrome 不认 TZ 环境变量）
// 用法: node cdp-override.js <cdpPort> <timezone> <locale> <url>
const [port, tz, locale, url] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function findPage() {
  const r = await fetch(`http://127.0.0.1:${port}/json/list`);
  return (await r.json()).find((t) => t.type === "page");
}

(async () => {
  let page = null;
  for (let i = 0; i < 40 && !page; i++) {
    try { page = await findPage(); } catch { }
    if (!page) await sleep(250);
  }
  if (!page) { console.error("CDP: 找不到页面目标"); process.exit(1); }

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let seq = 0;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  });
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, (m) => (m.error ? reject(new Error(method + ": " + m.error.message)) : resolve(m.result)));
    ws.send(JSON.stringify({ id, method, params }));
    setTimeout(() => pending.has(id) && reject(new Error(method + ": 超时")), 8000);
  });

  await new Promise((r) => ws.addEventListener("open", r));
  try {
    await call("Emulation.setTimezoneOverride", { timezoneId: tz });
    await call("Emulation.setLocaleOverride", { locale });
    await call("Page.enable");
    await call("Page.navigate", { url });
    await sleep(2500);
    const r = await call("Runtime.evaluate", {
      expression: "Intl.DateTimeFormat().resolvedOptions().timeZone + ' | ' + navigator.language + ' | ' + location.href",
      returnByValue: true
    });
    console.log("应用后页面看到: " + r.result.value);
  } catch (e) {
    console.error(String(e.message));
    process.exitCode = 1;
  }
  ws.close();
  process.exit();
})();
