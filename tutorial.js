// 序盤のチュートリアル。game.js / goals.js の後に読み込む。
// 最初の「蒸気」と「灰」の2回の実験を一緒にやり、ヒント・目標・技術の入口を案内する。
// 進行は S.tut = { i: 手順の番号, done: 終了 } に保存。既に遊んでいる人には出さない。
// 手順の追加: STEPS に1件足す。{ text, target(強調する要素のセレクタ), done()(true で次へ), next(true なら「次へ」ボタン), tab(必要な画面) }
(function () {
  const E = window.EOD;
  if (!E) return;
  const S = () => E.S();
  const items = E.items, has = E.has;
  const $ = (id) => document.getElementById(id);

  // いま台に載っている素材の名前
  const placed = () => Array.from(document.querySelectorAll("#slots .sbody small")).map((e) => e.textContent);
  const onBench = (...ids) => { const p = placed(); return ids.every((id) => p.includes(items[id].name)); };
  const nm = (id) => items[id].emoji + items[id].name;

  const STEPS = [
    { tab: "lab", target: '.item[data-id="fire"]', done: () => onBench("fire"),
      text: () => $t("ようこそ、実験室へ。下に並ぶ素材をタップすると、上の台に置ける。まずは{0}をタップ。", [nm("fire")]) },
    { tab: "lab", target: '.item[data-id="water"]', done: () => onBench("fire", "water"),
      text: () => $t("次に{0}もタップ。台に2つ並べば、混ぜる準備ができた。", [nm("water")]) },
    { tab: "lab", target: "#btnRun", done: () => has("steam"),
      text: () => $t("「実験する」を押して、混ぜてみよう。") },
    { tab: "lab", next: true,
      text: () => $t("{0}を発見! 新しく手に入れたものは、次の実験の材料になる。右上の「知識」も増えた。", [nm("steam")]) },
    { tab: "lab", target: "#btnClear", done: () => placed().length === 0,
      text: () => $t("台を空にして、次の実験へ。「クリア」を押そう。") },
    { tab: "lab", target: '.item[data-id="wood"],.item[data-id="fire"]', done: () => onBench("wood", "fire"),
      text: () => $t("今度は{0}と{1}を台に置いてみよう。", [nm("wood"), nm("fire")]) },
    { tab: "lab", target: "#btnRun", done: () => has("ash"),
      text: () => $t("「実験する」を押そう。燃えた木は、何になるだろう。") },
    { tab: "lab", next: true,
      text: () => $t("{0}ができた。{0}を{1}と混ぜたら? …作ったものをまた混ぜて、世界を広げていく。", [nm("ash"), nm("water")]) },
    { tab: "lab", target: "#btnHint", next: true,
      text: () => $t("行き詰まったら「ヒント」(知識を少し使う)。外れた実験でも、「惜しい」ときは兆しが出て、実験室の「🔍 手がかり」に残る。") },
    { tab: "lab", target: "#goalPanel", next: true,
      text: () => $t("下の「目標」や「依頼」で、次に何を目指すか決められる。目標にすると、ヒントがその道筋を教えてくれる。") },
    { target: '#tabs button[data-tab="tech"]', next: true,
      text: () => $t("知識がたまったら、🏛️技術タブで新しい道具や探索を開放しよう。あとは自由に。さあ、発見の旅へ!") },
  ];

  let bar = null, lastKey = "";
  const st = () => S().tut || null;

  function init() {
    const s = S();
    if (!s.tut) {
      // 既に遊んでいる(保存データに進みがある)なら、チュートリアルは出さない
      const played = (s.nexp || 0) > 0 || s.have.length > E.DATA.START_ITEMS.length || (s.techs && s.techs.length > 0);
      s.tut = { i: 0, done: !!played };
      E.save();
    }
  }

  function clearHl() { document.querySelectorAll(".tut-hl").forEach((e) => e.classList.remove("tut-hl")); }
  function finish() { const t = st(); if (t) { t.done = true; E.save(); } clearHl(); if (bar) { bar.remove(); bar = null; } lastKey = ""; }
  function advance() { const t = st(); if (!t) return; t.i++; E.save(); lastKey = ""; if (t.i >= STEPS.length) finish(); }

  function ensureBar() {
    if (bar) return bar;
    bar = document.createElement("div");
    bar.id = "tutBar";
    document.body.appendChild(bar);
    return bar;
  }

  function tick() {
    const t = st();
    if (!t || t.done) return;
    const step = STEPS[t.i];
    if (!step) { finish(); return; }
    if (step.done && step.done()) { advance(); return tick(); } // 「次へ」型は、ボタンで進む
    const labShown = $("tab-lab") && !$("tab-lab").hidden;
    const visible = step.tab !== "lab" || labShown;
    const b = ensureBar();
    b.hidden = !visible || !!($("modal") && !$("modal").hidden);
    const key = t.i + ":" + (window.I18N ? I18N.lang : "");
    if (key !== lastKey) {
      lastKey = key;
      b.innerHTML = `<div class="tt"><span class="tn">${t.i + 1}/${STEPS.length}</span>${step.text()}</div><div class="tb">${step.next ? `<button id="tutNext" class="primary">${$t("次へ")}</button>` : ""}<button id="tutSkip">${$t("スキップ")}</button></div>`;
      const nx = $("tutNext"); if (nx) nx.onclick = advance;
      $("tutSkip").onclick = () => { if (confirm($t("チュートリアルを終了しますか?(図鑑タブから、もう一度見られる)"))) finish(); };
    }
    clearHl(); // 素材リストは描き直されるので、強調は毎回付け直す
    if (visible && step.target) document.querySelectorAll(step.target).forEach((e) => e.classList.add("tut-hl"));
  }

  function restart() { S().tut = { i: 0, done: false }; E.save(); lastKey = ""; tick(); }

  // 図鑑タブに「もう一度見る」ボタン
  function addReplay() {
    const host = $("tab-codex"); if (!host || $("btnTut")) return;
    const btn = document.createElement("button");
    btn.id = "btnTut"; btn.className = "cheat"; btn.textContent = $t("チュートリアルをもう一度見る");
    btn.onclick = () => { restart(); E.go("lab"); };
    host.insertBefore(btn, $("btnCheat") || null);
  }

  init();
  addReplay();
  setInterval(tick, 350);
  tick();
  window.TUTORIAL = { restart };
})();
