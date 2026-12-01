// 统计 OpenCode 会话的真实 token 消耗，换算成 Claude 订阅额度做套餐选型
// 用法: node usage-stats.js [db路径]
const { DatabaseSync } = require("node:sqlite");
const dbPath =
  process.argv[2] ||
  require("node:path").join(process.env.USERPROFILE, ".local", "share", "opencode", "opencode.db");
const db = new DatabaseSync(dbPath, { readOnly: true });

const rows = db
  .prepare(
    `select id, model, cost, tokens_input, tokens_output, tokens_reasoning,
            tokens_cache_read, tokens_cache_write, time_created, time_updated, title
     from session_v2 order by time_created`
  )
  .all();

const num = (v) => Number(v || 0);
let t = { in: 0, out: 0, reason: 0, cr: 0, cw: 0, cost: 0 };
const perModel = new Map();
let first = Infinity, last = 0;

for (const r of rows) {
  const s = {
    in: num(r.tokens_input), out: num(r.tokens_output), reason: num(r.tokens_reasoning),
    cr: num(r.tokens_cache_read), cw: num(r.tokens_cache_write), cost: num(r.cost),
  };
  for (const k of Object.keys(t)) t[k] += s[k];
  first = Math.min(first, r.time_created);
  last = Math.max(last, r.time_updated || r.time_created);
  const m = r.model || "?";
  const cur = perModel.get(m) || { in: 0, out: 0, cr: 0, cw: 0, n: 0 };
  cur.in += s.in; cur.out += s.out; cur.cr += s.cr; cur.cw += s.cw; cur.n++;
  perModel.set(m, cur);
}

const fmt = (n) => (n / 1e6).toFixed(2) + "M";
const days = Math.max(1, (last - first) / 86400000);
const activeDays = new Set(rows.map((r) => new Date(r.time_created).toISOString().slice(0, 10))).size;

console.log("=== 会话总览 ===");
console.log(`会话数 ${rows.length}   时间跨度 ${days.toFixed(1)} 天   有记录的天数 ${activeDays}`);
console.log(`时间范围 ${new Date(first).toISOString().slice(0, 16)} → ${new Date(last).toISOString().slice(0, 16)}`);
console.log("");
console.log("=== Token 总量（所有会话累计）===");
console.log(`输入(未命中缓存) ${fmt(t.in)}`);
console.log(`缓存读取         ${fmt(t.cr)}`);
console.log(`缓存写入         ${fmt(t.cw)}`);
console.log(`输出             ${fmt(t.out)}`);
console.log(`合计             ${fmt(t.in + t.cr + t.cw + t.out)}`);
console.log(`实际生成成本记录 ${t.cost.toFixed(2)}`);

console.log("");
console.log("=== 按模型 ===");
for (const [m, v] of perModel) {
  console.log(`${m.padEnd(34)} 会话${String(v.n).padStart(3)}  in ${fmt(v.in)}  cr ${fmt(v.cr)}  out ${fmt(v.out)}`);
}

// 换算成 Claude 官方 API 等价费用
const price = { opus: { in: 4, out: 20 }, sonnet: { in: 3, out: 15 } };
function equiv(p, tr) {
  const inCost = ((tr.in + tr.cw) * p.in) / 1e6;
  const crCost = (tr.cr * p.in * 0.1) / 1e6;
  const outCost = (tr.out * p.out) / 1e6;
  return { inCost, crCost, outCost, total: inCost + crCost + outCost };
}

console.log("");
console.log("=== 折算成 Claude 官方 API 等价费用 ===");
for (const [name, p] of Object.entries(price)) {
  const e = equiv(p, t);
  const perDay = e.total / days;
  console.log(
    `${name.padEnd(7)} 总计 $${e.total.toFixed(2)}   按 ${days.toFixed(1)} 天算 $${perDay.toFixed(2)}/天   ≈ $${(perDay * 30).toFixed(0)}/月`
  );
}

console.log("");
console.log("=== 每日明细（近 14 个有记录的天）===");
const byDay = new Map();
for (const r of rows) {
  const d = new Date(r.time_created).toISOString().slice(0, 10);
  const cur = byDay.get(d) || { in: 0, out: 0, cr: 0, cw: 0 };
  cur.in += num(r.tokens_input); cur.out += num(r.tokens_output);
  cur.cr += num(r.tokens_cache_read); cur.cw += num(r.tokens_cache_write);
  byDay.set(d, cur);
}
const dayKeys = [...byDay.keys()].sort().slice(-14);
for (const d of dayKeys) {
  const v = byDay.get(d);
  const e = equiv(price.opus, v).total;
  const cacheRate = v.cr + v.in > 0 ? (100 * v.cr) / (v.cr + v.in) : 0;
  console.log(`${d}  in ${fmt(v.in).padStart(7)}  cr ${fmt(v.cr).padStart(7)}  out ${fmt(v.out).padStart(7)}  缓存命中 ${cacheRate.toFixed(0)}%  等价 $${e.toFixed(2)}`);
}
