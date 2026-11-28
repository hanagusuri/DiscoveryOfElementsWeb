// 観察: 素材を長押しすると、「小さな試験」ができる。火に近づける・水に入れる・酸をかける。
// 結果は、既存のデータ(状態・融点・可燃性・pH・イオン・レシピ)から決まる。答え(何ができるか)は教えず、
// 「どう振る舞うか」だけを見せる。試した結果は、「観察のまとめ」に、仲間分けして残る。
// game.js の後に読み込む。セーブ: S.obs = { 素材id: { fire, water, acid } }(結果の記号だけ。文は表示時に作る)
(function () {
  const E = window.EOD;
  if (!E) return;
  const D = E.DATA, items = E.items, has = E.has;
  const S = () => E.S();
  const $ = (id) => document.getElementById(id);

  const PROPS = D.PROPS || {}, HAZ = D.HAZ_TAGS || {};
  // 水とも、酸とも、よく反応する金属
  const REACT_ACID = new Set(["zinc", "iron", "magnesium", "aluminium", "calcium", "sodium", "potassium", "lithium", "strontium", "barium", "rubidium", "caesium"]);
  const REACT_WATER = new Set(["sodium", "potassium", "lithium", "calcium", "strontium", "barium", "rubidium", "caesium"]);
  const FLAMMABLE = new Set(["wood", "charcoal", "fat", "cellulose", "paper", "coal", "wax"]);
  const ACIDS = ["hcl", "sulfuric", "nitric"];
  const FIRE_C = 700; // 焚き火で届く温度の、おおよその目安(℃)

  // 「材料2つだけ(素材 + 火 / 水)」で、何かが起きる反応があるか
  const pairHas = (id, other) => E.recipes.some((r) => !r.miss && r.inp.length === 2 && r.inp.includes(id) && r.inp.includes(other));

  function test(kind, id) {
    const tag = HAZ[id] || "", P = PROPS[id] || {}, ph = E.PH[id], st = E.ambient(id);
    if (kind === "fire") {
      if (/[FXY]/.test(tag) || FLAMMABLE.has(id)) return "burn";
      if (pairHas(id, "fire")) return "change";
      if (st === "s" && ph && ph[0] != null && ph[0] <= FIRE_C) return "melt";
      return "none";
    }
    if (kind === "water") {
      if (id === "water") return "none";
      if (REACT_WATER.has(id)) return "violent";
      if (/R/.test(tag)) return "heat";
      if (pairHas(id, "water")) return "change";
      if ((P.cat || P.an || P.ph !== undefined || D.SOLUB[id]) && !P.solid) return "dissolve";
      return "none";
    }
    if (kind === "acid") {
      if ((P.an || []).some((a) => /CO₃/.test(a)) && !/HCO/.test((P.an || []).join())) return "fizz";
      if (P.metal && REACT_ACID.has(id)) return "fizz";
      if ((P.an || []).includes("OH⁻") || id === "lime" || id === "magnesia") return "neutral";
      return "none";
    }
    return "none";
  }

  const TESTS = {
    fire: { icon: "🔥", name: "火に近づける", need: () => has("fire") ? "fire" : null },
    water: { icon: "💧", name: "水に入れる", need: () => has("water") ? "water" : null },
    acid: { icon: "🧪", name: "酸をかける", need: () => ACIDS.find(has) || null },
  };
  const RESULT = {
    fire: { burn: "火がついて、燃えた。", change: "火に当てると、姿が変わった。", melt: "熱で融けて、液体になった。", none: "目立った変化は、なかった。" },
    water: { violent: "激しく泡立ち、熱を出した。", heat: "熱を出して、水と結びついた。", change: "水と混ざって、別のものに変わった。", dissolve: "水に溶けた(混ざり合った)。", none: "溶けず、目立った変化もなかった。" },
    acid: { fizz: "泡が出た(気体が発生した)。", neutral: "熱が出て、酸の酸っぱさが弱まった。", none: "目立った変化は、なかった。" },
  };
  const GROUP = { // まとめ表の見出し
    fire: { burn: "🔥 燃えた", change: "🔥 姿が変わった", melt: "🔥 融けた", none: "🔥 変化なし" },
    water: { violent: "💧 激しく反応した", heat: "💧 熱を出した", change: "💧 別のものに変わった", dissolve: "💧 溶けた", none: "💧 変化なし" },
    acid: { fizz: "🧪 泡が出た", neutral: "🧪 酸を弱めた", none: "🧪 変化なし" },
  };

  function render(id) {
    const s = S(); s.obs = s.obs || {};
    const it = items[id], o = s.obs[id] || {};
    let h = `<div class="big">${it.emoji}</div><div class="kind">${$t("観察")}</div><h2>${it.name}</h2>`;
    h += `<div class="desc">${it.desc}</div>`;
    const st = E.ambient(id);
    if (st) h += `<div class="note">${$t("常温で: ")}${{ s: $t("固体"), l: $t("液体"), g: $t("気体") }[st]}</div>`;
    h += `<div class="obs-btns">` + Object.keys(TESTS).map((k) => {
      const T = TESTS[k], tool = T.need(), done = o[k];
      return `<button data-obs="${k}:${id}" ${tool ? "" : "disabled"} class="${done ? "on" : ""}">${T.icon} ${$t(T.name)}${tool && k === "acid" ? `<small> (${items[tool].name})</small>` : ""}</button>`;
    }).join("") + `</div>`;
    const lines = Object.keys(TESTS).filter((k) => o[k]).map((k) => `<p>${TESTS[k].icon} ${$t(RESULT[k][o[k]])}</p>`);
    h += lines.length ? `<div class="obs-res">${lines.join("")}</div>` : `<div class="obs-res"><p class="how">${$t("試してみよう。結果は、「観察のまとめ」に残る。")}</p></div>`;
    h += summary();
    E.showCard(h);
  }

  // 観察のまとめ: 同じ振る舞いの物を、仲間分けして見せる(ここから、規則性を読み取る)
  function summary() {
    const s = S(), obs = s.obs || {}, ids = Object.keys(obs).filter(has);
    if (ids.length < 2) return "";
    let h = "";
    Object.keys(TESTS).forEach((k) => {
      const g = {};
      ids.forEach((i) => { const r = obs[i][k]; if (r) (g[r] = g[r] || []).push(i); });
      const keys = Object.keys(g).filter((r) => r !== "none");
      if (keys.length) h += keys.map((r) => `<p><b>${$t(GROUP[k][r])}</b>: ${g[r].map((i) => items[i].emoji + items[i].name).join("、")}</p>`).join("") + (g.none ? `<p class="how">${$t(GROUP[k].none)}: ${g.none.map((i) => items[i].name).join("、")}</p>` : "");
    });
    return h ? `<details class="obs-sum" open><summary>${$t("📋 観察のまとめ")}</summary>${h}</details>` : "";
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-obs]");
    if (!b || b.disabled) return;
    e.stopPropagation();
    const [k, id] = b.dataset.obs.split(":");
    const s = S(); s.obs = s.obs || {}; s.obs[id] = s.obs[id] || {};
    s.obs[id][k] = test(k, id);
    s.obsN = (s.obsN || 0) + 1;
    E.save(); render(id);
    const tip = $("obsTip"); if (tip) tip.remove();
  }, true);

  // ---- 長押しで、観察カードを開く(タップは、これまでどおり台に置く) ----
  let timer = null, fired = false, sx = 0, sy = 0;
  document.addEventListener("pointerdown", (e) => {
    const el = e.target.closest && e.target.closest("#inv .item[data-id]");
    if (!el) return;
    fired = false; sx = e.clientX; sy = e.clientY;
    clearTimeout(timer);
    timer = setTimeout(() => { fired = true; render(el.dataset.id); }, 480);
  });
  const cancel = () => clearTimeout(timer);
  document.addEventListener("pointermove", (e) => { if (timer && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) cancel(); });
  document.addEventListener("pointerup", cancel);
  document.addEventListener("pointercancel", cancel);
  document.addEventListener("scroll", cancel, true);
  document.addEventListener("contextmenu", (e) => { if (e.target.closest && e.target.closest("#inv .item")) e.preventDefault(); });
  // 長押しのあとに来る click は、台に置かない
  document.addEventListener("click", (e) => {
    if (fired && e.target.closest && e.target.closest("#inv .item")) { fired = false; e.stopPropagation(); e.preventDefault(); }
  }, true);

  // 見つけてもらうための、ひとこと(最初の観察まで)
  function tip() {
    const inv = $("inv");
    if (!inv || $("obsTip") || (S().obsN || 0) > 0) return;
    const d = document.createElement("div");
    d.id = "obsTip"; d.className = "obs-tip"; d.textContent = $t("💡 素材を長押しすると、火・水・酸で試して、観察できる");
    inv.parentNode.insertBefore(d, inv);
  }
  setInterval(tip, 1500);
  tip();

  window.OBSERVE = { test, render };
})();
