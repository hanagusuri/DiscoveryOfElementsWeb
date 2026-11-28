// 依頼の報酬と、工場の経済の釣り合いを確かめる: node tools/econ_orders.js
//   時代ごとに「最初の手頃で強い工場」(月益が大きく、10か月以内に回収できる、いちばん安い工場)の建設費と、
//   依頼の報酬(資金)を比べて、何件の依頼で、その工場が建てられるかを示す。
//   目安: 3件前後。多すぎると、資金が足りず、行き詰まる。少なすぎると、依頼で、すぐ、資金が余る。
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const v = fs.readFileSync(path.join(__dirname, "validate.js"), "utf8");
let D;
for (const f of [...v.matchAll(/require\("\.\.\/([^"]+)"\)/g)].map((m) => m[1])) { const m = require(path.join(root, f)); if (m && m._D) D = m._D; }
const EC = D.ECON, IT = {}, ERA = {};
D.ITEM_ROWS.forEach((r) => { IT[r[0]] = r[1]; ERA[r[0]] = r[4]; });

// goals.js から、依頼の表と、報酬の表を読む
const src = fs.readFileSync(path.join(root, "goals.js"), "utf8");
const a = src.indexOf("const ORDER_ROWS = ["), b = src.indexOf("];", a);
const ROWS = eval(src.slice(a + "const ORDER_ROWS = ".length, b + 1));
const g = /const ORDER_GOLD = (\[[^\]]*\])/.exec(src);
const GOLD = g ? eval(g[1]) : null;
if (!GOLD) { console.log("goals.js に ORDER_GOLD が見つかりません"); process.exit(1); }

// 「手頃で強い」の基準(月益): 第1〜2期は 60G、第3〜4期は 200G(第3〜4期の最初の工場は、回収 約5か月に、そろえてある)
const MIN_PROFIT = { 1: 60, 2: 60, 3: 200, 4: 200 };
console.log("時代 | 依頼の数 | 1件の報酬 | 依頼の合計 | 最初の手頃で強い工場 (建設費 / 月益) | 建てるのに必要な依頼 (開始資金 " + D.GOLD_START + "G 込み)");
let warn = 0;
for (const era of [1, 2, 3, 4]) {
  const orders = ROWS.filter(([, , , want]) => (ERA[want] || 1) === era).length;
  const ctx = { era, press: [1, 10, 100, 300] };
  const rows = EC.available(era).map((id) => { const p = EC.plan(id, 1, ctx); return { id, profit: p.profit, cost: EC.buildCost(id, 1) }; })
    .filter((r) => r.profit >= MIN_PROFIT[era] && r.cost / r.profit <= 10).sort((x, y) => x.cost - y.cost);
  const first = rows[0], per = GOLD[era];
  const have = era === 1 ? D.GOLD_START : 0; // 第1期だけ、開始資金がある(以降は、前の時代の資金を、持ち越すので、0 として厳しく見る)
  const need = first ? Math.max(0, Math.ceil((first.cost - have) / per)) : "-";
  const flag = first && (need > 4 || need < 1 && era > 1) ? "  ← 要調整" : "";
  if (flag) warn++;
  const pbk = first ? (first.cost / first.profit).toFixed(1) + "か月" : "-";
  console.log(`第${era}期 | ${String(orders).padStart(2)}件 | ${String(per).padStart(4)}G | ${String(per * orders).padStart(5)}G | ${first ? IT[first.id] + " " + Math.round(first.cost) + "G / " + Math.round(first.profit) + "G(回収 " + pbk + ")" : "なし"} | ${need}件${flag}`);
}
console.log(warn ? "\n要調整が " + warn + " 件あります。ORDER_GOLD(goals.js)を見直してください。" : "\nOK: どの時代も、最初の手頃で強い工場を、4件以内の依頼で建てられます。");
