// 観察: 素材を長押しすると、「小さな試験」ができる。
//   いつでも: 火に近づける / 水に入れる / 酸をかける(酸を持つと) / よく見る / においをかぐ
//   道具や概念を持つと増える: 重さを量る(天秤) / 炎色反応(ブンゼンバーナー) / リトマス紙 / pHを測る(pHメーター) / 融点を調べる(融点の考え)
// 結果は、既存のデータ(状態・融点・可燃性・pH・イオン・レシピ)と、下の小さな表(色・におい・密度)から決まる。
// 答え(何ができるか)は教えず、「どう振る舞うか」だけを見せる。試した結果は、「観察のまとめ」に、仲間分けして残る。
// game.js の後に読み込む。セーブ: S.obs = { 素材id: { 試験名: 結果の記号 } }(文は表示時に作る)
(function () {
  const E = window.EOD;
  if (!E) return;
  const D = E.DATA, items = E.items, has = E.has;
  const S = () => E.S();
  const $ = (id) => document.getElementById(id);

  const PROPS = D.PROPS || {}, HAZ = D.HAZ_TAGS || {}, FLAME = D.FLAME || {};
  const REACT_ACID = new Set(["zinc", "iron", "magnesium", "aluminium", "calcium", "sodium", "potassium", "lithium", "strontium", "barium", "rubidium", "caesium"]);
  const REACT_WATER = new Set(["sodium", "potassium", "lithium", "calcium", "strontium", "barium", "rubidium", "caesium"]);
  const FLAMMABLE = new Set(["wood", "charcoal", "fat", "cellulose", "paper", "coal", "wax"]);
  const ACIDS = ["hcl", "sulfuric", "nitric"];
  const FIRE_C = 700; // 焚き火で届く温度の、おおよその目安(℃)

  // ---- 小さな表 ----
  // 色: [色の言葉, 金属光沢があるか]
  const COLOR = {
    copper: ["赤橙色", 1], gold: ["黄金色", 1], iron: ["銀灰色", 1], tin: ["銀白色", 1], zinc: ["青みを帯びた銀白色", 1], lead: ["青みを帯びた灰色", 1],
    mercury: ["銀色(液体)", 1], silver: ["銀白色", 1], bronze: ["赤みを帯びた金色", 1], sodium: ["銀白色(切り口)", 1], potassium: ["銀白色(切り口)", 1],
    magnesium: ["銀白色", 1], aluminium: ["銀白色", 1], platinum: ["銀白色", 1], silicon: ["青みを帯びた灰色", 1], nickel: ["銀白色", 1], calcium: ["銀白色", 1],
    sulfur: ["黄色"], cinnabar: ["鮮やかな赤"], copper_sulfate: ["鮮やかな青"], vitriol: ["淡い緑"], salt: ["無色〜白"], lime: ["白"], slaked_lime: ["白"],
    limestone: ["白〜灰白色"], charcoal: ["黒"], ash: ["灰色"], sand: ["淡い黄褐色"], copper_ore: ["鮮やかな緑"], tin_ore: ["黒褐色"], iron_ore: ["赤褐色"],
    saltpeter: ["白"], phosphorus: ["白〜淡黄色(蝋のよう)"], red_phosphorus: ["暗赤色"], potassium_permanganate: ["濃い紫"], iodine: ["紫がかった黒"],
    chlorine: ["黄緑色(気体)"], bromine: ["赤褐色(液体)"], hgo: ["赤"], lead_oxide: ["黄"], red_lead: ["鮮やかな赤橙"], zinc_oxide: ["白"], copper_oxide: ["黒"],
    iron_oxide: ["赤褐色"], tin_oxide: ["白"], naoh: ["白"], soda_ash: ["白"], urine: ["淡い黄色"], water: ["無色透明"], wood: ["茶色"], glass: ["無色透明"],
    pottery: ["赤茶色"], alcohol: ["無色透明"], sulfuric: ["無色(とろりとした油状)"], nitric: ["無色〜淡黄色"], hcl: ["無色"], aqua_regia: ["黄橙色"],
    gunpowder: ["黒"], graphite: ["黒(つやがある)", 1], diamond: ["無色透明"], fat: ["白〜淡黄色"], uranium_ore: ["黒"],
  };
  // におい: 種類の記号
  const SMELL = {
    ammonia: "pungent", urine: "pungent", hcl: "acid", nitric: "acid", h2s: "rotten", so2: "burnt", chlorine: "chlorine", bromine: "chlorine", ozone: "ozone",
    alcohol: "sweet", methanol: "sweet", diethyl_ether: "sweet", acetone: "sweet", benzene: "sweet", toluene: "sweet", chloromethane: "sweet", dimethyl_ether: "sweet", wine: "sweet",
    acetic_acid: "vinegar", kerosene: "oil", gasoline: "oil", petroleum: "oil", phosphorus: "garlic", arsenic: "garlic", acetylene: "garlic", charcoal: "smoke", wood: "smoke", fat: "rancid",
  };
  // 密度(g/cm³): 水を1としたときの重さの比
  const DENS = {
    wood: 0.6, charcoal: 0.4, ash: 0.6, fat: 0.92, alcohol: 0.79, water: 1, seawater: 1.03, urine: 1.01, sulfuric: 1.84, nitric: 1.5, hcl: 1.18, sand: 2.65, glass: 2.5, salt: 2.16,
    limestone: 2.7, lime: 3.3, slaked_lime: 2.2, saltpeter: 2.1, naoh: 2.13, soda_ash: 2.5, sulfur: 2.07, phosphorus: 1.82, copper_sulfate: 2.3, vitriol: 1.9, stone: 2.7, earth: 1.5, pottery: 2.0,
    lithium: 0.53, sodium: 0.97, potassium: 0.86, magnesium: 1.74, calcium: 1.55, aluminium: 2.7, silicon: 2.33, zinc: 7.14, tin: 7.31, iron: 7.87, copper: 8.96, bronze: 8.8, silver: 10.5,
    lead: 11.3, mercury: 13.5, gold: 19.3, platinum: 21.5, copper_ore: 3.9, tin_ore: 6.9, iron_ore: 5.2, cinnabar: 8.1, zinc_oxide: 5.6, copper_oxide: 6.3, lead_oxide: 9.5, hgo: 11.1,
    diamond: 3.5, graphite: 2.2, uranium_ore: 8.0, gunpowder: 1.7, iron_sulfide: 4.8,
  };
  // 炎の色を決めるイオン(PROPS に無い物)
  const FLAME_ION = { lime: "Ca²⁺", copper_ore: "Cu²⁺", copper_oxide: "Cu²⁺", strontianite: "Sr²⁺", baryte: "Ba²⁺", lithium_ore: "Li⁺", lithium_chloride: "Li⁺", strontium_chloride: "Sr²⁺", saltpeter: "K⁺", potassium_chloride: "K⁺" };

  // 「材料2つだけ(素材 + 火 / 水)」で、何かが起きる反応があるか
  const pairHas = (id, other) => E.recipes.some((r) => !r.miss && r.inp.length === 2 && r.inp.includes(id) && r.inp.includes(other));
  const fmt = (n) => (n >= 10 ? Math.round(n) : Math.round(n * 10) / 10);
  const lead = (id) => PROPS[id] || {};

  // ---- 試験の定義 ----
  // need(): 使える道具(なければ null)。 run(id): 結果の記号。 text(code, id): 結果の文。 group(code): まとめの見出し(null は「変化なし」側)
  const bins = (v, cuts, names) => { let i = 0; while (i < cuts.length && v >= cuts[i]) i++; return names[i]; };
  const TESTS = {
    fire: {
      icon: "🔥", name: "火に近づける", need: () => (has("fire") ? "fire" : null),
      run(id) {
        const tag = HAZ[id] || "", ph = E.PH[id], st = E.ambient(id);
        if (/[FXY]/.test(tag) || FLAMMABLE.has(id)) return "burn";
        if (pairHas(id, "fire")) return "change";
        if (st === "s" && ph && ph[0] != null && ph[0] <= FIRE_C) return "melt";
        return "none";
      },
      text: (c) => ({ burn: "火がついて、燃えた。", change: "火に当てると、姿が変わった。", melt: "熱で融けて、液体になった。", none: "目立った変化は、なかった。" })[c],
      group: (c) => ({ burn: "🔥 燃えた", change: "🔥 姿が変わった", melt: "🔥 融けた" })[c] || null,
    },
    water: {
      icon: "💧", name: "水に入れる", need: () => (has("water") ? "water" : null),
      run(id) {
        const tag = HAZ[id] || "", P = lead(id);
        if (id === "water") return "none";
        if (REACT_WATER.has(id)) return "violent";
        if (/R/.test(tag)) return "heat";
        if (pairHas(id, "water")) return "change";
        if ((P.cat || P.an || P.ph !== undefined || D.SOLUB[id]) && !P.solid) return "dissolve";
        return "none";
      },
      text: (c) => ({ violent: "激しく泡立ち、熱を出した。", heat: "熱を出して、水と結びついた。", change: "水と混ざって、別のものに変わった。", dissolve: "水に溶けた(混ざり合った)。", none: "溶けず、目立った変化もなかった。" })[c],
      group: (c) => ({ violent: "💧 激しく反応した", heat: "💧 熱を出した", change: "💧 別のものに変わった", dissolve: "💧 溶けた" })[c] || null,
    },
    acid: {
      icon: "🧪", name: "酸をかける", need: () => ACIDS.find(has) || null,
      run(id) {
        const P = lead(id), an = P.an || [];
        if (an.some((a) => /CO₃/.test(a)) && !/HCO/.test(an.join())) return "fizz";
        if (P.metal && REACT_ACID.has(id)) return "fizz";
        if (an.includes("OH⁻") || id === "lime" || id === "magnesia") return "neutral";
        return "none";
      },
      text: (c) => ({ fizz: "泡が出た(気体が発生した)。", neutral: "熱が出て、酸の酸っぱさが弱まった。", none: "目立った変化は、なかった。" })[c],
      group: (c) => ({ fizz: "🧪 泡が出た", neutral: "🧪 酸を弱めた" })[c] || null,
    },
    look: {
      icon: "👁", name: "よく見る", need: () => "eye",
      run: (id) => (COLOR[id] ? "look:" + (COLOR[id][1] ? "m" : "d") : "look:?"),
      text(c, id) { const o = COLOR[id]; return o ? $t(o[0]) + (o[1] ? $t("。金属のような光沢がある。") : $t("。")) : $t("見た目に、目立った特徴はない。") ; },
      group: (c) => (c === "look:m" ? "👁 金属の光沢がある" : c === "look:d" ? "👁 光沢はない" : null),
      raw: true,
    },
    smell: {
      icon: "👃", name: "においをかぐ", need: () => "nose",
      run: (id) => "smell:" + (SMELL[id] || "none"),
      text(c, id) { const k = c.slice(6), w = /G|P/.test(HAZ[id] || "") ? $t("(有毒なので、手で仰いで、そっとかいだ)") : ""; return $t(({ pungent: "ツンと鼻を刺す、強いにおい。", acid: "鼻の奥がつんとする、酸っぱい刺激臭。", rotten: "腐った卵のようなにおい。", burnt: "マッチを擦ったような、息が詰まるにおい。", chlorine: "プールのような、鼻をつくにおい。", ozone: "雷雨のあとのような、生臭いにおい。", sweet: "ほんのり甘い、独特の香り。", vinegar: "酢のような、酸っぱいにおい。", oil: "石油のような、油くさいにおい。", garlic: "ニンニクのようなにおい。", smoke: "煙のような、こうばしいにおい。", rancid: "ほのかな、動物くさいにおい。", none: "ほとんど、においはしない。" })[k] || "ほとんど、においはしない。") + w; },
      group: (c) => (c === "smell:none" ? null : "👃 " + ({ pungent: "ツンと刺す", acid: "酸っぱい刺激臭", rotten: "腐卵臭", burnt: "息が詰まる", chlorine: "プールのよう", ozone: "雷雨のあと", sweet: "甘い香り", vinegar: "酢のよう", oil: "油くさい", garlic: "ニンニクのよう", smoke: "煙のよう", rancid: "動物くさい" })[c.slice(6)]),
      raw: true,
    },
    weight: {
      icon: "⚖️", name: "重さを量る", need: () => (has("balance") ? "balance" : null), lock: "balance",
      run: (id) => (DENS[id] ? "w:" + DENS[id] : "w:?"),
      text(c) { const d = parseFloat(c.slice(2)); return isNaN(d) ? $t("同じ大きさで比べるのは、むずかしかった。") : d < 1 ? $t("同じ大きさの水より、軽い(水の約{0}倍)。", [fmt(d)]) : $t("同じ大きさの水の、約{0}倍の重さ。", [fmt(d)]); },
      group(c) { const d = parseFloat(c.slice(2)); return isNaN(d) ? null : "⚖️ " + bins(d, [1, 3, 6], ["水より軽い", "水の1〜3倍", "水の3〜6倍", "水の6倍以上(重い)"]); },
      raw: true,
    },
    flame: {
      icon: "🌈", name: "炎色反応", need: () => (has("bunsen") ? "bunsen" : null), lock: "bunsen",
      run(id) { const P = lead(id), ion = FLAME_ION[id] || (P.cat || []).find((i) => FLAME[i]); return ion && FLAME[ion] ? "f:" + FLAME[ion] : "f:none"; },
      text(c) { const k = c.slice(2); return k === "none" ? $t("炎に、特別な色は、つかなかった。") : $t("炎が、{0}に染まった。", [$t(k).toLowerCase()]); },
      group: (c) => (c === "f:none" ? null : "🌈 炎が" + c.slice(2)),
      raw: true,
    },
    litmus: {
      icon: "📄", name: "リトマス紙", need: () => (has("litmus") ? "litmus" : null), lock: "litmus",
      run(id) { const P = lead(id); if (P.ph === undefined || P.solid) return "l:none"; return "l:" + (P.ph < 6.5 ? "acid" : P.ph > 8 ? "base" : "neutral"); },
      text: (c) => ({ "l:acid": "青いリトマス紙が、赤くなった(酸性)。", "l:base": "赤いリトマス紙が、青くなった(塩基性)。", "l:neutral": "どちらの色も、変わらなかった(中性)。", "l:none": "水に溶けないので、色は変わらなかった。" })[c],
      group: (c) => ({ "l:acid": "📄 酸性", "l:base": "📄 塩基性(アルカリ性)", "l:neutral": "📄 中性" })[c] || null,
    },
    ph: {
      icon: "🔢", name: "pHを測る", need: () => (has("ph_meter") ? "ph_meter" : null), lock: "ph_meter",
      run(id) { const P = lead(id); return P.ph === undefined || P.solid ? "p:none" : "p:" + P.ph; },
      text(c) { return c === "p:none" ? $t("水に溶けないので、測れなかった。") : $t("pH は、約{0}。", [c.slice(2)]); },
      group(c) { if (c === "p:none") return null; const v = parseFloat(c.slice(2)); return "🔢 " + bins(v, [3, 6, 8, 11], ["pH 3未満(強い酸性)", "pH 3〜6(弱い酸性)", "pH 6〜8(中性)", "pH 8〜11(弱い塩基性)", "pH 11以上(強い塩基性)"]); },
      raw: true,
    },
    mp: {
      icon: "🌡️", name: "融点を調べる", need: () => (has("melting_point") ? "melting_point" : null), lock: "melting_point",
      run(id) { const ph = E.PH[id]; if (!ph) return "m:?"; if (ph[0] != null) return "m:" + ph[0]; return ph[2] != null ? "m:sub" : "m:none"; },
      text(c) { const k = c.slice(2); return k === "?" ? $t("はっきりした融点は、分からなかった。") : k === "sub" ? $t("融けずに、固体から直接、気体になった(昇華)。") : k === "none" ? $t("非常に高温でも、融けなかった。") : $t("約{0}℃で、融ける。", [k]); },
      group(c) { const k = c.slice(2); if (k === "?") return null; if (k === "sub") return "🌡️ 融けずに気体になる"; if (k === "none") return "🌡️ 非常に高温でも融けない"; return "🌡️ " + bins(parseFloat(k), [100, 700, 1500], ["100℃未満で融ける", "100〜700℃で融ける", "700〜1500℃で融ける", "1500℃以上で融ける"]); },
      raw: true,
    },
  };
  const ORDER = ["look", "smell", "fire", "water", "acid", "weight", "flame", "litmus", "ph", "mp"];
  const tx = (k, code, id) => { const T = TESTS[k], s = T.text(code, id); return T.raw ? s : $t(s); };
  const grp = (k, code) => { const g = TESTS[k].group(code); return g ? g : null; };

  function render(id) {
    const s = S(); s.obs = s.obs || {};
    const it = items[id], o = s.obs[id] || {};
    let h = `<div class="big">${it.emoji}</div><div class="kind">${$t("観察")}</div><h2>${it.name}</h2>`;
    h += `<div class="desc">${it.desc}</div>`;
    const st = E.ambient(id);
    if (st) h += `<div class="note">${$t("常温で: ")}${{ s: $t("固体"), l: $t("液体"), g: $t("気体") }[st]}</div>`;
    h += `<div class="obs-btns">` + ORDER.map((k) => {
      const T = TESTS[k], tool = T.need(), done = o[k];
      if (!tool) return `<button disabled title="${T.lock ? items[T.lock].name : ""}">🔒 ${$t(T.name)}${T.lock ? `<small> (${items[T.lock].name})</small>` : ""}</button>`;
      return `<button data-obs="${k}:${id}" class="${done ? "on" : ""}">${T.icon} ${$t(T.name)}${k === "acid" ? `<small> (${items[tool].name})</small>` : ""}</button>`;
    }).join("") + `</div>`;
    const lines = ORDER.filter((k) => o[k] && TESTS[k].need()).map((k) => `<p>${TESTS[k].icon} ${tx(k, o[k], id)}</p>`);
    h += lines.length ? `<div class="obs-res">${lines.join("")}</div>` : `<div class="obs-res"><p class="how">${$t("試してみよう。結果は、「観察のまとめ」に残る。")}</p></div>`;
    h += summary();
    E.showCard(h);
  }

  // 観察のまとめ: 同じ振る舞いの物を、仲間分けして見せる(ここから、規則性を読み取る)
  function summary() {
    const s = S(), obs = s.obs || {}, ids = Object.keys(obs).filter((i) => has(i) && items[i]);
    if (ids.length < 2) return "";
    let h = "";
    ORDER.forEach((k) => {
      if (!TESTS[k].need()) return;
      const g = {}, none = [];
      ids.forEach((i) => {
        const c = obs[i][k]; if (!c) return;
        const lab = grp(k, c);
        if (lab) (g[lab] = g[lab] || []).push(i); else none.push(i);
      });
      const labs = Object.keys(g);
      if (!labs.length) return;
      labs.sort();
      h += labs.map((l) => `<p><b>${$t(l)}</b>: ${g[l].map((i) => items[i].emoji + items[i].name).join("、")}</p>`).join("");
      if (none.length && !TESTS[k].raw) h += `<p class="how">${TESTS[k].icon} ${$t("変化なし")}: ${none.map((i) => items[i].name).join("、")}</p>`;
    });
    return h ? `<details class="obs-sum" open><summary>${$t("📋 観察のまとめ")}</summary>${h}</details>` : "";
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-obs]");
    if (!b || b.disabled) return;
    e.stopPropagation();
    const [k, id] = b.dataset.obs.split(":");
    if (!TESTS[k] || !TESTS[k].need()) return;
    const s = S(); s.obs = s.obs || {}; s.obs[id] = s.obs[id] || {};
    s.obs[id][k] = TESTS[k].run(id);
    s.obsN = (s.obsN || 0) + 1;
    E.save(); render(id);
    const tip = $("obsTip"); if (tip) tip.remove();
    if (window.MOTIVE && MOTIVE.onObserve) MOTIVE.onObserve(); // 観察から、研究ノートに気づきが生まれるか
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
    d.id = "obsTip"; d.className = "obs-tip"; d.textContent = $t("💡 素材を長押しすると、見て、嗅いで、火・水・酸で試して、観察できる");
    inv.parentNode.insertBefore(d, inv);
  }
  setInterval(tip, 1500);
  tip();

  window.OBSERVE = { TESTS, ORDER, COLOR, SMELL, DENS, text: tx };
})();
