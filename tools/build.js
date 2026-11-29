// 公開用に、スクリプトを1本にまとめる: node tools/build.js [--keep-admin] [--out dist]
//   index.html の <script src> (data.js … tutorial.js) を、書かれた順に連結して dist/app.js にする。
//   英語の辞書 50本(i18n_en_*.js)は、dist/i18n_en.js 1本にまとめ、英語のときだけ読み込む(従来どおり)。
//   i18n.js は、最初に読む必要があるので、別のままにする(3KB)。
//   dist/sw.js は、ファイルの内容から、キャッシュ名(eod-<ハッシュ>)を作る。内容が変われば、自動で、キャッシュが入れ替わる。
//   管理者リンクと、admin.html / admin.js は、--keep-admin を付けない限り、dist に入れない。
//   最後に、元のスクリプト(別々)と、まとめた app.js を、日本語・英語で動かして、結果が同じことを確かめる。
const fs = require("fs"), vm = require("vm"), path = require("path"), crypto = require("crypto");
const root = path.join(__dirname, "..");
const args = process.argv.slice(2);
const keepAdmin = args.includes("--keep-admin");
const oi = args.indexOf("--out");
const out = path.resolve(root, oi >= 0 ? args[oi + 1] : "dist");
const rd = (f) => fs.readFileSync(path.join(root, f), "utf8");
const fail = (m) => { console.error("NG: " + m); process.exit(1); };

// ---- index.html を読む ----
let html = rd("index.html");
const bodyAt = html.indexOf("</head>");
const tags = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => ({ f: m[1], at: m.index, len: m[0].length })).filter((t) => t.at > bodyAt);
if (!tags.length) fail("本体の <script src> が見つかりません");
// 連続していること(間に、他の文字がないこと)を確かめる。間に、別のものがあると、順序が変わってしまう
for (let i = 1; i < tags.length; i++) {
  const gap = html.slice(tags[i - 1].at + tags[i - 1].len, tags[i].at);
  if (gap.trim() !== "") fail(tags[i - 1].f + " と " + tags[i].f + " の間に、別の記述があります。まとめる範囲が、連続していません");
}
const files = tags.map((t) => t.f);
files.forEach((f) => { if (!fs.existsSync(path.join(root, f))) fail("ファイルがありません: " + f); });
if (new Set(files).size !== files.length) fail("同じスクリプトが2回、書かれています");

// 英語の辞書の一覧(head の loader から)
const em = /var EN = \[([^\]]*)\]/.exec(html);
if (!em) fail("head の英語辞書の一覧(var EN = [...])が見つかりません");
const EN = [...em[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
EN.forEach((f) => { if (!fs.existsSync(path.join(root, f))) fail("辞書がありません: " + f); });

// ---- 連結 ----
const join = (list) => list.map((f) => "/* ---- " + f + " ---- */\n" + rd(f).replace(/^﻿/, "") + "\n;\n").join("");
const appJs = join(files), enJs = join(EN);

// ---- 出力 ----
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const put = (f, s) => fs.writeFileSync(path.join(out, f), s);
put("app.js", appJs);
put("i18n_en.js", enJs);

// index.html: 本体のスクリプト群を app.js 1本に、英語辞書の一覧を i18n_en.js 1本に
let h2 = html.slice(0, tags[0].at) + '<script src="app.js"></script>' + html.slice(tags[tags.length - 1].at + tags[tags.length - 1].len);
h2 = h2.replace(/var EN = \[[^\]]*\];/, 'var EN = ["i18n_en.js"];').replace("英語の辞書(約750KB・50ファイル)は", "英語の辞書(約750KB・1ファイル)は");
if (!keepAdmin) {
  const re = /[ \t]*<!-- ADMIN-LINK-START[\s\S]*?<!-- ADMIN-LINK-END -->\r?\n?/;
  if (!re.test(h2)) fail("管理者リンクの目印(ADMIN-LINK-START/END)が見つかりません");
  h2 = h2.replace(re, "");
}
put("index.html", h2);

// そのまま写すもの(lab3d.html が使うファイルも含む)
const copy = ["style.css", "manifest.json", "icon.svg", "i18n.js", "lab3d.html", "lab3d.js", "molviz.js", "i18n_en_lab3d.js"];
if (keepAdmin) { copy.push("admin.html", "admin.js"); const a = rd("admin.html"); [...a.matchAll(/<script src="([^"]+)"/g)].forEach((m) => { if (!copy.includes(m[1]) && !files.includes(m[1])) copy.push(m[1]); }); }
// admin.html を残すときは、admin が読むスクリプトも、別々に必要
if (keepAdmin) [...rd("admin.html").matchAll(/<script src="([^"]+)"/g)].forEach((m) => { if (!copy.includes(m[1])) copy.push(m[1]); });
copy.forEach((f) => { if (!fs.existsSync(path.join(root, f))) fail("ファイルがありません: " + f); fs.copyFileSync(path.join(root, f), path.join(out, f)); });

// sw.js: 内容のハッシュで、キャッシュ名を決める(英語の辞書は、従来どおり、最初には保存しない)
const shell = ["./", "index.html", "app.js", "style.css", "i18n.js", "lab3d.html", "lab3d.js", "molviz.js", "i18n_en_lab3d.js", "manifest.json", "icon.svg"];
const hash = crypto.createHash("sha1");
["index.html", "app.js", "i18n_en.js", "style.css", "i18n.js", "lab3d.html", "lab3d.js", "molviz.js", "i18n_en_lab3d.js", "manifest.json", "icon.svg"].forEach((f) => hash.update(fs.readFileSync(path.join(out, f))));
const ver = "eod-" + hash.digest("hex").slice(0, 10);
put("sw.js", `// build.js が作る。キャッシュ名は、内容のハッシュ(内容が変われば、自動で変わる)。
// 英語の辞書(i18n_en.js)は、日本語では読み込まないので、最初には、保存しない。英語で、初めて開いたときに、保存される。
const CACHE = "${ver}";
const FILES = ${JSON.stringify(shell)};
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))));
// ネットワーク優先、オフライン時はキャッシュ
self.addEventListener("fetch", (e) => {
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
`);

// ---- 同じに動くかの確認 ----
function dummy() {
  const f = function () { };
  return new Proxy(f, {
    get: (t, k) => { if (k === Symbol.toPrimitive) return () => ""; if (k === "style") return {}; if (k === "classList") return { add() { }, remove() { }, toggle() { }, contains() { return false; } }; if (k === "width" || k === "height" || k === "clientWidth") return 600; if (k === "length") return 0; if (k === "value") return ""; if (k === "dataset") return {}; return dummy(); },
    apply: () => dummy(), set: () => true, construct: () => dummy(),
  });
}
function load(lang, mode) {
  const store = {};
  const ctx = { navigator: { language: lang }, document: dummy(), localStorage: { getItem: (k) => (k === "eod_lang" || /lang/i.test(k) ? lang : null), setItem() { }, removeItem() { } }, location: { search: "", href: "", reload() { } }, console: { log() { }, warn() { }, error() { } }, Math, Date, JSON, URLSearchParams, requestAnimationFrame() { }, setTimeout() { }, setInterval() { }, addEventListener() { }, innerWidth: 800, innerHeight: 600, devicePixelRatio: 1, performance: { now: () => 0 }, ResizeObserver: function () { return { observe() { } }; } };
  ctx.globalThis = ctx; ctx.window = ctx; vm.createContext(ctx);
  const err = [];
  const run = (src, name) => { try { vm.runInContext(src, ctx, { filename: name }); } catch (e) { err.push(name + ": " + e.message.slice(0, 80)); } };
  run(rd("i18n.js"), "i18n.js");
  if (lang === "en") { if (mode === "src") EN.forEach((f) => run(rd(f), f)); else run(fs.readFileSync(path.join(out, "i18n_en.js"), "utf8"), "i18n_en.js"); }
  if (mode === "src") files.forEach((f) => run(rd(f), f)); else run(fs.readFileSync(path.join(out, "app.js"), "utf8"), "app.js");
  return { ctx, err };
}
const snap = (ctx) => {
  const g = (e) => { try { return vm.runInContext(e, ctx); } catch (x) { return undefined; } };
  const D = g("DATA"), EOD = g("window.EOD");
  const I = g("I18N");
  return { globals: Object.keys(ctx).sort().join(","), data: crypto.createHash("sha1").update(JSON.stringify(D)).digest("hex"), dataKeys: D ? Object.keys(D).length : 0, eod: EOD ? Object.keys(EOD).sort().join(",") : "(なし)", en: I && I.en ? Object.keys(I.en).length : 0, ind: g("typeof window.IND"), goals: g("typeof window.GOALS") };
};
let bad = 0;
for (const lang of ["ja", "en"]) {
  const a = load(lang, "src"), b = load(lang, "bundle");
  const sa = snap(a.ctx), sb = snap(b.ctx);
  const same = JSON.stringify(sa) === JSON.stringify(sb) && JSON.stringify(a.err) === JSON.stringify(b.err);
  if (!same) { bad++; for (const k of Object.keys(sa)) if (JSON.stringify(sa[k]) !== JSON.stringify(sb[k])) console.error(`  [${lang}] ${k} が違います`); if (JSON.stringify(a.err) !== JSON.stringify(b.err)) console.error("  エラー: 元 " + JSON.stringify(a.err) + " / まとめ " + JSON.stringify(b.err)); }
  console.log(`${same ? "OK" : "NG"} [${lang}] 元の${files.length + (lang === "en" ? EN.length : 0)}本 と まとめた版: データ ${sa.dataKeys} 項目 / EOD ${sa.eod.split(",").length} 個 / 英語辞書 ${sa.en} 語 / 読み込みエラー ${b.err.length}`);
  if (b.err.length) b.err.slice(0, 3).forEach((e) => console.log("    (エラーの例・元と同じ) " + e));
}
if (bad) fail("まとめた版が、元と同じに動きません");

const kb = (f) => (fs.statSync(path.join(out, f)).size / 1024).toFixed(0) + " KB";
const total = files.reduce((s, f) => s + fs.statSync(path.join(root, f)).size, 0);
console.log(`\n出力: ${path.relative(root, out) || "."}/  app.js ${kb("app.js")} (元 ${files.length}本 ${(total / 1024).toFixed(0)} KB) / i18n_en.js ${kb("i18n_en.js")} (元 ${EN.length}本) / キャッシュ名 ${ver}`);
console.log(keepAdmin ? "管理者ビュー: 含める" : "管理者ビュー: 含めない(リンクと admin.html / admin.js を、除いた)");
