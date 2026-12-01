// 读 Claude Code 本地会话记录，统计真实消耗，对比订阅额度。
// 用法: node usage-claude.js [projects目录]
// 默认读 %USERPROFILE%\.claude\projects
const fs = require("node:fs");
const path = require("node:path");

const root = process.argv[2] || path.join(process.env.USERPROFILE, ".claude", "projects");

// 实测周额度（wokey.ai 2026-11-30，非缓存 token / 输出 token）
const QUOTA = {
  Pro: { in: 23.6e6, out: 3.5e6, price: 20 },
  "Max 5x": { in: 94.6e6, out: 8.4e6, price: 100 },
  Ultra: { in: 203e6, out: 13.07e6, price: 200 },
};

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, acc);
    else if (e.name.endsWith(".jsonl")) acc.push(p);
  }
  return acc;
}

const byDay = new Map();
let msgs = 0;
for (const file of walk(root)) {
  let raw;
  try { raw = fs.readFileSync(file, "utf8"); } catch { continue; }
  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    let o;
    try { o = JSON.parse(line); } catch { continue; }
    const u = o.message && o.message.usage;
    if (!u) continue;
    const ts = o.timestamp ? Date.parse(o.timestamp) : NaN;
    if (!Number.isFinite(ts)) continue;
    msgs++;
    const d = new Date(ts).toISOString().slice(0, 10);
    const cur = byDay.get(d) || { in: 0, out: 0, cr: 0, cw: 0, n: 0 };
    cur.in += u.input_tokens || 0;
    cur.out += u.output_tokens || 0;
    cur.cr += u.cache_read_input_tokens || 0;
    cur.cw += u.cache_creation_input_tokens || 0;
    cur.n++;
    byDay.set(d, cur);
  }
}

if (!msgs) {
  console.log("没有找到可统计的会话记录：" + root);
  console.log("（登录并跑过一轮 Claude Code 之后再运行本脚本）");
  process.exit(0);
}

const mm = (n) => (n / 1e6).toFixed(2) + "M";
const days = [...byDay.keys()].sort();
const last7 = days.slice(-7);
const sum = (keys, f) => keys.reduce((a, k) => a + f(byDay.get(k)), 0);
const wk = {
  in: sum(last7, (v) => v.in + v.cw), out: sum(last7, (v) => v.out),
  cr: sum(last7, (v) => v.cr),
};

console.log("=== 每日消耗 ===");
for (const d of days.slice(-14)) {
  const v = byDay.get(d);
  const hit = v.cr + v.in > 0 ? (100 * v.cr) / (v.cr + v.in) : 0;
  console.log(`${d}  请求${String(v.n).padStart(4)}  非缓存输入 ${mm(v.in + v.cw).padStart(8)}  输出 ${mm(v.out).padStart(7)}  缓存命中 ${hit.toFixed(0)}%`);
}

console.log(`\n=== 最近 ${last7.length} 天合计（周窗口）===`);
console.log(`非缓存输入 ${mm(wk.in)}   输出 ${mm(wk.out)}   缓存读取 ${mm(wk.cr)}`);

console.log("\n=== 对比订阅周额度 ===");
for (const [name, q] of Object.entries(QUOTA)) {
  const pIn = (100 * wk.in) / q.in;
  const pOut = (100 * wk.out) / q.out;
  const p = Math.max(pIn, pOut);
  const bar = "#".repeat(Math.min(30, Math.round(p / 3.33)));
  console.log(
    `${name.padEnd(7)} 额度占用 ${String(Math.round(p)).padStart(4)}%  (输入 ${Math.round(pIn)}% / 输出 ${Math.round(pOut)}%)  [${bar.padEnd(30)}]`
  );
}
console.log("\n提示：两个百分比取大者。超过 80% 就该换档或降 model。");
