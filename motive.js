// 研究ノート: 歴史上の発見の「動機」と「根拠」。ヒントではなく、推理の材料として見せる。game.js の後、goals.js の前に読み込む。
// 未発見のあいだは「問い」(motive)だけを見せ(答えの名前も作り方も書かない)、発見したあとで「背景」(bg)を読める。
//
// 行の形: [出力id, 種類, 人物・出典, 問い(motive), 見えるようになる条件(持っている物), 背景(bg), 伝承か]
//   種類: intent=ねらいがあった実験 / analogy=前の成功からの類推 / accident=偶然の観察・副産物 / obs=日常の観察
//   伝承(true): 史実が確かでないもの。背景に、そう明記する。
//   新しい行は、ここに1行足す。英語は i18n_en_motive.js(問い・背景・人物を、原文をキーに引く)。
(function () {
  const E = window.EOD;
  if (!E) return;
  const S = () => E.S();
  const items = E.items, has = E.has;

  const ROWS = [
    ["steam", "obs", "古代の人々", "鍋の水を火にかけ続けると、水かさが減っていく。水は、どこへ消えたのだろう?", [],
      "水は消えたのではなかった。白く立ち上る湯気は、冷たいものに触れると、また水の粒に戻る。『物は消えずに、姿を変える』という見方の、いちばん身近な出発点になった。"],
    ["condense", "obs", "古代の人々", "鍋の蓋の裏に、水の粒がついている。さっきの白いものは、どこへ行ったのか? 冷たいものに触れたら?", ["steam"],
      "蒸気は冷やすと水に戻る。この『戻る』という性質が、のちの蒸留の原理になる。"],
    ["ash", "obs", "古代の人々", "焚き火のあと、木はなくなり、軽い粉だけが残る。燃えた木は、どこへ行ったのだろう?", [],
      "木は燃えて、灰と煙と熱になった。灰は、のちに灰汁・ガラス・石鹸の素材になる。古代の人々は『なぜ』は知らなかったが、残るものを、道具にしていった。"],
    ["pottery", "accident", "先史時代の人々(諸説)", "焚き火の下の粘土が、石のように固くなっていた。これで、水を入れる器は作れないだろうか?", ["ash"],
      "火で焼いた粘土が固くなることは、器の発明より前から知られていたと考えられている(焼いた粘土の像が、約2万9千年前から見つかる)。器の起源には、諸説がある。"],
    ["charcoal", "intent", "古代の炭焼き", "薪は煙が多く、火力も弱い。空気を絞って、じっくり焼いたら、強い燃料にならないか?", ["pottery"],
      "木を、空気を断って蒸し焼きにすると、煙の成分が抜けて、炭になる。炭は火力が強く、金属の精錬に欠かせなかった。炉と燃料の工夫が、時代を動かした。"],
    ["lye", "obs", "古代の人々", "雨に濡れた焚き火の灰は、手にぬるぬるとつく。この水は、ふつうの水とは違うようだ。", ["ash"],
      "灰を溶かした水(灰汁)は、アルカリ性で、油汚れをよく落とす。のちに、油脂と煮て、石鹸になる。"],
    ["salt", "intent", "古代の製塩者", "海辺の岩には、波しぶきが乾いたあとに、白い粒が残る。海の水には、何が溶けているのだろう?", ["seawater", "pottery"],
      "海水を煮詰めると、水だけが蒸気になって逃げ、溶けていたものが残る。塩は、食べ物を保存し、交易の中心になった。"],
    ["copper", "accident", "古代の陶工(諸説)", "緑の石(孔雀石)は、顔料や飾りに使われてきた。窯や焚き火の中で、赤い金属の粒が混じることはないだろうか?", ["copper_ore", "charcoal"],
      "銅の精錬の起源は、はっきりしない。窯や炉で、緑の鉱石が炭と一緒に熱されて、金属が現れた観察が、きっかけになったという説が有力だ。炭が鉱石から酸素を奪う(還元)ことを、当時は、知らなかった。"],
    ["tin", "analogy", "青銅器時代の職人", "緑の石は、炭の火で金属になった。ほかの重い石にも、同じやり方は通じないだろうか?", ["tin_ore", "copper"],
      "銅で成功した手順を、別の鉱石に応用して、錫が得られた。『同じ手順が、別の物にも効くか』を試す類推は、実験の基本だ。"],
    ["bronze", "intent", "青銅器時代の職人", "たまたま別の金属が混ざった銅は、なぜか硬かった。混ぜる金属と量を、わざと選んだら?", ["copper", "tin"],
      "最初は、ヒ素などが自然に混ざった銅が硬かったとされる。やがて、錫を意図的に混ぜると、硬くて、鋳造もしやすいことが分かり、青銅器時代が広がった。"],
    ["iron", "analogy", "古代の製鉄者(ヒッタイトなど、諸説)", "銅や青銅の炉に、赤茶の重い石を入れたら? もっと強い火なら、金属に変わるかもしれない。", ["iron_ore", "bronze"],
      "炉を高温にして、送風(ふいご)と炭を工夫すると、赤茶の鉱石から、鉄が得られた。銅の精錬の延長線上にある。"],
    ["glass", "accident", "古代の伝承(プリニウス)", "海辺で、灰を含む燃料を焚いたら、砂が透き通った固まりになっていた、という話がある。砂と灰を、強い火にかけたら?", ["sand", "ash"],
      "ローマの博物学者プリニウスが伝える、商人の話が有名だが、史実かどうかは疑わしい。実際には、ガラスは、メソポタミアやエジプトで、陶器の釉薬の延長として、生まれたと考えられている。", true],
    ["soap", "accident", "古代の伝承", "犠牲の獣の脂と、焚き火の灰が、雨で混ざって流れた川で、洗濯がよく落ちた、という話がある。灰汁と脂を、わざと煮てみたら?", ["lye", "fat"],
      "『サポ山の伝承』(ローマ)は、のちの創作とされる。実際には、紀元前2500年ごろの粘土板に、灰と油から石鹸を作る、記録がある。", true],
    ["wine", "accident", "古代の人々", "壺に入れて、置き忘れた果汁が、いつの間にか、人を酔わせる液体になっていた。", ["fruit", "pottery"],
      "発酵は、微生物のしわざだが、人類は、その仕組みを知らないまま、何千年も、酒を造っていた。発酵の正体が分かるのは、19世紀のパスツールの時代だ。"],
    ["alembic", "intent", "アレクサンドリアの錬金術師(『ユダヤ人マリア』と伝わる)", "蒸気は、冷やせば水に戻る。この性質を使って、薬草や香りの成分だけを集める道具は、作れないだろうか?", ["condense", "copper", "pottery"],
      "壺と管を組み合わせて、蒸気を集め、冷やして液体にする装置(アランビック)が作られた。蒸留の道具は、錬金術の中で、改良され続けた。"],
    ["alcohol", "intent", "中世の錬金術師・医師", "酒を熱した蒸気には、火がつくという。酒の中の『燃えるもの』だけを、集めることはできないか?", ["wine", "alembic"],
      "ワインを蒸留すると、沸点の低いアルコールが、先に出てくる。錬金術師は、これを『生命の水』と呼んで、薬として、重んじた。"],
    ["mercury", "intent", "錬金術師", "赤い鉱石(辰砂)は、鮮やかで、ずっしり重い。この石の中には、金属の『素』が隠れているのではないか?", ["cinnabar"],
      "辰砂を熱すると、液体の金属が滴り落ちた。錬金術師は、これを、すべての金属の素と考えた(硫黄-水銀説)。猛毒だが、長く、薬や顔料に使われた。"],
    ["sulfuric", "intent", "中世の錬金術師", "緑の結晶(緑礬)は、熱すると、不思議な酸の油を出すという。どんな金属も溶かす『溶媒』を、石から得られないか?", ["vitriol", "alembic"],
      "緑礬を乾留すると、硫酸が得られた。錬金術師は、金属を溶かす液体を、ずっと探していた。硫酸は、のちの、あらゆる化学工業の基礎になる。"],
    ["phosphorus", "intent", "ヘニッヒ・ブラント(1669年)", "賢者の石は、金色の液体の中に隠れているのではないか? 大量の尿を、煮詰めてみよう。", ["urine", "charcoal"],
      "ブラントは、尿を何週間も腐らせ、煮詰め、残りを強く熱した。得られたのは、金ではなく、暗闇で青白く光る物質だった。偶然ではなく、仮説にもとづいた実験が、新しい元素を発見した最初の例とされる。"],
    ["lime", "obs", "古代の石灰焼き", "白い石を窯で焼くと、軽くなり、水をかけると熱を出す粉に変わるという。焼いて、何が逃げたのだろう?", ["limestone"],
      "石灰石を焼くと、二酸化炭素が逃げて、生石灰が残る。重さが減ったのは、気体が逃げたからだと、のちに分かる。気体も、重さを持つ物質だと理解するきっかけになった。"],
  ];

  const KIND = { intent: "🧠 ねらい", analogy: "🔁 類推", accident: "🎲 偶然の観察", obs: "👁 日常の観察" };
  const MOTIVES = ROWS.filter((r) => items[r[0]]).map(([id, kind, who, motive, basis, bg, legend]) => ({ id, kind, who, motive, basis: basis || [], bg, legend: !!legend }));
  E.DATA.MOTIVES = MOTIVES;
  const byId = {}; MOTIVES.forEach((m) => (byId[m.id] = m));


  // ---- 類推の自動生成 ----
  // 「同じ型の反応」(材料が1つだけ違い、結果の種類が同じ)を、レシピから見つける。
  // 片方を成功させていて、もう片方の材料が、すべて手元にあるとき、「同じやり方は通じないか?」と問う。
  // 答え(結果の名前)は出さない。出すのは、成功した結果と、新しく試す材料だけ。
  // 型を足すには、FAMILIES に1件: common=共通の材料, ok(出力の判定), who/text(英語は i18n_en_motive.js)
  const isEl = (o) => items[o] && items[o].type === "element";
  const FAMILIES = [
    { id: "smelt", common: ["charcoal", "fire"], ok: (r) => r.out.length === 1 && isEl(r.out[0]) && r.out[0] !== "phosphorus", who: "製錬の職人たち",
      text: "「{0}」は、炭の火で、鉱物から取り出せた。「{1}」にも、同じやり方は通じないだろうか?" },
    { id: "electro", common: ["electricity", "fire"], ok: (r) => r.out.length === 1 && isEl(r.out[0]), who: "電気分解の研究者たち",
      text: "融かした物に電気を流して、「{0}」を取り出せた。「{1}」にも、同じやり方は通じないだろうか?" },
    { id: "roast", common: ["air", "fire"], ok: (r) => r.out.some((o) => /oxide|^hgo$|^so2$|red_lead/.test(o)), who: "焙焼の職人たち",
      text: "空気の中で熱すると、「{0}」ができた。「{1}」も、同じように熱したらどうなるだろう?" },
    { id: "h2red", common: ["fire", "hydrogen"], ok: (r) => r.out.length === 1 && isEl(r.out[0]), who: "還元の研究者たち",
      text: "水素の中で熱して、「{0}」を取り出せた。「{1}」にも、同じやり方は通じないだろうか?" },
    { id: "acid_s", common: ["sulfuric"], ok: (r) => r.out.length === 1 && /_sulfate$|^alum$|^gypsum$/.test(r.out[0]), who: "酸と塩の研究者たち",
      text: "酸に出会わせて、「{0}」ができた。「{1}」も、同じ酸に出会ったらどうなるだろう?" },
    { id: "acid_h", common: ["hcl"], ok: (r) => r.out.length === 1 && /_chloride$/.test(r.out[0]), who: "酸と塩の研究者たち",
      text: "酸に出会わせて、「{0}」ができた。「{1}」も、同じ酸に出会ったらどうなるだろう?" },
  ];
  // [{ to: 試す反応, from: 成功済みの反応(の候補), fam, x: 新しく試す材料 }]
  const PAIRS = (() => {
    const out = [], rs = E.recipes.filter((r) => !r.miss);
    FAMILIES.forEach((f) => {
      const cand = rs.filter((r) => f.ok(r) && r.inp.length === f.common.length + 1 && f.common.every((c) => r.inp.includes(c)));
      cand.forEach((to) => {
        const x = to.inp.filter((i) => !f.common.includes(i));
        if (x.length !== 1) return;
        const from = cand.filter((r) => r !== to && r.inp.filter((i) => !f.common.includes(i)).length === 1);
        if (from.length) out.push({ to, from, fam: f, x: x[0] });
      });
    });
    return out;
  })();
  const curated = new Set(MOTIVES.map((m) => m.id));

  function analogies() {
    const era = E.currentEra(), have = S().have, L = [];
    PAIRS.forEach((p) => {
      const o = p.to.out[0];
      if (p.to.out.every(has) || curated.has(o)) return;
      if ((items[o].era || 1) > era) return;
      if (!p.to.inp.every(has) || E.recipeBlocks(p.to).length) return;
      const src = p.from.filter((r) => r.out.every(has) && r.inp.every(has));
      if (!src.length) return;
      // 見せる「成功例」は、いちばん新しく手に入れたもの
      src.sort((a, b) => have.indexOf(b.out[0]) - have.indexOf(a.out[0]));
      L.push({ id: o, kind: "analogy", auto: true, who: p.fam.who, motive: p.fam.text, args: [items[src[0].out[0]].name, items[p.x].name], x: p.x });
    });
    // 新しく手に入れた材料を、先に
    L.sort((a, b) => have.indexOf(b.x) - have.indexOf(a.x));
    return L;
  }

  // 発見したものの「背景」を、一度だけログに出す。既存のセーブは、いま持っているものを、黙って読み済みにする
  function sync() {
    const s = S();
    if (!s.mot) { s.mot = MOTIVES.filter((m) => has(m.id)).map((m) => m.id); E.save(); return; }
    let changed = false;
    MOTIVES.forEach((m) => {
      if (has(m.id) && !s.mot.includes(m.id)) {
        s.mot.push(m.id); changed = true;
        E.say("📖 " + $t("発見の背景") + " — " + items[m.id].name + ": " + $t(m.bg));
      }
    });
    if (changed) E.save();
  }

  // いま見える「問い」: 時代に届いていて、条件を満たし、まだ発見していないもの
  function active() {
    const era = E.currentEra();
    return MOTIVES.filter((m) => !has(m.id) && (items[m.id].era || 1) <= era && m.basis.every(has));
  }
  const esc = (t) => String(t);

  function html() {
    sync();
    const s = S(), cur = active().slice(0, 3), ana = analogies().slice(0, 3), act = cur.concat(ana);
    let h = "";
    if (act.length) {
      h += `<h4 class="sec">${$t("🧭 研究ノート(歴史の問い)")}</h4>` + act.map((m) => {
        const goal = s.goal === m.id;
        return `<div class="gl-row"><div class="e">🧭</div><div><p><b>${$t(m.who)}</b>: “${esc(m.args ? $t(m.motive, m.args) : $t(m.motive))}”</p><p class="how">${$t(KIND[m.kind])}${m.legend ? " ・ " + $t("伝承") : ""}</p></div><button class="${goal ? "on" : ""}" data-goal="${m.id}">${goal ? $t("目標中") : $t("目標にする")}</button></div>`;
      }).join("");
    }
    const done = (s.mot || []).filter((id) => byId[id] && has(id)).slice(-3).reverse();
    if (done.length) {
      h += `<details class="mt-done"><summary>${$t("📖 これまでの発見の背景")}</summary>` + done.map((id) => {
        const m = byId[id];
        return `<div class="gl-clue"><b>${items[id].emoji} ${items[id].name}</b> <small>${$t(KIND[m.kind])}${m.legend ? " ・ " + $t("伝承") : ""} ・ ${$t(m.who)}</small><br>${$t(m.bg)}</div>`;
      }).join("") + `</details>`;
    }
    return { html: h, count: act.length };
  }

  window.MOTIVE = { html, active, analogies, MOTIVES, FAMILIES, PAIRS };
})();
