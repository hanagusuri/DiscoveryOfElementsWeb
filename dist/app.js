/* ---- data.js ---- */
// Elements of Discovery - ゲームデータ
// アイテム: [id, 名前, 絵文字, 種類(material|tool|element|concept), 時代(1-4), 説明, 由来メモ, 元素記号?]
const ERAS = [
  null,
  { name: "古代", sub: "火と水の発見" },
  { name: "錬金術の時代", sub: "蒸留と酸の探究" },
  { name: "近代化学", sub: "気体・原子・電気" },
  { name: "現代科学", sub: "生命と物理工学" },
];

const ITEM_ROWS = [
  // ---- 初期 ----
  ["fire", "火", "🔥", "material", 1, "暖と光をもたらす最初の道具。", "先史時代"],
  ["water", "水", "💧", "material", 1, "あらゆる場所にある、形を変える物質。", "先史時代"],
  ["earth", "土", "🟫", "material", 1, "足元に広がる、こねれば形になるもの。", "先史時代"],
  ["wood", "木", "🪵", "material", 1, "燃料にも道具にもなる。", "先史時代"],
  ["stone", "石", "🪨", "material", 1, "硬くて冷たい。", "先史時代"],
  ["air", "空気", "🌬️", "material", 1, "見えないが、風として存在を感じる。", "先史時代"],
  // ---- 古代 ----
  ["steam", "水蒸気", "♨️", "material", 1, "水を熱すると立ち上る白いもの。", "水の気体状態"],
  ["condense", "凝縮", "🌫️", "concept", 1, "蒸気は冷やすと水に戻る。加熱と冷却で物質は姿を変える。", "蒸留の原理の出発点"],
  ["ash", "灰", "🌑", "material", 1, "木が燃えたあとに残る粉。", "先史時代"],
  ["pottery", "土器", "🏺", "tool", 1, "土を焼き固めた容器。液体を加熱できる。", "約1万年前"],
  ["charcoal", "木炭", "⚫", "material", 1, "木を蒸し焼きにしてできる、強い火力の燃料。", "先史時代"],
  ["lye", "灰汁", "🧪", "material", 1, "灰を水に溶かした液。ぬるっとして汚れを落とす(アルカリ)。", "古代の洗剤"],
  ["seawater", "海水", "🌊", "material", 1, "しょっぱい水。", ""],
  ["salt", "塩", "🧂", "material", 1, "海水を煮詰めて得られる白い結晶。", "古代から交易品"],
  ["copper_ore", "銅鉱石", "🟢", "material", 1, "緑がかった石。", ""],
  ["tin_ore", "錫鉱石", "⚪", "material", 1, "重たい黒っぽい石。", ""],
  ["sand", "砂", "🏖️", "material", 1, "石の細かい粒。", ""],
  ["limestone", "石灰石", "⬜", "material", 1, "白くて少し柔らかい石。", ""],
  ["copper", "銅", "🟠", "element", 1, "最初に使われた金属のひとつ。", "約8000年前", "Cu"],
  ["tin", "錫", "🔘", "element", 1, "柔らかく融けやすい金属。", "古代", "Sn"],
  ["bronze", "青銅", "🛡️", "material", 1, "銅と錫の合金。銅より硬い。青銅器時代の幕開け。", "約5000年前"],
  ["iron_ore", "鉄鉱石", "🟤", "material", 1, "赤茶色の重い石。", ""],
  ["iron", "鉄", "⚙️", "element", 1, "高温の炉と木炭で得られる、最も有用な金属。", "約3500年前", "Fe"],
  ["glass", "ガラス", "🔮", "material", 1, "砂と灰を融かすと透明な固体になる。", "約4500年前"],
  ["fat", "油脂", "🧈", "material", 1, "動物から得られるあぶら。", ""],
  ["soap", "石鹸", "🧼", "material", 1, "灰汁と油脂から作る洗剤。化学反応(けん化)の最初の実用例。", "約4000年前"],
  ["fruit", "果実", "🍇", "material", 1, "甘い実。放っておくと妙なことが起きる。", ""],
  ["wine", "葡萄酒", "🍷", "material", 1, "果実が自然に変化してできる酒。発酵の産物。", "約8000年前"],
  ["gold", "金", "🪙", "element", 1, "錆びず輝き続ける金属。", "古代", "Au"],
  // ---- 錬金術 ----
  ["alembic", "蒸留器", "⚗️", "tool", 2, "蒸気を集めて冷やし、成分を分ける装置。", "古代アレクサンドリア〜イスラム錬金術"],
  ["alcohol", "酒精", "🥃", "material", 2, "酒を蒸留すると得られる燃える液体。", "中世ヨーロッパ"],
  ["sulfur", "硫黄", "🟡", "element", 2, "火山で採れる黄色い燃える石。", "古代", "S"],
  ["cinnabar", "辰砂", "🔴", "material", 2, "鮮やかな赤い鉱石。", ""],
  ["mercury", "水銀", "🪞", "element", 2, "常温で液体の金属。錬金術師を魅了した。", "古代", "Hg"],
  ["sm_theory", "硫黄-水銀説", "☯️", "concept", 2, "すべての金属は硫黄と水銀からできている、という錬金術の理論。", "8世紀 ジャービル"],
  ["vitriol", "緑礬", "🟩", "material", 2, "緑色の結晶。熱すると不思議な液体が出る。", ""],
  ["sulfuric", "硫酸", "☠️", "material", 2, "「ヴィトリオールの油」。強力な酸で、多くの薬品の源。", "8〜13世紀"],
  ["hcl", "塩酸", "🧫", "material", 2, "塩と硫酸から得られる強い酸。", "中世"],
  ["saltpeter", "硝石", "❄️", "material", 2, "洞窟の壁に生える白い結晶。", ""],
  ["nitric", "硝酸", "🧴", "material", 2, "金属を溶かす強い酸。", "13世紀"],
  ["aqua_regia", "王水", "👑", "material", 2, "硝酸と塩酸の混合液。「金を溶かす水」。", "13世紀"],
  ["noble", "貴金属", "💎", "concept", 2, "金は普通の酸では溶けない。物質には反応しやすさの違いがある。", "反応性の概念"],
  ["gunpowder", "黒色火薬", "💥", "material", 2, "硝石・硫黄・木炭の混合物。戦争と技術を変えた。", "9世紀頃 中国"],
  ["urine", "尿", "🫗", "material", 2, "錬金術師は何にでも興味を持った。", ""],
  ["phosphorus", "リン", "✨", "element", 2, "暗闇で青白く光る元素。発見者が特定できる最初の元素。", "1669年 ブラント", "P"],
  ["ammonia", "アンモニア", "🌫️", "material", 2, "鼻をつく刺激臭の気体。", "中世"],
  // ---- 近代化学 ----
  ["zinc_ore", "亜鉛鉱", "🔩", "material", 3, "灰色の鉱石。", ""],
  ["zinc", "亜鉛", "🔷", "element", 3, "青白い金属。", "1746年 マルクグラーフ", "Zn"],
  ["hydrogen", "水素", "🎈", "element", 3, "金属と酸から出る、最も軽い可燃性の気体。", "1766年 キャベンディッシュ", "H"],
  ["lime", "生石灰", "🏳️", "material", 3, "石灰石を焼くと得られる白い粉。", ""],
  ["co2", "二酸化炭素", "☁️", "material", 3, "「固定空気」。物が燃えると生じ、石灰水を濁らせる気体。", "1754年 ブラック"],
  ["hgo", "酸化水銀", "🟥", "material", 3, "水銀を空気中で熱すると赤い粉になる。", "1700年代"],
  ["oxygen", "酸素", "🫁", "element", 3, "物をよく燃やし、生物が呼吸に使う気体。", "1774年 プリーストリー/シェーレ", "O"],
  ["combustion", "燃焼理論", "🕯️", "concept", 3, "燃焼とは物質が酸素と結びつくこと。フロギストン説の終焉。", "1777年 ラヴォアジエ"],
  ["water_compound", "水は化合物", "💧", "concept", 3, "水は元素ではなく、水素と酸素から成る。", "1783年 ラヴォアジエ"],
  ["balance", "精密天秤", "⚖️", "tool", 3, "物質の重さを正確に量る。定量化学の基礎。", "18世紀"],
  ["conservation", "質量保存の法則", "🟰", "concept", 3, "化学反応の前後で全体の質量は変わらない。", "1774年 ラヴォアジエ"],
  ["atom", "原子論", "⚛️", "concept", 3, "物質は、元素ごとに決まった重さの原子からできている。", "1803年 ドルトン"],
  ["battery", "ボルタ電池", "🔋", "tool", 3, "異なる金属と塩水で電気が流れ続ける。", "1800年 ボルタ"],
  ["electrolysis", "電気分解", "⚡", "concept", 3, "電気で物質を分解できる。新元素発見ラッシュの引き金。", "1800年 ニコルソン/カーライル"],
  ["sodium", "ナトリウム", "🧊", "element", 3, "水に触れると激しく反応する銀白色の金属。", "1807年 デービー", "Na"],
  ["chlorine", "塩素", "🟢", "element", 3, "黄緑色の刺激性の気体。", "1774年 シェーレ/1810年 デービー", "Cl"],
  ["potassium", "カリウム", "🍌", "element", 3, "灰汁(ポタシュ)から電気分解で得た最初の金属。", "1807年 デービー", "K"],
  ["calcium", "カルシウム", "🦴", "element", 3, "生石灰から取り出した金属。骨や貝殻の成分。", "1808年 デービー", "Ca"],
  ["periodic", "周期表", "📊", "concept", 3, "元素を原子量で並べると、性質が周期的に繰り返す。", "1869年 メンデレーエフ"],
  ["petroleum", "石油", "🛢️", "material", 3, "地下から湧く黒い油。", ""],
  ["kerosene", "灯油", "🏮", "material", 3, "石油を蒸留して得る明かりの燃料。", "1850年代"],
  ["gasoline", "ガソリン", "⛽", "material", 3, "石油の軽い成分。のちに自動車の燃料になる。", ""],
  ["urea", "尿素", "🧬", "material", 3, "生物由来の物質を、無機物から人工的に合成できた。", "1828年 ヴェーラー"],
  ["organic", "有機化学", "🌿", "concept", 3, "生命の物質も化学の法則で作れる。「生気論」の終わり。", "1828年〜"],
  ["lens", "レンズ", "🔍", "tool", 3, "ガラスを磨いて作る、光を曲げる道具。", "13世紀〜"],
  ["microscope", "顕微鏡", "🔬", "tool", 3, "レンズを組み合わせ、見えない世界を見る。", "17世紀"],
  ["microbe", "微生物", "🦠", "concept", 3, "水一滴の中に、無数の「小さな動物」がいた。", "1676年 レーウェンフック"],
  ["cell", "細胞", "🔳", "concept", 3, "生物の体は小さな部屋(細胞)の集まり。", "1665年 フック"],
  ["nucleic", "核酸", "🧶", "material", 3, "細胞の核から取り出された、リンを含む物質。", "1869年 ミーシャー"],
  ["silicon", "ケイ素", "🪨", "element", 4, "砂から取り出される灰色の元素。", "1823年 ベルセリウス", "Si"],
  ["carbon", "炭素", "🖤", "element", 3, "木炭やダイヤモンドの正体。燃えると二酸化炭素だけになる純粋な元素。", "1789年 ラヴォアジエが元素に分類", "C"],
  ["nitrogen", "窒素", "🌀", "element", 3, "空気の約8割を占める、物を燃やさない気体。", "1772年 ラザフォード", "N"],
  ["uranium", "ウラン", "🟣", "element", 4, "最も重い天然元素のひとつ。のちにエネルギー源となる。", "1789年発見、1841年 ペリゴが単離", "U"],
  // ---- 現代科学 ----
  ["fermentation", "発酵の理解", "🍺", "concept", 4, "発酵は微生物のはたらき。生命が化学反応を起こしている。", "1857年 パスツール"],
  ["penicillin", "ペニシリン", "💊", "material", 4, "アオカビが細菌の増殖を止める。最初の抗生物質。", "1928年 フレミング"],
  ["plastic", "合成樹脂", "🧱", "material", 4, "石油から作る、自由に成形できる新素材。", "20世紀初頭"],
  ["fertilizer", "化学肥料", "🌾", "material", 4, "空気中の窒素と水素から作る肥料。人口を支えた。", "1909年 ハーバー"],
  ["vacuum_tube", "真空管", "💡", "tool", 4, "ガラス管の中を真空にして電気を流す。", "19世紀後半"],
  ["electron", "電子", "🔹", "concept", 4, "原子よりも小さな粒子。原子は分割できた。", "1897年 J.J.トムソン"],
  ["xray", "X線", "🩻", "concept", 4, "物体を透過する未知の光線。", "1895年 レントゲン"],
  ["radioactivity", "放射能", "☢️", "concept", 4, "ウランは勝手に放射線を出す。原子は不変ではなかった。", "1896年 ベクレル"],
  ["fission", "核分裂", "🌞", "concept", 4, "原子核を分裂させて、莫大なエネルギーを取り出す。", "1938年 ハーン/シュトラスマン"],
  ["uranium_ore", "ウラン鉱", "🪨", "material", 4, "ずっしり重い黒い鉱石。", ""],
  ["dna", "DNA", "🧬", "concept", 4, "生命の設計図は二重らせん構造をしていた。", "1953年 ワトソン/クリック/フランクリン"],
  ["gene_eng", "遺伝子工学", "🧫", "concept", 4, "遺伝子を切り貼りして、生物に新しい性質を与える。", "1973年 コーエン/ボイヤー"],
  ["semiconductor", "半導体", "🔌", "material", 4, "電気を通したり通さなかったり制御できる物質。", "20世紀"],
  ["transistor", "トランジスタ", "🔻", "tool", 4, "電気信号を増幅・切替する小さな素子。", "1947年 ベル研究所"],
  ["ic", "集積回路", "🧠", "tool", 4, "無数のトランジスタを1枚のチップに集積する。", "1958年 キルビー"],
  ["computer", "コンピュータ", "💻", "concept", 4, "計算をする機械。科学そのものを加速させる。", "20世紀中盤〜"],
];

const PT_BY_TYPE = { material: 2, tool: 3, element: 4, concept: 6 };
const START_ITEMS = ["fire", "water", "earth", "wood", "stone", "air"];

// レシピ: [入力[], 出力[], 結果の文章]
const RECIPE_ROWS = [
  [["fire", "water"], ["steam"], "鍋の水を火にかけると、白いものが立ち上った。掴めないが、確かにそこにある。"],
  [["steam", "stone"], ["condense"], "冷たい石に触れた蒸気は、また水の粒に戻った。水は姿を変えながら、なくならない。"],
  [["wood", "fire"], ["ash"], "木は燃えて、軽い灰になった。"],
  [["earth", "fire"], ["pottery"], "火にかけた土は石のように固まった。これなら水も入れて加熱できる。"],
  [["wood", "pottery", "fire"], ["charcoal"], "容器の中で空気を断って木を焼くと、黒く軽い炭になった。火力が段違いだ。"],
  [["ash", "water"], ["lye"], "灰を溶かした水はぬるぬるして、汚れをよく落とす。"],
  [["seawater", "pottery", "fire"], ["salt"], "海水を煮詰めると、白い結晶が残った。"],
  [["copper_ore", "charcoal", "fire"], ["copper"], "緑の石を炭と一緒に焼くと、赤く光る金属が現れた。"],
  [["tin_ore", "charcoal", "fire"], ["tin"], "重い黒石から、柔らかな銀色の金属が得られた。"],
  [["copper", "tin", "fire"], ["bronze"], "二つの金属を融かし混ぜると、より硬い金属になった。人類は新しい時代に入る。"],
  [["iron_ore", "charcoal", "fire"], ["iron"], "強い火で赤茶の石から、黒く重い金属が得られた。"],
  [["sand", "ash", "fire"], ["glass"], "砂と灰を強火で融かすと、透明な固体になった。"],
  [["lye", "fat"], ["soap"], "灰汁と油を混ぜて煮ると、泡立つ固まりができた。"],
  [["fruit", "pottery"], ["wine"], "壺に入れた果実が、いつの間にか甘く酔わせる液体に変わっていた。"],
  [["copper", "pottery"], ["alembic"], "壺と銅管を組み合わせ、蒸気を集めて冷やす装置を作った。"],
  [["wine", "alembic", "fire"], ["alcohol"], "酒を蒸留すると、火がつくほど強い液体が最初に出てきた。"],
  [["cinnabar", "fire"], ["mercury"], "赤い石を熱すると、銀色の液体の金属が滴り落ちた。"],
  [["sulfur", "mercury"], ["sm_theory"], "「燃える石」と「流れる金属」。すべての金属はこの二つからできている、と錬金術師は考えた。"],
  [["vitriol", "alembic", "fire"], ["sulfuric"], "緑の結晶を蒸留すると、強い酸の油が得られた。"],
  [["salt", "sulfuric"], ["hcl"], "塩に硫酸をかけると、刺激臭のある気体が出た。水に溶かすと強い酸になる。"],
  [["saltpeter", "sulfuric", "alembic"], ["nitric"], "硝石と硫酸を蒸留すると、金属を溶かす液が得られた。"],
  [["nitric", "hcl"], ["aqua_regia"], "二つの酸を混ぜると、金すら溶かす液体になった。"],
  [["aqua_regia", "gold"], ["noble"], "金は単独の酸には溶けなかったが、この混合液には溶けた。物質には『反応しにくさ』がある。"],
  [["saltpeter", "sulfur", "charcoal"], ["gunpowder"], "三つの粉を混ぜて火を近づけると、爆ぜた。"],
  [["urine", "charcoal", "fire"], ["phosphorus"], "尿を煮詰め、炭と共に強熱すると、暗闇で青白く光る物質が現れた。"],
  [["urine", "lye"], ["ammonia"], "混ぜると、鼻を刺す気体が立ち上った。"],
  [["zinc_ore", "charcoal", "fire"], ["zinc"], "灰色の石から、青白い金属が得られた。"],
  [["zinc", "sulfuric"], ["hydrogen"], "金属を酸に入れると泡が出た。この気体は火をつけると燃える。空気よりずっと軽い。"],
  [["limestone", "fire"], ["lime", "co2"], "石灰石を焼くと白い粉が残り、重さが減った。逃げたのは『固定空気』だ。"],
  [["charcoal", "air", "fire"], ["co2"], "炭が燃えると、石灰水を濁らせる気体ができた。"],
  [["mercury", "air", "fire"], ["hgo"], "水銀を空気中で長く熱すると、赤い粉になった。"],
  [["hgo", "fire"], ["oxygen"], "赤い粉を強く熱すると、水銀に戻りながら気体が出た。ろうそくがまぶしく燃える!"],
  [["charcoal", "oxygen", "fire"], ["combustion"], "炭は、この気体の中で激しく燃えた。燃焼とは、物質が酸素と結びつくことだ。"],
  [["hydrogen", "oxygen", "fire"], ["water_compound"], "二つの気体に火をつけると、水滴ができた。水は元素ではなかった。"],
  [["balance", "hgo", "fire"], ["conservation"], "密閉して量ると、反応の前後で全体の重さが変わらなかった。"],
  [["conservation", "water_compound"], ["atom"], "決まった重さの比で結びつく。物質は、元素ごとに決まった重さの『原子』からできているのだ。"],
  [["copper", "zinc", "salt"], ["battery"], "二種類の金属を塩水で挟むと、電気が流れ続けた。"],
  [["battery", "water"], ["hydrogen", "oxygen", "electrolysis"], "水に電気を流すと、両極から気体が出た。電気は物質を分解できる。"],
  [["salt", "battery", "fire"], ["sodium", "chlorine"], "融けた塩に電気を流すと、銀色の金属と黄緑の気体が現れた。"],
  [["lye", "battery", "fire"], ["potassium"], "灰汁の成分に電気を流すと、水に浮かんで燃える金属が現れた。"],
  [["lime", "battery", "fire"], ["calcium"], "生石灰も電気で分解できた。"],
  [["petroleum", "alembic", "fire"], ["kerosene", "gasoline"], "石油を蒸留すると、軽さの異なる液体に分かれた。"],
  [["petroleum", "sulfuric", "fire"], ["plastic"], "石油の成分を反応させると、自由に成形できる固体ができた。"],
  [["ammonia", "co2"], ["urea", "organic"], "無機物から、生物の体内にしかないはずの物質ができてしまった。"],
  [["glass", "sand"], ["lens"], "ガラスを砂で磨くと、ものを大きく見せるレンズになった。"],
  [["lens", "lens"], ["microscope"], "レンズを二枚重ねると、小さな世界が大きく見える。"],
  [["microscope", "water"], ["microbe"], "ただの水一滴の中に、動き回る無数の生き物がいた。"],
  [["microscope", "wood"], ["cell"], "薄く切ったコルクは、小さな部屋が並ぶ蜂の巣のようだった。"],
  [["microbe", "wine"], ["fermentation"], "酒の中でも微生物が増えている。発酵は生き物のしわざだった。"],
  [["microbe", "fruit"], ["penicillin"], "アオカビの周りだけ、細菌が育たなかった。"],
  [["cell", "hcl", "alcohol"], ["nucleic"], "細胞の核を酸で処理しアルコールを加えると、白い糸状の物質が析出した。"],
  [["glass", "copper", "battery"], ["vacuum_tube"], "ガラス管の空気を抜き、電極をつなぐと、管が光った。"],
  [["vacuum_tube", "battery"], ["electron"], "管の中の光線は磁石で曲がる。原子より小さな粒子の流れだった。"],
  [["vacuum_tube", "battery", "iron"], ["xray"], "金属板に当たると、見えない光線が出て、離れた蛍光板が光った。手の骨まで透けて見える。"],
  [["nucleic", "xray"], ["dna"], "核酸の繊維にX線を当てると、らせんの規則正しい模様が写った。"],
  [["dna", "microbe"], ["gene_eng"], "DNAを切って別の細菌に組み込むと、新しい性質が現れた。"],
  [["uranium_ore", "xray"], ["radioactivity"], "ウラン鉱は何もしなくても写真乾板を感光させた。"],
  [["uranium_ore", "radioactivity", "water"], ["fission"], "ウランの原子核は分裂し、莫大なエネルギーを放出した。"],
  [["sand", "charcoal", "battery"], ["silicon"], "砂と炭に高温の電気を通すと、灰色の結晶が得られた。"],
  [["silicon", "phosphorus"], ["semiconductor"], "不純物を混ぜると、電気の通りやすさを調整できる。"],
  [["semiconductor", "copper"], ["transistor"], "小さな素子で、電気信号を増幅できた。"],
  [["transistor", "transistor", "silicon"], ["ic"], "多数のトランジスタを一枚のチップの上に作り込んだ。"],
  [["ic", "battery"], ["computer"], "電気で計算する機械が動き出した。"],
  [["hydrogen", "air", "iron"], ["fertilizer"], "空気中の窒素と水素を、鉄触媒の上で結びつけた。"],
  [["charcoal", "combustion"], ["carbon"], "木炭は燃えて二酸化炭素だけになった。炭は純粋な元素のひとつだ。"],
  [["air", "combustion"], ["nitrogen"], "物を燃やし尽くしたあとの空気は、もう何も燃やさない。空気は混合物だったのだ。"],
  [["uranium_ore", "charcoal", "fire"], ["uranium"], "鉱石を炭と強熱すると、重い金属が得られた。"],
];

// 温度段階: 解放には need のアイテムを発見している必要がある
const TEMPS = [
  null,
  { name: "弱火", c: "〜100℃", need: null },
  { name: "中火", c: "〜400℃", need: null },
  { name: "強火", c: "〜800℃", need: "charcoal" },
  { name: "炉", c: "〜1500℃", need: "bronze" },
  { name: "電気アーク", c: "3000℃〜", need: "battery" },
];
const SEAL_NEED = "pottery"; // 密閉には容器が必要

// 実験条件: t=[最低温度段階, 最高温度段階], sealed=true:密閉必須 / false:開放必須 / 省略:どちらでも
const CONDS = [
  [["wood", "fire"], { t: [2, 5], sealed: false }],
  [["earth", "fire"], { t: [2, 5] }],
  [["wood", "pottery", "fire"], { t: [2, 3], sealed: true }],
  [["seawater", "pottery", "fire"], { t: [1, 3] }],
  [["copper_ore", "charcoal", "fire"], { t: [3, 5] }],
  [["tin_ore", "charcoal", "fire"], { t: [2, 5] }],
  [["copper", "tin", "fire"], { t: [3, 5] }],
  [["iron_ore", "charcoal", "fire"], { t: [4, 5] }],
  [["sand", "ash", "fire"], { t: [4, 5] }],
  [["wine", "alembic", "fire"], { t: [1, 2] }],
  [["cinnabar", "fire"], { t: [2, 3] }],
  [["vitriol", "alembic", "fire"], { t: [3, 4] }],
  [["urine", "charcoal", "fire"], { t: [3, 5], sealed: true }],
  [["zinc_ore", "charcoal", "fire"], { t: [3, 5] }],
  [["limestone", "fire"], { t: [3, 5] }],
  [["charcoal", "air", "fire"], { t: [2, 5], sealed: false }],
  [["mercury", "air", "fire"], { t: [2, 2], sealed: false }],
  [["hgo", "fire"], { t: [3, 5] }],
  [["balance", "hgo", "fire"], { t: [3, 5], sealed: true }],
  [["hydrogen", "oxygen", "fire"], { sealed: true }],
  [["charcoal", "oxygen", "fire"], { t: [2, 5] }],
  [["salt", "battery", "fire"], { t: [3, 5] }],
  [["lye", "battery", "fire"], { t: [2, 5] }],
  [["lime", "battery", "fire"], { t: [3, 5] }],
  [["petroleum", "alembic", "fire"], { t: [2, 3] }],
  [["petroleum", "sulfuric", "fire"], { t: [2, 3] }],
  [["sand", "charcoal", "battery"], { t: [5, 5] }],
  [["hydrogen", "air", "iron"], { t: [2, 3], sealed: true }],
  [["uranium_ore", "charcoal", "fire"], { t: [4, 5] }],
];
for (const [inp, cond] of CONDS) {
  const k = [...inp].sort().join("+");
  const row = RECIPE_ROWS.find((r) => [...r[0]].sort().join("+") === k);
  if (!row) throw new Error("CONDS: レシピなし " + k);
  row[3] = { t: [1, 5], ...cond };
}

// 技術(研究): 知識ポイントで開放。req: 発見済みが必要なアイテム、reqEl: 元素の発見数
const TECHS = [
  { id: "t_sea", name: "海辺の探索", era: 1, cost: 3, req: ["condense"], grants: ["seawater"], desc: "海辺に出かけ、海水を汲んでくる。" },
  { id: "t_fat", name: "家畜の飼育", era: 1, cost: 3, req: ["pottery"], grants: ["fat"], desc: "動物から油脂が得られるようになる。" },
  { id: "t_fruit", name: "果樹の栽培", era: 1, cost: 3, req: ["pottery"], grants: ["fruit"], desc: "果実を収穫して保存できる。" },
  { id: "t_mine", name: "鉱石の探索", era: 1, cost: 6, req: ["charcoal"], grants: ["copper_ore", "tin_ore", "sand", "limestone"], desc: "山に入り、鉱石や砂、石灰石を採取する。" },
  { id: "t_gold", name: "砂金採り", era: 1, cost: 8, req: ["bronze"], grants: ["gold"], desc: "川底から輝く粒を集める。" },
  { id: "t_iron", name: "鉄鉱山の開発", era: 1, cost: 10, req: ["bronze"], grants: ["iron_ore"], desc: "より深い坑道で鉄鉱石を掘る。" },
  { id: "t_volcano", name: "火山への遠征", era: 2, cost: 12, req: ["alembic"], grants: ["sulfur", "cinnabar"], desc: "火山で硫黄を、鉱脈で辰砂を採取する。" },
  { id: "t_cave", name: "洞窟の調査", era: 2, cost: 12, req: ["sulfur"], grants: ["saltpeter", "vitriol"], desc: "洞窟の壁に生える硝石と、緑色の結晶を集める。" },
  { id: "t_human", name: "体液の研究", era: 2, cost: 10, req: ["alcohol"], grants: ["urine"], desc: "生物由来の物質も研究対象にする。" },
  { id: "t_zinc", name: "亜鉛鉱の発見", era: 3, cost: 15, req: ["sulfuric"], grants: ["zinc_ore"], desc: "新種の金属鉱石を探す。" },
  { id: "t_balance", name: "精密天秤の製作", era: 3, cost: 15, req: ["iron"], grants: ["balance"], desc: "質量を正確に量る道具を作る。定量的な化学の始まり。" },
  { id: "t_periodic", name: "元素の体系化", era: 3, cost: 40, req: ["atom"], reqEl: 10, grants: ["periodic"], desc: "発見された元素を整理し、法則を探す。" },
  { id: "t_oil", name: "油田の開発", era: 3, cost: 25, req: ["periodic"], grants: ["petroleum"], desc: "地下の黒い油を汲み上げる。" },
  { id: "t_uranium", name: "ウラン鉱の入手", era: 4, cost: 30, req: ["xray"], grants: ["uranium_ore"], desc: "重く黒い鉱石を精錬所から入手する。" },
];

// 配合比(量の比率): 指定した素材の量が、この比と一致したときだけ反応する。最大量は MAX_AMT。
const MAX_AMT = 4;
const RATIOS = [
  [["hydrogen", "oxygen", "fire"], { hydrogen: 2, oxygen: 1 }],
  [["nitric", "hcl"], { nitric: 1, hcl: 3 }],
  [["copper", "tin", "fire"], { copper: 3, tin: 1 }],
  [["saltpeter", "sulfur", "charcoal"], { saltpeter: 3, sulfur: 1, charcoal: 1 }],
  [["ammonia", "co2"], { ammonia: 2, co2: 1 }],
  [["hydrogen", "air", "iron"], { hydrogen: 3, air: 1 }],
];
for (const [inp, ratio] of RATIOS) {
  const k = [...inp].sort().join("+");
  const row = RECIPE_ROWS.find((r) => [...r[0]].sort().join("+") === k);
  if (!row) throw new Error("RATIOS: レシピなし " + k);
  row[4] = ratio;
}

// 時代の進み方: その時代に入るために必要な「節目の発見」(前の時代を通過していることが前提)
//   第2期 錬金術 = 蒸留器(蒸留の発明) / 第3期 近代化学 = 燃焼理論(ラヴォアジエ) / 第4期 現代科学 = 電子の発見(1897年)
const ERA_GATES = { 2: ["alembic"], 3: ["combustion"], 4: ["electron"] };
const DATA = { ERA_GATES, ERAS, ITEM_ROWS, PT_BY_TYPE, START_ITEMS, RECIPE_ROWS, TECHS, TEMPS, SEAL_NEED, MAX_AMT, RATIOS };
if (typeof module !== "undefined") module.exports = DATA;

;
/* ---- elements.js ---- */
// 周期表データ: [原子番号, 記号, 日本語名]
const PERIODIC = [
  [1,"H","水素"],[2,"He","ヘリウム"],[3,"Li","リチウム"],[4,"Be","ベリリウム"],[5,"B","ホウ素"],[6,"C","炭素"],[7,"N","窒素"],[8,"O","酸素"],[9,"F","フッ素"],[10,"Ne","ネオン"],
  [11,"Na","ナトリウム"],[12,"Mg","マグネシウム"],[13,"Al","アルミニウム"],[14,"Si","ケイ素"],[15,"P","リン"],[16,"S","硫黄"],[17,"Cl","塩素"],[18,"Ar","アルゴン"],
  [19,"K","カリウム"],[20,"Ca","カルシウム"],[21,"Sc","スカンジウム"],[22,"Ti","チタン"],[23,"V","バナジウム"],[24,"Cr","クロム"],[25,"Mn","マンガン"],[26,"Fe","鉄"],[27,"Co","コバルト"],[28,"Ni","ニッケル"],[29,"Cu","銅"],[30,"Zn","亜鉛"],
  [31,"Ga","ガリウム"],[32,"Ge","ゲルマニウム"],[33,"As","ヒ素"],[34,"Se","セレン"],[35,"Br","臭素"],[36,"Kr","クリプトン"],
  [37,"Rb","ルビジウム"],[38,"Sr","ストロンチウム"],[39,"Y","イットリウム"],[40,"Zr","ジルコニウム"],[41,"Nb","ニオブ"],[42,"Mo","モリブデン"],[43,"Tc","テクネチウム"],[44,"Ru","ルテニウム"],[45,"Rh","ロジウム"],[46,"Pd","パラジウム"],[47,"Ag","銀"],[48,"Cd","カドミウム"],[49,"In","インジウム"],[50,"Sn","スズ"],[51,"Sb","アンチモン"],[52,"Te","テルル"],[53,"I","ヨウ素"],[54,"Xe","キセノン"],
  [55,"Cs","セシウム"],[56,"Ba","バリウム"],[57,"La","ランタン"],[58,"Ce","セリウム"],[59,"Pr","プラセオジム"],[60,"Nd","ネオジム"],[61,"Pm","プロメチウム"],[62,"Sm","サマリウム"],[63,"Eu","ユウロピウム"],[64,"Gd","ガドリニウム"],[65,"Tb","テルビウム"],[66,"Dy","ジスプロシウム"],[67,"Ho","ホルミウム"],[68,"Er","エルビウム"],[69,"Tm","ツリウム"],[70,"Yb","イッテルビウム"],[71,"Lu","ルテチウム"],
  [72,"Hf","ハフニウム"],[73,"Ta","タンタル"],[74,"W","タングステン"],[75,"Re","レニウム"],[76,"Os","オスミウム"],[77,"Ir","イリジウム"],[78,"Pt","白金"],[79,"Au","金"],[80,"Hg","水銀"],[81,"Tl","タリウム"],[82,"Pb","鉛"],[83,"Bi","ビスマス"],[84,"Po","ポロニウム"],[85,"At","アスタチン"],[86,"Rn","ラドン"],
  [87,"Fr","フランシウム"],[88,"Ra","ラジウム"],[89,"Ac","アクチニウム"],[90,"Th","トリウム"],[91,"Pa","プロトアクチニウム"],[92,"U","ウラン"],[93,"Np","ネプツニウム"],[94,"Pu","プルトニウム"],[95,"Am","アメリシウム"],[96,"Cm","キュリウム"],[97,"Bk","バークリウム"],[98,"Cf","カリホルニウム"],[99,"Es","アインスタイニウム"],[100,"Fm","フェルミウム"],[101,"Md","メンデレビウム"],[102,"No","ノーベリウム"],[103,"Lr","ローレンシウム"],
  [104,"Rf","ラザホージウム"],[105,"Db","ドブニウム"],[106,"Sg","シーボーギウム"],[107,"Bh","ボーリウム"],[108,"Hs","ハッシウム"],[109,"Mt","マイトネリウム"],[110,"Ds","ダームスタチウム"],[111,"Rg","レントゲニウム"],[112,"Cn","コペルニシウム"],[113,"Nh","ニホニウム"],[114,"Fl","フレロビウム"],[115,"Mc","モスコビウム"],[116,"Lv","リバモリウム"],[117,"Ts","テネシン"],[118,"Og","オガネソン"],
];

// 表内の位置 [行, 列] (ランタノイド/アクチノイドは下段の8,9行)
function periodicPos(n) {
  if (n === 1) return [1, 1];
  if (n === 2) return [1, 18];
  if (n <= 4) return [2, n - 2];
  if (n <= 10) return [2, n + 8];
  if (n <= 12) return [3, n - 10];
  if (n <= 18) return [3, n];
  if (n <= 36) return [4, n - 18];
  if (n <= 54) return [5, n - 36];
  if (n <= 56) return [6, n - 54];
  if (n <= 71) return [8, n - 54];
  if (n <= 86) return [6, n - 68];
  if (n <= 88) return [7, n - 86];
  if (n <= 103) return [9, n - 86];
  return [7, n - 100];
}

function periodicCat(n) {
  if ([1, 6, 7, 8, 15, 16, 34].includes(n)) return "nonmetal";
  if ([2, 10, 18, 36, 54, 86, 118].includes(n)) return "noble";
  if ([9, 17, 35, 53, 85, 117].includes(n)) return "halogen";
  if ([3, 11, 19, 37, 55, 87].includes(n)) return "alkali";
  if ([4, 12, 20, 38, 56, 88].includes(n)) return "alkaline";
  if ([5, 14, 32, 33, 51, 52].includes(n)) return "metalloid";
  if (n >= 57 && n <= 71) return "lanth";
  if (n >= 89 && n <= 103) return "actin";
  if ([13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116].includes(n)) return "post";
  return "trans";
}

const PERIODIC_CAT_NAME = { alkali: "アルカリ金属", alkaline: "アルカリ土類", trans: "遷移金属", post: "ポスト遷移金属", metalloid: "半金属", nonmetal: "非金属", halogen: "ハロゲン", noble: "貴ガス", lanth: "ランタノイド", actin: "アクチノイド" };
// メンデレーエフが予言した元素
const PREDICTED = { 21: "エカホウ素", 31: "エカアルミニウム", 32: "エカケイ素" };

if (typeof module !== "undefined") module.exports = { PERIODIC, periodicPos, periodicCat };

;
/* ---- elements_extra.js ---- */
// 追加元素・鉱石・道具・レシピ・技術 (data.js のデータに合流させる)
// ブラウザ: data.js → elements.js → elements_extra.js → game.js の順に読み込む
const _isNode = typeof module !== "undefined";
const _D = _isNode ? require("./data.js") : DATA;
const _P = _isNode ? require("./elements.js") : { PERIODIC, periodicCat };
const _T = (lo, hi, sealed) => { const c = { t: [lo, hi] }; if (sealed !== undefined) c.sealed = sealed; return c; };
const _EMOJI = { alkali: "🧊", alkaline: "🪨", trans: "🔩", post: "🔗", metalloid: "💠", nonmetal: "🫧", halogen: "🧪", noble: "🎈", lanth: "💎", actin: "☢️" };

// [記号, id, 時代, 説明, 由来メモ, 絵文字(省略可)]
const ELEMENT_DEFS = [
  ["Pb","lead",2,"柔らかく重い金属。水道管や顔料に使われた。","古代","🔗"],
  ["Ag","silver",2,"古代から貴ばれた白く輝く金属。","古代","🥈"],
  ["As","arsenic",2,"毒としても名高い灰色の半金属。","1250年頃 アルベルトゥス・マグヌス"],
  ["Sb","antimony",2,"錬金術師に愛された、輝く脆い半金属。","15世紀 バシリウス・ヴァレンティヌス"],
  ["Bi","bismuth",3,"鉛と区別されずにいた、虹色の結晶を作る金属。","1753年 ジョフロワ"],
  ["Co","cobalt",3,"青いガラスの顔料になる金属。","1735年 ブラント"],
  ["Ni","nickel",3,"銅に似た鉱石から見つかった硬い金属。","1751年 クルーンステット"],
  ["Mn","manganese",3,"鋼に粘りを与える金属。","1774年 ガーン"],
  ["Cr","chromium",3,"鮮やかな色の化合物をつくる硬い金属。","1797年 ヴォークラン"],
  ["V","vanadium",3,"鋼を強くする金属。多彩な色の化合物をつくる。","1801年 デル・リオ/1830年 セフストレーム"],
  ["Mo","molybdenum",3,"鉛と間違えられていた鉱石から見つかった金属。","1781年 イェルム"],
  ["W","tungsten",3,"最も融点の高い金属。電球のフィラメントになる。","1783年 エルヤル兄弟"],
  ["Te","tellurium",3,"金の鉱石に潜んでいた銀白色の半金属。","1782年 ミュラー"],
  ["Se","selenium",3,"月にちなんで名づけられた元素。","1817年 ベルセリウス"],
  ["Pt","platinum",3,"王水にしか溶けない重い貴金属。","1748年 ウリョア/1803年 ウォラストン","⚪"],
  ["Pd","palladium",3,"小惑星パラスにちなむ白金族の金属。","1803年 ウォラストン"],
  ["Rh","rhodium",3,"薔薇色の塩をつくる白金族の金属。","1803年 ウォラストン"],
  ["Os","osmium",3,"最も密度の高い元素のひとつ。","1803年 テナント"],
  ["Ir","iridium",3,"虹色の塩をつくる極めて硬い金属。","1803年 テナント"],
  ["Ru","ruthenium",3,"白金鉱石の残渣から見つかった金属。","1844年 クラウス"],
  ["Mg","magnesium",3,"白い閃光を放って燃える軽い金属。","1808年 デービー","🎇"],
  ["Sr","strontium",3,"炎に赤い色を与える金属。","1808年 デービー"],
  ["Ba","barium",3,"重い石(重晶石)から見つかった金属。","1808年 デービー"],
  ["Li","lithium",3,"最も軽い金属。","1817年 アルフヴェドソン/1818年 ブランド"],
  ["B","boron",3,"ホウ砂から取り出した黒褐色の元素。","1808年 ゲイ=リュサック/デービー"],
  ["Be","beryllium",3,"軽くて硬い、宝石エメラルドの成分。","1828年 ヴェーラー/ビュシー"],
  ["Al","aluminium",3,"かつて金より貴重だった、軽く錆びにくい金属。","1825〜27年 エルステッド/ヴェーラー","🥫"],
  ["Zr","zirconium",3,"耐熱・耐腐食性の高い金属。","1824年 ベルセリウス"],
  ["Ti","titanium",4,"軽くて強く錆びない金属。","1791年発見、1910年 ハンターが単離"],
  ["F","fluorine",3,"最も反応性が高い黄緑色の気体。","1886年 モアッサン"],
  ["I","iodine",3,"加熱すると紫色の蒸気になる。","1811年 クールトワ","🟣"],
  ["Br","bromine",3,"常温で液体の赤褐色の非金属。","1826年 バラール"],
  ["Cd","cadmium",3,"亜鉛鉱から見つかった柔らかい金属。","1817年 シュトロマイヤー"],
  ["Ge","germanium",3,"予言されたエカケイ素。のちに半導体の主役となる。","1886年 ヴィンクラー"],
  ["Ga","gallium",3,"予言されたエカアルミニウム。手の熱で融ける。","1875年 ボアボードラン"],
  ["In","indium",3,"藍色のスペクトル線で見つかった金属。","1863年 ライヒ/リヒター"],
  ["Tl","thallium",3,"緑のスペクトル線で見つかった、毒性の強い金属。","1861年 クルックス"],
  ["Rb","rubidium",3,"赤いスペクトル線で見つかった金属。","1861年 ブンゼン/キルヒホフ"],
  ["Cs","caesium",3,"青いスペクトル線で見つかった、反応性の高い金属。","1860年 ブンゼン/キルヒホフ"],
  ["Sc","scandium",3,"予言されたエカホウ素。","1879年 ニルソン"],
  ["Y","yttrium",3,"スウェーデンの村イッテルビーの鉱石から見つかった。","1794年 ガドリン/1843年 モサンダー"],
  ["La","lanthanum",3,"「隠れていたもの」。セリウム鉱石に潜んでいた。","1839年 モサンダー"],
  ["Ce","cerium",3,"小惑星セレスにちなむ希土類元素。","1803年 ベルセリウス/ヒージンガー"],
  ["Pr","praseodymium",3,"緑色の双子。ネオジムと分離された。","1885年 ヴェルスバッハ"],
  ["Nd","neodymium",3,"新しい双子。現代の強力磁石の材料。","1885年 ヴェルスバッハ"],
  ["Sm","samarium",3,"鉱物サマルスキー石から見つかった。","1879年 ボアボードラン"],
  ["Eu","europium",3,"ヨーロッパにちなむ蛍光体の元素。","1901年 ドマルセー"],
  ["Gd","gadolinium",3,"フィンランドの化学者ガドリンにちなむ。","1880年 マリニャック"],
  ["Tb","terbium",3,"イッテルビーの村にちなむ四兄弟のひとつ。","1843年 モサンダー"],
  ["Er","erbium",3,"イッテルビーの村にちなむ四兄弟のひとつ。","1843年 モサンダー"],
  ["Dy","dysprosium",3,"「得がたいもの」。分離が極めて難しかった。","1886年 ボアボードラン"],
  ["Ho","holmium",3,"ストックホルムにちなむ希土類。","1878年 ソレー/クレーベ"],
  ["Tm","thulium",3,"北の果てトゥーレにちなむ希土類。","1879年 クレーベ"],
  ["Yb","ytterbium",3,"イッテルビーの村にちなむ希土類。","1878年 マリニャック"],
  ["Lu","lutetium",4,"パリの古名にちなむ最後の天然希土類。","1907年 ユルバン"],
  ["Nb","niobium",3,"タンタルとよく似て、分離に半世紀かかった。","1801年 ハチェット/1866年 マリニャック"],
  ["Ta","tantalum",3,"酸にも溶けない、神話の罰にちなむ金属。","1802年 エーケベリ"],
  ["Hf","hafnium",4,"X線スペクトルで存在を確認した元素。","1923年 コスター/ヘヴェシー"],
  ["Re","rhenium",4,"最後に見つかった安定な天然元素。","1925年 ノダック夫妻"],
  ["Th","thorium",3,"北欧神話の雷神にちなむ放射性元素。","1828年 ベルセリウス"],
  ["He","helium",3,"太陽のスペクトルで先に見つかった、最も軽い貴ガス。","1868年 太陽/1895年 ラムゼー"],
  ["Ar","argon",3,"空気の約1%を占める『怠け者』の気体。","1894年 レイリー/ラムゼー"],
  ["Ne","neon",3,"液体空気から分離した、赤く光る貴ガス。","1898年 ラムゼー/トラバース"],
  ["Kr","krypton",3,"「隠されたもの」という名の貴ガス。","1898年 ラムゼー/トラバース"],
  ["Xe","xenon",3,"「見知らぬもの」という名の貴ガス。","1898年 ラムゼー/トラバース"],
  ["Po","polonium",4,"キュリー夫妻が祖国ポーランドにちなんで名づけた。","1898年 キュリー夫妻"],
  ["Ra","radium",4,"暗闇で青白く光る強い放射性元素。","1898年 キュリー夫妻"],
  ["Ac","actinium",4,"放射能を持つ「光線」の元素。","1899年 ドビエルヌ"],
  ["Rn","radon",4,"ラジウムから生じる放射性の貴ガス。","1900年 ドルン"],
  ["Fr","francium",4,"天然で最後に見つかった元素。極めて不安定。","1939年 ペレー"],
  ["Pa","protactinium",4,"アクチニウムの前の元素。","1917年 ハーン/マイトナー"],
  ["Tc","technetium",4,"人類が最初に人工的につくった元素。","1937年 ペリエ/セグレ"],
  ["Pm","promethium",4,"天然にはほぼ存在しない希土類。","1945年 マリンスキー他"],
  ["At","astatine",4,"最も希少な元素のひとつ。","1940年 コルソン他"],
  ["Np","neptunium",4,"ウランの先に初めて作られた超ウラン元素。","1940年 マクミラン/アベルソン"],
  ["Pu","plutonium",4,"核兵器と原子炉に使われる人工元素。","1940年 シーボーグ他"],
  ["Am","americium",4,"煙感知器に使われる人工元素。","1944年 シーボーグ他"],
  ["Cm","curium",4,"キュリー夫妻にちなむ人工元素。","1944年 シーボーグ他"],
  ["Bk","berkelium",4,"カリフォルニア大学バークレー校で作られた。","1949年 シーボーグ他"],
  ["Cf","californium",4,"カリフォルニアにちなむ人工元素。","1950年 シーボーグ他"],
  ["Es","einsteinium",4,"水爆実験の残骸から見つかった。","1952年 ギオルソ他"],
  ["Fm","fermium",4,"フェルミにちなむ人工元素。","1952年 ギオルソ他"],
  ["Md","mendelevium",4,"周期表の父メンデレーエフにちなむ。","1955年 ギオルソ他"],
  ["No","nobelium",4,"ノーベルにちなむ人工元素。","1958年 ギオルソ他"],
  ["Lr","lawrencium",4,"サイクロトロンの発明者ローレンスにちなむ。","1961年 ギオルソ他"],
  ["Rf","rutherfordium",4,"超重元素の最初の元素。","1964〜69年 ドゥブナ/バークレー"],
  ["Db","dubnium",4,"ロシアの研究都市ドゥブナにちなむ。","1967〜70年"],
  ["Sg","seaborgium",4,"存命中の人物にちなんで名づけられた元素。","1974年 ギオルソ他"],
  ["Bh","bohrium",4,"ボーアにちなむ人工元素。","1981年 ミュンツェンベルク他"],
  ["Hs","hassium",4,"ドイツ・ヘッセン州にちなむ。","1984年 ミュンツェンベルク他"],
  ["Mt","meitnerium",4,"核分裂を解き明かしたマイトナーにちなむ。","1982年 ミュンツェンベルク他"],
  ["Ds","darmstadtium",4,"ドイツの都市ダルムシュタットにちなむ。","1994年 ホフマン他"],
  ["Rg","roentgenium",4,"X線を発見したレントゲンにちなむ。","1994年 ホフマン他"],
  ["Cn","copernicium",4,"地動説のコペルニクスにちなむ。","1996年 ホフマン他"],
  ["Nh","nihonium",4,"日本の理化学研究所が発見した、アジア初の新元素。","2004年 森田浩介ら(理研)"],
  ["Fl","flerovium",4,"ロシアのフレロフ核反応研究所にちなむ。","1998年 ドゥブナ"],
  ["Mc","moscovium",4,"モスクワ州にちなむ人工元素。","2003年 ドゥブナ/リバモア"],
  ["Lv","livermorium",4,"ローレンス・リバモア国立研究所にちなむ。","2000年 ドゥブナ/リバモア"],
  ["Ts","tennessine",4,"テネシー州にちなむ、ハロゲン族の人工元素。","2010年 ドゥブナ/オークリッジ他"],
  ["Og","oganesson",4,"周期表の最後(118番)の元素。","2002年 オガネシアン他"],
];

// [id, 名前, 絵文字, 種類, 時代, 説明, 由来メモ]
const EXTRA_ITEM_ROWS = [
  ["galena","方鉛鉱","🩶","material",2,"銀灰色に輝く重い鉱石。",""],
  ["stibnite","輝安鉱","🗡️","material",2,"針状の結晶が光る鉱石。古代の化粧品にも。",""],
  ["orpiment","雄黄","🟨","material",2,"鮮やかな黄色の鉱物。有毒。",""],
  ["bismuth_ore","蒼鉛鉱","🪻","material",2,"銀白色にピンクがかった鉱石。",""],
  ["cobalt_ore","コバルト鉱","🔵","material",3,"青いガラスの原料になる鉱石。",""],
  ["nickel_ore","ニッケル鉱","🟫","material",3,"銅に似て見えるが銅が取れない「悪魔の銅」。",""],
  ["pyrolusite","軟マンガン鉱","⬛","material",3,"黒くて柔らかい鉱石。",""],
  ["chromite","クロム鉱","🟧","material",3,"赤橙色の鉱石。",""],
  ["platinum_ore","白金鉱","⚪","material",3,"銀に似た重い粒。銀ではなさそうだ。",""],
  ["molybdenite","輝水鉛鉱","🔘","material",3,"黒鉛に似た柔らかい鉱石。",""],
  ["wolframite","鉄マンガン重石","⚫","material",3,"黒褐色の非常に重い鉱石。",""],
  ["tellurium_ore","テルル鉱","🟤","material",3,"金を含む奇妙な鉱石。",""],
  ["vanadinite","褐鉛鉱","🔴","material",3,"鮮やかな赤い結晶。",""],
  ["magnesia","苦土","⬜","material",3,"白い粉。(酸化マグネシウム)",""],
  ["strontianite","ストロンチアン石","🟩","material",3,"スコットランドの村で見つかった鉱石。",""],
  ["baryte","重晶石","🏔️","material",3,"やけに重い白い石。",""],
  ["lithium_ore","ペタル石","🪨","material",3,"白い石。炎に赤い色を与える。",""],
  ["borax","ホウ砂","🫙","material",3,"湖畔で採れる白い結晶。",""],
  ["beryl","緑柱石","💚","material",3,"エメラルドやアクアマリンの原石。",""],
  ["alumina","礬土","🤍","material",3,"明礬から得た白い土。",""],
  ["rutile","金紅石","🟥","material",3,"赤褐色の針状結晶。",""],
  ["zircon","ジルコン","🔶","material",3,"硬くて屈折率の高い宝石質の鉱物。",""],
  ["fluorite","蛍石","🟣","material",3,"熱すると光る、紫色の鉱物。",""],
  ["kelp","海藻","🌿","material",3,"浜辺に打ち上げられた海藻。",""],
  ["cerite","セリウム石","🟠","material",3,"スウェーデンの鉱山から出る赤褐色の石。",""],
  ["gadolinite","ガドリン石","⚫","material",3,"イッテルビーの村で見つかった黒い石。",""],
  ["lepidolite","リチア雲母","🌸","material",3,"薄紅色の雲母。",""],
  ["sphalerite","閃亜鉛鉱","🟡","material",3,"蜂蜜色にも見える亜鉛の鉱石。",""],
  ["argyrodite","硫銀ゲルマニウム鉱","🩵","material",3,"銀鉱山から出た、正体不明の成分を含む鉱石。",""],
  ["columbite","コルンブ石","🟤","material",3,"北米で見つかった黒い鉱石。",""],
  ["thorite","トール石","🟠","material",3,"重くて黒いスカンジナビアの鉱石。",""],
  ["spectroscope","分光器","🌈","tool",3,"炎の光をプリズムで分け、元素ごとの『光の指紋』を見る装置。","1859年 ブンゼン/キルヒホフ"],
  ["refrigerator","冷却器","🧊","tool",4,"気体を圧縮・膨張させて極低温をつくる装置。","1895年 リンデ"],
  ["liquid_air","液体空気","💧","material",4,"空気を冷やして液体にしたもの。成分ごとに沸点が違う。","1895年"],
  ["cyclotron","サイクロトロン","🌀","tool",4,"粒子を加速して原子核にぶつけ、新しい元素をつくる装置。","1932年 ローレンス"],
];

// [入力, 出力, 文章, 条件?]
const EXTRA_RECIPE_ROWS = [
  [["lens","glass","fire"],["spectroscope"],"炎の光をプリズムに通すと、元素ごとに決まった色の線に分かれた。",_T(2,3)],
  [["galena","charcoal","fire"],["lead"],"銀灰色の石を炭と焼くと、柔らかく重い金属が得られた。",_T(3,5)],
  [["lead","ash","fire"],["silver"],"鉱石から得た鉛には、ごく少量の銀が混ざっている。灰の皿で熱すると、鉛は灰に染み込み、白く輝く銀だけが残った。",_T(3,5)],
  [["stibnite","iron","fire"],["antimony"],"鉄を加えて熱すると、輝く脆い金属が分離した。",_T(3,5)],
  [["orpiment","charcoal","fire"],["arsenic"],"空気を断って熱すると、黒い光沢のある物質が昇華した。毒に注意。",_T(2,4,true)],
  [["bismuth_ore","charcoal","fire"],["bismuth"],"低めの火で、鉛とは違う赤みがかった金属が得られた。",_T(2,3)],
  [["cobalt_ore","charcoal","fire"],["cobalt"],"鉱石から、鉄に似て磁石に引かれる新しい金属が得られた。",_T(4,5)],
  [["nickel_ore","charcoal","fire"],["nickel"],"銅が取れるはずの鉱石から、白っぽい別の金属が得られた。",_T(4,5)],
  [["pyrolusite","charcoal","fire"],["manganese"],"黒い鉱石から、硬くて脆い金属が得られた。",_T(4,5)],
  [["chromite","charcoal","fire"],["chromium"],"赤い鉱石から、光沢のある硬い金属が得られた。",_T(4,5)],
  [["molybdenite","charcoal","fire"],["molybdenum"],"鉛ではなかった。新しい金属が得られた。",_T(4,5)],
  [["wolframite","charcoal","fire"],["tungsten"],"最高の火力でしか融けない、非常に重い金属が得られた。",_T(5,5)],
  [["vanadinite","hydrogen","fire"],["vanadium"],"水素で還元すると、銀白色の金属が得られた。",_T(4,5)],
  [["tellurium_ore","charcoal","fire"],["tellurium"],"金鉱石に潜んでいた、銀白色の脆い物質が得られた。",_T(3,4)],
  [["platinum_ore","aqua_regia"],["platinum"],"王水に溶かして精製すると、展性のある白い貴金属が得られた。"],
  [["platinum_ore","aqua_regia","ammonia"],["palladium","rhodium"],"溶液を処理すると、二つの新しい金属が分かれた。薔薇色の塩が美しい。"],
  [["platinum_ore","aqua_regia","fire"],["osmium","iridium"],"王水に溶けずに残った黒い粉から、二つの金属が見つかった。"],
  [["platinum_ore","aqua_regia","potassium"],["ruthenium"],"残渣をさらに処理すると、もう一つの白金族金属が現れた。"],
  [["magnesia","battery","fire"],["magnesium"],"苦土に電気を通すと、白い軽い金属が現れた。",_T(3,5)],
  [["strontianite","battery","fire"],["strontium"],"電気で分解すると、炎を赤く染める金属が得られた。",_T(3,5)],
  [["baryte","battery","fire"],["barium"],"重い石が電気で分解され、金属が現れた。",_T(3,5)],
  [["lithium_ore","battery","fire"],["lithium"],"電気分解で、水に浮くほど軽い金属が得られた。",_T(3,5)],
  [["borax","potassium"],["boron"],"カリウムでホウ砂を還元すると、黒褐色の粉が残った。"],
  [["beryl","potassium"],["beryllium"],"カリウムで還元して、軽くて硬い金属を得た。"],
  [["alumina","potassium"],["aluminium"],"カリウムで還元すると、銀色の軽い金属の粒ができた。金より貴重だった。"],
  [["zircon","potassium"],["zirconium"],"宝石の石から、新しい金属が取り出された。"],
  [["zircon","xray"],["hafnium"],"X線スペクトルに、まだ見ぬ元素の線が現れた。"],
  [["rutile","sodium"],["titanium"],"ナトリウムで強く還元し、軽くて強い金属を得た。",_T(4,5,true)],
  [["fluorite","sulfuric","battery"],["fluorine"],"強烈な酸を電気分解して、危険な黄緑色の気体を得た。",_T(5,5)],
  [["kelp","sulfuric"],["iodine"],"海藻の灰に酸を加えたら、紫色の蒸気が立ち上った。"],
  [["seawater","chlorine"],["bromine"],"塩素を海水に通すと、赤褐色の液体が分離した。"],
  [["sulfuric","sulfur","fire"],["selenium"],"酸の製造所の沈殿物から、赤い物質が見つかった。",_T(3,4)],
  [["zinc_ore","sulfur","hcl"],["cadmium"],"亜鉛鉱の溶液に硫黄を作用させると、黄色い沈殿ができた。"],
  [["air","magnesium","fire"],["argon"],"空気から酸素や窒素を除いても、わずかに残る気体があった。",_T(3,5,true)],
  [["uranium_ore","sulfuric"],["helium"],"鉱石を酸で処理すると、太陽の光にしか見えなかった元素が地上で見つかった。"],
  [["air","refrigerator"],["liquid_air"],"空気を冷やし続けると、淡青色の液体になった。"],
  [["liquid_air","alembic","fire"],["neon","krypton","xenon"],"液体空気をゆっくり蒸発させると、沸点の違いで三つの新しい気体に分かれた。",_T(1,1)],
  [["cerite","sulfuric"],["cerium","lanthanum"],"赤褐色の石を酸で処理すると、二つの元素が分かれた。"],
  [["cerite","spectroscope"],["praseodymium","neodymium","samarium","europium","gadolinium"],"光の指紋を頼りに分離を繰り返すと、希土類が次々と現れた。"],
  [["gadolinite","sulfuric"],["yttrium","erbium","terbium"],"黒い石を酸で処理すると、三つの『土』に分かれた。"],
  [["gadolinite","spectroscope"],["holmium","thulium","dysprosium","ytterbium","lutetium","scandium"],"分光器で調べると、まだ知られていないスペクトル線が何本も現れた。"],
  [["lepidolite","spectroscope"],["rubidium","caesium"],"炎に赤い線と青い線が現れた。新しい金属の光だ。"],
  [["sphalerite","spectroscope"],["gallium","indium"],"亜鉛鉱の炎に、藍色と紫の未知の線が現れた。"],
  [["argyrodite","hydrogen","fire"],["germanium"],"予言されていた元素が、現実の鉱石から現れた。",_T(3,5)],
  [["columbite","hcl"],["niobium","tantalum"],"よく似た二つの金属が、長い分離の末に分かれた。"],
  [["columbite","xray"],["rhenium"],"X線スペクトルに、空いたままだった周期表の席の線が現れた。"],
  [["galena","sulfuric","spectroscope"],["thallium"],"酸の沈殿物のスペクトルに、鮮やかな緑の線が現れた。"],
  [["thorite","potassium"],["thorium"],"黒い石から、重い灰色の金属が得られた。"],
  [["uranium_ore","radioactivity","hcl"],["polonium","radium"],"ウラン鉱の残渣のほうが、ウランよりはるかに強く放射していた。二つの新元素が潜んでいた。"],
  [["uranium_ore","radioactivity","sulfuric"],["actinium"],"残渣から、さらに別の放射性の元素が見つかった。"],
  [["radium","air"],["radon"],"ラジウムから、重い放射性の気体が生じていた。"],
  [["actinium","radioactivity"],["francium"],"アクチニウムが崩壊する際、ごくわずかな新元素が生じた。"],
  [["thorium","radioactivity"],["protactinium"],"放射性崩壊系列の失われた環が見つかった。"],
  [["molybdenum","cyclotron"],["technetium"],"モリブデンに粒子を当てると、自然界にない元素ができた。"],
  [["neodymium","cyclotron"],["promethium"],"天然に存在しなかった希土類が、人の手で作られた。"],
  [["bismuth","cyclotron"],["astatine"],"ビスマスにヘリウム原子核を当てて、極めて希少な元素をつくった。"],
  [["uranium","cyclotron"],["neptunium","plutonium"],"ウランに粒子を当てると、ウランより重い元素が現れた。"],
  [["plutonium","cyclotron"],["americium","curium"],"さらに重い人工元素が二つ生まれた。"],
  [["curium","cyclotron"],["berkelium","californium"],"重い元素の合成は、新たな研究都市の名を刻んだ。"],
  [["californium","cyclotron"],["einsteinium","fermium"],"極限の核反応が、さらに重い二つの元素を生んだ。"],
  [["einsteinium","cyclotron"],["mendelevium","nobelium","lawrencium"],"わずか数個の原子を検出するのが精一杯の、重い元素たち。"],
  [["lawrencium","cyclotron"],["rutherfordium","dubnium","seaborgium","bohrium"],"重イオンの衝突が、超重元素の領域を切り拓いた。"],
  [["bohrium","cyclotron"],["hassium","meitnerium","darmstadtium","roentgenium","copernicium"],"数原子の寿命は1秒にも満たないが、確かにそこに存在した。"],
  [["copernicium","cyclotron"],["nihonium","flerovium","moscovium","livermorium","tennessine","oganesson"],"周期表の最後の空欄が埋まった。人類は118元素すべてに到達した。"],
];

const EXTRA_TECHS = [
  { id: "t_deepmine", name: "深い鉱脈の開発", era: 2, cost: 14, req: ["alembic", "iron"], grants: ["galena", "stibnite", "orpiment", "bismuth_ore"], desc: "より深い坑道から、重く光る鉱石や有毒な鉱物を掘り出す。" },
  { id: "t_newmetal", name: "新金属の探索", era: 3, cost: 20, req: ["sulfuric", "iron"], grants: ["cobalt_ore", "nickel_ore", "pyrolusite", "chromite", "platinum_ore", "molybdenite", "wolframite", "tellurium_ore", "vanadinite"], desc: "正体不明の鉱石を各地から集めて分析する。" },
  { id: "t_earths", name: "「土」の探索", era: 3, cost: 22, req: ["electrolysis"], grants: ["magnesia", "strontianite", "baryte", "lithium_ore", "borax", "beryl", "alumina", "rutile", "zircon", "fluorite"], desc: "酸にも火にも強い『土』の正体を、電気で暴く。" },
  { id: "t_kelp", name: "海藻の採集", era: 3, cost: 10, req: ["sulfuric"], grants: ["kelp"], desc: "浜辺の海藻を集め、灰にして研究する。" },
  { id: "t_rare", name: "希少鉱物の収集", era: 3, cost: 30, req: ["spectroscope"], grants: ["cerite", "gadolinite", "lepidolite", "sphalerite", "argyrodite", "columbite", "thorite"], desc: "光の指紋(スペクトル)で調べる価値のある鉱物を集める。" },
  { id: "t_cryo", name: "極低温技術", era: 4, cost: 25, req: ["argon"], grants: ["refrigerator"], desc: "気体を液化する冷却装置を開発する。" },
  { id: "t_accel", name: "粒子加速器の建設", era: 4, cost: 35, req: ["electron", "radioactivity"], grants: ["cyclotron"], desc: "粒子を加速し、原子核を人工的に変換する。" },
];

// ---- 合流 ----
for (const [sym, id, era, desc, note, emoji] of ELEMENT_DEFS) {
  const e = _P.PERIODIC.find((x) => x[1] === sym);
  if (!e) throw new Error("PERIODIC に無い記号 " + sym);
  _D.ITEM_ROWS.push([id, e[2], emoji || _EMOJI[_P.periodicCat(e[0])], "element", era, desc, note, sym]);
}
_D.ITEM_ROWS.push(...EXTRA_ITEM_ROWS);
_D.RECIPE_ROWS.push(...EXTRA_RECIPE_ROWS);
_D.TECHS.push(...EXTRA_TECHS);

// =====================================================================
// 鉱石の前処理: 粉砕(条件 fine)・焙焼・洗鉱
// =====================================================================
_D.ITEM_ROWS.push(
  ["mortar", "乳鉢", "🥣", "tool", 1, "石と器で作る、すり潰すための道具。鉱石を粉末にできる。", "先史時代"],
  ["washing", "洗鉱", "🪣", "concept", 1, "重い鉱物は水の流れの中で沈む。比重の差で目的の鉱物を選り分けられる。", "比重選鉱の原理"],
  ["tin_concentrate", "錫精鉱", "⚪", "material", 1, "水で洗って不要な砂を流した、錫分の濃い黒い砂。", ""],
  ["roasting", "焙焼", "🔥", "concept", 2, "硫化物の鉱石は、空気中で焼くと酸化物に変わる。製錬の前段階として欠かせない。", "古代〜"],
  ["lead_oxide", "酸化鉛", "🟨", "material", 2, "方鉛鉱を空気中で焼くと得られる黄色い粉(密陀僧)。", ""],
  ["bismuth_oxide", "酸化ビスマス", "🟡", "material", 2, "蒼鉛鉱を焼いて得た黄色い粉。", ""],
  ["zinc_oxide", "酸化亜鉛", "⬜", "material", 3, "亜鉛鉱を焼いて得た白い粉(亜鉛華)。", ""],
  ["molybdenum_oxide", "酸化モリブデン", "🟦", "material", 3, "輝水鉛鉱を焼いて得た白〜青みの粉。", ""],
  ["cobalt_oxide", "酸化コバルト", "🔵", "material", 3, "コバルト鉱を焼いて得た黒青色の粉。", ""],
  ["nickel_oxide", "酸化ニッケル", "🟢", "material", 3, "ニッケル鉱を焼いて得た緑色の粉。", ""]
);
const _ROAST = { fine: true, sealed: false, t: [2, 3] };
_D.RECIPE_ROWS.push(
  [["stone", "pottery"], ["mortar"], "器の中で石を使えば、物を細かくすり潰せる。"],
  [["tin_ore", "water"], ["tin_concentrate", "washing"], "砕いた石を水で洗うと、軽い砂は流れ、重い黒い粒だけが底に残った。", undefined],
  [["galena", "air", "fire"], ["lead_oxide", "roasting"], "粉にした鉱石を空気に触れさせながら焼くと、刺激臭のある煙とともに黄色い粉に変わった。", _ROAST],
  [["bismuth_ore", "air", "fire"], ["bismuth_oxide", "roasting"], "粉にして空気中で焼くと、黄色い粉になった。", _ROAST],
  [["zinc_ore", "air", "fire"], ["zinc_oxide", "roasting"], "粉の鉱石を焼くと、白い軽い粉(亜鉛華)になった。", _ROAST],
  [["molybdenite", "air", "fire"], ["molybdenum_oxide", "roasting"], "柔らかい黒い鉱石を粉にして焼くと、白い粉に変わった。", _ROAST],
  [["cobalt_ore", "air", "fire"], ["cobalt_oxide", "roasting"], "粉にして空気中で焼くと、毒の煙とともに黒青色の粉が残った。", _ROAST],
  [["nickel_ore", "air", "fire"], ["nickel_oxide", "roasting"], "粉にして空気中で焼くと、緑色の粉が残った。", _ROAST]
);
const _rowOf = (inp) => { const k = [...inp].sort().join("+"); const r = _D.RECIPE_ROWS.find((x) => [...x[0]].sort().join("+") === k); if (!r) throw new Error("レシピなし " + k); return r; };
const _swap = (oldInp, newInp, text) => { const r = _rowOf(oldInp); r[0] = newInp; if (text) r[2] = text; };
const _fine = (inp) => { const r = _rowOf(inp); r[3] = { t: [1, 5], ...(r[3] || {}), fine: true }; };
// 焼いて酸化物にしてから炭で還元する、本来の手順に変更
_swap(["tin_ore", "charcoal", "fire"], ["tin_concentrate", "charcoal", "fire"], "洗って選り分けた黒い砂を炭と焼くと、柔らかな銀色の金属が得られた。");
_swap(["galena", "charcoal", "fire"], ["lead_oxide", "charcoal", "fire"], "黄色い粉を炭で還元すると、柔らかく重い金属が得られた。");
_swap(["bismuth_ore", "charcoal", "fire"], ["bismuth_oxide", "charcoal", "fire"], "黄色い粉を低めの火で還元すると、赤みがかった金属が得られた。");
_swap(["zinc_ore", "charcoal", "fire"], ["zinc_oxide", "charcoal", "fire"], "白い粉を炭と強熱すると、青白い金属の蒸気が出て、冷えると固まった。");
_swap(["molybdenite", "charcoal", "fire"], ["molybdenum_oxide", "charcoal", "fire"], "白い粉を還元すると、鉛とは違う金属が得られた。");
_swap(["cobalt_ore", "charcoal", "fire"], ["cobalt_oxide", "charcoal", "fire"], "黒青色の粉を還元すると、磁石に引かれる新しい金属が得られた。");
_swap(["nickel_ore", "charcoal", "fire"], ["nickel_oxide", "charcoal", "fire"], "緑色の粉を還元すると、白っぽい別の金属が得られた。");
// 硬い鉱石は粉にしないと反応しない
[["wolframite", "charcoal", "fire"], ["chromite", "charcoal", "fire"], ["pyrolusite", "charcoal", "fire"], ["vanadinite", "hydrogen", "fire"], ["tellurium_ore", "charcoal", "fire"]].forEach(_fine);

// =====================================================================
// 試薬による分離(沈殿・ろ過): ウォラストン/テナントの白金族分離
// =====================================================================
_D.ITEM_ROWS.push(
  ["filter", "ろ過器", "🫗", "tool", 2, "砂の層に液体を通し、固体の粒だけを濾し取る道具。", "古代〜"],
  ["precipitation", "沈殿", "🌫️", "concept", 2, "溶けている物質に試薬を加えると、別の物質が固体として析出する。分離の基本技術。", "化学分析の基礎"],
  ["filtration", "ろ過", "🧪", "concept", 2, "沈殿は濁った液から、ろ過で分け取れる。固体(残渣)と液体(ろ液)に分離できる。", "化学分析の基礎"],
  ["pgm_solution", "白金鉱の王水溶液", "🟠", "material", 3, "白金鉱を王水に溶かした橙赤色の液。何が溶けているのだろう。", "1803年 ウォラストン"],
  ["pgm_residue", "不溶残渣", "⬛", "material", 3, "王水に溶けずに残った黒い粉。ただの黒鉛ではないらしい。", "1803年 テナント"],
  ["pt_salt", "白金の黄色沈殿", "🟡", "material", 3, "アンモニアを加えると生じる黄色い沈殿(塩化白金酸アンモニウム)。", "1800年代"],
  ["pgm_filtrate", "ろ液", "🟤", "material", 3, "白金を沈殿させたあとの、まだ色のついた液。別の金属が残っている。", ""],
  ["pd_precipitate", "パラジウムの沈殿", "⚪", "material", 3, "水銀の試薬を加えて生じた淡黄色の沈殿。", "1803年 ウォラストン"],
  ["rh_solution", "薔薇色の液", "🌸", "material", 3, "パラジウムを取り除いたあとに残る、赤みを帯びた液。", ""],
  ["rh_salt", "薔薇色の塩", "🌹", "material", 3, "液を蒸発させると現れる薔薇色の結晶。ロドン(薔薇)の名の由来。", "1803年 ウォラストン"]
);
_D.RECIPE_ROWS.push(
  [["sand", "pottery"], ["filter"], "壺の底に砂を敷き詰めると、液体だけを通す仕掛けができた。"],
  [["pd_precipitate", "fire"], ["palladium"], "沈殿を強く熱すると、銀白色の金属が残った。", { t: [3, 5] }],
  [["rh_solution", "salt", "fire"], ["rh_salt"], "塩を加えてゆるやかに蒸発させると、薔薇色の結晶が現れた。", { t: [1, 2] }],
  [["rh_salt", "hydrogen", "fire"], ["rhodium"], "薔薇色の塩を水素で還元すると、硬い白い金属が得られた。", { t: [3, 5] }],
  [["pt_salt", "fire"], ["platinum"], "黄色い沈殿を強熱すると、灰色のスポンジ状の金属が残った。叩いて固めると白い貴金属になる。", { t: [3, 5] }]
);
// 白金族の分離手順に再編 (以前の「白金鉱＋王水＋〇〇」から変更)
{
  const dissolve = _rowOf(["platinum_ore", "aqua_regia"]);
  dissolve[1] = ["pgm_solution", "pgm_residue"];
  dissolve[2] = "白金鉱は王水にほとんど溶けた。だが黒い粉が溶け残った。溶液と残渣、二つに分けて調べよう。";
  const ppt = _rowOf(["platinum_ore", "aqua_regia", "ammonia"]);
  ppt[0] = ["pgm_solution", "ammonia", "filter"];
  ppt[1] = ["pt_salt", "pgm_filtrate", "precipitation", "filtration"];
  ppt[2] = "アンモニアを加えると黄色い沈殿が生じた。ろ過すると、沈殿とまだ色のついたろ液に分かれた。";
  ppt[5] = "溶液に試薬を加えると、黄色い沈殿が生じて濁った。だが濁ったままでは、沈殿と液は分けられない。";
  const os = _rowOf(["platinum_ore", "aqua_regia", "fire"]);
  os[0] = ["pgm_residue", "lye", "fire"];
  os[2] = "黒い残渣をアルカリと共に熱して酸で処理すると、鼻をつく臭いの揮発物(オスミウム)と、色とりどりの塩(イリジウム)が得られた。";
  os[3] = { t: [3, 5] };
  const ru = _rowOf(["platinum_ore", "aqua_regia", "potassium"]);
  ru[0] = ["pgm_residue", "saltpeter", "fire"];
  ru[2] = "残渣を硝石と共に融かして処理すると、さらに別の金属が現れた。";
  ru[3] = { t: [3, 5] };
  // ろ液からパラジウムとロジウムを分ける
  _D.RECIPE_ROWS.push([["pgm_filtrate", "mercury", "filter"], ["pd_precipitate", "rh_solution"], "水銀の試薬を加えると淡黄色の沈殿が生じた。ろ過すると、沈殿と薔薇色を帯びた液に分かれた。", undefined, undefined,
    "試薬を加えると沈殿が生じて濁った。やはり、分け取る道具がないと先へ進めない。"]);
}

// =====================================================================
// 分別結晶(繰り返し分離): キュリー夫妻のラジウム・ポロニウム / 希土類 / ニオブ・タンタル
//   repeat=N のレシピは、同じ条件で N 回繰り返して初めて成功する。
// =====================================================================
_D.ITEM_ROWS.push(
  ["fractional", "分別結晶", "💠", "concept", 3, "性質のよく似た物質は、溶解度のわずかな差を利用して、結晶化を何度も繰り返して少しずつ分ける。", "希土類・ラジウム分離の基本技術"],
  ["pitch_solution", "ウラン鉱の酸溶液", "🟫", "material", 4, "ウラン鉱を酸に溶かした液。放射能は残渣のほうに強く残っている。", "1898年 キュリー夫妻"],
  ["pitch_residue", "ウラン鉱の残渣", "⬛", "material", 4, "ウランを取り除いた後の残りかす。なぜかウランより強く放射している。", "1898年 キュリー夫妻"],
  ["bi_fraction", "ビスマス分画", "🟤", "material", 4, "硫黄試薬で沈殿させた、ビスマスに似た成分の強い放射性沈殿。", "1898年 キュリー夫妻"],
  ["ba_ra_sulfate", "バリウム分画", "⚪", "material", 4, "残渣から硫酸で沈殿させた白い塩。バリウムに混じって、別の放射性元素が潜んでいる。", "1898年 キュリー夫妻"],
  ["ce_mix", "セリウム族の混合塩", "🟠", "material", 3, "セリウム石を酸で処理して得た、複数の希土類が混ざった塩。", "1803年 ベルセリウス"],
  ["didymium", "ジジム", "🟣", "material", 3, "「双子」と名づけられた紫がかった混合物。実は二つの元素の混合物らしい。", "1841年 モサンダー"],
  ["y_mix", "イットリウム族の混合塩", "⚫", "material", 3, "ガドリン石を酸で処理して得た、複数の希土類が混ざった塩。", "1794年 ガドリン"],
  ["nb_ta_mix", "ニオブ・タンタル混合物", "🟤", "material", 3, "コルンブ石から得た、性質がそっくりな二種の酸化物の混合物。", "1801〜1866年"]
);
const _drop = (inp) => { const r = _rowOf(inp); _D.RECIPE_ROWS.splice(_D.RECIPE_ROWS.indexOf(r), 1); };
const _CR = { t: [1, 2] }; // 結晶化は穏やかな加熱で
{
  // --- キュリー夫妻 ---
  const a = _rowOf(["uranium_ore", "radioactivity", "hcl"]);
  a[1] = ["pitch_solution", "pitch_residue"];
  a[2] = "ウラン鉱を酸に溶かすと、溶液と残渣に分かれた。測ると、ウラン含有量から予想されるより残渣のほうが遥かに強く放射していた。";
  const act = _rowOf(["uranium_ore", "radioactivity", "sulfuric"]);
  act[0] = ["pitch_residue", "radioactivity", "sulfuric"];
  act[2] = "残渣を酸で処理した部分から、さらに別の放射性の元素が現れた。";
  _D.RECIPE_ROWS.push(
    [["pitch_solution", "sulfur", "filter"], ["bi_fraction", "precipitation", "filtration"], "硫黄の試薬を加えると黒い沈殿が生じた。ろ過すると、強く放射する沈殿だけが分け取れた。", undefined, undefined,
      "試薬を加えると黒い沈殿が生じて濁った。分け取る道具が必要だ。"],
    [["bi_fraction", "vacuum_tube", "fire"], ["polonium"], "沈殿を真空管の中で熱すると、真っ先に昇華する成分が管の冷たい部分に付着した。祖国ポーランドにちなんで名づけよう。", { t: [3, 4] }],
    [["pitch_residue", "sulfuric", "filter"], ["ba_ra_sulfate"], "残渣を処理して硫酸で沈殿させると、白い塩が得られた。放射能はこの白い塩に濃縮された。", undefined, undefined,
      "硫酸を加えると白い沈殿が生じて濁った。分け取る道具が必要だ。"],
    [["ba_ra_sulfate", "hcl", "fire"], ["radium", "fractional"], "塩化物にして結晶化させ、結晶と母液を分けては再び結晶化させる…。何千回もの作業の末、暗闇で青白く光る新元素が現れた。", _CR, undefined, undefined, 6]
  );
  // --- 希土類 ---
  const ce = _rowOf(["cerite", "sulfuric"]);
  ce[1] = ["ce_mix"];
  ce[2] = "セリウム石を酸で処理すると、複数の『土』が混ざった塩が得られた。まだ混合物のようだ。";
  _drop(["cerite", "spectroscope"]);
  const gd = _rowOf(["gadolinite", "sulfuric"]);
  gd[1] = ["y_mix"];
  gd[2] = "ガドリン石を酸で処理すると、複数の『土』が混ざった塩が得られた。";
  _drop(["gadolinite", "spectroscope"]);
  _D.RECIPE_ROWS.push(
    [["ce_mix", "nitric", "fire"], ["cerium", "lanthanum", "didymium"], "硝酸塩を部分的に分解すると、分解しやすい成分と、残る成分に分かれた。三つ目の成分は紫がかっている。", { t: [2, 3] }],
    [["didymium", "nitric", "ammonia"], ["praseodymium", "neodymium", "fractional"], "複塩の結晶化を何十回も繰り返すと、緑の塩と紫の塩、二つの『双子』に分かれた。", _CR, undefined, undefined, 5],
    [["didymium", "spectroscope"], ["samarium"], "分光器で見ると、ジジムのスペクトルには未知の吸収線が混じっていた。", undefined],
    [["samarium", "spectroscope", "nitric"], ["europium", "gadolinium"], "結晶化と分光を繰り返すと、サマリウムからさらに二つの元素が分かれた。", _CR, undefined, undefined, 5],
    [["y_mix", "ammonia", "filter"], ["yttrium", "erbium", "terbium"], "アンモニアで少しずつ沈殿させ、ろ過で段階的に分けると、三つの『土』に分かれた。", undefined, undefined, "アンモニアで沈殿が生じて濁った。分け取る道具が必要だ。", 3],
    [["erbium", "nitric", "fire"], ["ytterbium", "scandium"], "エルビウムの硝酸塩を分解を繰り返すと、さらに二つの新しい元素が分かれた。", _CR, undefined, undefined, 5],
    [["erbium", "spectroscope", "ammonia"], ["holmium", "thulium"], "エルビウム土のスペクトルに未知の線が現れ、分別沈殿で二つの元素が分かれた。", undefined, undefined, undefined, 5],
    [["holmium", "ammonia", "filter"], ["dysprosium"], "三十回以上の沈殿とろ過の末に、ようやく得がたい元素が現れた。", undefined, undefined, "アンモニアで沈殿が生じて濁った。分け取る道具が必要だ。", 8],
    [["ytterbium", "nitric", "fire"], ["lutetium"], "八百回もの結晶化の果てに、イッテルビウムから最後の天然希土類が分かれた。", _CR, undefined, undefined, 8]
  );
  // --- ニオブとタンタル ---
  const nb = _rowOf(["columbite", "hcl"]);
  nb[1] = ["nb_ta_mix"];
  nb[2] = "鉱石を酸で処理すると、性質のそっくりな二つの酸化物の混合物が得られた。";
  _D.RECIPE_ROWS.push([["nb_ta_mix", "fluorite", "fire"], ["niobium", "tantalum"], "フッ化物の溶解度の違いを利用して結晶化を繰り返すと、ようやく二つの金属に分かれた。", _CR, undefined, undefined, 5]);
}

// =====================================================================
// 機材の発展史: 加熱設備・容器・気体の取り扱い・圧力/真空
//   レシピの equip(必要設備)を満たさないと、反応は進まない。
// =====================================================================
_D.ITEM_ROWS.push(
  ["kiln", "窯", "🏭", "tool", 1, "土器を積んで囲い、木炭を焚く。焚き火より高温(約800℃)を保てる。", "約6000年前 陶器・銅の製錬"],
  ["bellows", "ふいご", "🌬️", "tool", 1, "革袋で空気を送り込み、炭火を勢いよく燃やす。", "約5000年前"],
  ["furnace", "溶鉱炉", "🔥", "tool", 1, "窯にふいごを組み合わせた高炉。約1500℃に達し、鉄を扱えるようになる。", "約3500年前 鉄器時代"],
  ["glass_flask", "ガラス器具", "🧪", "tool", 2, "透明で、強い酸にも侵されにくい容器。中の反応が目で見える。", "ローマ時代〜中世"],
  ["pneumatic_trough", "水槽(気体捕集)", "🛁", "tool", 3, "水を満たした容器で気体を泡として捕まえる。気体が『別の物質』として扱えるようになった。", "1727年 ヘイルズ/1770年代 プリーストリー"],
  ["eudiometer", "ユーディオメーター", "📏", "tool", 3, "気体の体積を測りながら、中で電気火花を飛ばせる装置。気体どうしの化合を定量できる。", "1777年 ボルタ"],
  ["pressure_vessel", "高圧容器", "🛢️", "tool", 3, "蒸気や気体の圧力に耐える頑丈な密閉容器。", "1679年 パパン/1909年 ハーバー"],
  ["vacuum_pump", "真空ポンプ", "🪈", "tool", 3, "水銀を使って容器内の空気を抜く装置。", "1650年 ゲーリケ/1855年 ガイスラー"],
  ["arc_furnace", "電気アーク炉", "⚡", "tool", 3, "電気の火花で3000℃以上に達する炉。燃焼では届かない温度が使える。", "1800年 デービー/1892年 モアッサン"]
);
_D.RECIPE_ROWS.push(
  [["pottery", "stone", "charcoal"], ["kiln"], "土器と石で囲いを作り、炭を焚くと、焚き火とは比べものにならない高温が保てた。"],
  [["wood", "fat"], ["bellows"], "革袋を木で挟み、押し引きして炭火に風を送ると、炎が激しく燃え上がった。"],
  [["kiln", "bellows", "bronze"], ["furnace"], "窯にふいごを青銅の管でつなぐと、鉄すら融かす高温が得られた。"],
  [["glass", "fire"], ["glass_flask"], "ガラスを再び熱して吹くと、透明な容器になった。", { t: [3, 5] }],
  [["pottery", "water", "glass_flask"], ["pneumatic_trough"], "水槽に逆さのガラス瓶を沈め、気体を泡で送り込むと、気体を瓶に溜められた。"],
  [["glass_flask", "battery", "copper"], ["eudiometer"], "ガラス管に電極を封じると、気体の量を測りながら火花を飛ばせた。"],
  [["iron", "steam", "bronze"], ["pressure_vessel"], "鉄の密閉容器に蒸気を閉じ込めると、中の圧力は驚くほど高まった。"],
  [["glass_flask", "mercury", "iron"], ["vacuum_pump"], "水銀を落として管内の空気を追い出すと、中が空っぽになった。"],
  [["battery", "copper", "charcoal"], ["arc_furnace"], "炭素の電極に電気を流すと、まばゆい火花の弧が生じた。燃焼では届かない温度だ。"]
);
// 温度段階の解放条件を「機材」に置き換え
_D.TEMPS[3].need = "kiln";
_D.TEMPS[4].need = "furnace";
_D.TEMPS[5].need = "arc_furnace";

// 必要設備(スロットには入れないが、手元になければ反応が進まない)
const _EQUIP_WHY = {
  glass_flask: "強い酸は、素焼きや金属の器を侵してしまう。もっと酸に耐える、中の見える容器が欲しい。",
  pneumatic_trough: "発生した気体が空中へ逃げて、捕まえられない。気体を泡として溜められる仕掛けが要りそうだ。",
  eudiometer: "気体の量を正確に測りながら、中で火花を飛ばせる装置がなければ、化合の様子が分からない。",
  pressure_vessel: "容器が圧力に耐えられず、反応が進まない。もっと頑丈な密閉容器が要りそうだ。",
  vacuum_pump: "管の中の空気を抜けない。空気を追い出す装置がなければ、真空にできない。",
};
_D.EQUIP_WHY = _EQUIP_WHY;
const _equip = (inp, ids) => { _rowOf(inp)[7] = ids; };
_equip(["vitriol", "alembic", "fire"], ["glass_flask"]);
_equip(["salt", "sulfuric"], ["glass_flask"]);
_equip(["saltpeter", "sulfuric", "alembic"], ["glass_flask"]);
_equip(["nitric", "hcl"], ["glass_flask"]);
_equip(["zinc", "sulfuric"], ["pneumatic_trough"]);
_equip(["limestone", "fire"], ["pneumatic_trough"]);
_equip(["charcoal", "air", "fire"], ["pneumatic_trough"]);
_equip(["hgo", "fire"], ["pneumatic_trough"]);
_equip(["battery", "water"], ["pneumatic_trough"]);
_equip(["urine", "lye"], ["pneumatic_trough"]);
_equip(["hydrogen", "oxygen", "fire"], ["eudiometer"]);
_equip(["hydrogen", "air", "iron"], ["pressure_vessel"]);
_equip(["air", "refrigerator"], ["pressure_vessel"]);
_equip(["glass", "copper", "battery"], ["vacuum_pump"]);

// 設備の系譜(技術タブで表示): [系統名, 基礎設備の説明, [設備ID...]]
_D.EQUIP_LINES = [
  ["🔥 加熱", "焚き火(〜400℃)", ["kiln", "furnace", "arc_furnace"]],
  ["🧪 容器・気体", "土器", ["glass_flask", "pneumatic_trough", "eudiometer"]],
  ["🗜️ 圧力・真空", "", ["pressure_vessel", "vacuum_pump"]],
  ["⚗️ 蒸留・分離", "", ["alembic", "filter", "refrigerator"]],
  ["🔬 計測・観測", "", ["mortar", "balance", "spectroscope", "microscope", "cyclotron"]],
];

// =====================================================================
// 設備の性能: 熱の安定度(温度精度) と 分離効率(収量)
// =====================================================================
_D.ITEM_ROWS.push(
  ["alcohol_lamp", "アルコールランプ", "🪔", "tool", 3, "芯に酒精を含ませて燃やす。煤の出ない静かな炎で、火力が安定する。", "18世紀"],
  ["thermometer", "温度計", "🌡️", "tool", 3, "細いガラス管の水銀の高さで温度を読む。『火加減』を数字で扱えるようになった。", "1714年 ファーレンハイト"],
  ["bunsen", "ブンゼンバーナー", "🔥", "tool", 3, "空気を混ぜて燃やす、煤の出ない高温で安定した炎。化学実験室の標準装備になった。", "1855年 ブンゼン"],
  ["centrifuge", "遠心分離機", "🌀", "tool", 4, "高速で回して、重い成分と軽い成分を一瞬で分ける。ろ過や沈殿の手間が大幅に減る。", "1883年 ド・ラバル"]
);
_D.RECIPE_ROWS.push(
  [["alcohol", "glass_flask"], ["alcohol_lamp"], "酒精を満たした瓶に芯を通して火を灯すと、煤の出ない静かな炎が長く保てた。"],
  [["mercury", "glass_flask"], ["thermometer"], "細いガラス管に水銀を封じると、熱するほどに銀の柱が伸びた。火加減が目で分かる。"],
  [["copper", "alcohol_lamp", "air"], ["bunsen"], "管に空気穴を開けて燃料と混ぜると、青く澄んだ高温の炎ができた。"],
  [["iron", "battery", "glass_flask"], ["centrifuge"], "電気で瓶を高速で回すと、重い粒が底に一瞬で集まった。"]
);
_D.DRIFT_BASE = 0.30; // 何の設備もないときの、火力が揺らぐ確率
_D.EQUIP_STAB = { kiln: 0.05, furnace: 0.05, alcohol_lamp: 0.04, thermometer: 0.08, bunsen: 0.08, arc_furnace: 0.04 }; // 揺らぎを減らす
_D.EQUIP_EFF = { balance: 0.25, microscope: 0.25, spectroscope: 0.25, centrifuge: 0.5 }; // 分離の1回あたりの進みを増やす
_D.EQUIP_LINES[0][2] = ["kiln", "furnace", "alcohol_lamp", "thermometer", "bunsen", "arc_furnace"];
_D.EQUIP_LINES[3][2] = ["alembic", "filter", "centrifuge", "refrigerator"];
_D.EQUIP_LINES[4][2] = ["mortar", "balance", "microscope", "spectroscope", "cyclotron"];

if (_isNode) module.exports = { _T, _rowOf, _D };

;
/* ---- elements_compounds.js ---- */
// 化合物と、化合・還元の網羅: 元素への複数ルート
//   酸化(化合) → 還元(炭素/水素/一酸化炭素/金属熱/電気分解/置換) の体系
(function (_T, _rowOf, _D) {
  _D.PT_BY_TYPE.compound = 3;
  // 既存の化合物を「化合物」種別に付け替える
  ["salt","lye","bronze","glass","soap","wine","alcohol","sulfuric","hcl","nitric","aqua_regia","gunpowder","ammonia","lime","co2","hgo",
   "urea","fertilizer","penicillin","kerosene","gasoline","plastic","nucleic","lead_oxide","bismuth_oxide","zinc_oxide","molybdenum_oxide",
   "cobalt_oxide","nickel_oxide","rh_salt","pt_salt","saltpeter","vitriol"].forEach((id) => {
    const r = _D.ITEM_ROWS.find((x) => x[0] === id); if (r) r[3] = "compound";
  });
  // 化学式(図鑑・手持ちに表示)
  _D.FORMULAS = {
    water: "H₂O", steam: "H₂O", salt: "NaCl", lye: "K₂CO₃", sulfuric: "H₂SO₄", hcl: "HCl", nitric: "HNO₃", aqua_regia: "HNO₃+3HCl", ammonia: "NH₃",
    lime: "CaO", co2: "CO₂", hgo: "HgO", urea: "CO(NH₂)₂", alcohol: "C₂H₅OH", saltpeter: "KNO₃", vitriol: "FeSO₄", limestone: "CaCO₃", sand: "SiO₂",
    alumina: "Al₂O₃", magnesia: "MgO", rutile: "TiO₂", zircon: "ZrSiO₄", fluorite: "CaF₂", baryte: "BaSO₄", borax: "Na₂B₄O₇", cinnabar: "HgS", galena: "PbS",
    stibnite: "Sb₂S₃", sphalerite: "ZnS", pyrolusite: "MnO₂", chromite: "FeCr₂O₄", lead_oxide: "PbO", zinc_oxide: "ZnO", bismuth_oxide: "Bi₂O₃",
    molybdenum_oxide: "MoO₃", cobalt_oxide: "CoO", nickel_oxide: "NiO", gunpowder: "KNO₃+S+C",
    copper_oxide: "CuO", tin_oxide: "SnO₂", iron_oxide: "Fe₂O₃", copper_sulfate: "CuSO₄", iron_sulfide: "FeS", h2s: "H₂S", so2: "SO₂", slaked_lime: "Ca(OH)₂",
    sodium_sulfate: "Na₂SO₄", soda_ash: "Na₂CO₃", naoh: "NaOH", koh: "KOH", calcium_chloride: "CaCl₂", magnesium_chloride: "MgCl₂", lithium_chloride: "LiCl",
    strontium_chloride: "SrCl₂", aluminium_chloride: "AlCl₃", titanium_chloride: "TiCl₄", silver_nitrate: "AgNO₃", silver_chloride: "AgCl", zinc_sulfate: "ZnSO₄",
    calomel: "Hg₂Cl₂", acetic_acid: "CH₃COOH", verdigris: "Cu(CH₃COO)₂", lead_acetate: "Pb(CH₃COO)₂", lead_white: "2PbCO₃·Pb(OH)₂", alum: "KAl(SO₄)₂",
    ammonium_chloride: "NH₄Cl", ammonium_nitrate: "NH₄NO₃", co: "CO", carbide: "CaC₂", acetylene: "C₂H₂", chlorate: "KClO₃",
  };

  _D.ITEM_ROWS.push(
    // --- 概念 ---
    ["oxidation", "酸化", "🔥", "concept", 3, "金属を空気中で熱すると、酸素と結びついて酸化物(カルクス)になる。重さは増える。", "ラヴォアジエ以前から観察"],
    ["reduction", "還元", "↩️", "concept", 3, "酸化物から酸素を奪えば、金属が戻る。炭・水素・より活発な金属が『酸素を奪うもの』になる。", "製錬の本質"],
    ["activity_series", "金属の反応性", "📶", "concept", 3, "酸素や酸と結びつきやすい金属ほど『活発』。活発な金属は、不活発な金属を追い出せる。", "イオン化傾向の原型"],
    ["thermite", "金属熱還元", "🎆", "concept", 4, "アルミニウムは酸素との結びつきが強く、鉄やクロムなどの酸化物から酸素を奪って金属を取り出せる。", "1895年 ゴルトシュミット"],
    ["catalyst", "触媒", "🧲", "concept", 4, "白金などの表面に触れると、自分は変わらずに反応だけが速く進む物質がある。", "1835年 ベルセリウスが命名"],
    // --- 酸化物・硫化物 ---
    ["copper_oxide", "酸化銅", "⬛", "compound", 3, "銅を空気中で熱すると表面にできる黒い膜。", ""],
    ["tin_oxide", "酸化錫", "⬜", "compound", 3, "錫を空気中で熱して得た白い粉。陶器の釉薬や研磨剤に使われた。", ""],
    ["iron_oxide", "錆(酸化鉄)", "🟫", "compound", 3, "鉄を湿った空気に放置すると赤茶色に変わる。", ""],
    ["iron_sulfide", "硫化鉄", "🪨", "compound", 3, "鉄粉と硫黄を熱すると、赤熱して反応して黒い塊になる。", "18世紀"],
    ["h2s", "硫化水素", "🥚", "compound", 3, "腐った卵の臭いの有毒な気体。金属イオンを沈殿させる分析試薬になる。", "1777年 シェーレ"],
    ["so2", "二酸化硫黄", "🌫️", "compound", 2, "硫黄を燃やすと出る、鼻をつく臭いの気体。", "古代 漂白に使用"],
    // --- 塩類・水酸化物 ---
    ["copper_sulfate", "硫酸銅", "🟦", "compound", 3, "鮮やかな青色の結晶。水に溶けると鉄の釘に銅が付く。", "胆礬"],
    ["slaked_lime", "消石灰", "🥛", "compound", 3, "生石灰に水をかけると激しく発熱して得られる。", ""],
    ["sodium_sulfate", "硫酸ナトリウム", "🧂", "compound", 3, "塩と硫酸を反応させたときに残る白い塩。", "芒硝"],
    ["soda_ash", "ソーダ灰", "🥣", "compound", 3, "炭酸ナトリウム。ガラスや石鹸の原料として需要が爆発的に増えた。", "1791年 ルブラン/1861年 ソルベー"],
    ["naoh", "苛性ソーダ", "⚗️", "compound", 3, "水酸化ナトリウム。強いアルカリで、皮膚を侵す。", ""],
    ["koh", "苛性カリ", "⚗️", "compound", 3, "水酸化カリウム。灰汁からつくる強いアルカリ。", ""],
    ["calcium_chloride", "塩化カルシウム", "🧊", "compound", 3, "石灰石を塩酸に溶かして得られる、水を吸い込みやすい塩。", ""],
    ["magnesium_chloride", "塩化マグネシウム", "🧊", "compound", 3, "苦土を塩酸に溶かして得られる塩。にがりの主成分。", ""],
    ["lithium_chloride", "塩化リチウム", "🧊", "compound", 3, "ペタル石から得られた、炎を赤く染める塩。", ""],
    ["strontium_chloride", "塩化ストロンチウム", "🧊", "compound", 3, "赤い炎色反応を示す塩。", ""],
    ["aluminium_chloride", "塩化アルミニウム", "🧊", "compound", 3, "アルミナと炭、塩素から得る揮発しやすい塩。", "1825年 エルステッド"],
    ["titanium_chloride", "四塩化チタン", "💨", "compound", 4, "金紅石を炭と塩素で処理して得る、空気中で白煙を上げる液体。", ""],
    ["silver_nitrate", "硝酸銀", "💠", "compound", 2, "銀を硝酸に溶かした無色の結晶。皮膚を黒く染める。", "「ルナ・コースティック」"],
    ["silver_chloride", "塩化銀", "⬜", "compound", 2, "硝酸銀に塩水を加えると白く沈む。光に当たると黒ずむ。", "ルナ・コルネア"],
    ["zinc_sulfate", "硫酸亜鉛", "⬜", "compound", 3, "酸化亜鉛を硫酸に溶かして得る白い結晶。", "皓礬"],
    ["calomel", "甘汞(塩化水銀)", "⚪", "compound", 3, "水銀と塩素の化合物。昔は薬として使われた。", ""],
    ["acetic_acid", "酢酸", "🍶", "compound", 1, "酒が空気に触れて酸っぱく変わったもの。酢の主成分。", "古代"],
    ["verdigris", "緑青", "🟩", "compound", 1, "銅を酢に晒すと吹く緑色の粉。古代の顔料。", "古代"],
    ["lead_acetate", "酢酸鉛", "🍬", "compound", 2, "甘い味のする有毒な鉛塩。『鉛糖』と呼ばれた。", ""],
    ["lead_white", "鉛白", "⚪", "compound", 1, "鉛を酢と二酸化炭素に晒してつくる白い顔料。", "古代"],
    ["alum", "明礬", "💎", "compound", 2, "染物の定着剤として中世ヨーロッパの貿易を支えた塩。", "古代〜"],
    ["ammonium_chloride", "塩化アンモニウム", "🌫️", "compound", 2, "「硇砂」。錬金術師が愛用した、昇華する白い塩。", ""],
    ["ammonium_nitrate", "硝酸アンモニウム", "🧨", "compound", 4, "肥料にも爆薬にもなる塩。", "1659年 グラウバー"],
    ["chlorate", "塩素酸カリウム", "🧂", "compound", 3, "加熱すると酸素を放つ白い結晶。", "1786年 ベルトレ"],
    // --- 炭素化合物 ---
    ["co", "一酸化炭素", "☠️", "compound", 3, "炭が不完全燃焼するときにできる、無色無臭で有毒な可燃性気体。鉄の製錬で酸素を奪う主役。", "1799年 プリーストリー"],
    ["carbide", "炭化カルシウム", "🪨", "compound", 4, "電気炉で石灰と炭を融かすとできる灰色の塊。水をかけるとガスが出る。", "1892年 モアッサン"],
    ["acetylene", "アセチレン", "🔦", "compound", 4, "炭化カルシウムと水から出る、明るく燃える気体。有機合成の出発点にもなった。", "1836年 デービー"]
  );

  const _R = (inp, out, text, o = {}) => [inp, out, text, o.c, o.ratio, o.miss, o.repeat, o.eq];
  const _OX = _T(2, 3, false);
  _D.RECIPE_ROWS.push(
    // ---------------- 化合 (酸化・塩・酸/塩基) ----------------
    _R(["copper", "air", "fire"], ["copper_oxide", "oxidation"], "赤い銅を空気中で熱すると、表面が黒く変わった。重さは増えている。空気中の何かと結びついたのだ。", { c: _OX }),
    _R(["tin", "air", "fire"], ["tin_oxide"], "錫を空気中で熱すると、白い粉になった。", { c: _T(2, 4, false) }),
    _R(["iron", "water", "air"], ["iron_oxide"], "湿った空気の中に鉄を置いておくと、赤茶色の粉になって崩れた。"),
    _R(["iron", "sulfur", "fire"], ["iron_sulfide"], "鉄粉と硫黄を混ぜて熱すると、赤く光って反応し、黒い塊になった。", { c: _T(2, 3) }),
    _R(["sulfur", "air", "fire"], ["so2"], "硫黄は青い炎で燃え、鼻をつく気体になった。", { c: _T(2, 3, false) }),
    _R(["copper_oxide", "sulfuric"], ["copper_sulfate"], "黒い粉を硫酸に溶かすと、美しい青色の溶液になった。蒸発させると青い結晶が現れた。"),
    _R(["lime", "water"], ["slaked_lime"], "生石灰に水を注ぐと、激しく発熱して白い粉になった。"),
    _R(["iron_sulfide", "hcl"], ["h2s"], "硫化鉄に酸を注ぐと、腐った卵の臭いの気体が出た。有毒だ!", { eq: ["pneumatic_trough"] }),
    _R(["sodium_sulfate", "limestone", "charcoal"], ["soda_ash"], "硫酸ナトリウムを石灰石と炭で焼くと、灰の中に炭酸ナトリウムが生じた。(ルブラン法)", { c: _T(4, 5) }),
    _R(["salt", "ammonia", "co2"], ["soda_ash", "ammonium_chloride"], "食塩水にアンモニアと二酸化炭素を吹き込むと、白い結晶が沈んだ。副産物も有用だった。(ソルベー法)", { eq: ["pneumatic_trough"] }),
    _R(["soda_ash", "slaked_lime"], ["naoh"], "ソーダ灰に消石灰を加えると、白い沈殿が生じ、強いアルカリの溶液が残った。"),
    _R(["lye", "slaked_lime"], ["koh"], "灰汁に消石灰を加えると、さらに強いアルカリの溶液ができた。"),
    _R(["limestone", "hcl"], ["co2", "calcium_chloride"], "石灰石に塩酸を注ぐと、盛大に泡立った。溶液を蒸発させると水を吸う塩が残った。", { eq: ["pneumatic_trough"] }),
    _R(["magnesia", "hcl"], ["magnesium_chloride"], "白い粉が塩酸に溶けて、にがみのある塩になった。"),
    _R(["lithium_ore", "hcl"], ["lithium_chloride"], "石を酸で処理すると、炎を紅色に染める塩が得られた。"),
    _R(["strontianite", "hcl"], ["strontium_chloride"], "ストロンチアン石を酸で処理すると、炎を真紅に染める塩が得られた。"),
    _R(["alumina", "charcoal", "chlorine"], ["aluminium_chloride"], "アルミナと炭の混合物に塩素を通して熱すると、揮発性の塩が得られた。", { c: _T(4, 5) }),
    _R(["rutile", "charcoal", "chlorine"], ["titanium_chloride"], "金紅石と炭に塩素を通して熱すると、白煙を上げる重い液体が得られた。", { c: _T(4, 5) }),
    _R(["silver", "nitric"], ["silver_nitrate"], "銀を硝酸に溶かすと、無色透明の溶液になった。蒸発させると結晶が現れた。", { eq: ["glass_flask"] }),
    _R(["silver_nitrate", "salt"], ["silver_chloride", "precipitation"], "硝酸銀の溶液に食塩水を加えると、白いチーズ状の沈殿がたちまち生じた。"),
    _R(["zinc_oxide", "sulfuric"], ["zinc_sulfate"], "白い粉を硫酸に溶かすと、無色の溶液から白い結晶が得られた。"),
    _R(["mercury", "chlorine"], ["calomel"], "水銀に塩素を作用させると、白い粉ができた。昔の薬になった。"),
    _R(["wine", "air"], ["acetic_acid"], "栓を開けたままの酒は、いつしか酸っぱくなっていた。"),
    _R(["copper", "acetic_acid", "air"], ["verdigris"], "銅板を酢の蒸気に晒すと、青緑色の粉が吹いた。"),
    _R(["lead_oxide", "acetic_acid"], ["lead_acetate"], "黄色い粉が酢に溶けて、甘い味のする(が有毒な)結晶になった。"),
    _R(["lead", "acetic_acid", "co2"], ["lead_white"], "鉛板を酢と発酵の気体の中に置くと、表面が白い粉に変わった。"),
    _R(["alumina", "sulfuric"], ["alum"], "白い土を硫酸で処理すると、透明な結晶が得られた。染物の色止めになる。"),
    _R(["ammonia", "hcl"], ["ammonium_chloride"], "二つの気体を混ぜると、白い煙が立ち、白い粉が降り積もった。"),
    _R(["ammonia", "nitric"], ["ammonium_nitrate"], "アルカリと酸が出会い、肥料にも爆薬にもなる塩ができた。"),
    _R(["chlorine", "lye", "fire"], ["chlorate"], "塩素を熱い灰汁に通すと、酸素を放つ白い結晶が得られた。", { c: _T(2, 3) }),
    _R(["charcoal", "co2", "fire"], ["co"], "二酸化炭素に灼熱の炭を通すと、燃える別の気体に変わった。無色・無臭で、猛毒だ。", { c: _T(3, 5, true) }),
    _R(["lime", "charcoal", "battery"], ["carbide"], "石灰と炭を電気炉で融かすと、灰色の塊ができた。水をかけると気体が出る。", { c: _T(5, 5), eq: ["arc_furnace"] }),
    _R(["carbide", "water"], ["acetylene"], "灰色の塊に水を注ぐと、明るく燃える気体が泡立った。", { eq: ["pneumatic_trough"] }),
    // ---------------- 還元 ----------------
    _R(["copper_oxide", "hydrogen", "fire"], ["copper", "reduction"], "黒い酸化銅に水素を通して熱すると、赤い銅に戻った。水が副産物としてできた。酸素が奪われたのだ。", { c: _T(2, 3) }),
    _R(["lead_oxide", "hydrogen", "fire"], ["lead"], "黄色い粉を水素で還元すると、柔らかな鉛が戻った。", { c: _T(2, 3) }),
    _R(["copper_sulfate", "iron"], ["copper", "vitriol", "activity_series"], "青い溶液に鉄の釘を入れると、釘の表面が赤い銅で覆われた。鉄は溶け、銅は追い出された。"),
    _R(["silver_chloride", "zinc"], ["silver", "activity_series"], "白い沈殿に亜鉛片を加えると、銀が灰色の粉になって現れた。"),
    _R(["zinc_sulfate", "battery"], ["zinc"], "硫酸亜鉛の水溶液に電気を流すと、電極に金属亜鉛が析出した。"),
    _R(["iron_ore", "co", "fire"], ["iron"], "高炉の中で、炭が作る一酸化炭素ガスが鉄鉱石から酸素を奪っていく。", { c: _T(4, 5) }),
    _R(["iron_ore", "aluminium", "fire"], ["iron", "thermite"], "アルミ粉と鉄鉱石の混合物に点火すると、閃光とともに溶けた鉄が流れ出た。", { c: _T(4, 5) }),
    _R(["pyrolusite", "aluminium", "fire"], ["manganese"], "アルミニウムが酸素を奪い、溶けたマンガンが流れ出た。", { c: _T(4, 5) }),
    _R(["chromite", "aluminium", "fire"], ["chromium"], "アルミニウムによる金属熱還元で、純度の高いクロムが得られた。", { c: _T(4, 5) }),
    _R(["wolframite", "hydrogen", "fire"], ["tungsten"], "水素気流中で熱すると、灰色の金属粉末が得られた。", { c: { t: [4, 5], fine: true } }),
    _R(["molybdenum_oxide", "hydrogen", "fire"], ["molybdenum"], "水素で還元して、灰色のモリブデン粉末が得られた。", { c: _T(4, 5) }),
    _R(["cobalt_oxide", "hydrogen", "fire"], ["cobalt"], "水素気流中で熱すると、磁性のある金属粉が得られた。", { c: _T(3, 4) }),
    _R(["nickel_oxide", "hydrogen", "fire"], ["nickel"], "水素で還元すると、微細なニッケル粉が得られた。", { c: _T(3, 4) }),
    _R(["naoh", "battery", "fire"], ["sodium"], "融けたアルカリに電気を流すと、電極に銀白色の金属の玉が現れた。", { c: _T(2, 4) }),
    _R(["koh", "battery", "fire"], ["potassium"], "融けた苛性カリに電気を流すと、紫の炎を上げて燃える金属が現れた。", { c: _T(2, 4) }),
    _R(["calcium_chloride", "battery", "fire"], ["calcium"], "融かした塩化カルシウムを電気分解すると、銀白色の金属が得られた。", { c: _T(3, 5) }),
    _R(["magnesium_chloride", "battery", "fire"], ["magnesium"], "融かした塩化マグネシウムを電気分解すると、白く輝く軽い金属が得られた。", { c: _T(3, 5) }),
    _R(["lithium_chloride", "battery", "fire"], ["lithium"], "融かした塩化リチウムを電気分解すると、最も軽い金属が得られた。", { c: _T(3, 5) }),
    _R(["strontium_chloride", "battery", "fire"], ["strontium"], "融かした塩化ストロンチウムを電気分解すると、金属が得られた。", { c: _T(3, 5) }),
    _R(["aluminium_chloride", "sodium", "fire"], ["aluminium"], "塩化アルミニウムをナトリウムで還元すると、銀白色の金属が塊で得られた。", { c: _T(2, 3) }),
    _R(["alumina", "battery", "fire"], ["aluminium"], "融かした氷晶石にアルミナを溶かして電気分解すると、大量のアルミニウムが得られた。", { c: _T(4, 5), eq: ["arc_furnace"] }),
    _R(["titanium_chloride", "magnesium"], ["titanium"], "マグネシウムで還元すると、スポンジ状のチタンが得られた。", { c: _T(4, 5, true) }),
    _R(["sand", "magnesium", "fire"], ["silicon"], "砂とマグネシウム粉を熱すると、閃光とともに褐色の粉(ケイ素)が生じた。", { c: _T(4, 5) }),
    _R(["borax", "magnesium"], ["boron"], "ホウ酸塩をマグネシウムで還元すると、純度の高い褐色の粉が得られた。", { c: _T(4, 5) }),
    _R(["uranium_ore", "calcium", "fire"], ["uranium"], "カルシウムで還元すると、重い銀白色の金属ウランが得られた。", { c: _T(4, 5, true) }),
    _R(["sodium", "water"], ["hydrogen", "naoh"], "ナトリウムを水に投げ込むと、激しく走り回って気体を出した。水が分解されたのだ。", { eq: ["pneumatic_trough"] }),
    _R(["iron", "steam", "fire"], ["hydrogen", "iron_oxide"], "赤熱した鉄管に水蒸気を通すと、出口から燃える気体が出た。鉄は錆びた。", { c: _T(3, 5), eq: ["pneumatic_trough"] }),
    _R(["chlorate", "pyrolusite", "fire"], ["oxygen"], "白い結晶を黒い粉と共に熱すると、穏やかに酸素が出続けた。(黒い粉は変化しない!)", { c: _T(2, 3), eq: ["pneumatic_trough"] }),
    _R(["pyrolusite", "hcl"], ["chlorine"], "黒い鉱石を塩酸に加えて温めると、黄緑色の気体が出た。", { eq: ["pneumatic_trough"] }),
    _R(["hydrogen", "nitrogen", "iron"], ["ammonia"], "高圧の密閉容器で水素と窒素を鉄触媒に通すと、アンモニアが直接合成できた。(ハーバー法)", { c: _T(2, 3, true), eq: ["pressure_vessel"] }),
    _R(["ammonia", "air", "platinum"], ["nitric", "catalyst"], "熱した白金網にアンモニアと空気を通すと、白金自身は変わらずに硝酸が生じた。", { c: _T(3, 4) }),
    _R(["so2", "platinum", "water"], ["sulfuric", "catalyst"], "白金を触れさせると、二酸化硫黄が速やかに酸化されて硫酸になった。(接触法)", { c: _T(3, 4) })
  );
  // 塩と硫酸の反応では、硫酸ナトリウムも得られる(ルブラン法の前提)
  _rowOf(["salt", "sulfuric"])[1] = ["hcl", "sodium_sulfate"];

  // ---------------- 単独ルートだった元素への代替ルート ----------------
  _D.RECIPE_ROWS.push(
    _R(["tin_oxide", "charcoal", "fire"], ["tin"], "白い酸化錫の粉を炭で還元すると、柔らかい銀白色の金属が戻った。", { c: _T(3, 5) }),
    _R(["tin_oxide", "hydrogen", "fire"], ["tin"], "酸化錫を水素気流中で熱すると、金属錫が得られた。", { c: _T(3, 4) }),
    _R(["bismuth_oxide", "hydrogen", "fire"], ["bismuth"], "黄色い粉を水素で還元すると、赤みがかった金属が戻った。", { c: _T(2, 3) }),
    _R(["calomel", "lye"], ["mercury"], "白い粉に灰汁を加えると、黒く変わり、やがて銀色の水銀の滴が現れた。"),
    _R(["beryl", "calcium", "fire"], ["beryllium"], "緑柱石をカルシウムで還元すると、軽くて硬い金属が得られた。", { c: _T(4, 5, true) }),
    _R(["zircon", "magnesium", "fire"], ["zirconium"], "ジルコンをマグネシウムで還元すると、金属ジルコニウムが得られた。", { c: _T(4, 5, true) }),
    _R(["vanadinite", "calcium", "fire"], ["vanadium"], "バナジウム鉱石をカルシウムで還元すると、純度の高い金属が得られた。", { c: _T(4, 5, true) }),
    _R(["kelp", "chlorine"], ["iodine"], "海藻の灰の溶液に塩素を通すと、紫がかった褐色の沈殿が生じた。より活発なハロゲンが追い出したのだ。"),
    _R(["so2", "h2s"], ["sulfur"], "二つの気体を混ぜると、黄色い粉が析出した。硫黄は両者から生じていた。"),
    _R(["h2s", "air", "fire"], ["sulfur"], "硫化水素を不十分な空気で燃やすと、黄色い硫黄が析出した。", { c: _T(2, 3, false) }),
    _R(["urine", "sand", "charcoal"], ["phosphorus"], "砂を加えて炭と強熱すると、より安定して光る物質が得られた。", { c: _T(3, 5, true) }),
    _R(["co2", "magnesium", "fire"], ["carbon"], "火のついたマグネシウムを二酸化炭素の中に入れると、燃え続けて黒い炭の粒が現れた。", { c: _T(4, 5) }),
    _R(["ammonia", "copper_oxide", "fire"], ["nitrogen", "copper"], "アンモニアを熱した酸化銅に通すと、燃えない気体が出て、赤い銅が戻った。", { c: _T(3, 4), eq: ["pneumatic_trough"] })
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_safety.js ---- */
// 実験の安全管理: 物質の危険性・安全器具・事故の種類
(function (_T, _rowOf, _D) {
  // ---- 物質ごとの危険性タグ ----
  // G:有毒ガス/蒸気 P:毒性(皮膚・経口・粉じん) F:可燃性 C:腐食性 R:激しく反応 X:爆発性 A:放射性 Y:自然発火性
  _D.HAZ_TAGS = {
    mercury: "GP", cinnabar: "P", hgo: "P", calomel: "P", arsenic: "GP", orpiment: "GP", antimony: "P", stibnite: "P",
    lead: "P", lead_oxide: "P", lead_acetate: "P", lead_white: "P", galena: "P", cadmium: "GP", thallium: "P", beryllium: "GP",
    tellurium: "P", selenium: "P", osmium: "G", chlorine: "GC", bromine: "GC", fluorine: "GCR", h2s: "GF", co: "GF", so2: "G",
    ammonia: "G", hcl: "GC", nitric: "GC", aqua_regia: "GC", sulfuric: "C", naoh: "C", koh: "C", lye: "C", slaked_lime: "C",
    lime: "R", silver_nitrate: "C", titanium_chloride: "GC", aluminium_chloride: "C", carbide: "R", acetylene: "FX",
    hydrogen: "F", alcohol: "F", kerosene: "F", gasoline: "F", petroleum: "F", sulfur: "F", phosphorus: "PYF",
    sodium: "RFY", potassium: "RFY", lithium: "RF", calcium: "RF", magnesium: "F", aluminium: "F", rubidium: "RFY", caesium: "RFY",
    strontium: "RF", barium: "RP", gunpowder: "FX", chlorate: "XP", ammonium_nitrate: "X", uranium_ore: "A", uranium: "APY",
    radium: "AP", polonium: "AP", radon: "AG", actinium: "A", francium: "A", thorium: "A", thorite: "A", protactinium: "A",
    technetium: "A", promethium: "A", astatine: "A", neptunium: "A", plutonium: "AP", americium: "A", curium: "A", berkelium: "A",
    californium: "A", einsteinium: "A", fermium: "A", mendelevium: "A", nobelium: "A", lawrencium: "A", rutherfordium: "A",
    dubnium: "A", seaborgium: "A", bohrium: "A", hassium: "A", meitnerium: "A", darmstadtium: "A", roentgenium: "A",
    copernicium: "A", nihonium: "A", flerovium: "A", moscovium: "A", livermorium: "A", tennessine: "A", oganesson: "A",
    titanium: "Y", zirconium: "Y", nitrogen: "", vanadium: "P", ammonium_chloride: "", radioactivity: "",
  };
  _D.EXO_PARTNERS = ["water", "steam", "hcl", "sulfuric", "nitric", "acetic_acid", "aqua_regia", "lye", "naoh", "koh", "soda_ash"];
  _D.ACIDS = ["sulfuric", "hcl", "nitric", "acetic_acid", "aqua_regia"];
  _D.BASES = ["lye", "naoh", "koh", "slaked_lime", "lime", "ammonia", "soda_ash"];
  _D.GAS_OUT = ["hydrogen", "oxygen", "co2", "chlorine", "ammonia", "nitrogen", "h2s", "so2", "acetylene", "co", "steam", "helium", "argon", "neon", "krypton", "xenon", "fluorine", "radon"];
  _D.HAZ_EXTRA = { // 並べ替えたレシピキー → 追加される危険
    "aluminium+fire+iron_ore": ["exo", "fire"], "aluminium+fire+pyrolusite": ["exo", "fire"], "aluminium+chromite+fire": ["exo", "fire"],
    "alembic+fire+wine": ["fire"], "fire+hydrogen+oxygen": ["expl"],
  };
  _D.BREAKABLE = ["glass_flask", "alembic", "pneumatic_trough", "eudiometer", "vacuum_pump", "thermometer", "filter", "mortar", "alcohol_lamp", "centrifuge", "vacuum_tube"];
  _D.SPECIAL_ITEMS = ["safety_first", "lesson_learned"];

  // ---- 危険の種類 ----
  // p: 対策なしで事故になる確率  sev: 重さ(1=軽微 2=中程度 3=重大)
  _D.HAZ_KINDS = {
    gas: { icon: "☠️", name: "有毒ガス", p: 0.6, sev: 2,
      title: "有毒ガスを吸い込んだ", cause: "発生した有毒な気体や蒸気が部屋に広がった。",
      lesson: "窓を開けるか、ドラフトチャンバーの中で実験し、防毒マスクを着けよう。",
      hist: "シェーレは水銀・鉛・ヒ素・フッ化水素などを扱う中で健康を損ない、43歳で亡くなった。有毒物質の気体の危険を知らないまま研究した化学者は数多い。" },
    poison: { icon: "💀", name: "中毒", p: 0.45, sev: 1,
      title: "有毒物質で中毒になった", cause: "素手や粉じんから、毒性のある物質を体に取り込んだ。",
      lesson: "手袋とマスクを着け、換気しながら扱おう。",
      hist: "水銀を使う帽子職人の中毒は『マッド・ハッター』の由来とされ、鉛白を扱う職人や画家も鉛中毒に苦しんだ。" },
    fire: { icon: "🔥", name: "引火・火災", p: 0.5, sev: 2,
      title: "引火して火災になった", cause: "可燃性の気体や蒸気が火に触れて燃え上がった。",
      lesson: "点火する前に空気を追い出し、防火用の砂やバケツを備えておこう。",
      hist: "水素は軽くて燃えやすく、空気と混じると爆鳴気になる。初期の化学者は、小さな火花で何度も実験室を焦がした。" },
    exo: { icon: "💥", name: "激しい発熱・飛散", p: 0.6, sev: 2,
      title: "激しい反応で内容物が飛び散った", cause: "一度に混ぜたため、反応熱で液が沸騰し、飛び散った。",
      lesson: "少しずつ加えて、熱を逃がしながら進めよう。保護眼鏡も忘れずに。",
      hist: "『水に酸を少しずつ加えよ。酸に水を注ぐな』。濃硫酸の希釈や、アルカリ金属と水の反応で、多くの化学者が目や皮膚を傷めた。" },
    expl: { icon: "🧨", name: "爆発", p: 0.55, sev: 3,
      title: "爆発した", cause: "爆発性のある物質が、熱や衝撃で急激に反応した。",
      lesson: "防爆板を置き、少量から、ゆっくり進めよう。",
      hist: "1788年、ベルトレの塩素酸塩火薬の製造所で爆発が起き、犠牲者が出た。ノーベルの弟エミールも、ニトログリセリンの爆発で亡くなった。ブンゼンも爆発で片目の視力を失った。" },
    corr: { icon: "🧪", name: "薬傷(腐食)", p: 0.5, sev: 1,
      title: "薬品で皮膚や目を傷めた", cause: "強い酸やアルカリが、皮膚や目に触れた。",
      lesson: "保護眼鏡と耐薬手袋を着けて扱おう。",
      hist: "デービーは窒素三塩化物の爆発で目を傷めた。ファラデーも同じ実験で負傷した。化学者の手の傷は、勲章でもあり警告でもあった。" },
    rad: { icon: "☢️", name: "被曝", p: 0.5, sev: 2,
      title: "放射線を浴びた", cause: "放射性物質を遮蔽なしで扱った。",
      lesson: "鉛で遮蔽しよう。放射能の危険は、目に見えない。",
      hist: "マリー・キュリーは放射線障害で亡くなったとされる。彼女のノートは今も放射能を帯びており、鉛の箱で保管されている。ラジウム・ガールズの悲劇もあった。" },
    pyro: { icon: "🔆", name: "自然発火", p: 0.55, sev: 2,
      title: "取り出した瞬間に自然発火した", cause: "熱いまま空気に触れさせ、金属などが発火した。",
      lesson: "十分に冷めてから開けよう。",
      hist: "白リンはマッチ工場の職人に壊死(フォッシー・ジョー)をもたらし、自然発火で火災も起こした。アルカリ金属も空気中で燃える。" },
    pressure: { icon: "🛢️", name: "容器の破裂", p: 0.7, sev: 3,
      title: "容器が破裂した", cause: "ガスの出る反応を完全に密閉したため、圧力が上がりすぎた。",
      lesson: "排気管をつけるか、高圧に耐える容器を使おう。",
      hist: "1679年、パパンは圧力鍋に安全弁を付けた。それは、密閉容器の爆発を何度も見た末の発明だった。" },
    thermal: { icon: "🌡️", name: "熱衝撃での破損", p: 0.4, sev: 1,
      title: "急加熱で容器が割れた", cause: "ガラスや陶器を急に高温にしたため、ひびが入って割れた。",
      lesson: "ゆっくり昇温しよう。",
      hist: "ガラス器具は急激な温度変化で割れる。ガラス職人も化学者も、徐冷の技を長い経験から学んだ。" },
    vacuum: { icon: "🫧", name: "真空管の内破", p: 0.35, sev: 2,
      title: "ガラス管が内破した", cause: "真空にしたガラス管が外圧で砕け、破片が飛び散った。",
      lesson: "保護眼鏡を着け、防爆板の陰で作業しよう。",
      hist: "真空装置は、外から大気圧に押される。ガラスの内破で目を負傷した実験者は少なくない。" },
  };

  // ---- 安全器具と概念 ----
  _D.ITEM_ROWS.push(
    ["goggles", "保護眼鏡", "🥽", "tool", 3, "飛び散った薬品や破片から目を守る。", "19世紀〜"],
    ["gloves", "耐薬手袋", "🧤", "tool", 2, "鞣した革の手袋。薬品や熱から手を守る。", "古代〜"],
    ["respirator", "防毒マスク", "😷", "tool", 4, "炭のフィルターで有毒ガスを吸い取る。", "1915年 ゼリンスキー(活性炭)"],
    ["fume_hood", "ドラフトチャンバー", "🌀", "tool", 3, "有毒ガスを外へ吸い出す、ガラス張りの囲い。", "19世紀"],
    ["blast_shield", "防爆板", "🛡️", "tool", 3, "爆発や破片から身を守る厚い板。", "19世紀"],
    ["lead_shield", "鉛遮蔽", "🧱", "tool", 4, "放射線を遮る鉛の壁と容器。", "1900年代"],
    ["fire_bucket", "防火バケツ", "🪣", "tool", 2, "砂と水を備えた消火用具。小さな火は、広がる前に消す。", "古代〜"],
    ["safety_first", "安全第一", "⛑️", "concept", 3, "危険な実験を、正しい手順と装備で無事に成功させた。安全は、発見の前提だ。", "実験の心得"],
    ["lesson_learned", "失敗の教訓", "📓", "concept", 3, "事故の原因を書き留め、同じ失敗を繰り返さない。実験ノートの習慣が生まれた。", "実験の心得"]
  );
  _D.RECIPE_ROWS.push(
    [["glass", "fat"], ["goggles"], "ガラスを革の枠にはめて、目を覆う道具を作った。"],
    [["fat", "ash", "water"], ["gloves"], "獣皮を灰汁につけて鞣すと、柔らかく丈夫な革になった。手を覆う袋にした。"],
    [["charcoal", "filter", "fat"], ["respirator"], "革の面に、細かい炭を詰めたろ過層を付けると、刺激臭が和らいだ。"],
    [["glass", "iron", "bellows"], ["fume_hood"], "ガラス張りの囲いの中に、ふいごで煙を吸い出す仕掛けを作った。"],
    [["iron", "glass", "stone"], ["blast_shield"], "鉄枠に厚いガラスを嵌め、石の台に立てた。破片を防げそうだ。"],
    [["lead", "iron"], ["lead_shield"], "鉄の箱に鉛を貼ると、中の物質から出る危険な光線が弱まった。"],
    [["sand", "pottery", "water"], ["fire_bucket"], "砂と水を壺に用意すると、いざというとき消火できる。"]
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_phases.js ---- */
// 物質の三態: 融点・沸点・昇華、冷却、揮発性の高い金属の取り扱い
(function (_T, _rowOf, _D) {
  // 温度段階の実際の温度(℃)。0番目は常温。
  _D.TEMP_C = [20, 100, 400, 1100, 1600, 3000];
  _D.TEMPS[3].c = "〜1100℃"; _D.TEMPS[4].c = "〜1600℃";
  const fixDesc = (id, a, b) => { const r = _D.ITEM_ROWS.find((x) => x[0] === id); if (r) r[5] = r[5].replace(a, b); };
  fixDesc("kiln", "約800℃", "約1100℃");
  fixDesc("furnace", "約1500℃", "約1600℃");

  // 冷却段階(加熱していないときに使える)
  _D.COOL_C = [20, 0, -20, -190];
  _D.COOL_NAME = ["常温", "氷水", "寒剤", "液体空気"];
  _D.COOL_NEED = [null, "ice", "freezing_mixture", "liquid_air"];

  // [融点℃, 沸点℃, 昇華℃]  mp=null で液体にならない。昇華は1気圧で直接気体になる温度(目安)
  // 元素(記号で指定)
  _D.PHASE_SYM = {
    H: [-259, -253], He: [-272, -269], Li: [181, 1342], Be: [1287, 2470], B: [2076, 3927], C: [null, null, 3640], N: [-210, -196],
    O: [-218, -183], F: [-220, -188], Ne: [-249, -246], Na: [98, 883], Mg: [650, 1090], Al: [660, 2470], Si: [1414, 3265], P: [44, 280],
    S: [115, 445], Cl: [-101, -34], Ar: [-189, -186], K: [63, 759], Ca: [842, 1484], Sc: [1541, 2836], Ti: [1668, 3287], V: [1910, 3407],
    Cr: [1907, 2671], Mn: [1246, 2061], Fe: [1538, 2862], Co: [1495, 2927], Ni: [1455, 2913], Cu: [1085, 2562], Zn: [420, 907],
    Ga: [30, 2204], Ge: [938, 2833], As: [null, null, 615], Se: [221, 685], Br: [-7, 59], Kr: [-157, -153], Rb: [39, 688], Sr: [777, 1377],
    Y: [1526, 3345], Zr: [1855, 4409], Nb: [2477, 4744], Mo: [2623, 4639], Tc: [2157, 4265], Ru: [2334, 4150], Rh: [1964, 3695],
    Pd: [1555, 2963], Ag: [962, 2162], Cd: [321, 767], In: [157, 2072], Sn: [232, 2602], Sb: [631, 1587], Te: [450, 988],
    I: [114, 184, 90], Xe: [-112, -108], Cs: [28, 671], Ba: [727, 1845], La: [920, 3464], Ce: [795, 3443], Pr: [935, 3520],
    Nd: [1024, 3074], Pm: [1042, 3000], Sm: [1072, 1794], Eu: [826, 1529], Gd: [1312, 3273], Tb: [1356, 3230], Dy: [1407, 2567],
    Ho: [1461, 2720], Er: [1529, 2868], Tm: [1545, 1950], Yb: [824, 1196], Lu: [1652, 3402], Hf: [2233, 4603], Ta: [3017, 5458],
    W: [3422, 5555], Re: [3186, 5596], Os: [3033, 5012], Ir: [2446, 4428], Pt: [1768, 3825], Au: [1064, 2856], Hg: [-39, 357],
    Tl: [304, 1473], Pb: [327, 1749], Bi: [271, 1564], Po: [254, 962], At: [302, 337], Rn: [-71, -62], Fr: [27, 677], Ra: [700, 1737],
    Ac: [1050, 3200], Th: [1750, 4788], Pa: [1572, 4000], U: [1135, 4131], Np: [644, 3902], Pu: [640, 3228], Am: [1176, 2011],
    Cm: [1345, 3100],
  };
  // 化合物・素材(idで指定)
  _D.PHASE_ID = {
    water: [0, 100], steam: [0, 100], ice: [0, 100], alcohol: [-114, 78], ammonia: [-78, -33], hcl: [-114, -85], co2: [null, null, -78],
    so2: [-72, -10], h2s: [-86, -60], co: [-205, -191], sulfuric: [10, 337], nitric: [-42, 83], acetic_acid: [17, 118],
    salt: [801, 1413], naoh: [318, 1388], koh: [406, 1327], lime: [2613, 2850], copper_oxide: [1326, 3200], lead_oxide: [888, 1470],
    zinc_oxide: [1975, null], alumina: [2072, 2977], sand: [1713, 2230], bronze: [950, 2300], kerosene: [-30, 200],
    ammonium_chloride: [null, null, 338], calomel: [null, null, 383], acetylene: [null, null, -84], dry_ice: [null, null, -78],
    tin_oxide: [1630, 1800], iron_oxide: [1565, null], carbide: [2300, null],
  };
  // 常温でも別の状態として扱うもの
  _D.AMBIENT_FORCE = { steam: "g", ice: "s", dry_ice: "s" };
  // 状態変化から得られるもの
  _D.PHASE_OUT = { "freezing:water": "ice", "deposition:co2": "dry_ice" };

  _D.ITEM_ROWS.push(
    ["ice", "氷", "🧊", "material", 1, "水が凍った固体。冬の氷室に蓄えると、夏にも冷たさを使える。", "古代 氷室"],
    ["freezing_mixture", "寒剤", "🥶", "material", 3, "氷に塩を混ぜると、氷点下まで冷える。0℃より低い温度が作れる。", "1714年頃 ファーレンハイト"],
    ["dry_ice", "ドライアイス", "☁️", "material", 4, "二酸化炭素を冷やして固めたもの。融けずに直接気体に戻る(昇華)。", "1835年 ティロリエ"],
    ["melting", "融解", "💧", "concept", 1, "固体を熱すると、液体になる。固体から液体への状態変化。", "状態変化"],
    ["boiling", "沸騰", "♨️", "concept", 1, "液体を熱し続けると、内部から気体の泡が湧き、液体が気体に変わる。", "状態変化"],
    ["freezing", "凝固", "❄️", "concept", 1, "液体を冷やすと、固体になる。融解の逆。", "状態変化"],
    ["sublimation", "昇華", "🌫️", "concept", 2, "固体が液体を経ずに、直接気体になる。ヨウ素やドライアイスで見られる。", "状態変化"],
    ["deposition", "凝華", "🌨️", "concept", 2, "気体が液体を経ずに、直接固体になる。昇華の逆。霜や雪の結晶も同じ。", "状態変化"],
    ["melting_point", "融点", "📍", "concept", 2, "物質ごとに決まった温度で融ける。融点は物質を見分ける目印になる。", "物質の性質"],
    ["boiling_point", "沸点", "📍", "concept", 2, "物質ごとに決まった温度で沸騰する。沸点の違いを使えば、混合物を蒸留で分けられる。", "物質の性質"],
    ["three_states", "物質の三態", "🧊", "concept", 2, "同じ物質が、温度によって固体・液体・気体のすがたをとる。", "物質の基本"]
  );
  _D.TECHS.push({ id: "t_ice", name: "氷室の利用", era: 1, cost: 4, req: ["condense"], grants: ["ice"], desc: "冬の氷を貯蔵し、夏にも冷却に使う。" });
  _D.RECIPE_ROWS.push([["ice", "salt"], ["freezing_mixture"], "氷に塩を混ぜると、氷が融けながら温度がさらに下がった。氷点よりずっと冷たい。"]);
  // 水を熱すれば沸騰を知る
  _rowOf(["fire", "water"])[1] = ["steam", "boiling"];

  // 揮発性の高い金属は、蒸気を冷やして集める仕掛け(蒸留器)が要る
  _D.EQUIP_WHY.alembic = "金属が蒸気になって逃げてしまう。沸点より高い温度では、蒸気を冷やして集める仕掛けが要りそうだ。";
  const needAlembic = (inp) => { const r = _rowOf(inp); r[7] = [...(r[7] || []), "alembic"]; };
  needAlembic(["zinc_oxide", "charcoal", "fire"]);
  needAlembic(["cinnabar", "fire"]);
  needAlembic(["urine", "charcoal", "fire"]);
  needAlembic(["urine", "sand", "charcoal"]);
  needAlembic(["orpiment", "charcoal", "fire"]);

  _D.SPECIAL_ITEMS.push("melting", "freezing", "sublimation", "deposition", "melting_point", "boiling_point", "three_states", "dry_ice");
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_distill.js ---- */
// 蒸留: 沸点の差で混合物の成分を順に取り出す
(function (_T, _rowOf, _D) {
  // 旧来の「蒸留器に入れるだけ」のレシピを、温度管理による蒸留に置き換える
  const drop = (inp) => { const r = _rowOf(inp); _D.RECIPE_ROWS.splice(_D.RECIPE_ROWS.indexOf(r), 1); };
  drop(["wine", "alembic", "fire"]);
  drop(["petroleum", "alembic", "fire"]);
  drop(["liquid_air", "alembic", "fire"]);

  _D.ITEM_ROWS.push(
    ["distilled_water", "蒸留水", "💧", "compound", 2, "蒸留で得た、塩や不純物を含まない純粋な水。試薬の調製に欠かせない。", "古代 海水の淡水化"],
    ["heavy_oil", "重油", "🛢️", "material", 3, "石油を蒸留して得る、粘り気のある重い油。船や発電の燃料になる。", "19世紀"],
    ["asphalt", "アスファルト", "⬛", "material", 3, "石油を蒸留しても残る、黒くて粘りの強い残渣。道路や防水に使う。", "古代〜"],
    ["fractionating_column", "分留管", "🧪", "tool", 3, "ガラス玉を詰めた管。蒸気が何度も凝縮と蒸発を繰り返し、沸点の近い成分を分けられる。", "1874年 ル・ベル/ヘニンジェ"],
    ["rectification_column", "精留塔", "🏗️", "tool", 4, "多数の棚段を持つ塔。極低温でも、沸点がわずか数℃違う成分を分けられる。", "1902年 リンデ/ハウスブランド"],
    ["distillation", "蒸留", "⚗️", "concept", 2, "液体を加熱して蒸気を冷やすと、沸点の低い成分から順に分けて取り出せる。", "古代アレクサンドリア〜"],
    ["fractional_distillation", "分留", "🔬", "concept", 3, "温度を少しずつ上げ、沸点の違う成分を順番に取り分ける。石油精製や液体空気の分離の基本。", "19世紀〜"]
  );
  _D.FORMULAS.distilled_water = "H₂O";
  _D.HAZ_TAGS.heavy_oil = "F";
  _D.PHASE_ID.distilled_water = [0, 100];
  _D.RECIPE_ROWS.push(
    [["alembic", "glass", "glass_flask"], ["fractionating_column"], "蒸留器の首にガラス玉を詰めた管を立てると、蒸気が何度も凝縮と蒸発を繰り返すようになった。"],
    [["fractionating_column", "refrigerator", "iron"], ["rectification_column"], "冷却装置と鉄の棚段をもつ高い塔を組み上げた。極低温でもわずかな沸点差を見分けられる。"]
  );
  _D.SPECIAL_ITEMS.push("distillation", "fractional_distillation");

  // 混合物ごとの成分(沸点の低い順)。res=true は蒸発せず底に残るもの。
  _D.DIST = {
    wine: { start: 20, hint: "酒", comps: [
      { name: "エタノール", bp: 78, out: "alcohol", story: "ゆっくり温めると、水より先に『燃える液体』が蒸気となって上がり、冷やされて滴り落ちた。" },
      { name: "水", bp: 100, out: "distilled_water", story: "燃える液体が出尽くしたあと、温度を上げると、清らかな水が出てきた。" },
    ] },
    seawater: { start: 20, hint: "海水", comps: [
      { name: "水", bp: 100, out: "distilled_water", story: "海水を沸かして蒸気を冷やすと、塩気のない水が滴り落ちた。" },
      { name: "塩", res: true, out: "salt", story: "フラスコの底には、白い塩の結晶が残った。" },
    ] },
    petroleum: { start: 20, hint: "石油", comps: [
      { name: "軽い油(ガソリン)", bp: 110, out: "gasoline", story: "最初に、揮発しやすく、よく燃える軽い液体が出てきた。" },
      { name: "灯油", bp: 215, out: "kerosene", story: "温度を上げると、明かりの燃料になる、少し重い液体が出てきた。" },
      { name: "重油", bp: 300, out: "heavy_oil", story: "さらに熱すると、粘り気のある重い油が出てきた。" },
      { name: "アスファルト", res: true, out: "asphalt", story: "底には、黒くて粘りのある残渣だけが残った。" },
    ] },
    liquid_air: { start: -250, cold: true, hint: "液体空気", comps: [
      { name: "ネオン", bp: -246, out: "neon", story: "液体空気をごくゆっくり温めると、まず最も軽い気体が逃げ出した。管の中で、鮮やかな赤い光を放った。" },
      { name: "窒素", bp: -196, out: "nitrogen", story: "次に、空気の大半を占める、燃えない気体が沸き立った。" },
      { name: "アルゴン", bp: -186, out: "argon", story: "沸点がわずか数℃しか違わない二つを、慎重に分けて、不活性な気体が得られた。" },
      { name: "酸素", bp: -183, out: "oxygen", story: "青みがかった液体が沸いて、物を激しく燃やす気体が得られた。" },
      { name: "クリプトン", bp: -153, out: "krypton", story: "残った液体から、『隠された』気体が出てきた。" },
      { name: "キセノン", bp: -108, out: "xenon", story: "最後に残った重い気体が気化した。『見知らぬもの』だ。" },
    ] },
  };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_electric.js ---- */
// 電気と電極: 電源(ボルタ電池/ダニエル電池/発電機)、電圧と電流、電極の素材、電気分解・めっき・電解精錬
(function (_T, _rowOf, _D) {
  _D.ITEM_ROWS.push(
    ["electricity", "電気", "⚡", "material", 3, "電池や発電機から取り出す電流。電極を通して物質に流すと、物質が分解される。", "電源を持つと使える"],
    ["daniell_cell", "ダニエル電池", "🔋", "tool", 3, "硫酸銅と亜鉛を使い、ボルタ電池より安定した電圧と電流を長く保てる電池。", "1836年 ダニエル"],
    ["electromagnet", "電磁石", "🧲", "tool", 3, "鉄心にコイルを巻いて電流を流すと、磁石になる。電気と磁気がつながった。", "1820年 エルステッド/1825年 スタージャン"],
    ["steam_engine", "蒸気機関", "🚂", "tool", 3, "蒸気の力で、回転する動力を取り出す機械。", "1769年 ワット"],
    ["dynamo", "発電機", "⚙️", "tool", 3, "磁石の中でコイルを回すと、大きな電流が連続して得られる。電池と違い、電圧を自在に調整できる。", "1831年 ファラデー/1866年 ジーメンス"],
    ["voltmeter", "電圧計", "🧭", "tool", 3, "電流で針が振れる計器。電圧を数値で読み取れる。", "1820年 シュヴァイガー(検流計)"],
    ["copper_plated", "銅めっきの鉄", "🟠", "material", 3, "鉄の表面に、電気で銅の薄い膜を着けたもの。", "1830年代"],
    ["silver_plated", "銀めっきの銅", "🥈", "material", 3, "銅の表面に、電気で銀の膜を着けたもの。", "1840年 エルキントン"],
    ["pure_copper", "電気銅", "🟧", "material", 3, "電解精錬で得た、純度99.9%以上の銅。電線に使える。", "1865年 エルキントン"],
    ["electrode", "電極", "🔌", "concept", 3, "電流を物質に出し入れする導体。+側を陽極、−側を陰極と呼ぶ。素材によって、反応の結果が変わる。", "ファラデーが命名"],
    ["electrolyte", "電解質", "🧂", "concept", 3, "水に溶かす、または融かすと電気を通す物質。電流を通すと、陽極と陰極で別々の反応が起こる。", "ファラデーが命名"],
    ["electroplating", "電気めっき", "✨", "concept", 3, "電気で、陰極の表面に金属の薄い膜を着ける。", "1805年 ブルニャテッリ"],
    ["electrorefining", "電解精錬", "🔬", "concept", 3, "不純な金属を陽極にして電流を流すと、陰極に純粋な金属だけが析出する。", "1865年 エルキントン"],
    ["faraday_law", "ファラデーの法則", "📐", "concept", 3, "析出する物質の量は、流れた電気の量に比例する。", "1833年 ファラデー"]
  );
  _D.SPECIAL_ITEMS.push("electricity");
  _D.HAZ_KINDS.shock = { icon: "⚡", name: "感電", p: 0.55, sev: 2,
    title: "高い電圧に触れて感電した", cause: "多数の電池を直列につないだ高電圧の回路に、素手で触れた。",
    lesson: "耐薬手袋(絶縁)を着け、通電中の回路に触れないようにしよう。",
    hist: "ボルタ電池を何百個もつないだデービーの大電池は強力だったが、実験者たちは感電の危険と隣り合わせだった。ガルヴァーニが蛙の脚の痙攣から電気を見つけたのも、人体と電気の関わりの始まりだった。" };

  // ---- 電源・電極 ----
  _D.SOURCES = { // perCell: 1セルの電圧 / maxCells / drift: 電圧の揺らぎ / level: 電流の強さ(1:弱 2:安定 3:大電流)
    battery: { name: "ボルタ電池", perCell: 1.1, maxCells: 40, drift: 0.1, level: 1 },
    daniell_cell: { name: "ダニエル電池", perCell: 1.1, maxCells: 40, drift: 0.02, level: 2 },
    dynamo: { name: "発電機", maxV: 120, drift: 0.01, level: 3 },
  };
  _D.ELECTRODES = ["charcoal", "platinum", "gold", "copper", "iron", "zinc", "silver", "lead", "mercury", "aluminium", "tin"];
  _D.ELECTRODE_LABEL = { charcoal: "炭素棒" };
  _D.INERT = ["charcoal", "platinum", "gold"]; // 溶け出さない電極
  _D.POTENTIAL = { // 標準電極電位 E° (V)
    Li: -3.04, K: -2.93, Ba: -2.91, Sr: -2.9, Ca: -2.87, Na: -2.71, Mg: -2.37, Be: -1.85, Al: -1.66, Ti: -1.63, Mn: -1.18, Zn: -0.76, Cr: -0.74,
    Fe: -0.44, Cd: -0.4, Ni: -0.26, Sn: -0.14, Pb: -0.13, H: 0, Cu: 0.34, Ag: 0.8, Hg: 0.85, Pt: 1.18, Au: 1.5,
  };

  _D.RECIPE_ROWS.push(
    [["copper", "copper_sulfate", "zinc"], ["daniell_cell"], "硫酸銅の液に銅、硫酸亜鉛の液に亜鉛を浸し、素焼きの壁で仕切ると、電圧が長く安定した。"],
    [["iron", "copper", "battery"], ["electromagnet"], "鉄の棒に銅線を巻いて電流を流すと、鉄が強い磁石に変わった。"],
    [["iron", "pressure_vessel", "steam"], ["steam_engine"], "密閉した鉄の釜から出る蒸気でピストンを動かすと、休みなく回転する動力が得られた。"],
    [["electromagnet", "copper", "steam_engine"], ["dynamo"], "磁石の間でコイルを蒸気機関で回すと、電池より桁違いに大きな電流が連続して得られた。"],
    [["electromagnet", "copper", "glass"], ["voltmeter"], "コイルに電流を通すと針が振れた。振れ幅から、電圧を読み取れる。"]
  );

  // ---- 電気分解レシピを「電源・電圧・電極」を使う形に置き換える ----
  // 材料の 'battery'(ボルタ電池) → 'electricity'(電気)。elec: v=[最小,最大]V, an=陽極, ca=陰極, cur=必要な電流の強さ
  const conv = (inp, elec, extraOut) => {
    const r = _rowOf(inp);
    r[0] = inp.map((i) => (i === "battery" ? "electricity" : i));
    r[8] = elec;
    if (extraOut) r[1] = [...r[1], ...extraOut];
  };
  const inert = "inert";
  conv(["battery", "water"], { v: [1.5, 40], an: inert }, ["electrode"]);
  conv(["salt", "battery", "fire"], { v: [4, 40], an: inert });
  conv(["lye", "battery", "fire"], { v: [4, 40], an: inert });
  conv(["lime", "battery", "fire"], { v: [6, 60], an: inert, ca: ["mercury"] });
  conv(["naoh", "battery", "fire"], { v: [4, 40], an: inert });
  conv(["koh", "battery", "fire"], { v: [4, 40], an: inert });
  conv(["calcium_chloride", "battery", "fire"], { v: [3, 40], an: inert });
  conv(["magnesium_chloride", "battery", "fire"], { v: [3, 40], an: inert });
  conv(["lithium_chloride", "battery", "fire"], { v: [4, 40], an: inert });
  conv(["strontium_chloride", "battery", "fire"], { v: [4, 40], an: inert });
  conv(["magnesia", "battery", "fire"], { v: [6, 60], an: inert, ca: ["mercury"] });
  conv(["strontianite", "battery", "fire"], { v: [6, 60], an: inert, ca: ["mercury"] });
  conv(["baryte", "battery", "fire"], { v: [6, 60], an: inert, ca: ["mercury"] });
  conv(["lithium_ore", "battery", "fire"], { v: [6, 60], an: inert, ca: ["mercury"] });
  conv(["zinc_sulfate", "battery"], { v: [2.5, 10], an: inert });
  conv(["alumina", "battery", "fire"], { v: [4, 12], an: ["charcoal"], cur: 3 });
  conv(["fluorite", "sulfuric", "battery"], { v: [8, 60], an: ["platinum"] });
  conv(["sand", "charcoal", "battery"], { v: [30, 120], an: ["charcoal"], ca: ["charcoal"], cur: 3 });
  conv(["lime", "charcoal", "battery"], { v: [40, 120], an: ["charcoal"], ca: ["charcoal"], cur: 3 });

  // ---- 新しい電気化学の実験 ----
  _D.RECIPE_ROWS.push(
    [["salt", "water", "electricity"], ["chlorine", "hydrogen", "naoh", "electrolyte"], "食塩水に電流を通すと、陽極から黄緑の気体、陰極から燃える気体が出て、液はアルカリ性になった。",
      undefined, undefined, undefined, undefined, ["pneumatic_trough"], { v: [3, 30], an: inert }],
    [["copper_sulfate", "iron", "electricity"], ["copper_plated", "electroplating"], "青い液に鉄の板を陰極として浸し、陽極に銅を使って電流を流すと、鉄の表面が赤い銅で覆われた。",
      undefined, undefined, undefined, undefined, undefined, { v: [0.5, 6], an: ["copper"], ca: ["iron"], cur: 2 }],
    [["silver_nitrate", "copper", "electricity"], ["silver_plated", "electroplating"], "硝酸銀の液に銅の板を陰極として浸し、陽極に銀を使って電流を流すと、銅が銀色に輝いた。",
      undefined, undefined, undefined, undefined, undefined, { v: [0.5, 6], an: ["silver"], ca: ["copper"], cur: 2 }],
    [["copper", "copper_sulfate", "electricity"], ["pure_copper", "electrorefining"], "不純な銅を陽極、薄い銅板を陰極にして低い電圧で電流を流すと、陰極に純粋な銅だけが析出した。",
      undefined, undefined, undefined, undefined, undefined, { v: [0.2, 2], an: ["copper"], ca: ["copper"], cur: 2 }],
    [["copper_sulfate", "electricity", "balance"], ["faraday_law"], "電流と時間を変えて銅の析出量を量ると、流れた電気の量に正確に比例していた。",
      undefined, undefined, undefined, undefined, undefined, { v: [0.5, 6], an: ["copper"], ca: ["copper"], cur: 2 }]
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_cells.js ---- */
// 電池の自作: 2つの金属(電極)と電解液の組み合わせで起電力が決まる
(function (_T, _rowOf, _D) {
  // 電解液になる物質: cond=電気の通しやすさ(1-3) acid=酸 alkali=アルカリ ox=酸化剤(去極剤) ion=含まれる金属イオン
  _D.ELECTROLYTES = {
    salt: { cond: 2 }, sulfuric: { cond: 3, acid: true }, hcl: { cond: 3, acid: true }, nitric: { cond: 3, acid: true, ox: true },
    acetic_acid: { cond: 1, acid: true }, naoh: { cond: 3, alkali: true }, koh: { cond: 3, alkali: true }, lye: { cond: 2, alkali: true },
    soda_ash: { cond: 2, alkali: true }, ammonium_chloride: { cond: 2 }, copper_sulfate: { cond: 2, ion: "copper" },
    zinc_sulfate: { cond: 2, ion: "zinc" }, silver_nitrate: { cond: 2, ion: "silver" }, vitriol: { cond: 2, ion: "iron" },
    calcium_chloride: { cond: 2 }, magnesium_chloride: { cond: 2 }, alum: { cond: 1 },
  };

  _D.ITEM_ROWS.push(
    ["leclanche_cell", "マンガン乾電池", "🔋", "tool", 3, "亜鉛の缶に、二酸化マンガンと塩化アンモニウムのペーストを詰めた電池。液がこぼれず、持ち運べる。", "1866年 ルクランシェ"],
    ["lead_acid_cell", "鉛蓄電池", "🔋", "tool", 3, "鉛と酸化鉛を硫酸に浸した電池。電気を流すと充電でき、何度も使える。", "1859年 プランテ"],
    ["galvanic_cell", "化学電池", "⚡", "concept", 3, "2種類の金属を電解液に浸して導線でつなぐと、電流が流れる。化学反応で電気を作る装置。", "1800年 ボルタ"],
    ["emf", "起電力", "📏", "concept", 3, "電池の電圧は、2つの金属の『イオンになりやすさ』の差で決まる。差が大きいほど、電圧が高い。", "ネルンスト以前の理解"],
    ["electrochemical_series", "電気化学列", "📶", "concept", 3, "金属をイオンになりやすい順に並べた列。2つの金属の位置が離れているほど、電池の電圧が高い。", "ボルタ以来の発見"],
    ["secondary_cell", "二次電池", "🔁", "concept", 3, "電流を逆向きに流すと、放電した電池を元に戻せる。充電できる電池。", "1859年 プランテ"]
  );
  _D.SPECIAL_ITEMS.push("galvanic_cell", "emf", "electrochemical_series");
  _D.SOURCES.leclanche_cell = { name: "マンガン乾電池", perCell: 1.5, maxCells: 40, drift: 0.04, level: 2 };
  _D.SOURCES.lead_acid_cell = { name: "鉛蓄電池", perCell: 2.0, maxCells: 40, drift: 0.02, level: 2 };
  _D.RECIPE_ROWS.push(
    [["zinc", "pyrolusite", "ammonium_chloride"], ["leclanche_cell"], "亜鉛の缶に黒い鉱石の粉と塩化アンモニウムのペーストを詰めると、液がこぼれない電池になった。"],
    [["lead", "lead_oxide", "sulfuric"], ["lead_acid_cell", "secondary_cell"], "鉛と酸化鉛を硫酸に浸すと、強い電圧が出た。電気を逆向きに流すと、また元に戻った。"]
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- molviz.js ---- */
// 分子構造エンジン: SMILES を解析 → 2D配置(距離制約による最適化) → SVG描画 / 結合の解析
(function (root) {
  const _vsT = (ja) => (typeof $t === "function" ? $t(ja) : ja); // 立体形の名前(英語モードでは、英語)
  "use strict";
  // ---- 基礎データ ----
  const ORG = { B: [3], C: [4], N: [3, 5], O: [2], P: [3, 5], S: [2, 4, 6], F: [1], Cl: [1], Br: [1], I: [1] };
  const MASS = { H: 1.008, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.998, Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.086, P: 30.974, S: 32.06, Cl: 35.45, K: 39.098, Ca: 40.078, Ti: 47.867, Fe: 55.845, Cu: 63.546, Zn: 65.38, Br: 79.904, Ag: 107.87, I: 126.904, Hg: 200.59, Pb: 207.2, Au: 196.967, Pt: 195.084, Li: 6.94, Be: 9.012, Sn: 118.71, Ba: 137.327, Mn: 54.938, Cr: 51.996, Ni: 58.693, Co: 58.933, W: 183.84, U: 238.029, He: 4.003, Ne: 20.18, Ar: 39.948, Kr: 83.798, Xe: 131.293, Sr: 87.62, Rb: 85.468, Cs: 132.905, Cd: 112.414, Sb: 121.76, As: 74.922, Bi: 208.98, Se: 78.971, Ra: 226 };
  const EN = { H: 2.2, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.9, P: 2.19, S: 2.58, Cl: 3.16, K: 0.82, Ca: 1.0, Ti: 1.54, Cr: 1.66, Mn: 1.55, Fe: 1.83, Co: 1.88, Ni: 1.91, Cu: 1.9, Zn: 1.65, Br: 2.96, Ag: 1.93, I: 2.66, Pt: 2.28, Au: 2.54, Hg: 2.0, Pb: 2.33, Sn: 1.96, Ba: 0.89, Sr: 0.95, Rb: 0.82, Cs: 0.79, Xe: 2.6 };
  const METALS = new Set(["Li", "Be", "Na", "Mg", "Al", "K", "Ca", "Ti", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ag", "Au", "Pt", "Hg", "Pb", "Sn", "Ba", "Sr", "Rb", "Cs", "Cd"]);
  const VE = { H: 1, C: 4, N: 5, O: 6, F: 7, Cl: 7, Br: 7, I: 7, S: 6, P: 5, B: 3, Si: 4 };
  // 結合の長さ(Å)とエネルギー(kJ/mol)の目安: キー "A-B" "A=B" "A#B"
  const BOND_DATA = {
    "H-H": [0.74, 436], "C-H": [1.09, 413], "C-C": [1.54, 347], "C=C": [1.34, 614], "C#C": [1.2, 839], "C-O": [1.43, 358], "C=O": [1.21, 799],
    "O-H": [0.96, 463], "N-H": [1.01, 391], "C-N": [1.47, 305], "C=N": [1.28, 615], "N#N": [1.1, 945], "O=O": [1.21, 498], "C-Cl": [1.77, 339],
    "H-Cl": [1.27, 431], "S-H": [1.34, 347], "C-S": [1.82, 259], "S=O": [1.43, 523], "N-N": [1.45, 160], "O-O": [1.48, 146], "C-F": [1.35, 485],
    "Cl-Cl": [1.99, 243], "N-O": [1.4, 201], "N=O": [1.2, 607], "C#N": [1.16, 891], "H-F": [0.92, 567], "H-Br": [1.41, 366], "H-I": [1.61, 299],
    "C-Br": [1.94, 285], "C-I": [2.14, 213], "S-S": [2.05, 266], "O-S": [1.58, 265], "P-O": [1.63, 335], "P=O": [1.48, 544], "P-H": [1.42, 322], "P-P": [2.21, 201], "C#O": [1.13, 1072],
  };

  // ---- SMILES 解析 ----
  function parse(s) {
    const atoms = [], bonds = [], stack = [], ring = {};
    let prev = null, pend = null, mark = null, i = 0, comp = 0;
    const bondChar = { "-": 1, "=": 2, "#": 3, "~": "d" };
    function addAtom(a) {
      a.order = []; a.comp = comp; a.hasPrev = prev !== null; atoms.push(a);
      const idx = atoms.length - 1;
      if (prev !== null) {
        bonds.push({ a: prev, b: idx, o: pend === null ? 1 : pend, mark: mark });
        atoms[prev].order.push(idx); a.order.push(prev);
      }
      for (let k = 0; k < (a.hs || 0) && a.bracket; k++) a.order.push("H");
      pend = null; mark = null; prev = idx;
    }
    while (i < s.length) {
      const c = s[i];
      if (c === "(") { stack.push(prev); i++; }
      else if (c === ")") { prev = stack.pop(); pend = null; i++; }
      else if (c === ".") { prev = null; comp++; i++; }
      else if (bondChar[c] !== undefined) { pend = bondChar[c]; i++; }
      else if (c === "/" || c === "\\") { mark = c; i++; }
      else if (/[0-9%]/.test(c)) {
        let key = c; i++;
        if (c === "%") { key = s.substr(i, 2); i += 2; }
        const cur = prev;
        if (ring[key] !== undefined) {
          const op = ring[key]; delete ring[key];
          bonds.push({ a: op.atom, b: cur, o: pend === null ? (op.o === null ? 1 : op.o) : pend, mark: null });
          const oa = atoms[op.atom].order, ix = oa.findIndex((x) => x && x.r === key);
          if (ix >= 0) oa[ix] = cur;
          atoms[cur].order.push(op.atom);
        } else {
          ring[key] = { atom: cur, o: pend };
          atoms[cur].order.push({ r: key });
        }
        pend = null;
      } else if (c === "[") {
        const j = s.indexOf("]", i);
        const body = s.slice(i + 1, j); i = j + 1;
        const m = body.match(/^(\d*)([A-Z][a-z]?)(@@?)?(?:H(\d*))?([+-]+\d*|[+-]\d*)?$/);
        if (!m) throw new Error("SMILES bracket: " + body);
        let charge = 0;
        if (m[5]) { const sign = m[5][0] === "+" ? 1 : -1; const num = m[5].replace(/[+-]/g, ""); charge = sign * (num ? +num : m[5].length); }
        addAtom({ el: m[2], charge, hs: m[4] === undefined ? (/H/.test(body.replace(m[2], "")) ? 1 : 0) : m[4] === "" ? 1 : +m[4], chir: m[3] || null, bracket: true });
      } else if (/[A-Z]/.test(c)) {
        let el = c;
        if ((c === "C" && s[i + 1] === "l") || (c === "B" && s[i + 1] === "r")) el = c + s[i + 1];
        i += el.length;
        if (!ORG[el]) throw new Error("SMILES element: " + el);
        addAtom({ el, charge: 0, hs: null, chir: null, bracket: false });
      } else throw new Error("SMILES char: " + c + " in " + s);
    }
    // 暗黙の水素 (先行原子の直後に置く)
    atoms.forEach((a, idx) => {
      if (a.bracket) return;
      let sum = 0; bonds.forEach((b) => { if (b.a === idx || b.b === idx) sum += b.o === "d" ? 0 : b.o; });
      const v = ORG[a.el].find((x) => x >= sum); a.hs = v === undefined ? 0 : v - sum;
      const at = a.hasPrev ? 1 : 0;
      a.order.splice(at, 0, ...Array(a.hs).fill("H"));
    });
    // 二重結合の cis/trans (X/A=B/Y 形式)
    bonds.forEach((b) => {
      if (b.o !== 2) return;
      const inM = bonds.find((x) => x.b === b.a && x.mark && x.o === 1);
      const outM = bonds.find((x) => x.a === b.b && x.mark && x.o === 1);
      if (inM && outM) b.geo = { x: inM.a, y: outM.b, cis: inM.mark !== outM.mark };
    });
    return { atoms, bonds };
  }

  // ---- 解析(式・質量・結合) ----
  function formulaOf(m) {
    const cnt = {};
    m.atoms.forEach((a) => { cnt[a.el] = (cnt[a.el] || 0) + 1; cnt.H = (cnt.H || 0) + (a.hs || 0); });
    const keys = Object.keys(cnt).filter((k) => cnt[k]);
    const hill = cnt.C ? ["C", "H", ...keys.filter((k) => k !== "C" && k !== "H").sort()] : keys.sort();
    const sub = "₀₁₂₃₄₅₆₇₈₉";
    return hill.filter((k) => cnt[k]).map((k) => k + (cnt[k] > 1 ? String(cnt[k]).split("").map((d) => sub[+d]).join("") : "")).join("");
  }
  function massOf(m) {
    let t = 0; m.atoms.forEach((a) => { t += (MASS[a.el] || 0) + (a.hs || 0) * MASS.H; });
    return +t.toFixed(2);
  }
  function classify(e1, e2, ionic) {
    if (ionic) return "ionic";
    if (METALS.has(e1) && METALS.has(e2)) return "metallic";
    const d = Math.abs((EN[e1] || 2) - (EN[e2] || 2));
    return d >= 1.7 ? "ionic" : d >= 0.4 ? "polar" : "covalent";
  }
  const symB = { 1: "-", 2: "=", 3: "#" };
  function bondList(m) { // 結合の種類別集計
    const map = {};
    const add = (e1, e2, o, ionic) => {
      const [x, y] = [e1, e2].sort((p, q) => (p === "C" ? -1 : q === "C" ? 1 : p < q ? -1 : 1));
      const key = x + (o === "d" ? "→" : symB[o] || "-") + y;
      const d = Math.abs((EN[e1] || 2) - (EN[e2] || 2));
      if (!map[key]) map[key] = { key, n: 0, d: +d.toFixed(2), type: o === "d" ? "coordinate" : classify(e1, e2, ionic), data: BOND_DATA[x + (symB[o] || "-") + y] || BOND_DATA[y + (symB[o] || "-") + x] || null };
      map[key].n++;
    };
    m.bonds.forEach((b) => add(m.atoms[b.a].el, m.atoms[b.b].el, b.o, m.atoms[b.a].comp !== m.atoms[b.b].comp));
    m.atoms.forEach((a) => { for (let k = 0; k < (a.hs || 0); k++) add(a.el, "H", 1, false); });
    return Object.values(map);
  }
  // VSEPR: 各中心原子の立体形
  function shapes(m) {
    const out = [];
    m.atoms.forEach((a, idx) => {
      const nb = []; let order = 0;
      m.bonds.forEach((b) => { if (b.a === idx) { nb.push(b.b); order += b.o === "d" ? 0 : b.o; } else if (b.b === idx) { nb.push(b.a); order += b.o === "d" ? 0 : b.o; } });
      const n = nb.length + (a.hs || 0);
      if (n < 2 || !VE[a.el]) return;
      const dative = m.bonds.filter((b) => (b.a === idx || b.b === idx) && b.o === "d").length;
      const lp = Math.max(0, Math.floor((VE[a.el] - order - (a.hs || 0) - a.charge) / 2));
      const sn = n + lp;
      let name = "", ang = 0;
      if (sn === 2) { name = _vsT("直線形"); ang = 180; } else if (sn === 3) { name = lp ? _vsT("折れ線形") : _vsT("平面三角形"); ang = lp ? 117 : 120; }
      else if (sn === 4) { name = lp === 0 ? _vsT("正四面体形") : lp === 1 ? _vsT("三角錐形") : _vsT("折れ線形"); ang = lp === 0 ? 109.5 : lp === 1 ? 107 : 104.5; }
      else if (sn === 5) { name = _vsT("三方両錐形"); ang = 90; } else if (sn === 6) { name = _vsT("正八面体形"); ang = 90; }
      if (name && !dative) out.push({ atom: idx, el: a.el, name, angle: ang, lp });
    });
    return out;
  }

  // ---- 2D配置 ----
  function rng(seed) { let t = seed >>> 0; return () => { t += 0x6d2b79f5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  function build(m, opts) { // 描画用グラフ(必要なら水素を明示)
    const nodes = m.atoms.map((a, i) => ({ el: a.el, charge: a.charge, hs: a.hs, src: i }));
    const edges = m.bonds.map((b) => ({ a: b.a, b: b.b, o: b.o, geo: b.geo || null }));
    const hOf = {};
    if (opts.full) {
      m.atoms.forEach((a, i) => { hOf[i] = []; for (let k = 0; k < (a.hs || 0); k++) { nodes.push({ el: "H", charge: 0, hs: 0, src: -1, of: i }); edges.push({ a: i, b: nodes.length - 1, o: 1 }); hOf[i].push(nodes.length - 1); } nodes[i].hs = 0; });
    }
    return { nodes, edges, hOf };
  }

  function findRings(n, adj) { // 最小環(SSSR近似)
    const rings = [], seen = new Set();
    const sp = (s, t, ban) => { // s→t の最短経路(辺 ban を使わない)
      const prev = new Array(n).fill(-1), q = [s]; prev[s] = s;
      while (q.length) { const u = q.shift(); if (u === t) break; for (const v of adj[u]) { if ((u === ban[0] && v === ban[1]) || (u === ban[1] && v === ban[0])) continue; if (prev[v] < 0) { prev[v] = u; q.push(v); } } }
      if (prev[t] < 0) return null; const p = [t]; let x = t; while (x !== s) { x = prev[x]; p.push(x); } return p.reverse();
    };
    for (let u = 0; u < n; u++) for (const v of adj[u]) if (u < v) {
      const p = sp(u, v, [u, v]); if (!p || p.length < 3 || p.length > 8) continue;
      const key = [...p].sort((a, b) => a - b).join(","); if (seen.has(key)) continue; seen.add(key); rings.push(p);
    }
    return rings;
  }

  function layout(m, opts) {
    const g = build(m, opts), n = g.nodes.length;
    const adj = Array.from({ length: n }, () => []);
    g.edges.forEach((e) => { adj[e.a].push(e.b); adj[e.b].push(e.a); });
    const target = new Map(); // i*n+j (i<j) → [d, w]
    const setT = (i, j, d, w) => { if (i === j) return; const k = i < j ? i * n + j : j * n + i; const old = target.get(k); if (!old || w >= old[1]) target.set(k, [d, w]); };
    g.edges.forEach((e) => setT(e.a, e.b, 1, 1));
    const rings = findRings(n, adj);
    const inRing = (a, b) => rings.some((r) => r.includes(a) && r.includes(b));
    rings.forEach((r) => { const L = r.length; for (let x = 0; x < L; x++) for (let y = x + 1; y < L; y++) { const k = Math.min(y - x, L - (y - x)); setT(r[x], r[y], Math.sin(k * Math.PI / L) / Math.sin(Math.PI / L), 1); } });
    const order = (i) => g.edges.filter((e) => e.a === i || e.b === i).map((e) => e.o);
    // 1-3 (結合角)
    for (let b = 0; b < n; b++) {
      const nb = adj[b], os = order(b);
      const nd = g.nodes[b], bsum = os.reduce((p, o) => p + (o === "d" ? 0 : o), 0), lp = VE[nd.el] !== undefined ? Math.max(0, Math.floor((VE[nd.el] - bsum - (nd.hs || 0) - (nd.charge || 0)) / 2)) : 0;
      const linear = nb.length === 2 && lp === 0 && (os.some((o) => o === 3) || os.filter((o) => o === 2).length === 2);
      for (let x = 0; x < nb.length; x++) for (let y = x + 1; y < nb.length; y++) {
        if (rings.some((r) => r.includes(nb[x]) && r.includes(b) && r.includes(nb[y]))) continue;
        const d = linear ? 2 : nb.length >= 4 ? 1.5 : 1.732;
        setT(nb[x], nb[y], d, 0.9);
      }
    }
    // 1-4 (ジグザグ/幾何異性)
    g.edges.forEach((e) => {
      const b = e.a, c = e.b; if (inRing(b, c)) return;
      const A = adj[b].filter((x) => x !== c), D = adj[c].filter((x) => x !== b);
      if (e.o === 3 && A.length === 1 && D.length === 1) setT(A[0], D[0], 3, 1);
      else if (e.o === 2 && e.geo) {
        const { x, y, cis } = e.geo;
        A.forEach((p) => D.forEach((q) => { const same = (p === x) === (q === y); const isCis = same ? cis : !cis; setT(p, q, isCis ? 2 : 2.646, 1); }));
      } else if (A.length === 1 && D.length === 1) setT(A[0], D[0], 2.646, 0.6);
      else if (e.o === 2 && A.length && D.length) A.forEach((p) => D.forEach((q) => setT(p, q, 2.3, 0.4)));
    });
    // 別の成分(イオンなど)どうしを、ゆるく引き寄せる
    const reps = {}; m.atoms.forEach((at, i) => { if (reps[at.comp] === undefined) reps[at.comp] = i; });
    const rk = Object.keys(reps);
    for (let x = 0; x < rk.length; x++) for (let y = x + 1; y < rk.length; y++) setT(reps[rk[x]], reps[rk[y]], 2.6, 0.12);
    // 水素結合などの追加の引力
    (opts.hb || []).forEach(([i, j]) => setT(i, j, 1.7, 0.7));
    // 反復最適化(複数の初期配置から最良を選ぶ)
    const seedBase = hash((opts.seedKey || "") + n);
    let best = null, bestS = Infinity;
    for (let tr = 0; tr < 8; tr++) {
      const R = rng(seedBase + tr * 7919);
      const P = Array.from({ length: n }, (_, i) => ({ x: (R() - 0.5) * Math.sqrt(n) * 1.5 + (m.atoms[i] ? m.atoms[i].comp : 0) * 3, y: (R() - 0.5) * Math.sqrt(n) * 1.5 }));
      for (let it = 0; it < 500; it++) {
        const step = 0.5 * (1 - it / 520);
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
          const t = target.get(i * n + j);
          let dx = P[j].x - P[i].x, dy = P[j].y - P[i].y, d = Math.hypot(dx, dy) || 1e-6;
          let want, w;
          if (t) { want = t[0]; w = t[1]; } else { if (d >= 1.7) continue; want = 1.7; w = 0.25; }
          const f = (d - want) * w * step * 0.5; dx /= d; dy /= d;
          P[i].x += dx * f; P[i].y += dy * f; P[j].x -= dx * f; P[j].y -= dy * f;
        }
      }
      let S = 0;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const t = target.get(i * n + j); const d = Math.hypot(P[j].x - P[i].x, P[j].y - P[i].y);
        if (t) S += t[1] * (d - t[0]) ** 2; else if (d < 1.4) S += 0.6 * (1.4 - d) ** 2;
      }
      if (S < bestS) { bestS = S; best = P; }
    }
    // 向きをそろえる(単一成分のとき主軸を水平に)
    const comps = new Set(m.atoms.map((a) => a.comp));
    if (comps.size === 1 && n > 2) {
      const cx = best.reduce((s, p) => s + p.x, 0) / n, cy = best.reduce((s, p) => s + p.y, 0) / n;
      let sxx = 0, syy = 0, sxy = 0; best.forEach((p) => { sxx += (p.x - cx) ** 2; syy += (p.y - cy) ** 2; sxy += (p.x - cx) * (p.y - cy); });
      const th = 0.5 * Math.atan2(2 * sxy, sxx - syy), c = Math.cos(-th), s = Math.sin(-th);
      best = best.map((p) => ({ x: (p.x - cx) * c - (p.y - cy) * s, y: (p.x - cx) * s + (p.y - cy) * c }));
      // 重い原子(ヘテロ原子)を右側に寄せる向きに統一
      const hx = best.reduce((s, p, i) => s + p.x * (g.nodes[i].el === "C" || g.nodes[i].el === "H" ? 0 : 1), 0);
      if (hx < 0) best = best.map((p) => ({ x: -p.x, y: p.y }));
    }
    return { g, P: best, rings, adj };
  }

  // ---- 立体配置(くさび/破線) ----
  function wedges(m, L) {
    const { g, P, adj } = L, out = [];
    const det = (v0, v1, v2, v3) => {
      const a = [v1[0] - v0[0], v1[1] - v0[1], v1[2] - v0[2]], b = [v2[0] - v0[0], v2[1] - v0[1], v2[2] - v0[2]], c = [v3[0] - v0[0], v3[1] - v0[1], v3[2] - v0[2]];
      return a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
    };
    const s0 = Math.sign(det([0, 0, 1], [1, 0, -0.33], [Math.cos(2.094), Math.sin(2.094), -0.33], [Math.cos(4.189), Math.sin(4.189), -0.33]));
    m.atoms.forEach((a, c) => {
      if (!a.chir) return;
      const ord = a.order.filter((x) => x !== undefined);
      if (ord.length !== 4) return;
      const cp = P[c];
      // 各近傍の2D位置(暗黙のHは他3つの反対側)
      const heavy = ord.filter((x) => typeof x === "number");
      const sumx = heavy.reduce((s, j) => { const d = Math.hypot(P[j].x - cp.x, P[j].y - cp.y) || 1; return [s[0] + (P[j].x - cp.x) / d, s[1] + (P[j].y - cp.y) / d]; }, [0, 0]);
      const pos = ord.map((x) => {
        if (typeof x === "number") return [P[x].x - cp.x, P[x].y - cp.y];
        const d = Math.hypot(sumx[0], sumx[1]) || 1; return [-sumx[0] / d * 0.8, -sumx[1] / d * 0.8];
      });
      const need = a.chir === "@" ? s0 : -s0;
      for (let tryIdx = 0; tryIdx < ord.length; tryIdx++) {
        const j = ord.findIndex((x, k) => typeof x === "number" && k === tryIdx);
        if (j < 0) continue;
        for (const z of [1, -1]) {
          const v = pos.map((p, k) => [p[0], p[1], k === j ? z : 0]);
          if (Math.sign(det(v[0], v[1], v[2], v[3])) === need) { out.push({ from: c, to: ord[j], type: z > 0 ? "w" : "d" }); return; }
        }
      }
    });
    return out;
  }

  // ---- SVG 描画 ----
  const COL = { C: "#cfd3dc", H: "#eceff4", N: "#6fa3ff", O: "#ff7a7a", S: "#e8d34a", P: "#ffa94d", F: "#7fe3a0", Cl: "#5fd17a", Br: "#d9695a", I: "#b583e8", Na: "#b48cf0", K: "#c07ae0", Ca: "#8fd18f", Cu: "#e8923d", Fe: "#d98a5f", Ag: "#c8ccd6", Zn: "#9fb0c8", Mg: "#8fd18f", Al: "#c8ccd6", Hg: "#b8b8c8", Pb: "#8a8fa0", Au: "#e8c23d", Pt: "#d0d0e0", Li: "#c9a0f0", Si: "#e0b890" };
  const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const subs = (n) => (n > 1 ? `<tspan dy="3.5" font-size="10">${n}</tspan><tspan dy="-3.5">&#8203;</tspan>` : "");

  function toSVG(smiles, opts) {
    opts = opts || {};
    const m = parse(smiles);
    const full = opts.full !== undefined ? opts.full : false;
    const L = layout(m, { full, hb: opts.hb, seedKey: smiles.replace(/@/g, "") });
    const { g, P, rings, adj } = L;
    const W = wedges(m, L);
    const n = g.nodes.length, B = opts.bond || 40;
    // 外接枠
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    P.forEach((p) => { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, -p.y); y1 = Math.max(y1, -p.y); });
    const pad = 34, w = Math.max(150, (x1 - x0) * B + pad * 2), h = Math.max(100, (y1 - y0) * B + pad * 2);
    const ox = (w - (x1 - x0) * B) / 2 - x0 * B, oy = (h - (y1 - y0) * B) / 2 - y0 * B;
    const X = (i) => P[i].x * B + ox, Y = (i) => -P[i].y * B + oy;
    const heavyCount = m.atoms.length;
    const showC = (i) => full || g.nodes[i].charge !== 0 || adj[i].length === 0 || (heavyCount <= 2 && g.nodes[i].el === "C");
    const labeled = (i) => g.nodes[i].el !== "C" || showC(i);
    const gap = (i) => (labeled(i) ? (g.nodes[i].el === "H" ? 8 : 11) : 0);
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(0)} ${h.toFixed(0)}" class="molsvg" role="img" aria-label="${esc(opts.label || smiles)}"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">`;
    const cen = (r) => { let sx = 0, sy = 0; r.forEach((i) => { sx += X(i); sy += Y(i); }); return [sx / r.length, sy / r.length]; };
    const wedgeSet = new Set(W.map((q) => q.from + ">" + q.to));
    const line = (x1_, y1_, x2_, y2_, extra) => `<line x1="${x1_.toFixed(1)}" y1="${y1_.toFixed(1)}" x2="${x2_.toFixed(1)}" y2="${y2_.toFixed(1)}"${extra || ""}/>`;
    g.edges.forEach((e) => {
      let ax = X(e.a), ay = Y(e.a), bx = X(e.b), by = Y(e.b);
      const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
      const ga = gap(e.a), gb = gap(e.b);
      const sx = ax + ux * ga, sy = ay + uy * ga, ex = bx - ux * gb, ey = by - uy * gb;
      if (wedgeSet.has(e.a + ">" + e.b) || wedgeSet.has(e.b + ">" + e.a)) {
        const q = W.find((z) => (z.from === e.a && z.to === e.b) || (z.from === e.b && z.to === e.a));
        const fromA = q.from === e.a, nx = -uy * 4.5, ny = ux * 4.5;
        const [px, py, qx, qy] = fromA ? [sx, sy, ex, ey] : [ex, ey, sx, sy];
        if (q.type === "w") svg += `<polygon points="${px.toFixed(1)},${py.toFixed(1)} ${(qx + nx).toFixed(1)},${(qy + ny).toFixed(1)} ${(qx - nx).toFixed(1)},${(qy - ny).toFixed(1)}" fill="currentColor" stroke="none"/>`;
        else for (let k = 1; k <= 6; k++) { const t = k / 7, cx = px + (qx - px) * t, cy = py + (qy - py) * t, wd = 4.5 * t; svg += line(cx + uy * wd, cy - ux * wd, cx - uy * wd, cy + ux * wd, ' stroke-width="1.4"'); }
        return;
      }
      if (e.o === "d") { // 配位結合: 供与側から受容側への矢印
        svg += line(ex, ey, sx, sy, ' stroke-dasharray="0"');
        const hx = sx, hy = sy, a1 = Math.atan2(sy - ey, sx - ex);
        svg += `<polygon points="${hx.toFixed(1)},${hy.toFixed(1)} ${(hx - 8 * Math.cos(a1 - 0.4)).toFixed(1)},${(hy - 8 * Math.sin(a1 - 0.4)).toFixed(1)} ${(hx - 8 * Math.cos(a1 + 0.4)).toFixed(1)},${(hy - 8 * Math.sin(a1 + 0.4)).toFixed(1)}" fill="currentColor" stroke="none"/>`;
        return;
      }
      const nx = -uy, ny = ux;
      if (e.o === 1) svg += line(sx, sy, ex, ey);
      else if (e.o === 3) { svg += line(sx, sy, ex, ey) + line(sx + nx * 3.6, sy + ny * 3.6, ex + nx * 3.6, ey + ny * 3.6) + line(sx - nx * 3.6, sy - ny * 3.6, ex - nx * 3.6, ey - ny * 3.6); }
      else {
        const rg = rings.find((r) => r.includes(e.a) && r.includes(e.b));
        if (rg) { // 環の内側へずらした副線
          const [cx, cy] = cen(rg), side = ((cx - ax) * nx + (cy - ay) * ny) >= 0 ? 1 : -1, off = 5.5 * side;
          svg += line(sx, sy, ex, ey) + line(sx + nx * off + ux * 5, sy + ny * off + uy * 5, ex + nx * off - ux * 5, ey + ny * off - uy * 5);
        } else if (adj[e.a].length === 1 || adj[e.b].length === 1) {
          svg += line(sx + nx * 2.8, sy + ny * 2.8, ex + nx * 2.8, ey + ny * 2.8) + line(sx - nx * 2.8, sy - ny * 2.8, ex - nx * 2.8, ey - ny * 2.8);
        } else {
          // 置換基の多い側に副線
          const cnt = (i) => adj[i].filter((k) => k !== e.a && k !== e.b);
          let vx = 0, vy = 0; [...cnt(e.a), ...cnt(e.b)].forEach((k) => { vx += X(k) - (ax + bx) / 2; vy += Y(k) - (ay + by) / 2; });
          const side = (vx * nx + vy * ny) >= 0 ? 1 : -1, off = 5 * side;
          svg += line(sx, sy, ex, ey) + line(sx + nx * off + ux * 4, sy + ny * off + uy * 4, ex + nx * off - ux * 4, ey + ny * off - uy * 4);
        }
      }
    });
    svg += "</g>";
    // 水素結合 (点線)
    (opts.hb || []).forEach(([i, j]) => { svg += line(X(i), Y(i), X(j), Y(j), ' stroke="#6ec1b0" stroke-width="1.8" stroke-dasharray="3 4"'); });
    // 原子ラベル
    svg += `<g font-family="-apple-system,Hiragino Sans,sans-serif" font-size="15" font-weight="600" text-anchor="middle">`;
    for (let i = 0; i < n; i++) {
      const nd = g.nodes[i]; if (!labeled(i)) continue;
      const hs = nd.hs || 0, col = COL[nd.el] || "#cfd3dc";
      const nbx = adj[i].reduce((s, k) => s + (X(k) - X(i)), 0);
      const hLeft = hs > 0 && nbx > 2 && adj[i].length >= 1; // 結合が右側にあるとき H は左へ
      const hTxt = hs > 0 ? `H${subs(hs)}` : "";
      const sup = nd.charge ? `<tspan dy="-6" font-size="10">${Math.abs(nd.charge) > 1 ? Math.abs(nd.charge) : ""}${nd.charge > 0 ? "+" : "−"}</tspan>` : "";
      const body = hLeft ? `${hTxt}${nd.el}${sup}` : `${nd.el}${hTxt}${sup}`;
      const shift = hLeft && hs > 0 ? -(hs > 1 ? 11 : 8) : !hLeft && hs > 0 ? (hs > 1 ? 11 : 8) : 0;
      svg += `<text x="${(X(i) + shift).toFixed(1)}" y="${(Y(i) + 5).toFixed(1)}" fill="${col}">${body}</text>`;
    }
    svg += "</g></svg>";
    return { svg, mol: m, info: { formula: formulaOf(m), mass: massOf(m), bonds: bondList(m), shapes: shapes(m) } };
  }

  // ---- 格子図(イオン結晶・金属) ----
  function ionicLattice(cat, an, cq, aq) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 150" class="molsvg"><g font-family="-apple-system,sans-serif" font-size="11" font-weight="700" text-anchor="middle">`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const isC = (r + c) % 2 === 0, x = 25 + c * 35, y = 22 + r * 35, rad = isC ? 11 : 15;
      s += `<circle cx="${x}" cy="${y}" r="${rad}" fill="${isC ? "#b48cf0" : "#5fd17a"}" fill-opacity=".55" stroke="${isC ? "#b48cf0" : "#5fd17a"}"/><text x="${x}" y="${y + 4}" fill="currentColor">${isC ? cat + (cq > 1 ? cq : "") + "+" : an + (aq > 1 ? aq : "") + "−"}</text>`;
    }
    return s + `</g></svg>`;
  }
  function metalLattice(sym) {
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190 150" class="molsvg"><g font-family="-apple-system,sans-serif" font-size="10" font-weight="700" text-anchor="middle">`;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const x = 25 + c * 35 + (r % 2 ? 17 : 0), y = 22 + r * 33; s += `<circle cx="${x}" cy="${y}" r="13" fill="#e8923d" fill-opacity=".45" stroke="#e8923d"/><text x="${x}" y="${y + 3}" fill="currentColor">${sym}⁺</text>`; }
    for (let k = 0; k < 26; k++) { const x = 10 + ((k * 53) % 175), y = 8 + ((k * 37) % 135); s += `<circle cx="${x}" cy="${y}" r="2.2" fill="#6ec1b0"/>`; }
    return s + `</g></svg>`;
  }

  // ---- 酸化数: 結合の電子を電気陰性度の大きい原子に割り当てる ----
  function oxNumbers(m) {
    const ox = m.atoms.map((a) => a.charge || 0);
    m.bonds.forEach((b) => {
      if (b.o === "d") return;
      const ea = EN[m.atoms[b.a].el] || 2, eb = EN[m.atoms[b.b].el] || 2;
      if (ea < eb) { ox[b.a] += b.o; ox[b.b] -= b.o; } else if (ea > eb) { ox[b.a] -= b.o; ox[b.b] += b.o; }
    });
    m.atoms.forEach((a, i) => { if (a.hs) ox[i] += (EN[a.el] || 2) < EN.H ? a.hs : -a.hs; });
    return ox;
  }
  // 元素ごとの原子数と酸化数の合計 { C: {n, sum}, H: {...} }
  function oxProfile(m) {
    const ox = oxNumbers(m), prof = {};
    m.atoms.forEach((a, i) => { const p = (prof[a.el] = prof[a.el] || { n: 0, sum: 0 }); p.n++; p.sum += ox[i]; });
    m.atoms.forEach((a) => { if (a.hs) { const p = (prof.H = prof.H || { n: 0, sum: 0 }); p.n += a.hs; p.sum += ((EN[a.el] || 2) < EN.H ? -1 : 1) * a.hs; } });
    return prof;
  }
  // 成分(イオンなど)ごとの式と電荷。同じものはまとめる
  function components(m) {
    const map = new Map(), sup = "⁰¹²³⁴⁵⁶⁷⁸⁹", sub = "₀₁₂₃₄₅₆₇₈₉";
    const comps = {};
    m.atoms.forEach((a) => { (comps[a.comp] = comps[a.comp] || { atoms: [], charge: 0 }).atoms.push(a); comps[a.comp].charge += a.charge || 0; });
    Object.values(comps).forEach((c) => {
      const cnt = {}; c.atoms.forEach((a) => { cnt[a.el] = (cnt[a.el] || 0) + 1; cnt.H = (cnt.H || 0) + (a.hs || 0); });
      let keys = Object.keys(cnt).filter((k) => cnt[k]);
      const order = keys.includes("C") ? ["C", ...(keys.includes("H") ? ["H"] : []), ...keys.filter((k) => k !== "C" && k !== "H").sort()] : keys.sort((x, y) => (x === "H" ? -1 : y === "H" ? 1 : 0) || (EN[x] || 0) - (EN[y] || 0));
      let f = order.map((k) => k + (cnt[k] > 1 ? String(cnt[k]).split("").map((d) => sub[+d]).join("") : "")).join("");
      f = ({ "HO": "OH", "H₄N": "NH₄", "CHO₃": "HCO₃", "C₂H₃O₂": "CH₃COO", "H₃O": "H₃O" })[f] || f;
      const ch = c.charge ? (Math.abs(c.charge) > 1 ? String(Math.abs(c.charge)).split("").map((d) => sup[+d]).join("") : "") + (c.charge > 0 ? "⁺" : "⁻") : "";
      const key = f + ch;
      if (!map.has(key)) map.set(key, { formula: f, charge: c.charge, label: f + ch, n: 0 });
      map.get(key).n++;
    });
    return [...map.values()];
  }

  const api = { oxNumbers, oxProfile, components, parse, formulaOf, massOf, bondList, shapes, classify, toSVG, ionicLattice, metalLattice, EN, MASS, METALS, BOND_DATA, layout };
  if (typeof module !== "undefined") module.exports = api; else root.MolViz = api;
})(typeof window !== "undefined" ? window : globalThis);

;
/* ---- elements_organic.js ---- */
// 有機化合物・異性体・化学結合: 物質の追加、合成レシピ、構造式(SMILES)、異性体の家系、結合の概念
(function (_T, _rowOf, _D) {
  // ---- 新しい物質 ----
  _D.ITEM_ROWS.push(
    ["methane", "メタン", "🔥", "compound", 4, "最も単純な炭化水素。天然ガスや沼のガスの主成分で、よく燃える。", "1776年 ボルタ(沼気)"],
    ["ethane", "エタン", "🔥", "compound", 4, "炭素2個の炭化水素。メタンより少し重い可燃性の気体。", "1834年 ファラデー"],
    ["ethylene", "エチレン", "🌱", "compound", 4, "炭素が二重結合でつながった気体。果実を熟させ、プラスチックの原料にもなる。", "1795年 オランダの化学者たち"],
    ["propane", "プロパン", "🔥", "compound", 4, "石油から分けられる、炭素3個の気体。加圧すると液体になる。", "1857年 ベルテロ"],
    ["n_butane", "n-ブタン", "🔥", "compound", 4, "炭素4個が一列につながった炭化水素。沸点は約−1℃。", "1849年 フランクランド"],
    ["isobutane", "イソブタン", "🔥", "compound", 4, "n-ブタンと同じ原子数でも、炭素が枝分かれしている別の物質。沸点は約−12℃。", "1865年 ブトレロフ"],
    ["propylene", "プロピレン", "🌱", "compound", 4, "炭素3個で二重結合を持つ気体。石油の分解で得られる。", "1850年代"],
    ["methanol", "メタノール", "🧴", "compound", 4, "木材を乾留して得られる、最も単純なアルコール。毒性がある。", "1661年 ボイル(木精)"],
    ["dimethyl_ether", "ジメチルエーテル", "💨", "compound", 4, "エタノールと同じ原子数だが、酸素が炭素の間にはさまれた別の物質。気体で燃えやすい。", "1835年 デュマ/ペリゴ"],
    ["propanol", "1-プロパノール", "🧴", "compound", 4, "炭素3個のアルコール。末端にOHがある。", "1853年 ショルレマー"],
    ["isopropanol", "2-プロパノール", "🧴", "compound", 4, "OHが中央の炭素に付いたアルコール。消毒に使われる。", "1855年 ベルテロ"],
    ["chloromethane", "クロロメタン", "💨", "compound", 4, "メタノールと塩酸から得られる気体。有機合成に使う。", "1835年 デュマ/ペリゴ"],
    ["acetone", "アセトン", "🧴", "compound", 4, "酢酸の塩を加熱して得られる、よく溶かす液体。", "1606年 リバウ"],
    ["benzene", "ベンゼン", "⬡", "compound", 4, "炭素6個が環になった、安定な芳香族化合物。環の構造はケクレの夢で閃いたと伝わる。", "1825年 ファラデー/1865年 ケクレ"],
    ["toluene", "トルエン", "⬡", "compound", 4, "ベンゼンにメチル基が1つ付いたもの。", "1837年 ペルティエ"],
    ["o_xylene", "o-キシレン", "⬡", "compound", 4, "ベンゼン環に2つのメチル基が隣り合って付いた異性体。", "1850年"],
    ["m_xylene", "m-キシレン", "⬡", "compound", 4, "ベンゼン環に2つのメチル基が1つおいて付いた異性体。", "1850年"],
    ["p_xylene", "p-キシレン", "⬡", "compound", 4, "ベンゼン環の向かい合う位置にメチル基が付いた異性体。13℃で凍る。", "1850年"],
    ["malic_acid", "リンゴ酸", "🍎", "compound", 4, "未熟な果実に多い酸。", "1785年 シェーレ"],
    ["maleic_acid", "マレイン酸", "🧪", "compound", 4, "炭素の二重結合の同じ側にカルボキシ基が並ぶ異性体(シス形)。", "1834年 ペルーズ"],
    ["fumaric_acid", "フマル酸", "🧪", "compound", 4, "二重結合の反対側にカルボキシ基が並ぶ異性体(トランス形)。水に溶けにくい。", "1832年"],
    ["milk", "牛乳", "🥛", "material", 4, "家畜の乳。放っておくと酸っぱくなる。", ""],
    ["lactic_acid", "L-乳酸", "🧪", "compound", 4, "酸っぱくなった牛乳や、筋肉に溜まる酸。光の振動面を右(+)に回す。", "1780年 シェーレ"],
    ["lactic_acid_d", "D-乳酸", "🧪", "compound", 4, "L-乳酸の鏡像。細菌が作る。光の振動面を左(−)に回す。", "1880年代"],
    ["glucose", "グルコース", "🍬", "compound", 4, "ブドウ糖。生物のエネルギー源。", "1747年 マルクグラーフ"],
    ["fructose", "フルクトース", "🍯", "compound", 4, "果糖。グルコースと同じ原子数でも、カルボニル基の位置が違う。", "1857年 デュブランフォー"],
    ["tartaric_acid", "L-酒石酸", "🍷", "compound", 4, "ワインの樽に付く結晶から得られる酸。光の振動面を右に回す。", "1769年 シェーレ"],
    ["tartaric_acid_d", "D-酒石酸", "🧪", "compound", 4, "L-酒石酸の鏡像。天然にはほとんど存在しない。", "1848年 パスツール"],
    ["racemic_acid", "ラセミ酸", "🧪", "compound", 4, "L体とD体が1:1で混ざった酒石酸。光を回さない。", "1819年 ケストナー"],
    ["meso_tartaric", "メソ酒石酸", "🧪", "compound", 4, "分子の中に対称面があり、立体中心があるのに光を回さない酒石酸。", "1853年 パスツール"],
    ["cyanate", "シアン酸カリウム", "🧂", "compound", 4, "尿素から作れる塩。", "1828年 ヴェーラー"],
    ["ammonium_cyanate", "シアン酸アンモニウム", "🧂", "compound", 4, "尿素と同じ原子数でも、イオンでできた塩。加熱すると尿素になる。", "1828年 ヴェーラー"],
    ["copper_ammonia", "銅アンミン錯イオン", "🔵", "compound", 4, "硫酸銅にアンモニアを加えて得る、濃い青色の溶液。アンモニアの電子対が銅に配位している。", "1857年 シュバイツァー"],
    ["graphite", "黒鉛(グラファイト)", "✏️", "material", 4, "炭素が平らな層になった、柔らかい黒い固体。電気を通す。", "1896年 アチソン"],
    ["diamond", "ダイヤモンド", "💎", "material", 4, "炭素が立体的な網目でつながった、最も硬い物質のひとつ。", "1955年 ゼネラル・エレクトリック"],
    ["fullerene", "フラーレン", "⚽", "material", 4, "炭素60個がサッカーボール形につながった分子。", "1985年 クロトー/スモーリー/カール"],
    ["ozone", "オゾン", "🌌", "compound", 4, "酸素原子3個でできた、青い刺激臭のある気体。", "1839年 シェーンバイン"],
    ["red_phosphorus", "赤リン", "🔴", "material", 4, "白リンを空気を断って加熱して得た、安定で毒性の低いリン。", "1845年 シュレッター"],
    // --- 結合・構造の概念 ---
    ["valence", "原子価", "🔢", "concept", 4, "各元素の原子は、決まった数の結合の「手」を持つ。水素は1、酸素は2、窒素は3、炭素は4。", "1852年 フランクランド"],
    ["structural_formula", "構造式", "✏️", "concept", 4, "原子のつながり方を線で描く。同じ分子式でも、つながり方が違えば別の物質になる。", "1861年 ブトレロフ"],
    ["ionic_bond", "イオン結合", "⚡", "concept", 4, "電子を失った陽イオンと、受け取った陰イオンが、静電気の力で引き合う。", "1916年 コッセル"],
    ["covalent_bond", "共有結合", "🤝", "concept", 4, "二つの原子が、電子を共有してつながる。分子をつくる基本の結合。", "1916年 ルイス"],
    ["polar_bond", "極性結合", "🧲", "concept", 4, "電気陰性度の違う原子の共有結合では、電子が片方に偏る。水が特別な性質を持つ理由になる。", "1932年 ポーリング"],
    ["multiple_bond", "多重結合", "＝", "concept", 4, "原子の間で電子対を2つ、3つ共有する。二重結合・三重結合は、より短く強いが、反応しやすい。", "1860年代"],
    ["metallic_bond", "金属結合", "🔩", "concept", 4, "金属の原子が電子を出し合い、自由に動く電子の海がイオンをつなぐ。電気や熱を伝える理由。", "1900年 ドルーデ"],
    ["hydrogen_bond", "水素結合", "💧", "concept", 4, "電気陰性度の大きい原子(O,N,F)に付いた水素が、隣の分子と引き合う弱い結合。水の沸点が高い理由。", "1920年 ラティマー/ロデブッシュ"],
    ["coordinate_bond", "配位結合", "➡️", "concept", 4, "結合の電子対を、片方の原子(配位子)だけが出す。金属イオンの錯体で多く見られる。", "1893年 ウェルナー"],
    ["vdw", "分子間力", "〰️", "concept", 4, "分子どうしの間にはたらく弱い引力。分子が大きいほど強く、沸点が上がる。", "1873年 ファン・デル・ワールス"],
    ["isomerism", "異性", "🔀", "concept", 4, "同じ分子式でも、原子のつながり方が違うと、別の性質の物質になる。", "1830年 ベルセリウス"],
    ["stereoisomerism", "立体異性", "🔁", "concept", 4, "原子のつながりは同じでも、空間での配置が違う異性体。", "1874年 ファント・ホッフ/ル・ベル"],
    ["geometric_isomerism", "幾何異性(シス・トランス)", "↔️", "concept", 4, "二重結合は回転できないため、置換基が同じ側(シス)か反対側(トランス)かで別の物質になる。", "1887年 ヴィスリツェヌス"],
    ["optical_isomerism", "光学異性(鏡像異性)", "🪞", "concept", 4, "右手と左手のように、重ね合わせられない鏡像の分子。光の振動面を逆向きに回す。", "1848年 パスツール"],
    ["chirality", "キラリティ(不斉炭素)", "🤚", "concept", 4, "炭素に4つの異なる基が付くと、鏡像異性体が生じる。炭素は正四面体の頂点に結合を持つ。", "1874年 ファント・ホッフ"],
    ["racemic_resolution", "光学分割", "🔬", "concept", 4, "鏡像異性体の混合物から、結晶の形の違いなどを使って、片方ずつを分け取る。", "1848年 パスツール"],
    ["tautomerism", "互変異性", "⇌", "concept", 4, "水素の位置が移って、すばやく互いに変わり合う異性体。ケト形とエノール形が代表例。", "1880年代"],
    ["allotropy", "同素体", "♻️", "concept", 4, "同じ元素でも、原子の結びつき方が違うと、性質が全く違う単体になる。黒鉛とダイヤモンドなど。", "1841年 ベルセリウス"],
    ["resonance", "共鳴(芳香族性)", "⬡", "concept", 4, "二重結合の位置が定まらず、電子が環全体に広がっている。ベンゼンが特別に安定な理由。", "1931年 ポーリング"]
  );
  // 発見の仕組みで付与される概念 (レシピで得るもの以外)
  _D.SPECIAL_ITEMS.push("valence", "structural_formula", "ionic_bond", "covalent_bond", "polar_bond", "multiple_bond", "metallic_bond", "hydrogen_bond", "coordinate_bond",
    "vdw", "isomerism", "stereoisomerism", "geometric_isomerism", "optical_isomerism", "chirality", "tautomerism", "allotropy", "resonance");

  // ---- 技術: 牛乳 ----
  _D.TECHS.push({ id: "t_dairy", name: "酪農", era: 1, cost: 4, req: ["fat"], grants: ["milk"], desc: "家畜の乳を搾り、利用する。" });

  // ---- 合成レシピ ----
  const R = (inp, out, text, o = {}) => [inp, out, text, o.c, o.ratio, o.miss, o.repeat, o.eq, o.elec];
  _D.RECIPE_ROWS.push(
    R(["co", "hydrogen", "nickel"], ["methane"], "一酸化炭素と水素を、熱したニッケルの上に通すと、燃える気体メタンと水ができた。(サバティエ反応)", { c: _T(3, 4), eq: ["pneumatic_trough"] }),
    R(["alcohol", "sulfuric", "fire"], ["ethylene"], "酒精に濃硫酸を加えて熱すると、水が取れて、別の燃える気体が発生した。", { c: _T(2, 3), eq: ["pneumatic_trough"] }),
    R(["ethylene", "hydrogen", "nickel"], ["ethane"], "二重結合のある気体に、ニッケル触媒で水素を付加させると、単結合だけの気体になった。", { c: _T(2, 3), eq: ["pneumatic_trough"] }),
    R(["kerosene", "fire"], ["ethylene", "propylene"], "重い油を高温で分解すると、軽い気体(二重結合を持つ)が生じた。(接触分解・熱分解)", { c: _T(4, 5, true) }),
    R(["propylene", "water", "sulfuric"], ["isopropanol"], "気体を硫酸に吸収させて水を加えると、中央の炭素にOHが付いたアルコールが得られた。"),
    R(["ethylene", "co", "hydrogen"], ["propanol"], "エチレンに一酸化炭素と水素を加えて高圧で反応させると、末端にOHのあるアルコールができた。(オキソ法)", { c: _T(3, 4, true), eq: ["pressure_vessel"] }),
    R(["wood", "alembic", "fire"], ["methanol"], "木材を空気を断って蒸し焼きにすると、炭のほかに、酒精に似た液体が留出した。", { c: _T(2, 3) }),
    R(["methanol", "sulfuric", "fire"], ["dimethyl_ether"], "メタノールを硫酸で脱水すると、酸素が炭素の間にはさまれた、軽い気体になった。", { c: _T(2, 3), eq: ["pneumatic_trough"] }),
    R(["methanol", "hcl"], ["chloromethane"], "メタノールに塩酸を作用させると、OHが塩素に置き換わった気体ができた。", { eq: ["pneumatic_trough"] }),
    R(["acetylene", "fire"], ["benzene"], "アセチレンを赤熱した管に通すと、三分子がつながって、環状の新しい液体ができた。", { c: _T(3, 4) }),
    R(["benzene", "chloromethane", "aluminium_chloride"], ["toluene"], "塩化アルミニウムを触媒に、ベンゼンにメチル基を付けた。(フリーデル・クラフツ反応)"),
    R(["toluene", "chloromethane", "aluminium_chloride"], ["o_xylene", "m_xylene", "p_xylene"], "もう1つメチル基を付けると、位置の違う三つの異性体が同時にできた。沸点も融点もわずかに違う。"),
    R(["fruit", "lead_acetate"], ["malic_acid"], "未熟な果実の汁に鉛糖を加えると沈殿が生じ、それから酸を取り出した。"),
    R(["malic_acid", "fire"], ["fumaric_acid", "maleic_acid"], "リンゴ酸を加熱すると、同じ分子式の二つの酸ができた。一方は水に溶けにくく、もう一方は溶けやすい。", { c: _T(2, 3) }),
    R(["milk", "air"], ["lactic_acid"], "牛乳を放置すると、酸っぱくなって凝固した。酸っぱさの正体は、この酸だった。"),
    R(["microbe", "glucose"], ["lactic_acid_d"], "別の種類の細菌に糖を食べさせると、もう一方の乳酸ができた。光の回す向きが逆だ。"),
    R(["fruit", "alcohol", "filter"], ["glucose"], "干しぶどうの汁をアルコールで処理し、ろ過すると、白い糖の結晶が得られた。"),
    R(["glucose", "lye"], ["fructose"], "グルコースにアルカリを作用させると、同じ原子数のもう一つの糖に変わった。"),
    R(["wine", "limestone", "sulfuric"], ["tartaric_acid"], "ワイン樽の結晶を石灰で処理してから硫酸で分解すると、酸っぱい結晶が得られた。"),
    R(["tartaric_acid", "lye", "fire"], ["racemic_acid"], "酒石酸をアルカリと加熱すると、光を回さない、化学式は同じ結晶に変わった。", { c: _T(3, 4) }),
    R(["racemic_acid", "microscope", "sodium"], ["tartaric_acid_d", "racemic_resolution"], "ナトリウムとアンモニウムの塩の結晶は、左右が鏡像の二種類に分かれていた。ピンセットで拾い分けると、光を逆向きに回す二つの酒石酸が得られた。"),
    R(["tartaric_acid", "hcl", "fire"], ["meso_tartaric"], "L-酒石酸を塩酸の存在下で長く加熱すると、光を回さない第三の酒石酸ができた。", { c: _T(3, 4, true) }),
    R(["urea", "lye", "fire"], ["cyanate"], "尿素をアルカリと加熱すると、塩の結晶が得られた。", { c: _T(3, 4) }),
    R(["cyanate", "ammonium_chloride"], ["ammonium_cyanate"], "二つの塩の溶液を混ぜると、塩の入れ替わりでシアン酸アンモニウムができた。"),
    R(["ammonium_cyanate", "fire"], ["urea"], "塩をゆっくり熱すると、驚いたことに、尿素に変わった。無機物から有機物が、しかも同じ原子数のまま別の物質に!", { c: _T(1, 2) }),
    R(["copper_sulfate", "ammonia"], ["copper_ammonia"], "青い溶液にアンモニアを加えると、濃い青色に変わった。アンモニアが銅に結合したのだ。"),
    R(["acetic_acid", "lime", "fire"], ["acetone"], "酢酸の塩を乾留すると、よく溶かす、燃えやすい液体が留出した。", { c: _T(3, 4) }),
    R(["charcoal", "electricity", "fire"], ["graphite"], "炭を電気炉で高温に熱すると、柔らかい黒い結晶に変わった。", { c: _T(5, 5), eq: ["arc_furnace"], elec: { v: [10, 120], an: ["charcoal"], ca: ["charcoal"], cur: 3 } }),
    R(["graphite", "iron", "pressure_vessel"], ["diamond"], "鉄を触媒に、黒鉛を超高圧・超高温に置くと、透明で硬い結晶が得られた。", { c: _T(4, 5, true) }),
    R(["graphite", "electricity", "helium"], ["fullerene"], "ヘリウム中で黒鉛電極に放電すると、煤の中に、球形の炭素分子が見つかった。", { elec: { v: [20, 120], an: ["charcoal"], ca: ["charcoal"], cur: 3 } }),
    R(["oxygen", "electricity"], ["ozone"], "酸素に静かな放電を通すと、特有の刺激臭が生じた。酸素原子3個でできた別の気体だ。", { elec: { v: [10, 120], cur: 2 } }),
    R(["phosphorus", "fire"], ["red_phosphorus"], "白リンを空気を断って加熱すると、暗赤色の粉に変わった。発火しにくく、毒性も低い。", { c: _T(2, 3, true) })
  );

  // 石油の蒸留成分に、LPG(プロパン・ブタン)を加える
  const pet = _D.DIST.petroleum;
  pet.start = -60;
  pet.comps.unshift(
    { name: "プロパン", bp: -42, out: "propane", story: "冷やした装置をゆっくり温めると、まず最も軽い気体が出てきた。" },
    { name: "イソブタン", bp: -12, out: "isobutane", story: "次に、枝分かれした炭化水素が気化した。同じ原子数のn-ブタンより低い温度で沸く。" },
    { name: "n-ブタン", bp: -1, out: "n_butane", story: "わずかに高い温度で、直鎖の炭化水素が出てきた。同じ原子数でも沸点が違う。" },
  );

  // ---- 危険性・状態データ ----
  Object.assign(_D.HAZ_TAGS, { methane: "F", ethane: "F", ethylene: "F", propane: "F", n_butane: "F", isobutane: "F", propylene: "F", methanol: "FP", dimethyl_ether: "F",
    propanol: "F", isopropanol: "F", chloromethane: "GF", acetone: "F", benzene: "FP", toluene: "FP", o_xylene: "F", m_xylene: "F", p_xylene: "F", ozone: "G", acetylene: "FX",
    red_phosphorus: "F", cyanate: "P", fullerene: "", graphite: "" });
  Object.assign(_D.PHASE_ID, { methane: [-182, -162], ethane: [-183, -89], ethylene: [-169, -104], propane: [-188, -42], isobutane: [-160, -12], n_butane: [-138, -1],
    propylene: [-185, -48], methanol: [-98, 65], dimethyl_ether: [-141, -24], propanol: [-126, 97], isopropanol: [-89, 82], chloromethane: [-97, -24], acetone: [-95, 56],
    benzene: [6, 80], toluene: [-95, 111], o_xylene: [-25, 144], m_xylene: [-48, 139], p_xylene: [13, 138], maleic_acid: [135, null], fumaric_acid: [287, null, 200],
    lactic_acid: [53, null], lactic_acid_d: [53, null], glucose: [146, null], fructose: [103, null], tartaric_acid: [171, null], tartaric_acid_d: [171, null], meso_tartaric: [140, null],
    racemic_acid: [206, null], urea: [133, null], graphite: [null, null, 3640], diamond: [null, null, 3550], ozone: [-192, -112], red_phosphorus: [null, null, 416] });

  // ---- 構造式(SMILES) ----
  // [SMILES, 表示オプション]  full: 水素もすべて描く / hb: 水素結合の点線 / formula: 表示用の式 / kind: ionic|metal|network|molecular / lattice: イオン結晶図 / polar: 分子の極性
  _D.MOLS = {
    water: ["O", { full: true, polar: "折れ線形で、極性結合が打ち消し合わないため極性分子", name: "水" }],
    steam: ["O", { full: true, polar: "折れ線形で極性分子" }],
    hydrogen: ["[H][H]", { polar: "同じ原子どうしなので無極性" }], oxygen: ["O=O", { polar: "同じ原子どうしなので無極性" }], nitrogen: ["N#N", { polar: "無極性" }],
    chlorine: ["ClCl", { polar: "無極性" }], fluorine: ["FF", { polar: "無極性" }], bromine: ["BrBr", { polar: "無極性" }], iodine: ["II", { polar: "無極性" }],
    ozone: ["[O-][O+]=O", { polar: "折れ線形。二つのO-O結合は共鳴で等価(長さが同じ)", note: "共鳴構造の一つを描いている" }],
    co2: ["O=C=O", { full: true, polar: "直線形で、二つの極性結合の向きが逆で打ち消し合い、無極性分子" }],
    co: ["[C-]#[O+]", { polar: "三重結合。ほぼ無極性(わずかに極性)。炭素側に孤立電子対があり、金属と配位結合しやすい" }],
    so2: ["O=S=O", { full: true, polar: "折れ線形のため極性分子" }],
    h2s: ["S", { full: true, polar: "折れ線形で弱い極性分子" }], ammonia: ["N", { full: true, polar: "三角錐形で極性分子" }], hcl: ["Cl", { full: true, polar: "極性分子(Δχ=0.96)" }],
    sulfuric: ["OS(=O)(=O)O", { polar: "極性分子" }], nitric: ["O[N+](=O)[O-]", { polar: "極性分子" }],
    salt: ["[Na+].[Cl-]", { kind: "ionic", lattice: ["Na", "Cl", 1, 1], formula: "NaCl" }], naoh: ["[Na+].[OH-]", { kind: "ionic", formula: "NaOH" }],
    koh: ["[K+].[OH-]", { kind: "ionic", formula: "KOH" }], lime: ["[Ca+2].[O-2]", { kind: "ionic", lattice: ["Ca", "O", 2, 2], formula: "CaO" }],
    calcium_chloride: ["[Ca+2].[Cl-].[Cl-]", { kind: "ionic", formula: "CaCl₂" }], ammonium_chloride: ["[NH4+].[Cl-]", { kind: "ionic", full: true, formula: "NH₄Cl", note: "NH₄⁺の中の4つのN−H結合のうち1つは、配位結合で作られたが、できあがると区別がつかない" }],
    soda_ash: ["[Na+].[Na+].[O-]C(=O)[O-]", { kind: "ionic", formula: "Na₂CO₃" }], lye: ["[K+].[K+].[O-]C(=O)[O-]", { kind: "ionic", formula: "K₂CO₃" }],
    silver_nitrate: ["[Ag+].[O-][N+](=O)[O-]", { kind: "ionic", formula: "AgNO₃" }], copper_sulfate: ["[Cu+2].[O-]S(=O)(=O)[O-]", { kind: "ionic", formula: "CuSO₄" }],
    ammonium_nitrate: ["[NH4+].[O-][N+](=O)[O-]", { kind: "ionic", formula: "NH₄NO₃" }], carbide: ["[Ca+2].[C-]#[C-]", { kind: "ionic", formula: "CaC₂" }],
    copper_ammonia: ["[Cu+2](~[NH3])(~[NH3])(~[NH3])~[NH3]", { kind: "complex", formula: "[Cu(NH₃)₄]²⁺", note: "矢印は、窒素の孤立電子対が銅に提供される配位結合を表す" }],
    cyanate: ["[K+].[O-]C#N", { kind: "ionic", formula: "KOCN" }], ammonium_cyanate: ["[NH4+].[O-]C#N", { kind: "ionic", formula: "NH₄OCN" }],
    methane: ["C", { full: true, polar: "正四面体形で対称なので無極性" }], ethane: ["CC", { full: true, polar: "無極性" }], ethylene: ["C=C", { full: true, polar: "平面形で無極性" }],
    acetylene: ["C#C", { full: true, polar: "直線形で無極性" }], propane: ["CCC", { polar: "ほぼ無極性" }], n_butane: ["CCCC", { polar: "ほぼ無極性" }], isobutane: ["CC(C)C", { polar: "ほぼ無極性" }],
    propylene: ["CC=C", { polar: "ほぼ無極性" }], benzene: ["C1=CC=CC=C1", { polar: "平面で対称なので無極性", note: "二重結合は環全体で共鳴している(ケクレ構造の一つを描いている)" }],
    toluene: ["CC1=CC=CC=C1", { polar: "ほぼ無極性" }], o_xylene: ["CC1=C(C)C=CC=C1", { polar: "メチル基が隣り合い、わずかに極性" }], m_xylene: ["CC1=CC(C)=CC=C1", {}], p_xylene: ["CC1=CC=C(C)C=C1", { polar: "向かい合うので対称で無極性" }],
    methanol: ["CO", { full: true, polar: "O-Hが水素結合を作る極性分子" }], alcohol: ["CCO", { polar: "O-Hが水素結合を作る極性分子", name: "エタノール" }], propanol: ["CCCO", {}], isopropanol: ["CC(C)O", {}],
    dimethyl_ether: ["COC", { polar: "O-Hがないので水素結合はできず、沸点が低い" }], chloromethane: ["CCl", { full: true, polar: "極性分子" }],
    acetone: ["CC(C)=O", { polar: "C=Oが極性。水素結合を受け取るが、与えられない" }], acetic_acid: ["CC(=O)O", { polar: "極性。二量体を作る", name: "酢酸" }], urea: ["NC(=O)N", { polar: "極性分子。水素結合を多く作る" }],
    malic_acid: ["OC(=O)CC(O)C(=O)O", {}], maleic_acid: ["OC(=O)/C=C\\C(=O)O", { polar: "同じ側に極性基が並ぶので極性が大きい" }], fumaric_acid: ["OC(=O)/C=C/C(=O)O", { polar: "反対側に並ぶので極性が打ち消し合う" }],
    lactic_acid: ["C[C@H](O)C(=O)O", { note: "くさび形(▲)は手前向き、破線は奥向きの結合" }], lactic_acid_d: ["C[C@@H](O)C(=O)O", { note: "L体の鏡像。くさびと破線が入れ替わっている" }],
    tartaric_acid: ["O=C(O)[C@H](O)[C@@H](O)C(=O)O", {}], tartaric_acid_d: ["O=C(O)[C@@H](O)[C@H](O)C(=O)O", {}], meso_tartaric: ["O=C(O)[C@H](O)[C@H](O)C(=O)O", { note: "中央で上下に折ると重なる対称面がある" }],
    glucose: ["OCC(O)C(O)C(O)C(O)C=O", { note: "鎖状構造の骨格のみ。実際の立体配置は省略している" }], fructose: ["OCC(O)C(O)C(O)C(=O)CO", { note: "鎖状構造の骨格のみ。実際の立体配置は省略している" }],
    graphite: ["C1=CC2=CC3=CC=CC=C3C=C2C=C1", { kind: "network", note: "炭素が六角形の平らな層になった(一部)。層と層の間は弱い分子間力で、すべるため柔らかい" }],
    diamond: ["C(C)(C)(C)C", { kind: "network", note: "各炭素が4つの炭素と正四面体の頂点方向に結合(中央の炭素のみ)。この網目が三次元に広がり、非常に硬い" }],
    red_phosphorus: ["P", { kind: "network", note: "リン原子がつながった鎖状の構造。P₄分子の白リンより安定" }],
  };
  // 異性体の家系
  _D.FAMILIES = [
    { id: "c4h10", title: "ブタン", formula: "C₄H₁₀", kinds: ["構造異性体", "連鎖異性体"], grant: ["isomerism"],
      story: "同じ分子式でも、炭素のつながり方(直鎖か枝分かれか)が違うと別の物質になる。直鎖のn-ブタンは沸点が約−1℃、枝分かれしたイソブタンは約−12℃で、性質が違う。ブトレロフは、構造式の考えからイソブタンの存在を予言し、実際に合成された(1865年)。",
      members: [{ item: "n_butane", label: "n-ブタン(直鎖)" }, { item: "isobutane", label: "イソブタン(枝分かれ)" }] },
    { id: "c2h6o", title: "C₂H₆Oの2物質", formula: "C₂H₆O", kinds: ["構造異性体", "官能基異性体"], grant: ["isomerism"],
      story: "エタノールは水素結合するOHを持つため沸点が78℃。ジメチルエーテルは酸素が炭素にはさまれてOHを持たず、沸点は−24℃。同じ原子数でも、結びつき方で、液体にも気体にもなる。",
      members: [{ item: "alcohol", label: "エタノール(OHを持つ)" }, { item: "dimethyl_ether", label: "ジメチルエーテル(エーテル)" }] },
    { id: "c3h8o", title: "プロパノール", formula: "C₃H₈O", kinds: ["構造異性体", "位置異性体", "官能基異性体"], grant: ["isomerism"],
      story: "OHが末端の炭素に付くか、中央の炭素に付くかで、別の物質になる(位置異性体)。さらに、酸素が炭素の間にはさまれたエチルメチルエーテルも同じ分子式を持つ。",
      members: [{ item: "propanol", label: "1-プロパノール(OHが末端)" }, { item: "isopropanol", label: "2-プロパノール(OHが中央)" }, { smiles: "CCOC", label: "エチルメチルエーテル(概念図)", concept: true }] },
    { id: "c8h10", title: "キシレン", formula: "C₈H₁₀", kinds: ["構造異性体", "位置異性体"], grant: ["isomerism"],
      story: "ベンゼン環の2つのメチル基の位置が、隣(オルト)・1つおき(メタ)・向かい(パラ)で別の物質になる。沸点は138〜144℃とほぼ同じだが、融点は大きく違い、p-キシレンだけが13℃で凍るので、冷却で分けられる。",
      members: [{ item: "o_xylene", label: "o-キシレン(オルト)" }, { item: "m_xylene", label: "m-キシレン(メタ)" }, { item: "p_xylene", label: "p-キシレン(パラ)" }] },
    { id: "c3h6", title: "プロピレンと環", formula: "C₃H₆", kinds: ["構造異性体", "環鎖異性体"], grant: ["isomerism"], min: 1,
      story: "二重結合を持つ鎖状のプロピレンと、三角形の環を持つシクロプロパンは、同じ分子式の異性体。環の結合角は60°と小さくひずむため、反応しやすい。",
      members: [{ item: "propylene", label: "プロピレン(鎖状)" }, { smiles: "C1CC1", label: "シクロプロパン(環状・概念図)", concept: true }] },
    { id: "ch4n2o", title: "尿素とシアン酸アンモニウム", formula: "CH₄N₂O", kinds: ["構造異性体", "共有結合とイオン結合の違い"], grant: ["isomerism"],
      story: "1828年、ヴェーラーはシアン酸アンモニウムを加熱し、尿素ができたことに驚いた。生物にしかできないとされた物質が、無機物から作れた。そして、同じ原子数のまま、イオンの塩から共有結合の分子に変わった。ベルセリウスは、これを『異性』と名づけた。",
      members: [{ item: "urea", label: "尿素(共有結合の分子)" }, { item: "ammonium_cyanate", label: "シアン酸アンモニウム(イオン結合の塩)" }] },
    { id: "c6h12o6", title: "六炭糖", formula: "C₆H₁₂O₆", kinds: ["構造異性体", "官能基異性体(アルドースとケトース)"], grant: ["isomerism"],
      story: "グルコースは末端にアルデヒド基(C=O)、フルクトースは2番目の炭素にケトン基(C=O)を持つ。アルカリで互いに変わる。さらにグルコースには、立体配置だけが違うガラクトースやマンノースもあり、糖の世界は異性体の宝庫だ。",
      members: [{ item: "glucose", label: "グルコース(アルドース)" }, { item: "fructose", label: "フルクトース(ケトース)" }] },
    { id: "c4h4o4", title: "マレイン酸とフマル酸", formula: "C₄H₄O₄", kinds: ["立体異性体", "幾何異性体(シス・トランス)"], grant: ["isomerism", "stereoisomerism", "geometric_isomerism"],
      story: "二重結合は回転できない。カルボキシ基が同じ側に並んだマレイン酸(シス)と、反対側のフマル酸(トランス)は、原子のつながりは同じでも別の物質。融点はマレイン酸135℃、フマル酸287℃で、溶解度も大きく違う。",
      members: [{ item: "maleic_acid", label: "マレイン酸(シス)" }, { item: "fumaric_acid", label: "フマル酸(トランス)" }] },
    { id: "c3h6o3", title: "乳酸の鏡像異性体", formula: "C₃H₆O₃", kinds: ["立体異性体", "光学異性体(鏡像異性体)"], grant: ["isomerism", "stereoisomerism", "optical_isomerism", "chirality"],
      story: "中央の炭素に4つの異なる基(H, OH, CH₃, COOH)が付くと、左手と右手のような、重ね合わせられない二つの分子ができる。物理的性質はほぼ同じだが、光の振動面を回す向きが逆で、生体内での働きも異なる。ファント・ホッフとル・ベルは1874年に、炭素の結合が正四面体の頂点を向くからだと説明した。",
      members: [{ item: "lactic_acid", label: "L-乳酸(右旋性 +)" }, { item: "lactic_acid_d", label: "D-乳酸(左旋性 −)" }] },
    { id: "c4h6o6", title: "酒石酸の4つの姿", formula: "C₄H₆O₆", kinds: ["立体異性体", "光学異性体", "ジアステレオマー(メソ体)"], grant: ["isomerism", "stereoisomerism", "optical_isomerism", "chirality"],
      story: "1848年、パスツールは、光を回さないラセミ酸の結晶が、左右が鏡像の二種類に分かれていることに気づき、ピンセットで選り分けた。L体とD体の混合物(ラセミ体)は光を回さない。さらに、立体中心を2つ持ちながら、分子内に対称面があって光を回さないメソ体もある。L体とメソ体は鏡像の関係ではなく、ジアステレオマーという。",
      members: [{ item: "tartaric_acid", label: "L-酒石酸(右旋性)" }, { item: "tartaric_acid_d", label: "D-酒石酸(左旋性)" }, { item: "meso_tartaric", label: "メソ酒石酸(光を回さない)" }, { item: "racemic_acid", label: "ラセミ酸(L体とD体の1:1混合物)", mix: true }] },
    { id: "c3h6o", title: "アセトンの互変異性体", formula: "C₃H₆O", kinds: ["構造異性体", "互変異性体(ケト・エノール)"], grant: ["tautomerism"], min: 1,
      story: "アセトンのケト形は、水素が炭素に付いて C=O を持つ。水素が酸素に移ると、エノール形(C=C と OH)になる。両者は素早く平衡にあるが、ほとんどはケト形で存在する。",
      members: [{ item: "acetone", label: "アセトン(ケト形)" }, { smiles: "CC(O)=C", label: "プロペン-2-オール(エノール形・概念図)", concept: true }] },
    { id: "carbon", title: "炭素の同素体", formula: "C", kinds: ["同素体"], grant: ["allotropy"],
      story: "同じ炭素原子だけでできていても、結合の仕方が違うと別の物質になる。黒鉛は平らな層(柔らかく電気を通す)、ダイヤモンドは三次元の網目(最も硬く絶縁体)、フラーレンは60個の炭素が作る球形の分子。",
      members: [{ item: "graphite", label: "黒鉛(層状)" }, { item: "diamond", label: "ダイヤモンド(三次元網目)" }, { item: "fullerene", label: "フラーレン C₆₀(球形)", text: "五角形12個と六角形20個でできたサッカーボール形の分子" }] },
    { id: "oxygen_allo", title: "酸素とオゾン", formula: "O", kinds: ["同素体"], grant: ["allotropy"],
      story: "酸素原子2個の O₂ と、3個の O₃(オゾン)は、同じ酸素の同素体。オゾンは酸化力が強く、特有の臭いがあり、成層圏では紫外線を吸収する。",
      members: [{ item: "oxygen", label: "酸素 O₂" }, { item: "ozone", label: "オゾン O₃" }] },
    { id: "phosphorus_allo", title: "リンの同素体", formula: "P", kinds: ["同素体"], grant: ["allotropy"],
      story: "白リンはP₄分子で発火しやすく猛毒。空気を断って熱すると、鎖状につながった赤リンになり、安定で毒性も低い。マッチ箱の側薬には赤リンが使われる。",
      members: [{ item: "phosphorus", label: "白リン(P₄分子)", text: "4個のリン原子が正四面体の頂点に並んだ分子。結合角が60°でひずみ、反応しやすい" }, { item: "red_phosphorus", label: "赤リン(鎖状)" }] },
  ];
  // 化学結合の種類(結合タブ)
  _D.BONDS = [
    { id: "covalent_bond", name: "共有結合", rule: "電気陰性度の差 Δχ < 0.4(無極性)", sample: "methane", summary: "二つの原子が電子対を共有してつながる。分子を作る基本の結合。同じ原子どうし(H₂, O₂)や、似た電気陰性度の原子(C−H)では、電子は均等に共有される。" },
    { id: "polar_bond", name: "極性共有結合", rule: "0.4 ≤ Δχ < 1.7", sample: "water", summary: "電気陰性度の違う原子間で、電子が片方に偏る。O−Hでは酸素が少し負、水素が少し正に帯電する。水分子が折れ線形のため偏りが打ち消されず、水は極性分子になる。" },
    { id: "multiple_bond", name: "多重結合", rule: "電子対を2つ(二重)・3つ(三重)共有", sample: "acetylene", summary: "炭素の間の結合は、単結合(1.54Å)、二重結合(1.34Å)、三重結合(1.20Å)の順に短く、強く(347, 614, 839 kJ/mol)なる。二重・三重結合は、反応しやすい足がかりでもある。" },
    { id: "ionic_bond", name: "イオン結合", rule: "Δχ ≥ 1.7(または金属と非金属)", sample: "salt", summary: "電子を失った陽イオンと、受け取った陰イオンが、静電気の力で引き合う。分子ではなく、イオンが交互に並んだ結晶をつくる。融点が高く、融かすか水に溶かすと電気を通す。" },
    { id: "metallic_bond", name: "金属結合", rule: "金属原子どうし", sample: "copper", summary: "金属原子が価電子を出し合い、自由に動き回る電子の「海」が、陽イオンを結びつける。電気や熱をよく伝え、叩いて広げられる(展性)・引き伸ばせる(延性)理由になる。" },
    { id: "coordinate_bond", name: "配位結合", rule: "電子対を片方だけが提供", sample: "copper_ammonia", summary: "アンモニアのN上の孤立電子対が、銅(II)イオンに提供される。できあがった結合は、普通の共有結合と区別がつかない。金属錯体の深い青色は、この結合による。" },
    { id: "hydrogen_bond", name: "水素結合", rule: "O−H···O, N−H···O など(分子間)", sample: "water", hb: true, summary: "O,N,Fに結合した水素が、隣の分子のO,N,Fの孤立電子対と引き合う。共有結合の約1/10の強さだが、水の沸点が100℃と高い(H₂Sは−60℃)理由や、DNAの二重らせんを支える。" },
    { id: "vdw", name: "分子間力(ファンデルワールス力)", rule: "すべての分子の間", sample: "n_butane", summary: "電子の瞬間的な偏りが引き起こす、弱い引力。分子が大きくなるほど強くなり、メタン(−162℃)<エタン(−89℃)<プロパン(−42℃)<ブタン(−1℃)と沸点が上がっていく。" },
  ];
  // 概念の自動付与: 必要な物質をすべて発見したら得られる
  _D.INSIGHTS = [
    { id: "valence", need: ["atom", "ammonia", "hcl", "water_compound"] },
    { id: "covalent_bond", need: ["atom", "water_compound", "co2"] },
    { id: "ionic_bond", need: ["atom", "salt", "electrolysis"] },
    { id: "polar_bond", need: ["covalent_bond", "ammonia", "hcl"] },
    { id: "metallic_bond", need: ["atom", "copper", "electricity"] },
    { id: "hydrogen_bond", need: ["boiling_point", "alcohol", "dimethyl_ether"] },
    { id: "vdw", need: ["boiling_point", "methane", "propane"] },
    { id: "multiple_bond", need: ["covalent_bond", "acetylene", "ethylene"] },
    { id: "coordinate_bond", need: ["covalent_bond", "copper_ammonia"] },
    { id: "structural_formula", need: ["valence", "isobutane"] },
    { id: "resonance", need: ["benzene", "ozone", "covalent_bond"] },
  ];
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_chem.js ---- */
// 酸化還元・試薬・モル・イオン・エネルギー: 反応式と数値データ、分析試薬、概念
(function (_T, _rowOf, _D) {
  const MV = typeof module !== "undefined" ? require("./molviz.js") : window.MolViz;

  // ---- 新しい物質・概念・道具 ----
  _D.ITEM_ROWS.push(
    // --- 試薬・測定器具 ---
    ["litmus", "リトマス", "🟣", "material", 3, "酸性で赤く、アルカリ性で青く変わる植物色素。最も古い指示薬。", "14世紀 アルナルドゥス"],
    ["phenolphthalein", "フェノールフタレイン", "🌸", "compound", 4, "アルカリ性(pH8.2以上)で赤紫色に変わり、酸性・中性では無色の指示薬。", "1871年 バイヤー"],
    ["barium_chloride", "塩化バリウム", "🧂", "compound", 3, "硫酸イオンと出会うと、白い沈殿をつくる試薬。", ""],
    ["potassium_permanganate", "過マンガン酸カリウム", "🟪", "compound", 4, "赤紫色の結晶。強い酸化剤で、還元剤に出会うと色が消える。", "1830年代 ミッチャーリヒ"],
    ["hydrogen_peroxide", "過酸化水素", "🫧", "compound", 4, "水に酸素原子が1つ多い液体。酸化剤にも還元剤にもなる。", "1818年 テナール"],
    ["ph_meter", "pHメーター", "📟", "tool", 4, "水素イオンの濃さを電圧で測り、pHを数値で読む装置。", "1909年 ゼーレンセン/クレーマー"],
    ["burette", "ビュレット", "📏", "tool", 3, "目盛りの付いた細いガラス管。滴下した液の体積を正確に量る。", "1824年 ゲイ=リュサック"],
    ["calorimeter", "熱量計", "🌡️", "tool", 4, "反応で出入りする熱を、水温の変化から量る装置。", "1782年 ラヴォアジエ/ラプラス"],
    // --- 量・イオン・酸塩基 ---
    ["avogadro_law", "アヴォガドロの法則", "🎈", "concept", 4, "同じ温度・圧力では、同じ体積の気体には、気体の種類によらず、同じ数の分子が含まれる。", "1811年 アヴォガドロ"],
    ["molar_mass", "モル質量", "⚖️", "concept", 4, "原子量(分子量)に g をつけた量は、その物質の同じ数の粒子の重さ。元素ごとの重さの比が、周期表に並んでいる。", "1860年 カニッツァーロ"],
    ["mole", "物質量(モル)", "🔢", "concept", 4, "6.02×10²³ 個の粒子の集まりを 1 mol とする。重さを量ることで、粒子の数を数えられる。", "1900年代 オストワルト"],
    ["molar_volume", "気体のモル体積", "🫙", "concept", 4, "気体 1 mol は、0℃・1気圧で約 22.4 L を占める。", "1811年〜"],
    ["stoichiometry", "化学量論", "⚖️", "concept", 4, "反応式の係数は、物質量(mol)の比を表す。必要な量や生成量を計算できる。", "1792年 リヒター"],
    ["concentration", "モル濃度", "🧪", "concept", 4, "溶液 1 L あたりに溶けている物質量(mol/L)。", "19世紀"],
    ["titration", "滴定", "💧", "concept", 4, "濃度が分かっている溶液を少しずつ加え、中和が完了する体積から、未知の濃度を求める。", "1824年 ゲイ=リュサック"],
    ["ion", "イオン", "➕", "concept", 4, "電気を帯びた原子や原子団。電気を流すと陽極と陰極へ移動する。", "1834年 ファラデー"],
    ["ionization", "電離", "✂️", "concept", 4, "電解質は、水に溶けると陽イオンと陰イオンに分かれる。", "1884年 アレニウス"],
    ["acid_base", "酸と塩基", "⚗️", "concept", 4, "酸は水中で H⁺ を出すもの、塩基は OH⁻ を出すもの。", "1884年 アレニウス"],
    ["neutralization", "中和", "⚖️", "concept", 4, "酸の H⁺ と塩基の OH⁻ が結びついて水ができ、熱が出る。H⁺ + OH⁻ → H₂O", "19世紀"],
    ["ph", "pH", "📉", "concept", 4, "水素イオン濃度の目盛り。pH = −log[H⁺]。7が中性、小さいほど酸性、大きいほどアルカリ性。", "1909年 ゼーレンセン"],
    ["indicator", "指示薬", "🎨", "concept", 3, "液の酸性・アルカリ性によって色が変わる色素。", "17世紀 ボイル"],
    ["flame_test", "炎色反応", "🔥", "concept", 4, "金属イオンを炎に入れると、元素ごとに決まった色が出る。分光学の出発点。", "1850年代 ブンゼン"],
    // --- 酸化還元 ---
    ["oxidation_number", "酸化数", "🔢", "concept", 4, "結合の電子を電気陰性度の大きい原子に割り当てたときの、原子の電荷。酸化数が増えれば酸化、減れば還元。", "20世紀"],
    ["redox", "酸化還元反応", "🔄", "concept", 4, "酸化と還元は、必ず同時に起こる。酸化数が増える物質と、減る物質が、電子をやり取りしている。", "20世紀"],
    ["oxidizing_agent", "酸化剤", "🟥", "concept", 4, "相手を酸化し、自分は還元される物質。O₂, KMnO₄, H₂O₂ など。", ""],
    ["reducing_agent", "還元剤", "🟦", "concept", 4, "相手を還元し、自分は酸化される物質。H₂, C, Zn, Al など。", ""],
    ["electron_transfer", "電子の移動", "⚡", "concept", 4, "酸化還元の本体は電子の受け渡し。電池や電気分解は、この電子の流れを導線に取り出す、あるいは外から与えるもの。", "1897年 電子の発見以降"],
    ["half_reaction", "半反応式", "½", "concept", 4, "酸化と還元を別々に書いた式。Zn → Zn²⁺ + 2e⁻、Cu²⁺ + 2e⁻ → Cu のように、電子を含めて表す。", ""],
    // --- エネルギー ---
    ["energy_conservation", "エネルギー保存", "♾️", "concept", 4, "エネルギーは形を変えても、全体の量は変わらない。熱も仕事も同じ『エネルギー』。", "1840年代 ジュール/マイヤー/ヘルムホルツ"],
    ["enthalpy", "反応熱(エンタルピー)", "🔥", "concept", 4, "反応で出入りする熱。生成物と反応物のエネルギーの差で決まる。", "1840年 ヘス"],
    ["exothermic", "発熱反応", "♨️", "concept", 4, "反応で熱が出る。生成物のほうがエネルギーが低い。", ""],
    ["endothermic", "吸熱反応", "🧊", "concept", 4, "反応で熱を吸う。外から加熱し続けないと進まない。", ""],
    ["activation_energy", "活性化エネルギー", "⛰️", "concept", 4, "反応が始まるために越える必要のあるエネルギーの山。触媒は、この山を低くする。", "1889年 アレニウス"],
    ["hess_law", "ヘスの法則", "🧮", "concept", 4, "反応熱は、反応の経路によらず、始めと終わりの状態だけで決まる。", "1840年 ヘス"],
    ["bond_energy", "結合エネルギー", "🔗", "concept", 4, "結合を切るのに必要なエネルギー。切るのに吸収し、結合を作るときに放出する。", "20世紀"]
  );
  _D.SPECIAL_ITEMS.push("avogadro_law", "molar_mass", "mole", "molar_volume", "stoichiometry", "concentration", "titration", "ion", "ionization", "acid_base", "neutralization",
    "ph", "indicator", "flame_test", "oxidation_number", "redox", "oxidizing_agent", "reducing_agent", "electron_transfer", "half_reaction", "energy_conservation", "enthalpy",
    "exothermic", "endothermic", "activation_energy", "hess_law", "bond_energy");

  // ---- 試薬・器具の作り方 ----
  const R = (inp, out, text, o = {}) => [inp, out, text, o.c, o.ratio, o.miss, o.repeat, o.eq, o.elec];
  _D.RECIPE_ROWS.push(
    R(["fruit", "lye", "air"], ["litmus"], "植物の色素をアルカリと空気に晒すと、酸で赤、アルカリで青に変わる紫色の染料ができた。"),
    R(["benzene", "sulfuric", "naoh"], ["phenolphthalein"], "ベンゼンの誘導体を酸とアルカリで処理すると、アルカリ性で鮮やかな赤紫になる色素が得られた。"),
    R(["baryte", "hcl"], ["barium_chloride"], "重い石を塩酸で処理して、水に溶ける塩を得た。"),
    R(["pyrolusite", "lye", "chlorate"], ["potassium_permanganate"], "黒い鉱石を灰汁と塩素酸塩と融かして水に溶かすと、緑から赤紫に色が変わる溶液になった。", { c: _T(3, 4) }),
    R(["barium", "oxygen", "hcl"], ["hydrogen_peroxide"], "酸素を取り込んだバリウムを酸で処理すると、水に似た、しかし酸素の多い液体が得られた。"),
    R(["glass_flask", "silver_chloride", "voltmeter"], ["ph_meter"], "ガラス膜を隔てた2つの液の電圧差を測ると、水素イオンの濃さが読み取れた。"),
    R(["glass", "glass_flask"], ["burette"], "目盛りを刻んだ細いガラス管に、栓を付けた。液を一滴ずつ落とせる。"),
    R(["ice", "copper", "thermometer"], ["calorimeter"], "氷を詰めた銅の容器で、反応で融けた氷の量から、出た熱を量れる。")
  );
  _D.HAZ_TAGS.hydrogen_peroxide = "CR"; _D.HAZ_TAGS.potassium_permanganate = "CR"; _D.HAZ_TAGS.barium_chloride = "P";

  // ---- 追加の構造式(酸化数・イオンの計算に使う) ----
  Object.assign(_D.MOLS, {
    slaked_lime: ["[Ca+2].[OH-].[OH-]", { kind: "ionic", formula: "Ca(OH)₂" }], limestone: ["[Ca+2].[O-]C(=O)[O-]", { kind: "ionic", formula: "CaCO₃" }],
    hgo: ["[Hg+2].[O-2]", { kind: "ionic", formula: "HgO" }], lead_oxide: ["[Pb+2].[O-2]", { kind: "ionic", formula: "PbO" }], zinc_oxide: ["[Zn+2].[O-2]", { kind: "ionic", formula: "ZnO" }],
    copper_oxide: ["[Cu+2].[O-2]", { kind: "ionic", formula: "CuO" }], tin_oxide: ["[Sn+4].[O-2].[O-2]", { kind: "ionic", formula: "SnO₂" }],
    iron_oxide: ["[Fe+3].[Fe+3].[O-2].[O-2].[O-2]", { kind: "ionic", formula: "Fe₂O₃" }], alumina: ["[Al+3].[Al+3].[O-2].[O-2].[O-2]", { kind: "ionic", formula: "Al₂O₃" }],
    zinc_sulfate: ["[Zn+2].[O-]S(=O)(=O)[O-]", { kind: "ionic", formula: "ZnSO₄" }], vitriol: ["[Fe+2].[O-]S(=O)(=O)[O-]", { kind: "ionic", formula: "FeSO₄" }],
    sodium_sulfate: ["[Na+].[Na+].[O-]S(=O)(=O)[O-]", { kind: "ionic", formula: "Na₂SO₄" }], iron_sulfide: ["[Fe+2].[S-2]", { kind: "ionic", formula: "FeS" }],
    chlorate: ["[K+].[O-][Cl](=O)=O", { kind: "ionic", formula: "KClO₃" }], barium_chloride: ["[Ba+2].[Cl-].[Cl-]", { kind: "ionic", formula: "BaCl₂" }],
    potassium_permanganate: ["[K+].[O-][Mn](=O)(=O)=O", { kind: "ionic", formula: "KMnO₄" }], hydrogen_peroxide: ["OO", { polar: "折れた構造の極性分子", name: "過酸化水素" }],
    silver_chloride: ["[Ag+].[Cl-]", { kind: "ionic", formula: "AgCl" }], sand: ["O=[Si]=O", { kind: "network", formula: "SiO₂", note: "実際は Si と O が三次元の網目につながった共有結合の結晶(石英)" }],
    magnesia: ["[Mg+2].[O-2]", { kind: "ionic", formula: "MgO" }], lead_acetate: ["[Pb+2].CC(=O)[O-].CC(=O)[O-]", { kind: "ionic", formula: "Pb(CH₃COO)₂" }],
    copper_sulfate_ion: ["[Cu+2].[O-]S(=O)(=O)[O-]", { kind: "ionic" }],
  });
  delete _D.MOLS.copper_sulfate_ion;
  // 慣用の化学式で表示する
  Object.entries({ sulfuric: "H₂SO₄", nitric: "HNO₃", acetic_acid: "CH₃COOH", ammonia: "NH₃", hcl: "HCl", h2s: "H₂S", so2: "SO₂", co: "CO", co2: "CO₂", alcohol: "C₂H₅OH", urea: "CO(NH₂)₂",
    hydrogen_peroxide: "H₂O₂", methanol: "CH₃OH", glucose: "C₆H₁₂O₆", fructose: "C₆H₁₂O₆", water: "H₂O", steam: "H₂O", methane: "CH₄", ethane: "C₂H₆", ethylene: "C₂H₄",
    acetylene: "C₂H₂", benzene: "C₆H₆", hydrogen: "H₂", oxygen: "O₂", nitrogen: "N₂", chlorine: "Cl₂" }).forEach(([id, f]) => { if (_D.MOLS[id]) _D.MOLS[id][1].formula = f; });
  // 物質に対応しない化学種(反応式にだけ出る)
  _D.SPECIES = { kcl: ["[K+].[Cl-]", "塩化カリウム"] };

  // ---- 標準生成エンタルピー ΔfH° (kJ/mol, 25℃) ----
  _D.HF = {
    hydrogen: 0, oxygen: 0, nitrogen: 0, chlorine: 0, carbon: 0, sulfur: 0, mercury: 0, zinc: 0, copper: 0, lead: 0, iron: 0, sodium: 0, aluminium: 0,
    water: -285.8, steam: -241.8, co2: -393.5, co: -110.5, hgo: -90.8, limestone: -1206.9, lime: -635.1, slaked_lime: -986.1, sulfuric: -814, zinc_sulfate: -982.8,
    salt: -411.2, sodium_sulfate: -1387.1, hcl: -92.3, copper_oxide: -157.3, lead_oxide: -217.3, copper_sulfate: -771.4, vitriol: -928.4, iron_oxide: -824.2,
    alumina: -1675.7, ammonia: -45.9, so2: -296.8, methane: -74.8, ethylene: 52.4, ethane: -84.7, acetylene: 226.7, benzene: 49, carbide: -59.8, chlorate: -397.7,
    kcl: -436.7, naoh: -425.6, hydrogen_peroxide: -187.8, glucose: -1273.3, alcohol: -277.6, h2s: -20.6, calcium_chloride: -795.4,
  };

  // ---- 化学反応式 ----
  // L / R: [[係数, 物質id], ...]  rec: 対応するレシピの材料  tags: 反応の種類  cat: 触媒を使う  dh: 反応熱の直接指定(kJ, 水溶液など)
  _D.EQUATIONS = [
    { id: "water_syn", name: "水の合成", rec: ["hydrogen", "oxygen", "fire"], L: [[2, "hydrogen"], [1, "oxygen"]], R: [[2, "water"]], tags: ["化合", "燃焼"] },
    { id: "coal_burn", name: "炭の燃焼", rec: ["charcoal", "air", "fire"], L: [[1, "carbon"], [1, "oxygen"]], R: [[1, "co2"]], tags: ["化合", "燃焼"] },
    { id: "methane_burn", name: "メタンの燃焼", rec: null, need: "methane", L: [[1, "methane"], [2, "oxygen"]], R: [[1, "co2"], [2, "water"]], tags: ["燃焼"] },
    { id: "sulfur_burn", name: "硫黄の燃焼", rec: ["sulfur", "air", "fire"], L: [[1, "sulfur"], [1, "oxygen"]], R: [[1, "so2"]], tags: ["化合", "燃焼"] },
    { id: "hg_ox", name: "水銀の酸化", rec: ["mercury", "air", "fire"], L: [[2, "mercury"], [1, "oxygen"]], R: [[2, "hgo"]], tags: ["化合"] },
    { id: "hgo_dec", name: "酸化水銀の熱分解(酸素の発見)", rec: ["hgo", "fire"], L: [[2, "hgo"]], R: [[2, "mercury"], [1, "oxygen"]], tags: ["分解"] },
    { id: "cu_ox", name: "銅の酸化", rec: ["copper", "air", "fire"], L: [[2, "copper"], [1, "oxygen"]], R: [[2, "copper_oxide"]], tags: ["化合"] },
    { id: "rust", name: "鉄の錆", rec: ["iron", "water", "air"], L: [[4, "iron"], [3, "oxygen"]], R: [[2, "iron_oxide"]], tags: ["化合"] },
    { id: "caco3_dec", name: "石灰石の熱分解", rec: ["limestone", "fire"], L: [[1, "limestone"]], R: [[1, "lime"], [1, "co2"]], tags: ["分解"] },
    { id: "lime_slake", name: "生石灰に水", rec: ["lime", "water"], L: [[1, "lime"], [1, "water"]], R: [[1, "slaked_lime"]], tags: ["化合"] },
    { id: "zn_acid", name: "亜鉛と硫酸(水素の発生)", rec: ["zinc", "sulfuric"], L: [[1, "zinc"], [1, "sulfuric"]], R: [[1, "zinc_sulfate"], [1, "hydrogen"]], tags: ["置換"] },
    { id: "nacl_acid", name: "塩と硫酸(塩酸の製法)", rec: ["salt", "sulfuric"], L: [[2, "salt"], [1, "sulfuric"]], R: [[1, "sodium_sulfate"], [2, "hcl"]], tags: ["複分解"] },
    { id: "cuo_h2", name: "酸化銅の水素還元", rec: ["copper_oxide", "hydrogen", "fire"], L: [[1, "copper_oxide"], [1, "hydrogen"]], R: [[1, "copper"], [1, "water"]], tags: ["還元"] },
    { id: "pbo_h2", name: "酸化鉛の水素還元", rec: ["lead_oxide", "hydrogen", "fire"], L: [[1, "lead_oxide"], [1, "hydrogen"]], R: [[1, "lead"], [1, "water"]], tags: ["還元"] },
    { id: "cement", name: "硫酸銅と鉄(セメンテーション)", rec: ["copper_sulfate", "iron"], L: [[1, "copper_sulfate"], [1, "iron"]], R: [[1, "vitriol"], [1, "copper"]], tags: ["置換"] },
    { id: "blast", name: "高炉での鉄の還元", rec: ["iron_ore", "co", "fire"], L: [[1, "iron_oxide"], [3, "co"]], R: [[2, "iron"], [3, "co2"]], tags: ["還元"] },
    { id: "thermite", name: "テルミット反応", rec: ["iron_ore", "aluminium", "fire"], L: [[1, "iron_oxide"], [2, "aluminium"]], R: [[1, "alumina"], [2, "iron"]], tags: ["還元", "金属熱還元"] },
    { id: "water_elec", name: "水の電気分解", rec: ["electricity", "water"], L: [[2, "water"]], R: [[2, "hydrogen"], [1, "oxygen"]], tags: ["分解", "電気分解"] },
    { id: "nacl_elec", name: "融解した塩の電気分解", rec: ["salt", "electricity", "fire"], L: [[2, "salt"]], R: [[2, "sodium"], [1, "chlorine"]], tags: ["分解", "電気分解"] },
    { id: "alumina_elec", name: "アルミナの電解(ホール・エルー法)", rec: ["alumina", "electricity", "fire"], L: [[2, "alumina"]], R: [[4, "aluminium"], [3, "oxygen"]], tags: ["分解", "電気分解"] },
    { id: "haber", name: "アンモニアの合成(ハーバー法)", rec: ["hydrogen", "nitrogen", "iron"], L: [[1, "nitrogen"], [3, "hydrogen"]], R: [[2, "ammonia"]], tags: ["化合"], cat: true },
    { id: "sabatier", name: "メタンの合成(サバティエ反応)", rec: ["co", "hydrogen", "nickel"], L: [[1, "co"], [3, "hydrogen"]], R: [[1, "methane"], [1, "water"]], tags: ["還元"], cat: true },
    { id: "hydrogenation", name: "エチレンの水素付加", rec: ["ethylene", "hydrogen", "nickel"], L: [[1, "ethylene"], [1, "hydrogen"]], R: [[1, "ethane"]], tags: ["付加"], cat: true },
    { id: "benzene_syn", name: "アセチレンからベンゼン", rec: ["acetylene", "fire"], L: [[3, "acetylene"]], R: [[1, "benzene"]], tags: ["付加"] },
    { id: "carbide_water", name: "カーバイドと水", rec: ["carbide", "water"], L: [[1, "carbide"], [2, "water"]], R: [[1, "acetylene"], [1, "slaked_lime"]], tags: ["加水分解"] },
    { id: "chlorate_dec", name: "塩素酸カリウムの分解(酸素の製法)", rec: ["chlorate", "pyrolusite", "fire"], L: [[2, "chlorate"]], R: [[2, "kcl"], [3, "oxygen"]], tags: ["分解"], cat: true },
    { id: "na_water", name: "ナトリウムと水", rec: ["sodium", "water"], L: [[2, "sodium"], [2, "water"]], R: [[2, "naoh"], [1, "hydrogen"]], tags: ["置換"] },
    { id: "limestone_acid", name: "石灰石と塩酸", rec: ["limestone", "hcl"], L: [[1, "limestone"], [2, "hcl"]], R: [[1, "calcium_chloride"], [1, "water"], [1, "co2"]], tags: ["複分解"] },
    { id: "claus", name: "二酸化硫黄と硫化水素", rec: ["so2", "h2s"], L: [[1, "so2"], [2, "h2s"]], R: [[3, "sulfur"], [2, "water"]], tags: ["酸化還元"] },
    { id: "neutral", name: "塩酸と水酸化ナトリウム(中和)", rec: null, need: "neutralization", L: [[1, "hcl"], [1, "naoh"]], R: [[1, "salt"], [1, "water"]], tags: ["中和"], dh: -57.3, aq: true },
    { id: "h2o2_dec", name: "過酸化水素の分解", rec: null, need: "hydrogen_peroxide", L: [[2, "hydrogen_peroxide"]], R: [[2, "water"], [1, "oxygen"]], tags: ["分解"], cat: true },
    { id: "glucose_burn", name: "グルコースの燃焼(呼吸)", rec: null, need: "glucose", L: [[1, "glucose"], [6, "oxygen"]], R: [[6, "co2"], [6, "water"]], tags: ["燃焼"] },
    { id: "ferment", name: "アルコール発酵", rec: null, need: "glucose", L: [[1, "glucose"]], R: [[2, "alcohol"], [2, "co2"]], tags: ["分解"] },
  ];

  // ---- 化学種の情報(式・質量・酸化数) ----
  const ELEM_ITEMS = {};
  _D.ITEM_ROWS.forEach((r) => { if (r[3] === "element" && r[7]) ELEM_ITEMS[r[0]] = r[7]; });
  const ALIAS = { charcoal: "carbon" };
  _D.speciesInfo = function (id) {
    id = ALIAS[id] || id;
    let name = null, smi = null, opt = {};
    if (_D.SPECIES[id]) { smi = _D.SPECIES[id][0]; name = _D.SPECIES[id][1]; }
    else if (_D.MOLS[id]) { smi = _D.MOLS[id][0]; opt = _D.MOLS[id][1]; }
    if (smi) {
      const m = MV.parse(smi), prof = MV.oxProfile(m), oxArr = MV.oxNumbers(m), ox = {};
      m.atoms.forEach((a, i) => { (ox[a.el] = ox[a.el] || []).push(oxArr[i]); if (a.hs) for (let k = 0; k < a.hs; k++) (ox.H = ox.H || []).push((MV.EN[a.el] || 2) < MV.EN.H ? -1 : 1); });
      return { id, name, formula: opt.formula || MV.formulaOf(m), mass: MV.massOf(m), prof, ox, comps: MV.components(m), mol: m };
    }
    const sym = ELEM_ITEMS[id];
    if (sym) return { id, name, formula: sym, mass: MV.MASS[sym], prof: { [sym]: { n: 1, sum: 0 } }, ox: { [sym]: [0] }, comps: [], mol: null };
    return null;
  };

  // ---- 電離(イオンに分かれる) ----
  _D.IONIZE = {
    hcl: { eq: "HCl → H⁺ + Cl⁻", power: "強酸(ほぼ完全に電離)" }, sulfuric: { eq: "H₂SO₄ → 2H⁺ + SO₄²⁻", power: "強酸" }, nitric: { eq: "HNO₃ → H⁺ + NO₃⁻", power: "強酸" },
    acetic_acid: { eq: "CH₃COOH ⇌ H⁺ + CH₃COO⁻", power: "弱酸(一部だけ電離)" }, h2s: { eq: "H₂S ⇌ H⁺ + HS⁻", power: "弱酸" }, co2: { eq: "CO₂ + H₂O ⇌ H⁺ + HCO₃⁻", power: "弱酸(炭酸)" },
    ammonia: { eq: "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻", power: "弱塩基(一部だけ電離)" }, so2: { eq: "SO₂ + H₂O ⇌ H⁺ + HSO₃⁻", power: "弱酸" },
  };
  _D.ION_INFO = {
    "H⁺": ["水素イオン", "無色", ""], "OH⁻": ["水酸化物イオン", "無色", ""], "Na⁺": ["ナトリウムイオン", "無色", "黄色"], "K⁺": ["カリウムイオン", "無色", "赤紫色"], "Li⁺": ["リチウムイオン", "無色", "赤色"],
    "Ca²⁺": ["カルシウムイオン", "無色", "橙赤色"], "Sr²⁺": ["ストロンチウムイオン", "無色", "深赤色"], "Ba²⁺": ["バリウムイオン", "無色", "黄緑色"], "Mg²⁺": ["マグネシウムイオン", "無色", "(なし)"],
    "Cu²⁺": ["銅(II)イオン", "青色", "青緑色"], "Fe²⁺": ["鉄(II)イオン", "淡緑色", ""], "Fe³⁺": ["鉄(III)イオン", "黄褐色", ""], "Zn²⁺": ["亜鉛イオン", "無色", ""],
    "Ag⁺": ["銀イオン", "無色", ""], "Pb²⁺": ["鉛(II)イオン", "無色", ""], "Al³⁺": ["アルミニウムイオン", "無色", ""], "NH₄⁺": ["アンモニウムイオン", "無色", ""],
    "Cl⁻": ["塩化物イオン", "無色", ""], "SO₄²⁻": ["硫酸イオン", "無色", ""], "NO₃⁻": ["硝酸イオン", "無色", ""], "CO₃²⁻": ["炭酸イオン", "無色", ""],
    "CH₃COO⁻": ["酢酸イオン", "無色", ""], "MnO₄⁻": ["過マンガン酸イオン", "赤紫色", ""], "ClO₃⁻": ["塩素酸イオン", "無色", ""], "S²⁻": ["硫化物イオン", "無色", ""], "HCO₃⁻": ["炭酸水素イオン", "無色", ""],
  };
  // 沈殿の表: 陽イオン × 陰イオン  (s=溶ける)
  _D.SOLUBILITY = {
    cols: ["Cl⁻", "SO₄²⁻", "CO₃²⁻", "OH⁻", "S²⁻"],
    rows: [
      ["Ag⁺", ["白色沈殿", "微溶", "白〜淡黄沈殿", "褐色沈殿", "黒色沈殿"]], ["Ba²⁺", ["s", "白色沈殿", "白色沈殿", "s", "s"]], ["Ca²⁺", ["s", "微溶", "白色沈殿", "微溶", "s"]],
      ["Cu²⁺", ["s", "s", "青緑沈殿", "青白色沈殿", "黒色沈殿"]], ["Fe³⁺", ["s", "s", "赤褐色沈殿", "赤褐色沈殿", "黒色沈殿"]], ["Pb²⁺", ["白色沈殿", "白色沈殿", "白色沈殿", "白色沈殿", "黒色沈殿"]],
      ["Zn²⁺", ["s", "s", "白色沈殿", "白色沈殿", "白色沈殿"]], ["Na⁺ K⁺ NH₄⁺", ["s", "s", "s", "s", "s"]],
    ],
  };
  _D.FLAME = { "Na⁺": "黄色", "K⁺": "赤紫色", "Li⁺": "赤色", "Ca²⁺": "橙赤色", "Sr²⁺": "深赤色", "Ba²⁺": "黄緑色", "Cu²⁺": "青緑色" };
  // 分析の試料: pH(約0.1mol/L)、含まれるイオン、還元剤か(red)、CO₂を出すか
  _D.PROPS = {
    water: { ph: 7 }, hcl: { ph: 1, cat: ["H⁺"], an: ["Cl⁻"], acid: true }, sulfuric: { ph: 0.7, cat: ["H⁺"], an: ["SO₄²⁻"], acid: true }, nitric: { ph: 1, cat: ["H⁺"], an: ["NO₃⁻"], acid: true },
    acetic_acid: { ph: 2.9, cat: ["H⁺"], an: ["CH₃COO⁻"], acid: true }, naoh: { ph: 13, cat: ["Na⁺"], an: ["OH⁻"] }, koh: { ph: 13, cat: ["K⁺"], an: ["OH⁻"] },
    lye: { ph: 11.6, cat: ["K⁺"], an: ["CO₃²⁻"] }, soda_ash: { ph: 11.6, cat: ["Na⁺"], an: ["CO₃²⁻"] }, slaked_lime: { ph: 12.4, cat: ["Ca²⁺"], an: ["OH⁻"] },
    ammonia: { ph: 11.1, cat: ["NH₄⁺"], an: ["OH⁻"] }, ammonium_chloride: { ph: 5.1, cat: ["NH₄⁺"], an: ["Cl⁻"] }, ammonium_nitrate: { ph: 5.4, cat: ["NH₄⁺"], an: ["NO₃⁻"] },
    salt: { ph: 7, cat: ["Na⁺"], an: ["Cl⁻"] }, calcium_chloride: { ph: 7, cat: ["Ca²⁺"], an: ["Cl⁻"] }, magnesium_chloride: { ph: 6.5, cat: ["Mg²⁺"], an: ["Cl⁻"] },
    sodium_sulfate: { ph: 7, cat: ["Na⁺"], an: ["SO₄²⁻"] }, copper_sulfate: { ph: 4, cat: ["Cu²⁺"], an: ["SO₄²⁻"] }, zinc_sulfate: { ph: 5.5, cat: ["Zn²⁺"], an: ["SO₄²⁻"] },
    vitriol: { ph: 4.5, cat: ["Fe²⁺"], an: ["SO₄²⁻"], red: true }, silver_nitrate: { ph: 5.5, cat: ["Ag⁺"], an: ["NO₃⁻"] }, alum: { ph: 3.5, cat: ["K⁺", "Al³⁺"], an: ["SO₄²⁻"] },
    lead_acetate: { ph: 5.5, cat: ["Pb²⁺"], an: ["CH₃COO⁻"] }, barium_chloride: { ph: 7, cat: ["Ba²⁺"], an: ["Cl⁻"] }, potassium_permanganate: { ph: 7, cat: ["K⁺"], an: ["MnO₄⁻"], ox: true },
    hydrogen_peroxide: { ph: 6.5, ox: true, red: true }, chlorate: { ph: 7, cat: ["K⁺"], an: ["ClO₃⁻"], ox: true },
    co2: { ph: 5.6, an: ["HCO₃⁻"], co2: true, acid: true }, so2: { ph: 3, red: true, acid: true }, h2s: { ph: 4.5, an: ["S²⁻"], red: true, acid: true },
    limestone: { solid: true, cat: ["Ca²⁺"], an: ["CO₃²⁻"] }, iron_sulfide: { solid: true, cat: ["Fe²⁺"], an: ["S²⁻"] },
    alcohol: { ph: 7 }, glucose: { ph: 7, red: true }, urea: { ph: 7 }, sodium: { solid: true, cat: ["Na⁺"], metal: true }, potassium: { solid: true, cat: ["K⁺"], metal: true },
    lithium: { solid: true, cat: ["Li⁺"], metal: true }, calcium: { solid: true, cat: ["Ca²⁺"], metal: true }, strontium: { solid: true, cat: ["Sr²⁺"], metal: true },
    barium: { solid: true, cat: ["Ba²⁺"], metal: true }, copper: { solid: true, cat: ["Cu²⁺"], metal: true }, zinc: { solid: true, metal: true }, iron: { solid: true, metal: true },
    magnesium: { solid: true, cat: ["Mg²⁺"], metal: true }, aluminium: { solid: true, metal: true },
  };
  // 試薬の種類
  _D.REAGENTS = {
    litmus: "litmus", phenolphthalein: "php", ph_meter: "ph", silver_nitrate: "ag", barium_chloride: "ba", slaked_lime: "limewater", naoh: "alkali", lead_acetate: "pb",
    potassium_permanganate: "mno4", hcl: "acid", sulfuric: "acid", nitric: "acid", hydrogen_peroxide: "h2o2", bunsen: "flame",
  };

  // ---- 概念の自動付与 ----
  _D.INSIGHTS.push(
    { id: "avogadro_law", need: ["atom", "water_compound", "hydrogen", "oxygen"] },
    { id: "molar_mass", need: ["atom", "balance", "periodic"] },
    { id: "mole", need: ["avogadro_law", "molar_mass"] },
    { id: "molar_volume", need: ["mole", "co2", "hydrogen"] },
    { id: "stoichiometry", need: ["mole", "conservation"] },
    { id: "concentration", need: ["mole", "hcl", "naoh"] },
    { id: "ion", need: ["electrolysis", "atom"] },
    { id: "ionization", need: ["ion", "electrolyte"] },
    { id: "acid_base", need: ["hcl", "naoh", "indicator"] },
    { id: "ph", need: ["ionization", "acid_base", "indicator"] },
    { id: "oxidation_number", need: ["oxidation", "reduction", "atom", "valence"] },
    { id: "redox", need: ["oxidation_number"] },
    { id: "oxidizing_agent", need: ["redox"] },
    { id: "reducing_agent", need: ["redox"] },
    { id: "electron_transfer", need: ["redox", "galvanic_cell"] },
    { id: "half_reaction", need: ["electron_transfer", "electrolysis"] },
    { id: "energy_conservation", need: ["conservation", "combustion"] },
    { id: "enthalpy", need: ["energy_conservation", "calorimeter"] },
    { id: "activation_energy", need: ["exothermic", "catalyst"] },
    { id: "bond_energy", need: ["covalent_bond", "enthalpy"] },
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_dyn.js ---- */
// 溶解度・化学平衡・反応速度: 数値データと概念
(function (_T, _rowOf, _D) {
  _D.ITEM_ROWS.push(
    // --- 溶解度 ---
    ["solubility", "溶解度", "🧂", "concept", 4, "水100gに溶ける物質の最大量。物質ごとに決まっていて、温度で変わる。", "19世紀"],
    ["saturated_solution", "飽和溶液", "🫗", "concept", 4, "これ以上溶けない限度まで溶かした溶液。これ以上入れると、溶け残る。", ""],
    ["recrystallization", "再結晶", "💎", "concept", 4, "高温で溶かして冷やすと、溶解度の差だけ結晶が出る。不純物を取り除いて、純粋な結晶が得られる。", "古代〜"],
    ["henry_law", "ヘンリーの法則", "🥤", "concept", 4, "気体の溶解度は、圧力に比例する。温度が上がると、気体は溶けにくくなる。炭酸飲料は、圧力を抜くと泡が出る。", "1803年 ヘンリー"],
    ["ksp", "溶解度積", "✖️", "concept", 4, "溶けにくい塩では、イオン濃度の積が一定の値(Ksp)を超えると沈殿する。", "1889年 ネルンスト"],
    ["common_ion_effect", "共通イオン効果", "➕", "concept", 4, "同じイオンを含む物質を加えると、溶けにくい塩はさらに溶けにくくなる。", "1889年 ネルンスト"],
    // --- 平衡 ---
    ["reversible_reaction", "可逆反応", "⇌", "concept", 4, "反応は一方向だけでなく、逆向きにも進む。同じ条件で、行ったり来たりを繰り返す。", "1850年代 ベルトロ/サン=ジル"],
    ["equilibrium", "化学平衡", "⚖️", "concept", 4, "正反応と逆反応の速さが等しくなり、見かけ上、変化が止まった状態。", "1864年 グルベルグ/ヴォーゲ"],
    ["equilibrium_constant", "平衡定数", "𝐾", "concept", 4, "平衡のとき、生成物と反応物の濃度(または分圧)の比は、温度が同じなら一定の値 K になる。", "1864年 質量作用の法則"],
    ["le_chatelier", "ル・シャトリエの原理", "🪢", "concept", 4, "平衡にある系に変化を与えると、その変化を打ち消す向きに平衡が移動する。", "1884年 ル・シャトリエ"],
    ["ionization_degree", "電離度", "α", "concept", 4, "電解質のうち、イオンに分かれたものの割合。弱酸では、薄めるほど大きくなる。", "1888年 オストワルト"],
    // --- 反応速度 ---
    ["reaction_rate", "反応速度", "⏱️", "concept", 4, "単位時間あたりの、物質の濃度の変化。反応によって速さは大きく違う。", "1850年 ウィルヘルミー"],
    ["rate_law", "反応次数", "📈", "concept", 4, "反応速度は、反応物の濃度の何乗かに比例する。その指数が反応次数。", "1884年 ファント・ホッフ"],
    ["collision_theory", "衝突理論", "💥", "concept", 4, "分子が衝突し、しかも十分なエネルギーを持つときだけ反応する。濃度や表面積が大きいと、衝突が増える。", "1916年 ルイス"],
    ["arrhenius", "アレニウスの式", "🌡️", "concept", 4, "速度定数は、k = A·exp(−Ea/RT)。温度が10℃上がると、反応は約2〜3倍速くなる。", "1889年 アレニウス"],
    ["half_life", "半減期", "⌛", "concept", 4, "物質が半分になるまでの時間。一次反応では、濃度によらず一定。放射性元素の崩壊では、温度にも依らない。", "1907年 ラザフォード"]
  );
  _D.SPECIAL_ITEMS.push("solubility", "saturated_solution", "recrystallization", "henry_law", "ksp", "common_ion_effect", "reversible_reaction", "equilibrium", "equilibrium_constant",
    "le_chatelier", "ionization_degree", "reaction_rate", "rate_law", "collision_theory", "arrhenius", "half_life");
  _D.INSIGHTS.push(
    { id: "solubility", need: ["precipitation", "thermometer"] },
    { id: "reversible_reaction", need: ["ammonia", "nitrogen", "hydrogen"] },
    { id: "reaction_rate", need: ["exothermic", "thermometer"] },
  );

  // ---- 溶解度 (g / 水100g) ----
  _D.SOLUB_T = [0, 20, 40, 60, 80, 100];
  _D.SOLUB = {
    salt: { S: [35.7, 35.9, 36.4, 37.1, 38.0, 39.2], note: "温度によってほとんど変わらない。だから、冷やしても食塩はほとんど出てこない。(海水を煮詰める製塩の理由)" },
    saltpeter: { S: [13.3, 31.6, 63.9, 110, 169, 246], note: "温度で大きく変わる。熱い水に溶かして冷やすと、たくさんの結晶が出る。" },
    copper_sulfate: { S: [14.3, 20.7, 28.5, 40.0, 55.0, 75.4], note: "温度とともに増える。冷やすと青い結晶が出る。" },
    ammonium_chloride: { S: [29.4, 37.2, 45.8, 55.3, 65.6, 77.3], note: "温度とともに、なだらかに増える。" },
    sodium_sulfate: { S: [4.5, 19.5, 48.8, 45.3, 43.7, 42.5], note: "約32℃で最大になり、それより高温では逆に減る。(芒硝の特異な曲線)" },
    slaked_lime: { S: [0.185, 0.165, 0.141, 0.116, 0.094, 0.077], note: "温度が上がると、逆に溶けにくくなる。水酸化カルシウムは、冷水のほうがよく溶ける。" },
    soda_ash: { S: [7.0, 21.5, 48.8, 46.4, 45.1, 44.7], note: "約35℃で最大になる。" },
    chlorate: { S: [3.3, 7.3, 14.0, 24.5, 38.5, 57.0], note: "低温では溶けにくく、高温でよく溶ける。冷やすと結晶が出る。" },
    silver_nitrate: { S: [122, 216, 311, 440, 585, 733], note: "非常によく溶け、温度でさらに大きく増える。" },
    zinc_sulfate: { S: [41.6, 53.8, 70.5, 75.4, 71.1, 60.5], note: "約60℃で最大になり、それより高温で減る。" },
  };
  // 気体の溶解度 (g / 水100g, 1気圧)
  _D.GAS_SOL_T = [0, 20, 40, 60];
  _D.GAS_SOL = {
    co2: { S: [0.335, 0.169, 0.097, 0.058], name: "二酸化炭素", note: "炭酸飲料は、圧力をかけて溶かしてある。栓を開けて圧力が下がると、泡になって出てくる。" },
    oxygen: { S: [0.007, 0.0043, 0.0031, 0.0023], name: "酸素", note: "水に溶ける量はごくわずか。水温が上がると、魚が息苦しくなる。" },
    ammonia: { S: [87.5, 52.0, 31.0, 17.0], name: "アンモニア", note: "水に非常によく溶ける気体。水と反応してイオンになる。" },
    hcl: { S: [82.3, 72.1, 63.3, 56.1], name: "塩化水素", note: "水に非常によく溶け、塩酸になる。" },
  };
  // 溶解度積: [名前, Ksp, 陽イオンの数a, 陰イオンの数b, モル質量, 陽イオン, 陰イオン]
  _D.KSP = [
    ["AgCl", 1.8e-10, 1, 1, 143.32, "Ag⁺", "Cl⁻"], ["AgBr", 5.4e-13, 1, 1, 187.77, "Ag⁺", "Br⁻"], ["AgI", 8.5e-17, 1, 1, 234.77, "Ag⁺", "I⁻"],
    ["BaSO₄", 1.1e-10, 1, 1, 233.39, "Ba²⁺", "SO₄²⁻"], ["CaCO₃", 3.3e-9, 1, 1, 100.09, "Ca²⁺", "CO₃²⁻"], ["PbSO₄", 2.5e-8, 1, 1, 303.26, "Pb²⁺", "SO₄²⁻"],
    ["CaSO₄", 4.9e-5, 1, 1, 136.14, "Ca²⁺", "SO₄²⁻"], ["PbCl₂", 1.7e-5, 1, 2, 278.1, "Pb²⁺", "Cl⁻"], ["Ca(OH)₂", 5.5e-6, 1, 2, 74.09, "Ca²⁺", "OH⁻"],
    ["Mg(OH)₂", 5.6e-12, 1, 2, 58.32, "Mg²⁺", "OH⁻"],
  ];

  // ---- 化学平衡 ----
  // sp: [化学種名, 係数ν(生成物+/反応物−), 気体か]  dG: 標準ギブズエネルギー変化(kJ), dH: 反応熱(kJ)  K298 = exp(-dG/RT)
  _D.EQUILIBRIA = [
    { id: "haber", name: "アンモニアの合成(ハーバー法)", eq: "N₂ + 3H₂ ⇌ 2NH₃", sp: [["N₂", -1], ["H₂", -3], ["NH₃", 2]], n0: [1, 3, 0], dG: -32.8, dH: -109, Tref: 773, Kref: 1.45e-5, T: [300, 1000], note: "低温・高圧ほど NH₃ が多いが、低温では反応が遅い。ハーバーは、鉄触媒と約450℃・200気圧で折り合いをつけた。(500℃での実測 Kp = 1.45×10⁻⁵ を基準にした値)", cat: true },
    { id: "no2", name: "二酸化窒素と四酸化二窒素", eq: "2NO₂ ⇌ N₂O₄", sp: [["NO₂", -2], ["N₂O₄", 1]], n0: [2, 0], dG: -4.8, dH: -57.2, T: [250, 450], colors: ["#b0602a", "#eef2f8"], note: "褐色の NO₂ は、冷やすと無色の N₂O₄ に変わり、温めると褐色が濃くなる。" },
    { id: "hi", name: "ヨウ化水素の生成", eq: "H₂ + I₂ ⇌ 2HI", sp: [["H₂", -1], ["I₂", -1], ["HI", 2]], n0: [1, 1, 0], dG: -15.9, dH: -9.4, T: [500, 1000], note: "気体の分子数が変わらないので、圧力を変えても平衡は動かない。" },
    { id: "so3", name: "三酸化硫黄の生成(接触法)", eq: "2SO₂ + O₂ ⇌ 2SO₃", sp: [["SO₂", -2], ["O₂", -1], ["SO₃", 2]], n0: [2, 1, 0], dG: -142, dH: -198, T: [500, 1000], note: "硫酸の工業製法。発熱反応なので低温が有利だが、遅いので、触媒(白金/酸化バナジウム)と約450℃で行う。", cat: true },
  ];
  _D.WEAK_ACIDS = [
    { id: "acetic", name: "酢酸 CH₃COOH ⇌ H⁺ + CH₃COO⁻", Ka: 1.8e-5, salt: "酢酸ナトリウム(CH₃COO⁻を供給)" },
    { id: "ammonia", name: "アンモニア NH₃ + H₂O ⇌ NH₄⁺ + OH⁻", Ka: 1.8e-5, base: true, salt: "塩化アンモニウム(NH₄⁺を供給)" },
  ];

  // ---- 反応速度 ----
  // order: 反応次数  Ea: kJ/mol  k298: 25℃での速度定数  T:[最低℃, 最高℃]
  _D.KINETICS = [
    { id: "h2o2", name: "過酸化水素の分解  2H₂O₂ → 2H₂O + O₂", order: 1, Ea: 75, k298: 2e-8, T: [0, 80], catalyst: { name: "二酸化マンガン", Ea: 50 }, note: "触媒がないと、過酸化水素は数年かけて分解する。二酸化マンガンを少し加えると、数十分で泡立つ。触媒は、活性化エネルギーを下げる。" },
    { id: "n2o5", name: "五酸化二窒素の分解  2N₂O₅ → 4NO₂ + O₂", order: 1, Ea: 103, k298: 3.4e-5, T: [0, 80], note: "典型的な一次反応。半減期は濃度によらず一定。温度で、半減期が大きく変わる。" },
    { id: "hi", name: "ヨウ化水素の分解  2HI → H₂ + I₂", order: 2, Ea: 183, k298: 4.7e-22, T: [300, 700], note: "二次反応。半減期は、初期濃度が高いほど短い(1/(k·C₀))。" },
    { id: "caco3", name: "石灰石と塩酸(固体の表面積)  CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂", order: 1, Ea: 30, k298: 1e-3, T: [0, 60], powder: 20, note: "塊より粉末のほうが、表面積が大きく、衝突が増えるので反応が速い。" },
  ];
  // 放射性崩壊の半減期 (秒)
  _D.DECAY = [
    { id: "rn", name: "ラドン-222", t12: 3.82 * 86400 }, { id: "i131", name: "ヨウ素-131", t12: 8.02 * 86400 }, { id: "po210", name: "ポロニウム-210", t12: 138.4 * 86400 },
    { id: "ra", name: "ラジウム-226", t12: 1600 * 3.156e7 }, { id: "c14", name: "炭素-14", t12: 5730 * 3.156e7 }, { id: "u238", name: "ウラン-238", t12: 4.468e9 * 3.156e7 },
  ];
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_yield.js ---- */
// 実験の収率: 化学平衡と反応速度で、成功・不成功と収量が決まる
(function (_T, _rowOf, _D) {
  const R = 8.314;
  // ---- 高圧装置と、収率・反応式の概念 ----
  _D.ITEM_ROWS.push(
    ["compressor", "圧縮機", "🗜️", "tool", 3, "蒸気機関で動くピストンで、気体を何十気圧にも圧縮する。工業的な高圧反応の前提になった。", "1895年 リンデ"],
    ["high_pressure_reactor", "高圧反応装置", "🏗️", "tool", 4, "数百気圧と数百℃に耐える鋼鉄の反応容器。水素に侵されにくい内張りを持つ。", "1910年 ボッシュ"],
    ["yield", "収率", "📊", "concept", 4, "理論上できる量のうち、実際に得られた割合。平衡や反応速度の条件で、大きく変わる。", "化学工業の基本"],
    ["chemical_equation", "化学反応式", "✍️", "concept", 4, "反応を、物質の式と係数で表す。左右で原子の種類と数が等しくなるように、係数を決める。", "1814年 ベルセリウス"]
  );
  _D.SPECIAL_ITEMS.push("yield", "chemical_equation");
  _D.RECIPE_ROWS.push(
    [["steam_engine", "pressure_vessel", "copper"], ["compressor"], "蒸気機関でピストンを往復させると、容器の中の気体が、ぎゅっと圧縮された。"],
    [["compressor", "iron", "furnace"], ["high_pressure_reactor"], "炉で鍛えた厚い鋼の容器に、圧縮機をつなぐと、百気圧を超える高圧に耐えた。"]
  );
  // 圧力の段階(atm)。装置を持つと選べる
  _D.PRESS_LEVELS = [{ p: 1, need: null }, { p: 10, need: "pressure_vessel" }, { p: 100, need: "compressor" }, { p: 300, need: "high_pressure_reactor" }];

  // ---- 平衡の追加: サバティエ反応 ----
  _D.EQUILIBRIA.push({ id: "sabatier", name: "メタンの合成(サバティエ反応)", eq: "CO + 3H₂ ⇌ CH₄ + H₂O", sp: [["CO", -1], ["H₂", -3], ["CH₄", 1], ["H₂O", 1]], n0: [1, 3, 0, 0], dG: -142.2, dH: -206.1, T: [400, 1100],
    note: "発熱で、気体の分子数が4から2に減る反応。低温・高圧ほど有利だが、ニッケル触媒が働く300〜400℃ほどが実用的。", cat: true });

  // ---- 平衡の解法(圧力・温度から、反応の進み ξ を求める) ----
  _D.solveEq = function (rx, TK, P, n) {
    const nu = rx.sp.map((s) => s[1]), dn = nu.reduce((p, q) => p + q, 0);
    const Tr = rx.Tref || 298.15, lnK = (rx.Kref ? Math.log(rx.Kref) : -rx.dG * 1000 / (R * Tr)) - (rx.dH * 1000 / R) * (1 / TK - 1 / Tr);
    let lo = -Infinity, hi = Infinity;
    nu.forEach((v, i) => { if (v > 0) lo = Math.max(lo, -n[i] / v); else hi = Math.min(hi, n[i] / -v); });
    if (!isFinite(lo)) lo = -1e3; if (!isFinite(hi)) hi = 1e3;
    const f = (x) => { let tot = 0; const ns = n.map((q, i) => { const v = Math.max(q + nu[i] * x, 1e-300); tot += v; return v; }); let s = dn * Math.log(P); nu.forEach((v, i) => { s += v * Math.log(ns[i] / tot); }); return s - lnK; };
    for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
    const x = (lo + hi) / 2, xmax = Math.min(...nu.map((v, i) => (v < 0 ? n[i] / -v : Infinity)));
    return { x, xmax, frac: x / xmax, K: Math.exp(lnK), dn };
  };

  // ---- 収率モデル(レシピの材料キー → 平衡/反応速度) ----
  // kind=eq: 平衡(ξ)に、触媒つき反応速度が近づく度合いを掛ける。k673: 673 K での速度定数, Ea: kJ/mol, tRun: 実験の時間(秒)
  _D.YIELDS = {
    "hydrogen+iron+nitrogen": { kind: "eq", rx: "haber", Ea: 100, k673: 6e-4, tRun: 3600, threshold: 0.02, what: "アンモニア" },
    "air+hydrogen+iron": { kind: "eq", rx: "haber", Ea: 100, k673: 6e-4, tRun: 3600, threshold: 0.02, what: "アンモニア" },
    "co+hydrogen+nickel": { kind: "eq", rx: "sabatier", Ea: 80, k673: 1e-3, tRun: 3600, threshold: 0.05, what: "メタン" },
    "fire+limestone": { kind: "dec", threshold: 0.05, what: "生石灰" },
  };
  // 収率を計算する。戻り値 { y(0〜1), eq, approach, threshold, why }
  _D.yieldOf = function (key, TC, P, sealed) {
    const m = _D.YIELDS[key]; if (!m) return null;
    const TK = TC + 273.15;
    if (m.kind === "eq") {
      const rx = _D.EQUILIBRIA.find((e) => e.id === m.rx), r = _D.solveEq(rx, TK, P, rx.n0);
      const k = m.k673 * Math.exp(-(m.Ea * 1000 / R) * (1 / TK - 1 / 673.15)), approach = 1 - Math.exp(-k * m.tRun);
      const eq = Math.max(0, Math.min(1, r.frac)), y = eq * approach;
      let why = "";
      if (y < m.threshold) {
        if (approach < 0.2) why = "反応が遅すぎて、ほとんど進まなかった。もっと温度を上げて、速くしたい。";
        else if (eq < m.threshold * 3 && r.dn < 0 && P < 100) why = "平衡が原料側に傾いていて、生成物がほとんど残らない。気体の分子数が減る反応なので、圧力を上げると有利になりそうだ。";
        else why = "高温では平衡が原料側に傾き、生成物はほとんど残らない。温度を下げたいが、下げると反応が遅くなる…。";
      }
      return { y, eq, approach, threshold: m.threshold, why, what: m.what };
    }
    if (m.kind === "dec") { // 石灰石の熱分解: CaCO₃ ⇌ CaO + CO₂ (K = pCO₂)
      const lnK = -130.4 * 1000 / (R * 298.15) - (178.3 * 1000 / R) * (1 / TK - 1 / 298.15), K = Math.exp(lnK);
      const y = sealed ? Math.min(1, K * 0.009) : 1 - Math.exp(-K * 8); // 密閉(約1L): K[atm] の CO₂ が入る分だけ分解して止まる
      return { y, eq: y, approach: 1, threshold: m.threshold, what: m.what, why: sealed ? "密閉したため、出た CO₂ がたまって、分解が途中で止まった。CO₂ を逃がす(開放する)と、平衡が生成物側へ進む。" : "まだ温度が足りず、CO₂ の圧力が上がらないので、ほとんど分解しない。" };
    }
    return null;
  };

  _D.EQUIP_WHY.compressor = "高い圧力が作れない。気体を強く圧縮する、力強い装置が要りそうだ。";
  _D.EQUIP_WHY.high_pressure_reactor = "この圧力に耐えられる容器がない。もっと頑丈な反応装置が要りそうだ。";
  // ---- 既存レシピの調整 ----
  const set = (inp, f) => f(_rowOf(inp));
  set(["hydrogen", "nitrogen", "iron"], (r) => { r[7] = ["pressure_vessel", "compressor"]; });
  set(["hydrogen", "air", "iron"], (r) => { r[7] = ["pressure_vessel", "compressor"]; });
  set(["co", "hydrogen", "nickel"], (r) => { r[3] = { t: [2, 3] }; }); // 触媒反応は中温で
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_yield2.js ---- */
// 収率モデルの拡張: 接触法(硫酸)・オストワルト法(硝酸)・メタノール合成・ベンゼン・尿素・塩素酸塩
(function (_T, _rowOf, _D) {
  const R = 8.314;
  // ---- メタノール合成の平衡と、新しいレシピ(高圧法) ----
  _D.EQUILIBRIA.push({ id: "methanol", name: "メタノールの合成(高圧法)", eq: "CO + 2H₂ ⇌ CH₃OH", sp: [["CO", -1], ["H₂", -2], ["CH₃OH", 1]], n0: [1, 2, 0], dG: -25.1, dH: -90.7, T: [350, 650],
    note: "気体の分子数が3から1に減る発熱反応。高圧が有利で、酸化亜鉛などの触媒で、250〜400℃ほどで行う。", cat: true });
  _D.RECIPE_ROWS.push(
    [["co", "hydrogen", "zinc_oxide"], ["methanol"], "高圧の一酸化炭素と水素を、酸化亜鉛を触媒に通すと、木材を乾留しなくても、メタノールが得られた。(高圧法)", { t: [2, 3], sealed: true }, undefined, undefined, undefined, ["pressure_vessel", "compressor"]]
  );
  // 接触法は、触媒を働かせる中温(約400℃)で行う
  _rowOf(["so2", "platinum", "water"])[3] = { t: [2, 3] };
  _rowOf(["so2", "platinum", "water"])[7] = ["pressure_vessel"];

  // ---- 収率モデルを追加 ----
  // sel: 最適温度付近でだけ高収率(副反応や分解が起きる)  rate: 触媒つきの反応速度だけで決まる
  Object.assign(_D.YIELDS, {
    "platinum+so2+water": { kind: "eq", rx: "so3", Ea: 70, k673: 5e-3, tRun: 3600, threshold: 0.05, what: "硫酸(三酸化硫黄)" },
    "co+hydrogen+zinc_oxide": { kind: "eq", rx: "methanol", Ea: 90, k673: 2e-4, tRun: 3600, threshold: 0.03, what: "メタノール" },
    "air+ammonia+platinum": { kind: "sel", Topt: 850, w: 300, ymax: 0.96, threshold: 0.05, what: "硝酸(一酸化窒素)", cold: "白金の温度が低いと、アンモニアが NO にならず、窒素まで分解したり、反応が不完全になる。", hot: "温度が高すぎると、アンモニアが窒素と水素に分解してしまい、NO が得られない。最適な温度は800〜900℃。" },
    "acetylene+fire": { kind: "sel", Topt: 750, w: 350, ymax: 0.4, threshold: 0.03, what: "ベンゼン", cold: "温度が低く、三分子がつながる反応が進まない。", hot: "温度が高すぎて、アセチレンが炭素と水素に分解し、すすになってしまった。" },
    "fire+kerosene": { kind: "sel", Topt: 1100, w: 500, ymax: 0.6, threshold: 0.05, what: "軽い気体(エチレンなど)", cold: "温度が低く、分解がほとんど進まない。", hot: "温度が高すぎて、分解しすぎて炭素のすすになってしまった。" },
    "ammonium_cyanate+fire": { kind: "sel", Topt: 100, w: 120, ymax: 0.9, threshold: 0.05, what: "尿素", cold: "温度が低く、転位がほとんど進まない。", hot: "温度が高すぎて、尿素になる前に、アンモニアとシアン酸に分解して逃げてしまった。穏やかに加熱しよう。" },
    "chlorate+fire+pyrolusite": { kind: "rate", Ea: 95, k673: 8e-4, tRun: 3600, threshold: 0.05, what: "酸素", cold: "温度が低く、分解が遅すぎる。触媒があっても、ある程度の温度は必要だ。" },
  });

  // ---- yieldOf を拡張(sel / rate) ----
  const old = _D.yieldOf;
  _D.yieldOf = function (key, TC, P, sealed) {
    const m = _D.YIELDS[key];
    if (m && m.kind === "sel") {
      const y = m.ymax * Math.exp(-Math.pow((TC - m.Topt) / m.w, 2));
      return { y, eq: y, approach: 1, threshold: m.threshold, what: m.what, why: y < m.threshold ? (TC < m.Topt ? m.cold : m.hot) : "" };
    }
    if (m && m.kind === "rate") {
      const TK = TC + 273.15, k = m.k673 * Math.exp(-(m.Ea * 1000 / R) * (1 / TK - 1 / 673.15)), y = 1 - Math.exp(-k * m.tRun);
      return { y, eq: 1, approach: y, threshold: m.threshold, what: m.what, why: y < m.threshold ? m.cold : "" };
    }
    return old(key, TC, P, sealed);
  };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_why.js ---- */
// 「なぜ起こるのか」の解説: 重要な反応は手書き、それ以外は反応の種類を判定した自動解説。条件(温度・密閉・設備など)の理由は自動で付く。
(function (_T, _rowOf, _D) {
  const IT = {}; _D.ITEM_ROWS.forEach((r) => { IT[r[0]] = { name: r[1], type: r[3], sym: r[7] }; });
  const nm = (id) => (IT[id] ? IT[id].name : id);
  const keyOf = (inp) => [...inp].sort().join("+");
  _D.WHY = {};
  const W = (inp, text) => { _D.WHY[keyOf(inp)] = text; };

  // ====================== 手書きの解説 ======================
  // ---- 古代: 火・水・土・木 ----
  W(["fire", "water"], "水を熱すると、水の分子の動きが激しくなり、約100℃で液体から気体(水蒸気)に変わる(沸騰)。水が別の物質になったのではなく、状態が変わっただけなので、冷やせば水に戻る。");
  W(["steam", "stone"], "冷たい石に触れた水蒸気は、熱を奪われて分子の動きが穏やかになり、気体から液体に戻る(凝縮)。加熱して蒸発させ、冷やして集める。この組み合わせが、蒸留の基本原理になる。");
  W(["fire", "wood"], "木は炭素・水素・酸素などからなる有機物。高温で空気中の酸素と激しく結びつき(燃焼)、炭素と水素は二酸化炭素と水蒸気になって逃げる。燃えずに残ったカリウムやカルシウムなどのミネラル分が、灰になる。");
  W(["earth", "fire"], "粘土は、鉱物の細かい粒と水が混ざったもの。熱すると水分が抜け、約600℃以上で粒の表面が融けて互いにくっつき(焼結)、固まる。一度焼き固まると、水に溶けず、再び粘土には戻らない。");
  W(["fire", "pottery", "wood"], "容器に入れて空気を断ち、加熱すると、木は燃えない(酸素がないため)。水分や、揮発する成分(木ガス・木酢液)だけが抜けて、炭素が残る(乾留)。炭素が主成分の木炭は、木より高温で燃え、のちに金属の酸素を奪う還元剤としても働く。");
  W(["ash", "water"], "灰に含まれる炭酸カリウムなどが、水に溶けてイオン(K⁺、CO₃²⁻)に分かれる。炭酸イオンは水と反応して OH⁻ を生じる(CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻)ので、水溶液はアルカリ性になる。ぬるぬるするのは、アルカリが肌の油をけん化するため。");
  W(["fire", "pottery", "seawater"], "海水を煮ると、水が蒸発して、溶けていた塩化ナトリウム(NaCl)が溶解度を超え、結晶として残る。食塩の溶解度は温度でほとんど変わらないので、冷やすのではなく、水を蒸発させて濃縮する。");
  // ---- 金属の製錬 ----
  W(["charcoal", "copper_ore", "fire"], "銅鉱石(孔雀石など)は、銅が酸素や炭酸と結びついた化合物。銅を取り出すには、銅と結びついた酸素を引き離す必要がある(還元)。炭素は、銅より酸素と結びつく力が強いので、高温で鉱石の酸素を奪って二酸化炭素になり、銅が単体として残る(2CuO + C → 2Cu + CO₂)。燃える炭が出す一酸化炭素も、同じように酸素を奪う。固体どうしの反応は、約1000℃を超えて初めて速く進む。銅の融点は1085℃なので、融けた銅が集まって塊になる。");
  W(["charcoal", "fire", "tin_concentrate"], "錫石(酸化錫 SnO₂)も、金属が酸素と結びついた化合物。炭素が酸素を奪って還元する(SnO₂ + 2C → Sn + 2CO)。水で洗って重い錫分を集めておく(洗鉱)のは、軽い砂が混ざると、炉の熱が無駄になり、金属も汚れるため。錫は融点が232℃と低く、融けた金属が炉の底にたまる。");
  W(["copper", "fire", "tin"], "合金: 銅に錫が混ざると、大きさの違う原子が結晶の並びを乱し、原子の層がずれにくくなって、硬くなる。青銅は、銅より硬く、融点も下がって鋳造しやすい。純粋な銅より、はるかに武器や道具に向いていた。(実際の青銅は、銅:錫が約9:1)");
  W(["charcoal", "fire", "iron_ore"], "鉄鉱石は、酸化鉄(Fe₂O₃)。炭が不完全燃焼して出す一酸化炭素が、酸素を奪う(Fe₂O₃ + 3CO → 2Fe + 3CO₂)。鉄は、銅より酸素と結びつく力が強いので、より高温(約1200℃以上)と、炭が多い強い還元の雰囲気が要る。ふいごで空気を送るのは、炭を勢いよく燃やして、温度を上げるため。");
  W(["ash", "fire", "sand"], "砂の主成分、二酸化ケイ素(SiO₂)の融点は約1700℃と非常に高い。灰に含まれる炭酸塩(融剤)を混ぜると、融点が下がって、1400℃ほどで融ける。冷やしても結晶にならず、原子が不規則に並んだまま固まる(非晶質)ので、光を通して、透明になる。");
  W(["fat", "lye"], "けん化: 油脂(脂肪酸とグリセリンのエステル)が、アルカリで加水分解され、脂肪酸の塩(石鹸)とグリセリンになる。石鹸の分子は、水になじむ頭と、油になじむ尻尾を持つ。油汚れを尻尾で包み、頭を外に向けて、水に分散させて洗い流す。");
  W(["fruit", "pottery"], "果実の糖を、酵母(微生物)が分解してエネルギーを得る(発酵)。C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂。生じたアルコールが酒、二酸化炭素は泡になって抜ける。空気を絶つと、アルコール発酵が進む。");
  W(["copper", "pottery"], "蒸留器: 銅は、熱をよく伝え、加工しやすい。蒸気を冷やして液体に戻す冷却部に向く。土器の釜で加熱し、上部の銅の管で蒸気を冷やして集める。");
  W(["cinnabar", "fire"], "辰砂(硫化水銀 HgS)を空気中で熱すると、硫黄が酸素と結びついて二酸化硫黄(SO₂)として離れ、水銀が遊離する(HgS + O₂ → Hg + SO₂)。水銀は沸点が357℃と低いので蒸気になる。蒸気を冷やして、液体として集める(蒸留器が要る理由)。水銀の蒸気は有毒なので、換気が大切。");
  W(["mercury", "sulfur"], "水銀と硫黄を混ぜて熱すると、赤い辰砂(HgS)ができる(Hg + S → HgS)。金属を熱すると『灰』(酸化物)になる現象と合わせて、錬金術師は、金属は『硫黄』と『水銀』の原理からなると考えた。現代では誤りだが、物質をより基本的な成分に分けて考える発想は、元素の概念につながった。");
  W(["alembic", "fire", "vitriol"], "緑礬(硫酸鉄(II)七水和物)を強熱すると、結晶水が抜け、さらに分解して、赤い酸化鉄と、二酸化硫黄・三酸化硫黄が出る(2FeSO₄ → Fe₂O₃ + SO₂ + SO₃)。三酸化硫黄が水に溶けると、硫酸になる(SO₃ + H₂O → H₂SO₄)。蒸留器で、気体を冷やして集める。");
  W(["salt", "sulfuric"], "不揮発性の強い酸(硫酸)が、揮発性の酸(塩化水素)を、その塩から追い出す。2NaCl + H₂SO₄ → Na₂SO₄ + 2HCl。生じた塩化水素は気体で、水に溶けると塩酸になる。");
  W(["alembic", "saltpeter", "sulfuric"], "硝石(硝酸カリウム)に濃硫酸を加えて熱すると、揮発性の硝酸が追い出される(KNO₃ + H₂SO₄ → KHSO₄ + HNO₃)。硝酸の沸点は約83℃と低いので、蒸留器で蒸気を冷やして集める。");
  W(["hcl", "nitric"], "硝酸と塩酸を混ぜると、塩素や塩化ニトロシルが生じる。金は酸化されにくい(貴金属)が、強い酸化剤の塩素が金を酸化し、塩化物イオンが、金イオンと結びついて錯イオン(AuCl₄⁻)をつくり、安定化させる。そのため、金も溶ける。3:1の割合(塩酸:硝酸)が効果的。");
  W(["aqua_regia", "gold"], "金は、普通の酸には溶けない。王水の中では、塩素が金を酸化し、生じた金イオンが、塩化物イオンと錯イオンをつくるので、溶ける。物質によって、酸化されやすさ(反応性)には大きな差がある。");
  W(["charcoal", "saltpeter", "sulfur"], "黒色火薬: 硝石が、酸素を供給する(酸化剤)。木炭と硫黄が燃料。空気がなくても急激に燃え、窒素や二酸化炭素などの大量の気体と熱が一瞬で生じるため、体積が急に膨らみ、爆発になる(2KNO₃ + S + 3C → K₂S + N₂ + 3CO₂)。");
  W(["charcoal", "fire", "urine"], "尿には、リン酸塩が含まれている。炭素が、高温でリン酸塩の酸素を奪い(還元)、リンが遊離する。リンの蒸気は、冷やすと白いロウ状の固体になり、暗闇で青白く光る(空気中の酸素とゆっくり反応するため)。");
  W(["lye", "urine"], "尿の尿素は、細菌でアンモニウム塩に変わっている。強いアルカリを加えると、アンモニウムイオンから H⁺ を奪い、気体のアンモニアとして追い出す(NH₄⁺ + OH⁻ → NH₃ + H₂O)。");
  W(["charcoal", "fire", "zinc_oxide"], "ZnO + C → Zn + CO。亜鉛は、沸点が907℃で、還元の進む1000℃前後では気体になって逃げてしまう。だから、蒸留器で蒸気を冷やして集める必要がある。亜鉛の製錬の難しさが、他の金属より発見が遅れた理由。");
  W(["sulfuric", "zinc"], "亜鉛は、水素よりイオン化傾向が大きい(電子を手放しやすい)ので、酸の H⁺ に電子を渡して、Zn²⁺ になる。H⁺ は電子を受け取って、水素分子 H₂ になる(Zn + H₂SO₄ → ZnSO₄ + H₂)。金属と酸の反応で、水素が出る。");
  W(["fire", "limestone"], "炭酸カルシウム(CaCO₃)は、約900℃以上で、二酸化炭素を放出して酸化カルシウム(生石灰 CaO)になる(熱分解)。二酸化炭素が逃げられる(開放)ほど、反応は進む(ル・シャトリエの原理)。減った重さは、逃げた CO₂ の分。");
  W(["air", "charcoal", "fire"], "炭素と酸素が結びつく(酸化)。C + O₂ → CO₂。この反応は熱を出す(発熱)ので、炭は燃料になる。生じた二酸化炭素は、石灰水を白く濁らせる。");
  W(["air", "fire", "mercury"], "水銀は、約350℃で空気中の酸素と結びつき、赤い酸化水銀になる(2Hg + O₂ → 2HgO)。重さが増えるのは、酸素が加わったから。反応には適した温度範囲があり、これより高いと、逆に分解してしまう。");
  W(["fire", "hgo"], "酸化水銀を約500℃以上に強熱すると、酸素との結合が切れ、水銀と酸素に分かれる(2HgO → 2Hg + O₂)。プリーストリーは、この酸素の中で、ろうそくが明るく燃えることに驚いた。熱が、化合物を成分に分解した。");
  W(["charcoal", "fire", "oxygen"], "ラヴォアジエは、燃焼は酸素と結びつくことだと示した。純粋な酸素の中では、空気(酸素は約21%)より、炭が激しく燃える。酸素の濃度が約5倍だから。燃焼で重さが増えるのも、酸素が加わるため。");
  W(["fire", "hydrogen", "oxygen"], "水素と酸素が結びついて、水ができる(2H₂ + O₂ → 2H₂O)。水が元素ではなく、水素と酸素の化合物であることが分かった。体積比が、水素2:酸素1であることは、水分子 H₂O の組成(H:O = 2:1)と対応している。反応熱が大きく、混ざった気体に火を付けると、爆発的に燃える。");
  W(["balance", "fire", "hgo"], "密閉した容器の中で、反応の前後の重さを量ると、変わらない。酸化水銀が分解して、酸素が出ても、全体の質量は保存される。反応では、原子の組み合わせが変わるだけで、原子は、増えたり減ったりしない。");
  W(["conservation", "water_compound"], "ドルトンは、化合物が、元素ごとに決まった重さの比で結びつく(定比例の法則)ことと、質量保存の法則から、物質は、それ以上分けられない粒子(原子)からなり、元素ごとに原子の重さが決まっていると考えた。水は、水素の原子と酸素の原子が、決まった数の比で結びついたもの。");
  W(["copper", "salt", "zinc"], "異なる2種類の金属を電解液(塩水)に浸すと、イオンになりやすい金属(亜鉛)が電子を手放し、導線を通って、もう一方の金属(銅)に流れる。この電子の流れが電流。化学反応のエネルギーが、電気に変わる。");
  W(["electricity", "water"], "水は電気を通しにくいが、電流を流すと、陰極で水素イオンが電子を受け取って水素ガスになり、陽極で酸素ガスが出る(2H₂O → 2H₂ + O₂)。体積比は2:1。水が、水素と酸素からなる化合物であることを、電気で分解して確かめた。必要な電圧は約1.5V以上。");
  W(["electricity", "fire", "salt"], "融かした塩化ナトリウムは、Na⁺ と Cl⁻ に分かれている。陰極で Na⁺ が電子を受け取り、金属ナトリウムになり、陽極で Cl⁻ が電子を手放して、塩素ガスになる(2NaCl → 2Na + Cl₂)。ナトリウムは、水中では反応して水素になってしまう(イオン化傾向が大きい)ので、水溶液ではなく、融かして電気分解する。");
  W(["electricity", "fire", "lye"], "灰汁(炭酸カリウム)を融かして電気分解すると、陰極にカリウムが析出する。カリウムは、非常に反応性の高い(イオン化傾向が大きい)金属で、炭素でも、何でも還元できなかった。電気の力ではじめて、取り出せた。デービーが、この方法で、多くの新元素を発見した。");
  W(["electricity", "fire", "lime"], "生石灰(CaO)の中のカルシウムは、酸素と非常に強く結びついていて、炭素でも、水素でも、奪えない。電気分解で、はじめてカルシウムを取り出せた。融かさずに、湿らせた石灰を、水銀の陰極で電解するのは、析出した活発な金属を、水銀と合金(アマルガム)にして、水や空気から守るため。");
  W(["fire", "petroleum", "sulfuric"], "石油に含まれる小さな分子(モノマー)が、酸の触媒と熱で、互いにつながって、長い鎖状の大きな分子(高分子)になる(重合)。分子が長くなると、分子どうしの引力が強くなり、固体になる。成形しやすく、軽く、錆びない新しい素材ができる。");
  W(["ammonia", "co2"], "アンモニアと二酸化炭素が反応して、尿素ができる(2NH₃ + CO₂ → CO(NH₂)₂ + H₂O)。尿素は、生物の体内でできる有機物。無機物から、有機物を人工的に作れたことが、『生物だけが有機物を作れる』という生気論の否定につながった。");
  W(["glass", "sand"], "ガラスを砂で磨くと、表面が滑らかな曲面になる。凸レンズは、光が空気からガラスに入るとき、速さが変わって進む向きが曲がる(屈折)ことを利用して、光を一点に集める。ガラスが透明なのは、非晶質で、光を散乱・吸収しにくいため。");
  W(["lens", "lens"], "レンズを2枚組み合わせると、1枚目で作った像を、2枚目でさらに拡大して見られる。倍率は、2枚の倍率の積になる。肉眼では見えない小さなものを、見られる。");
  W(["microscope", "water"], "水の一滴には、肉眼では見えない微生物がいる。顕微鏡は、レンズの組み合わせで、光を屈折させて、像を拡大する。レーウェンフックは、自作の顕微鏡で、はじめて微生物を観察した。");
  W(["microscope", "wood"], "薄く切ったコルク(木の皮)を拡大すると、小さな区画の集まりに見える。フックは、これを『細胞』(小部屋)と名づけた。生物の体は、細胞という単位でできている。");
  W(["microbe", "wine"], "パスツールは、酒の発酵が、微生物(酵母)のはたらきであることを示した。酵母が糖を分解し、アルコールと二酸化炭素を作る。腐敗や酸っぱくなる変化も、別の微生物のしわざ。");
  W(["fruit", "microbe"], "フレミングは、アオカビの周りだけ、細菌が育たないことに気づいた。カビが、細菌の細胞壁の合成を阻害する物質(ペニシリン)を分泌していた。微生物どうしの化学的な戦いが、薬になった。");
  W(["alcohol", "cell", "hcl"], "細胞の中の核酸は、水に溶けているが、アルコールに溶けない。酸などで細胞を壊して核酸を取り出し、アルコールを加えると、溶けきれなくなって、白い糸状の沈殿(DNAなど)になる。溶解度の違いを使った、分離。");
  W(["battery", "copper", "glass"], "ガラス管の中の空気を抜き(真空)、2つの電極をつないで高電圧をかけると、管の中が光る。空気の分子が少ないと、電子が分子にぶつからずに、電極間を飛ぶことができる。");
  W(["battery", "vacuum_tube"], "真空の管の中で、陰極から出る線(陰極線)は、磁石で曲がり、負の電気を帯びた粒子の流れだった。トムソンは、この粒子(電子)が、原子より、はるかに軽く、どんな物質でも、同じものであることを示した。原子は、これ以上分けられない粒子ではなかった。");
  W(["battery", "iron", "vacuum_tube"], "高速の電子が金属板にぶつかると、そのエネルギーの一部が、波長の非常に短い電磁波(X線)になって放出される。X線は、物質を透過する能力が高い。骨は通りにくく、肉は通りやすいので、体の中が写る。");
  W(["nucleic", "xray"], "結晶にX線を当てると、原子の並びで、X線が回折し、規則的な模様ができる。ロザリンド・フランクリンが撮影した写真から、ワトソンとクリックは、DNAが二重らせん構造であると、突き止めた。塩基の対応(AとT、GとC)が、水素結合で保たれている。");
  W(["dna", "microbe"], "DNAは、遺伝子の情報を担う。酵素で、DNAを特定の場所で切り、他の生物のDNAを組み込むと、細菌に、その遺伝子の性質(たとえば、インスリンを作る)を与えられる。");
  W(["uranium_ore", "xray"], "ベクレルは、ウラン鉱石が、光を当てなくても、写真乾板を感光させることに気づいた。ウランの原子核が、自然に壊れて(崩壊)、放射線(α線・β線・γ線)を出し続けているため。原子は、永遠に変わらないものではなかった。");
  W(["radioactivity", "uranium_ore", "water"], "ウラン235の原子核に、中性子が当たると、2つの原子核に分裂し(核分裂)、さらに2〜3個の中性子と、莫大なエネルギーを放出する。放出された中性子が、他の原子核を分裂させて、連鎖反応が続く。質量が、わずかに減って、その分が、E = mc² のエネルギーに変わる。");
  W(["charcoal", "electricity", "sand"], "二酸化ケイ素(SiO₂)は、非常に安定で、通常の炉では、炭素でも還元しにくい。電気炉の高温(約2000℃)では、炭素が酸素を奪い、ケイ素を得られる(SiO₂ + 2C → Si + 2CO)。大電流で、大量の熱を作る。");
  W(["phosphorus", "silicon"], "高純度のケイ素に、リンを微量混ぜると、リンの余った電子が自由に動き、電気を通すようになる(n型半導体)。混ぜる不純物の量で、電気の通りやすさを調整できる。これが半導体。");
  W(["copper", "semiconductor"], "トランジスタは、半導体の小さな素子で、入力の小さな電気信号で、出力の大きな電流を、スイッチしたり、増幅したりできる。真空管より、はるかに小さく、省エネ。");
  W(["silicon", "transistor", "transistor"], "多数のトランジスタを、1枚のケイ素の板に、光で焼き付けて作り込むと、集積回路ができる。小さくするほど、速く、省エネになる。");
  W(["battery", "ic"], "集積回路に電気を流すと、トランジスタのオン・オフで、0と1の信号を作り、論理演算をして、計算ができる。計算の速さが、科学の発見を加速する。");
  W(["air", "hydrogen", "iron"], "空気の約8割は窒素。窒素は、非常に安定な分子(N≡N、三重結合)で、反応しにくい。高温・高圧で、鉄を触媒に、水素と結合させると、アンモニアになる。アンモニアは、肥料の原料。空気中の窒素を、植物が使える形に変えた(窒素固定)。");
  W(["charcoal", "combustion"], "木炭は、燃えると二酸化炭素だけになり、灰になる成分以外は、何も残らない。炭素が、他の元素を含まない、1種類の元素であると考えられた。ダイヤモンドも、燃やすと、二酸化炭素になることが分かった。");
  W(["air", "combustion"], "ものを燃やし尽くして、酸素を使い切った空気には、ものを燃やす力がない気体が残る。空気は、酸素と、窒素などの混合物(約21%:78%)だった。窒素は、ほかの物質と反応しにくい。");
  W(["fire", "glass", "lens"], "炎の光を、ガラスのプリズムに通すと、光が波長ごとに違う角度で曲がり(屈折率の違い)、虹のように分かれる。炎に入れた元素は、元素ごとに決まった波長の光だけを出す(輝線スペクトル)ので、光の指紋として、元素を見分けられる。");
  W(["ash", "fire", "lead"], "灰吹き法: 銀は、作られるのではなく、もともと鉛に混ざっている(方鉛鉱には、銀が含まれることが多い)。この、鉛と銀の合金を、灰の皿の上で熱すると、鉛が空気中の酸素と結びついて酸化鉛になり、灰に吸い込まれる。酸化されにくい貴金属の銀だけが、残る。");
  W(["fire", "iron", "stibnite"], "硫化アンチモン(Sb₂S₃)に鉄を加えて熱すると、鉄が硫黄を奪う(Sb₂S₃ + 3Fe → 2Sb + 3FeS)。鉄のほうが、アンチモンより硫黄と結びつきやすい(イオン化傾向が大きい)ので、アンチモンが遊離する。");
  W(["charcoal", "fire", "orpiment"], "雄黄(硫化ヒ素)などを、炭と空気を断って熱すると、ヒ素が昇華して(固体から、液体を経ずに直接気体になる)、冷たい部分に、固体として付着する。ヒ素の化合物は猛毒。");
  W(["aqua_regia", "platinum_ore"], "白金鉱は、王水で溶けるが、白金族の一部(オスミウム・イリジウム)は溶けずに、黒い粉として残る。溶けた白金やパラジウムなどは、錯イオンとして溶液に入る。こうして、溶液と残渣という2つの部分に分けられる。");
  W(["ammonia", "filter", "pgm_solution"], "塩化アンモニウムが加わると、白金の錯イオン(PtCl₆²⁻)が、アンモニウムイオン(NH₄⁺)と結びついて、水に溶けにくい黄色の塩の沈殿になる(沈殿反応)。パラジウムなどは、溶けたまま。ろ過で、固体と溶液を分けられる。");
  W(["fire", "pt_salt"], "黄色い沈殿(アンモニウム塩)を強く熱すると、アンモニアや塩素・塩化水素などの気体になって逃げ、安定で酸化されにくい白金だけが、スポンジ状に残る。白金は、貴金属で、高温でも酸化しない。");
  W(["fire", "lye", "pgm_residue"], "王水に溶けなかった黒い残渣を、アルカリと一緒に熱し、酸で処理すると、オスミウム(揮発性の酸化物、強い臭い)と、イリジウム(様々な色の塩)が分けられる。テナントは、1803年にこの2元素を発見した。");
  W(["fire", "pgm_residue", "saltpeter"], "残渣を、硝石(酸化剤)と、融かして処理すると、ルテニウムが分けられる。クラウスは、ロシアの白金鉱石の残渣から、ルテニウムを発見した(1844年)。");
  W(["filter", "mercury", "pgm_filtrate"], "ろ液に、水銀の試薬を加えると、パラジウムが、淡黄色の沈殿になる。水溶液の中のイオンの組み合わせで、溶けにくい塩ができる(沈殿反応)。ろ過すると、沈殿(パラジウム)と、残りの液(ロジウムなど)に分けられる。");
  W(["fire", "pd_precipitate"], "沈殿を強熱すると、化合物が分解して気体が逃げ、パラジウムの金属が残る。パラジウムは、白金族の金属で、酸化されにくい。");
  W(["fire", "rh_solution", "salt"], "塩を加えて蒸発させると、ロジウムの塩(Na₃RhCl₆)が、薔薇色の結晶として得られる。ロジウムの名は、ギリシャ語の『薔薇』にちなむ。");
  W(["fire", "hydrogen", "rh_salt"], "水素が、ロジウムの塩から塩素を奪い(還元)、金属ロジウムが残る。ロジウムは、白金族の中でも、特に硬く、反射率が高い。");
  // ---- 放射性元素の分離 ----
  W(["hcl", "radioactivity", "uranium_ore"], "キュリー夫妻は、ウラン鉱石(ピッチブレンド)の放射能が、ウランの含有量から予想されるより強いことに気づいた。酸に溶かして調べると、残りかすの方が、強く放射していた。未知の放射性元素が、微量に含まれていた。");
  W(["filter", "pitch_solution", "sulfur"], "硫黄の試薬(硫化物イオン)を加えると、ビスマスに似た性質の成分が、硫化物として沈殿する。ろ過して、強い放射能を持つ沈殿だけを、分けられる。");
  W(["bi_fraction", "fire", "vacuum_tube"], "沈殿を、真空管の中で熱すると、ポロニウムは、他の成分より先に、昇華して、冷たい壁に付着する。沸点・昇華温度の違いで、分けられる。マリー・キュリーは、祖国ポーランドにちなんで、ポロニウムと名づけた。");
  W(["filter", "pitch_residue", "sulfuric"], "硫酸を加えると、バリウムと一緒に、ラジウムが、水に溶けにくい硫酸塩として沈殿する。ラジウムは、バリウムと化学的性質が非常によく似ているため、バリウムと一緒に沈殿する。");
  W(["ba_ra_sulfate", "fire", "hcl"], "バリウムとラジウムの塩化物は、溶解度がわずかに違う。結晶化と溶解を、何千回も繰り返す(分別結晶)と、溶解度の低いラジウムが、少しずつ濃縮される。キュリー夫妻は、数トンの鉱石から、ごくわずかのラジウムを取り出した。");
  // ---- 希土類の分離 ----
  W(["cerite", "sulfuric"], "セリウム石を酸で処理すると、複数の希土類元素が混ざった塩が得られる。希土類は、化学的性質がとてもよく似ているので、1回の操作では分けられない。");
  W(["ce_mix", "fire", "nitric"], "硝酸塩を部分的に分解すると、分解しやすさの違いで、セリウム、ランタン、ジジム(混合物)に分かれる。モサンダーが、この方法で、ランタンを発見した。");
  W(["ammonia", "didymium", "nitric"], "ジジムは、実は2つの元素(プラセオジムとネオジム)の混合物。複塩の結晶化を、何十回も繰り返す(分別結晶)と、溶解度のわずかな差で、緑色の塩と、紫色の塩に分かれる。");
  W(["didymium", "spectroscope"], "分光器で見ると、ジジムのスペクトルに、未知の吸収線があった。スペクトルの違いから、サマリウムという新しい元素の存在が分かる。");
  W(["nitric", "samarium", "spectroscope"], "結晶化を繰り返し、分光器で、スペクトルを確認しながら、分けていくと、サマリウムから、ユウロピウムとガドリニウムが分かれた。");
  W(["ammonia", "filter", "y_mix"], "アンモニアで、少しずつ沈殿させると、塩基性の強さが、わずかに違うので、イットリウム、エルビウム、テルビウムが、順に沈殿する。ろ過で、段階的に分ける。");
  W(["erbium", "fire", "nitric"], "硝酸塩の分解しやすさの違いを使い、繰り返し処理すると、イッテルビウムとスカンジウムが分かれる。スカンジウムは、メンデレーエフが予言した元素(エカホウ素)だった。");
  W(["ammonia", "erbium", "spectroscope"], "エルビウムのスペクトルに、未知の線が現れた。繰り返し沈殿させて分けると、ホルミウムとツリウムが得られた。");
  W(["ammonia", "filter", "holmium"], "30回以上の沈殿とろ過を繰り返して、ようやくジスプロシウムが分けられた。名前は、ギリシャ語の『得がたい』にちなむ。");
  W(["fire", "nitric", "ytterbium"], "800回以上の結晶化を繰り返して、ようやく、最後の天然希土類、ルテチウムが分けられた。");
  W(["fire", "fluorite", "nb_ta_mix"], "ニオブとタンタルは、化学的性質がほぼ同じ。フッ化物にすると、溶解度がわずかに違うので、結晶化を繰り返して、分けられる(マリニャックの方法)。");
  W(["tin_ore","water"], "洗鉱(比重選鉱): 錫石は密度が約7 g/cm³と、ふつうの砂や岩(約2.6)よりはるかに重い。水を流すと、軽い砂は流され、重い錫石が底に残る。純度が上がるので、製錬の燃料と手間が節約でき、金属も汚れにくい。");
  W(["sulfuric","uranium_ore"], "ウラン鉱(クレーヴ石)を酸で処理すると、鉱石に閉じ込められていた気体が出る。ラムゼーは、この気体のスペクトルに、太陽で見つかっていた未知の黄色い線(D3)を見つけた。放射性のウランが壊れる(α崩壊)と、α粒子=ヘリウムの原子核ができ、電子を得て、ヘリウムとして鉱石の中にたまっていた。");
  // ---- 設備・道具 ----
  W(["charcoal", "pottery", "stone"], "土器と石で囲いを作り、炭を焚くと、熱が逃げず(断熱)、炎の温度が上がる。焚き火は約400〜600℃だが、窯は約1100℃に達し、銅の融点(1085℃)を越える。");
  W(["fat", "wood"], "革袋と木の管で、空気を押し出して炭火に送ると、炭が酸素をたくさん得て、より激しく燃え、温度が上がる。燃焼の速さは、酸素の供給量で決まる。");
  W(["bellows", "bronze", "kiln"], "窯にふいごをつなぐと、炭が激しく燃え、約1500℃以上に達する。鉄の融点は1538℃。溶鉱炉は、鉄の時代を作った。");
  W(["fire", "glass"], "ガラスを加熱して柔らかくし、息を吹き込んで膨らますと、薄い中空の容器になる(吹きガラス)。ガラスは、化学的に安定で、強い酸にも侵されにくく、中の反応が見える。");
  W(["glass_flask", "pottery", "water"], "水を満たした水槽に、逆さにしたガラス瓶を立て、気体を管で送ると、気体が泡になって上り、瓶の中の水を押し出して溜まる(水上置換)。水に溶けにくい気体は、この方法で集められる。");
  W(["glass_flask", "mercury"], "水銀は、温度に比例して、均一に膨張する。細いガラス管に水銀を入れると、膨張した水銀の高さで、温度を数値として読める。");
  W(["battery", "copper", "iron"], "鉄の棒に銅線を巻いて、電流を流すと、電流の周りに磁場ができ(エルステッドの発見)、鉄が磁化して、強い磁石になる。電流を切ると、磁石でなくなる。");
  W(["iron", "pressure_vessel", "steam"], "高圧の水蒸気が膨張して、ピストンを押す力を、回転の運動に変える。熱エネルギーが、仕事に変わった。産業革命の動力。");
  W(["copper", "electromagnet", "steam_engine"], "磁場の中で、コイルを回転させると、コイルを貫く磁束が変わり、電流が生じる(電磁誘導、ファラデー)。蒸気機関の回転を、電気に変える。電池と違い、連続して、大電流を取り出せる。");
  W(["copper", "pressure_vessel", "steam_engine"], "蒸気機関で、ピストンを往復させると、シリンダーの中の気体の体積が小さくなり、圧力が上がる(ボイルの法則: 体積と圧力は反比例)。高圧が作れる。");
  W(["glass_flask", "iron", "mercury"], "水銀を、ガラス管の中に落とすと、重力で、管の空気を押し出す。水銀の蒸気圧は、とても小さいので、管の中は、ほとんど真空になる。");
  // ---- 化合物・酸塩基 ----
  W(["lime", "water"], "酸化カルシウムが水と反応して、水酸化カルシウム(消石灰)になる(CaO + H₂O → Ca(OH)₂)。大量の熱を出す(発熱反応)ので、水が沸騰することもある。");
  W(["charcoal", "limestone", "sodium_sulfate"], "ルブラン法: 硫酸ナトリウムを、石灰石と炭と共に焼くと、炭が硫酸イオンの酸素を奪い、炭酸ナトリウムが生じる。この大量生産で、ガラス・石鹸の産業が発展した。");
  W(["ammonia", "co2", "salt"], "ソルベー法: 食塩水にアンモニアと二酸化炭素を吹き込むと、溶解度の低い炭酸水素ナトリウムが沈殿する。副産物のアンモニウムは、再利用できる。ルブラン法より、効率がよく、環境にも優しい。");
  W(["slaked_lime", "soda_ash"], "炭酸ナトリウムに消石灰を加えると、水に溶けにくい炭酸カルシウムが沈殿し、水酸化ナトリウムが、溶液に残る(Na₂CO₃ + Ca(OH)₂ → 2NaOH + CaCO₃)。沈殿の生成が、反応を進める。");
  W(["air", "wine"], "酒が空気に触れると、酢酸菌が、エタノールを酸素で酸化し、酢酸にする(C₂H₅OH + O₂ → CH₃COOH + H₂O)。お酒が酸っぱくなる。");
  W(["acetic_acid", "air", "copper"], "銅が、酢の蒸気と空気中の酸素と反応して、青緑色の塩基性酢酸銅(緑青)ができる。古代から、緑色の顔料として使われた。");
  W(["ammonia", "hcl"], "アンモニア(塩基)と塩化水素(酸)が出会うと、空気中でも、白い煙(塩化アンモニウムの微粒子)ができる。NH₃ + HCl → NH₄Cl。酸と塩基の中和。");
  W(["chlorine", "fire", "lye"], "熱いアルカリ水溶液に塩素を通すと、塩素が自分で酸化されたり、還元されたりして(不均化)、塩素酸塩と塩化物が生じる。塩素酸カリウムは、加熱すると酸素を出す。");
  W(["charcoal", "co2", "fire"], "高温で、炭素が二酸化炭素から酸素を奪い、一酸化炭素になる(C + CO₂ → 2CO)。この反応は、吸熱で、温度が高いほど、平衡が右に進む。一酸化炭素は、鉄鉱石を還元する主役。");
  W(["carbide", "water"], "炭化カルシウムが水と反応して、アセチレンと水酸化カルシウムができる(CaC₂ + 2H₂O → C₂H₂ + Ca(OH)₂)。アセチレンは、炭素の三重結合を持つ気体で、燃えると非常に高温になり、溶接に使われる。");
  W(["charcoal", "electricity", "lime"], "石灰と炭素を、電気炉の超高温(約2000℃)で反応させると、炭化カルシウムができる(CaO + 3C → CaC₂ + CO)。通常の炉の温度では、達成できない反応。");
  W(["copper_sulfate", "iron"], "鉄は、銅よりイオン化傾向が大きい(電子を手放しやすい)。硫酸銅の溶液に鉄を入れると、鉄が Fe²⁺ になって溶け、Cu²⁺ が電子を受け取って、銅が析出する(Fe + Cu²⁺ → Fe²⁺ + Cu)。イオン化傾向の大きい金属が、小さい金属を追い出す(置換)。");
  W(["silver_chloride", "zinc"], "亜鉛は、銀よりイオン化傾向が大きい。塩化銀に亜鉛を加えると、亜鉛が電子を渡し、銀が還元されて金属銀になる(2AgCl + Zn → 2Ag + ZnCl₂)。");
  W(["co", "fire", "iron_ore"], "高炉の中で、炭が不完全燃焼してできる一酸化炭素が、鉄鉱石の酸素を奪う(Fe₂O₃ + 3CO → 2Fe + 3CO₂)。固体の炭より、気体の一酸化炭素のほうが、鉱石の隙間に入り込みやすく、効率よく還元する。");
  W(["aluminium", "fire", "iron_ore"], "テルミット反応: アルミニウムは、鉄より酸素と結びつく力が強い。酸化鉄に混ぜて点火すると、アルミニウムが酸素を奪い、酸化アルミニウムになる(Fe₂O₃ + 2Al → Al₂O₃ + 2Fe)。大量の熱(約2500℃)が出て、鉄が融けて流れ出す。レールの溶接に使われる。");
  W(["sodium", "water"], "ナトリウムは、水素よりはるかにイオン化傾向が大きく、水からも、水素を追い出す(2Na + 2H₂O → 2NaOH + H₂)。反応熱で、ナトリウムが融けて、水の上を走り回る。生じた水素が燃えることもある。");
  W(["fire", "iron", "steam"], "赤熱した鉄が、水蒸気の酸素を奪って酸化され(錆び)、水素が出る(3Fe + 4H₂O → Fe₃O₄ + 4H₂)。ラヴォアジエは、これで、水が水素と酸素からなることを、確かめた。");
  W(["chlorate", "fire", "pyrolusite"], "塩素酸カリウムは、加熱すると分解して酸素を出す(2KClO₃ → 2KCl + 3O₂)。二酸化マンガンを加えると、活性化エネルギーが下がり、低温で速く分解する。二酸化マンガンは、反応の前後で変化しない(触媒)。");
  W(["hcl", "pyrolusite"], "二酸化マンガンが、塩化水素を酸化し、塩素ガスが生じる(MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O)。強い酸化剤が、塩化物イオンから電子を奪う。");
  W(["hydrogen", "iron", "nitrogen"], "ハーバー・ボッシュ法: N₂ + 3H₂ ⇌ 2NH₃。発熱で、気体の分子数が減る反応なので、低温・高圧ほど、平衡は生成物側に傾く。しかし、低温では、反応が遅い。そこで、鉄の触媒と、約450℃・200気圧で、折り合いをつけた。");
  W(["air", "ammonia", "platinum"], "オストワルト法: 白金の網を触媒に、アンモニアを空気中の酸素で酸化すると、一酸化窒素ができる(4NH₃ + 5O₂ → 4NO + 6H₂O)。NOをさらに酸化・水と反応させて、硝酸が得られる。高温すぎると、アンモニアが窒素まで分解して、収率が落ちる。");
  W(["platinum", "so2", "water"], "接触法: 二酸化硫黄を、白金や酸化バナジウム触媒で酸素と反応させ、三酸化硫黄にする(2SO₂ + O₂ ⇌ 2SO₃)。これを水に吸収させると硫酸になる。発熱反応なので、低温が有利だが、遅いので、約450℃で行う。");
  W(["calomel", "lye"], "甘汞(塩化水銀(I))に、アルカリを加えると、不均化して、酸化水銀(II)と水銀に分かれる。黒く変わり、やがて水銀の滴ができる。");
  W(["h2s", "so2"], "硫化水素の硫黄(−2)が、二酸化硫黄の硫黄(+4)に電子を渡し、両方が、硫黄(0)になる(2H₂S + SO₂ → 3S + 2H₂O)。酸化数が異なる同じ元素が、同じ単体になる。火山ガスで、硫黄ができるしくみ。");
  W(["co2", "fire", "magnesium"], "マグネシウムは、二酸化炭素の酸素を奪い、酸化マグネシウムになる(2Mg + CO₂ → 2MgO + C)。炭素と酸素の結びつきより、マグネシウムと酸素の結びつきの方が強い。二酸化炭素の中でも燃える。");
  W(["ice", "salt"], "氷に塩を混ぜると、塩が溶けるために氷が融け、融ける際に熱を吸収する。塩水の凝固点は、真水より低い(凝固点降下)ので、0℃より低い温度、約−20℃まで冷える。");
  W(["alembic", "glass", "glass_flask"], "ガラス玉を詰めた管の中で、上がる蒸気が冷えて凝縮し、液体になって下に落ちる。また、下から上がってくる蒸気と接触して、蒸発し直す。これを何度も繰り返すので、沸点の近い成分でも、分けられる。");
  W(["fractionating_column", "iron", "refrigerator"], "多数の棚段を持つ塔では、蒸気の凝縮と蒸発が、何十回も繰り返される。沸点がわずか数℃しか違わない成分(アルゴンと酸素など)も、分けられる。");
  W(["copper", "copper_sulfate", "zinc"], "ダニエル電池: 銅は硫酸銅の中、亜鉛は硫酸亜鉛の中に置き、素焼きの壁で仕切る。陰極の周りに銅イオンがあるので、水素の泡が付かず(分極しない)、電圧が長く安定する。");
  W(["ammonium_chloride", "pyrolusite", "zinc"], "亜鉛の缶(負極)と、二酸化マンガン(正極の去極剤)を、塩化アンモニウムのペーストで結ぶ。液が漏れず、持ち運べる。二酸化マンガンが、水素の泡を酸化して消し、電圧が落ちにくい。");
  W(["lead", "lead_oxide", "sulfuric"], "鉛蓄電池: 放電すると、両方の電極が硫酸鉛になる。外から、逆向きに電流を流すと、反応が逆向きに進み(充電)、元に戻る。可逆な反応なので、繰り返し使える(二次電池)。");
  W(["electricity", "salt", "water"], "食塩水を電気分解すると、陽極で塩化物イオンが電子を手放して塩素ガスに、陰極で水が電子を受け取って水素と OH⁻ になる。水溶液には、Na⁺ と OH⁻ が残り、水酸化ナトリウムになる。一度に、3つの重要な化学物質が作れる(クロル・アルカリ工業)。");
  W(["copper_sulfate", "electricity", "iron"], "電気めっき: めっきしたい物(鉄)を陰極につなぎ、陽極に銅を使う。溶液中の銅イオンが、陰極で電子を受け取って、銅として表面に析出する。陽極の銅は溶けて、銅イオンを補う。電流を安定させるほど、きれいな膜になる。");
  W(["copper", "electricity", "silver_nitrate"], "銀めっき: 銅を陰極にすると、硝酸銀の溶液の中の銀イオンが、陰極で電子を受け取って、銀として析出する。陽極には、銀を使って、溶けた分の銀イオンを補う。");
  W(["copper", "copper_sulfate", "electricity"], "電解精錬: 不純な銅を陽極にして、低電圧で電流を流すと、銅が溶けて、銅イオンになり、陰極に純粋な銅だけが析出する。不純物の金属(銀や金など)は、溶けずに、底に沈む。");
  W(["balance", "copper_sulfate", "electricity"], "ファラデーは、電気分解で析出する物質の量が、流れた電気の量(電流×時間)に比例することを見つけた。電子 1 mol(約96500クーロン)で、1価のイオン 1 mol が析出する。");
  // ---- 有機・異性・同素体 ----
  W(["co", "hydrogen", "nickel"], "サバティエ反応: CO + 3H₂ → CH₄ + H₂O。発熱で、気体の分子数が減る反応なので、低温・高圧が有利。ニッケルが、触媒として働き、約300〜400℃で、速く進む。");
  W(["alcohol", "fire", "sulfuric"], "濃硫酸は、エタノールから水を奪う(脱水)。エタノール分子から H と OH が取れ、炭素間に二重結合ができて、エチレンになる(C₂H₅OH → C₂H₄ + H₂O)。");
  W(["ethylene", "hydrogen", "nickel"], "ニッケル触媒の表面で、エチレンの二重結合が開き、水素が付加して、エタンになる(C₂H₄ + H₂ → C₂H₆)。二重結合は、単結合より反応しやすい。");
  W(["fire", "kerosene"], "分解(クラッキング): 高温で、大きな炭化水素の分子が、炭素間の結合が切れ、小さな分子(エチレン、プロピレン)に分かれる。小さな分子の二重結合は、他の物質への、重要な原料になる。");
  W(["alembic", "fire", "wood"], "木材を、空気を断って加熱すると、メタノールや酢酸などが、木酢液として蒸留される。木から得られるアルコールなので、『木精』と呼ばれた。毒性がある。");
  W(["acetylene", "fire"], "アセチレン3分子が、環状に結びつき、ベンゼンになる(3C₂H₂ → C₆H₆)。三重結合が開き、炭素6個の環ができる。ベンゼンは、二重結合が環全体で共鳴し、特別に安定。");
  W(["aluminium_chloride", "benzene", "chloromethane"], "フリーデル・クラフツ反応: 塩化アルミニウム(触媒)が、クロロメタンから塩素を引き抜き、メチル陽イオンの働きをする。これが、ベンゼン環の水素と置き換わり、トルエンができる。");
  W(["fire", "malic_acid"], "リンゴ酸を加熱すると、脱水して、二重結合を持つ、フマル酸とマレイン酸の2種類ができる。同じ分子式でも、二重結合の周りの配置(シスとトランス)が違う、幾何異性体。");
  W(["microscope", "racemic_acid", "sodium"], "パスツールは、ラセミ酸のナトリウムアンモニウム塩の結晶が、左右対称でない、右手型と左手型の2種類の形をしていることに気づいた。ピンセットで、2種類に拾い分けて溶かすと、光を逆向きに回す2種類の酒石酸になった。分子にも、右手と左手のような関係がある。");
  W(["ammonium_cyanate", "fire"], "ヴェーラーは、イオンの塩であるシアン酸アンモニウム(NH₄OCN)を加熱すると、共有結合の分子の尿素(CO(NH₂)₂)に変わることを発見した。同じ原子の数で、結びつき方が違う(異性体)。");
  W(["charcoal", "electricity", "fire"], "炭素を、電気炉の超高温に熱すると、原子が、規則正しい六角形の層に並んだ黒鉛になる。層の間は、弱い力で結ばれているので、すべりやすく、柔らかい。層の中の電子が動けるので、電気を通す。");
  W(["graphite", "iron", "pressure_vessel"], "黒鉛を、極めて高い圧力(数万気圧)と高温に置くと、炭素原子が、正四面体の立体的な網目(ダイヤモンド構造)に並び替わる。鉄などの金属が触媒として、原子の並び替えを助ける。");
  W(["electricity", "graphite", "helium"], "不活性なヘリウムの中で、黒鉛を電気の放電で蒸発させると、炭素の蒸気が、冷えるときに、球形に結びつく。60個の炭素が、五角形と六角形で、サッカーボール形に並んだ分子(フラーレン)ができる。");
  W(["electricity", "oxygen"], "酸素に、静かな放電を通すと、電子の衝突で、酸素分子が分かれ、酸素原子が、別の酸素分子と結びつく(O + O₂ → O₃)。オゾンは、酸素の同素体。強い酸化力と、特有のにおいを持つ。");
  W(["fire", "phosphorus"], "白リン(P₄分子、正四面体、結合角60°でひずむ)を、空気を断って熱すると、分子が互いにつながり、鎖状の構造になる(赤リン)。ひずみがなくなり、安定で、発火しにくい。");
  W(["air", "fruit", "lye"], "植物の色素は、水素イオンの濃さ(酸性かアルカリ性か)で、分子の構造が変わり、色が変わる。アルカリと空気にさらして、酸でも、アルカリでも、色が変わる色素を取り出した。");
  W(["benzene", "naoh", "sulfuric"], "フェノールフタレインは、酸性・中性では無色だが、アルカリ性(pH約8.2以上)では、分子の構造が変わり、共役系が広がって、赤紫色になる。");
  W(["chlorate", "lye", "pyrolusite"], "二酸化マンガンを、アルカリと酸化剤と融かすと、マンガン酸塩(緑)ができ、水に溶かすと、過マンガン酸イオン(赤紫、Mn(+7))に変わる。強力な酸化剤。");
  W(["barium", "hcl", "oxygen"], "バリウムを酸素で酸化し、過酸化バリウムにする。酸を加えると、過酸化水素 H₂O₂ が生じる(BaO₂ + 2HCl → BaCl₂ + H₂O₂)。酸素原子どうしが、弱い単結合(O−O)でつながっているので、分解しやすい。");
  W(["glass", "glass_flask"], "目盛りを刻んだ細いガラス管と、栓があれば、滴下する液の体積を正確に量れる。滴定(中和など)で、必要な体積から、濃度を計算する。");
  W(["copper", "ice", "thermometer"], "反応熱で、氷が融けた量(または水の温度上昇)を測ると、出入りした熱量が計算できる。熱量(J) = 質量 × 比熱 × 温度変化。氷が融ける熱(融解熱)は、既知の値。");

  // ====================== 自動生成(種類の判定) ======================
  const NONMETAL = new Set(["H", "He", "C", "N", "O", "F", "Ne", "P", "S", "Cl", "Ar", "Se", "Br", "Kr", "I", "Xe", "Rn", "B", "Si", "As", "Te", "At"]);
  const isMetalEl = (id) => IT[id] && IT[id].type === "element" && IT[id].sym && !NONMETAL.has(IT[id].sym);
  const ACIDS = ["sulfuric", "hcl", "nitric", "acetic_acid"];
  const MAT = { copper: "熱をよく伝え、加工しやすい銅", iron: "硬くて丈夫な鉄", glass: "透明で、熱や酸に強く、化学的に安定なガラス", pottery: "耐熱性があり、液体を入れても溶けない土器", lead: "密度が大きく、放射線をよく吸収する鉛",
    mercury: "常温で液体で、温度に応じて一様に膨張する水銀", charcoal: "燃料にも電極にもなる炭", fat: "柔らかく加工しやすい油脂(獣皮)", wood: "軽くて加工しやすい木", sand: "硬い粒の砂", stone: "硬くて重い石", bronze: "耐久性のある青銅",
    steam: "熱と圧力を運ぶ水蒸気", alcohol: "燃えるアルコール", ice: "冷たい氷", battery: "電気を取り出せる電池", zinc: "電子を手放しやすい亜鉛", water: "水", fire: "熱" };
  const outsOf = (r) => r.out.filter((o) => IT[o] && IT[o].type !== "concept");
  function autoWhy(r) {
    const has = (id) => r.inp.includes(id), outs = outsOf(r), O = outs.map(nm).join("と") || "新しい物質", elOut = outs.find((o) => IT[o].type === "element");
    const body = r.inp.filter((i) => !["fire", "air", "water", "electricity", "charcoal", "hydrogen"].includes(i));
    const A = body.map(nm).join("・") || r.inp.map(nm).join("・");
    if (has("electricity")) return `電気分解: ${A}を${has("fire") ? "融かすと、" : "水に溶かすと、"}物質がイオンに分かれて、自由に動ける。電極に電圧をかけると、陽イオンは陰極で電子を受け取って(還元)、陰イオンは陽極で電子を手放して(酸化)、${O}が生じる。熱では分解できない安定な化合物も、電気のエネルギーで、分解できる。イオンが電子をやり取りしにくい(安定な)物質ほど、高い電圧が要る。`;
    if (r.out.includes("roasting")) return `焙焼: 硫化物などの鉱石は、そのままでは、炭素で還元しにくい。粉にして、空気中で熱すると、鉱石の硫黄が酸素と結びついて、二酸化硫黄(SO₂)として逃げ、金属は酸化物になる(2MS + 3O₂ → 2MO + 2SO₂)。酸化物にすると、炭素や水素で、還元できる。二酸化硫黄は有毒なので、換気が要る。`;
    if (elOut && has("charcoal") && has("fire")) return `還元(製錬): ${A}は、${nm(elOut)}が、酸素などと結びついた化合物。炭素は、${nm(elOut)}より、酸素と結びつく力が強いので、高温で酸素を奪い、一酸化炭素や二酸化炭素になって離れる。酸素を失った${nm(elOut)}が、単体として得られる。炭素による還元は、酸素と結びつく力が、炭素より弱い金属にしか使えない。`;
    if (elOut && has("hydrogen") && has("fire")) return `水素による還元: 水素は、${A}の酸素と結びついて、水(水蒸気)になる。酸素を失った${nm(elOut)}が、単体として得られる(MO + H₂ → M + H₂O)。炭素と違って、灰や硫黄などの不純物が混ざらないので、純度の高い金属が得られる。`;
    const red = ["aluminium", "magnesium", "calcium", "sodium", "potassium"].find(has);
    if (elOut && red) return `金属による還元: ${nm(red)}は、${nm(elOut)}より、酸素(や塩素)と結びつく力が強い(イオン化傾向が大きい)。そのため、${A}から酸素を奪い、${nm(elOut)}を遊離させる。炭素や水素では還元できない、酸素との結びつきが強い金属を取り出す方法。反応熱が大きく、高温になる。`;
    if (r.out.includes("precipitation")) return `沈殿反応: 水溶液の中では、物質はイオンに分かれている。陽イオンと陰イオンの組み合わせが変わって、水に溶けにくい塩ができると、固体(沈殿)として分かれる。ろ過すれば、固体(沈殿)と、溶液(ろ液)を分けられる。`;
    if (has("cyclotron")) return `人工核変換: サイクロトロンは、荷電粒子(陽子・重陽子・α粒子など)を電磁場で加速し、高速で標的の原子核にぶつける。粒子が原子核にぶつかって取り込まれると、陽子の数(原子番号)が変わり、別の元素の原子核ができる。自然界には残っていない不安定な元素は、こうして人工的につくる。生じた元素は放射性で、短時間で壊れることが多いため、ごく微量しか得られない。`;
    if (has("spectroscope")) return `分光分析: 元素の原子は、元素ごとに決まった波長の光だけを出す(輝線スペクトル)。分光器で光を波長ごとに分けると、含まれる元素が、光の指紋として分かる。未知の線が見つかれば、未知の元素があるしるし。その元素を含む成分を、化学的に分けて集めていく。`;
    if (has("xray")) return `X線による分析: 原子から出るX線の波長(特性X線)は、原子番号で決まる(モーズリーの法則)。これを測ると、周期表の空き番号や、微量の元素を、見つけられる。`;
    if (has("alembic") && has("fire")) return `蒸留: 物質ごとに、沸点が違う。加熱すると、沸点の低い成分から先に蒸気になり、蒸気を冷やすと、液体に戻る。この性質で、混ざったものを、成分ごとに分けて集められる。`;
    const acid = ACIDS.find(has);
    if (acid) { const other = body.filter((i) => !ACIDS.includes(i)).map(nm).join("・") || "相手"; return `酸の反応: 酸は、水中で H⁺ を出す物質。${other}と反応して、${O}ができる。酸の H⁺ が、相手の酸化物(塩基)の酸素や、炭酸イオンなどと結びついて、水や二酸化炭素になり、残った陰イオンと、金属イオンが、塩をつくる。金属なら、H⁺ に電子を渡して、水素が発生する。`; }
    if (has("air") && has("fire")) return `酸化: 空気中の酸素(O₂)が、熱によって活発になり、${A}と結びつく。生じた物質は、元の物質に、酸素が加わった分だけ重い。燃焼や、金属が熱で『灰』になる現象も、酸素との結びつき。`;
    const outTool = r.out.find((o) => IT[o] && IT[o].type === "tool");
    if (outTool) { const parts = r.inp.filter((i) => MAT[i] || (IT[i] && IT[i].type === "tool")).map((i) => MAT[i] || nm(i)); return `道具づくり: ${nm(outTool)}は、材料の性質を活かして作る。${parts.join("、")}を組み合わせると、道具として必要な性質(丈夫さ、熱の伝わりやすさ、透明さ、電気を通す・通さないなど)が得られる。`; }
    if (elOut) return `${A}から、${nm(elOut)}が取り出された。元素が化合物から取り出されるとき、化合物の結合が切れる。結びつきの強さに応じて、必要な温度や、試薬が違う。`;
    return `${r.inp.map(nm).join("と")}が反応すると、原子の組み合わせが変わり、${O}ができる。化学反応では、原子の種類と数は変わらず、結びつき方だけが変わる(質量保存の法則)。反応が起こる条件(温度・触媒・濃度)は、物質ごとに決まっている。`;
  }

  // ---- 条件の理由 ----
  const EQUIP_REASON = {
    pneumatic_trough: "水槽: 発生する気体を、水中の泡として捕まえて集めるため(水上置換)。気体は、そのままだと空気中に逃げてしまう。",
    glass_flask: "ガラス器具: 強い酸は、金属や素焼きの器を侵す。ガラスは、化学的に安定で、中の様子も見える。",
    alembic: "蒸留器: 蒸気を冷やして、液体に戻して集めるため。蒸気がそのまま逃げるのを防ぐ。",
    pressure_vessel: "高圧容器: 高い圧力や、高温の蒸気に耐え、気体が逃げないようにするため。",
    compressor: "圧縮機: 気体を高圧にして、気体の分子数が減る向きに、平衡を傾けるため(ル・シャトリエの原理)。",
    high_pressure_reactor: "高圧反応装置: 数百気圧に耐える容器が必要なため。",
    eudiometer: "ユーディオメーター: 気体の体積を測りながら、中で電気火花を飛ばすため。",
    vacuum_pump: "真空ポンプ: 管の中の空気を抜くため。",
    arc_furnace: "電気アーク炉: 燃焼では届かない超高温(約3000℃)を作るため。",
  };
  function condReasons(r) {
    const L = [], c = r.cond, T = _D.TEMPS;
    if (c) {
      const [lo, hi] = c.t;
      if (!(lo === 1 && hi === 5)) {
        const range = lo === hi ? T[lo].name : hi === 5 ? T[lo].name + "以上" : lo === 1 ? T[hi].name + "以下" : T[lo].name + "〜" + T[hi].name;
        L.push(`温度(${range}): ` + (lo >= 3 ? "固体どうしの反応や、金属の融解・還元は、原子が十分に活発に動いて、活性化エネルギーを越える高温でないと進まない。" : hi <= 2 ? "温度が高すぎると、目的の物質が分解したり、蒸発して逃げたり、別の反応が進んでしまう。" : "反応に適した温度の範囲がある。低すぎると反応が遅く、高すぎると別の反応や分解が起こる。"));
      }
      if (c.sealed === true) L.push((r.equip || []).includes("pressure_vessel") ? "密閉: 気体が逃げず、高い圧力を保てる。" : "密閉(空気を断つ): 空気中の酸素があると、材料が燃えたり酸化されたりして、目的の反応が起こらない。");
      else if (c.sealed === false) L.push("開放(空気あり): 空気中の酸素を、反応に使う(または、発生する気体を逃がす)ため。密閉すると、酸素が足りなくなる。");
      if (c.fine) L.push("粉末: 固体の反応は、粒子の表面で起こる。細かくして、表面積を増やすと、接触する機会が増え、反応が速く進む(衝突理論)。");
    }
    if (r.ratio) L.push(`配合比 ${Object.entries(r.ratio).map(([k, v]) => nm(k) + v).join(":")}: 化学反応式の係数(原子・分子の数の比)に対応する。比がずれると、余った物質が残り、目的の反応が進まない。`);
    if (r.repeat) L.push("繰り返し(分別結晶): 性質のよく似た物質は、溶解度などの差がわずかで、1回では分けきれない。結晶化と溶解を何度も繰り返して、少しずつ濃縮する。");
    (r.equip || []).forEach((e) => { if (EQUIP_REASON[e]) L.push(EQUIP_REASON[e]); });
    if (r.elec) {
      const e = r.elec;
      L.push(`電圧(${e.v[0]}V以上): イオンが電極で電子をやり取りするには、一定以上の電位差が要る。反応しにくい(安定な)物質ほど、高い電圧が必要になる。`);
      if (e.an === "inert") L.push("陽極(炭素・白金などの不活性電極): 溶けやすい金属を陽極にすると、電極そのものが酸化されて溶け出し、目的の反応が起こらない。");
      if (e.ca && e.ca[0] === "mercury") L.push("陰極(水銀): 析出した活発な金属が、水や空気と、すぐ反応して消えるのを、水銀と合金(アマルガム)にして、捕まえるため。");
      if (e.cur === 3) L.push("大電流: 大量の物質を処理するには、大量の電気(電子)が必要。(析出量は、流れた電気の量に比例する)");
      if (e.cur === 2) L.push("安定した電源: 電流が一定でないと、金属が均一に析出せず、ぼろぼろになる。ボルタ電池は、使うほど電圧が落ちる(分極)ので向かない。");
    }
    const ym = _D.YIELDS && _D.YIELDS[r.key];
    if (ym) L.push(ym.kind === "eq" ? "収率(平衡): 逆向きにも進む反応。発熱反応は、低温ほど平衡が生成物側に傾くが、反応は遅くなる。圧力を上げると、気体の分子数が減る向きに進む。温度と圧力の折り合いで、収率が決まる。"
      : ym.kind === "sel" ? "収率(最適温度): 低すぎると反応が遅く、高すぎると、副反応や、生成物の分解が起きて、収率が落ちる。最適な温度の範囲がある。"
      : ym.kind === "rate" ? "収率(反応速度): 温度が低いと、分子が活性化エネルギーを越えにくく、反応が遅い(アレニウスの式)。" : "収率(熱分解): 生じる気体が逃げられる(開放)ほど、平衡が生成物側へ進み、分解が進む。");
    return L;
  }

  // ---- 解説の取得 ----
  // r: { inp, out, cond, ratio, repeat, equip, elec, key? }
  _D.explain = function (r) {
    r = Object.assign({}, r, { key: r.key || keyOf(r.inp) });
    const cur = _D.WHY[r.key];
    return { why: cur || autoWhy(r), curated: !!cur, conds: condReasons(r) };
  };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_market.js ---- */
// 産業・市場のデータ: 品目の価格と業界、人員、工場の規模。ゲーム側(industry.js)と、検証・管理画面が共有する。
(function (_T, _rowOf, _D) {
  const IT = {}; _D.ITEM_ROWS.forEach((r) => { IT[r[0]] = { id: r[0], type: r[3], era: r[4] }; });
  _D.SECTORS = {
    prec: { name: "貴金属・宝飾", emoji: "💎", vol: 0.10 },
    metal: { name: "建設・金属", emoji: "🏗️", vol: 0.12 },
    ceram: { name: "窯業・ガラス", emoji: "🏺", vol: 0.10 },
    fuel: { name: "燃料・エネルギー", emoji: "⛽", vol: 0.25 },
    chem: { name: "化学工業", emoji: "⚗️", vol: 0.15 },
    agri: { name: "農業・食品", emoji: "🌾", vol: 0.18 },
    med: { name: "医薬・衛生", emoji: "💊", vol: 0.12 },
    elec: { name: "電子・精密", emoji: "🔌", vol: 0.20 },
    mil: { name: "火薬・軍需", emoji: "💥", vol: 0.30 },
  };
  // [id, 業界, 単価(G/単位), 月の需要(単位)] 需要は省略すると業界の標準値
  const P = [
    // 貴金属
    ["gold", "prec", 500, 6], ["silver", "prec", 220, 8], ["platinum", "prec", 650, 4], ["palladium", "prec", 500, 4], ["rhodium", "prec", 900, 2], ["iridium", "prec", 700, 2],
    ["osmium", "prec", 600, 2], ["ruthenium", "prec", 450, 3], ["diamond", "prec", 900, 3], ["silver_plated", "prec", 60, 10], ["copper_plated", "prec", 25, 10],
    // 金属・建設
    ["copper", "metal", 14, 60], ["tin", "metal", 28, 40], ["bronze", "metal", 22, 50], ["iron", "metal", 8, 120], ["lead", "metal", 7, 60], ["zinc", "metal", 11, 50], ["aluminium", "metal", 45, 40],
    ["magnesium", "metal", 40, 30], ["titanium", "metal", 70, 25], ["tungsten", "metal", 80, 20], ["nickel", "metal", 35, 30], ["chromium", "metal", 38, 30], ["manganese", "metal", 20, 40], ["cobalt", "metal", 45, 20],
    ["molybdenum", "metal", 55, 20], ["vanadium", "metal", 60, 15], ["pure_copper", "metal", 24, 50], ["lime", "metal", 3, 150], ["slaked_lime", "metal", 3, 120], ["limestone", "metal", 1, 200], ["stone", "metal", 1, 200], ["sand", "metal", 1, 200], ["asphalt", "metal", 6, 80],
    ["mercury", "metal", 40, 20], ["wood", "metal", 1, 200],
    // 窯業・ガラス
    ["pottery", "ceram", 4, 120], ["glass", "ceram", 9, 100], ["lens", "ceram", 60, 15], ["earth", "ceram", 1, 150], ["borax", "ceram", 8, 60], ["alumina", "ceram", 12, 60], ["zircon", "ceram", 30, 20], ["fluorite", "ceram", 12, 30],
    // 燃料・エネルギー
    ["charcoal", "fuel", 2, 200], ["petroleum", "fuel", 6, 200], ["kerosene", "fuel", 10, 150], ["gasoline", "fuel", 14, 150], ["heavy_oil", "fuel", 5, 150], ["methane", "fuel", 7, 100], ["propane", "fuel", 9, 80], ["alcohol", "fuel", 12, 80],
    ["hydrogen", "fuel", 12, 40], ["methanol", "fuel", 15, 80], ["uranium", "fuel", 160, 8], ["uranium_ore", "fuel", 30, 20], ["thorium", "fuel", 120, 6], ["battery", "fuel", 40, 20], ["acetylene", "fuel", 10, 40],
    // 化学工業
    ["sulfuric", "chem", 12, 150], ["nitric", "chem", 15, 80], ["hcl", "chem", 10, 100], ["naoh", "chem", 12, 120], ["koh", "chem", 14, 60], ["soda_ash", "chem", 9, 150], ["lye", "chem", 4, 100], ["sulfur", "chem", 5, 120],
    ["chlorine", "chem", 11, 80], ["plastic", "chem", 30, 100], ["benzene", "chem", 16, 60], ["toluene", "chem", 16, 60], ["acetone", "chem", 15, 60], ["acetic_acid", "chem", 10, 80], ["aqua_regia", "chem", 25, 10],
    ["ethylene", "chem", 14, 100], ["propylene", "chem", 14, 80], ["hydrogen_peroxide", "chem", 20, 40], ["alum", "chem", 6, 60], ["carbide", "chem", 12, 50], ["chlorate", "chem", 14, 40], ["vitriol", "chem", 5, 60],
    ["potassium_permanganate", "chem", 22, 20], ["co2", "chem", 2, 100], ["oxygen", "chem", 6, 80], ["nitrogen", "chem", 4, 80],
    // 農業・食品
    ["salt", "agri", 3, 250], ["wine", "agri", 12, 100], ["fruit", "agri", 2, 150], ["milk", "agri", 2, 120], ["glucose", "agri", 6, 100], ["fertilizer", "agri", 8, 200], ["ammonia", "agri", 18, 120],
    ["ammonium_nitrate", "agri", 14, 120], ["urea", "agri", 12, 150], ["saltpeter", "agri", 8, 60], ["ammonium_chloride", "agri", 6, 60], ["fat", "agri", 3, 120], ["seawater", "agri", 0.2, 300], ["kelp", "agri", 2, 80],
    // 医薬・衛生
    ["soap", "med", 8, 150], ["penicillin", "med", 90, 30], ["radium", "med", 800, 3], ["distilled_water", "med", 2, 100], ["iodine", "med", 60, 20], ["nucleic", "med", 70, 15], ["lithium", "med", 50, 20],
    ["fructose", "med", 8, 40], ["lactic_acid", "med", 10, 40], ["phenolphthalein", "med", 30, 10],
    // 電子・精密
    ["silicon", "elec", 55, 40], ["semiconductor", "elec", 90, 30], ["transistor", "elec", 120, 40], ["ic", "elec", 400, 30], ["vacuum_tube", "elec", 80, 30], ["germanium", "elec", 150, 10], ["gallium", "elec", 200, 8],
    ["neodymium", "elec", 100, 15], ["indium", "elec", 150, 8], ["thermometer", "elec", 25, 20], ["balance", "elec", 60, 10], ["dynamo", "elec", 180, 10], ["electromagnet", "elec", 60, 20], ["steam_engine", "elec", 300, 5],
    // 火薬・軍需
    ["gunpowder", "mil", 30, 60], ["phosphorus", "mil", 35, 30],
  ];
  _D.MARKET = {};
  P.forEach(([id, sec, price, dem]) => { if (IT[id]) _D.MARKET[id] = { sec, price, dem }; });
  _D.MARKET_UNKNOWN = P.filter(([id]) => !IT[id]).map((r) => r[0]); // 検証用(存在しないID)
  // 明示がない品目の既定: 元素・化合物・素材。道具・概念は売れない
  const DEF = { element: ["chem", 25, 20], compound: ["chem", 9, 40], material: ["metal", 2, 80] };
  const NOT_SELL = new Set(["fire", "water", "air", "steam", "ice", "electricity", "freezing_mixture", "dry_ice", "liquid_air"]);
  _D.marketOf = function (id) {
    if (NOT_SELL.has(id)) return null;
    if (_D.MARKET[id]) return _D.MARKET[id];
    const it = IT[id]; if (!it || !DEF[it.type]) return null;
    const d = DEF[it.type];
    // 新しい時代の稀少元素ほど高価・少量需要
    const k = it.type === "element" ? 1 + (it.era - 1) * 0.6 : 1;
    return { sec: it.type === "element" && it.era >= 4 ? "med" : d[0], price: Math.round(d[1] * k * 10) / 10, dem: it.type === "element" && it.era >= 4 ? 4 : d[2], auto: true };
  };
  _D.sellable = (id) => !!_D.marketOf(id);

  // ---- 人員 ----
  _D.STAFF = {
    assistant: { name: "助手", emoji: "🧑‍🔬", era: 1, salary: 15, hire: 30, max: 5, desc: "毎月、知識ポイント+1。実験の下ごしらえをしてくれる。" },
    engineer: { name: "技師", emoji: "👷", era: 2, salary: 40, hire: 90, max: 5, desc: "工場の生産量+10%、歩留まり+3%(1人あたり)。" },
    salesman: { name: "営業担当", emoji: "🤝", era: 2, salary: 35, hire: 70, max: 5, desc: "販売価格+5%(1人あたり)。" },
    safety: { name: "安全管理者", emoji: "⛑️", era: 3, salary: 50, hire: 120, max: 3, desc: "工場事故の確率を、1人あたり3分の1減らす。" },
    scientist: { name: "研究員", emoji: "🔬", era: 3, salary: 80, hire: 200, max: 5, desc: "毎月、知識ポイント+3。" },
  };
  // 工場の規模(月産の上限と建設費の倍率)
  _D.PLANT_LV = [null, { name: "工房", cap: 20, mult: 1, up: 0.12 }, { name: "工場", cap: 60, mult: 3, up: 0.10 }, { name: "大工場", cap: 200, mult: 9, up: 0.09 }];
  _D.GOLD_START = 250;
  _D.DAYS_PER_MONTH = 30;
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_invest.js ---- */
// 資金・知識の使い道: 研究所の拡張、産業技術(工程の改良の研究)、特許。ゲーム・管理画面・検証で共有する。
(function (_T, _rowOf, _D) {
  // 研究所の段階(資金と知識ポイントで、拡張する)
  _D.LAB_LV = [null,
    { name: "実験室", gold: 0, pt: 0, era: 1, ptm: 0, staff: 0, patents: 3, desc: "小さな実験室。助手が、数人働ける。" },
    { name: "研究棟", gold: 300, pt: 10, era: 2, ptm: 3, staff: 1, patents: 5, desc: "専用の建物と、書庫。毎月の研究で、知識+3。人員の上限+1。" },
    { name: "研究所", gold: 1500, pt: 30, era: 3, ptm: 8, staff: 2, patents: 7, desc: "分析室・図書室・工房を備える。毎月、知識+8。人員の上限+2。" },
    { name: "総合研究所", gold: 8000, pt: 80, era: 4, ptm: 16, staff: 3, patents: 9, desc: "多くの部門を持つ、企業の研究所。毎月、知識+16。人員の上限+3。" },
    { name: "先端研究センター", gold: 40000, pt: 200, era: 4, ptm: 30, staff: 5, patents: 12, desc: "最先端の設備と、大勢の研究者。毎月、知識+30。人員の上限+5。" },
    // 後半の資金の使い道: 第4期の月収は、数万〜十万Gに達し、資金が余るので、巨額の投資で、知識(毎月の伸び)だけを、さらに高める段階を足した。人員・特許・研究員の枠は増やさない(増やすと、月収まで伸びて、研究の効きが、また強くなる)
    { name: "国際共同研究機構", gold: 250000, pt: 300, era: 4, ptm: 50, staff: 5, patents: 12, desc: "世界の研究機関と、共同で研究する。毎月、知識+50。(人員・特許の枠は、前の段階と同じ)" },
    { name: "科学財団", gold: 1200000, pt: 600, era: 4, ptm: 90, staff: 5, patents: 12, desc: "基礎科学に、惜しみなく投じる。毎月、知識+90。(人員・特許の枠は、前の段階と同じ)" },
  ];
  // 産業技術: 工場の効率を、全体として高める研究 (cap=生産量, cost=原料費の削減, yadd=歩留まり, price=売値, ovh=管理費の削減, dem=需要)
  _D.IND_TECHS = [
    { id: "parts", name: "規格化と分業", era: 1, gold: 60, pt: 4, fx: { cap: 0.10 }, desc: "道具や部品の規格を揃え、作業を分担する。生産量+10%。" },
    { id: "waterpower", name: "水車・風車の動力", era: 1, gold: 100, pt: 6, fx: { cost: 0.05 }, desc: "人力を、水と風の力で置き換える。原料・燃料費−5%。" },
    { id: "bookkeeping", name: "複式簿記", era: 2, gold: 150, pt: 8, fx: { ovh: 0.20 }, desc: "お金の流れを、正確に記録する。管理費−20%。" },
    { id: "guild", name: "同業組合と品質の保証", era: 2, gold: 250, pt: 12, fx: { price: 0.05 }, req: ["parts"], desc: "品質を保証して、信用を得る。売値+5%。" },
    { id: "steampower", name: "蒸気動力の工場", era: 3, gold: 800, pt: 25, fx: { cap: 0.20 }, req: ["waterpower"], desc: "蒸気機関で、工場の機械を動かす。生産量+20%。" },
    { id: "analysis", name: "分析化学による品質管理", era: 3, gold: 900, pt: 25, fx: { yadd: 0.03 }, desc: "製品を分析して、不良を減らす。歩留まり+3%。" },
    { id: "process", name: "連続プロセスと計測", era: 3, gold: 1500, pt: 35, fx: { cost: 0.08, yadd: 0.02 }, req: ["analysis"], desc: "温度や圧力を測りながら、連続で生産する。原料費−8%、歩留まり+2%。" },
    { id: "recycle", name: "副産物・未反応原料の再利用", era: 4, gold: 4000, pt: 60, fx: { cost: 0.05 }, req: ["process"], desc: "捨てていたものを、原料に使う。原料費−5%。" },
    { id: "automation", name: "自動制御とコンピュータ", era: 4, gold: 9000, pt: 90, fx: { cap: 0.10, ovh: 0.10 }, req: ["steampower", "process"], desc: "機械が、機械を制御する。生産量+10%、管理費−10%。" },
    { id: "global", name: "国際市場と広告", era: 4, gold: 12000, pt: 80, fx: { price: 0.02, dem: 0.03 }, req: ["guild"], desc: "世界に売る。売値+2%、需要+3%。" },
  ];
  // 特許: 製法の権利。毎月のライセンス収入と、自社工場の売値の上乗せ
  // 学術の殿堂(知識の使い道): 知識(pt)を払って、ランクを上げる。ランクごとの、ささやかな特典(ヒントの費用・新しい発見ごとの知識・依頼の知識)と、称号。
  //   費用 = base × growth^(いまのランク)。特典は perks の順に、使い切ったあとは、称号だけ(際限なく、上げられる)。第3期から。イージーでも使える(資金はいらない)。
  //   perks: [種類, 量] — hint=ヒントの費用 −量(最低 1) / disc=新しい発見ごとの知識 +量 / order=依頼の知識 +量
  _D.HALL = {
    base: 120, growth: 1.45, minEra: 3,
    perks: [["hint", 1], ["disc", 1], ["order", 1], ["hint", 1], ["disc", 1], ["order", 2]],
    titles: ["見習い学徒", "学士", "修士", "博士", "教授", "碩学", "賢者", "大賢者", "知の巨人", "歴史に名を残す学者"],
    generic: "知の頂 第{0}位",
  };
  _D.PATENT = { royalty: 0.30, bonus: 0.20, payback: 12, desc: "毎月、需要×単価の30%のライセンス収入。自社の売値も+20%。取得費は、収入の約1年分。" };
  // 工程の改良(品目ごと): 最大3段階。原料費−8%/段階、歩留まり+3%/段階
  _D.IMPROVE = { max: 3, goldMul: 0.6, ptMul: 4 };
  // 資金が余りすぎないための、構造的な歯止め(第4期は、全部の使い道の合計 約320万Gに、67か月で届き、その後は、際限なく余った)。
  //   法人税(累進): 月の利益のうち、[上限(G), 税率] の段ごとに課税する。第1〜2期は、月の利益が 3,000G を超えないので、かからない。
  //   管理費の尾: 工場が 15 か所を超えると、管理・物流・競争の費用が、急に重くなる。
  //   (効果: 第4期の月収 約92,000G → 約36,000G、全部の使い道に届く月 67 → 118か月。確かめ方: node tools/econ.js)
  _D.TAX = [[3000, 0], [10000, 0.20], [30000, 0.40], [1e12, 0.60]];
  _D.OVH = { coef: 20, exp: 1.6, tail: { n: 15, coef: 30, exp: 1.8 } };
  // 時代の移行の助成金: 資金が少ないまま、第3期・第4期に入ったとき、最初の手頃な工場を建てられる額まで、国が、1度だけ、補う(ノーマルのみ)
  _D.ERA_AID = [0, 0, 0, 1500, 2500];
  // 大型プロジェクト(使い道が尽きたあとの、際限のない使い道): 順番に、1つずつ挑む。費用は、毎回、増えていく(費用 = base × growth^(これまでの数))。
  //   報いは、知識(その場で +ptBase+ptStep×番号)と、毎月の知識 +ptmEach(積み重なる)。月収には、効かない(効くと、資金が、さらに余るので)。
  //   最初の 10 件には名前がある。それ以降は「第n次 国際科学プロジェクト」。ノーマルのみ。第3期・研究所の第3段階(研究所)から(最初の費用 40万G に、資金が届くのは、50か月ほど先なので、研究所の段階では、足止めしない)。
  _D.PROJECTS = {
    base: 400000, growth: 1.6, minEra: 3, minLab: 3, ptBase: 40, ptStep: 20, ptmEach: 1,
    names: [
      ["🔭", "巨大望遠鏡と宇宙観測網", "宇宙の果てを見る、世界規模の観測施設。"],
      ["🧬", "国際ゲノム計画", "生き物の設計図を、すべて読み解く。"],
      ["⚛️", "大型加速器", "原子より小さな世界を、探る巨大な装置。"],
      ["🌡️", "全球気候観測網", "地球の気候を、世界中で、見守る。"],
      ["🔥", "核融合実験炉", "太陽のエネルギーを、地上で、起こす。"],
      ["🧠", "量子コンピュータ研究網", "量子の性質で、計算する機械に挑む。"],
      ["🌊", "深海・極地の観測基地", "人の行けない海と氷の下を、調べる。"],
      ["🌙", "月面の研究基地", "月に、研究所を建てる。"],
      ["☀️", "宇宙太陽光発電", "宇宙で集めた太陽の光を、地上へ送る。"],
      ["🚀", "太陽系外への探査機", "星々の世界へ、最初の使者を送る。"],
    ],
    generic: ["🌐", "第{0}次 国際科学プロジェクト", "各国と共同で、新しい基礎科学の課題に挑む。"],
  };
  // 科学基金(使い道の、もう一つの列): 好きな額を、寄付できる(取り戻せない)。元本が 2倍になるごとに、毎月の知識 +1(元本が base 未満なら 0)。
  //   段階式のプロジェクトと違い、資産に合わせて、いくらでも入れられる。見返りは、知識だけで、月収には効かない。
  //   称号は、元本に応じた、飾り(効果なし)。第3期・研究所の第3段階から。ノーマルのみ。
  _D.FUND = {
    base: 200000, minEra: 3, minLab: 3, steps: [100000, 1000000, 10000000],
    titles: [[0, "無名の寄付者"], [1e6, "地域の篤志家"], [1e7, "科学の後援者"], [1e8, "世界的な財団"], [1e9, "文明の支柱"], [1e10, "歴史に名を残す篤志家"]],
  };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_risk.js ---- */
// 研究所のメンバー(専門分野)と、災害・不況への備え(保険・備蓄・予備費)。ゲーム・管理画面・検証で共有する。
(function (_T, _rowOf, _D) {
  // ---- 研究所のメンバー: 1人ずつ、専門分野と固有の能力を持つ ----
  // fx: sp{業界:売値+x} sc{業界:原料費-x} cap(生産量) yadd(歩留まり) ovh(管理費-x) ptm(毎月の知識) safety(事故の確率-x) disc(発見の謝礼+x) pdisc(特許費-x) imp(工程改良費-x) disaster(災害の被害-x) premium(保険料-x)
  _D.MEMBER_SLOTS = [0, 2, 3, 4, 6, 8, 8, 8]; // 研究所の段階ごとの、メンバーの枠
  _D.MEMBERS = [
    { id: "m_smith", name: "冶金の親方", emoji: "⚒️", field: "冶金", era: 1, gold: 80, pt: 3, salary: 12, fx: { sc: { metal: 0.10 }, sp: { metal: 0.08 } }, desc: "金属の扱いに長けた職人頭。建設・金属の原料費−10%、売値+8%。" },
    { id: "m_potter", name: "窯業の名工", emoji: "🏺", field: "窯業", era: 1, gold: 80, pt: 3, salary: 12, fx: { sc: { ceram: 0.10 }, sp: { ceram: 0.10 } }, desc: "窯の火加減を知り尽くした名工。窯業・ガラスの原料費−10%、売値+10%。" },
    { id: "m_alchemist", name: "錬金術師", emoji: "⚗️", field: "錬金術", era: 2, gold: 150, pt: 6, salary: 20, fx: { disc: 0.5, ptm: 1 }, desc: "何でも試してみる実験家。発見の謝礼+50%、毎月の知識+1。" },
    { id: "m_pharma", name: "薬学者", emoji: "💊", field: "薬学", era: 2, gold: 200, pt: 8, salary: 28, fx: { sp: { med: 0.12 }, sc: { med: 0.10 } }, desc: "薬草と薬の専門家。医薬・衛生の売値+12%、原料費−10%。" },
    { id: "m_inorg", name: "無機化学者", emoji: "🧂", field: "無機化学", era: 3, gold: 500, pt: 15, salary: 55, fx: { sc: { chem: 0.08 }, yadd: 0.01 }, desc: "酸・塩基・塩の専門家。化学工業の原料費−8%、歩留まり+1%。" },
    { id: "m_organic", name: "有機化学者", emoji: "🧬", field: "有機化学", era: 3, gold: 600, pt: 18, salary: 65, fx: { sp: { chem: 0.08, agri: 0.05 }, pdisc: 0.20 }, desc: "炭素化合物の専門家。化学工業の売値+8%、農業・食品+5%、特許の取得費−20%。" },
    { id: "m_analyst", name: "分析化学者", emoji: "🔬", field: "分析化学", era: 3, gold: 500, pt: 15, salary: 55, fx: { yadd: 0.02, safety: 0.25, ptm: 2 }, desc: "成分を、正確に量る専門家。歩留まり+2%、事故の確率−25%、毎月の知識+2。" },
    { id: "m_electro", name: "電気化学者", emoji: "🔋", field: "電気化学", era: 3, gold: 600, pt: 18, salary: 65, fx: { sp: { elec: 0.12 }, sc: { elec: 0.08, fuel: 0.08 } }, desc: "電池・電気分解の専門家。電子・精密の売値+12%、原料費−8%、燃料も−8%。" },
    { id: "m_safety", name: "安全衛生の専門家", emoji: "⛑️", field: "安全管理", era: 3, gold: 450, pt: 12, salary: 50, fx: { safety: 0.40, disaster: 0.20 }, desc: "事故を未然に防ぐ。事故の確率−40%、災害の被害−20%。" },
    { id: "m_actuary", name: "経営・保険数理の専門家", emoji: "📊", field: "経営", era: 3, gold: 500, pt: 12, salary: 60, fx: { premium: 0.25, ovh: 0.10 }, desc: "リスクを数字で測る。保険料−25%、管理費−10%。" },
    { id: "m_catalyst", name: "触媒化学者", emoji: "🧲", field: "触媒", era: 4, need: "catalyst", gold: 1500, pt: 40, salary: 130, fx: { yadd: 0.03, imp: 0.30 }, desc: "触媒の専門家。歩留まり+3%、工程の改良費−30%。" },
    { id: "m_chemeng", name: "化学工学者", emoji: "🏗️", field: "化学工学", era: 4, gold: 1800, pt: 45, salary: 150, fx: { cap: 0.10, ovh: 0.10 }, desc: "大規模な装置の設計者。生産量+10%、管理費−10%。" },
    { id: "m_materials", name: "材料科学者", emoji: "💎", field: "材料科学", era: 4, gold: 2000, pt: 50, salary: 160, fx: { sp: { elec: 0.08, metal: 0.08, ceram: 0.08 } }, desc: "新素材の専門家。電子・金属・窯業の売値+8%。" },
    { id: "m_nuclear", name: "原子物理学者", emoji: "☢️", field: "原子核物理", era: 4, need: "radioactivity", gold: 2500, pt: 60, salary: 200, fx: { sp: { fuel: 0.15, med: 0.08 }, ptm: 3 }, desc: "原子核の専門家。燃料・エネルギーの売値+15%、医薬+8%、毎月の知識+3。" },
    { id: "m_biochem", name: "生化学者", emoji: "🧫", field: "生化学", era: 4, gold: 2200, pt: 55, salary: 180, fx: { sp: { med: 0.10, agri: 0.10 } }, desc: "生命の分子の専門家。医薬の売値+10%、農業・食品+10%。" },
  ];
  // ---- 災害・不況のイベント(毎月、確率で起こる) ----
  // type: disaster(工場の被害) / effect(数か月続く、売値・需要・原料費・生産量の変化)。 sev=被害の割合 scope=被害を受ける工場の割合
  _D.EVENTS = [
    { id: "quake", name: "大地震", emoji: "🌋", p: 0.006, era: 1, type: "disaster", sev: 0.35, scope: 1, desc: "揺れで、すべての工場が、被害を受けた。" },
    { id: "flood", name: "洪水", emoji: "🌊", p: 0.010, era: 1, type: "disaster", sev: 0.40, scope: 0.4, desc: "川が氾濫し、一部の工場が、水に浸かった。" },
    { id: "fire", name: "工場火災", emoji: "🔥", p: 0.014, era: 1, type: "disaster", sev: 0.55, scope: "one", desc: "1つの工場から、火が出て、焼けた。" },
    { id: "shortage", name: "原料の高騰", emoji: "📈", p: 0.020, era: 1, type: "effect", months: 3, fx: { cost: 0.30 }, desc: "原料が不足して、値上がりしている(原料費+30%)。備蓄があると、抑えられる。" },
    { id: "boom", name: "好景気", emoji: "🎉", p: 0.020, era: 2, type: "effect", months: 4, fx: { price: 0.12 }, desc: "景気がよく、よく売れる(売値+12%)。" },
    { id: "recession", name: "不況", emoji: "📉", p: 0.015, era: 2, type: "effect", months: 4, fx: { price: -0.20, dem: -0.15 }, desc: "景気が冷え込み、売れ行きが落ちた(売値−20%、需要−15%)。" },
    { id: "war", name: "戦争", emoji: "⚔️", p: 0.008, era: 2, type: "effect", months: 8, fx: { sp: { mil: 0.50, metal: 0.25, fuel: 0.20, med: 0.15 }, price: -0.08 }, desc: "戦争が始まり、軍需・金属・燃料の需要が急増したが、ほかは落ち込んだ。" },
    { id: "strike", name: "労働争議", emoji: "✊", p: 0.008, era: 3, type: "effect", months: 2, fx: { cap: -0.30 }, desc: "工場で、労働争議が起こり、生産が落ちた(生産量−30%)。" },
    { id: "regulation", name: "環境規制の強化", emoji: "🌱", p: 0.010, era: 3, type: "effect", months: 12, fx: { sc: { chem: -0.15, fuel: -0.15 } }, desc: "公害対策が義務づけられ、化学工業・燃料の費用が増えた(原料費+15%)。" },
    { id: "panic", name: "金融恐慌", emoji: "💥", p: 0.004, era: 3, type: "effect", months: 6, fx: { dem: -0.35, price: -0.10 }, desc: "恐慌で、世界中の取引が冷え込んだ(需要−35%、売値−10%)。" },
  ];
  // ---- 備え ----
  // 保険: 災害・事故の損失の一部を、補償する。保険料は、工場の建設費の合計に対する割合(毎月)
  _D.INSURANCE = [{ name: "未加入", cover: 0, rate: 0 }, { name: "火災保険", cover: 0.40, rate: 0.0012, era: 1, gold: 0 }, { name: "総合保険", cover: 0.70, rate: 0.0025, era: 2, gold: 0 }, { name: "全災害保険", cover: 0.90, rate: 0.0042, era: 3, gold: 0 }];
  // 備蓄: 原料の備蓄。原料の高騰の影響を、減らす(一度の費用+毎月の保管費)
  _D.STOCK = [{ name: "なし", mit: 0, gold: 0, up: 0 }, { name: "小さな倉庫", mit: 0.40, gold: 200, up: 8, era: 1 }, { name: "大きな倉庫", mit: 0.70, gold: 900, up: 25, era: 2 }, { name: "戦略備蓄", mit: 0.90, gold: 4000, up: 80, era: 3 }];
  // 予備費: 黒字の一定割合を、積み立てる。赤字の月に、使う
  _D.RESERVE = [0, 0.10, 0.20, 0.35];
  // 防災・リスク管理の産業技術
  _D.IND_TECHS.push(
    { id: "firebreak", name: "耐火・耐震の設計", era: 2, gold: 300, pt: 10, fx: { disaster: 0.30 }, desc: "石造り・防火壁・免震。災害の被害−30%。" },
    { id: "actuarial", name: "保険数理とリスク管理", era: 3, gold: 1000, pt: 25, fx: { premium: 0.30 }, req: ["bookkeeping"], desc: "確率で、危険を測る。保険料−30%。" },
    { id: "inventory", name: "在庫・調達の管理", era: 3, gold: 1200, pt: 25, fx: { stock: 0.30 }, req: ["bookkeeping"], desc: "原料を、複数の産地から、買い付ける。原料高騰の影響−30%。" },
    { id: "ergonomics", name: "安全工学", era: 4, gold: 3500, pt: 50, fx: { safety: 0.30, disaster: 0.15 }, req: ["firebreak"], desc: "設計の段階から、事故を防ぐ。事故の確率−30%、災害の被害−15%。" }
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_uses.js ---- */
// 産業・生活での用途(学習用)。元素・化合物・素材ごとに、何に使われるかを説明する。
(function (_T, _rowOf, _D) {
  const U = {};
  const add = (o) => Object.assign(U, o);
  // ================= 元素 =================
  add({
    hydrogen: "アンモニア合成(肥料)・石油精製・燃料電池やロケット燃料。最も軽い気体で、将来のクリーンエネルギーとして期待される。",
    helium: "気球・飛行船、MRIなどの超低温冷却、溶接の保護ガス。燃えず、非常に軽く、沸点が極めて低い。",
    lithium: "充電池(リチウムイオン電池)、ガラス・陶器の添加剤、精神安定薬。最も軽い金属で、電池に向く。",
    beryllium: "X線の窓、航空・宇宙機器、バネ(ベリリウム銅)。軽くて硬く、X線をよく通す。",
    boron: "耐熱ガラス(ホウケイ酸ガラス)、洗剤・ほう酸、原子炉の制御材。中性子をよく吸収する。",
    carbon: "鉄鋼の製造(還元剤・合金成分)、燃料、電極、鉛筆(黒鉛)、宝石・工具(ダイヤモンド)。生命と有機化学の中心。",
    nitrogen: "アンモニア・肥料・火薬の原料、食品の酸化防止、液体窒素の冷却。空気の約78%を占める。",
    oxygen: "製鉄・製鋼、溶接、医療用の呼吸、ロケットの酸化剤、下水処理。燃焼と呼吸に不可欠。",
    fluorine: "フッ素樹脂(テフロン)、歯磨き粉のフッ化物、冷媒、ウラン濃縮。最も反応性が高い非金属。",
    neon: "ネオンサイン、レーザー、冷却剤。放電すると赤橙色に光る。",
    sodium: "石鹸・ガラス・紙の原料(水酸化ナトリウム)、街灯(ナトリウムランプ)、原子炉の冷却材、食塩。",
    magnesium: "軽合金(航空機・自動車・ノートPC)、閃光・花火、制酸剤、植物の葉緑素。マグネシウムが燃えると白く強く光る。",
    aluminium: "飲料缶、窓枠、航空機、送電線、調理器具。軽く、錆びにくく、電気をよく通す。精錬に大量の電力が要る。",
    silicon: "半導体(コンピュータ・太陽電池)、ガラス、セメント、シリコーン樹脂。現代の電子産業の基礎。",
    phosphorus: "肥料(リン酸)、マッチ、洗剤、DNA・ATPなど生命に不可欠な元素、鉄鋼の添加剤。",
    sulfur: "硫酸の原料(世界で最も多く作られる化学薬品)、ゴムの加硫、火薬・マッチ、農薬。",
    chlorine: "水道水の殺菌、漂白剤、塩化ビニル樹脂(塩ビ管)、溶剤。有毒だが、衛生を大きく改善した。",
    argon: "電球・蛍光灯の封入ガス、溶接の保護ガス。反応しないので、酸化を防ぐ。",
    potassium: "カリ肥料(植物の三大栄養素の1つ)、ガラス・石鹸の原料、花火の色づけ。",
    calcium: "セメント・石灰(建築)、骨や歯の成分、製鉄の脱硫、乾燥剤、チョーク。",
    scandium: "航空機用の軽量合金、スポーツ用品、高輝度ランプ。メンデレーエフが予言した元素。",
    titanium: "航空機・人工関節・メガネフレーム・白色顔料(酸化チタン)。軽く、強く、錆びない。",
    vanadium: "高張力鋼(工具・バネ)、硫酸製造の触媒、大型蓄電池。鋼に少量加えると、強度が上がる。",
    chromium: "ステンレス鋼(錆びない鉄)、クロムめっき、顔料、皮なめし。",
    manganese: "鉄鋼の脱酸・強化(必須の添加剤)、乾電池、ガラスの色消し・色づけ。",
    iron: "建築・橋・鉄道・自動車・機械などあらゆる構造物(鋼)、血液のヘモグロビン。文明を支える最も重要な金属。",
    cobalt: "青い顔料・ガラス、強力な磁石、リチウムイオン電池の電極、耐熱合金、がん治療(コバルト60)。",
    nickel: "ステンレス鋼、硬貨、めっき、充電池、水素化の触媒(マーガリンの製造)。",
    copper: "電線・電気機器(電気をよく通す)、給水管、硬貨、青銅・黄銅の原料、屋根材。",
    zinc: "鉄のめっき(トタン・亜鉛引き)、黄銅の原料、乾電池、日焼け止め、塗料。",
    gallium: "LED・半導体レーザー・太陽電池(ヒ化ガリウム)、体温で融ける金属。",
    germanium: "初期のトランジスタ、光ファイバー、赤外線レンズ。メンデレーエフが予言した元素(エカケイ素)。",
    arsenic: "半導体(ヒ化ガリウム)、木材の防腐、かつての殺虫剤・毒薬。猛毒で、歴史上の毒殺事件でも有名。",
    selenium: "コピー機の感光体、ガラスの赤い着色、太陽電池、必須微量元素。",
    bromine: "難燃剤、写真の感光材、医薬品、かつての鎮静剤。常温で液体の数少ない元素。",
    krypton: "高性能の電球、フラッシュランプ、レーザー。",
    rubidium: "原子時計、光電管、研究用の真空管。",
    strontium: "花火の赤い炎色、昔のブラウン管ガラス、骨の研究。",
    yttrium: "テレビ・LEDの蛍光体(赤)、レーザー結晶、超伝導体。",
    zirconium: "原子炉の燃料被覆管(中性子を吸収しにくい)、耐火物、人工宝石(ジルコニア)。",
    niobium: "超伝導磁石(MRI)、高張力鋼、ジェットエンジンの合金。",
    molybdenum: "高強度・耐熱の特殊鋼、潤滑剤(二硫化モリブデン)、石油精製の触媒。",
    technetium: "医療診断(テクネチウム99mが、骨・心臓の画像診断で最も使われる)。最初の人工元素。",
    ruthenium: "電子部品の抵抗体、白金・パラジウムの硬化、触媒。",
    rhodium: "自動車の排ガス浄化の触媒、高級めっき(宝飾)。最も高価な貴金属の1つ。",
    palladium: "自動車の排ガス触媒、電子部品、歯科材料、水素の貯蔵・精製。",
    silver: "貨幣・宝飾、食器、鏡、写真(感光材)、電気接点、抗菌材。電気伝導率が最も高い金属。",
    cadmium: "ニッカド電池、黄色の顔料、めっき、原子炉の制御棒。毒性があり、現在は使用が減っている。",
    indium: "液晶ディスプレイ・タッチパネルの透明電極(ITO)、低融点はんだ。",
    tin: "青銅の材料、はんだ、ブリキ(缶詰の缶)、ガラスの製造(フロートガラス)。",
    antimony: "難燃剤、鉛蓄電池の合金、活字合金、古代のアイシャドウ(コール)。",
    tellurium: "太陽電池(テルル化カドミウム)、熱電素子、合金の被削性改善。",
    iodine: "消毒薬(ヨードチンキ)、甲状腺ホルモンの材料、レントゲン造影剤、写真。",
    xenon: "高輝度ランプ(自動車ライト)、麻酔、イオンエンジン(宇宙探査機)。",
    caesium: "高精度の原子時計(1秒の定義)、光電管、石油掘削の泥水。",
    barium: "胃のX線造影剤(硫酸バリウム)、花火の緑色、塗料、真空管の吸着材。",
    lanthanum: "カメラ・望遠鏡の高性能レンズ、水素吸蔵合金(ニッケル水素電池)。",
    cerium: "ガラスの研磨剤、排ガス触媒、ライターの発火石(着火合金)。",
    praseodymium: "黄緑色のガラス・セラミック着色、強力な磁石の添加剤。",
    neodymium: "強力な永久磁石(モーター・ヘッドホン・ハードディスク)、レーザー。",
    promethium: "夜光塗料(放射線を出す)、原子力電池。ほぼ天然には存在しない。",
    samarium: "耐熱性の強力な磁石、原子炉の制御材。",
    europium: "蛍光灯・テレビの蛍光体(赤)、ユーロ紙幣の偽造防止インク。",
    gadolinium: "MRIの造影剤、原子炉の制御材、光磁気ディスク。",
    terbium: "蛍光灯・テレビの蛍光体(緑)、磁気を歪める合金(ソナー)。",
    dysprosium: "高温でも使える強力な磁石(電気自動車のモーター)。",
    holmium: "医療用レーザー(結石破砕)、最強クラスの磁場を作る磁極材。",
    erbium: "光ファイバー通信の光増幅器(インターネット回線)、ガラスのピンク着色。",
    thulium: "携帯型X線装置、医療用レーザー。",
    ytterbium: "高精度の光時計、ステンレス鋼の改良、レーザー。",
    lutetium: "医療のPET診断(検出器)、石油精製の触媒。",
    hafnium: "原子炉の制御棒、半導体の絶縁膜、ジェットエンジンの合金。",
    tantalum: "スマートフォンなどの小型コンデンサー、手術用器具・人工骨(体に優しい金属)。",
    tungsten: "白熱電球のフィラメント、超硬工具(切削)、砲弾の貫通芯。全金属で融点が最も高い。",
    rhenium: "ジェットエンジンのタービン翼(超耐熱合金)、石油精製の触媒。",
    osmium: "万年筆のペン先・計測器の接点(非常に硬い合金)、指紋検出。最も密度が高い元素の1つ。",
    iridium: "点火プラグ、るつぼ、国際キログラム原器(白金イリジウム合金)。",
    platinum: "自動車の排ガス触媒、宝飾、化学実験器具、がん治療薬(シスプラチン)、燃料電池。",
    gold: "宝飾・貨幣・通貨の裏づけ、電子部品の接点、歯科、金箔。錆びず、永く輝く。",
    mercury: "温度計・血圧計、蛍光灯、歯科のアマルガム、金の精錬(アマルガム法)。毒性が高く、現在は禁止が進む。",
    thallium: "核医学の心臓診断、赤外線用レンズ。猛毒で、かつては殺鼠剤。",
    lead: "鉛蓄電池(自動車のバッテリー)、放射線の遮蔽、はんだ、昔のガラス・顔料(鉛白)。毒性があり、現在は代替が進む。",
    bismuth: "胃腸薬、低融点合金(スプリンクラー)、化粧品の顔料。鉛の毒性のない代替品。",
    polonium: "静電気除去装置、キュリー夫妻が発見した放射性元素。強い放射能。",
    astatine: "がん治療の研究(アルファ線の放射)。地球上に最も少ない元素。",
    radon: "温泉の放射能泉、地震予知の研究。住宅で肺がんの原因にもなる。",
    francium: "研究用のみ(最も不安定なアルカリ金属)。",
    radium: "かつての夜光塗料(時計の文字盤)、がん放射線治療。強い放射能で、危険だと分かり、使われなくなった。",
    actinium: "がん治療の研究、中性子源。",
    thorium: "ガスマントル(ランタンの発光体)、次世代の原子炉燃料の候補、耐熱レンズ。",
    protactinium: "研究用のみ(ウラン鉱石から微量に得られる)。",
    uranium: "原子力発電の燃料、原子爆弾、ガラスの黄緑着色、戦車の貫通弾(劣化ウラン)。",
    neptunium: "煙探知機の材料の副産物、研究用。",
    plutonium: "原子爆弾、原子力発電(MOX燃料)、宇宙探査機の電源(プルトニウム238)。",
    americium: "家庭用の煙探知機(アメリシウム241が空気をイオン化する)。",
    curium: "宇宙探査機の放射線源(X線分光)、研究用。",
    berkelium: "新元素合成の標的(ツェネシウムの合成原料)。",
    californium: "中性子源(原子炉の起動・金属探査・がん治療)。",
    einsteinium: "研究用のみ(水爆実験の降下物から発見された)。",
    fermium: "研究用のみ。",
    mendelevium: "研究用のみ(メンデレーエフにちなむ)。",
    nobelium: "研究用のみ。",
    lawrencium: "研究用のみ。",
  });
  ["rutherfordium", "dubnium", "seaborgium", "bohrium", "hassium", "meitnerium", "darmstadtium", "roentgenium", "copernicium", "nihonium", "flerovium", "moscovium", "livermorium", "tennessine", "oganesson"]
    .forEach((id) => { U[id] = "産業での用途はない。原子核物理の研究で、1個〜数個の原子が人工的に合成され、周期表の理解を深める(寿命は数秒以下)。"; });
  // ================= 素材 =================
  add({
    wood: "建築・家具・船・燃料(薪・木炭)・紙の原料。人類が最も古くから使う素材。",
    stone: "建築・道路・石器・砥石、セメントの原料。",
    earth: "れんが・土器・陶磁器(粘土)、農地。",
    sand: "ガラス・セメント・コンクリート・半導体(ケイ素)の原料、鋳物の型。",
    ash: "洗剤・石鹸の原料(アルカリ)、肥料(カリウム)、ガラスの融剤。",
    charcoal: "製鉄・製錬の燃料と還元剤、料理、黒色火薬、脱臭・ろ過(活性炭)。",
    seawater: "食塩・マグネシウム・臭素・ヨウ素の原料、冷却水、海水淡水化。",
    copper_ore: "銅の原料(孔雀石・黄銅鉱)。",
    tin_ore: "錫の原料(錫石)。青銅時代の鍵になる鉱石。",
    tin_concentrate: "洗鉱で濃縮した錫の原料。製錬の効率が上がる。",
    limestone: "セメント・生石灰・製鉄(鉱滓をつくる)・ガラス・肥料・チョーク・建材。",
    iron_ore: "鉄の原料(赤鉄鉱・磁鉄鉱)。製鉄の主原料。",
    fat: "石鹸・ろうそく・潤滑油・食用油。",
    fruit: "食品・ワインなどの醸造、果実酸の原料。",
    cinnabar: "水銀の原料、朱色の顔料(朱)。",
    urine: "古代のリンや硝石・アンモニアの原料、皮なめし、洗濯。",
    zinc_ore: "亜鉛の原料(閃亜鉛鉱・菱亜鉛鉱)。",
    petroleum: "ガソリン・灯油・重油・プラスチック・化学繊維・医薬品・アスファルトなど、現代産業の原料。",
    uranium_ore: "ウランの原料(ピッチブレンド)、ラジウムやポロニウムの原料にもなる。",
    galena: "鉛の原料(方鉛鉱)。銀を含むことも多く、銀の原料でもある。",
    stibnite: "アンチモンの原料(輝安鉱)、古代のアイシャドウ。",
    orpiment: "ヒ素の原料、黄色の顔料(雄黄)。",
    bismuth_ore: "ビスマスの原料。",
    cobalt_ore: "コバルトの原料、青い顔料(スマルト)・青い陶磁器の着色。",
    nickel_ore: "ニッケルの原料(ステンレス鋼・硬貨)。",
    pyrolusite: "マンガンの原料(軟マンガン鉱)、乾電池、ガラスの脱色。",
    chromite: "クロムの原料(クロム鉄鉱)、ステンレス鋼、耐火れんが。",
    platinum_ore: "白金族金属(白金・パラジウム・ロジウムなど)の原料。",
    molybdenite: "モリブデンの原料、潤滑剤。",
    wolframite: "タングステンの原料(重石)。",
    tellurium_ore: "テルルの原料。",
    vanadinite: "バナジウムの原料。",
    magnesia: "マグネシウムの原料(マグネサイト)、耐火れんが、制酸剤。",
    strontianite: "ストロンチウムの原料、花火の赤。",
    baryte: "バリウムの原料(重晶石)、石油掘削の泥水、X線造影剤。",
    lithium_ore: "リチウムの原料(リチア輝石)、電池。",
    borax: "ホウ素の原料、耐熱ガラス、洗剤、金属の溶接剤(融剤)。",
    beryl: "ベリリウムの原料、宝石(エメラルド・アクアマリン)。",
    alumina: "アルミニウムの原料(ボーキサイトから精製)、研磨剤、耐火物、人工宝石。",
    rutile: "チタンの原料、白色顔料(酸化チタン)。",
    zircon: "ジルコニウムの原料、宝石、鋳物砂、耐火物。",
    fluorite: "フッ素の原料(ホタル石)、製鉄の融剤、光学レンズ。",
    kelp: "ヨウ素・カリの原料、食品(昆布)、アルギン酸(増粘剤)。",
    cerite: "セリウムなど希土類の原料。",
    gadolinite: "イットリウム・ガドリニウムなど希土類の原料。",
    lepidolite: "リチウム・ルビジウム・セシウムの原料。",
    sphalerite: "亜鉛・ガリウム・インジウムの原料。",
    argyrodite: "ゲルマニウムの原料(銀を含む鉱石)。",
    columbite: "ニオブ・タンタルの原料(コルタン)。",
    thorite: "トリウムの原料。",
    semiconductor: "トランジスタ・集積回路・太陽電池・LEDの基礎材料。",
    graphite: "鉛筆の芯、電極、潤滑剤、原子炉の減速材、リチウムイオン電池の負極。",
    diamond: "宝石・切削工具・研磨剤・ドリルの刃先。最も硬い天然物質。",
    fullerene: "研究・材料開発(超伝導、薬物運搬、潤滑剤)。",
    red_phosphorus: "マッチの側薬、難燃剤、麻薬の原料の規制対象。白リンより安全。",
    asphalt: "道路の舗装、防水(屋根・橋)。",
    heavy_oil: "船舶・発電所・工場のボイラー燃料、潤滑油の原料。",
    milk: "食品(チーズ・バター・ヨーグルト)、乳酸の原料。",
    litmus: "酸性・アルカリ性を調べる試験紙(リトマス紙)。",
    pure_copper: "電線・電子機器(高純度の電解銅は電気をよく通す)。",
    copper_plated: "装飾品・電気部品の表面処理。",
    silver_plated: "食器・装飾品・電気接点(本物の銀より安価)。",
    ice: "食品の冷却・保存、医療、寒剤。",
    dry_ice: "食品の冷却・輸送、ドライアイスの演出(煙)、冷却実験。",
    freezing_mixture: "氷より低い温度(約−20℃)が必要な実験・アイスクリームの製造。",
    liquid_air: "窒素・酸素・アルゴンの工業的な製造(空気の分留)、極低温の冷却。",
    steam: "蒸気機関・発電(蒸気タービン)・滅菌・暖房・食品加工。",
    electricity: "照明・動力・通信・電気分解・コンピュータなど、現代文明のエネルギー。",
  });
  // ================= 化合物 =================
  add({
    lye: "石鹸・ガラス・紙の製造、洗濯、皮の処理。草木灰の水溶液(炭酸カリウム)。",
    salt: "食品の味つけ・保存、ソーダ工業(水酸化ナトリウム・塩素・炭酸ナトリウム)の原料、融雪剤、医療用の生理食塩水。",
    bronze: "武器・農具・貨幣・鐘・彫像。銅より硬く、鋳造しやすい。青銅器時代を作った。",
    glass: "窓・瓶・食器・レンズ・光ファイバー・液晶画面。透明で、化学的に安定。",
    soap: "洗浄(手・衣類・食器)、感染症の予防。衛生と寿命の改善に大きく貢献した。",
    wine: "飲料・儀式、酢やアルコールの原料、食文化。",
    alcohol: "飲料・消毒液・溶剤・燃料(バイオエタノール)・香水・医薬品の原料。",
    vitriol: "硫酸・染料・インク・防腐剤の原料(緑礬)。",
    sulfuric: "肥料(リン酸肥料)、鉛蓄電池、石油精製、染料、鉄鋼の酸洗い。最も多く生産される化学薬品で、国の工業力の指標といわれた。",
    hcl: "金属の酸洗い、塩化物の製造、食品加工、胃液の成分、PVC製造。",
    saltpeter: "黒色火薬、肥料(硝酸カリウム)、食肉の保存(塩漬け)。",
    nitric: "肥料(硝酸アンモニウム)、火薬(ニトログリセリン・TNT)、ナイロンの原料、金属の溶解・エッチング。",
    aqua_regia: "金・白金の溶解・精製、半導体のエッチング。",
    gunpowder: "鉄砲・大砲・花火・鉱山の発破。戦争のかたちを一変させた。",
    ammonia: "肥料(尿素・硫安)、硝酸の原料、冷媒、洗剤。ハーバー・ボッシュ法は、世界の食料生産を支える。",
    lime: "セメント・製鉄・漆喰・土壌改良・排水処理・ガラス。",
    slaked_lime: "漆喰・モルタル・土壌改良(酸性土壌)・水処理・砂糖の精製。",
    co2: "炭酸飲料・消火剤・ドライアイス・溶接・温室栽培・尿素の合成。",
    co: "製鉄(還元剤)・メタノールなどの合成原料。猛毒の気体。",
    hgo: "水銀の製造、歴史的に酸素の発見(プリーストリー)に使われた。",
    kerosene: "ジェット燃料・暖房・ランプ。灯油は、街灯や家庭の夜を明るくした。",
    gasoline: "自動車・オートバイの燃料。モータリゼーションを支えた。",
    urea: "肥料(窒素の多い肥料)、樹脂・化粧品(保湿)、ディーゼル排ガスの浄化。人工合成された最初の有機物。",
    nucleic: "遺伝情報の担い手(DNA・RNA)、医薬・バイオ技術・遺伝子診断。",
    penicillin: "細菌感染症の治療(抗生物質)。人類の寿命を大きく延ばした。",
    plastic: "容器・包装・家電・自動車部品・衣類・医療器具。軽く、成形しやすい。",
    fertilizer: "作物の増産(窒素・リン・カリウムの供給)。人口の増加を支える。",
    lead_oxide: "鉛蓄電池の電極、鉛ガラス(クリスタル)、陶器の釉薬、顔料。",
    bismuth_oxide: "ビスマスの製造、化粧品、陶磁器の釉薬。",
    zinc_oxide: "白色顔料・ゴム・化粧品・日焼け止め・軟膏、亜鉛の原料。",
    molybdenum_oxide: "モリブデンの製造、触媒。",
    cobalt_oxide: "青いガラス・陶磁器の顔料、コバルトの製造。",
    nickel_oxide: "ニッケルの製造、ガラスの着色、電池。",
    pt_salt: "白金の精製中間体。",
    rh_salt: "ロジウムの精製中間体。",
    copper_oxide: "銅の製造、赤い陶器・ガラスの着色、顔料、有機物の分析(燃焼分析)。",
    tin_oxide: "錫の製造、ガラス・陶器の白い釉薬、研磨剤、透明電極。",
    iron_oxide: "鉄の製造、赤い顔料(べんがら)、磁気テープ、研磨剤(ルージュ)。",
    iron_sulfide: "硫化水素の発生(実験室)、硫酸の原料。",
    h2s: "硫黄の回収、金属の硫化物の分析、温泉の臭い。有毒。",
    so2: "硫酸の製造、漂白剤・食品の保存料(ワインの酸化防止)、防腐。",
    copper_sulfate: "電気めっき・農薬(ボルドー液)・顔料・水処理(藻の除去)・電池。",
    sodium_sulfate: "洗剤の増量剤・ガラス・紙パルプの製造。ルブラン法の中間体。",
    soda_ash: "ガラス・洗剤・製紙・化学工業の原料(炭酸ナトリウム)。ガラスの生産量が文明の豊かさを示すといわれた。",
    naoh: "石鹸・紙・繊維・アルミニウムの精製・排水の中和・食品加工。基礎化学薬品。",
    koh: "液体石鹸・アルカリ電池・肥料(カリウム)・食品添加物。",
    calcium_chloride: "融雪剤・除湿剤・コンクリートの凝結促進・食品(豆腐の凝固剤)。",
    magnesium_chloride: "マグネシウムの製造・豆腐のにがり・融雪剤。",
    lithium_chloride: "リチウムの製造・乾燥剤・溶接剤。",
    strontium_chloride: "ストロンチウムの製造・花火の赤色・歯磨き(知覚過敏用)。",
    aluminium_chloride: "有機合成の触媒(フリーデル・クラフツ反応)・制汗剤・アルミニウムの製造。",
    titanium_chloride: "チタンの製造(クロール法)・顔料・煙幕。",
    silver_nitrate: "写真の感光材・めっき・医療(消毒・傷の焼灼)・鏡の製造。",
    silver_chloride: "写真の感光材・銀の精製・電池・参照電極。",
    zinc_sulfate: "亜鉛の電気精錬・飼料添加物・肥料・防腐・医薬(補給)。",
    calomel: "かつての下剤・梅毒治療・電極(甘汞電極)。有毒のため、今は使われない。",
    acetic_acid: "酢(調味料)・染色・繊維(アセテート)・塗料・接着剤・食品の保存。",
    verdigris: "緑色の顔料(緑青)・防腐塗料・殺菌剤。",
    lead_acetate: "『鉛糖』として甘味料(古代ローマ)、染色の媒染剤。猛毒で、鉛中毒の原因になった。",
    lead_white: "白色顔料(鉛白)・化粧品(古代の白粉)。毒性のため、今は酸化チタンに置き換わった。",
    alum: "染色の媒染剤(色を定着)・水の浄化・制汗剤・皮なめし・ベーキングパウダー。",
    ammonium_chloride: "乾電池(ルクランシェ電池)・金属のはんだづけの洗浄・肥料・去痰薬。",
    ammonium_nitrate: "肥料(窒素肥料)・工業用爆薬(鉱山・土木)・冷却パック。",
    chlorate: "マッチ・花火・除草剤・酸素の発生源。",
    carbide: "アセチレンの発生(カーバイドランプ・溶接)・鉄鋼の脱硫。",
    acetylene: "金属の溶接・切断(酸素と燃やすと約3000℃)・プラスチックや化学製品の原料。",
    distilled_water: "医薬品・注射液・バッテリー液・実験用の純水・半導体の洗浄。",
    methane: "都市ガス・発電・家庭の調理・水素の製造。天然ガスの主成分。",
    ethane: "エチレンの製造(プラスチックの原料)・燃料。",
    ethylene: "ポリエチレン(袋・容器)・塩ビ・エタノール・果実の熟成。世界で最も多く作られる有機化学品。",
    propane: "家庭用ガス(LPG)・自動車燃料・キャンプ用の燃料。",
    n_butane: "ライターの燃料・LPG・合成ゴムの原料。",
    isobutane: "冷媒・スプレー缶の噴射剤・ガソリンの高オクタン化。",
    propylene: "ポリプロピレン(容器・繊維)・アセトン・アクリル系の原料。",
    methanol: "ホルムアルデヒド・燃料・溶剤・不凍液・バイオディーゼルの原料。",
    dimethyl_ether: "スプレー缶の噴射剤・燃料(LPGの代替)・冷媒。",
    propanol: "溶剤・消毒・香料・医薬の合成。",
    isopropanol: "消毒用アルコール・溶剤・脱脂洗浄・ガソリンの水抜き剤。",
    chloromethane: "シリコーン樹脂・合成ゴム・有機合成の原料。",
    acetone: "溶剤・マニキュアの除去液・プラスチック(アクリル)の原料。",
    benzene: "プラスチック(ポリスチレン)・合成繊維(ナイロン)・染料・医薬・洗剤の原料。発がん性があり、取り扱いに規制がある。",
    toluene: "溶剤・TNT火薬・ガソリン添加剤・塗料。",
    o_xylene: "無水フタル酸の原料(可塑剤・塗料)。",
    m_xylene: "ポリエステル(イソフタル酸)の原料。",
    p_xylene: "ペットボトルや衣類(ポリエステル)の原料(テレフタル酸)。",
    malic_acid: "清涼飲料・菓子の酸味料(リンゴ酸)・化粧品。",
    maleic_acid: "樹脂・塗料・食品添加物の原料。",
    fumaric_acid: "酸味料・樹脂・飼料添加物。",
    lactic_acid: "食品の酸味料・ヨーグルト・漬物・生分解性プラスチック(PLA)。",
    lactic_acid_d: "研究・生分解性プラスチックの性質の調整。",
    glucose: "エネルギー源(食品・点滴)・ブドウ糖・発酵(アルコール・乳酸)の原料。",
    fructose: "甘味料(果糖)・飲料・加工食品。",
    tartaric_acid: "ワインの酸味・ベーキングパウダー・金属の洗浄。",
    tartaric_acid_d: "光学異性体の研究・立体化学の教材。",
    racemic_acid: "酒石酸の異性体の研究(パスツールの分割実験)。",
    meso_tartaric: "立体異性体の研究・教材。",
    cyanate: "有機合成・尿素合成の中間体。",
    ammonium_cyanate: "尿素の合成(ヴェーラー)。有機化学の誕生を象徴する物質。",
    copper_ammonia: "人造絹糸(キュプラ)の溶剤・銅の分析。",
    ozone: "水・空気の殺菌・漂白。上空のオゾン層は、有害な紫外線を吸収して、生命を守る。",
    phenolphthalein: "酸塩基滴定の指示薬(アルカリ性で赤紫)・かつての下剤。",
    barium_chloride: "硫酸イオンの検出・花火の緑色・顔料。",
    potassium_permanganate: "消毒・殺菌・酸化剤・水処理・滴定の試薬。",
    hydrogen_peroxide: "消毒液(オキシドール)・漂白剤・ロケットの推進剤・紙パルプの漂白。",
  });
  add({
    fire: "暖房・調理・金属加工・焼成・照明など、あらゆる産業の熱源。人類が最初に制御した化学反応(燃焼)。",
    water: "飲料・農業・洗浄・冷却・蒸気・溶媒・水力発電。ほとんどの化学反応と生命活動の舞台。",
    air: "燃焼や呼吸に使う酸素、窒素・アルゴンの原料(液体空気の分留)、風力・空気圧。",
    pgm_solution: "白金族の分離途中の溶液(中間生成物)。ここから白金・パラジウム・ロジウムなどを順に分ける。",
    pgm_residue: "王水に溶けない白金族の残渣(中間生成物)。オスミウム・イリジウム・ルテニウムの原料。",
    pgm_filtrate: "白金を除いたろ液(中間生成物)。パラジウムとロジウムを含む。",
    pd_precipitate: "パラジウムの沈殿(中間生成物)。強熱して金属パラジウムにする。",
    rh_solution: "ロジウムを含む溶液(中間生成物)。",
    pitch_solution: "ウラン鉱石を酸に溶かした液(中間生成物)。ポロニウムやラジウムを含む。",
    pitch_residue: "ウラン鉱石の残渣(中間生成物)。ラジウムやアクチニウムの原料。",
    bi_fraction: "ビスマスに似た成分(中間生成物)。ポロニウムを含む。",
    ba_ra_sulfate: "バリウムとラジウムの混合硫酸塩(中間生成物)。分別結晶でラジウムを濃縮する。",
    ce_mix: "セリウム族の混合塩(中間生成物)。希土類の分離の出発点。",
    didymium: "ネオジムとプラセオジムの混合物(中間生成物)。かつて1つの元素と考えられた。",
    y_mix: "イットリウム族の混合塩(中間生成物)。分別沈殿で、各元素を分ける。",
    nb_ta_mix: "ニオブとタンタルの混合物(中間生成物)。フッ化物の結晶化で分ける。",
  });
  _D.USES = U;
  _D.usesOf = (id) => U[id] || null;
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_era.js ---- */
// 時代による変化: 用途・需要・価格。時代は 1古代 / 2錬金術・中世 / 3近代化学 / 4現代科学。
(function (_T, _rowOf, _D) {
  // 業界ごとの需要の倍率 [第1期, 第2期, 第3期, 第4期]
  _D.SECTOR_ERA = {
    prec: [1, 1, 1, 1.2], metal: [0.6, 1, 1.8, 2], ceram: [1, 1, 1.3, 1.5], fuel: [0.5, 0.5, 1.5, 2.5], chem: [0.1, 0.6, 2, 2.5],
    agri: [1.2, 1.2, 1.5, 1.5], med: [0.3, 0.5, 1.2, 2], elec: [0, 0, 0.5, 3], mil: [0.5, 1.5, 2, 1.5],
  };
  // 品目ごとの上書き(業界の倍率より優先)
  _D.DEMAND_ERA = {
    charcoal: [2, 1.5, 1, 0.3], bronze: [2, 1, 0.5, 0.15], tin: [1.5, 1, 1, 1], iron: [0.6, 1, 2, 2], copper: [1, 1, 2, 2], lead_white: [1, 1, 1, 0.05], lead_acetate: [0.5, 1, 0.3, 0],
    gunpowder: [0, 2, 2, 0.6], saltpeter: [0.2, 2, 1.5, 0.5], sulfur: [0.2, 1, 2.5, 2], mercury: [0.5, 1.2, 1.5, 0.3], cinnabar: [1, 1, 0.5, 0.1],
    sulfuric: [0, 0.3, 3, 2], hcl: [0, 0.3, 2.5, 2], nitric: [0, 0.3, 2.5, 2], naoh: [0, 0.2, 2.5, 2], soda_ash: [0, 0.2, 3, 2], aqua_regia: [0, 1, 1, 0.5],
    ammonia: [0, 0, 0.3, 3], fertilizer: [0, 0, 0.5, 3], urea: [0, 0, 0.5, 3], ammonium_nitrate: [0, 0, 0.5, 2.5], plastic: [0, 0, 0, 2.5], petroleum: [0, 0, 0.5, 3], gasoline: [0, 0, 0.2, 3], kerosene: [0, 0, 1.5, 1.2],
    heavy_oil: [0, 0, 0.5, 2.5], asphalt: [0.3, 0.3, 1, 2], methane: [0, 0, 0.5, 2.5], benzene: [0, 0, 1, 2], ethylene: [0, 0, 0.3, 3], methanol: [0, 0, 0.5, 2], hydrogen: [0, 0, 0.3, 2.5],
    penicillin: [0, 0, 0, 2.5], nucleic: [0, 0, 0, 2], soap: [0.8, 1, 1.5, 1.5], silicon: [0, 0, 0, 3], semiconductor: [0, 0, 0, 3], transistor: [0, 0, 0, 3], ic: [0, 0, 0, 3], vacuum_tube: [0, 0, 1, 0.3],
    aluminium: [0, 0, 0.3, 2.5], titanium: [0, 0, 0, 2], tungsten: [0, 0, 0.8, 2], uranium: [0, 0, 0, 1], plutonium: [0, 0, 0, 0.3], radium: [0, 0, 0, 0.6], thorium: [0, 0, 1, 0.5], lithium: [0, 0, 0.1, 3],
    neodymium: [0, 0, 0, 2.5], gallium: [0, 0, 0, 3], indium: [0, 0, 0, 3], germanium: [0, 0, 0, 1.5], lens: [0, 1, 2, 2], glass: [1, 1.5, 2, 2], thermometer: [0, 0, 1.5, 1.5], dynamo: [0, 0, 1.5, 2], steam_engine: [0, 0, 3, 0.2],
    battery: [0, 0, 1, 2.5], wine: [1.5, 1.5, 1.2, 1], salt: [1.5, 1.2, 1, 1], alcohol: [0.3, 1.5, 1.5, 1.5], platinum: [0.1, 0.3, 1, 1.5], rhodium: [0, 0, 0.3, 2], palladium: [0, 0, 0.3, 2],
    silver: [1, 1.2, 1.2, 1], gold: [1, 1, 1, 1.2], diamond: [0.2, 0.5, 1, 2],
  };
  // 価格の倍率 [第1期..第4期]: 技術の進歩で、安くなる物・昔は貴重だった物
  // 基礎素材(塩・灰汁・ビール・石鹸・革・鉄): 最良の段階(工房・工場・大工場)でも、回収が 20〜200か月以上、石鹸は第3〜4期、鉄は第4期が、すべての段階で赤字だった。大量に作る日用品として、最良の段階の回収が 約11か月になるよう、倍率を 1.1〜1.9 に上げた(塩 20 → 11か月、ビール 15 → 11か月、革 34 → 11か月、灰汁(第1期) 202 → 11か月、石鹸(第3〜4期) 赤字 → 11か月、鉄(第4期) 赤字 → 11か月)。
  // 第3〜4期の高額な工場(蒸気機関・ダイヤモンド・パラジウム・白金・ガリウム・インジウムなど10品目)は、建設費が 2,400〜5,800G なのに、回収が 1.5〜3.9か月と速く、月益が中央値の約12倍に達していた。価格の倍率を 0.35〜0.9 に下げ(市場が大きくなり、量産が進むと、価格が下がる、という見立て)、回収を 約4.4〜4.7か月にそろえた。最大÷中央値は、約12倍 → 約6.5倍。
  // 第2〜4期の「最初の工場」(建設費 1,800G 未満)のうち、回収が4.5か月より速かった7品目(水銀・ナトリウム・炭素・ヒ素・ルビジウム・セシウム・サマリウム。第3期の回収 2.8〜4.0か月)の価格の倍率を、0.65〜0.9 に下げて、回収を 約4.6〜4.9か月(葡萄酒・ガラスと同じ水準)にそろえた。
  // 銀: 第2期の月益が 1,200G(回収 約2.9か月)で、次の水銀(343G)の約3.5倍と、飛び抜けていた。価格の倍率を 0.45〜0.6 にして、第2〜4期とも、月益 約470〜540G・回収 約6.4〜7.3か月の、「建設費は高いが、堅実に稼ぐ」工場にした。(建設費は、そのまま 約3,450G。基本の市場価格 220 は、発見の謝礼などにも使うので、触らない)
  // 錫: 第1期の成長の主因だった(月益 379G・回収 約1.9か月で、次に強い葡萄酒の約5倍)ので、1.6 / 1.3 → 1.0 / 1.0(月益 208G・回収 約3.5か月)。第3〜4期は、他の初期の工場の回収(約4.6〜4.9か月)にそろえるため、0.8(月益 約150G・回収 約4.9か月)。青銅器時代の貴重な交易品として、最も強い初期の金属であることは、変えない。
  // ガラス: 第1期は、最初の手頃な工場として強すぎた(回収 約4か月)ので、1.5 → 1.0(回収 約7.6か月)。中世に、窓・ステンドグラス・実験器具で、需要が伸びる(第2期 1.3)。
  _D.PRICE_ERA = {
    aluminium: [3, 3, 2.5, 0.6], titanium: [3, 3, 2, 1], glass: [1.0, 1.3, 1, 0.8], iron: [1.5, 1.5, 1.4, 1.4], sulfuric: [2, 2, 1, 0.8], soda_ash: [2, 2, 1, 0.7], silicon: [1, 1, 1, 1],
    ammonia: [2, 2, 1.5, 0.8], plastic: [1, 1, 1, 0.8], uranium: [1, 1, 1, 1], ic: [1, 1, 1, 0.5], transistor: [1, 1, 1.5, 0.3], gasoline: [1, 1, 1.2, 1], tin: [1.0, 1.0, 0.8, 0.8], salt: [1.25, 1.25, 1.25, 1.25], lye: [1.7, 1, 1, 1], beer: [1.1, 1.1, 1.1, 1.1], leather: [1.3, 1.3, 1.3, 1.3], silver: [0.45, 0.45, 0.5, 0.6],
        diamond: [1, 1, 1, 0.45], rhodium: [1, 1, 1, 0.75], platinum: [1, 1, 1, 0.65], dynamo: [1, 1, 0.85, 0.8], palladium: [1, 1, 1, 0.4], steam_engine: [1, 1, 0.4, 1], insulin: [1, 1, 1, 0.9], gallium: [1, 1, 1, 0.35], tungsten: [1, 1, 1, 0.85], indium: [1, 1, 1, 0.4],
    mercury: [1, 0.65, 0.65, 1], sodium: [1, 1, 0.9, 0.9], carbon: [1, 1, 0.7, 0.7], arsenic: [1, 1, 0.85, 0.85], rubidium: [1, 1, 0.65, 0.65], caesium: [1, 1, 0.65, 0.65], samarium: [1, 1, 0.7, 0.7], soap: [1.9, 1.9, 1.8, 1.8],
  };
  const E = (a, era) => a[Math.min(4, Math.max(1, era)) - 1];
  _D.demandMul = (id, sec, era) => E(_D.DEMAND_ERA[id] || _D.SECTOR_ERA[sec] || [1, 1, 1, 1], era);
  _D.priceMul = (id, era) => (_D.PRICE_ERA[id] ? E(_D.PRICE_ERA[id], era) : 1);

  // ---- 時代ごとの用途 [第1期, 第2期, 第3期, 第4期](nullは前の時代と同じ) ----
  _D.ERA_USES = {
    charcoal: ["製錬・鍛冶・暖房・料理の主燃料。青銅器・鉄器の時代を支えた。", null, "コークス(石炭)に主役を譲り、黒色火薬・脱色・ろ過に使われる。", "バーベキュー・活性炭(浄水・脱臭)・電極・絵画のデッサン。"],
    bronze: ["武器・農具・貨幣・祭器。最先端の素材。", "大砲・鐘・彫像。", "鉄鋼に押され、軸受・機械部品・美術品へ。", "船のスクリュー・軸受・楽器・彫像・硬貨。"],
    iron: ["武器・農具・工具。鉄器時代が始まる(ふいごと高炉)。", "剣・鎧・城門・釘。", "鉄道・橋・蒸気機関・工場の機械(産業革命の素材)。", "鋼(高層ビル・自動車・船)。世界で最も多く使われる金属。"],
    copper: ["道具・貨幣・装飾品・青銅の材料。", "調理器具・屋根・蒸留器・貨幣。", "電信線・電気機器・蒸気機関の部品。", "電線・電子基板・給水管・モーター。電化社会の動脈。"],
    glass: ["ビーズ・容器・装飾品(貴重品)。", "窓・ステンドグラス・実験器具・眼鏡。", "望遠鏡・顕微鏡・化学器具・ガラス瓶の量産。", "窓・液晶画面・光ファイバー・耐熱ガラス・スマートフォン。"],
    salt: ["食品の保存・調味。塩は貨幣のように貴重で、交易の中心(給料=サラリーの語源)。", null, "ソーダ工業(ルブラン法・ソルベー法)の原料。", "食品・融雪・塩素と水酸化ナトリウムの原料(クロル・アルカリ工業)。"],
    soap: ["古代の石鹸(油脂と灰)。主に、洗濯・医療用。", "石鹸が、各地で作られるようになる。", "産業としての石鹸(ソーダ灰・グリセリン)・衛生の改善。", "洗剤・シャンプー・化粧品(合成界面活性剤が中心)。"],
    gunpowder: [null, "鉄砲・大砲・花火。城と騎士の時代を終わらせた。", "鉱山・トンネルの発破、軍用の火器。のちにダイナマイトが登場。", "花火・信号弾・救命信号など。軍事は、より強力な爆薬が中心。"],
    saltpeter: [null, "火薬の原料。洞窟や厩舎の土から、硝石を採った。", "チリ硝石の輸入・肥料・火薬。", "ハーバー法で、空気から窒素化合物を合成するため、天然の硝石は不要に。"],
    sulfur: ["火山での採取。消毒・儀式(燻蒸)。", "火薬の原料・錬金術の基本原理の1つ。", "硫酸の原料・ゴムの加硫・マッチ・火薬。", "石油精製の副産物から大量に回収。肥料・硫酸・ゴム。"],
    mercury: ["辰砂から得る。金の精製(アマルガム法)・朱の顔料。", "錬金術・金銀の精錬・梅毒の薬・鏡。", "温度計・気圧計・歯科・蛍光灯・電池。", "毒性のため、使用が国際条約で規制されている。"],
    sulfuric: [null, null, "『化学の王』。産業革命の化学工業の基礎(鉛室法・接触法)。", "肥料・鉛蓄電池・石油精製・金属の酸洗い。生産量が国力の指標。"],
    ammonia: [null, null, "石炭ガスの副産物。硝酸や冷媒の原料。", "ハーバー・ボッシュ法で、大量生産され、世界の食料の約半分を支える肥料の原料。"],
    nitric: [null, "錬金術の『分離の水』。金銀の分離。", "染料・火薬(ニトロ化合物)・肥料・金属の溶解。", "肥料(硝酸アンモニウム)・ナイロン・爆薬・半導体のエッチング。"],
    petroleum: ["地表に染み出す原油は、防水剤・松明に使う程度。", null, "灯油ランプ用に精製される。石油の時代の幕開け。", "ガソリン・ジェット燃料・プラスチック・化学繊維・肥料・医薬の原料。"],
    kerosene: [null, null, "ランプの燃料として、鯨油に代わり、夜の家庭を明るくした。", "ジェット燃料・暖房・工業用溶剤。"],
    gasoline: [null, null, "灯油をとったときの副産物で、ほとんど使い道がなかった。", "自動車・航空機・発電機の燃料。モータリゼーションの源。"],
    plastic: [null, null, null, "容器・家電・自動車・衣類・医療用具。軽く、安く、成形しやすい現代の素材。"],
    aluminium: [null, null, "金より貴重な金属として、ナポレオン3世の宴会の食器に使われた。電気分解法で、安くなる。", "飲料缶・航空機・窓枠・電線。軽くて錆びない現代の金属。"],
    silicon: [null, null, "ガラスや陶磁器(ケイ酸塩)の成分として、知られる程度。", "半導体(コンピュータ・スマートフォン)・太陽電池。電子産業の基礎。"],
    uranium: [null, null, "ガラスの黄緑の着色(ウランガラス)。", "原子力発電・原子爆弾・医療・船の動力。"],
    radium: [null, null, null, "夜光塗料・がん放射線治療。危険が分かり、今は医療で、慎重に使われる。"],
    gold: ["装飾・宝飾・権力の象徴・交易の価値の基準。", "貨幣・金箔・錬金術の最終目標。", "金本位制の貨幣・金メッキ・電信機の接点。", "宝飾・投資・電子部品の接点・歯科・金箔。"],
    silver: ["装飾品・貨幣・食器。", "貨幣(銀貨)・食器・鏡・錬金術。", "写真の感光材(銀塩写真)・めっき・貨幣。", "電気接点・太陽電池・抗菌材・宝飾。電気伝導率が最も高い。"],
    platinum: ["南米の先住民が、装身具に使うのみ。", null, "化学実験の器具・触媒・宝飾。", "排ガス触媒・宝飾・がん治療薬・燃料電池。"],
    lead: ["水道管(ローマ)・おもり・白粉・ガラスの釉薬。", null, "鉛蓄電池・活字・弾丸・鉛白の顔料。", "自動車の蓄電池・放射線の遮蔽。毒性のため、他の用途は減っている。"],
    tin: ["青銅の材料(銅に混ぜて硬くする)。貴重な交易品。", "ピューター(錫の食器)・錫箔。", "ブリキ(缶詰の缶)・はんだ。", "はんだ(電子基板)・ブリキ・フロートガラス・合金。"],
    wine: ["祭祀・日常の飲料。古代から、各地で醸造された。", "修道院でのワイン造り・蒸留酒の誕生。", "パスツールが、発酵の仕組みを解明。品質管理の始まり。", "嗜好品・食文化・料理。"],
    alcohol: [null, "蒸留で作られる『命の水』。薬・香料・溶剤。", "消毒・溶剤・燃料・化学合成の原料。", "消毒液・溶剤・バイオ燃料・飲料・香水・医薬の原料。"],
    lens: [null, "眼鏡・拡大鏡。", "望遠鏡・顕微鏡・カメラ。科学の目を作った。", "カメラ・眼鏡・顕微鏡・光学機器。"],
    lime: ["漆喰・モルタル・畑の土壌改良。", null, "セメント(ポルトランドセメント)・製鉄・ソーダ工業。", "セメント・製鉄・排ガス処理・食品添加物。"],
    penicillin: [null, null, null, "細菌感染症の治療。抗生物質の時代を開き、平均寿命を大きく延ばした。"],
    hydrogen: [null, null, "気球・飛行船・水の電気分解の実験。", "アンモニア合成・石油精製・燃料電池・ロケット燃料。"],
    battery: [null, null, "電信・電鈴・実験用の電源。", "スマートフォン・電気自動車・非常用電源。"],
    lye: ["石鹸・洗濯・皮なめしの原料。", null, "ガラス・石鹸の工業的な原料(ソーダ灰が普及)。", "現在は、水酸化ナトリウムが主流。"],
    fertilizer: [null, null, "骨粉・グアノ(海鳥のふん)・チリ硝石。", "窒素・リン・カリウムの化学肥料。農業生産を飛躍的に増やした。"],
    lead_white: ["白色顔料・化粧(古代の白粉)。", null, null, "毒性のため、使用が禁止された。酸化チタンに代わった。"],
    seawater: ["塩を作る原料。", null, "臭素・ヨウ素・マグネシウムの原料。", "淡水化・塩・マグネシウム・臭素の原料。"],
    ice: ["冬の氷を保存して、夏に使う程度。", null, "氷の貿易・食品の冷蔵(冷蔵船)。", "冷蔵庫・医療・食品の冷凍。"],
    sand: ["ガラス・陶器・建築・鋳物の型。", null, null, "コンクリート・ガラス・半導体(ケイ素)の原料。"],
    petroleum_dummy: [null, null, null, null],
  };
  delete _D.ERA_USES.petroleum_dummy;
  // 時代に応じた用途: { now: 現在の時代の用途, past: [{era, text}] } (過去の時代ほど前)
  _D.usesFor = function (id, era) {
    const base = _D.USES && _D.USES[id], a = _D.ERA_USES[id];
    if (!a) return base ? { now: base, past: [] } : null;
    const ts = []; let cur = null;
    for (let e = 1; e <= 4; e++) { if (a[e - 1]) cur = a[e - 1]; ts[e] = cur; }
    const first = ts.findIndex((t, i) => i > 0 && t);
    if (!era || era < 1) era = 1;
    const now = ts[Math.min(4, era)] || (first > 0 ? (typeof $t === "function" ? $t("この時代には、まだ産業での用途はほとんどない。(のちの時代に: {0})", [ts[first]]) : "この時代には、まだ産業での用途はほとんどない。(のちの時代に: " + ts[first] + ")") : base || null);
    const past = [];
    for (let e = 1; e < Math.min(4, era); e++) if (a[e - 1] && ts[e] !== ts[e + 1] && ts[e]) past.push({ era: e, text: ts[e] });
    return now ? { now, past, first } : null;
  };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_more.js ---- */
// 化合物の追加(第1弾: 無機の塩・酸・酸化物・顔料・肥料)。
// 1つの品目に、図鑑・化学式・構造式・状態・危険性・用途・価格・合成レシピ・解説を、まとめて登録する仕組み(_D.addBatch)も、ここで定義する。
(function (_T, _rowOf, _D) {
  _D.addBatch = function (list) {
    list.forEach((s) => {
      _D.ITEM_ROWS.push([s.id, s.name, s.emoji || "🧪", s.type || "compound", s.era, s.desc, s.note || ""]);
      if (s.f) _D.FORMULAS[s.id] = s.f;
      if (s.smiles) _D.MOLS[s.id] = [s.smiles, Object.assign({ formula: s.f }, s.mo || {})];
      else if (s.ionic) _D.MOLS[s.id] = [s.ionic, Object.assign({ kind: "ionic", formula: s.f }, s.mo || {})];
      if (s.ph) _D.PHASE_ID[s.id] = s.ph;
      if (s.haz) _D.HAZ_TAGS[s.id] = s.haz;
      if (s.use) _D.USES[s.id] = s.use;
      if (s.eu) _D.ERA_USES[s.id] = s.eu;
      if (s.dm) _D.DEMAND_ERA[s.id] = s.dm;
      if (s.mk) _D.MARKET[s.id] = { sec: s.mk[0], price: s.mk[1], dem: s.mk[2] };
      (s.rs || []).forEach(([inp, text, o]) => {
        o = o || {};
        _D.RECIPE_ROWS.push([inp, o.out || [s.id], text, o.c, o.ratio, o.miss, o.repeat, o.eq, o.elec]);
        if (o.why) _D.WHY[[...inp].sort().join("+")] = o.why;
      });
    });
  };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_inorg.js ---- */
// 化合物の追加 第1弾: 無機化合物(塩・酸・酸化物・顔料・肥料・建材・写真材料)
(function (_T, _rowOf, _D) {
  const X = (inp, text, o) => [inp, text, o];
  _D.addBatch([
    // ---------- 炭酸塩・塩類 ----------
    { id: "baking_soda", name: "重曹", emoji: "🥄", era: 3, f: "NaHCO₃", desc: "ソーダ灰より穏やかなアルカリ。加熱すると二酸化炭素を出して膨らむ。", note: "1801年 ブラ",
      ionic: "[Na+].OC(=O)[O-]", ph: [null, null, 50], mk: ["agri", 6, 100], use: "パンやお菓子の膨張剤・胃薬・掃除・消火器・入浴剤。",
      eu: [null, null, "ソルベー法の中間生成物。ベーキングパウダーとして、パンや菓子を作る家庭に広がる。", "家庭の重曹・消臭・消火器・胃薬・入浴剤。"],
      rs: [X(["soda_ash", "co2", "water"], "ソーダ灰の水溶液に二酸化炭素を吹き込むと、溶けにくい白い結晶が沈んだ。パンを膨らませる粉になる。", { eq: ["pneumatic_trough"], why: "炭酸ナトリウムは、水中で CO₂ と反応して、炭酸水素イオンになる(CO₃²⁻ + CO₂ + H₂O → 2HCO₃⁻)。炭酸水素ナトリウムは、炭酸ナトリウムより、水に溶けにくいので、結晶として沈殿する。これは、ソルベー法の、重要な段階。" })] },
    { id: "potassium_chloride", name: "塩化カリウム", emoji: "🧂", era: 3, f: "KCl", desc: "灰汁を塩酸で中和して得られる塩。カリ肥料の主成分。", note: "",
      ionic: "[K+].[Cl-]", ph: [770, 1420], mk: ["agri", 5, 100], use: "カリ肥料(植物の三大栄養素の1つ)・食塩の代用品・医薬品(カリウムの補給)。",
      rs: [X(["lye", "hcl"], "灰汁に塩酸を加えると、泡が出て、中和された。蒸発させると、食塩に似た白い結晶が残った。", { why: "炭酸カリウムは、塩基として、酸の H⁺ を受け取り、二酸化炭素と水になる(K₂CO₃ + 2HCl → 2KCl + H₂O + CO₂)。残ったカリウムイオンと塩化物イオンが、塩化カリウムの結晶になる。中和反応の一種。" })] },
    { id: "potassium_sulfate", name: "硫酸カリウム", emoji: "🧂", era: 3, f: "K₂SO₄", desc: "苛性カリを硫酸で中和して得る塩。", note: "",
      ionic: "[K+].[K+].[O-]S(=O)(=O)[O-]", ph: [1069, 1689], mk: ["agri", 7, 80], use: "塩素に弱い作物(タバコ・果樹・ぶどう)のカリ肥料・ガラス・火薬の原料。",
      rs: [X(["koh", "sulfuric"], "強いアルカリと強い酸を混ぜると、激しく発熱して、水と、白い塩の結晶になった。", { why: "強塩基(KOH)と強酸(H₂SO₄)が、中和して、水と塩(K₂SO₄)になる(2KOH + H₂SO₄ → K₂SO₄ + 2H₂O)。中和熱が大きいので、混ぜるときは、少しずつ加えて冷やす。" })] },
    { id: "sodium_nitrate", name: "硝酸ナトリウム(チリ硝石)", emoji: "🧂", era: 3, f: "NaNO₃", desc: "南米チリの砂漠で産する、窒素を含む塩。肥料と火薬の原料。", note: "",
      ionic: "[Na+].[O-][N+](=O)[O-]", ph: [308, null], mk: ["agri", 8, 80], use: "肥料(窒素)・火薬・ガラスの製造・食肉の保存(発色剤)。",
      eu: [null, null, "チリから輸入され、肥料・火薬の主原料になった。『白い金』と呼ばれ、戦争(太平洋戦争)の原因にもなった。", "ハーバー法の合成アンモニアに置き換わった。今は特殊な用途(ガラス・蓄熱材)。"],
      rs: [X(["soda_ash", "nitric"], "ソーダ灰に硝酸を加えると、泡が出て、溶けた。蒸発させると、無色の結晶が得られた。", { eq: ["glass_flask"] })] },
    { id: "ammonium_sulfate", name: "硫酸アンモニウム(硫安)", emoji: "🌾", era: 3, f: "(NH₄)₂SO₄", desc: "アンモニアを硫酸で中和した白い結晶。最も古い化学肥料の1つ。", note: "",
      ionic: "[NH4+].[NH4+].[O-]S(=O)(=O)[O-]", ph: [235, null], mk: ["agri", 6, 200], use: "窒素肥料(稲作・畑作)・タンパク質の沈殿・防火剤。",
      eu: [null, null, "石炭ガスの副産物のアンモニアを、硫酸で捕まえて作る、化学肥料。", "ハーバー法のアンモニアから、世界で大量生産される窒素肥料。"],
      rs: [X(["ammonia", "sulfuric"], "アンモニアの気体を硫酸に吸収させると、白い結晶ができた。畑にまくと、作物がよく育つ。", { eq: ["pneumatic_trough"] })] },
    // ---------- 酸 ----------
    { id: "phosphorus_pentoxide", name: "五酸化二リン", emoji: "❄️", era: 3, f: "P₄O₁₀", desc: "リンを空気中で燃やすと、白い雪のような煙となる。水を激しく吸う。", note: "",
      ionic: "O=P1(=O)OP(=O)(O1)O", ph: [340, null, 360], haz: "CR", mk: ["chem", 20, 20], use: "強力な乾燥剤・リン酸の製造・有機合成の脱水剤。",
      rs: [X(["phosphorus", "air", "fire"], "リンを空気中で燃やすと、まぶしい炎を上げ、白い雪のような煙が立ち込めた。", { c: _T(2, 3, false), why: "リンは、酸素と、激しく結びつき(酸化)、白い酸化物の粉(P₄ + 5O₂ → P₄O₁₀)になる。生じた粉は、水と激しく反応する(吸湿性が強い)ので、乾燥剤にもなる。" })] },
    { id: "phosphoric_acid", name: "リン酸", emoji: "🧪", era: 3, f: "H₃PO₄", desc: "五酸化二リンを水に溶かして得る、3価の酸。", note: "",
      smiles: "OP(=O)(O)O", ph: [42, 158], haz: "C", mk: ["agri", 14, 120], use: "リン酸肥料の原料・清涼飲料(コーラ)の酸味・金属の防錆・食品添加物・洗剤。",
      eu: [null, null, "骨や鉱石から、リン酸肥料(過リン酸石灰)を作る。", "リン酸肥料・食品添加物・コーラの酸味・半導体の洗浄・リチウムイオン電池(リン酸鉄)。"],
      rs: [X(["phosphorus_pentoxide", "water"], "白い粉に水を注ぐと、激しく発熱して溶け、酸性の溶液になった。", { why: "五酸化二リンは、水と反応して、リン酸になる(P₄O₁₀ + 6H₂O → 4H₃PO₄)。酸素が、リンと結びついた酸化物の多くは、水に溶けると酸になる(酸性酸化物)。リン酸は、H⁺ を3個出せる3価の酸。" })] },
    { id: "ammonium_phosphate", name: "リン酸アンモニウム", emoji: "🌾", era: 4, f: "(NH₄)₃PO₄", desc: "窒素とリンの両方を含む化学肥料。", note: "",
      ionic: "[NH4+].[NH4+].[NH4+].[O-]P(=O)([O-])[O-]", ph: [null, null, 155], mk: ["agri", 10, 150], use: "窒素とリンを同時に与える化学肥料・難燃剤(消火器の粉末)。",
      rs: [X(["ammonia", "phosphoric_acid"], "アンモニアにリン酸を加えると、白い結晶ができた。窒素とリンの、2つの栄養素を同時に与える。", { eq: ["pneumatic_trough"] })] },
    { id: "hydrofluoric", name: "フッ化水素酸", emoji: "☠️", era: 3, f: "HF", desc: "ホタル石に硫酸を加えると出る、ガラスを溶かす恐ろしい酸。", note: "1771年 シェーレ",
      smiles: "F", mo: { full: true, polar: "極性が非常に強い分子。水素結合で、沸点が19.5℃と高い" }, ph: [-84, 20], haz: "GCP", mk: ["chem", 25, 30],
      use: "ガラスのエッチング(模様彫り)・半導体の洗浄・フッ素樹脂の原料・ウランの濃縮。猛毒で、骨のカルシウムまで奪う。",
      rs: [X(["fluorite", "sulfuric"], "ホタル石に硫酸を注ぐと、ガラスの容器まで、白く曇らせる、恐ろしい気体が出た。", { why: "揮発性の酸(HF)を、不揮発性の強酸が、その塩から追い出す(CaF₂ + H₂SO₄ → CaSO₄ + 2HF)。フッ化水素は、ガラスの二酸化ケイ素と反応して溶かす(SiO₂ + 4HF → SiF₄ + 2H₂O)ので、鉛や白金の容器を使うのが、本来の方法。" })] },
    { id: "sodium_fluoride", name: "フッ化ナトリウム", emoji: "🦷", era: 4, f: "NaF", desc: "フッ化水素酸をアルカリで中和した塩。歯の表面を強くする。", note: "",
      ionic: "[Na+].[F-]", ph: [993, 1704], haz: "P", mk: ["med", 12, 30], use: "虫歯予防(歯磨き粉・水道水のフッ素添加)・ガラスの乳白剤・木材の防腐。",
      rs: [X(["hydrofluoric", "naoh"], "強い酸を、アルカリで中和すると、安全な白い塩になった。", { why: "フッ化水素酸(HF)を、強塩基(NaOH)で中和すると、水と塩になる(HF + NaOH → NaF + H₂O)。フッ化物イオンは、歯のエナメル質(ヒドロキシアパタイト)を、より酸に強いフルオロアパタイトに変える。" })] },
    { id: "boric_acid", name: "ホウ酸", emoji: "🧼", era: 2, f: "H₃BO₃", desc: "ホウ砂を酸で処理すると得られる、白い鱗状の結晶。弱い酸で、殺菌力がある。", note: "1702年 ホンベルク",
      smiles: "OB(O)O", ph: [171, null], mk: ["med", 10, 60], use: "目の洗浄・殺菌・防虫剤(ゴキブリ団子)・耐熱ガラス・原子炉の中性子吸収材。",
      rs: [X(["borax", "hcl"], "ホウ砂を塩酸に溶かして冷やすと、真珠のような光沢のある、白い鱗が析出した。", { why: "ホウ砂のホウ酸イオンは、弱酸の塩。強い酸を加えると、弱い酸(ホウ酸)が遊離して、溶けにくい結晶として析出する(Na₂B₄O₇ + 2HCl + 5H₂O → 4H₃BO₃ + 2NaCl)。強酸が弱酸の塩から、弱酸を追い出す反応。" })] },
    // ---------- 窒素の酸化物 ----------
    { id: "nitric_oxide", name: "一酸化窒素", emoji: "💨", era: 3, f: "NO", desc: "空気中で放電すると、わずかに生じる気体。空気に触れると、赤褐色に変わる。", note: "1772年 プリーストリー",
      smiles: "[N]=O", ph: [-164, -152], haz: "GC", mk: ["chem", 10, 20], use: "硝酸の製造中間体・生体内の血管拡張の情報伝達物質(医薬)・オゾン層の研究。",
      rs: [X(["nitrogen", "oxygen", "electricity"], "窒素と酸素を、電気の火花の中に通すと、赤褐色の煙が生じた。雷が空気から肥料を作る仕組みだ。", { eq: ["eudiometer"], elec: { v: [20, 120], cur: 3 }, why: "放電の高温(約3000℃)で、窒素分子の強い三重結合が切れ、酸素と結びつく(N₂ + O₂ → 2NO)。この反応は、吸熱で、高温でのみ進む。雷の落ちる空気中でも起こり、雨に溶けて、植物の窒素肥料になる。" })] },
    { id: "nitrogen_dioxide", name: "二酸化窒素", emoji: "🟤", era: 3, f: "NO₂", desc: "一酸化窒素が、空気に触れてできる赤褐色の有毒な気体。", note: "",
      smiles: "[O]N=O", ph: [-11, 21], haz: "GC", mk: ["chem", 10, 20], use: "硝酸の製造・ロケットの酸化剤・大気汚染物質(光化学スモッグの原因)。",
      rs: [X(["nitric_oxide", "air"], "無色の気体が、空気に触れたとたん、赤褐色に変わった。", { eq: ["pneumatic_trough"], why: "一酸化窒素は、酸素と、すぐに結びつき(2NO + O₂ → 2NO₂)、赤褐色の二酸化窒素になる。二酸化窒素は、水に溶けて硝酸になる(オストワルト法の一段階)。" })] },
    { id: "nitrous_oxide", name: "亜酸化窒素(笑気)", emoji: "😆", era: 3, f: "N₂O", desc: "硝酸アンモニウムを穏やかに熱すると出る、甘い香りの気体。吸うと、笑い出す。", note: "1772年 プリーストリー/1799年 デービー",
      smiles: "[N-]=[N+]=O", ph: [-91, -88], haz: "", mk: ["med", 15, 30], use: "麻酔(歯科・出産)・生クリームの泡立て・レースカーの出力増強・ロケット燃料。",
      eu: [null, null, "デービーが、笑気の麻酔作用を発見。パーティーの余興から、外科手術の麻酔へ。", "歯科麻酔・生クリームの噴射剤(ホイップ)・エンジンの出力増強。"],
      rs: [X(["ammonium_nitrate", "fire"], "硝酸アンモニウムを、そっと熱すると、水と、笑いを誘う、無色の気体が出た。", { c: _T(2, 2), eq: ["pneumatic_trough"], why: "硝酸アンモニウムは、約200℃で分解して、亜酸化窒素と水になる(NH₄NO₃ → N₂O + 2H₂O)。温度が高すぎると、爆発的に分解するので、穏やかに熱する必要がある。" })] },
    // ---------- 酸化物・建材 ----------
    { id: "magnesium_oxide", name: "酸化マグネシウム", emoji: "⚪", era: 3, f: "MgO", desc: "マグネシウムが、まぶしい白い光を放って燃えると、できる白い粉。", note: "",
      ionic: "[Mg+2].[O-2]", ph: [2852, 3600], mk: ["ceram", 12, 60], use: "耐火れんが・便秘薬・制酸剤・断熱材・金属の精錬炉の内張り。",
      rs: [] }, // 既存の「マグネシウム+空気+火」の産物に追加(下)
    { id: "gypsum", name: "石膏", emoji: "⬜", era: 1, f: "CaSO₄·2H₂O", desc: "消石灰を硫酸で処理すると得られる、柔らかい白い鉱物。", note: "古代",
      ionic: "[Ca+2].[O-]S(=O)(=O)[O-]", mo: { formula: "CaSO₄·2H₂O" }, ph: [null, null, 128], mk: ["metal", 4, 120], use: "彫刻・建築の石膏ボード・医療用ギプス・豆腐の凝固剤・肥料。",
      rs: [X(["slaked_lime", "sulfuric"], "消石灰に硫酸を混ぜると、白い柔らかい塊になった。", { why: "水酸化カルシウムと硫酸の中和反応で、難溶性の硫酸カルシウムができる(Ca(OH)₂ + H₂SO₄ → CaSO₄ + 2H₂O)。水を含んだ結晶(二水和物)で、固まる。" })] },
    { id: "plaster", name: "焼き石膏(プラスター)", emoji: "🩹", era: 2, f: "CaSO₄·½H₂O", desc: "石膏を焼いて粉にし、水で練ると、再び固まる。", note: "古代〜パリ",
      ionic: "[Ca+2].[O-]S(=O)(=O)[O-]", ph: [null, null, 163], mk: ["metal", 5, 100], use: "骨折の固定(ギプス)・壁の仕上げ・型取り・彫刻・歯科の型。",
      rs: [X(["gypsum", "fire"], "石膏を、弱い火で焼いて粉にした。水を加えると、熱を出して、また固まった。", { c: _T(2, 2), why: "石膏を約150℃で加熱すると、結晶水の一部が逃げる(CaSO₄·2H₂O → CaSO₄·½H₂O + 1½H₂O)。この粉に水を加えると、水を取り込み、もとの二水和物の結晶に戻って、固まる。型取りや、ギプスに使われる。" })] },
    { id: "cement", name: "ポルトランドセメント", emoji: "🏗️", era: 3, f: "Ca₃SiO₅ ほか", desc: "石灰石と粘土を焼いて砕いた、灰色の粉。水で練ると、石のように固まる。", note: "1824年 アスプディン",
      ph: [null, null, 1450], mk: ["metal", 4, 200], use: "コンクリート(橋・ダム・ビル・道路)・モルタル。現代の都市をつくる素材。",
      eu: [null, null, "鉄道・港・橋の建設に使われ、産業革命のインフラを支えた。", "コンクリートの主原料。世界で水の次に多く消費される物質ともいわれる。"],
      rs: [X(["limestone", "earth", "fire"], "石灰石と粘土を混ぜて、強く焼き、砕くと、灰色の粉になった。水で練ると、水の中でも、固まった。", { c: _T(4, 5), why: "石灰石(CaCO₃)と粘土(ケイ酸塩・アルミン酸塩)を、約1450℃で焼くと、石灰が、ケイ酸と反応して、ケイ酸カルシウムなどの化合物(クリンカー)になる。これは、水と反応して、水和物の結晶(C-S-Hなど)をつくり、絡み合って固まる(水硬性)。空気がなくても、水の中でも、固まる。" })] },
    { id: "concrete", name: "コンクリート", emoji: "🧱", era: 3, f: "", desc: "セメントに砂と砕石を混ぜ、水で練って固めた人工の石。", note: "",
      type: "material", mk: ["metal", 3, 200], use: "ビル・橋・ダム・道路・トンネル。鉄筋と組み合わせて、鉄筋コンクリートになる。",
      rs: [X(["cement", "stone", "water"], "セメントと砂利を水で練って、型に流し込むと、数日で、石のように硬くなった。", { why: "セメントが水と反応して、結晶が絡み合い(水和)、砂利と砂を、つなぎ止める。圧縮には強いが、引っ張りに弱いので、鉄の棒(鉄筋)で補強する。鉄とコンクリートは、膨張率がほぼ同じなので、温度が変わっても、はがれにくい。" })] },
    { id: "sodium_silicate", name: "ケイ酸ナトリウム(水ガラス)", emoji: "🥛", era: 3, f: "Na₂SiO₃", desc: "砂とアルカリを融かすと、水に溶けるガラスができる。", note: "1818年 フックス",
      ionic: "[Na+].[Na+].[O-][Si](=O)[O-]", ph: [1088, null], mk: ["chem", 5, 80], use: "接着剤・耐火塗料・卵の保存・洗剤・紙の製造・コンクリートの硬化剤。",
      rs: [X(["sand", "naoh", "fire"], "砂と苛性ソーダを強熱すると、ガラス状の塊ができた。水に溶かすと、粘り気のある液になった。", { c: _T(4, 5), why: "二酸化ケイ素は、強いアルカリと高温で反応して、水溶性のケイ酸塩になる(SiO₂ + 2NaOH → Na₂SiO₃ + H₂O)。この溶液は、乾くと、ガラスのように固まる(水ガラス)。" })] },
    { id: "silicon_carbide", name: "炭化ケイ素(カーボランダム)", emoji: "⚫", era: 4, f: "SiC", desc: "砂と炭を電気炉で熱すると得られる、ダイヤモンドに次ぐ硬さの結晶。", note: "1891年 アチソン",
      ionic: "[Si]#[C]", mo: { kind: "network" }, ph: [2730, null], mk: ["ceram", 25, 40], use: "研磨剤・砥石・耐火物・ブレーキ・半導体(パワーデバイス)。",
      rs: [X(["silicon", "charcoal", "fire"], "ケイ素と炭を、電気炉の超高温で熱すると、きらきらと光る、極めて硬い結晶が得られた。", { c: _T(5, 5), eq: ["arc_furnace"], why: "電気炉の約2200℃で、ケイ素と炭素が結びつく(Si + C → SiC。工業的には SiO₂ + 3C → SiC + 2CO)。ケイ素と炭素が、ダイヤモンドと同じ構造に並ぶので、非常に硬く、熱にも強い。" })] },
    { id: "bleaching_powder", name: "さらし粉", emoji: "🧴", era: 3, f: "Ca(ClO)Cl", desc: "消石灰に塩素を吸わせた白い粉。布を、白く漂白する。", note: "1799年 テナント",
      ionic: "[Ca+2].[O-]Cl.[Cl-]", ph: [null, null, 100], haz: "C", mk: ["chem", 8, 100], use: "繊維・紙の漂白・水道水とプールの殺菌・衛生。コレラなどの疫病の予防。",
      rs: [X(["chlorine", "slaked_lime"], "消石灰の粉に塩素を通すと、塩素の臭いを放つ、白い粉ができた。水に入れると、布が白く漂白された。", { eq: ["pneumatic_trough"], why: "塩素が、アルカリと反応して、次亜塩素酸塩になる(Cl₂ + Ca(OH)₂ → Ca(ClO)Cl + H₂O)。次亜塩素酸イオンは、強い酸化剤で、色素を酸化して、無色にする(漂白)。細菌も、酸化して殺す(殺菌)。" })] },
    { id: "bleach", name: "次亜塩素酸ナトリウム", emoji: "🧴", era: 3, f: "NaClO", desc: "塩素を冷たい苛性ソーダに通した、漂白液。", note: "1789年 ベルトレ(ジャベル水)",
      ionic: "[Na+].[O-]Cl", ph: [null, null, 18], haz: "C", mk: ["med", 5, 150], use: "家庭用漂白剤・水道水・プールの殺菌・医療器具の消毒。『混ぜるな危険』の代表。",
      rs: [X(["chlorine", "naoh"], "冷やした苛性ソーダの水溶液に塩素を通すと、漂白力のある液体ができた。", { eq: ["pneumatic_trough"], why: "塩素が、冷たいアルカリ水溶液と反応して、次亜塩素酸ナトリウムと塩化ナトリウムになる(Cl₂ + 2NaOH → NaClO + NaCl + H₂O)。酸性のもの(塩酸など)と混ぜると、有毒な塩素が出るため、混ぜてはいけない。" })] },
    { id: "carbon_disulfide", name: "二硫化炭素", emoji: "🫗", era: 3, f: "CS₂", desc: "炭と硫黄を熱すると得られる、悪臭のする、揮発しやすい液体。", note: "1796年 ランペディウス",
      smiles: "S=C=S", mo: { polar: "直線形で無極性" }, ph: [-111, 46], haz: "FP", mk: ["chem", 10, 40], use: "レーヨン(人造絹糸)・セロファン・ゴムの加硫・農薬の製造。",
      rs: [X(["charcoal", "sulfur", "fire"], "赤熱した炭の上に、硫黄の蒸気を通すと、揮発しやすい、悪臭の液体が得られた。", { c: _T(3, 4), why: "高温で、炭素と硫黄が結びつく(C + 2S → CS₂)。二硫化炭素は、沸点46℃と低く、引火点が−30℃と低いので、きわめて引火しやすい。レーヨンなど、人造繊維の製造に使われた。" })] },
    // ---------- 金属塩 ----------
    { id: "zinc_chloride", name: "塩化亜鉛", emoji: "🧊", era: 3, f: "ZnCl₂", desc: "亜鉛を塩酸に溶かして得る、水を強く吸う塩。", note: "",
      ionic: "[Zn+2].[Cl-].[Cl-]", ph: [290, 732], haz: "C", mk: ["metal", 8, 60], use: "はんだづけの融剤・乾電池の電解液・木材の防腐・脱水剤。",
      rs: [X(["hcl", "zinc"], "亜鉛片を塩酸に入れると、泡を出して溶けた。蒸発させると、白い結晶が残った。", { eq: ["pneumatic_trough"], out: ["zinc_chloride", "hydrogen"], why: "亜鉛は、水素よりイオン化傾向が大きいので、酸の H⁺ に電子を渡して Zn²⁺ になる(Zn + 2HCl → ZnCl₂ + H₂)。発生する水素は、水素の捕集に使える。" })] },
    { id: "ferric_chloride", name: "塩化鉄(III)", emoji: "🟤", era: 3, f: "FeCl₃", desc: "鉄と塩素が結びついてできる、黒褐色の結晶。", note: "",
      ionic: "[Fe+3].[Cl-].[Cl-].[Cl-]", ph: [306, 316], haz: "C", mk: ["chem", 9, 60], use: "プリント基板のエッチング(銅を溶かす)・水の浄化(凝集剤)・染料の媒染・フェノールの検出。",
      rs: [X(["iron", "chlorine"], "熱した鉄に塩素を通すと、褐色の煙を上げて、燃えた。", { c: _T(2, 3), eq: ["pneumatic_trough"], why: "鉄は、塩素と、強く結びつき(2Fe + 3Cl₂ → 2FeCl₃)、鉄(III)の塩化物をつくる。塩化鉄(III)は、銅を溶かす(2FeCl₃ + Cu → 2FeCl₂ + CuCl₂)ので、電子回路の、銅の配線を残して、不要な部分を、溶かし取る。" })] },
    { id: "potassium_dichromate", name: "二クロム酸カリウム", emoji: "🟧", era: 3, f: "K₂Cr₂O₇", desc: "クロム鉄鉱から作る、鮮やかな橙赤色の結晶。強い酸化剤。", note: "1827年 ",
      ionic: "[K+].[K+].[O-][Cr](=O)(=O)O[Cr](=O)(=O)[O-]", ph: [398, null, 500], haz: "PC", mk: ["chem", 25, 30], use: "皮のなめし・写真・染色・めっき・酸化剤(アルコールの検出)。発がん性があり、現在は規制されている。",
      rs: [X(["chromite", "lye", "fire"], "クロム鉄鉱を、灰汁と共に、空気中で強熱し、水に溶かすと、黄色の液になった。酸を加えると、橙色に変わった。", { c: _T(4, 5, false), why: "クロム(III)は、高温の空気中、アルカリの存在下で、酸化されて、クロム(VI)の黄色いクロム酸塩になる。酸性にすると、2つが縮合して、橙色の二クロム酸イオンになる(2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O)。色が変わるのは、酸・塩基の平衡による。" })] },
    { id: "titanium_dioxide", name: "酸化チタン(チタンホワイト)", emoji: "⚪", era: 4, f: "TiO₂", desc: "金紅石から作る、最も白い顔料。", note: "1916年 工業生産",
      ionic: "[Ti+4].[O-2].[O-2]", ph: [1843, 2972], mk: ["chem", 10, 150], use: "白色顔料(塗料・紙・プラスチック・化粧品・歯磨き)・日焼け止め・光触媒(防汚)。",
      eu: [null, null, null, "世界で最も使われる白色顔料。鉛白に代わった、安全な白。"],
      rs: [X(["rutile", "sulfuric"], "金紅石を硫酸で処理して、水で薄めて熱すると、白い沈殿が得られた。焼くと、まぶしい白色の粉になった。", { why: "チタンの硫酸塩の溶液を加水分解し、白い水酸化物を沈殿させる。これを焼くと、二酸化チタンになる。屈折率が高く、光を、強く散乱するので、非常に白く、よく隠蔽する。" })] },
    { id: "chromium_oxide", name: "酸化クロム(III)", emoji: "🟢", era: 3, f: "Cr₂O₃", desc: "クロムを空気中で熱すると、できる緑色の粉。", note: "",
      ionic: "[Cr+3].[Cr+3].[O-2].[O-2].[O-2]", ph: [2435, 4000], mk: ["ceram", 20, 40], use: "緑色の顔料(クロムグリーン)・ガラス・陶磁器の緑の着色・紙幣のインク・研磨剤。",
      rs: [X(["chromium", "air", "fire"], "光る金属クロムを、空気中で熱すると、表面が、深い緑色の粉に変わった。", { c: _T(4, 5, false) })] },
    // ---------- 顔料 ----------
    { id: "red_lead", name: "鉛丹(光明丹)", emoji: "🟥", era: 1, f: "Pb₃O₄", desc: "酸化鉛を、空気中でゆっくり熱すると、できる鮮やかな赤い粉。", note: "古代",
      ionic: "[Pb+2].[Pb+2].[Pb+4].[O-2].[O-2].[O-2].[O-2]", ph: [null, null, 500], haz: "P", mk: ["ceram", 12, 40], use: "鉄の防錆塗料(さび止め)・顔料・ガラス(鉛ガラス)・かつての化粧品。猛毒の鉛のため、現在は、他の材料に置き換わっている。",
      rs: [X(["lead_oxide", "air", "fire"], "黄色い酸化鉛を、空気中でゆっくり熱すると、鮮やかな朱赤色の粉に変わった。", { c: _T(2, 3, false), why: "酸化鉛(II)が、空気中の酸素で、さらに酸化され、鉛(II)と鉛(IV)が混ざった酸化物になる(6PbO + O₂ → 2Pb₃O₄)。温度を高くしすぎると、元の酸化鉛に戻る。" })] },
    { id: "cobalt_blue", name: "コバルトブルー", emoji: "🟦", era: 3, f: "CoAl₂O₄", desc: "酸化コバルトとアルミナを焼いた、鮮やかな青い顔料。", note: "1802年 テナール",
      ionic: "[Co+2].[Al+3].[Al+3].[O-2].[O-2].[O-2].[O-2]", ph: [1960, null], mk: ["ceram", 40, 20], use: "絵画の青い顔料・青磁・ガラス・陶器の青い着色。",
      rs: [X(["cobalt_oxide", "alumina", "fire"], "酸化コバルトとアルミナを、強く焼くと、深く澄んだ青色の粉になった。", { c: _T(4, 5) })] },
    { id: "egyptian_blue", name: "エジプシャンブルー", emoji: "🔷", era: 1, f: "CaCuSi₄O₁₀", desc: "古代エジプトで、銅とケイ砂を焼いて作った、最古の人工顔料。", note: "約5000年前",
      ph: [null, null, 1000], mk: ["ceram", 30, 10], use: "古代の壁画・彫像・ファイアンス(陶器)の青色顔料。赤外線を当てると光る性質が、近年、発見された。",
      rs: [X(["copper_oxide", "sand", "fire"], "銅の酸化物と、ケイ砂を、強火で焼くと、鮮やかな青い塊ができた。砕くと、青い粉になった。", { c: _T(3, 4), why: "酸化銅とケイ砂(と石灰)を、約900〜1000℃で焼くと、銅・カルシウム・ケイ素の複合ケイ酸塩ができる。銅(II)イオンが、特有の青色に、見える。人類が作った、最初の合成顔料。" })] },
    { id: "prussian_blue", name: "プルシアンブルー", emoji: "🟦", era: 3, f: "Fe₄[Fe(CN)₆]₃", desc: "鉄の塩とシアン化物から得た、深い青色の顔料。", note: "1704年 ディースバッハ",
      ph: [null, null, 200], mk: ["ceram", 22, 20], use: "絵画(北斎の『神奈川沖浪裏』)・青写真(設計図)・放射性セシウムの解毒薬・インク。",
      rs: [X(["potassium_cyanide", "vitriol"], "鉄の塩の溶液に、黄色いシアン化物の液を加えると、深い青色の沈殿が生じた。", { why: "鉄(II)イオンとシアン化物イオンが、錯イオン [Fe(CN)₆]⁴⁻ をつくり、鉄(III)と結びついて、濃い青の沈殿(プルシアンブルー)になる。濃い青は、鉄の2つの酸化状態(II・III)の間を、電子が移る(電荷移動)ことによる。" })] },
    { id: "potassium_cyanide", name: "シアン化カリウム(青酸カリ)", emoji: "☠️", era: 3, f: "KCN", desc: "猛毒の白い結晶。細胞の呼吸を止める。", note: "1782年 シェーレ",
      ionic: "[K+].[C-]#N", ph: [634, 1625], haz: "P", mk: ["chem", 30, 20], use: "金・銀の抽出(青化法)・めっき・有機合成。毒殺事件でも有名な猛毒のため、厳しく管理される。",
      rs: [X(["cyanate", "charcoal", "fire"], "シアン酸塩を、炭と共に熱すると、猛毒の白い塩ができた。", { c: _T(3, 4), haz: "P", why: "炭素が、シアン酸イオンの酸素を奪い(還元)、シアン化物ができる(KOCN + C → KCN + CO)。シアン化物イオンは、細胞のミトコンドリアで、酸素を使うタンパク質(シトクロム酸化酵素)に強く結合し、呼吸を止めるので、極めて危険。" })] },
    // ---------- 写真・ハロゲン化物 ----------
    { id: "potassium_bromide", name: "臭化カリウム", emoji: "🧂", era: 3, f: "KBr", desc: "臭素と苛性カリから作る塩。写真の材料。", note: "",
      ionic: "[K+].[Br-]", ph: [734, 1435], mk: ["med", 15, 30], use: "写真の乳剤・かつての鎮静剤・抗てんかん薬(動物用)・赤外分光の窓材。",
      rs: [X(["bromine", "koh"], "臭素を苛性カリの溶液に加えると、赤褐色が消え、無色の結晶ができた。", { why: "臭素は、アルカリ溶液と反応して、臭化物と臭素酸塩になる(不均化)。臭化物を取り出すには、還元剤を加えて、臭素酸塩も、臭化物にする。写真の乳剤の原料になる。" })] },
    { id: "silver_bromide", name: "臭化銀", emoji: "🟡", era: 3, f: "AgBr", desc: "光に当たると、黒く変わる、淡黄色の沈殿。写真の感光材。", note: "1840年代",
      ionic: "[Ag+].[Br-]", ph: [432, 1502], mk: ["elec", 40, 20], use: "写真フィルム・印画紙の感光材・X線フィルム。",
      eu: [null, null, "銀塩写真(ダゲレオタイプ・カロタイプ)の感光材として、写真術を誕生させた。", "デジタル写真に置き換わったが、映画用フィルムや、X線写真では、使われ続けている。"],
      rs: [X(["potassium_bromide", "silver_nitrate"], "臭化物の溶液に、硝酸銀の溶液を加えると、淡黄色の沈殿ができた。光に当てると、黒ずんだ。", { why: "銀イオンと臭化物イオンが結びつき、水に溶けない塩ができる(沈殿反応: Ag⁺ + Br⁻ → AgBr)。光が当たると、臭化物イオンから電子が放出され、銀イオンが、銀原子に還元される。この微小な銀の粒子が、写真の潜像になる。" })] },
    { id: "potassium_iodide", name: "ヨウ化カリウム", emoji: "🧂", era: 3, f: "KI", desc: "ヨウ素と苛性カリから作る塩。甲状腺の薬になる。", note: "",
      ionic: "[K+].[I-]", ph: [681, 1330], mk: ["med", 20, 30], use: "甲状腺疾患の治療・原子力災害時の被曝予防(安定ヨウ素剤)・食塩への添加(ヨウ素欠乏の予防)・写真。",
      rs: [X(["iodine", "koh"], "ヨウ素の紫色が、苛性カリの溶液に溶けて、消えた。蒸発させると、無色の結晶ができた。", {})] },
    { id: "sodium_thiosulfate", name: "チオ硫酸ナトリウム(ハイポ)", emoji: "🧪", era: 3, f: "Na₂S₂O₃", desc: "ソーダ灰と硫黄の化合物から得られる、写真の定着剤。", note: "1799年 ",
      ionic: "[Na+].[Na+].[O-]S(=O)(=S)[O-]", ph: [48, null, 100], mk: ["elec", 8, 40], use: "写真の定着液(感光しなかった臭化銀を溶かす)・水道水の脱塩素・シアン中毒の解毒薬・金の抽出。",
      rs: [X(["soda_ash", "sulfur", "so2"], "ソーダ灰の水溶液に、硫黄の粉を加え、二酸化硫黄を通すと、無色の結晶が得られた。", { why: "亜硫酸イオンが、硫黄と結びつき、チオ硫酸イオンができる(SO₃²⁻ + S → S₂O₃²⁻)。チオ硫酸イオンは、銀イオンと、水に溶ける錯イオンをつくる。これを使うと、感光しなかった臭化銀を、洗い流して、画像を固定(定着)できる。" })] },
  ]);
  _rowOf(["air", "fire", "magnesium"])[1].push("magnesium_oxide"); // マグネシウムが燃えると、酸化マグネシウム(白い粉)も残る
  _D.WHY["air+fire+magnesium"] = _D.WHY["air+fire+magnesium"] || "マグネシウムは、酸素と、強く結びつき(2Mg + O₂ → 2MgO)、約3000℃の白い光を出して燃え、白い酸化マグネシウムの粉が残る。窒素とも結びつくので、燃えたあとの空気から、窒素が減り、不活性なアルゴンが、残る。";
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_org2.js ---- */
// 化合物の追加 第2弾: 有機化合物(油脂・爆薬・染料・医薬・溶剤・高分子)
(function (_T, _rowOf, _D) {
  const X = (inp, text, o) => [inp, text, o];
  // ---- 新しい探索(植物資源) ----
  _D.TECHS.push(
    { id: "t_herbs", name: "薬草・染料植物の採集", era: 2, cost: 8, req: ["alcohol"], grants: ["cinchona_bark", "opium_poppy", "indigo_plant"], desc: "山野や遠い国から、薬になる木の皮や草、染料になる植物を集める。" },
    { id: "t_rubber", name: "ゴムの木の栽培", era: 3, cost: 12, req: ["sulfur"], grants: ["latex"], desc: "遠い国のゴムの木の樹液(ラテックス)を採る。" }
  );
  _D.addBatch([
    // ---------- 植物資源 ----------
    { id: "cinchona_bark", name: "キナの樹皮", emoji: "🌳", type: "material", era: 2, desc: "南米の木の苦い樹皮。熱病(マラリア)に効くと、先住民が伝えた。", use: "キニーネ(マラリアの薬)の原料。", mk: ["med", 3, 60] },
    { id: "opium_poppy", name: "ケシの乳液(アヘン)", emoji: "🌺", type: "material", era: 2, desc: "ケシの未熟な実から採る、乳白色の汁。痛みを和らげるが、依存性がある。", use: "モルヒネ・コデインなど鎮痛薬の原料(厳しく管理される)。", mk: ["med", 5, 30] },
    { id: "indigo_plant", name: "藍の葉", emoji: "🌿", type: "material", era: 1, desc: "発酵させると、青い色素を生じる草。", use: "藍染め(ジーンズ・和服)の原料。", mk: ["agri", 2, 80] },
    { id: "latex", name: "ラテックス(生ゴム)", emoji: "🥛", type: "material", era: 3, desc: "ゴムの木の傷から出る、白い粘る樹液。", use: "ゴム(タイヤ・手袋・ホース)の原料。", mk: ["agri", 4, 80] },
    // ---------- 油脂の化学 ----------
    { id: "glycerol", name: "グリセリン", emoji: "🍯", era: 3, f: "C₃H₅(OH)₃", desc: "油脂を分解すると得られる、甘みのある、粘る液体。", note: "1779年 シェーレ",
      smiles: "OCC(O)CO", mo: { polar: "OH基を3つ持ち、水素結合で、粘り気が強い" }, ph: [18, 290], mk: ["med", 9, 80], use: "化粧品・医薬品の保湿剤・ニトログリセリンの原料・食品・不凍液。",
      rs: [X(["fat", "steam", "fire"], "油脂に高温の水蒸気を通すと、甘い液体と、ろうのような固体に分かれた。", { c: _T(2, 3), out: ["glycerol", "stearic_acid"], why: "油脂(トリグリセリド)は、グリセリンと3つの脂肪酸が、エステル結合したもの。高温の水で加水分解されると、グリセリンと脂肪酸に分かれる(C₃H₅(OCOR)₃ + 3H₂O → C₃H₅(OH)₃ + 3RCOOH)。アルカリで分解すると、石鹸になる(けん化)。" })] },
    { id: "stearic_acid", name: "ステアリン酸", emoji: "🕯️", era: 3, f: "C₁₇H₃₅COOH", desc: "油脂から得られる、白いろうのような固体。", note: "1816年 シュヴルール",
      smiles: "CCCCCCCCCCCCCCCCCC(=O)O", ph: [69, 361], mk: ["med", 6, 80], use: "ろうそく(ステアリンろうそく)・石鹸・化粧品・ゴムの加工助剤・化粧品の乳化剤。",
      eu: [null, null, "獣脂のろうそくに代わる、煙の少ない、きれいなろうそくの原料になった。", "化粧品・石鹸・ゴム・ろうそくの添加剤。"] },
    // ---------- 爆薬 ----------
    { id: "nitroglycerin", name: "ニトログリセリン", emoji: "💥", era: 3, f: "C₃H₅(ONO₂)₃", desc: "グリセリンを混酸でニトロ化した、衝撃で爆発する、恐ろしい油状の液体。", note: "1847年 ソブレロ",
      smiles: "[O-][N+](=O)OCC(O[N+](=O)[O-])CO[N+](=O)[O-]", ph: [13, 50, 218], haz: "XP", mk: ["mil", 40, 30], use: "ダイナマイトの原料・狭心症の薬(血管を広げる)。",
      rs: [X(["glycerol", "nitric", "sulfuric"], "グリセリンを、冷やした硝酸と硫酸の混合液に、少しずつ滴下すると、油状の液体が分かれた。衝撃で、爆発する!", { why: "混酸(硝酸 + 硫酸)中で、グリセリンの OH 基が、硝酸エステル(−ONO₂)に変わる(ニトロ化)。1分子の中に、燃料(C・H)と酸化剤(−ONO₂)が同居し、衝撃で、一瞬に、大量の気体(N₂・CO₂・H₂O・O₂)に変わる。体積は、約1万倍に膨張する。濃硫酸は、生じる水を吸い取り、反応を進める。温度が上がると、暴走して爆発するので、冷却が必須。" })] },
    { id: "dynamite", name: "ダイナマイト", emoji: "🧨", era: 3, f: "", desc: "ニトログリセリンを、珪藻土にしみこませて、安全に取り扱えるようにした爆薬。", note: "1867年 ノーベル",
      mk: ["mil", 35, 60], use: "鉱山・トンネル・運河の建設(発破)。ノーベルは、この発明で巨万の富を築き、ノーベル賞を創設した。",
      rs: [X(["earth", "nitroglycerin"], "液体の爆薬を、土(珪藻土)に染み込ませると、粘土のように、安定して持ち運べる固体になった。", { why: "ニトログリセリンの液体は、衝撃に敏感で危険。多孔質の珪藻土に吸着させると、衝撃が分散し、安定する。必要なときは、雷管(起爆剤)で、確実に爆発させる。" })] },
    { id: "tnt", name: "TNT(トリニトロトルエン)", emoji: "💣", era: 4, f: "C₇H₅N₃O₆", desc: "トルエンをニトロ化した、黄色い結晶。安定で、扱いやすい爆薬。", note: "1863年 ウィルブラント",
      smiles: "CC1=C([N+](=O)[O-])C=C([N+](=O)[O-])C=C1[N+](=O)[O-]", ph: [81, null, 240], haz: "XP", mk: ["mil", 30, 50], use: "軍用の爆薬・鉱山の発破・爆発力の単位(TNT換算)。",
      rs: [X(["toluene", "nitric", "sulfuric"], "トルエンを、混酸でニトロ化すると、黄色い結晶ができた。約80℃で融けるので、型に流し込める。", { why: "トルエンのベンゼン環の水素が、ニトロ基(−NO₂)に、3回置き換わる(芳香族求電子置換反応)。混酸から生じる NO₂⁺ が、ベンゼン環を攻撃する。ニトロ基が3つ付くと、分子の中に燃料と酸素が揃い、爆発する。衝撃や熱に鈍感で、安全に扱える。" })] },
    { id: "cellulose", name: "セルロース", emoji: "🌾", era: 3, f: "(C₆H₁₀O₅)ₙ", desc: "植物の細胞壁の主成分。綿・紙・木の主な成分。", note: "1838年 パヤン",
      mk: ["agri", 3, 150], use: "紙・布(綿)・木材・食物繊維・セロファン・火薬(ニトロセルロース)の原料。地球上で、最も多い有機物。",
      rs: [X(["wood", "lye", "fire"], "木材を灰汁で煮ると、茶色い汁が出て、白い繊維が残った。", { c: _T(2, 3), why: "木材は、セルロース(繊維)とリグニン(接着剤)からなる。アルカリで煮ると、リグニンが溶け出し、セルロースの繊維が残る(パルプ化)。" })] },
    { id: "paper", name: "紙", emoji: "📄", era: 1, f: "", desc: "繊維を水に分散させ、薄くすいて、乾かしたもの。情報を運ぶ。", note: "105年 蔡倫(伝承)",
      type: "material", mk: ["metal", 3, 200], use: "書籍・新聞・包装・ティッシュ・紙幣・段ボール。知識の記録と普及を支えた。",
      eu: ["書写材料。中国で発明され、シルクロードを通じて世界に広まった。", "羊皮紙に代わる安価な書写材。印刷術と結びつき、知識が広く普及(ルネサンス)。", "木材パルプで大量生産。新聞・書籍が大衆化。", "包装・衛生用品(トイレットペーパー)・段ボール。電子化で、新聞・書籍の需要は減少。"],
      dm: [1, 1.5, 2.5, 2], rs: [X(["cellulose", "water"], "繊維を、水に溶かして、薄くすき、乾かすと、書くことのできる、薄い紙ができた。", { why: "セルロース繊維は、水中で、ばらばらに分散する。簀(す)ですくと、繊維が絡み合って平らな層になる。乾くと、繊維どうしが、水素結合でくっつき合い、強い紙になる。" })] },
    { id: "nitrocellulose", name: "ニトロセルロース(綿火薬)", emoji: "☁️", era: 3, f: "[C₆H₇O₂(ONO₂)₃]ₙ", desc: "綿を混酸に浸すと得られる。煙の出ない、強力な火薬。", note: "1846年 シェーンバイン",
      haz: "FX", mk: ["mil", 25, 40], use: "無煙火薬・ラッカー・セルロイド(初期のプラスチック・映画フィルム)・卓球ボール。",
      rs: [X(["cellulose", "nitric", "sulfuric"], "綿を、冷やした混酸に浸して洗うと、見た目は変わらないのに、火を付けると、一瞬で燃え尽きる、綿ができた。", { why: "セルロースの OH 基が、硝酸エステル(−ONO₂)に変わる。1分子の中に、燃料と酸化剤が同居するため、空気がなくても、爆発的に燃える。黒色火薬と違って、白い煙がほとんど出ない(無煙火薬)。" })] },
    // ---------- 芳香族・染料 ----------
    { id: "phenol", name: "フェノール(石炭酸)", emoji: "🧪", era: 3, f: "C₆H₅OH", desc: "ベンゼンに OH が付いた、特有の臭いの結晶。消毒の力が強い。", note: "1834年 ルンゲ",
      smiles: "OC1=CC=CC=C1", ph: [41, 182], haz: "PC", mk: ["chem", 14, 60], use: "消毒薬(石炭酸)・プラスチック(ベークライト)・医薬(アスピリン)・染料・接着剤。",
      eu: [null, null, "リスターが、手術の殺菌に使い、感染症による死亡を大幅に減らした。", "樹脂・ナイロンの原料・医薬品・染料の中間体。"],
      rs: [X(["benzene", "chlorine", "naoh"], "ベンゼンに塩素を作用させ、高温でアルカリ水溶液と反応させると、OHが付いた、強い臭いの結晶が得られた。", { c: _T(3, 4, true), why: "ベンゼンを塩素化して、クロロベンゼンにし、高温・高圧のアルカリで、塩素を OH 基に置き換える(求核置換反応)。フェノールは、弱酸で、アルカリに溶ける。" })] },
    { id: "nitrobenzene", name: "ニトロベンゼン", emoji: "🟡", era: 3, f: "C₆H₅NO₂", desc: "ベンゼンを混酸で処理した、アーモンドの香りの、淡黄色の油。", note: "1834年 ミッチャーリヒ",
      smiles: "C1=CC=CC=C1[N+](=O)[O-]", ph: [6, 211], haz: "P", mk: ["chem", 10, 50], use: "アニリンの原料(染料・ゴム薬品)・靴墨・溶剤。",
      rs: [X(["benzene", "nitric", "sulfuric"], "ベンゼンを混酸に加えて温めると、アーモンドの香りの、黄色い油が分かれた。", { why: "混酸から生じるニトロニウムイオン(NO₂⁺)が、ベンゼン環の水素と置き換わる(ニトロ化)。ベンゼン環は、安定なので、付加ではなく、置換が起こる。" })] },
    { id: "aniline", name: "アニリン", emoji: "🟤", era: 3, f: "C₆H₅NH₂", desc: "ニトロベンゼンを還元して得る、無色の油。合成染料の出発点。", note: "1826年 ウンフェルドルベン",
      smiles: "NC1=CC=CC=C1", ph: [-6, 184], haz: "P", mk: ["chem", 15, 50], use: "合成染料・ゴムの薬品・医薬(スルファ剤)・ウレタン樹脂(MDI)の原料。",
      rs: [X(["nitrobenzene", "iron", "hcl"], "ニトロベンゼンに、鉄くずと塩酸を加えて、温めると、油状の液体が、水に混ざった。アルカリを加えると、無色の油が分かれた。", { why: "鉄(還元剤)と酸が、ニトロ基(−NO₂)を、アミノ基(−NH₂)に還元する(Béchamp還元)。酸素が奪われ、水素が付く。アニリンは、塩基性で、酸に溶ける。" })] },
    { id: "mauveine", name: "モーヴ(アニリン紫)", emoji: "🟣", era: 3, f: "C₂₇H₂₄N₄⁺", desc: "アニリンを酸化すると生じた、世界初の合成染料。鮮やかな紫。", note: "1856年 パーキン",
      mk: ["chem", 30, 20], use: "紫の染料。パーキンが、18歳でマラリアの薬(キニーネ)の合成を試みて、偶然に発見した。化学染料産業の始まり。",
      rs: [X(["aniline", "potassium_dichromate"], "アニリンを、二クロム酸カリウムで酸化すると、黒い沈殿ができた。アルコールに溶かすと、美しい紫色になった。絹がその色に染まった。", { why: "アニリンが酸化されて、複数の分子がつながり、大きな共役系(二重結合が、交互に連なる構造)をもつ色素になる。共役系が長いほど、可視光を吸収するようになり、色がつく。パーキンの発見が、合成染料産業と、有機化学工業の幕を開けた。" })] },
    { id: "indigo", name: "インディゴ(藍)", emoji: "🔵", era: 1, f: "C₁₆H₁₀N₂O₂", desc: "藍の葉から得る、深い青の色素。ジーンズの青。", note: "古代〜1880年 バイヤーが合成",
      smiles: "O=C1C(=C2NC3=CC=CC=C3C2=O)NC2=CC=CC=C12", ph: [390, null], mk: ["chem", 20, 40], use: "ジーンズ・和服の藍染め。1897年から、合成インディゴが、天然藍を駆逐した。",
      eu: ["藍染め。インドやエジプトで古代から使われた、貴重な青い染料。", null, "バイヤーが合成に成功し、化学産業が、天然染料を置き換え始める。", "合成インディゴが、ジーンズの染色の主流。"],
      rs: [X(["indigo_plant", "water", "lye"], "藍の葉を水に浸して発酵させ、灰汁を加えて、布を浸した。空気に触れさせると、黄緑色から、鮮やかな青に変わった。", { why: "藍の葉の、無色の配糖体が、発酵で、水に溶ける還元型(ロイコ体、淡黄色)になる。布を空気にさらすと、酸素で酸化され、水に溶けない青いインディゴになり、繊維に固着する。この『還元して溶かし、酸化して発色させる』が、建て染めの原理。" })] },
    // ---------- 医薬 ----------
    { id: "salicylic_acid", name: "サリチル酸", emoji: "🧪", era: 3, f: "C₆H₄(OH)COOH", desc: "フェノールとCO₂から得る酸。柳の樹皮の鎮痛成分と同じ。", note: "1838年 ピリア",
      smiles: "OC(=O)C1=CC=CC=C1O", ph: [159, null, 211], mk: ["med", 12, 40], use: "アスピリンの原料・ニキビ・角質除去の薬・防腐剤。",
      rs: [X(["phenol", "co2", "naoh"], "フェノールのナトリウム塩に、高圧の二酸化炭素を作用させると、酸を取り出せた。柳の樹皮の痛み止めと同じ物質だった。", { c: _T(2, 3, true), eq: ["pressure_vessel"], why: "フェノキシドイオン(フェノールのアルカリ塩)が、二酸化炭素を攻撃して、ベンゼン環に COOH 基が付く(コルベ・シュミット反応)。OH 基の隣に結合するので、サリチル酸になる。" })] },
    { id: "aspirin", name: "アスピリン", emoji: "💊", era: 4, f: "C₉H₈O₄", desc: "サリチル酸を、酢酸でアセチル化した、解熱鎮痛薬。", note: "1897年 ホフマン(バイエル)",
      smiles: "CC(=O)OC1=CC=CC=C1C(=O)O", ph: [136, null, 140], mk: ["med", 20, 200], use: "解熱・鎮痛・抗炎症・血栓の予防(心筋梗塞・脳梗塞)。世界で最も使われた薬の1つ。",
      rs: [X(["salicylic_acid", "acetic_acid", "sulfuric"], "サリチル酸に酢酸を作用させ、硫酸を触媒に加えると、胃に優しい、白い結晶ができた。", { why: "サリチル酸の OH 基を、酢酸でアセチル化する(エステル化)と、胃への刺激が弱くなる。体内で加水分解され、サリチル酸に戻り、痛みの原因物質(プロスタグランジン)の合成を抑える。硫酸は、触媒として、反応を速める。" })] },
    { id: "quinine", name: "キニーネ", emoji: "💊", era: 2, f: "C₂₀H₂₄N₂O₂", desc: "キナの樹皮から取り出した、マラリアの特効薬。", note: "1820年 ペルティエ/カヴァントゥ",
      ph: [177, null], mk: ["med", 40, 30], use: "マラリアの治療。トニックウォーターの苦み。熱帯の植民地での欧州人の活動を可能にし、帝国主義を支えた。",
      rs: [X(["cinchona_bark", "alcohol", "lye"], "キナの樹皮をアルコールに浸し、アルカリで処理すると、苦い白い結晶が得られた。", { why: "植物の塩基性物質(アルカロイド)は、植物の中では、酸と塩になっている。アルカリを加えると、遊離の塩基(キニーネ)が、有機溶媒に溶ける形で遊離する。アルコールで抽出して、結晶にできる。" })] },
    { id: "morphine", name: "モルヒネ", emoji: "💉", era: 3, f: "C₁₇H₁₉NO₃", desc: "アヘンから取り出した、最初のアルカロイド。強力な鎮痛薬。", note: "1804年 ゼルチュルナー",
      ph: [255, null], haz: "P", mk: ["med", 50, 20], use: "がんの激しい痛みの緩和・手術後の鎮痛。依存性が強く、厳重に管理される。",
      rs: [X(["opium_poppy", "alcohol", "ammonia"], "アヘンを水に溶かし、アンモニアを加えると、白い結晶が沈んだ。犬に与えると、眠り込んだ。", { why: "アヘンの中の、有効成分(モルヒネ)は、酸性の溶液に溶けている。アンモニア(弱い塩基)を加えると、遊離の塩基になり、溶けにくい結晶として沈殿する。ゼルチュルナーは、初めて、植物から、純粋な有効成分を取り出した。" })] },
    { id: "chloroform", name: "クロロホルム", emoji: "😴", era: 3, f: "CHCl₃", desc: "アルコールにさらし粉を加えて蒸留する。甘い香りの、重い液体。麻酔作用がある。", note: "1831年 ゲスリー/ソベイラン/リービッヒ",
      smiles: "ClC(Cl)Cl", ph: [-63, 61], haz: "P", mk: ["med", 12, 30], use: "かつての全身麻酔薬(1847年 シンプソンが使用)・溶剤・冷媒の原料。肝臓毒性があり、現在は、他の麻酔薬に置き換わった。",
      rs: [X(["alcohol", "bleaching_powder"], "アルコールに、さらし粉の水溶液を加えて、蒸留すると、甘い香りの重い液体が得られた。", { why: "さらし粉の次亜塩素酸が、エタノールを酸化し、塩素化して、クロロホルムができる(ハロホルム反応)。無痛の手術を可能にし、外科手術の歴史を変えた。" })] },
    { id: "diethyl_ether", name: "ジエチルエーテル", emoji: "😷", era: 2, f: "C₂H₅OC₂H₅", desc: "アルコールを硫酸と蒸留して得る、揮発しやすい、麻酔性の液体。", note: "1540年 コルドゥス/1846年 モートンの麻酔",
      smiles: "CCOCC", mo: { polar: "弱い極性" }, ph: [-116, 35], haz: "FX", mk: ["med", 11, 30], use: "かつての麻酔薬・溶剤(抽出)・エンジンの始動剤。極めて引火しやすく、酸素に触れると過酸化物を作って爆発する。",
      rs: [X(["alcohol", "sulfuric"], "酒精に濃硫酸を加えて穏やかに温め、出る蒸気を冷やすと、よく燃える、軽い液体が得られた。吸うと、眠くなる。", { c: _T(2, 2), eq: ["alembic"], why: "硫酸が触媒として働き、2分子のエタノールが、1分子の水を失って、つながる(2C₂H₅OH → C₂H₅OC₂H₅ + H₂O)。温度が高すぎると、エチレンになるので、130℃付近で、穏やかに熱する。ジエチルエーテルは、沸点が35℃と低く、引火しやすい。" })] },
    { id: "ethyl_acetate", name: "酢酸エチル", emoji: "🍎", era: 3, f: "CH₃COOC₂H₅", desc: "アルコールと酢酸から作る、果実のような香りの液体。", note: "",
      smiles: "CCOC(C)=O", ph: [-84, 77], haz: "F", mk: ["chem", 10, 80], use: "溶剤(マニキュア・接着剤)・果実の香料・塗料・印刷インキ。",
      rs: [X(["alcohol", "acetic_acid", "sulfuric"], "酒精と酢に、少量の硫酸を加えて温めると、果物のような、よい香りの液体ができた。", { why: "アルコールと酸が、水を失って、つながる(エステル化: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O)。可逆反応で、硫酸が、触媒と、脱水剤の両方に働くので、生成物の側に傾く。エステルは、果実や花の香りの成分。" })] },
    { id: "citric_acid", name: "クエン酸", emoji: "🍋", era: 3, f: "C₆H₈O₇", desc: "レモンなど、柑橘類のすっぱさの正体。", note: "1784年 シェーレ",
      smiles: "OC(=O)CC(O)(CC(=O)O)C(=O)O", ph: [153, null], mk: ["agri", 6, 150], use: "清涼飲料・菓子の酸味料・洗剤(水垢落とし)・保存料・生体内のエネルギー代謝(クエン酸回路)。",
      rs: [X(["fruit", "slaked_lime", "sulfuric"], "レモンの汁に消石灰を加えると、白い沈殿が生じた。硫酸で分解すると、酸っぱい結晶が得られた。", { why: "クエン酸が、カルシウムと結びつき、水に溶けにくい塩(クエン酸カルシウム)として沈殿する。これを、ろ過して、硫酸で分解すると、硫酸カルシウム(石膏)が沈み、クエン酸が溶液に残る。" })] },
    { id: "formaldehyde", name: "ホルムアルデヒド", emoji: "🧪", era: 3, f: "HCHO", desc: "メタノールを、銅の触媒の上で、空気で酸化した、刺激臭のある気体。", note: "1867年 ホフマン",
      smiles: "C=O", mo: { full: true, polar: "極性分子" }, ph: [-92, -19], haz: "GP", mk: ["chem", 9, 80], use: "樹脂(ベークライト・合板の接着剤)の原料・標本の防腐(ホルマリン)・消毒。シックハウス症候群の原因物質。",
      rs: [X(["methanol", "air", "copper"], "メタノールの蒸気を、熱した銅網に空気と共に通すと、鼻をつく臭いの、別の物質ができた。", { c: _T(3, 3), why: "銅が触媒となり、メタノールが、空気中の酸素で、脱水素・酸化される(CH₃OH + ½O₂ → HCHO + H₂O)。ホルムアルデヒドは、タンパク質を固めて、腐敗を防ぐので、標本(ホルマリン漬け)に使われる。" })] },
    // ---------- 高分子 ----------
    { id: "bakelite", name: "ベークライト", emoji: "☎️", era: 4, f: "(フェノール樹脂)", desc: "フェノールとホルムアルデヒドから作る、世界初の完全な合成樹脂。", note: "1907年 ベークランド",
      type: "compound", mk: ["chem", 30, 60], use: "電気絶縁体(スイッチ・ソケット)・電話機・ラジオの筐体・フライパンの取っ手・ブレーキ。",
      dm: [0, 0, 0.5, 1], rs: [X(["phenol", "formaldehyde", "fire"], "フェノールとホルムアルデヒドを加熱すると、固い、褐色の塊になった。もう二度と融けず、電気も通さない!", { c: _T(2, 3), why: "フェノールのベンゼン環の複数の位置に、ホルムアルデヒドが付いて、網目状に、つながる(縮合重合)。網目構造は、一度固まると、加熱しても融けない(熱硬化性樹脂)。電気を通さず、耐熱性もある。" })] },
    { id: "polyethylene", name: "ポリエチレン", emoji: "🛍️", era: 4, f: "(C₂H₄)ₙ", desc: "エチレンが、数千個つながった、軽くて丈夫な、プラスチック。", note: "1933年 ICI",
      smiles: "CCCCCCCC", mo: { polar: "無極性" }, ph: [115, null], mk: ["chem", 18, 150], use: "レジ袋・包装フィルム・ペットボトルのキャップ・ボトル・おもちゃ・電線の被覆。",
      dm: [0, 0, 0, 3], rs: [X(["ethylene", "pressure_vessel", "fire"], "エチレンを、高圧・高温の容器に入れて、反応させると、白いろうのような固体ができた。", { c: _T(2, 3, true), why: "エチレンの二重結合が開いて、次々とつながる(付加重合)。分子が非常に長くなると、分子間力が強くなり、固体になる。切れにくく、水に溶けず、電気を通さない。" })] },
    { id: "polypropylene", name: "ポリプロピレン", emoji: "🥡", era: 4, f: "(C₃H₆)ₙ", desc: "プロピレンを、特別な触媒で重合した、耐熱性のある、プラスチック。", note: "1954年 ナッタ",
      smiles: "CC(C)CC(C)CC(C)C", ph: [165, null], mk: ["chem", 17, 120], use: "食品容器(電子レンジ対応)・自動車部品・ロープ・衣類・医療器具。",
      dm: [0, 0, 0, 3], rs: [X(["propylene", "titanium_chloride"], "チタンの塩化物を触媒に、プロピレンを重合すると、規則正しく並んだ、強い樹脂ができた。", { why: "チーグラー・ナッタ触媒(チタン化合物)の働きで、メチル基が、すべて同じ向きに並ぶ(アイソタクチック)ように重合する。規則正しい分子は、結晶になりやすく、強度と耐熱性が高い。" })] },
    { id: "vinyl_chloride", name: "塩化ビニル", emoji: "💨", era: 4, f: "CH₂=CHCl", desc: "アセチレンに塩化水素を付加した、甘い香りの気体。", note: "1835年 ルニョー",
      smiles: "C=CCl", ph: [-154, -14], haz: "GFP", mk: ["chem", 12, 60], use: "塩ビ(PVC)の原料。発がん性があり、厳重に管理される。",
      rs: [X(["acetylene", "hcl"], "アセチレンに、塩化水素を反応させると、二重結合を持つ、塩素入りの気体ができた。", { c: _T(2, 3), eq: ["pneumatic_trough"], why: "アセチレンの三重結合に、HCl が付加して、二重結合が1つ残る(HC≡CH + HCl → CH₂=CHCl)。残った二重結合で、さらに重合できる。" })] },
    { id: "pvc", name: "ポリ塩化ビニル(塩ビ)", emoji: "🚰", era: 4, f: "(CH₂CHCl)ₙ", desc: "塩化ビニルが重合した、硬くて燃えにくい、プラスチック。", note: "1912年 クラッテ",
      smiles: "CC(Cl)CC(Cl)CC(Cl)C", ph: [212, null], mk: ["chem", 16, 120], use: "水道管・電線の被覆・窓枠・レコード・床材・レインコート。",
      dm: [0, 0, 0, 3], rs: [X(["vinyl_chloride", "pressure_vessel"], "気体を、容器の中で重合させると、白い粉ができた。加熱して成形すると、硬い管や、柔らかいシートになった。", { c: _T(2, 3, true), why: "塩化ビニルの二重結合が開いて、重合する。塩素原子は、燃えにくさを与える。可塑剤を加えると、柔らかくなる。" })] },
    { id: "adipic_acid", name: "アジピン酸", emoji: "🧪", era: 4, f: "HOOC(CH₂)₄COOH", desc: "フェノールから作る、ナイロンの原料の二塩基酸。", note: "",
      smiles: "OC(=O)CCCCC(=O)O", ph: [153, 337], mk: ["chem", 14, 60], use: "ナイロン66の原料・可塑剤・食品の酸味料。",
      rs: [X(["phenol", "hydrogen", "nitric"], "フェノールに水素を付加して、硝酸で酸化すると、白い結晶が得られた。", { c: _T(2, 3, true), why: "フェノールの芳香環を水素化して、シクロヘキサノールにし、硝酸で、環を開く(酸化)と、両端がカルボン酸の鎖になる。両端に反応基を持つ分子は、ナイロンのように、鎖状につながる。" })] },
    { id: "nylon", name: "ナイロン", emoji: "🧦", era: 4, f: "(ポリアミド)", desc: "世界初の合成繊維。絹のように細く、鋼のように強い。", note: "1935年 カロザース",
      mk: ["chem", 28, 100], use: "ストッキング・パラシュート・衣類・ロープ・釣り糸・歯ブラシ・歯車。",
      dm: [0, 0, 0, 2.5], rs: [X(["adipic_acid", "ammonia", "fire"], "アジピン酸とアンモニアから得た原料を、加熱して重合させると、細い糸に引ける、丈夫な樹脂ができた。", { c: _T(3, 4), why: "ジカルボン酸と、ジアミンが、水を失って、アミド結合(−CONH−)でつながる(縮合重合)。絹や羊毛(タンパク質)と同じアミド結合を持つので、似た性質になる。水素結合で、分子鎖が、結びつき合うので、強い繊維になる。" })] },
    { id: "terephthalic_acid", name: "テレフタル酸", emoji: "🧪", era: 4, f: "C₆H₄(COOH)₂", desc: "p-キシレンを、空気で酸化して得る、白い粉末。", note: "",
      smiles: "OC(=O)C1=CC=C(C=C1)C(=O)O", ph: [null, null, 402], mk: ["chem", 12, 80], use: "ポリエステル(ペットボトル・衣類)の原料。",
      rs: [X(["p_xylene", "air", "fire"], "p-キシレンを、触媒と共に、空気で酸化すると、白い粉末が沈んだ。", { c: _T(3, 4), why: "ベンゼン環に付いた、2つのメチル基が、酸化されて、カルボキシル基になる(Amoco法)。2つの COOH が、向かい合う位置(パラ位)にあるので、直線的な高分子になる。" })] },
    { id: "ethylene_glycol", name: "エチレングリコール", emoji: "🧊", era: 4, f: "HOCH₂CH₂OH", desc: "エチレンを酸化して作る、甘い、毒性のある液体。", note: "1859年 ヴュルツ",
      smiles: "OCCO", ph: [-13, 197], haz: "P", mk: ["chem", 11, 100], use: "不凍液(冷却水)・ポリエステルの原料・保冷剤。",
      rs: [X(["ethylene", "hydrogen_peroxide"], "エチレンに、過酸化水素を作用させると、粘り気のある、甘い液体ができた。", { why: "エチレンの二重結合が酸化されて、エポキシド(三員環)になり、水で開環して、2つの OH 基を持つジオールになる。OH 基が2つあるので、ポリエステルの原料になる。" })] },
    { id: "pet", name: "PET(ポリエチレンテレフタラート)", emoji: "🥤", era: 4, f: "(ポリエステル)", desc: "ペットボトルや衣類に使われる、透明で強いプラスチック。", note: "1941年 ウィンフィールド/ディクソン",
      mk: ["chem", 22, 150], use: "ペットボトル・衣類(ポリエステル繊維)・フィルム・写真フィルム。",
      dm: [0, 0, 0, 3], rs: [X(["terephthalic_acid", "ethylene_glycol"], "二つの原料を混ぜて加熱すると、水が抜けて、透明で、強い樹脂ができた。", { c: _T(3, 4), why: "ジカルボン酸と、ジオールが、水を失って、エステル結合でつながる(縮合重合)。結晶部分と非晶質部分があるので、透明で、気体を通しにくい。" })] },
    { id: "rubber", name: "加硫ゴム", emoji: "🛞", era: 3, f: "", desc: "生ゴムに硫黄を加えて熱すると、夏もべたつかず、冬も硬くならない。", note: "1839年 グッドイヤー",
      type: "material", mk: ["metal", 12, 100], use: "タイヤ・ホース・手袋・靴底・防振ゴム・ゴムひも。自動車と産業機械を支える。",
      dm: [0, 0, 1.5, 2.5], rs: [X(["latex", "sulfur", "fire"], "ゴムの樹液に硫黄の粉を混ぜて熱すると、べたつかず、弾力のある、丈夫なゴムになった。", { c: _T(2, 3), why: "ゴムの長い分子鎖の二重結合に、硫黄が橋をかけ(架橋)、網目構造になる。鎖どうしが滑りにくくなり、変形しても元に戻る(弾性)。硫黄の量を増やすと、硬くなる(エボナイト)。偶然、ストーブの上に落としたことから、発見された。" })] },
  ]);
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_bio.js ---- */
// 化合物の追加 第3弾: 生化学(穀物・糖・デンプン・タンパク質・アミノ酸・脂肪酸・ビタミン・ホルモン)
(function (_T, _rowOf, _D) {
  const X = (inp, text, o) => [inp, text, o];
  _D.TECHS.push({ id: "t_grain", name: "穀物の栽培", era: 1, cost: 4, req: ["pottery"], grants: ["grain"], desc: "麦や米などの穀物を育て、収穫して貯蔵する。" });
  _D.TECHS.push({ id: "t_sugar", name: "サトウキビの栽培", era: 2, cost: 6, req: ["pottery"], grants: ["sugar_cane"], desc: "甘い汁をもつ草を育て、収穫して、搾る。" });
  _D.addBatch([
    { id: "sugar_cane", name: "サトウキビ", emoji: "🎋", type: "material", era: 2, desc: "茎に、甘い汁を、たくわえる草。搾ると、砂糖を含む汁が出る。", use: "砂糖(ショ糖)・ラム酒・バイオエタノールの原料。", mk: ["agri", 2, 150] },
    { id: "grain", name: "穀物", emoji: "🌾", type: "material", era: 1, desc: "麦・米・トウモロコシなどの種子。デンプンを多く含む。", use: "主食(パン・米飯・麺)・家畜の飼料・ビールや蒸留酒の原料・デンプンの原料。人類の定住と文明の基盤。", mk: ["agri", 2, 250] },
    { id: "starch", name: "デンプン", emoji: "🍚", era: 1, f: "(C₆H₁₀O₅)ₙ", desc: "穀物を砕いて水で洗うと沈む、白い粉。植物が貯めるエネルギー源。", note: "",
      mk: ["agri", 3, 200], use: "食品(パン・麺・とろみ)・糊・紙・布の糊づけ・グルコースや酒の原料・生分解性プラスチック。",
      rs: [X(["grain", "water", "stone"], "穀物を石で砕き、水で洗うと、白い粉が底に沈んだ。煮ると糊のように固まった。", { why: "穀物の細胞内に、デンプンの粒が詰まっている。デンプンは、冷水に溶けないので、水洗いすると、比重の違いで沈殿する。グルコースが、数千個、つながった多糖で、熱湯でふくらみ、糊状(糊化)になる。" })] },
    { id: "beer", name: "ビール", emoji: "🍺", era: 1, f: "", desc: "穀物を発酵させた飲み物。文明の初期から作られた。", note: "約5000年前 メソポタミア",
      mk: ["agri", 6, 150], use: "飲料・祭礼・古代の賃金(ピラミッド建設の労働者に支給)・パンと並ぶ食文化。",
      rs: [X(["grain", "water", "pottery"], "壺の中の穀物のおかゆを、放っておくと、泡立って、酔わせる飲み物になった。", { why: "穀物のデンプンを、酵素(アミラーゼ)がグルコースに分解し、酵母が、グルコースをエタノールと二酸化炭素に変える(アルコール発酵)。壺の中で泡が出るのは、二酸化炭素。" })] },
    { id: "sucrose", name: "ショ糖(砂糖)", emoji: "🍬", era: 2, f: "C₁₂H₂₂O₁₁", desc: "サトウキビの搾り汁から、取り出して精製する、甘い結晶。(砂糖は、汁にもともと含まれる。作るのではなく、取り出す)", note: "",
      smiles: "OCC1OC(CO)(OC2OC(CO)C(O)C(O)C2O)C(O)C1O", ph: [186, null], mk: ["agri", 5, 200], use: "甘味料・菓子・保存食(ジャム)・発酵の原料。かつては貴重な薬で、奴隷貿易と植民地経営を支えた。",
      eu: [null, "高価な香辛料・薬。", "砂糖の大規模生産(サトウキビ・テンサイ)。大衆に広がる。", "甘味料・加工食品。健康のため、摂取を控える動きも。"],
      rs: [X(["sugar_cane", "lime", "water"], "サトウキビの搾り汁には、砂糖(ショ糖)が、すでに溶けている。石灰乳を加えて温めると、濁りが沈んだ。上澄みを煮詰めると、白い結晶が得られた。", { why: "ショ糖は、新しく作られるのではなく、汁に、もともと、含まれている。石灰(アルカリ)は、汁の中の酸やタンパク質などの不純物を、沈殿させて、取り除くために使う(清浄)。きれいになった汁を、煮詰めると、溶解度を超えて、ショ糖だけが、結晶になる。砂糖づくりは、合成ではなく、抽出と精製だ。" })] },
    { id: "lactose", name: "乳糖(ラクトース)", emoji: "🥛", era: 3, f: "C₁₂H₂₂O₁₁", desc: "牛乳に含まれる、ほのかに甘い糖。", note: "1633年 ",
      smiles: "OCC1OC(O)C(O)C(O)C1OC1OC(CO)C(O)C(O)C1O", ph: [202, null], mk: ["med", 7, 60], use: "乳児用ミルク・錠剤の添加物(賦形剤)・ヨーグルト・チーズの発酵。乳糖不耐症の原因。",
      rs: [X(["milk", "alcohol"], "牛乳から、タンパク質と脂肪を除いた液にアルコールを加えると、白い結晶が沈んだ。", { why: "乳糖は、グルコースとガラクトースが結合した二糖。アルコールには溶けにくいので、加えると、結晶として析出する。" })] },
    { id: "margarine", name: "マーガリン(硬化油)", emoji: "🧈", era: 4, f: "", desc: "液体の油に、水素を付加させて、バターのように固めたもの。", note: "1901年 ノルマン",
      mk: ["agri", 7, 150], use: "食用(バター代用品)・ショートニング・石鹸・ろうそく。トランス脂肪酸の健康問題が、後に指摘された。",
      rs: [X(["fat", "hydrogen", "nickel"], "液体の油に、ニッケルを加えて、水素を通すと、固まって、バターのようなクリーム状になった。", { c: _T(2, 3), why: "油脂の脂肪酸の、二重結合に、ニッケル触媒の表面で、水素が付加して、単結合になる(硬化)。分子が真っ直ぐになり、密に並べるので、融点が上がって、固体になる。ニッケルは、反応の前後で変化しない触媒。" })] },
    // ---------- タンパク質・アミノ酸 ----------
    { id: "casein", name: "カゼイン", emoji: "🥛", era: 3, f: "", desc: "牛乳に酸を加えると、固まって沈む、白いタンパク質。", note: "1830年代",
      mk: ["chem", 6, 60], use: "チーズ・接着剤・塗料・プラスチック(ガラリット)・食品添加物・栄養補助食品。",
      rs: [X(["milk", "acetic_acid"], "牛乳に酢を加えると、白い塊と、透明な液体に分かれた。", { why: "牛乳のカゼインは、中性では、負に帯電して、水に分散している。酸を加えて、pHが約4.6になると、電荷が打ち消されて(等電点)、凝集し、沈殿する。チーズやヨーグルトの固まりも、同じ原理。" })] },
    { id: "galalith", name: "ガラリット(乳石)", emoji: "🔘", era: 4, f: "", desc: "カゼインをホルムアルデヒドで固めた、最初期のプラスチック。", note: "1897年 ",
      type: "material", mk: ["chem", 15, 30], use: "ボタン・万年筆の軸・装身具。ベークライトより前の、タンパク質由来のプラスチック。",
      rs: [X(["casein", "formaldehyde"], "白いタンパク質に、ホルマリンを作用させると、角のように硬い塊になった。", { why: "ホルムアルデヒドが、タンパク質の分子鎖の間を橋渡し(架橋)して、網目構造になる。固まって、熱でも溶けない。" })] },
    { id: "gelatin", name: "ゼラチン", emoji: "🍮", era: 2, f: "", desc: "獣皮や骨を煮て得る、冷えると固まる、タンパク質。", note: "",
      mk: ["agri", 8, 60], use: "ゼリー・菓子・薬のカプセル・写真フィルムの乳剤・接着剤。",
      rs: [X(["fat", "hcl", "fire"], "獣皮を、酸で処理して煮ると、冷えると、ぷるぷるに固まる液体が得られた。", { c: _T(2, 2), why: "皮や骨のコラーゲン(丈夫な繊維)が、酸と熱で、分解されて、ゼラチンになる。ゼラチンの分子は、冷えると、互いに絡み合って、水を抱え込み、ゲルになる。" })] },
    { id: "glycine", name: "グリシン", emoji: "🧪", era: 3, f: "NH₂CH₂COOH", desc: "ゼラチンを分解して得た、最も単純なアミノ酸。甘い味がする。", note: "1820年 ブラコノ",
      smiles: "NCC(=O)O", ph: [233, null], mk: ["med", 16, 40], use: "栄養補助食品・食品の調味料・医薬の原料・コラーゲンの主成分。",
      rs: [X(["gelatin", "hcl", "fire"], "ゼラチンを酸で煮詰めると、甘い味のする結晶が得られた。分解すると、アミノ酸という基本単位になった。", { c: _T(2, 3), why: "タンパク質は、アミノ酸が、ペプチド結合でつながったもの。酸と熱で、ペプチド結合が、加水分解されて、アミノ酸に分かれる。グリシンは、側鎖が水素だけの、最も小さなアミノ酸。" })] },
    { id: "alanine", name: "アラニン", emoji: "🧪", era: 3, f: "CH₃CH(NH₂)COOH", desc: "タンパク質を分解して得るアミノ酸。立体異性体(L体とD体)がある。", note: "1850年 シュトレッカー",
      smiles: "CC(N)C(=O)O", ph: [297, null], mk: ["med", 18, 30], use: "栄養補助食品・肝臓の代謝・甘味料の原料。生体内のタンパク質には、L体だけが使われる。",
      rs: [X(["casein", "hcl", "fire"], "牛乳のタンパク質を酸で煮ると、数種類の結晶ができた。そのうちの1つが、アラニンだった。", { c: _T(2, 3), why: "カゼインを加水分解すると、様々なアミノ酸の混合物になる。溶解度の差で、結晶を分ける。アミノ酸は、アミノ基とカルボキシ基の両方を持つ、両性の物質。" })] },
    { id: "glutamic_acid", name: "グルタミン酸", emoji: "🍲", era: 4, f: "C₅H₉NO₄", desc: "昆布のだしの、うま味の正体。", note: "1908年 池田菊苗",
      smiles: "OC(=O)CCC(N)C(=O)O", ph: [199, null], mk: ["agri", 10, 80], use: "うま味調味料の原料・神経伝達物質・タンパク質の構成要素。",
      rs: [X(["kelp", "water", "alcohol"], "昆布のだしを濃縮して、アルコールを加えると、結晶が得られた。舌が、第五の味(うま味)を感じた。", { why: "池田菊苗は、昆布のだしから、うま味の成分を取り出し、グルタミン酸であることを突き止めた。グルタミン酸は、水に溶けやすいが、アルコールには溶けにくいので、アルコールを加えて、結晶化できる。" })] },
    { id: "msg", name: "グルタミン酸ナトリウム(うま味調味料)", emoji: "🧂", era: 4, f: "C₅H₈NO₄Na", desc: "グルタミン酸のナトリウム塩。少量で、料理のうま味が増す。", note: "1909年 製品化",
      ionic: "[Na+].[O-]C(=O)CCC(N)C(=O)O", ph: [232, null], mk: ["agri", 12, 100], use: "調味料(味の素)・加工食品・スナック菓子。",
      rs: [X(["glutamic_acid", "naoh"], "グルタミン酸を、アルカリで中和すると、水に溶けやすく、うま味の強い、白い結晶になった。", { why: "グルタミン酸の COOH を、水酸化ナトリウムで中和して、ナトリウム塩にすると、水に溶けやすく、舌のうま味受容体を、強く刺激する。酸味が、なくなる。" })] },
    { id: "insulin", name: "インスリン", emoji: "💉", era: 4, f: "", desc: "血糖値を下げるホルモン。糖尿病の治療に不可欠。", note: "1921年 バンティング/1978年 遺伝子組換え",
      mk: ["med", 120, 30], use: "糖尿病の治療(注射)。初期は、ウシやブタの膵臓から抽出。現在は、遺伝子組換えの微生物が、大量に作る。",
      rs: [X(["dna", "microbe", "glucose"], "ヒトのインスリンの遺伝子を、細菌に組み込み、糖を与えて育てると、インスリンが、大量に作られた。", { why: "インスリンの遺伝子(DNA)を、大腸菌などに導入すると、細菌のタンパク質合成の仕組み(リボソーム)が、遺伝情報に従って、インスリンを作る。遺伝子組換え技術が、薬の大量生産を可能にした。" })] },
    // ---------- ビタミン・糖アルコール ----------
    { id: "sorbitol", name: "ソルビトール", emoji: "🍬", era: 4, f: "C₆H₁₄O₆", desc: "グルコースに水素を付加した、甘い糖アルコール。", note: "1872年 ",
      smiles: "OCC(O)C(O)C(O)C(O)CO", ph: [95, null], mk: ["agri", 9, 60], use: "低カロリー甘味料・歯に優しいガム・化粧品の保湿・ビタミンCの原料。",
      rs: [X(["glucose", "hydrogen", "nickel"], "ブドウ糖に、ニッケルを触媒に、水素を付加すると、甘い、虫歯になりにくい物質ができた。", { c: _T(2, 3, true), why: "グルコースのアルデヒド基(−CHO)が、水素で還元されて、アルコール(−CH₂OH)になる。糖アルコールは、口の中の細菌が、利用しにくい。" })] },
    { id: "vitamin_c", name: "ビタミンC(アスコルビン酸)", emoji: "🍊", era: 4, f: "C₆H₈O₆", desc: "壊血病を防ぐ成分。柑橘類に多い。", note: "1932年 ハース/セント=ジェルジ/1933年 合成",
      smiles: "OCC(O)C1OC(=O)C(O)=C1O", ph: [190, null], mk: ["med", 18, 150], use: "壊血病の予防・食品の酸化防止剤・サプリメント・肌の健康。",
      eu: [null, null, "壊血病が、柑橘類で防げることは、経験的に知られていた(リンド 1747)。", "合成ビタミンCが、大量に安く作られる(ライヒシュタイン法)。"],
      rs: [X(["sorbitol", "microbe", "air"], "ソルビトールに、特定の細菌を加えて、空気を通すと、ビタミンCの前駆体ができた。", { why: "細菌が、ソルビトールを、酸素で選択的に酸化して、ソルボースに変える(酵素反応)。その後、化学的に処理して、ビタミンCにする。微生物の酵素は、特定の位置だけを、酸化できるので、効率がよい(ライヒシュタイン法)。" })] },
    // ---------- 脂肪酸 ----------
    { id: "oleic_acid", name: "オレイン酸", emoji: "🫒", era: 3, f: "C₁₇H₃₃COOH", desc: "オリーブ油の主成分の脂肪酸。二重結合を1つ持つ、液体。", note: "1823年 シュヴルール",
      smiles: "CCCCCCCCC=CCCCCCCCC(=O)O", ph: [13, 360], mk: ["med", 7, 80], use: "石鹸・化粧品・食用油(オリーブ油)・潤滑剤・界面活性剤。",
      rs: [X(["fat", "lye", "hcl"], "油脂をアルカリで石鹸にし、酸を加えると、油状の液体と、ろう状の固体に分かれた。", { c: _T(2, 3), why: "石鹸(脂肪酸のナトリウム塩)に、強い酸を加えると、弱酸の脂肪酸が遊離して、分離する。二重結合が1つあるオレイン酸は、分子が曲がるため、密に並べず、融点が低い(液体)。飽和脂肪酸のステアリン酸は、真っ直ぐなので、固体。" })] },
  ]);
  // 既存の「グルコース」への、新しい経路(デンプンの加水分解)
  _D.RECIPE_ROWS.push([["starch", "sulfuric"], ["glucose"], "デンプンを、薄い硫酸と煮ると、糊が、甘い液体に変わった。蒸発させると、ブドウ糖の結晶が得られた。", _T(2, 2), undefined, undefined, undefined, undefined, undefined]);
  _D.WHY["starch+sulfuric"] = "デンプンは、グルコースが、数千個つながった多糖。酸が触媒となって、つながりの結合(グリコシド結合)を、水で切る(加水分解)。デンプンを、グルコースに分けたのは、キルヒホフ(1811年)。唾液のアミラーゼも、同じ反応を、穏やかに行う。";
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_org3.js ---- */
// 化合物の追加 第4弾: 有機化合物の続き(アルカロイド・抗生物質・洗剤・農薬・冷媒・樹脂・繊維)
(function (_T, _rowOf, _D) {
  const X = (inp, text, o) => [inp, text, o];
  _D.TECHS.push({ id: "t_stimulants", name: "嗜好植物の導入", era: 2, cost: 8, req: ["alcohol", "pottery"], grants: ["coffee_bean", "tobacco_leaf"], desc: "遠い国から、コーヒーの実とタバコの葉を持ち帰る。" });
  _D.addBatch([
    { id: "coffee_bean", name: "コーヒー豆", emoji: "☕", type: "material", era: 2, desc: "焙煎して飲むと、頭が冴える。エチオピア原産の、赤い実の種子。", use: "コーヒー・カフェインの原料。ヨーロッパの市民社会(カフェ)と、情報交換の場を作った。", mk: ["agri", 4, 100] },
    { id: "tobacco_leaf", name: "タバコの葉", emoji: "🍂", type: "material", era: 2, desc: "南北アメリカ原産の葉。煙を吸う習慣は、世界に広まった。", use: "タバコ・ニコチンの原料・殺虫剤(ニコチン液)。健康被害が、後に明らかになった。", mk: ["agri", 3, 100] },
    { id: "caffeine", name: "カフェイン", emoji: "☕", era: 3, f: "C₈H₁₀N₄O₂", desc: "コーヒーの覚醒作用の正体。苦い白い結晶。", note: "1819年 ルンゲ",
      ph: [237, null, 178], mk: ["med", 25, 50], use: "清涼飲料・エナジードリンク・頭痛薬・眠気覚まし・利尿薬。世界で最も使われる向精神物質。",
      rs: [X(["coffee_bean", "water", "alcohol"], "コーヒー豆を、アルコールと水で処理して、濃縮すると、苦い、針状の結晶が得られた。", { why: "カフェインは、水にも有機溶媒にも溶ける、塩基性の、窒素を含む分子(アルカロイド)。溶媒で抽出し、濃縮すると、結晶になる。脳のアデノシン受容体に結合し、眠気を抑える。" })] },
    { id: "nicotine", name: "ニコチン", emoji: "🚬", era: 3, f: "C₁₀H₁₄N₂", desc: "タバコの葉に含まれる、無色の油状の、猛毒のアルカロイド。", note: "1828年 ポゼルト/ライマン",
      ph: [-79, 247], haz: "P", mk: ["med", 20, 20], use: "殺虫剤(かつて)・禁煙補助薬・タバコの依存性の原因物質。",
      rs: [X(["tobacco_leaf", "lye", "alcohol"], "タバコの葉を、アルカリで処理して、蒸留すると、油状の液体が得られた。極めて少量でも、動物が痙攣して、死んだ。", { why: "植物の中では、アルカロイドは、酸と塩になって存在している。アルカリで、遊離の塩基にすると、揮発しやすい油状の液体になる。ニコチンは、神経の受容体を、強く刺激する。" })] },
    // ---------- 抗菌薬・農薬 ----------
    { id: "sulfanilamide", name: "スルファニルアミド(サルファ剤)", emoji: "💊", era: 4, f: "C₆H₈N₂O₂S", desc: "アニリンから作る、世界初の、合成抗菌薬。", note: "1932年 ドーマク(プロントジル)",
      ph: [165, null], mk: ["med", 35, 60], use: "細菌感染症の治療(ペニシリン以前)。産褥熱や肺炎での死亡を、大きく減らした。",
      rs: [X(["aniline", "sulfuric", "ammonia"], "染料の化合物から、細菌を殺す物質が見つかった。アニリンの誘導体の1つが、感染症を治した。", { why: "細菌は、葉酸を、自分で合成する。スルファニルアミドは、その原料(p-アミノ安息香酸)と、形が似ているので、酵素に、間違えて結合し、葉酸の合成を妨害する(競争阻害)。人間は、葉酸を食物から摂るので、害を受けない。" })] },
    { id: "streptomycin", name: "ストレプトマイシン", emoji: "💉", era: 4, f: "C₂₁H₃₉N₇O₁₂", desc: "土の中の細菌から見つかった、結核に効く、最初の抗生物質。", note: "1943年 ワクスマン/シャッツ",
      mk: ["med", 80, 20], use: "結核の治療。土壌微生物の探索から、多くの抗生物質が、発見された。",
      rs: [X(["earth", "microbe", "glucose"], "土の中の放線菌を、糖で培養すると、結核菌の育たない培養液が得られた。", { why: "土壌の細菌どうしは、化学物質で、生存競争をしている。放線菌が出す物質が、他の細菌のリボソームに結合し、タンパク質の合成を妨げる。ワクスマンは、土壌微生物を、系統的に調べて、抗生物質の黄金時代を、開いた。" })] },
    { id: "ddt", name: "DDT", emoji: "🪲", era: 4, f: "C₁₄H₉Cl₅", desc: "強力な殺虫剤。マラリアを、劇的に減らしたが、環境への影響が、問題になった。", note: "1939年 ミュラー(ノーベル賞)",
      ph: [109, null], haz: "P", mk: ["agri", 10, 30], use: "マラリア・発疹チフスを媒介する蚊・シラミの駆除。分解されにくく、食物連鎖で濃縮し、鳥の卵殻を薄くしたため、多くの国で禁止された(『沈黙の春』)。",
      eu: [null, null, null, "第二次世界大戦中に、兵士の感染症を減らし、戦後、農業にも広まった。のちに環境汚染が、問題となり、多くの国で禁止された。"],
      rs: [X(["benzene", "chloroform", "sulfuric"], "塩素を含む化合物を、ベンゼンと酸で処理すると、昆虫に、猛毒の白い粉ができた。人間には、ほとんど無害に見えた。", { why: "(実際には、クロラールとクロロベンゼンの縮合)。塩素を含む、油に溶けやすい分子は、昆虫の神経の、ナトリウムチャネルに作用して、麻痺させる。脂肪に蓄積し、分解されにくいので、食物連鎖で濃縮(生物濃縮)される。" })] },
    // ---------- 洗剤・冷媒・溶剤 ----------
    { id: "detergent", name: "合成洗剤", emoji: "🧼", era: 4, f: "R−C₆H₄SO₃Na", desc: "石油から作る、硬水でも使える洗剤。", note: "1930年代",
      mk: ["med", 9, 200], use: "衣類・食器・床の洗浄・シャンプー。硬水や海水でも泡立ち、石鹸カスを作らない。",
      dm: [0, 0, 0.3, 2.5], rs: [X(["benzene", "kerosene", "sulfuric"], "ベンゼンと灯油から得た長い鎖に、硫酸を作用させ、中和すると、石鹸のように、泡立つ洗剤ができた。", { why: "親油性の長い炭化水素の鎖と、親水性のスルホン酸基を、1つの分子に持たせた(界面活性剤)。石鹸は、カルシウムイオンと結びついて、溶けない石鹸カスになるが、スルホン酸塩は、カルシウム塩も水に溶けるため、硬水でも使える。" })] },
    { id: "carbon_tetrachloride", name: "四塩化炭素", emoji: "🧯", era: 3, f: "CCl₄", desc: "二硫化炭素に塩素を作用させた、燃えない、重い液体。", note: "1839年 ルニョー",
      smiles: "ClC(Cl)(Cl)Cl", mo: { polar: "正四面体形で、無極性" }, ph: [-23, 77], haz: "P", mk: ["chem", 10, 40], use: "かつてのドライクリーニング溶剤・消火器・フロンの原料。肝臓毒性とオゾン層破壊のため、現在は使用が禁止されている。",
      rs: [X(["carbon_disulfide", "chlorine"], "二硫化炭素に、塩素を通すと、燃えにくい、重い液体ができた。", { eq: ["pneumatic_trough"], why: "塩素が、二硫化炭素の硫黄を置き換える(CS₂ + 3Cl₂ → CCl₄ + S₂Cl₂)。炭素に、4つの塩素が結合した分子は、正四面体形で、無極性、燃えない。" })] },
    { id: "cfc", name: "フロン(CFC)", emoji: "❄️", era: 4, f: "CCl₂F₂", desc: "無毒で燃えず、冷蔵庫に最適、と思われた冷媒。のちにオゾン層を壊すと判明した。", note: "1928年 ミジリー",
      smiles: "FC(F)(Cl)Cl", ph: [-158, -30], mk: ["chem", 14, 40], use: "冷蔵庫・エアコンの冷媒・スプレーの噴射剤・発泡剤。オゾン層を破壊するため、モントリオール議定書(1987年)で、使用が禁止された。",
      eu: [null, null, null, "冷蔵庫の安全な冷媒として普及したが、オゾン層を壊すことが分かり、国際条約(モントリオール議定書)で、全廃された。"],
      rs: [X(["carbon_tetrachloride", "hydrofluoric"], "四塩化炭素の塩素を、フッ素に置き換えると、無毒で燃えない、気体になった。", { why: "塩素の一部をフッ素に置き換えると、沸点が下がり、冷蔵庫の冷媒に、ちょうどよい。しかし、成層圏で紫外線に当たって、塩素原子を放出し、オゾンを連鎖的に分解する(Cl + O₃ → ClO + O₂、ClO + O → Cl + O₂)。1個の塩素原子が、数万個のオゾン分子を壊す。" })] },
    // ---------- 樹脂・繊維 ----------
    { id: "celluloid", name: "セルロイド", emoji: "🎞️", era: 3, f: "", desc: "ニトロセルロースを、樟脳で、練り固めた、最初の熱可塑性プラスチック。", note: "1869年 ハイアット",
      type: "material", mk: ["chem", 15, 40], use: "映画フィルム・ピンポン球・櫛・おもちゃ。燃えやすいという欠点があった。",
      rs: [X(["nitrocellulose", "alcohol"], "綿火薬を、アルコールに溶かし、練って固めると、透明で、加工しやすい素材になった。", { why: "ニトロセルロースを、溶剤で柔らかくして、練り固めると、熱を加えて、成形できる(熱可塑性)。ビリヤードの象牙の代用品として、発明された。" })] },
    { id: "rayon", name: "レーヨン(人造絹糸)", emoji: "🧵", era: 3, f: "(C₆H₁₀O₅)ₙ", desc: "木材の繊維を、溶かして、糸に紡ぎ直した、最初の化学繊維。", note: "1892年 クロス/ビーバン",
      type: "material", mk: ["chem", 18, 80], use: "衣類(絹の代用品)・タイヤコード・医療用ガーゼ・カーテン。",
      dm: [0, 0, 1.5, 1], rs: [X(["cellulose", "naoh", "carbon_disulfide"], "木材の繊維をアルカリと二硫化炭素で溶かし、細い穴から、酸の中に押し出すと、絹のように光る糸になった。", { why: "セルロースは、そのままでは、水にも溶剤にも溶けない。アルカリと二硫化炭素で、可溶性の化合物(キサントゲン酸塩)にして溶かし、酸の浴中に押し出すと、セルロースが再生して、糸になる(ビスコース法)。" })] },
    { id: "urea_resin", name: "尿素樹脂", emoji: "🪵", era: 4, f: "", desc: "尿素とホルムアルデヒドを縮合した、安価な熱硬化性樹脂。", note: "1920年代",
      type: "material", mk: ["chem", 10, 60], use: "合板・パーティクルボードの接着剤・食器・電気部品。",
      rs: [X(["urea", "formaldehyde"], "尿素の溶液に、ホルマリンを加えて、温めると、白い、固い樹脂になった。", { why: "尿素のアミノ基と、ホルムアルデヒドが反応し、メチレン基で、橋かけされて、網目構造になる(縮合重合)。安く作れる。" })] },
    { id: "styrene", name: "スチレン", emoji: "🧪", era: 4, f: "C₆H₅CH=CH₂", desc: "ベンゼンとエチレンから作る、甘い香りの、液体。", note: "1839年 シモン",
      smiles: "C=CC1=CC=CC=C1", ph: [-31, 145], haz: "F", mk: ["chem", 14, 80], use: "ポリスチレン・合成ゴム・ABS樹脂の原料。",
      rs: [X(["benzene", "ethylene", "aluminium_chloride"], "ベンゼンにエチレンを付加させて、水素を取ると、重合しやすい液体が得られた。", { c: _T(3, 4), why: "塩化アルミニウムを触媒に、ベンゼンにエチレンを付加し(エチルベンゼン)、さらに脱水素して、二重結合を作る。二重結合があるので、重合できる。" })] },
    { id: "polystyrene", name: "ポリスチレン", emoji: "🥡", era: 4, f: "(C₈H₈)ₙ", desc: "透明で硬い、プラスチック。発泡させると、軽い、発泡スチロールになる。", note: "1930年代 BASF",
      smiles: "CC(C1=CC=CC=C1)CC(C1=CC=CC=C1)C", ph: [240, null], mk: ["chem", 15, 100], use: "発泡スチロール(梱包材・断熱材)・食品容器・CDケース・おもちゃ。",
      dm: [0, 0, 0, 2.5], rs: [X(["styrene", "pressure_vessel"], "液体のスチレンを、加熱すると、粘り気を増し、やがて、透明で、硬いガラス状の固体になった。", { c: _T(2, 3, true), why: "スチレンの二重結合が開いて、重合する(付加重合)。ベンゼン環が、鎖から突き出して、動きにくくなるため、硬くて、もろい。" })] },
    { id: "tetrafluoroethylene", name: "テトラフルオロエチレン", emoji: "💨", era: 4, f: "CF₂=CF₂", desc: "フッ素を含む、二重結合の気体。ボンベの中で、偶然、白い粉に変わった。", note: "1938年 プランケット",
      smiles: "FC(F)=C(F)F", ph: [-142, -76], haz: "GF", mk: ["chem", 20, 20], use: "テフロン(PTFE)の原料。",
      rs: [X(["chloroform", "hydrofluoric"], "冷媒の合成中に、ボンベの中で、気体が、白いロウのような固体に変わっていた。", { c: _T(3, 4, true), why: "クロロホルムを、フッ化水素でフッ素化し、熱分解して、テトラフルオロエチレンを得る。" })] },
    { id: "ptfe", name: "テフロン(PTFE)", emoji: "🍳", era: 4, f: "(C₂F₄)ₙ", desc: "何にも、くっつかず、燃えず、溶けない、不思議な樹脂。", note: "1938年 プランケット(偶然の発見)",
      smiles: "FC(F)C(F)(F)C(F)(F)C(F)F", ph: [327, null], mk: ["chem", 40, 40], use: "フライパンのコーティング・配管のシール・宇宙服・人工血管・防水布(ゴアテックス)。",
      dm: [0, 0, 0, 2], rs: [X(["tetrafluoroethylene", "pressure_vessel"], "高圧のボンベの中で、重合した白い粉は、あらゆる薬品に、侵されなかった。", { c: _T(2, 3, true), why: "炭素鎖を、フッ素原子が、びっしりと覆っている。C−F結合は、非常に強く、フッ素原子の鞘が、主鎖を守る。表面エネルギーが低く、水や油をはじくので、何もくっつかない。" })] },
    { id: "silicone", name: "シリコーン", emoji: "🧴", era: 4, f: "(R₂SiO)ₙ", desc: "ケイ素と酸素の鎖に、メチル基がついた、熱にも寒さにも強い、ゴムや油。", note: "1940年 ロコウ",
      mk: ["chem", 35, 60], use: "調理器具・防水シール・医療用インプラント・化粧品・潤滑油・電気絶縁。",
      dm: [0, 0, 0, 2], rs: [X(["silicon", "chloromethane", "copper"], "ケイ素の粉に、クロロメタンを、銅の触媒の上で通すと、液体ができた。水で処理すると、ゴムのような物質ができた。", { c: _T(3, 4), why: "ケイ素と塩化メチルが反応して、メチルクロロシランができる(ロコウ直接法)。水と反応して、Si−O−Si の鎖になる。Si−O 結合は、C−C 結合より強く、熱にも、紫外線にも、強い。" })] },
  ]);
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_inorg2.js ---- */
// 化合物の追加 第5弾: 合金・セラミックス・ガラス・錯体・先端材料
(function (_T, _rowOf, _D) {
  const X = (inp, text, o) => [inp, text, o];
  _D.addBatch([
    // ---------- 合金 ----------
    { id: "steel", name: "鋼(はがね)", emoji: "🗡️", type: "compound", era: 3, f: "Fe + C(0.02〜2%)", desc: "鉄に、少量の炭素を溶け込ませた合金。鉄より、はるかに硬く、粘り強い。", note: "1856年 ベッセマー",
      ph: [1430, null], mk: ["metal", 12, 150], use: "建築・橋・鉄道・自動車・船・機械・刃物・鉄筋。世界で最も多く使われる合金。",
      eu: [null, "刀剣・鎧・工具(ダマスカス鋼・日本刀)。職人の技で、少量だけが作られた。", "ベッセマー転炉・平炉で、安価に大量生産され、鉄道・橋・高層ビルの時代を開いた。", "高張力鋼・特殊鋼など、用途別に、多様な鋼が作られる。"],
      rs: [X(["iron", "charcoal", "fire"], "鉄を、炭の火の中で、長く熱すると、表面が、とても硬くなった。炭素が、鉄の中に染み込んだのだ。", { c: _T(4, 5), why: "鉄に、炭素が約0.02〜2%溶け込むと、鉄の結晶格子のすき間に、炭素原子が入り込み、層のずれを妨げて、硬くなる。炭素が多すぎると、もろくなる(鋳鉄)。炭素量の調整が、鋼づくりの核心。" })] },
    { id: "stainless_steel", name: "ステンレス鋼", emoji: "🍴", type: "compound", era: 4, f: "Fe + Cr(≥10.5%)", desc: "鋼に、クロムを加えると、錆びない鋼になる。", note: "1913年 ブレアリー",
      ph: [1450, null], mk: ["metal", 30, 100], use: "食器・包丁・キッチン・医療器具・化学プラント・建築の外装。",
      rs: [X(["chromium", "steel", "fire"], "鋼にクロムを混ぜて、融かすと、いつまでたっても錆びない、銀色の合金ができた。", { c: _T(4, 5), why: "クロムが、表面で酸素と結びつき、薄い酸化クロムの膜(不動態皮膜)を作る。この膜は、透明で緻密で、内部の鉄を、空気から守る。傷がついても、すぐに、再生する。" })] },
    { id: "brass", name: "黄銅(真鍮)", emoji: "🎺", type: "compound", era: 1, f: "Cu + Zn", desc: "銅に、亜鉛を混ぜた、黄金色の合金。", note: "古代ローマ",
      ph: [930, null], mk: ["metal", 18, 80], use: "金管楽器(トランペット)・金具・硬貨・水道の蛇口・弾薬の薬莢。",
      rs: [X(["copper", "zinc", "fire"], "銅と亜鉛を一緒に融かすと、金のように、輝く合金になった。", { c: _T(3, 4), why: "亜鉛原子が、銅の結晶格子に混ざると、層がずれにくくなり、銅より硬くなる。亜鉛の割合で、色(赤〜黄)と硬さが変わる。真鍮は、加工しやすく、錆びにくく、美しい。" })] },
    { id: "solder", name: "はんだ", emoji: "🔌", type: "compound", era: 1, f: "Sn + Pb", desc: "錫と鉛の合金。低い温度で融け、金属どうしを、つなぐ。", note: "古代ローマ",
      ph: [183, null], haz: "P", mk: ["elec", 14, 60], use: "電子回路の接続・配管のつなぎ・ステンドグラスの枠。鉛の毒性のため、現在は、鉛フリーはんだが、主流。",
      rs: [X(["lead", "tin", "fire"], "錫と鉛を混ぜると、どちらより低い温度で、融ける合金になった。", { c: _T(2, 2), why: "2種類の金属を混ぜると、融点が下がる(共晶)。錫:鉛=63:37で、最も低い183℃で融ける(共晶はんだ)。低温で融けて、すぐ固まるので、部品を痛めずに、金属をつなげられる。" })] },
    { id: "duralumin", name: "ジュラルミン", emoji: "✈️", type: "compound", era: 4, f: "Al + Cu + Mg", desc: "アルミニウムに、銅とマグネシウムを混ぜた、鋼に迫る強さの軽合金。", note: "1903年 ウィルム",
      ph: [640, null], mk: ["metal", 60, 40], use: "航空機の機体・自転車・スマートフォンの筐体・ロケット。",
      rs: [X(["aluminium", "copper", "magnesium"], "アルミニウムに、銅などを混ぜて、焼き入れ後、数日放置すると、硬さが、ひとりでに増した。", { c: _T(3, 4), why: "焼き入れ後の、室温での放置(時効硬化)で、銅を含む微細な粒子が、結晶中に析出し、原子の層のずれを、妨げる。軽くて、強いので、飛行機の機体に最適。" })] },
    { id: "tungsten_carbide", name: "超硬合金(炭化タングステン)", emoji: "🔩", type: "compound", era: 4, f: "WC", desc: "タングステンと炭素の化合物。ダイヤモンドに次ぐ硬さ。", note: "1920年代 シュレーター",
      ph: [2870, 6000], mk: ["metal", 70, 20], use: "切削工具・ドリル・鉱山の掘削・ボールペンの先・金型。",
      rs: [X(["tungsten", "charcoal", "fire"], "タングステンの粉と炭を、高温で焼き固めると、鋼を削れるほど、硬い塊ができた。", { c: _T(5, 5), why: "タングステン原子と炭素原子が、強く結びつき、非常に硬い結晶(WC)になる。コバルトを結合材にして焼き固める(焼結)と、硬さと粘り強さが両立する。" })] },
    { id: "nbti", name: "ニオブ・チタン合金", emoji: "🧲", type: "compound", era: 4, f: "NbTi", desc: "極低温で電気抵抗が0になる合金。強力な電磁石を作れる。", note: "1962年",
      ph: [2000, null], mk: ["elec", 120, 10], use: "MRIの超伝導磁石・粒子加速器(LHC)・リニアモーターカー。",
      rs: [X(["niobium", "titanium", "fire"], "2つの金属を混ぜて、液体ヘリウムで冷やすと、電気の抵抗が、完全に消えた。", { c: _T(5, 5, true), why: "約−263℃(10K)以下で、電子が、対(クーパー対)をつくり、抵抗なしに流れる(超伝導)。強い磁場を、電力の損失なしに、作れる。" })] },
    { id: "nd_magnet", name: "ネオジム磁石", emoji: "🧲", type: "compound", era: 4, f: "Nd₂Fe₁₄B", desc: "ネオジム・鉄・ホウ素の合金。世界最強の永久磁石。", note: "1982年 佐川眞人",
      ph: [1185, null], mk: ["elec", 90, 20], use: "ハードディスク・スマートフォンのスピーカー・電気自動車のモーター・風力発電・イヤホン。",
      dm: [0, 0, 0, 3], rs: [X(["neodymium", "iron", "boron"], "3つの元素の合金を、強い磁場の中で、焼き固めると、これまでにない強い磁石ができた。", { c: _T(4, 5, true), why: "Nd₂Fe₁₄B の結晶は、特定の方向に、非常に磁化しやすい(強い一軸異方性)。鉄が、磁気モーメントを担い、ネオジムが、その向きを固定する。" })] },
    // ---------- セラミックス・ガラス ----------
    { id: "porcelain", name: "磁器", emoji: "🍵", type: "material", era: 2, f: "", desc: "白い土と長石を、高温で焼いた、透き通るように白い焼き物。", note: "中国 約7世紀",
      mk: ["ceram", 15, 60], use: "食器・茶器・タイル・便器・碍子(電線の絶縁体)・歯科材料。",
      rs: [X(["earth", "sand", "fire"], "白い土と砂を、窯で、非常に高い温度まで焼くと、ガラスのように硬く、光を透かす、白い器になった。", { c: _T(4, 4), why: "白い粘土(カオリン)と石英、長石を、約1300℃で焼くと、一部が融けて、ガラス質になり、粒子の隙間を満たす。水を通さず、硬く、薄く作ると、光を透かす。陶器(約1000℃)とは、焼成温度が違う。" })] },
    { id: "borosilicate_glass", name: "耐熱ガラス(ホウケイ酸ガラス)", emoji: "🧪", type: "material", era: 3, f: "SiO₂・B₂O₃", desc: "ホウ酸を加えると、熱で割れにくくなる。実験器具の素材。", note: "1893年 ショット",
      mk: ["ceram", 12, 80], use: "ビーカー・フラスコなどの実験器具・耐熱容器・オーブン皿・哺乳瓶。",
      rs: [X(["glass", "borax", "fire"], "ガラスにホウ砂を混ぜて融かすと、急に熱しても、割れにくいガラスができた。", { c: _T(4, 5), why: "ホウ素を加えると、ガラスの熱膨張率が、普通のガラスの約3分の1になる。温度が急に変わっても、膨張差による応力が小さく、割れにくい。" })] },
    { id: "crystal_glass", name: "鉛ガラス(クリスタルガラス)", emoji: "💠", type: "material", era: 2, f: "SiO₂・PbO", desc: "酸化鉛を加えると、重く、きらきらと、輝くガラスになる。", note: "1674年 レイブンズクロフト",
      mk: ["ceram", 20, 40], use: "高級食器・シャンデリア・装飾品・レンズ(光学ガラス)・放射線の遮蔽窓。",
      rs: [X(["glass", "lead_oxide", "fire"], "ガラスに鉛の酸化物を混ぜて融かすと、重く、輝きの強い、澄んだガラスになった。", { c: _T(4, 5), why: "鉛は、原子番号が大きく、電子が多いので、光の屈折率が高い。このため、光が屈折して、強く分散し、きらきらと輝く。光学レンズにも使われる。" })] },
    { id: "brick", name: "れんが", emoji: "🧱", type: "material", era: 1, f: "", desc: "粘土を型で固めて、焼いた、人工の石。", note: "古代メソポタミア",
      mk: ["metal", 2, 200], use: "建物・城壁・煙突・窯・道路の舗装。ローマ帝国は、れんがで、都市を築いた。",
      rs: [X(["earth", "stone", "fire"], "粘土を型に詰めて、窯で焼くと、石のように硬くなった。積み上げて、壁を作った。", { c: _T(3, 3), why: "粘土を約1000℃で焼くと、粘土鉱物が脱水し、粒子が焼結して、硬くなる。一度焼くと、水に溶けない。日干しれんがより、はるかに丈夫。" })] },
    // ---------- 錯体・触媒・電池材料 ----------
    { id: "cisplatin", name: "シスプラチン", emoji: "💊", type: "compound", era: 4, f: "cis-[Pt(NH₃)₂Cl₂]", desc: "白金の錯体。抗がん剤として、偶然、発見された。", note: "1965年 ローゼンバーグ",
      ph: [270, null], haz: "P", mk: ["med", 150, 10], use: "精巣がん・卵巣がん・肺がんなどの抗がん剤。DNAに結合して、がん細胞の分裂を、阻害する。",
      rs: [X(["platinum", "ammonia", "hcl"], "白金の電極を使った実験で、細菌の分裂が止まった。電極から溶け出した、白金の化合物のせいだった。", { why: "白金(II)が、2つのアンモニアと、2つの塩化物イオンと、平面四角形の錯体をつくる。シス型(塩素が隣り合う)は、DNAの隣り合う塩基に結合して、複製を妨げる。トランス型は、効かない。立体異性体の違いが、薬効を決める。" })] },
    { id: "vanadium_pentoxide", name: "五酸化バナジウム", emoji: "🟧", type: "compound", era: 3, f: "V₂O₅", desc: "バナジウムを、空気中で酸化した、橙色の粉末。接触法の触媒。", note: "",
      ionic: "[V+5].[V+5].[O-2].[O-2].[O-2].[O-2].[O-2]", ph: [690, 1750], haz: "P", mk: ["chem", 40, 20], use: "硫酸製造の触媒(接触法)・排ガス中の窒素酸化物の除去・ガラスの着色。",
      rs: [X(["vanadium", "air", "fire"], "灰色の金属を、空気中で熱すると、鮮やかな、橙色の粉末になった。", { c: _T(3, 4, false) })] },
    { id: "lithium_carbonate", name: "炭酸リチウム", emoji: "🔋", type: "compound", era: 4, f: "Li₂CO₃", desc: "リチウム鉱石から得る白い粉。精神安定薬にも、電池の原料にもなる。", note: "1949年 ケイド(躁うつ病の治療)",
      ionic: "[Li+].[Li+].[O-]C(=O)[O-]", ph: [723, null], mk: ["med", 30, 40], use: "躁うつ病(双極性障害)の治療薬・リチウムイオン電池の原料・ガラス・セラミックス。",
      rs: [X(["lithium_ore", "soda_ash"], "リチウムの鉱石を、ソーダ灰で処理すると、水に溶けにくい白い粉が沈んだ。", { why: "炭酸ナトリウムを加えると、溶解度の低い炭酸リチウムが沈殿する(複分解反応)。溶けにくい塩を作って、分離する、典型的な方法。" })] },
    { id: "lithium_cobalt_oxide", name: "コバルト酸リチウム", emoji: "🔋", type: "compound", era: 4, f: "LiCoO₂", desc: "リチウムとコバルトの酸化物。リチウムイオン電池の、正極材料。", note: "1980年 グッドイナフ",
      ionic: "[Li+].[Co+3].[O-2].[O-2]", ph: [null, null, 1100], mk: ["elec", 55, 30], use: "スマートフォン・ノートPC・電気自動車の、リチウムイオン電池の正極。2019年ノーベル化学賞(グッドイナフ・吉野彰ら)。",
      dm: [0, 0, 0, 3], rs: [X(["cobalt_oxide", "lithium_carbonate", "fire"], "リチウム塩と酸化コバルトを混ぜて焼くと、層状の結晶ができた。リチウムイオンが、層の間を、出入りできる。", { c: _T(4, 4), why: "層状の結晶の隙間を、リチウムイオンが出入り(挿入・脱離)できる。充電すると、リチウムが、負極へ移動し、放電すると、戻る。電子とリチウムイオンの移動で、電気エネルギーを蓄える。" })] },
    { id: "gallium_arsenide", name: "ヒ化ガリウム", emoji: "🔆", type: "compound", era: 4, f: "GaAs", desc: "ガリウムとヒ素の化合物。光る半導体で、LEDやレーザーになる。", note: "1926年 ゴールドシュミット",
      ph: [1238, null], haz: "P", mk: ["elec", 200, 10], use: "LED・半導体レーザー・太陽電池(宇宙用)・携帯電話の高周波部品・光通信。",
      dm: [0, 0, 0, 3], rs: [X(["gallium", "arsenic", "fire"], "2つの元素を、密閉して、融かして混ぜると、光を放つ半導体の結晶ができた。", { c: _T(4, 5, true), why: "ガリウム(13族)とヒ素(15族)で、平均して、ケイ素(14族)と同じ価電子数。ケイ素と違い、電子と正孔が結合すると、光を放つ(直接遷移型)ので、LEDや、レーザーになる。" })] },
    { id: "magnesium_sulfate", name: "硫酸マグネシウム(エプソム塩)", emoji: "🛁", type: "compound", era: 2, f: "MgSO₄", desc: "苦い塩。イギリスのエプソムの鉱泉から、見つかった。", note: "1618年 エプソム",
      ionic: "[Mg+2].[O-]S(=O)(=O)[O-]", ph: [1124, null], mk: ["med", 5, 100], use: "入浴剤・下剤・筋肉痛の緩和・肥料(マグネシウム補給)・豆腐のにがり。",
      rs: [X(["magnesia", "sulfuric"], "苦土を硫酸に溶かすと、苦味のある、白い針状の結晶が得られた。", { why: "塩基性の酸化物(MgO)と、酸(H₂SO₄)の中和反応(MgO + H₂SO₄ → MgSO₄ + H₂O)。水に溶けやすく、苦い。" })] },
  ]);
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_adv.js ---- */
// 化合物の追加 第6弾: ステロイド・多糖類・過酸化物・先端材料(光ファイバー・超伝導・液晶・炭素材料・樹脂・農薬)
(function (_T, _rowOf, _D) {
  const X = (inp, text, o) => [inp, text, o];
  _D.addBatch([
    // ---------- ステロイド ----------
    { id: "cholesterol", name: "コレステロール", emoji: "🧈", era: 3, f: "C₂₇H₄₆O", desc: "動物の脂に含まれる、ろう状の結晶。ホルモンと細胞膜の材料。", note: "1815年 シュヴルール(胆石から)",
      smiles: "CC(C)CCCC(C)C1CCC2C1(CCC3C2CC=C4C3(CCC(C4)O)C)C", ph: [148, null], mk: ["med", 22, 30], use: "ステロイドホルモン・胆汁酸・ビタミンDの原料(体内)・液晶・化粧品。血中に過剰だと、動脈硬化の原因になる。",
      rs: [X(["fat", "alcohol", "lye"], "動物の脂を、アルカリで石鹸にして、アルコールで抽出すると、光る板状の結晶が残った。", { why: "油脂は、けん化されて、水溶性の石鹸になるが、ステロイド(コレステロール)は、けん化されずに残る(不けん化物)。アルコールで抽出して、結晶にできる。4つの環がつながった、ステロイド骨格をもつ。" })] },
    { id: "cortisone", name: "コルチゾン", emoji: "💊", era: 4, f: "C₂₁H₂₈O₅", desc: "炎症やアレルギーを抑える、ステロイド薬。関節リウマチの治療に、劇的に効いた。", note: "1948年 ケンドール/ヘンチ(ノーベル賞)、1952年 微生物による合成",
      ph: [220, null], mk: ["med", 90, 20], use: "リウマチ・喘息・アレルギー・皮膚炎の治療(ステロイド薬)・臓器移植後の拒絶反応の抑制。",
      rs: [X(["cholesterol", "microbe", "oxygen"], "ステロイドの原料に、カビを加えて、空気を通すと、微生物が、特定の位置に、酸素を付けてくれた。", { why: "ステロイド骨格の特定の位置(11位)に、酸素を付けるのは、化学合成では非常に難しい。カビの酵素(水酸化酵素)が、選択的に、その位置だけを酸化する。これで、コルチゾンの工業生産が、可能になった。" })] },
    // ---------- 多糖類・糖の加工 ----------
    { id: "pectin", name: "ペクチン", emoji: "🍓", era: 3, f: "", desc: "果実のゼリー化の成分。砂糖と酸で固まる。", note: "1825年 ブラコノ",
      mk: ["agri", 8, 60], use: "ジャム・ゼリー・果実のゲル化剤・食物繊維。",
      rs: [X(["fruit", "hcl", "water"], "果実を、薄い酸で煮ると、糊状の液になり、アルコールで沈殿させると、繊維状の塊が得られた。", { c: _T(2, 2), why: "果実の細胞壁の、ペクチンが、酸と熱で溶け出す。砂糖と酸が加わると、ペクチンの分子鎖が、互いに結合して、網目構造になり、水を抱え込んで、ゲル化する(ジャムが固まる仕組み)。" })] },
    { id: "agar", name: "寒天", emoji: "🍮", era: 3, f: "", desc: "海藻から作る、ゼリー状の食品素材。微生物の培地にもなる。", note: "1658年 日本/1881年 ヘッセ(培地)",
      mk: ["agri", 10, 50], use: "寒天・和菓子・微生物の培養(寒天培地)。コッホの細菌学を、支えた。",
      rs: [X(["kelp", "water", "fire"], "海藻を、煮出して、冷やすと、ぷるぷるに固まった。", { c: _T(2, 2), why: "海藻の多糖類(アガロースなど)が、熱湯に溶け、冷えると、分子鎖が絡み合って、ゲルになる。90℃以上で融け、約40℃で固まる。微生物に分解されにくいので、培地の固化剤に、最適。" })] },
    { id: "cellulose_acetate", name: "アセテート", emoji: "🎞️", era: 4, f: "", desc: "セルロースを、酢酸で処理した、燃えにくい樹脂。", note: "1865年 シュッツェンベルガー",
      type: "material", mk: ["chem", 15, 50], use: "写真フィルム(不燃性)・繊維・メガネのフレーム・タバコのフィルター。",
      rs: [X(["cellulose", "acetic_acid", "sulfuric"], "綿を、酢酸と硫酸で処理すると、燃えにくい、透明な薄膜ができた。", { why: "セルロースの OH 基が、アセチル化(エステル化)される。硝酸エステルより、はるかに燃えにくいので、映画フィルムの、不燃性の基材になった。" })] },
    { id: "dextrin", name: "デキストリン", emoji: "🥣", era: 2, f: "", desc: "デンプンを、加熱して、分解した、水に溶ける糊。", note: "1811年 ",
      mk: ["agri", 4, 80], use: "糊・切手の裏のり・食品の増粘剤・薬の賦形剤。",
      rs: [X(["starch", "fire"], "デンプンを、鍋で、焦がさぬように熱すると、水に溶けやすい、黄色い糊になった。", { c: _T(2, 2), why: "加熱により、デンプンの長い鎖が、短く切れる(熱分解)。短い鎖は、水に溶けやすく、乾くと、接着力を持つ。" })] },
    { id: "caramel", name: "カラメル", emoji: "🍯", era: 2, f: "", desc: "砂糖を、焦がして作る、琥珀色の甘い飴。", note: "",
      mk: ["agri", 6, 80], use: "菓子(プリン)・食品の着色(コーラ・醤油)・香りづけ。",
      rs: [X(["sucrose", "fire"], "砂糖を、鍋で熱すると、融けて、褐色の香ばしい飴になった。", { c: _T(2, 2), why: "約170℃で、ショ糖が分解し、水が抜け、さまざまな分子が重合して、褐色の色素と、香りの分子ができる(カラメル化)。メイラード反応とは違い、糖だけで起こる。" })] },
    // ---------- 過酸化物 ----------
    { id: "sodium_percarbonate", name: "過炭酸ナトリウム", emoji: "🧺", era: 4, f: "2Na₂CO₃·3H₂O₂", desc: "炭酸ナトリウムと過酸化水素の付加物。水に溶けると、漂白する。", note: "",
      ionic: "[Na+].[Na+].[O-]C(=O)[O-]", mo: { formula: "2Na₂CO₃·3H₂O₂" }, ph: [null, null, 50], mk: ["chem", 12, 80], use: "酸素系漂白剤(衣類・シンク)・洗濯用洗剤・歯の漂白。塩素系と違い、色柄物にも使える。",
      rs: [X(["soda_ash", "hydrogen_peroxide"], "ソーダ灰に、過酸化水素を加えて、乾かすと、水に溶けると、泡を出す、白い粒ができた。", { why: "過酸化水素が、炭酸ナトリウムと、結晶の中で、水素結合により、結びつく。水に溶けると、過酸化水素が遊離し、分解して、酸素を出す。酸素が、色素を酸化して、漂白する。" })] },
    { id: "sodium_perborate", name: "過ホウ酸ナトリウム", emoji: "🧼", era: 3, f: "NaBO₃", desc: "ホウ砂と過酸化水素から作る、漂白成分。", note: "1907年 ペルジル(Persil)",
      mk: ["chem", 10, 60], use: "漂白剤・洗剤(Persil)・義歯洗浄剤。洗剤の名の由来『Persil』は、Perborat と Silicat から。",
      rs: [X(["borax", "hydrogen_peroxide"], "ホウ砂に、過酸化水素を加えると、結晶ができた。洗濯に入れると、白さが増した。", { why: "ホウ酸塩と過酸化水素が、結合した、過酸化物になる。水に溶けると、過酸化水素を、ゆっくり放出して、漂白する。" })] },
    { id: "phosphotungstic_acid", name: "リンタングステン酸", emoji: "🧪", era: 3, f: "H₃PW₁₂O₄₀", desc: "タングステンとリンからなる、巨大な酸の分子。", note: "1826年 ベルセリウス",
      ph: [89, null], mk: ["chem", 50, 10], use: "電子顕微鏡の染色剤(生物試料)・触媒(ヘテロポリ酸)・アルカロイドの沈殿剤・コレステロールの測定。",
      rs: [X(["tungsten", "phosphoric_acid", "hcl"], "タングステンの酸化物を、リン酸と酸で処理すると、黄色い、大きな結晶ができた。", { why: "多くのタングステン酸のユニットが、1つのリン酸を取り囲んで、巨大な『かご』状の分子(ヘテロポリ酸、ケギン構造)をつくる。強い酸で、酸化剤でもあるため、触媒に使われる。" })] },
    // ---------- 先端材料 ----------
    { id: "ybco", name: "YBCO(高温超伝導体)", emoji: "🧲", era: 4, f: "YBa₂Cu₃O₇", desc: "液体窒素の温度(−196℃)で超伝導になる、セラミックス。", note: "1987年 ウー/チュー",
      ph: [1000, null], mk: ["elec", 300, 5], use: "超伝導磁石・送電ケーブル・磁気浮上・研究。液体窒素(安価)で冷やせるので、応用が期待されている。",
      rs: [X(["yttrium", "barium", "copper_oxide"], "3つの元素の酸化物を混ぜて、酸素中で焼くと、黒い、セラミックスができた。液体窒素に浸すと、磁石が、空中に浮いた。", { c: _T(4, 4, false), why: "銅と酸素の層が、電気を運ぶ。ある温度(約−180℃)以下で、電子が対になり、抵抗がゼロになる(超伝導)。それまで、金属で、−250℃以下が必要だったが、セラミックスで、一気に、液体窒素の温度に到達した。" })] },
    { id: "silicon_tetrachloride", name: "四塩化ケイ素", emoji: "💨", era: 3, f: "SiCl₄", desc: "ケイ素と塩素から作る、揮発しやすい液体。高純度シリカの原料。", note: "1823年 ベルセリウス",
      smiles: "Cl[Si](Cl)(Cl)Cl", mo: { polar: "正四面体形で、無極性" }, ph: [-69, 58], haz: "GC", mk: ["chem", 20, 30], use: "光ファイバー・半導体用の高純度ケイ素・シリカ微粒子の原料。蒸留で精製できるので、非常に純粋にできる。",
      rs: [X(["silicon", "chlorine", "fire"], "ケイ素の粉に、塩素を通して熱すると、揮発しやすい液体が得られた。", { c: _T(3, 4), eq: ["pneumatic_trough"], why: "ケイ素と塩素が結びつき、沸点58℃の液体ができる。蒸留を繰り返すと、不純物を、極限まで取り除ける。" })] },
    { id: "fused_silica", name: "石英ガラス", emoji: "🔮", era: 4, f: "SiO₂", desc: "極めて純粋な、二酸化ケイ素のガラス。非常に高い温度でも、変形しない。", note: "",
      type: "material", smiles: "O=[Si]=O", ph: [1713, 2230], mk: ["ceram", 40, 30], use: "光ファイバー・半導体製造の部品・フォトマスク・天体望遠鏡・紫外線ランプ。",
      rs: [X(["silicon_tetrachloride", "oxygen", "fire"], "高純度の液体を、酸素と共に燃やすと、白い微粒子が積もって、透明なガラスの棒になった。", { c: _T(4, 5), why: "四塩化ケイ素を、酸素と反応させ(SiCl₄ + O₂ → SiO₂ + 2Cl₂)、純粋な二酸化ケイ素を作る。不純物が、ほとんどないので、光の吸収が、極めて小さい。" })] },
    { id: "optical_fiber", name: "光ファイバー", emoji: "🌈", era: 4, f: "", desc: "髪の毛より細い、ガラスの糸。光で、情報を遠くまで運ぶ。", note: "1966年 カオ(ノーベル賞)",
      type: "material", mk: ["elec", 25, 100], use: "インターネット通信・電話・海底ケーブル・内視鏡・イルミネーション。",
      dm: [0, 0, 0, 3], rs: [X(["fused_silica", "germanium", "fire"], "純粋なガラスの中心に、ゲルマニウムを混ぜて、細く引き伸ばすと、光が、糸の中を、何十キロも、届いた。", { c: _T(4, 5), why: "中心(コア)の屈折率を、周囲(クラッド)より、わずかに高くすると、光が全反射して、糸の中に閉じ込められる。ゲルマニウムを添加すると、屈折率が上がる。純度が高いので、光が、ほとんど減衰せず、遠くまで届く。" })] },
    { id: "zeolite", name: "ゼオライト", emoji: "🔬", era: 4, f: "Na₁₂(AlO₂)₁₂(SiO₂)₁₂", desc: "分子サイズの、穴が空いた、結晶性のアルミノケイ酸塩。", note: "1756年 クロンステット(天然)/1950年代 合成",
      type: "material", ph: [null, null, 1000], mk: ["chem", 20, 60], use: "石油の接触分解の触媒(ガソリンの製造)・洗剤(硬水の軟化)・乾燥剤・分子ふるい・猫砂。",
      rs: [X(["alumina", "sand", "naoh"], "アルミナと砂を、アルカリの水溶液と、穏やかに加熱すると、微細な結晶が育った。穴に、水が、出入りした。", { c: _T(2, 2), why: "アルミニウムとケイ素が、酸素を介して、つながり、均一な大きさの、分子サイズの穴(0.3〜1nm)を持つ、結晶ができる。穴より小さい分子だけが入る(分子ふるい)ので、触媒の選択性も、高い。" })] },
    { id: "benzoic_acid", name: "安息香酸", emoji: "🧪", era: 3, f: "C₆H₅COOH", desc: "トルエンを酸化して得る、白い結晶。防腐の力がある。", note: "1556年 ノストラダムス(安息香から)",
      smiles: "OC(=O)C1=CC=CC=C1", ph: [122, 250], mk: ["chem", 10, 60], use: "食品保存料(清涼飲料・醤油)・香料・防カビ剤・医薬の原料。",
      rs: [X(["toluene", "air", "fire"], "トルエンを、触媒と共に、空気で酸化すると、白い針状の結晶が析出した。", { c: _T(3, 3), why: "ベンゼン環に付いたメチル基が、酸化されて、カルボキシ基になる。ベンゼン環は、安定なので、酸化されずに、残る。" })] },
    { id: "liquid_crystal", name: "液晶(安息香酸コレステリル)", emoji: "📺", era: 4, f: "C₃₄H₅₀O₂", desc: "145℃で、濁った液体になり、179℃で、透明な液体になる、不思議な物質。", note: "1888年 ライニッツァー/ レーマン",
      mk: ["elec", 100, 20], use: "液晶ディスプレイ(テレビ・スマートフォン・時計)・温度計・光学素子。",
      dm: [0, 0, 0.3, 3], rs: [X(["cholesterol", "benzoic_acid"], "コレステロールの安息香酸エステルは、融けると、濁った液体になり、さらに熱すると、突然、透明になった。2つの融点を持つ!", { c: _T(2, 3), why: "棒状の分子が、方向をそろえて並んだまま、液体のように流れる状態(液晶相)がある。電圧をかけると、分子の向きが変わり、光の通りやすさが変わる。これを、画素ごとに制御して、画像を表示する。" })] },
    // ---------- 農薬・樹脂・繊維 ----------
    { id: "herbicide_24d", name: "2,4-D(除草剤)", emoji: "🌿", era: 4, f: "C₈H₆Cl₂O₃", desc: "広葉の雑草だけを、枯らす、植物ホルモンに似た除草剤。", note: "1940年代",
      smiles: "OC(=O)COC1=CC=C(Cl)C=C1Cl", ph: [140, null], haz: "P", mk: ["agri", 12, 60], use: "麦・トウモロコシ畑の雑草駆除・芝生管理。ベトナム戦争の枯葉剤(エージェント・オレンジ)に含まれ、不純物のダイオキシンが、大きな健康被害を引き起こした。",
      rs: [X(["phenol", "chlorine", "acetic_acid"], "植物ホルモンの構造を真似た物質を、麦畑にまくと、雑草だけが、枯れた。", { why: "(実際には、クロロ酢酸との縮合。)植物ホルモン(オーキシン)の類似品で、広葉植物は、異常な成長を起こして、枯れる。イネ科は、影響を受けにくいので、麦畑の雑草だけを、枯らせる。" })] },
    { id: "glyphosate", name: "グリホサート", emoji: "🌱", era: 4, f: "C₃H₈NO₅P", desc: "植物のアミノ酸の合成を止める、世界で最も使われる除草剤。", note: "1970年 モンサント",
      smiles: "OC(=O)CNCP(=O)(O)O", ph: [230, null], mk: ["agri", 14, 80], use: "畑・果樹園・線路・公園の雑草駆除。遺伝子組換え作物(耐性)と、セットで普及した。",
      rs: [X(["phosphoric_acid", "glycine", "formaldehyde"], "アミノ酸のグリシンに、リン酸の仲間と、ホルムアルデヒドを反応させると、植物を、根まで枯らす、白い粉ができた。", { why: "グリシンに、リン酸基を持つ側鎖が付く(マンニッヒ型の反応)。植物の酵素(EPSPシンターゼ)の、基質に似ているので、芳香族アミノ酸の合成を止める。動物は、この酵素を持たないので、直接の毒性は低い。" })] },
    { id: "bisphenol_a", name: "ビスフェノールA", emoji: "🧪", era: 4, f: "C₁₅H₁₆O₂", desc: "フェノール2つが、アセトンでつながった、樹脂の原料。", note: "1891年 ジアニン",
      smiles: "CC(C)(C1=CC=C(O)C=C1)C1=CC=C(O)C=C1", ph: [158, 360], mk: ["chem", 16, 80], use: "ポリカーボネート(CD・メガネ・ヘルメット)・エポキシ樹脂の原料。ホルモン様作用が疑われ、規制が進む。",
      rs: [X(["phenol", "acetone", "hcl"], "フェノール2つが、アセトンを挟んで、つながった。酸が触媒だった。", { why: "酸触媒で、アセトンのカルボニル炭素が、2つのフェノールの、OH の反対側(パラ位)を攻撃して、つながる(縮合)。OH が2つあるので、重合の原料になる。" })] },
    { id: "epoxy_resin", name: "エポキシ樹脂", emoji: "🔗", era: 4, f: "", desc: "混ぜて、固まる、強力な接着剤・塗料。", note: "1936年 カステン/1938年 ",
      type: "material", mk: ["chem", 30, 60], use: "接着剤・塗料・電子基板・コンクリートの補修・航空機の複合材料(炭素繊維)。",
      dm: [0, 0, 0, 2], rs: [X(["bisphenol_a", "glycerol", "naoh"], "2種類の液体を、混ぜると、数時間で、石のように、硬く固まった。", { why: "分子の両端の、三員環(エポキシ基)が、硬化剤と反応して、開き、網目構造をつくる(熱硬化性)。強い接着力と、耐薬品性があり、電子部品の封止にも使われる。" })] },
    { id: "kevlar", name: "ケブラー(アラミド繊維)", emoji: "🛡️", era: 4, f: "(ポリアミド)", desc: "同じ重さで、鋼の5倍の強さがある、黄色い繊維。", note: "1965年 クオレック(デュポン)",
      type: "material", mk: ["chem", 60, 20], use: "防弾チョッキ・ヘルメット・タイヤ・ロープ・宇宙服・スポーツ用品。",
      dm: [0, 0, 0, 2], rs: [X(["terephthalic_acid", "aniline", "fire"], "硬い芳香環が、一直線に、つながったポリマーを溶かして、細い穴から押し出すと、驚くほど、強い糸ができた。", { c: _T(3, 4), why: "ベンゼン環が、アミド結合で、まっすぐにつながり(芳香族ポリアミド)、分子鎖が、棒のように、硬い。分子鎖どうしが、水素結合で、板状に結合し、引っ張りに、非常に強い。" })] },
    { id: "carbon_fiber", name: "炭素繊維", emoji: "🏎️", era: 3, f: "C", desc: "有機の糸を、空気を断って焼くと得られる、黒く細い、強い繊維。", note: "1879年 エジソン(電球)/1960年代 進藤昭男",
      type: "material", mk: ["metal", 80, 20], use: "航空機(ボーイング787)・ゴルフクラブ・自転車・F1・風力発電のブレード。軽くて、鋼より強い。",
      dm: [0, 0, 0.3, 2.5], rs: [X(["rayon", "fire", "pottery"], "セルロースの糸を、空気を断って、強熱すると、黒い炭素の糸になった。エジソンは、これを、電球のフィラメントに使った。", { c: _T(4, 5, true), why: "空気を断って、高温で焼くと、水素・酸素・窒素が、抜けて、炭素だけが残る(炭化)。炭素の六角形の層が、繊維の方向に、そろって並び、非常に強い。樹脂と組み合わせて、炭素繊維強化プラスチック(CFRP)になる。" })] },
    { id: "graphene", name: "グラフェン", emoji: "🔬", era: 4, f: "C", desc: "炭素原子が、六角形に並んだ、厚さが原子1個の、シート。", note: "2004年 ガイム/ノボセロフ(ノーベル賞)",
      type: "material", ph: [null, null, 3650], mk: ["elec", 500, 3], use: "次世代のエレクトロニクス・透明電極・複合材料の補強・センサー。電気をよく通し、非常に強く、薄い。",
      rs: [X(["graphite", "potassium_permanganate", "sulfuric"], "黒鉛を、強い酸化剤で処理して、層をはがし、還元すると、1原子の厚さのシートが得られた。", { why: "黒鉛は、炭素の六角形の層が、重なったもの。酸化剤を、層の間に入り込ませて、層の間隔を広げ、1枚ずつはがす(酸化グラファイト法)。1枚だけの層(グラフェン)は、電子が、質量を持たないかのように動き、電気をよく通す。" })] },
  ]);
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_nat.js ---- */
// 化合物の追加 第7弾: 天然物(テルペン・タンニン・ビタミン・リン脂質)、希土類化合物、触媒、機能性セラミックス、ナノ材料、起爆剤
(function (_T, _rowOf, _D) {
  const X = (inp, text, o) => [inp, text, o];
  _D.TECHS.push({ id: "t_forest", name: "森の樹脂の採集", era: 1, cost: 5, req: ["wood"], grants: ["pine_resin"], desc: "松などの木の幹に傷をつけて、にじみ出る樹脂を集める。" });
  _D.addBatch([
    { id: "pine_resin", name: "松脂", emoji: "🌲", type: "material", era: 1, desc: "松の幹から、にじみ出る、粘る樹脂。", use: "松明・防水(船のコーキング)・バイオリンの弓・テレピン油・ロジン(松やに)の原料。", mk: ["agri", 3, 60] },
    // ---------- 天然物 ----------
    { id: "turpentine", name: "テレピン油", emoji: "🧴", era: 2, f: "C₁₀H₁₆", desc: "松脂を蒸留して得る、松の香りの揮発性の液体。", note: "古代〜",
      smiles: "CC1=CCC2CC1C2(C)C", ph: [-55, 156], haz: "F", mk: ["chem", 8, 60], use: "油絵の溶剤・塗料の薄め液・樟脳の原料・香料・かつての薬。",
      rs: [X(["alembic", "fire", "pine_resin"], "松脂を蒸留器で熱すると、揮発しやすい、松の香りの液が出て、あとに、ガラスのような固体が残った。", { c: _T(2, 3), out: ["turpentine"], why: "松脂は、揮発しやすい液体(テルペン、テレピン油)と、揮発しにくい固体(ロジン)の混合物。沸点の差で、蒸留によって、分けられる。テルペンは、イソプレン(C₅)の単位が、つながってできた、天然の炭化水素。" })] },
    { id: "camphor", name: "樟脳", emoji: "🧿", era: 3, f: "C₁₀H₁₆O", desc: "クスノキから得る、清涼な香りの結晶。防虫に使われた。", note: "1896年 合成",
      smiles: "CC1(C)C2CCC1(C)C(=O)C2", ph: [175, 204], haz: "F", mk: ["med", 12, 40], use: "防虫剤(たんす)・セルロイドの可塑剤・香料・かつての強心薬・軟膏。",
      rs: [X(["turpentine", "hcl", "nitric"], "テレピン油を、塩酸で処理して、硝酸で酸化すると、昇華する、白い結晶が得られた。", { why: "テレピン油(ピネン)に、塩化水素が付加し、骨格が組み替わって(ワグナー・メーアワイン転位)、ボルニルクロリドになる。これを、酸化して、ケトンにすると、樟脳ができる。セルロイドの原料の1つになった。" })] },
    { id: "tannin", name: "タンニン", emoji: "🍂", era: 1, f: "", desc: "樹皮や、未熟な果実に含まれる、渋みの成分。", note: "",
      mk: ["agri", 4, 60], use: "皮のなめし・インクの原料(鉄ゴール)・染色の媒染・お茶やワインの渋み。",
      rs: [X(["wood", "alcohol", "water"], "樹皮を、水とアルコールで、煮出すと、渋く、茶色い液が得られた。", { c: _T(2, 2), why: "植物は、虫や動物から身を守るため、タンパク質に結合して、沈殿させる、渋い物質(ポリフェノールのタンニン)を持つ。水やアルコールに溶けるので、抽出できる。" })] },
    { id: "leather", name: "革", emoji: "👜", type: "material", era: 1, f: "", desc: "獣皮を、タンニンで処理すると、腐らず、柔らかく、丈夫な革になる。", note: "約1万年前〜",
      mk: ["agri", 12, 60], use: "靴・衣類・鞄・馬具・ベルト・製本・家具。人類最古の素材の1つ。",
      rs: [X(["fat", "tannin"], "獣の皮を、樹皮の煮汁に長く浸すと、腐らず、柔らかく、水にも強い素材になった。", { why: "皮のコラーゲン(タンパク質)の分子鎖が、タンニンによって、橋かけ(架橋)され、水に溶けず、微生物にも、分解されにくくなる。これが、『なめす』ということ。" })] },
    { id: "thiamine", name: "ビタミンB1(チアミン)", emoji: "🌾", era: 4, f: "C₁₂H₁₇N₄OS⁺", desc: "米ぬかに含まれる成分。脚気を防ぐ。", note: "1910年 鈴木梅太郎(オリザニン)/1926年 単離",
      mk: ["med", 40, 40], use: "脚気の予防と治療・糖の代謝・神経の健康。白米中心の食事で、日本で、国民病になった。",
      rs: [X(["grain", "alcohol", "hcl"], "玄米のぬかを、酸性のアルコールで抽出すると、脚気に、劇的に効く物質が得られた。", { why: "白米は、ぬか(外皮)を取り除くため、ビタミンB1が不足する。ぬかから、水に溶けるビタミンを、酸性のアルコールで抽出し、結晶にする。ビタミンの発見は、必須の微量栄養素という考えを生んだ。" })] },
    { id: "lecithin", name: "レシチン(リン脂質)", emoji: "🥚", era: 3, f: "", desc: "細胞膜の主成分。水にも油にもなじむ。", note: "1846年 ゴブレ",
      mk: ["med", 18, 60], use: "乳化剤(マヨネーズ・チョコレート)・化粧品・リポソーム(薬の運搬)・健康食品。",
      rs: [X(["glycerol", "oleic_acid", "phosphoric_acid"], "グリセリンに、脂肪酸2つと、リン酸が付いた分子ができた。水にも、油にもなじんだ。", { why: "親水性の頭(リン酸)と、疎水性の2本の尾(脂肪酸)をもつ。水中では、尾を内側に、頭を外側に向けて、二重の膜(脂質二重層)を作る。これが、細胞膜の基本構造。" })] },
    // ---------- 希土類・触媒 ----------
    { id: "cerium_oxide", name: "酸化セリウム", emoji: "⚪", era: 4, f: "CeO₂", desc: "セリウムを酸化した、淡黄色の粉。酸素を貯めたり、放したりする。", note: "",
      ionic: "[Ce+4].[O-2].[O-2]", ph: [2400, null], mk: ["ceram", 30, 40], use: "ガラスの研磨(レンズ・液晶)・自動車の排ガス触媒の助触媒・紫外線吸収。",
      rs: [X(["cerium", "air", "fire"], "灰色の金属を、空気中で熱すると、淡黄色の粉になった。", { c: _T(3, 4, false), why: "セリウムは、+3と+4の2つの状態を行き来できるので、酸素を、取り込んだり、放出したりする(酸素貯蔵能)。排ガス触媒で、酸素の量を、一定に保つ。" })] },
    { id: "red_phosphor", name: "赤色蛍光体", emoji: "📺", era: 4, f: "Y₂O₃:Eu", desc: "ユウロピウムを少量混ぜた、酸化イットリウム。電子が当たると、鮮やかな赤色に光る。", note: "1960年代",
      ph: [2425, null], mk: ["elec", 150, 15], use: "カラーテレビ(ブラウン管)・蛍光灯・ユーロ紙幣の偽造防止・LED照明。赤が出たことで、カラーテレビが可能になった。",
      dm: [0, 0, 0, 2], rs: [X(["yttrium", "europium", "oxygen"], "酸化イットリウムに、ユウロピウムを、少量混ぜて焼くと、電子線で、鮮やかな赤に光る粉ができた。", { c: _T(4, 5), why: "ユウロピウムの電子が、エネルギーを受けて、高い状態になり、元に戻るとき、特定の波長(赤色)の光を出す(蛍光)。母体のイットリウムの酸化物は、光を出さず、エネルギーを渡すだけ。" })] },
    { id: "nd_yag", name: "Nd:YAGレーザー結晶", emoji: "🔴", era: 4, f: "Nd:Y₃Al₅O₁₂", desc: "ネオジムを混ぜた、人工の結晶。強い赤外線のレーザー光を出す。", note: "1964年 ガイシック",
      ph: [1970, null], mk: ["elec", 200, 5], use: "レーザー加工(切断・溶接)・医療(手術・結石破砕)・測距・科学研究。",
      rs: [X(["neodymium", "yttrium", "alumina"], "イットリウムとアルミニウムの酸化物の結晶に、ネオジムを混ぜて、育てると、強い光を出す結晶ができた。", { c: _T(5, 5), why: "結晶中のネオジムイオンを、光で励起すると、特定の波長(1064nm)の光を、そろって出す(誘導放出)。鏡の間で、増幅されて、強いレーザー光になる。" })] },
    { id: "raney_nickel", name: "ラネーニッケル", emoji: "⚫", era: 4, f: "Ni(Al)", desc: "ニッケルとアルミニウムの合金から、アルミニウムを溶かして作る、スポンジ状のニッケル。", note: "1926年 マレー・ラネー",
      mk: ["chem", 40, 20], use: "水素化の触媒(マーガリン・医薬・有機合成)・脱硫。表面積が非常に大きい。",
      rs: [X(["nickel", "aluminium", "naoh"], "ニッケルとアルミニウムの合金を、アルカリに浸すと、アルミニウムだけが溶け出して、黒い、スポンジ状の粉が残った。", { why: "両性金属のアルミニウムは、アルカリに溶ける(2Al + 2NaOH + 6H₂O → 2Na[Al(OH)₄] + 3H₂)。ニッケルは溶けず、無数の穴が空いた、スポンジ状になり、表面積が大きくなる。触媒は、表面で反応を起こすので、表面積が大きいほど、効率がよい。" })] },
    { id: "catalytic_converter", name: "三元触媒", emoji: "🚗", era: 4, f: "Pt・Rh・Pd/CeO₂", desc: "自動車の排ガスを、無害にする、貴金属の触媒。", note: "1970年代",
      type: "material", mk: ["metal", 250, 10], use: "自動車の排ガス浄化(一酸化炭素・炭化水素・窒素酸化物を、同時に、二酸化炭素・水・窒素に変える)。大気汚染を、劇的に減らした。",
      dm: [0, 0, 0, 2.5], rs: [X(["platinum", "rhodium", "cerium_oxide"], "白金・ロジウムを、セラミックのハニカムに塗ると、排気ガスの、有害な成分が、無害な気体に変わった。", { why: "白金は、一酸化炭素と炭化水素を酸化し、ロジウムは、窒素酸化物を、窒素に還元する。セリアが、酸素の量を調整する。3つの反応が、同時に進むので、『三元』という。排ガス規制を満たす技術として、貴金属の需要を、押し上げた。" })] },
    // ---------- 機能性セラミックス・ナノ材料 ----------
    { id: "perovskite", name: "ペロブスカイト", emoji: "☀️", era: 3, f: "CaTiO₃", desc: "ウラル山脈で見つかった、チタンとカルシウムの鉱物。同じ結晶構造の物質が、多様な機能を示す。", note: "1839年 ローゼ/2009年 宮坂(太陽電池)",
      ionic: "[Ca+2].[Ti+4].[O-2].[O-2].[O-2]", ph: [1975, null], mk: ["ceram", 20, 20], use: "ペロブスカイト型の物質は、超伝導体・誘電体・触媒・次世代の太陽電池など、多彩な機能をもつ。",
      rs: [X(["lime", "titanium_dioxide", "fire"], "石灰と白い顔料を、強熱すると、新しい結晶ができた。", { c: _T(4, 5), why: "CaO + TiO₂ → CaTiO₃。ABO₃ 型の結晶構造(ペロブスカイト構造)をとる。A・Bの元素を、置き換えると、電気や光の性質が、大きく変わるため、材料開発の宝庫。" })] },
    { id: "barium_titanate", name: "チタン酸バリウム", emoji: "🔌", era: 4, f: "BaTiO₃", desc: "強い誘電性と、圧電性をもつ、セラミックス。", note: "1941年",
      ionic: "[Ba+2].[Ti+4].[O-2].[O-2].[O-2]", ph: [1625, null], mk: ["elec", 40, 60], use: "セラミックコンデンサー(スマートフォンに数百個)・圧電素子・センサー・超音波発振器。",
      dm: [0, 0, 0, 3], rs: [X(["barium", "titanium_dioxide", "fire"], "バリウムと酸化チタンを、焼き固めると、電圧をかけると、伸び縮みする、セラミックスができた。", { c: _T(4, 5), why: "結晶中のチタンイオンが、わずかにずれて、プラスとマイナスの偏り(分極)ができる。電圧を加えると、結晶が変形し(圧電効果)、逆に、力を加えると電圧が出る。" })] },
    { id: "mof5", name: "金属有機構造体(MOF)", emoji: "🧊", era: 4, f: "Zn₄O(BDC)₃", desc: "金属と有機分子が、つながった、スポンジのような結晶。穴の面積が、サッカー場ほどある。", note: "1999年 ヤギー(2025年ノーベル化学賞)",
      type: "material", mk: ["chem", 100, 5], use: "気体の貯蔵(水素・二酸化炭素)・空気中の水の回収・分離膜・触媒・薬物運搬。",
      rs: [X(["zinc_oxide", "terephthalic_acid", "water"], "亜鉛の化合物と、有機の酸を、溶液中で、静かに反応させると、透明な立方体の結晶が育った。結晶の中は、ほとんど穴だった。", { c: _T(2, 2), why: "亜鉛クラスターが『節』、テレフタル酸が『棒』となり、立体的な格子を作る。結晶の大部分が、分子サイズの穴で、1gの表面積は、約3000m²。穴の大きさを、設計できるので、特定の気体だけを、吸着できる。" })] },
    { id: "colloidal_gold", name: "金コロイド", emoji: "🍷", era: 3, f: "Au(ナノ粒子)", desc: "ごく細かい金の粒が、水に分散した、鮮やかな赤い液。", note: "1857年 ファラデー",
      mk: ["prec", 120, 10], use: "ステンドグラス・ルビーガラス・妊娠検査薬の標識・がん診断・触媒。ローマ時代の『リュクルゴスの杯』は、光の向きで、色が変わる。",
      rs: [X(["aqua_regia", "gold", "phosphorus"], "金の塩の溶液に、リンを作用させると、深い赤色の、透明な液になった。光を当てると、光の筋が見えた。", { why: "金イオンが、還元されて、数十nmの、金の微粒子になり、水中に分散する。ナノサイズの金は、特定の波長の光(緑)を、共鳴して吸収するため、赤く見える(局在表面プラズモン共鳴)。粒子の大きさで、色が変わる。" })] },
    { id: "quantum_dot", name: "量子ドット", emoji: "🌈", era: 4, f: "CdSe", desc: "数nmのセレン化カドミウムの粒。大きさで、光る色が変わる。", note: "1981年 エキモフ/1993年 バウェンディ(2023年ノーベル化学賞)",
      haz: "P", mk: ["elec", 400, 5], use: "量子ドットテレビ・医療用の蛍光標識・太陽電池・LED。粒のサイズだけで、発光色を設計できる。",
      rs: [X(["cadmium", "selenium", "oleic_acid"], "2つの元素を、有機溶媒に溶かして、高温で、反応させ、時間を計って止めると、ごく小さい結晶ができた。粒の大きさで、色が違った。", { c: _T(3, 3, true), why: "粒子が、数nmと小さくなると、電子が閉じ込められて、エネルギーが飛び飛びになる(量子閉じ込め効果)。粒が小さいほど、エネルギー差が大きく、青く光り、大きいほど、赤く光る。" })] },
    // ---------- 爆発物の起爆剤・染料・写真 ----------
    { id: "mercury_fulminate", name: "雷酸水銀", emoji: "🧨", era: 3, f: "Hg(CNO)₂", desc: "わずかな衝撃で、爆発する、灰色の結晶。雷管に使われた。", note: "1800年 ハワード",
      ionic: "[Hg+2].[O-][N+]#[C-].[O-][N+]#[C-]", ph: [null, null, 170], haz: "XP", mk: ["mil", 30, 20], use: "雷管・起爆薬(爆薬に点火する)。猛毒で、衝撃に極めて敏感。のちに、より安全な起爆薬に、置き換えられた。",
      rs: [X(["alcohol", "mercury", "nitric"], "水銀を、硝酸に溶かし、アルコールを加えると、激しい反応で、結晶が沈んだ。乾いた結晶は、触れただけで爆発した!", { why: "硝酸が、アルコールを酸化して、雷酸(HCNO)ができ、水銀イオンと結びついて、沈殿する。分子の中に、エネルギーを溜め込んだ、不安定な結合(C≡N+−O−)があり、わずかな衝撃で、爆発的に分解する。" })] },
    { id: "picric_acid", name: "ピクリン酸", emoji: "🟡", era: 3, f: "C₆H₃N₃O₇", desc: "フェノールを、ニトロ化した、黄色い結晶。染料にも、爆薬にもなった。", note: "1771年 ウルフ/1885年 爆薬",
      smiles: "OC1=C([N+](=O)[O-])C=C([N+](=O)[O-])C=C1[N+](=O)[O-]", ph: [122, null], haz: "XP", mk: ["mil", 25, 30], use: "かつての爆薬(リダイト)・黄色の染料(絹・羊毛)・火傷の薬(かつて)・分析試薬。金属と反応して、敏感な塩を作るので、危険。",
      rs: [X(["phenol", "nitric", "sulfuric"], "フェノールを、混酸で処理すると、鮮やかな黄色の結晶が得られた。絹が、黄色に染まった。", { why: "フェノールのベンゼン環の水素が、ニトロ基に、3か所置き換わる(トリニトロ化)。OH基が、環の電子密度を高めて、ニトロ化を、助ける。ニトロ基が3つ付くと、酸性が強まり(pKa 0.4)、爆発性も、持つ。" })] },
    { id: "hydroquinone", name: "ヒドロキノン", emoji: "📷", era: 3, f: "C₆H₄(OH)₂", desc: "フェノールを酸化して得る、白い結晶。写真の現像薬。", note: "1844年 ヴェーラー",
      smiles: "OC1=CC=C(O)C=C1", ph: [172, 287], mk: ["chem", 15, 40], use: "写真の現像薬(銀塩を、銀に還元)・重合の禁止剤・化粧品(美白、規制あり)。",
      rs: [X(["phenol", "hydrogen_peroxide"], "フェノールに、過酸化水素を作用させると、2つのOHを持つ、白い結晶ができた。", { why: "フェノールのベンゼン環に、もう1つ OH が付く(ヒドロキシル化)。2つの OH が向かい合う位置にあるので、容易に酸化されてキノンになる。逆に、他の物質を還元できる(還元剤)。写真では、露光した臭化銀を、銀に還元して、像を現す。" })] },
    { id: "azo_dye", name: "アゾ染料", emoji: "🟠", era: 3, f: "R−N=N−R'", desc: "窒素どうしが、二重結合でつながった、鮮やかな合成染料。", note: "1858年 グリース",
      mk: ["chem", 20, 60], use: "衣類・食品の着色(黄色4号など)・インク・指示薬(メチルオレンジ)。合成染料の6割以上が、アゾ染料。",
      dm: [0, 0, 1, 2], rs: [X(["aniline", "hcl", "nitrogen_dioxide"], "アニリンを、冷やした酸の溶液で、亜硝酸と反応させると、不安定な塩ができた。別の芳香族と混ぜると、赤や橙の色素ができた。", { why: "芳香族アミンが、亜硝酸と反応して、ジアゾニウム塩(Ar−N₂⁺)になる。これが、別の芳香族を攻撃して、アゾ基(−N=N−)で、つなぐ(カップリング)。共役系が長く、可視光を吸収するので、鮮やかな色になる。組み合わせで、無数の色が作れる。" })] },
  ]);
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_extract.js ---- */
// 「合成」ではなく「抽出・精製・分離」のレシピ: 目的の物質は、材料に、もともと含まれていて、それを取り出す操作。
// key: レシピのキー / out: 取り出す物質 / from: もともと含まれている材料 / kind: 操作の種類 / how: 何をしているか
(function (_T, _rowOf, _D) {
  const E = (key, out, from, kind, how) => [key, { out, from, kind, how }];
  _D.EXTRACTS = Object.fromEntries([
    E("lime+sugar_cane+water", "sucrose", "sugar_cane", "精製", "石灰で不純物を沈めて、除き、きれいな汁を煮詰めて、結晶にする。"),
    E("fruit+lead_acetate", "malic_acid", "fruit", "抽出", "汁に含まれるリンゴ酸を、鉛の塩として、沈殿させて、分け取る。"),
    E("fruit+slaked_lime+sulfuric", "citric_acid", "fruit", "抽出", "汁のクエン酸を、石灰で沈殿させ、硫酸で、遊離させて、取り出す。"),
    E("alcohol+milk", "lactose", "milk", "分離", "タンパク質と脂肪を除いた液に、アルコールを加え、溶けにくい乳糖を、結晶にして、分ける。"),
    E("acetic_acid+milk", "casein", "milk", "分離", "酸で、溶けているタンパク質を、凝集させて、固めて、分ける。"),
    E("fat+fire+hcl", "gelatin", "fat", "抽出", "皮や骨のコラーゲンを、酸と熱で、溶かし出す。"),
    E("alcohol+fat+lye", "cholesterol", "fat", "抽出", "油脂を、石鹸にして除き、残る(けん化されない)コレステロールを、アルコールで、取り出す。"),
    E("alcohol+coffee_bean+water", "caffeine", "coffee_bean", "抽出", "豆に含まれるカフェインを、水とアルコールで、溶かし出す。"),
    E("alcohol+lye+tobacco_leaf", "nicotine", "tobacco_leaf", "抽出", "葉に含まれるニコチンを、アルカリで遊離させて、取り出す。"),
    E("alcohol+cinchona_bark+lye", "quinine", "cinchona_bark", "抽出", "樹皮に含まれるキニーネを、アルコールで、溶かし出す。"),
    E("alcohol+ammonia+opium_poppy", "morphine", "opium_poppy", "抽出", "アヘンに含まれるモルヒネを、アンモニアで、遊離させて、沈殿として、取り出す。"),
    E("alcohol+water+wood", "tannin", "wood", "抽出", "樹皮に含まれるタンニンを、水とアルコールで、溶かし出す。"),
    E("alembic+fire+pine_resin", "turpentine", "pine_resin", "蒸留", "松脂の、揮発しやすい成分を、蒸留で、分ける。"),
    E("fruit+hcl+water", "pectin", "fruit", "抽出", "果実の細胞壁に含まれるペクチンを、酸と熱で、溶かし出す。"),
    E("fire+kelp+water", "agar", "kelp", "抽出", "海藻に含まれる多糖類を、熱湯で、溶かし出す。"),
    E("grain+stone+water", "starch", "grain", "分離", "穀物を砕いて、水で洗い、沈む、デンプンの粒を、分ける。"),
    E("alcohol+kelp+water", "glutamic_acid", "kelp", "抽出", "昆布に含まれる、うま味の成分を、水に溶かし、アルコールで、結晶にして、取り出す。"),
    E("alcohol+grain+hcl", "thiamine", "grain", "抽出", "米ぬかに含まれるビタミンを、酸性のアルコールで、溶かし出す。"),
    E("indigo_plant+lye+water", "indigo", "indigo_plant", "抽出", "藍の葉の成分を、溶かし出して、空気に触れさせ、青い色素にする。"),
    E("alcohol+filter+fruit", "glucose", "fruit", "抽出", "果汁に含まれるブドウ糖を、アルコールで、結晶として、分ける。"),
    E("limestone+sulfuric+wine", "tartaric_acid", "wine", "抽出", "ワイン樽に付いた塩から、石灰で沈殿させ、硫酸で遊離させて、酒石酸を、取り出す。"),
    E("fat+hcl+lye", "oleic_acid", "fat", "分離", "油脂を石鹸にしてから、酸で、脂肪酸だけを、遊離させて、分ける。"),
    E("fire+lye+wood", "cellulose", "wood", "分離", "木材から、接着の役目をするリグニンを、アルカリで溶かし、繊維(セルロース)だけを、残す。"),
    E("kelp+sulfuric", "iodine", "kelp", "抽出", "海藻の灰に含まれる、ヨウ化物から、ヨウ素を、遊離させて、取り出す。"),
    E("chlorine+kelp", "iodine", "kelp", "抽出", "海藻の灰に含まれる、ヨウ化物から、塩素で、ヨウ素を、追い出して、取り出す。"),
    E("fire+pottery+seawater", "salt", "seawater", "分離", "海水を煮て、水を蒸発させ、溶けていた食塩を、結晶として、取り出す。"),
    E("ash+fire+lead", "silver", "lead", "分離", "鉛に、わずかに混ざっている銀を、灰の皿で鉛だけを酸化させて灰に吸わせ、銀を残して取り出す。"),
    E("chlorine+seawater", "bromine", "seawater", "抽出", "海水に、わずかに溶けている臭化物イオンから、塩素で、臭素を追い出して、取り出す。"),
    E("fire+sulfur+sulfuric", "selenium", "sulfur", "分離", "硫黄や硫酸工場の沈殿物に、不純物として混ざっている、セレンを、分けて取り出す。"),
    E("xray+zircon", "hafnium", "zircon", "分離", "ジルコンに、ごく少量混ざっているハフニウムを、X線のスペクトルで見つけ、分けて取り出す。"),
    E("galena+spectroscope+sulfuric", "thallium", "galena", "分離", "方鉛鉱や硫酸工場の沈殿物に、わずかに含まれるタリウムを、緑の輝線で見つけ、分けて取り出す。"),
    E("spectroscope+sphalerite", "gallium", "sphalerite", "分離", "閃亜鉛鉱に、ごく少量含まれるガリウム(とインジウム)を、スペクトルの輝線で見つけ、分けて取り出す。"),
    E("ash+water", "lye", "ash", "抽出", "灰に含まれる、炭酸カリウムを、水に溶かし出す。"),
    E("alcohol+cell+hcl", "nucleic", "cell", "抽出", "細胞を壊して、核酸を溶かし出し、アルコールで、沈殿させて、取り出す。"),
  ]);
  _D.EXTRACT_VERB = { 抽出: "取り出した", 精製: "取り出した", 分離: "取り出した", 蒸留: "取り出した" };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_yield3.js ---- */
// 収率のモデルを、他の反応にも、広げる: 重合・発酵・製錬・ガラス・セメント・エステル化・分解など
// sel: 最適温度付近でだけ高収率  selp: sel に、圧力の効果を加えたもの  rate2: 反応速度で決まり、平衡の上限(ymax)がある
// ambient: 火を使わない反応。実験室の温度(常温・氷水など)で、決まる
(function (_T, _rowOf, _D) {
  const R = 8.314;
  // ---- 既存レシピの、温度条件の調整(実際の反応温度に、近づける) ----
  _rowOf(["alcohol", "sulfuric"])[3] = { t: [1, 2] }; // エーテルは、低温(約130℃)。高温では、エチレンになる
  _rowOf(["adipic_acid", "ammonia", "fire"])[3] = { t: [2, 3] }; // ナイロンの縮合重合(約270℃)
  _rowOf(["ethylene_glycol", "terephthalic_acid"])[3] = { t: [2, 3] };
  Object.assign(_D.YIELDS, {
    // ---- 高分子 ----
    "ethylene+fire+pressure_vessel": { kind: "selp", Topt: 400, w: 250, ymax: 0.9, pRef: 100, pexp: 0.4, threshold: 0.05, what: "ポリエチレン", cold: "温度が低く、重合が、進まない。", hot: "温度が高すぎる。重合には、上限の温度(天井温度)があり、それを超えると、鎖が、ほどけて、重合しない。", plow: "圧力が低く、エチレンが、混み合わないので、鎖が、なかなか、伸びない。圧力を、上げよう。" },
    "pressure_vessel+vinyl_chloride": { kind: "sel", Topt: 400, w: 250, ymax: 0.85, threshold: 0.05, what: "ポリ塩化ビニル", cold: "温度が低く、重合が、遅い。", hot: "温度が高すぎて、塩化水素が抜け、分解して、黒く変色する。" },
    "pressure_vessel+styrene": { kind: "sel", Topt: 400, w: 250, ymax: 0.85, threshold: 0.05, what: "ポリスチレン", cold: "温度が低く、重合が、遅い。", hot: "温度が高すぎて、鎖が、ほどけてしまう(解重合)。" },
    "propylene+titanium_chloride": { kind: "sel", Topt: 100, w: 150, ymax: 0.9, threshold: 0.05, what: "ポリプロピレン", cold: "温度が低く、触媒が、働かない。", hot: "温度が高すぎて、触媒が、壊れ、鎖の向きが、そろわず、できが、悪い。" },
    "adipic_acid+ammonia+fire": { kind: "sel", Topt: 400, w: 250, ymax: 0.9, threshold: 0.05, what: "ナイロン", cold: "温度が低く、縮合が、進まない。", hot: "温度が高すぎて、原料が、分解して、黄色く焦げる。" },
    "ethylene_glycol+terephthalic_acid": { kind: "sel", Topt: 400, w: 250, ymax: 0.9, threshold: 0.05, what: "PET", cold: "温度が低く、縮合が、進まない。", hot: "温度が高すぎて、分解して、色がつく。" },
    "fire+latex+sulfur": { kind: "sel", Topt: 400, w: 250, ymax: 0.9, threshold: 0.05, what: "加硫ゴム", cold: "温度が低く、硫黄の架橋が、進まない。", hot: "温度が高すぎて、焦げて、ぼろぼろになる(エボナイトの前に、劣化する)。" },
    "fire+petroleum+sulfuric": { kind: "sel", Topt: 400, w: 250, ymax: 0.8, threshold: 0.05, what: "プラスチック", cold: "温度が低く、重合が、進まない。", hot: "温度が高すぎて、炭化(すす)してしまう。" },
    // ---- 有機合成 ----
    "alcohol+sulfuric": { kind: "sel", Topt: 100, w: 130, ymax: 0.8, threshold: 0.05, what: "エーテル", cold: "温度が低く、脱水が進まない。", hot: "温度が高すぎる。高温では、水が、もう1分子取れて、エチレンになってしまい、エーテルが、できない。" },
    "alcohol+fire+sulfuric": { kind: "sel", Topt: 400, w: 250, ymax: 0.8, threshold: 0.05, what: "エチレン", cold: "温度が低い。エーテルが、できてしまう。もっと温度を上げると、1分子の水が、取れて、エチレンになる。", hot: "温度が高すぎて、炭化して、すすが出る。" },
    "acetic_acid+alcohol+sulfuric": { kind: "rate2", ambient: true, Ea: 40, k673: 0.5, tRun: 7200, ymax: 0.67, threshold: 0.05, what: "酢酸エチル", cold: "温度が低く、反応が、遅すぎる。(平衡で、約67%までしか、進まない)" },
    "ammonium_nitrate+fire": { kind: "sel", Topt: 400, w: 200, ymax: 0.9, threshold: 0.05, what: "笑気(亜酸化窒素)", cold: "温度が低く、分解しない。", hot: "温度が高すぎて、爆発的に分解し、窒素と酸素になる。" },
    "chlorine+fire+lye": { kind: "sel", Topt: 400, w: 250, ymax: 0.85, threshold: 0.05, what: "塩素酸カリウム", cold: "温度が低く、不均化が、進まない。", hot: "温度が高すぎて、塩素酸塩が、分解して、酸素が出る。" },
    // ---- 製錬・窯業 ----
    "ash+fire+sand": { kind: "sel", Topt: 1600, w: 350, ymax: 0.95, threshold: 0.08, what: "ガラス", cold: "温度が低く、砂が、融けない(融剤があっても、約1400℃は必要)。", hot: "温度が高すぎて、融けた成分が、蒸発し、気泡だらけになる。" },
    "charcoal+fire+iron": { kind: "sel", Topt: 1600, w: 400, ymax: 0.95, threshold: 0.08, what: "鋼", cold: "温度が低く、炭素が、鉄に染み込まない。", hot: "温度が高すぎて、炭素が、入りすぎ、もろい鋳鉄になる。" },
    "earth+fire+limestone": { kind: "sel", Topt: 1600, w: 350, ymax: 0.95, threshold: 0.08, what: "セメント", cold: "温度が低く、石灰と粘土が、反応しない(約1450℃が、必要)。", hot: "温度が高すぎて、融けすぎ、固まってしまう。" },
    "earth+fire+sand": { kind: "sel", Topt: 1600, w: 400, ymax: 0.95, threshold: 0.08, what: "磁器", cold: "温度が低く、ガラス質に、ならない。", hot: "温度が高すぎて、形が、くずれる。" },
    "copper+fire+zinc": { kind: "sel", Topt: 1100, w: 300, ymax: 0.95, threshold: 0.05, what: "黄銅", cold: "温度が低く、融けない。", hot: "温度が高すぎて、亜鉛が、蒸発して、逃げる(亜鉛の沸点は、約907℃)。" },
    "charcoal+fire+iron_ore": { kind: "sel", Topt: 1600, w: 450, ymax: 0.9, threshold: 0.08, what: "鉄", cold: "温度が低く、還元が、進まない。", hot: "温度が高すぎて、鉄が、炭素を吸いすぎ、不純になる。" },
    "co+fire+iron_ore": { kind: "sel", Topt: 1600, w: 450, ymax: 0.9, threshold: 0.08, what: "鉄", cold: "温度が低く、還元が、進まない。", hot: "温度が高すぎる。" },
    "charcoal+sand+urine": { kind: "sel", Topt: 1100, w: 400, ymax: 0.6, threshold: 0.05, what: "リン", cold: "温度が低く、リン酸が、還元されない。", hot: "温度が高すぎて、リンの蒸気が、燃えてしまう。" },
    // ---- 発酵・培養(火を使わず、常温で行う。微生物が、働く温度がある) ----
    "fruit+pottery": { kind: "sel", ambient: true, Topt: 25, w: 15, ymax: 0.85, threshold: 0.05, what: "酒(ワイン)", cold: "冷たすぎて、酵母が、ほとんど、活動しない。", hot: "熱すぎて、酵母が、死んでしまう。" },
    "grain+pottery+water": { kind: "sel", ambient: true, Topt: 25, w: 15, ymax: 0.85, threshold: 0.05, what: "ビール", cold: "冷たすぎて、酵母が、ほとんど、活動しない。", hot: "熱すぎて、酵母が、死んでしまう。" },
    "air+wine": { kind: "sel", ambient: true, Topt: 30, w: 15, ymax: 0.8, threshold: 0.05, what: "酢", cold: "冷たすぎて、酢酸菌が、働かない。", hot: "熱すぎて、酢酸菌が、死んでしまう。" },
    "air+milk": { kind: "sel", ambient: true, Topt: 30, w: 15, ymax: 0.8, threshold: 0.05, what: "乳酸", cold: "冷たすぎて、乳酸菌が、ほとんど、増えない。", hot: "熱すぎて、乳酸菌が、死んでしまう。" },
    "glucose+microbe": { kind: "sel", ambient: true, Topt: 30, w: 15, ymax: 0.8, threshold: 0.05, what: "乳酸", cold: "冷たすぎて、細菌が、増えない。", hot: "熱すぎて、細菌が、死んでしまう。" },
    "fruit+microbe": { kind: "sel", ambient: true, Topt: 25, w: 8, ymax: 0.5, threshold: 0.03, what: "ペニシリン", cold: "冷たすぎて、カビが、あまり育たない。", hot: "熱すぎて、アオカビが、育たない(約25℃が、適温)。" },
    "earth+glucose+microbe": { kind: "sel", ambient: true, Topt: 28, w: 8, ymax: 0.5, threshold: 0.03, what: "ストレプトマイシン", cold: "冷たすぎて、放線菌が、あまり育たない。", hot: "熱すぎて、放線菌が、育たない。" },
  });
  // ---- yieldOf を拡張(selp / rate2) ----
  const old = _D.yieldOf;
  _D.yieldOf = function (key, TC, P, sealed) {
    const m = _D.YIELDS[key];
    if (m && m.kind === "selp") {
      const yt = m.ymax * Math.exp(-Math.pow((TC - m.Topt) / m.w, 2)), pf = Math.min(1, Math.pow(Math.max(P, 1) / m.pRef, m.pexp)), y = yt * pf;
      return { y, eq: yt, approach: pf, threshold: m.threshold, what: m.what, why: y < m.threshold ? (yt < m.threshold ? (TC < m.Topt ? m.cold : m.hot) : m.plow) : "" };
    }
    if (m && m.kind === "rate2") {
      const TK = TC + 273.15, k = m.k673 * Math.exp(-(m.Ea * 1000 / R) * (1 / TK - 1 / 673.15)), y = m.ymax * (1 - Math.exp(-k * m.tRun));
      return { y, eq: m.ymax, approach: 1 - Math.exp(-k * m.tRun), threshold: m.threshold, what: m.what, why: y < m.threshold ? m.cold : "" };
    }
    return old(key, TC, P, sealed);
  };
  // 工業的な、最適温度(火を使わない反応は、発酵槽などで、温度を管理できる)
  _D.yieldTopt = (key) => { const m = _D.YIELDS[key]; return m && (m.Topt || (m.ambient ? 25 : null)); };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_econ.js ---- */
// 産業の経済計算(純粋な関数)。ゲーム(industry.js)・管理画面・バランス検証が、同じ計算を共有する。
// ctx = { era, eng(技師の数), sales(営業の数), idx(業界)=>景気の倍率, press: 使える圧力(atm)の配列 }
(function (_T, _rowOf, _D) {
  const E = (_D.ECON = {});
  let _IT = {}, _n = -1;
  const T = () => { if (_n !== _D.ITEM_ROWS.length) { _IT = {}; _D.ITEM_ROWS.forEach((r) => { _IT[r[0]] = { type: r[3], era: r[4] }; }); _n = _D.ITEM_ROWS.length; } return _IT; };
  const BASIC = new Set(["fire", "water", "earth", "wood", "stone", "air", "steam", "ash", "sand", "seawater", "ice"]);
  const CATALYST = ["platinum", "nickel", "aluminium_chloride", "titanium_chloride", "pyrolusite", "vanadium_pentoxide"];
  const CAT_KEY = { "hydrogen+iron+nitrogen": ["iron"], "air+hydrogen+iron": ["iron"], "air+copper+methanol": ["copper"], "chloromethane+copper+silicon": ["copper"], "graphite+iron+pressure_vessel": ["iron"] };
  const recipeCache = {}, rawCache = {};
  // 工業的な製法: 収率モデルのある(大量生産向きの)製法を優先し、なければ、最初の製法
  E.recipeOf = (id) => { if (id in recipeCache) return recipeCache[id]; const L = _D.RECIPE_ROWS.filter((r) => r[1].includes(id)); return (recipeCache[id] = L.find((r) => _D.YIELDS && _D.YIELDS[[...r[0]].sort().join("+")]) || L[0] || null); };
  const keyOf = (r) => [...r[0]].sort().join("+");
  const dflt = (ctx) => Object.assign({ era: 4, eng: 0, sales: 0, idx: () => 1, press: [1], cap: 0, cost: 0, yadd: 0, price: 0, ovh: 0, dem: 0, imp: () => 0, patent: () => false, sp: () => 0, sc: () => 0, sdem: () => 0, pdisc: 0, know: null }, ctx || {});

  E.unitCost = function (id) {
    const r = E.recipeOf(id), m = _D.marketOf(id);
    if (!m) return 0;
    if (!r) return Math.max(0.2, m.price * 0.35);
    const cat = new Set([...CATALYST, ...(CAT_KEY[keyOf(r)] || [])]); // 触媒は、反応の前後で減らないので、原料費に含めない
    const ing = r[0].filter((i) => T()[i] && T()[i].type !== "tool" && T()[i].type !== "concept" && !cat.has(i));
    const c = ing.reduce((a, i) => a + (BASIC.has(i) ? 0.3 : Math.max(0.3, (_D.marketOf(i) || { price: 1 }).price * 0.55)), 0);
    return Math.max(0.2, c / Math.max(1, r[1].filter((o) => _D.marketOf(o)).length));
  };
  E.needs = function (id) {
    const r = E.recipeOf(id), L = [];
    if (!r) return L;
    (r[7] || []).forEach((e) => L.push(e));
    const c = r[3];
    if (c) {
      if (c.t && c.t[0] >= 3 && _D.TEMPS[c.t[0]].need) L.push(_D.TEMPS[c.t[0]].need);
      if (c.sealed === true && _D.SEAL_NEED) L.push(_D.SEAL_NEED);
      if (c.fine) L.push("mortar");
    }
    if (r[8]) L.push("electricity");
    return [...new Set(L)];
  };
  // 建設費 = 設備・原料の費用 + 運転資金(売上の約1か月分)。維持費は、運転資金を除いた分にかかる
  E.baseCost = function (id, lv) {
    const L = _D.PLANT_LV[lv], era = (T()[id] && T()[id].era) || 1;
    const em = [1, 1, 1.2, 2.5, 4][Math.min(4, era)]; // 新しい時代の設備ほど、建設費が高い
    return Math.round(((60 + 30 * era + 50 * E.needs(id).length) * L.mult + L.cap * E.unitCost(id) * 4) * em);
  };
  E.buildCost = function (id, lv) {
    const m = _D.marketOf(id) || { dem: 0, price: 0 };
    return E.baseCost(id, lv) + Math.round(Math.min(_D.PLANT_LV[lv].cap, m.dem * 2) * m.price * 0.8);
  };
  E.upkeep = (id, lv) => Math.round(E.baseCost(id, lv) * _D.PLANT_LV[lv].up);
  E.demand = (id, era) => { const m = _D.marketOf(id); return m ? Math.round(m.dem * _D.demandMul(id, m.sec, era)) : 0; };
  E.price = function (id, ctx) {
    ctx = dflt(ctx); const m = _D.marketOf(id); if (!m) return 0;
    return 0.6 * m.price * _D.priceMul(id, ctx.era) * ctx.idx(m.sec) * (1 + 0.05 * ctx.sales + ctx.price + ctx.sp(m.sec) + (ctx.patent(id) ? (_D.PATENT || { bonus: 0.15 }).bonus : 0));
  };
  E.baseYield = (ctx, id) => { ctx = dflt(ctx); return Math.min(0.98, 0.85 + 0.03 * ctx.eng + ctx.yadd + 0.03 * (id ? ctx.imp(id) : 0)); };
  E.cap = (lv, ctx) => { ctx = dflt(ctx); return Math.floor(_D.PLANT_LV[lv].cap * (1 + 0.1 * ctx.eng + ctx.cap)); };
  E.demandX = (id, ctx) => { ctx = dflt(ctx); const m = _D.marketOf(id); return Math.max(0, Math.round(E.demand(id, ctx.era) * (1 + ctx.dem + (m ? ctx.sdem(m.sec) : 0)))); };
  // 特許のライセンス収入(工場がなくても、毎月入る)
  E.royalty = (id, ctx) => Math.round((_D.PATENT || { royalty: 0.1 }).royalty * E.price(id, ctx) * E.demandX(id, ctx));
  E.patentCost = (id, ctx) => Math.round(E.royalty(id, Object.assign({}, ctx, { patent: () => false })) * (_D.PATENT || { years: 10 }).payback * (1 - dflt(ctx).pdisc));
  // 化学平衡・反応速度による収率(工業では未反応の原料を、循環して再利用するため、3回通した扱い)
  E.yieldInfo = function (id, ctx) {
    ctx = dflt(ctx);
    const r = E.recipeOf(id); if (!r || !_D.YIELDS || !_D.yieldOf) return null;
    const key = keyOf(r), m = _D.YIELDS[key]; if (!m) return null;
    const win = (r[3] && r[3].t) || [1, 5], sealed = !!(r[3] && r[3].sealed === true);
    const rk = id + "|" + ctx.press.join(","); // 圧力・温度の探索は、重いので、結果を覚えておく
    let raw = rawCache[rk];
    if (!raw) {
      let b0 = 0, t0 = null, p0 = 1;
      const temps = m.ambient ? [m.Topt || 25] : []; // 火を使わない反応(発酵など)は、槽の温度を、最適に管理できる
      if (!m.ambient) for (let lv = win[0]; lv <= win[1]; lv++) temps.push(_D.TEMP_C[lv]);
      for (const T of temps) for (const p of ctx.press) { const y = _D.yieldOf(key, T, p, sealed); if (y && y.y > b0) { b0 = y.y; t0 = T; p0 = p; } }
      raw = rawCache[rk] = { best: b0, bt: t0, bp: p0 };
    }
    let best = raw.best; const bt = raw.bt, bp = raw.bp;
    if (ctx.know && best > 0) { const mul = ctx.know.yieldMul(m.kind, bp); const ny = Math.min(Math.max(best, 0.99), best * mul); if (ny > best) best = ny; } // 知識の効果
    return { y: best, thr: m.threshold, yf: Math.max(0.05, 1 - Math.pow(1 - best, 3)), temp: bt, press: bp, what: m.what, low: best < m.threshold };
  };
  E.plan = function (id, lv, ctx) {
    ctx = dflt(ctx);
    const yi = E.yieldInfo(id, ctx), imp = ctx.imp(id);
    const yf = yi ? Math.max(0.05, 1 - Math.pow(1 - Math.min(0.99, yi.y + 0.02 * imp), 3)) : 1; // 工程の改良で、触媒・条件が良くなる
    const out = Math.floor(E.cap(lv, ctx) * E.baseYield(ctx, id) * yf);
    const sold = Math.min(out, E.demandX(id, ctx));
    const rev = sold * E.price(id, ctx), cost = sold * E.unitCost(id) * Math.max(0.4, 1 - ctx.cost - ctx.sc((_D.marketOf(id) || {}).sec) - 0.08 * imp) / yf, up = E.upkeep(id, lv);
    return { units: sold, sold, out, rev, cost, up, profit: rev - cost - up, yf, yi };
  };
  // 事業が大きくなるほど、管理・物流・競争のコスト(管理費)が、増えていく
  const OVH = () => _D.OVH || { coef: 20, exp: 1.6 };
  // 管理費: 4か所目から増え、さらに、工場が多い(tail.n 以上)と、急に重くなる(大きな事業ほど、管理・物流・競争の費用が、かさむ)
  E.overhead = (n, ctx) => { const O = OVH(); let o = n <= 3 ? 0 : O.coef * Math.pow(n - 3, O.exp); if (O.tail && n > O.tail.n) o += O.tail.coef * Math.pow(n - O.tail.n, O.tail.exp); return Math.round(o * (1 - (ctx ? dflt(ctx).ovh : 0))); };
  // 法人税(累進): 月の利益のうち、段ごとの税率で、課税する。資金が余りすぎるのを、構造的に抑える。段の定義は _D.TAX = [[上限(G/月), 税率], ...]
  E.tax = function (profit) {
    const T = _D.TAX; if (!T || profit <= 0) return 0;
    let tax = 0, prev = 0;
    for (const [lim, r] of T) { const up = Math.min(profit, lim); if (up > prev) tax += (up - prev) * r; prev = lim; if (profit <= lim) break; }
    return Math.round(tax);
  };
  // ---- バランス検証: 資金100Gから、投資回収の早い工場から順に建てるプレイヤー ----
  E.available = function (era) { // その時代に、作れる品目(材料・設備の時代が合うもの)
    return _D.ITEM_ROWS.map((r) => r[0]).filter((id) => {
      const m = _D.marketOf(id); if (!m || !T()[id] || T()[id].era > era) return false;
      if (E.demand(id, era) <= 0) return false;
      if (!E.needs(id).every((n) => !T()[n] || T()[n].era <= era)) return false;
      return !(_D.plantNeeds ? _D.plantNeeds(id) : []).some((k) => T()[k] && T()[k].era > era);
    });
  };
  // opts.research: 研究所・産業技術・特許にも、自動で投資するプレイヤー(知識ポイントは、毎月 opts.ptRate + 研究所の分、増える)
  E.simulate = function (era, months, opts) {
    opts = Object.assign({ gold: _D.GOLD_START, staffCost: 0, eng: 0, sales: 0, disc: 4, research: false, members: false, improve: false, ptRate: 10, know: false }, opts || {});
    const knowObj = opts.know && _D.knowFx ? _D.knowFx(opts.know === true ? () => true : (x) => opts.know.includes(x)) : null; // 理解した知識の効果
    const press = _D.PRESS_LEVELS.filter((l) => !l.need || (T()[l.need] && T()[l.need].era <= era)).map((l) => l.p);
    const techs = {}, patents = {}, members = {}, improve = {}; let lab = 1, pt = 0;
    const MS = () => (_D.MEMBERS || []).filter((m) => members[m.id]);
    const mf = (k) => MS().reduce((s_, m) => s_ + (typeof m.fx[k] === "number" ? m.fx[k] : 0), 0);
    const ms = (k, sec) => MS().reduce((s_, m) => s_ + ((m.fx[k] || {})[sec] || 0), 0);
    const fx = (k) => (_D.IND_TECHS || []).reduce((a, t) => a + (techs[t.id] && t.fx[k] ? t.fx[k] : 0), 0);
    const mk = () => ({ era, eng: opts.eng, sales: opts.sales, idx: () => 1, press, cap: fx("cap") + mf("cap"), cost: fx("cost") + (knowObj ? knowObj.indCost() : 0), yadd: fx("yadd") + mf("yadd") + (knowObj ? knowObj.indYadd() : 0), know: knowObj, price: fx("price"), ovh: Math.min(0.8, fx("ovh") + mf("ovh")), dem: fx("dem"), patent: (id) => !!patents[id], imp: (id) => improve[id] || 0, sp: (sec) => ms("sp", sec), sc: (sec) => ms("sc", sec), pdisc: Math.min(0.8, mf("pdisc")) });
    let ctx = mk();
    const ids = E.available(era), built = {}, hist = [];
    const order = ids.slice().sort((x, y) => (_D.marketOf(x).price - _D.marketOf(y).price)); let di = 0; // 毎月、新しい物質を発見して、謝礼を得る
    let gold = opts.gold;
    for (let mo = 1; mo <= months; mo++) {
      ctx = mk();
      let net = 0, roy = 0;
      Object.entries(built).forEach(([id, lv]) => { net += E.plan(id, lv, ctx).profit; });
      Object.keys(patents).forEach((id) => { roy += E.royalty(id, ctx); });
      const sal = MS().reduce((s_, m) => s_ + m.salary, 0);
      net += roy - opts.staffCost - sal - E.overhead(Object.keys(built).length, ctx); net -= E.tax(net); gold += net;
      pt += opts.ptRate + (opts.research ? _D.LAB_LV[lab].ptm : 0) + mf("ptm");
      for (let k = 0; k < opts.disc && di < order.length; k++) gold += Math.round(_D.marketOf(order[di++]).price * (1 + mf("disc")));
      if (opts.research) {
        // 産業技術: 安い順に、資金の半分以内で、買う
        (_D.IND_TECHS || []).filter((t) => !techs[t.id] && t.era <= era && (t.req || []).every((q) => techs[q])).sort((a, b) => a.gold - b.gold).forEach((t) => {
          if (t.gold <= gold * 0.5 && t.pt <= pt) { gold -= t.gold; pt -= t.pt; techs[t.id] = 1; }
        });
        const L = _D.LAB_LV[lab + 1];
        if (L && L.era <= era && L.gold * 2 <= gold && L.pt <= pt) { gold -= L.gold; pt -= L.pt; lab++; }
        ctx = mk();
        if (opts.members) { // 研究員: 月益の増加が、給料を上回り、資金に余裕があるなら、迎える
          const slots = _D.MEMBER_SLOTS[lab], base0 = Object.entries(built).reduce((s_, [id, lv]) => s_ + E.plan(id, lv, mk()).profit, 0);
          for (let k = 0; k < 4 && Object.keys(members).length < slots; k++) {
            let best = null;
            for (const m of _D.MEMBERS) {
              if (members[m.id] || m.era > era || m.gold * 2 > gold || m.pt > pt) continue;
              members[m.id] = 1; const c2 = mk(); const d = Object.entries(built).reduce((s_, [id, lv]) => s_ + E.plan(id, lv, c2).profit, 0) - base0 + 0.0 - m.salary + (m.fx.ptm ? m.fx.ptm * 5 : 0) + (m.fx.disc ? 20 : 0); delete members[m.id];
              if (d > 0 && (!best || d / m.gold > best.v)) best = { m, d, v: d / m.gold };
            }
            if (!best) break;
            gold -= best.m.gold; pt -= best.m.pt; members[best.m.id] = 1;
          }
        }
        ctx = mk();
        // 特許: 収入に対して、取得費が安いものから
        for (let k = 0; k < 10 && Object.keys(patents).length < _D.LAB_LV[lab].patents; k++) {
          let best = null;
          for (const id of ids) {
            if (patents[id]) continue;
            const c = E.patentCost(id, ctx), pc = Object.assign({}, ctx, { patent: (x) => x === id || ctx.patent(x) }), r = E.royalty(id, pc);
            // 自社の工場があれば、売値+15% の分の増益も、数える(使用料だけでは、特許の価値を、低く見積もってしまう)
            const bonus = built[id] ? E.plan(id, built[id], pc).profit - E.plan(id, built[id], ctx).profit : 0, gain = r + bonus;
            if (c * 2 <= gold && gain > 0 && (!best || gain / c > best.v)) best = { id, c, v: gain / c };
          }
          if (!best) break;
          gold -= best.c; patents[best.id] = 1;
        }
        ctx = mk();
      }
      // 最良の投資(投資回収が早い順)を、買えるだけ買う
      for (let k = 0; k < 20; k++) {
        let best = null;
        for (const id of ids) {
          const cur = built[id] || 0;
          for (let lv = cur + 1; lv <= 3; lv++) {
            const c = E.buildCost(id, lv) - (cur ? E.buildCost(id, cur) : 0), p = E.plan(id, lv, ctx).profit - (cur ? E.plan(id, cur, ctx).profit : 0) - (cur ? 0 : E.overhead(Object.keys(built).length + 1, ctx) - E.overhead(Object.keys(built).length, ctx));
            if (p <= 0 || c > gold) continue;
            const pb = c / p; if (!best || pb < best.pb) best = { id, lv, c, pb };
          }
        }
        if (!best || best.pb > 24) break;
        gold -= best.c; built[best.id] = best.lv;
      }
      if (opts.improve) { // 工程の改良: 18か月以内に回収できるなら、改良する
        for (let k = 0; k < 6; k++) {
          let best = null;
          for (const [id, lv] of Object.entries(built)) {
            const il = improve[id] || 0; if (il >= _D.IMPROVE.max) continue;
            const cg = Math.round(E.baseCost(id, 1) * _D.IMPROVE.goldMul * (il + 1) * (1 - Math.min(0.8, mf("imp")))), cp = _D.IMPROVE.ptMul * (il + 1) * ((T()[id] || {}).era || 1);
            if (cg > gold || cp > pt) continue;
            const before = E.plan(id, lv, ctx).profit; improve[id] = il + 1; const after = E.plan(id, lv, mk()).profit; improve[id] = il;
            const d = after - before; if (d > 0 && cg / d <= 18 && (!best || cg / d < best.pb)) best = { id, il, cg, cp, pb: cg / d };
          }
          if (!best) break;
          gold -= best.cg; pt -= best.cp; improve[best.id] = best.il + 1; ctx = mk();
        }
      }
      hist.push({ m: mo, gold: Math.round(gold), net: Math.round(net), plants: Object.keys(built).length, techs: Object.keys(techs).length, lab, patents: Object.keys(patents).length, roy: Math.round(roy), pt: Math.round(pt), members: Object.keys(members).length, imp: Object.values(improve).reduce((s_, x) => s_ + x, 0) });
    }
    return { hist, built, ids, techs, patents, lab, members, improve };
  };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_history.js ---- */
// 化学史: 科学者の列伝と、歴史の転換点(ゲームの発見と結びつけて、学ぶ)
(function (_T, _rowOf, _D) {
  // key: アイテムの「由来」に現れる名前(照合に使う)。works: その人の業績に関係する、ゲーム内のアイテム
  _D.PEOPLE = [
    { key: "ラヴォアジエ", name: "アントワーヌ・ラヴォアジエ", life: "1743–1794", country: "フランス", emoji: "⚖️", bio: "天秤で、反応の前後の質量を精密に量り、燃焼が酸素との結合であることを示した。質量保存の法則を確立し、化学を、量的な科学にした。フランス革命で、処刑された。", works: ["combustion", "conservation", "water_compound", "oxygen"] },
    { key: "プリーストリー", name: "ジョゼフ・プリーストリー", life: "1733–1804", country: "イギリス", emoji: "🕯️", bio: "牧師で、化学者。酸化水銀を熱して、酸素を得た(1774年)。ろうそくが、明るく燃えるのに驚いたが、最後まで、フロギストン説を支持した。炭酸水も、発明した。", works: ["oxygen", "hgo", "co", "nitrous_oxide"] },
    { key: "シェーレ", name: "カール・ヴィルヘルム・シェーレ", life: "1742–1786", country: "スウェーデン", emoji: "🔬", bio: "薬剤師。簡素な器具で、酸素、塩素、マンガン、バリウムなど、多くの物質を発見した。有毒な物質を、味や臭いで確かめ、若くして、亡くなった。", works: ["oxygen", "chlorine", "citric_acid", "hydrofluoric", "tartaric_acid", "h2s"] },
    { key: "キャベンディッシュ", name: "ヘンリー・キャベンディッシュ", life: "1731–1810", country: "イギリス", emoji: "🏠", bio: "極度の人嫌いの、大富豪。水素を『燃える空気』として分離し、水素と酸素から水ができることを、確かめた。地球の密度も、量った。", works: ["hydrogen", "water_compound"] },
    { key: "ブラック", name: "ジョゼフ・ブラック", life: "1728–1799", country: "スコットランド", emoji: "💨", bio: "炭酸マグネシウムを加熱して、『固定空気(二酸化炭素)』を発見。潜熱・比熱の概念も、導いた。", works: ["co2"] },
    { key: "ボイル", name: "ロバート・ボイル", life: "1627–1691", country: "アイルランド", emoji: "🎈", bio: "『懐疑的な化学者』(1661年)で、四元素説を批判し、実験で、確かめられるものを、元素と考えよう、と主張した。気体の圧力と体積が、反比例することも、示した。", works: ["methanol", "boiling_point", "indicator"] },
    { key: "ブラント", name: "ヘニッヒ・ブラント", life: "1630頃–1710頃", country: "ドイツ", emoji: "🌙", bio: "ハンブルクの錬金術師。金を作る『賢者の石』を求めて、尿を蒸発させ、青白く光る物質(リン)を、1669年に発見した。元素を、発見した、最初の例とされる。", works: ["phosphorus"] },
    { key: "マルクグラーフ", name: "アンドレアス・マルクグラーフ", life: "1709–1782", country: "ドイツ", emoji: "🔭", bio: "顕微鏡を使って、結晶を調べた分析化学者。亜鉛を単離し、テンサイから砂糖を取り出した。", works: ["zinc", "sucrose"] },
    { key: "ドルトン", name: "ジョン・ドルトン", life: "1766–1844", country: "イギリス", emoji: "⚛️", bio: "気象観測を続けた、教師。物質は、元素ごとに、決まった重さの原子からなる、という原子論を、近代化学の基礎に据えた(1803年)。倍数比例の法則も導いた。", works: ["atom"] },
    { key: "アヴォガドロ", name: "アメデオ・アヴォガドロ", life: "1776–1856", country: "イタリア", emoji: "🔢", bio: "同じ温度・圧力では、同じ体積の気体は、同じ数の分子を含む、という仮説(1811年)を示した。当時は、無視されたが、約50年後に、カニッツァーロにより、評価された。", works: ["avogadro_law", "mole"] },
    { key: "ゲイ=リュサック", name: "ジョゼフ・ルイ・ゲイ=リュサック", life: "1778–1850", country: "フランス", emoji: "🎈", bio: "気球で、高空に上がって、大気を調べた。気体の体積が、簡単な整数比で反応することを発見(気体反応の法則)。ホウ素も、単離した。", works: ["boron", "iodine"] },
    { key: "ベルセリウス", name: "イェンス・ヤコブ・ベルセリウス", life: "1779–1848", country: "スウェーデン", emoji: "🔤", bio: "正確な分析で、約2000の化合物の組成を調べ、原子量表を作った。元素記号(H、O、Naなど)を、考案した。セリウム、セレン、トリウム、ケイ素などを、発見。", works: ["silicon", "selenium", "thorium", "cerium", "catalyst"] },
    { key: "デービー", name: "ハンフリー・デービー", life: "1778–1829", country: "イギリス", emoji: "⚡", bio: "電気分解で、カリウム・ナトリウム・カルシウム・マグネシウムなど、多くの金属元素を、単離した(1807〜)。笑気(亜酸化窒素)の麻酔作用も、調べた。最大の『発見』は、助手のファラデーだ、と言われる。", works: ["potassium", "sodium", "calcium", "magnesium", "barium", "strontium", "nitrous_oxide", "electrolysis"] },
    { key: "ファラデー", name: "マイケル・ファラデー", life: "1791–1867", country: "イギリス", emoji: "🧲", bio: "製本屋の徒弟から、独学で、科学者になった。電気分解の法則、電磁誘導、ベンゼンの発見など、多くの業績を残した。クリスマス講演『ロウソクの科学』でも、有名。", works: ["faraday_law", "benzene", "electrolyte", "electrode", "colloidal_gold"] },
    { key: "ボルタ", name: "アレッサンドロ・ヴォルタ", life: "1745–1827", country: "イタリア", emoji: "🔋", bio: "異なる金属を、塩水で湿らせた布を挟んで重ねた『ボルタ電堆』(1800年)で、初めて、連続した電流を得た。電圧の単位ボルトは、彼の名にちなむ。", works: ["battery", "galvanic_cell"] },
    { key: "ヴェーラー", name: "フリードリヒ・ヴェーラー", life: "1800–1882", country: "ドイツ", emoji: "🧪", bio: "無機物のシアン酸アンモニウムから、尿素を作った(1828年)。『生物だけが、有機物を作れる』という生気論に、打撃を与えた。アルミニウム、ベリリウムの単離でも、知られる。", works: ["urea", "ammonium_cyanate", "aluminium", "beryllium", "organic"] },
    { key: "リービッヒ", name: "ユストゥス・フォン・リービッヒ", life: "1803–1873", country: "ドイツ", emoji: "🌱", bio: "ギーセン大学に、最初の化学実験室を開き、多くの化学者を育てた。有機化合物の元素分析法を確立し、化学肥料の考えを広めた。", works: ["fertilizer", "chloroform"] },
    { key: "パスツール", name: "ルイ・パスツール", life: "1822–1895", country: "フランス", emoji: "🍷", bio: "酒石酸の結晶の左右の形から、分子の鏡像異性を発見(1848年)。発酵が微生物の働きであることを示し、低温殺菌や、ワクチンも、開発した。", works: ["optical_isomerism", "racemic_resolution", "fermentation", "microbe", "tartaric_acid_d"] },
    { key: "ケクレ", name: "アウグスト・ケクレ", life: "1829–1896", country: "ドイツ", emoji: "🐍", bio: "炭素が4本の結合の手をもつこと、炭素どうしが鎖状につながることを示した。ベンゼンの環状構造は、蛇が自分の尾をくわえた夢から、閃いたと伝わる。", works: ["benzene", "valence", "structural_formula", "resonance"] },
    { key: "メンデレーエフ", name: "ドミトリ・メンデレーエフ", life: "1834–1907", country: "ロシア", emoji: "🗂️", bio: "元素を原子量順に並べ、性質の周期性に気づいて、周期表を作った(1869年)。空欄を残し、未発見の元素の性質を、予言した。ガリウム、スカンジウム、ゲルマニウムの発見で、予言が証明された。", works: ["periodic", "scandium", "gallium", "germanium"] },
    { key: "ブンゼン", name: "ローベルト・ブンゼン", life: "1811–1899", country: "ドイツ", emoji: "🔥", bio: "ブンゼンバーナーを改良し、炎色反応を調べた。キルヒホフと、分光分析を確立し、セシウム、ルビジウムを発見した。", works: ["flame_test", "bunsen", "caesium", "rubidium", "spectroscope"] },
    { key: "キルヒホフ", name: "グスタフ・キルヒホフ", life: "1824–1887", country: "ドイツ", emoji: "🌈", bio: "ブンゼンと分光器を作り、元素ごとの、輝線スペクトルを発見。太陽光の暗線から、太陽に含まれる元素を調べた。", works: ["spectroscope", "caesium", "rubidium"] },
    { key: "ラムゼー", name: "ウィリアム・ラムゼー", life: "1852–1916", country: "イギリス", emoji: "🎈", bio: "空気の中の、不活性な気体、アルゴンを、レイリー卿と発見(1894年)。ヘリウム、ネオン、クリプトン、キセノンも、見つけ、周期表に、新しい族を加えた。", works: ["argon", "helium", "neon", "krypton", "xenon", "radon"] },
    { key: "キュリー", name: "マリー・キュリーとピエール・キュリー", life: "マリー 1867–1934", country: "ポーランド/フランス", emoji: "☢️", bio: "ウラン鉱石の残渣から、ポロニウムとラジウムを、苦労して分離した(1898年)。数トンの鉱石から、わずかなラジウムを得た。マリーは、物理学賞(1903年)と化学賞(1911年)で、2つのノーベル賞を受賞した。", works: ["polonium", "radium", "radioactivity"] },
    { key: "ベクレル", name: "アンリ・ベクレル", life: "1852–1908", country: "フランス", emoji: "📷", bio: "ウラン鉱石が、光を当てなくても、写真乾板を感光させることに、気づいた(1896年)。放射能の発見者。", works: ["radioactivity", "uranium"] },
    { key: "ラザフォード", name: "アーネスト・ラザフォード", life: "1871–1937", country: "ニュージーランド/イギリス", emoji: "🎯", bio: "放射線に、α線・β線があることを発見し、原子の中心に、小さな原子核があることを、示した(1911年)。人工的に、元素を変換(窒素から酸素)することにも、成功した。", works: ["radioactivity", "fission", "radon"] },
    { key: "トムソン", name: "J.J.トムソン", life: "1856–1940", country: "イギリス", emoji: "💡", bio: "陰極線の実験で、電子を発見した(1897年)。原子が、それ以上、分けられない粒子ではないことを、示した。", works: ["electron", "vacuum_tube"] },
    { key: "ボーア", name: "ニールス・ボーア", life: "1885–1962", country: "デンマーク", emoji: "🌀", bio: "電子が、決まった軌道だけを回る、という原子模型を示し(1913年)、水素の輝線スペクトルを、説明した。周期表の電子配置の考えにつながった。", works: ["periodic", "electron"] },
    { key: "ハーバー", name: "フリッツ・ハーバー", life: "1868–1934", country: "ドイツ", emoji: "🌾", bio: "空気中の窒素と、水素から、アンモニアを合成する方法を開発(1909年)。肥料を作って、食料の増産に貢献したが、第一次世界大戦で、毒ガス兵器の開発にも、関わった。ノーベル賞(1918年)は、議論を呼んだ。", works: ["ammonia", "fertilizer", "yield"] },
    { key: "ボッシュ", name: "カール・ボッシュ", life: "1874–1940", country: "ドイツ", emoji: "🏭", bio: "ハーバーの実験室の方法を、高圧の工業プロセス(ハーバー・ボッシュ法)に、発展させた。高圧に耐える反応装置と、触媒を開発した。", works: ["ammonia", "high_pressure_reactor", "compressor"] },
    { key: "アレニウス", name: "スヴァンテ・アレニウス", life: "1859–1927", country: "スウェーデン", emoji: "➕", bio: "電解質が、水に溶けると、イオンに分かれる(電離説、1884年)を提唱。当初は、受け入れられなかったが、のちにノーベル賞(1903年)。反応速度の温度依存を、表す式でも、知られる。", works: ["ionization", "acid_base", "arrhenius", "activation_energy"] },
    { key: "オストワルト", name: "ヴィルヘルム・オストワルト", life: "1853–1932", country: "ドイツ(ラトビア生まれ)", emoji: "🧲", bio: "触媒の研究と、アンモニアから、硝酸を作る方法(オストワルト法)で、知られる。物理化学の創始者の1人。", works: ["nitric", "catalyst", "mole"] },
    { key: "ルブラン", name: "ニコラ・ルブラン", life: "1742–1806", country: "フランス", emoji: "🧂", bio: "食塩から、炭酸ナトリウムを作る方法を、発明した(1791年)。産業革命期の、ガラス・石鹸の産業を、支えたが、特許が革命で、失われ、不遇のうちに、亡くなった。", works: ["soda_ash", "sodium_sulfate"] },
    { key: "ソルベー", name: "エルネスト・ソルベー", life: "1838–1922", country: "ベルギー", emoji: "🥣", bio: "アンモニアと二酸化炭素を使う、効率のよい炭酸ナトリウムの製法(ソルベー法、1861年)を開発した。のちに、ソルベー会議を、創設した。", works: ["soda_ash", "baking_soda"] },
    { key: "ノーベル", name: "アルフレッド・ノーベル", life: "1833–1896", country: "スウェーデン", emoji: "🏅", bio: "ニトログリセリンを、珪藻土に染み込ませたダイナマイトを、発明した(1867年)。遺産で、ノーベル賞を、創設した。", works: ["dynamite", "nitroglycerin"] },
    { key: "パーキン", name: "ウィリアム・パーキン", life: "1838–1907", country: "イギリス", emoji: "🟣", bio: "18歳で、マラリアの薬キニーネを合成しようとして、偶然、世界初の合成染料(モーヴ)を得た(1856年)。化学染料産業の、創始者になった。", works: ["mauveine", "aniline", "azo_dye"] },
    { key: "ポーリング", name: "ライナス・ポーリング", life: "1901–1994", country: "アメリカ", emoji: "🔗", bio: "量子力学を、化学結合に応用し、電気陰性度、共鳴、水素結合などの概念を、確立した。化学賞(1954年)と平和賞(1962年)を受賞した。", works: ["covalent_bond", "polar_bond", "resonance", "hydrogen_bond"] },
    { key: "ルイス", name: "ギルバート・ルイス", life: "1875–1946", country: "アメリカ", emoji: "••", bio: "電子対が、原子どうしを結びつける、という共有結合の考え(1916年)と、電子式(ルイス構造)を提唱した。酸・塩基の定義(電子対の受容・供与)も、拡張した。", works: ["covalent_bond", "valence", "coordinate_bond"] },
    { key: "テナント", name: "スミスソン・テナント", life: "1761–1815", country: "イギリス", emoji: "💎", bio: "白金鉱の残渣から、オスミウムとイリジウムを、発見した(1803年)。さらし粉の特許でも、知られる。ダイヤモンドが炭素であることも、確かめた。", works: ["osmium", "iridium", "bleaching_powder", "diamond"] },
    { key: "ウォラストン", name: "ウィリアム・ウォラストン", life: "1766–1828", country: "イギリス", emoji: "🪙", bio: "白金を、展性のある金属に精製する方法を開発した。パラジウムとロジウムを発見した(1803〜04年)。", works: ["palladium", "rhodium", "platinum"] },
    { key: "モアッサン", name: "アンリ・モアッサン", life: "1852–1907", country: "フランス", emoji: "⚡", bio: "電気アーク炉を、化学に取り入れた。フッ素の単離(1886年)と、人工ダイヤモンドの試み、炭化カルシウムの合成で、知られる。", works: ["fluorine", "carbide", "arc_furnace"] },
    { key: "ベッセマー", name: "ヘンリー・ベッセマー", life: "1813–1898", country: "イギリス", emoji: "🌋", bio: "溶けた銑鉄に、空気を吹き込み、炭素を燃やして、鋼にする転炉(1856年)を発明した。鋼が、安く、大量に作れるようになり、鉄道・橋・建築が、変わった。", works: ["steel"] },
    { key: "フレミング", name: "アレクサンダー・フレミング", life: "1881–1955", country: "イギリス", emoji: "🍄", bio: "培養皿に生えたアオカビの周りに、細菌が育たないことに気づいた(1928年)。ペニシリンの発見者。のちに、フローリーらが、薬として実用化した。", works: ["penicillin"] },
    { key: "ガルヴァーニ", name: "ルイジ・ガルヴァーニ", life: "1737–1798", country: "イタリア", emoji: "🐸", bio: "カエルの足が、金属に触れて、けいれんする現象から、『動物電気』を唱えた。ボルタが、金属の接触が原因だと反論し、電池の発明につながった。", works: ["galvanic_cell"] },
    { key: "ダニエル", name: "ジョン・フレデリック・ダニエル", life: "1790–1845", country: "イギリス", emoji: "🔋", bio: "分極を防ぐ、ダニエル電池(1836年)を発明し、安定した電流を、長く得られるようにした。電信に使われた。", works: ["daniell_cell"] },
    { key: "池田菊苗", name: "池田菊苗", life: "1864–1936", country: "日本", emoji: "🍲", bio: "昆布のだしから、うま味の成分、グルタミン酸を取り出した(1908年)。うま味を、基本味の1つとして、提唱した。", works: ["glutamic_acid", "msg"] },
    { key: "鈴木梅太郎", name: "鈴木梅太郎", life: "1874–1943", country: "日本", emoji: "🌾", bio: "米ぬかから、脚気を防ぐ物質(オリザニン、ビタミンB1)を、取り出した(1910年)。ビタミン発見の先駆者の1人。", works: ["thiamine"] },
    { key: "吉野彰", name: "吉野彰", life: "1948–", country: "日本", emoji: "🔋", bio: "リチウムイオン電池の、実用化の基礎を築いた(1985年)。2019年に、グッドイナフ、ウィッティンガムと、ノーベル化学賞を受賞した。", works: ["lithium_cobalt_oxide"] },
    { key: "グッドイナフ", name: "ジョン・グッドイナフ", life: "1922–2023", country: "アメリカ", emoji: "🔋", bio: "コバルト酸リチウムを、電池の正極に使えることを示した(1980年)。97歳で、ノーベル化学賞(2019年)を、受賞した最高齢の受賞者。", works: ["lithium_cobalt_oxide"] },
    { key: "ミジリー", name: "トーマス・ミジリー", life: "1889–1944", country: "アメリカ", emoji: "❄️", bio: "ガソリンにテトラエチル鉛を加えて、ノッキングを抑え、フロンを、冷媒として開発した。どちらも、後に、環境や健康への影響で、禁止された。科学技術の、光と影を示す例。", works: ["cfc"] },
    { key: "ミュラー", name: "パウル・ミュラー", life: "1899–1965", country: "スイス", emoji: "🪲", bio: "DDTの殺虫効果を、発見した(1939年)。マラリアなどの、感染症を減らし、ノーベル賞(1948年)を受賞。のちに、環境汚染が、明らかになった。", works: ["ddt"] },
  ];
  // ---- 歴史の転換点: ゲームでの発見と、結びつけて読む ----
  // need: どれかを発見(または、チートで全開放)すると、読める。 links: 関連する、ゲーム内の発見
  _D.EPISODES = [
    { id: "ep_fire", title: "火と金属 — 化学の、はじまり", years: "約1万年前〜紀元前1000年ごろ", need: ["copper", "bronze", "iron"], links: ["fire", "copper", "bronze", "iron", "glass", "pottery"], emoji: "🔥",
      body: ["人類は、火を使って、粘土を土器に、鉱石を金属に、変えることを、学んだ。これは、物質を、別の物質に変える、最初の、化学の実践だった。",
        "銅は、鉱石を、炭と一緒に熱すると得られた(還元)。錫を混ぜると、青銅になり、道具や武器が、硬くなった(青銅器時代)。さらに高温を作る技術(ふいご)で、鉄が得られた(鉄器時代)。温度の高さが、時代を分けた。",
        "当時の人々は、『なぜ』を知らなかったが、鉱石を選び、燃料と炉を工夫し、経験を蓄えた。のちの化学者は、この経験則に、酸化・還元という、説明を与えた。"],
      lesson: "化学は、実用の技術として、はじまり、理論は、あとから、追いついた。" },
    { id: "ep_alchemy", title: "錬金術 — 失敗から生まれた、技術", years: "紀元前後〜17世紀", need: ["alembic", "cinnabar", "sulfuric", "nitric"], links: ["alembic", "mercury", "sulfur", "sulfuric", "nitric", "aqua_regia"], emoji: "⚗️",
      body: ["錬金術師たちは、卑金属を、金に変えようとした。すべての金属は、『硫黄』と『水銀』という原理からなる、と信じられた(硫黄・水銀説)。",
        "目標は、達成できなかったが、副産物は、大きかった。蒸留器、るつぼ、ろ過、結晶化といった実験器具と技術、そして、硫酸、硝酸、塩酸、王水などの、強い酸や、多くの塩が、発見された。ブラントは、金を求めて、尿を蒸留し、リンを発見した。",
        "錬金術は、秘密主義で、神秘的な記述が、多かったが、その実験の技術は、のちの化学に、受け継がれた。"],
      lesson: "間違った理論でも、熱心な実験は、価値のある発見を、生む。" },
    { id: "ep_boyle", title: "ボイルと、元素の再定義", years: "1661年", need: ["boiling_point", "periodic", "atom"], links: ["periodic", "atom"], emoji: "📖",
      body: ["古代ギリシャ以来、万物は、火・水・土・空気の4つの元素からなる、と考えられていた。1661年、ボイルは、『懐疑的な化学者』で、これを批判した。",
        "ボイルは、『それ以上、分けられない物質を、元素と呼ぼう。実験で、確かめられるものだけを、元素としよう』と主張した。これは、思索ではなく、実験で、自然を問う、近代化学の、出発点になった。"],
      lesson: "『元素とは何か』を、実験で、定義し直したことが、科学としての化学の、始まり。" },
    { id: "ep_phlogiston", title: "フロギストン説から、酸素へ", years: "1700年代", need: ["oxygen", "combustion", "conservation"], links: ["oxygen", "hgo", "combustion", "conservation", "balance"], emoji: "🕯️",
      body: ["物が燃えるとき、『フロギストン』という、燃える元素が、逃げ出す、とシュタール(1700年代初め)は説明した。金属を熱すると、重くなるのは、不可解だったが、この説は、広く信じられた。",
        "1774年、プリーストリーが、酸化水銀を熱して、『脱フロギストン空気』(酸素)を得た。シェーレも、同じ気体を、独自に得ていた。しかし、2人は、フロギストン説を捨てなかった。",
        "ラヴォアジエは、密閉容器で、金属を熱し、反応の前後の質量を、天秤で、量った。重さは、増えたが、全体の質量は、変わらない。燃焼とは、物質が、酸素と結びつくことだ、と結論づけた(1777年)。質量保存の法則も、確立した。"],
      lesson: "同じ実験結果でも、解釈(理論)が違えば、結論が変わる。定量的な測定が、決着をつけた。" },
    { id: "ep_atom", title: "ドルトンの原子論と、気体の法則", years: "1803〜1860年", need: ["atom", "avogadro_law", "mole"], links: ["atom", "avogadro_law", "mole", "molar_mass"], emoji: "⚛️",
      body: ["1803年、ドルトンは、元素ごとに、決まった重さの原子があり、化合物は、その原子が、一定の比で結びついたもの、と考えた(原子論)。",
        "ゲイ=リュサックは、気体が、簡単な体積比で反応することを見つけた。アヴォガドロは、これを説明するため、『同じ体積の気体には、同じ数の分子が含まれる』と、仮説を立てた(1811年)。しかし、原子と分子の区別が、当時は、受け入れられず、約50年、忘れられた。",
        "1860年のカールスルーエ会議で、カニッツァーロが、アヴォガドロの仮説を、紹介し、原子量と分子量が、整理された。これが、メンデレーエフの、周期表につながる。"],
      lesson: "優れた仮説も、すぐには、受け入れられない。理解と、評価には、時間が、かかる。" },
    { id: "ep_electro", title: "電気化学の時代", years: "1780〜1830年代", need: ["battery", "electrolysis", "faraday_law"], links: ["battery", "electrolysis", "faraday_law", "sodium", "potassium"], emoji: "⚡",
      body: ["ガルヴァーニは、カエルの足が、金属に触れて動くことから、『動物電気』を唱えた。ボルタは、金属の接触が原因と考え、ボルタ電堆(1800年)を作り、初めて、連続した電流を得た。",
        "デービーは、この電池で、アルカリ金属を、電気分解して、カリウム、ナトリウムを、単離した(1807年)。炭素でも、還元できなかった元素が、電気の力で、取り出せた。",
        "ファラデーは、電気分解で析出する物質の量が、流れた電気の量に比例することを見つけた。物質と電気が、深く結びついていることが、のちの、電子の発見につながった。"],
      lesson: "新しい道具(電池)が、新しい発見(多くの元素)を、可能にした。" },
    { id: "ep_organic", title: "有機化学の誕生 — 生気論との決別", years: "1828〜1860年代", need: ["urea", "organic", "ammonium_cyanate"], links: ["urea", "ammonium_cyanate", "benzene", "isomerism"], emoji: "🌿",
      body: ["19世紀の初め、生物がつくる物質(有機物)は、生命力(生気)の働きで、できるもので、人間には、作れない、と信じられていた(生気論)。",
        "1828年、ヴェーラーは、無機物のシアン酸アンモニウムを熱すると、尿素ができることを、発見した。尿素は、尿の中にある、有機物。手紙で、『腎臓も、動物も、使わずに、尿素ができた』と、師のベルセリウスに、報告した。",
        "その後、同じ原子数でも、構造が違う異性体、炭素の4価、ベンゼンの環状構造などが、次々と、明らかになり、有機化学は、炭素化合物の化学として、発展した。"],
      lesson: "『これは、自然にしか、作れない』という思い込みを、1つの実験が、覆した。" },
    { id: "ep_periodic", title: "メンデレーエフと、周期表", years: "1869年", need: ["periodic", "gallium", "scandium", "germanium"], links: ["periodic", "gallium", "scandium", "germanium"], emoji: "🗂️",
      body: ["1869年、メンデレーエフは、元素を、原子量の順に並べると、性質が、周期的に、繰り返すことに気づいた。当時、知られていた元素は、約63種。",
        "彼は、規則に合わない所には、順番を入れ替え、まだ見つかっていない元素の分を、空欄にした。そして、その性質まで、予言した(エカアルミニウム、エカホウ素、エカケイ素)。",
        "1875年のガリウム、1879年のスカンジウム、1886年のゲルマニウムが、予言どおりの性質を持つことが、確かめられ、周期表は、認められた。のちに、原子番号(陽子の数)が、周期律の本当の基準だと、分かった。"],
      lesson: "法則は、予言できてこそ、本物になる。" },
    { id: "ep_spectrum", title: "分光学 — 光で、元素を見つける", years: "1859〜1895年", need: ["spectroscope", "flame_test", "helium"], links: ["spectroscope", "flame_test", "helium", "argon"], emoji: "🌈",
      body: ["ブンゼンとキルヒホフは、炎に入れた元素が、元素ごとに決まった色の光(輝線)を出すことに注目し、分光器を作った(1859年)。光の指紋で、元素が、見分けられる。",
        "この方法で、セシウム、ルビジウム、タリウム、インジウムなどが、次々と発見された。太陽光のスペクトルの、黄色い線は、地球にない元素のものとされ、『ヘリウム(太陽の元素)』と、名づけられた(1868年)。",
        "1895年、ラムゼーが、ウラン鉱石から、地球でも、ヘリウムを見つけた。遠い星の成分を、地上の実験室で調べられる、という発想が、のちの天文学・宇宙化学につながった。"],
      lesson: "光は、物質の情報を運ぶ、手紙。読み方を覚えると、宇宙の成分も、分かる。" },
    { id: "ep_radio", title: "放射能と、原子の内部", years: "1896〜1938年", need: ["radioactivity", "electron", "xray", "fission"], links: ["radioactivity", "xray", "electron", "polonium", "radium", "fission"], emoji: "☢️",
      body: ["1895年、レントゲンが、X線を発見。翌年、ベクレルは、ウラン鉱石が、写真乾板を、感光させることに、気づいた。マリー・キュリーは、これを『放射能』と名づけ、ピエールとともに、ポロニウムとラジウムを、分離した。",
        "1897年、トムソンが電子を、1911年、ラザフォードが、原子核を発見。原子は、分けられない粒子ではなく、内部構造をもつことが、分かった。元素が、別の元素に、変わる(放射性崩壊)ことも、分かり、『元素は、変わらない』という、錬金術以来の常識が、覆った。",
        "1938年、ハーンとシュトラスマンは、ウランに、中性子を当てると、より軽い元素(バリウム)ができることを、見つけた。マイトナーとフリッシュが、核分裂と、解釈した。このエネルギーは、のちに、原子力発電と、核兵器へつながった。"],
      lesson: "大発見は、予想外の現象への、好奇心から始まる。科学の成果には、責任が伴う。" },
    { id: "ep_haber", title: "空気から、パンを — ハーバー・ボッシュ法", years: "1898〜1913年", need: ["ammonia", "yield", "high_pressure_reactor"], links: ["ammonia", "nitrogen", "hydrogen", "fertilizer", "high_pressure_reactor"], emoji: "🌾",
      body: ["19世紀末、人口が増えて、肥料(窒素)の不足が、心配された。クルックスは、1898年に、『小麦の危機』を訴えた。空気の約8割は、窒素だが、安定すぎて、植物は、使えない。",
        "ハーバーは、鉄の触媒を使い、高温・高圧で、窒素と水素から、アンモニアを作る方法を、1909年に実験室で成功させた。ボッシュは、これを、工業化した(1913年)。高圧に耐える反応装置と、触媒の開発が、鍵だった。",
        "ハーバー・ボッシュ法は、人口の約半分を、養う食料を、支えているといわれる。一方、同じ技術は、爆薬の製造にも、使われ、第一次世界大戦を、長引かせた、とも言われる。ハーバーは、毒ガス兵器の開発にも、関わった。"],
      lesson: "平衡と、反応速度の、折り合いを、見つけた技術が、世界を養った。同時に、科学者の、倫理も問われた。" },
    { id: "ep_dye", title: "合成染料と、化学産業", years: "1856年〜", need: ["mauveine", "aniline", "azo_dye"], links: ["mauveine", "aniline", "azo_dye", "aspirin"], emoji: "🟣",
      body: ["1856年、18歳のパーキンは、マラリアの薬キニーネを、合成しようとして、失敗した。しかし、フラスコの底に残った、黒い物質から、鮮やかな紫の染料(モーヴ)が、得られた。",
        "これが、化学染料産業の始まりになった。ドイツでは、染料を作る企業(BASF、バイエル、ヘキストなど)が、大規模な研究所を持ち、のちに、医薬品、肥料、高分子へ、事業を広げた。",
        "染料の研究から、サルバルサン(梅毒の薬)、サルファ剤、アスピリンなど、医薬品が生まれた。染料が、細菌を染めることから、『特定の物質を、選んで、攻撃する薬』という発想が、生まれた。"],
      lesson: "偶然の発見を、産業に育てたのは、実験室を持つ、企業という仕組みだった。" },
    { id: "ep_polymer", title: "高分子の時代", years: "1907〜1950年代", need: ["bakelite", "nylon", "polyethylene"], links: ["plastic", "bakelite", "nylon", "polyethylene", "pet", "rubber"], emoji: "🧵",
      body: ["ベークランドは、1907年に、フェノールとホルムアルデヒドから、初の合成樹脂(ベークライト)を作った。しかし、その正体は、分かっていなかった。",
        "シュタウディンガーは、1920年代に、ゴムやデンプンが、小さな分子が、数千個つながった巨大な分子(高分子)だ、と主張した。当時の化学者の多くは、『分子が、そんなに大きいはずがない』と、反対した。",
        "カロザースは、小さな分子を、狙ってつなぐ方法で、ナイロン(1935年)を、開発した。以後、ポリエチレン、PET、ポリプロピレンなどが、続き、衣服や、容器、機械の素材が、一変した。"],
      lesson: "巨大な分子という新しい概念が、新しい材料の時代を、開いた。" },
    { id: "ep_bond", title: "量子力学と、化学結合", years: "1916〜1930年代", need: ["covalent_bond", "valence", "resonance"], links: ["covalent_bond", "ionic_bond", "valence", "resonance", "hydrogen_bond"], emoji: "🔗",
      body: ["19世紀の化学者は、原子の結合の手(原子価)を、経験的に使っていたが、なぜ、そうなるのかは、分からなかった。",
        "1916年、ルイスは、電子対を、原子が共有する、という考えを、提唱した。ボーアの原子模型で、電子の配置が分かり、周期表の周期性も、説明できるようになった。",
        "ポーリングは、量子力学を、化学結合に、応用し、電気陰性度、共鳴、水素結合などの概念を、整理した。ベンゼンの安定性や、タンパク質の構造も、結合の考え方で、説明できるようになり、化学は、物理学と、深くつながった。"],
      lesson: "ばらばらの経験則が、より深い原理で、説明されると、理解が、統一される。" },
    { id: "ep_env", title: "化学と、環境・社会", years: "1920年代〜", need: ["cfc", "ddt", "plastic"], links: ["cfc", "ddt", "lead", "plastic", "bleaching_powder"], emoji: "🌍",
      body: ["ミジリーは、1920年代に、ガソリンのノッキングを防ぐ、鉛化合物と、安全な冷媒のフロンを、開発した。DDTは、マラリアや発疹チフスを、劇的に減らし、ミュラーは、ノーベル賞を受けた。",
        "しかし、鉛は、大気汚染と、健康被害を引き起こした。DDTは、食物連鎖で濃縮し、鳥の生殖に、影響を与えた(カーソン『沈黙の春』、1962年)。フロンは、成層圏で、塩素原子を放ち、オゾン層を壊した(1974年 ローランド/モリーナの予測)。",
        "1987年のモントリオール議定書で、フロンは、国際的に、規制され、オゾン層は、回復に向かっている。『グリーンケミストリー』は、化学の力で、環境を守る、という考えだ。"],
      lesson: "便利さと、環境への影響を、あわせて考える。そして、間違いに気づいたら、改める。" },
  ];
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_replay.js ---- */
// 歴史上の実験の追体験: 課題の定義と、シミュレーションの計算(純粋な関数。node でも、検証できる)
(function (_T, _rowOf, _D) {
  const R = (_D.REPLAY = {});
  // ---- 計算 ----
  const rnd = (seed) => { let t = seed >>> 0; return () => { t += 0x6d2b79f5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; };
  R.rnd = rnd;
  const bal = (x, seed) => Math.round((x + (rnd(seed)() - 0.5) * 0.01) * 100) / 100; // 18世紀の精密天秤: 0.01 g まで
  // ラヴォアジエ: 錫を、フラスコに入れて加熱する(1774年)。密閉と、開放を、比べる
  R.lavoisier = function (sealed) {
    const MO2 = 32.0, MSN = 118.7, flask = 213.4, tin = 12.0;
    const air = 1.0, o2 = 0.21 * air * 1.43; // 空気 1 L 中の酸素の質量(約0.30 g)
    if (sealed) {
      const sn = o2 * MSN / MO2, oxide = sn + o2; // 酸素が尽きるまで、錫が反応する
      const total0 = flask + tin + 1.29 * air, inflow = 0.21 * air * 1.29; // 酸素が減り、圧力が下がる → 開栓で、空気が流れ込む
      return { sealed: true, before: bal(total0, 1), afterClosed: bal(total0, 2), afterOpen: bal(total0 + inflow, 3), metalBefore: tin, metalAfter: Math.round((tin - sn + oxide) * 100) / 100, gain: Math.round(o2 * 100) / 100, oxide: Math.round(oxide * 100) / 100 };
    }
    const gain = 1.5; // 開放の坩堝では、空気がいくらでも、入る
    return { sealed: false, metalBefore: bal(tin, 4), metalAfter: bal(tin + gain, 5), gain };
  };
  // プリーストリー: 酸化水銀を、レンズの光で熱して、気体を集める(1774年)
  R.priestley = function (m) {
    const mol = m / 216.6, o2L = mol / 2 * 24; // 2HgO → 2Hg + O₂(室温で約24 L/mol)
    return { hg: Math.round(m * 200.6 / 216.6 * 100) / 100, o2mL: Math.round(o2L * 1000), o2g: Math.round(mol / 2 * 32 * 1000) / 1000 };
  };
  // 気体の反応(水素と酸素): 2H₂ + O₂ → 2H₂O (体積比 2:1)
  R.gasReact = function (h2, o2) {
    const useO = Math.min(o2, h2 / 2), useH = useO * 2;
    const left = { h2: Math.round((h2 - useH) * 10) / 10, o2: Math.round((o2 - useO) * 10) / 10 };
    const waterG = Math.round(useH / 24000 * 18.0 * 1000) / 1000; // 水素 useH mL → 水 g
    return { used: { h2: Math.round(useH * 10) / 10, o2: Math.round(useO * 10) / 10 }, left, waterMg: Math.round(waterG * 1000), exact: left.h2 < 0.5 && left.o2 < 0.5 && h2 >= 10 && o2 >= 10 };
  };
  // パスツール: 結晶の形(左右)を、判別する
  R.crystals = function (seed) {
    const r = rnd(seed), list = [];
    for (let i = 0; i < 10; i++) list.push({ side: i < 5 ? "R" : "L", tilt: Math.round((r() - 0.5) * 16), size: 0.85 + r() * 0.3 });
    return list.map((c) => [r(), c]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  };
  R.rotation = { R: 12.0, L: -12.0, mix: 0.0 }; // 旋光度(比旋光度)の、見かけの値(°)
  // ファラデー: 硫酸銅の水溶液を、電気分解する。析出する銅の質量(g)
  R.faraday = function (I, tMin) { const Q = I * tMin * 60; return { Q: Math.round(Q), cu: Math.round(63.55 * Q / (2 * 96485) * 1000) / 1000 }; };
  // ヴェーラー: 同定の、ための試験
  R.wohlerTests = [
    { id: "ag", name: "硝酸銀の溶液を加える", a: "白い沈殿ができた(シアン酸銀)", b: "変化がない" },
    { id: "hno3", name: "濃い硝酸を加えて、冷やす", a: "変化がない", b: "真珠のような、光沢のある結晶が、析出した(硝酸尿素)" },
    { id: "oxalic", name: "シュウ酸の溶液を加える", a: "変化がない", b: "白い結晶が、析出した(シュウ酸尿素)" },
    { id: "mp", name: "融点を調べる", a: "約60℃で、分解して、気体が出る", b: "133℃で、融ける" },
    { id: "odor", name: "においをかぐ", a: "ほとんど、においがない", b: "ほとんど、においがない" },
    { id: "color", name: "色を見る", a: "無色", b: "無色" },
  ];
  // ---- 課題 ----
  // gear: 必要な器具・材料(すべて発見している必要がある)  period: この時代に、使えた器具と、使えなかったもの
  _D.REPLAYS = [
    { id: "lavoisier", title: "ラヴォアジエの、質量保存の実験", year: "1774年", who: "ラヴォアジエ", emoji: "⚖️", era: 3, gear: ["balance", "glass_flask", "tin"],
      period: "使えるもの: 精密天秤(0.01 g)、ガラスの、密閉できるフラスコ、錫、炭火。 使えないもの: 質量分析計、気体の組成分析器。",
      story: "当時、金属を熱すると、『フロギストン』が逃げて、金属が、灰(酸化物)になる、と信じられていた。しかし、金属の灰は、元の金属より、重くなることが、知られていた。ラヴォアジエは、『密閉した容器の中で、熱したら、何が起こるのか』を、天秤で、確かめようとした。",
      goal: "錫を、フラスコに入れて加熱し、前後の質量を、天秤で量ろう。開放と、密閉の両方を、行う。" },
    { id: "priestley", title: "プリーストリーの、酸素の発見", year: "1774年", who: "プリーストリー", emoji: "🕯️", era: 3, gear: ["lens", "hgo", "pneumatic_trough"],
      period: "使えるもの: 大きな凸レンズ(太陽光を集める)、水銀を満たした水槽、ガラスの鐘、ろうそく。 使えないもの: 電気ヒーター、ガスクロマトグラフ。",
      story: "プリーストリーは、赤い『水銀灰』(酸化水銀)に、大きなレンズで、太陽光を集めた。すると、水銀の玉と、気体が出てきた。その気体の中に、ろうそくを入れると、驚くほど、明るく燃えた。",
      goal: "酸化水銀の量を決めて、レンズで加熱し、出てくる気体の量を測ろう。その気体の性質を、試験する。" },
    { id: "cavendish", title: "水の合成と、気体反応の法則", year: "1781〜1805年", who: "キャベンディッシュ", emoji: "💧", era: 3, gear: ["eudiometer", "hydrogen", "oxygen"],
      period: "使えるもの: ユーディオメーター(気体の体積を測る管、電気火花つき)、水素、酸素。 使えないもの: 質量分析計、デジタルの、流量計。",
      story: "キャベンディッシュは、水素('燃える空気')を、空気中で燃やすと、水ができることを、確かめた。のちに、ゲイ=リュサックらは、気体が反応する体積に、簡単な整数比があることに、気づいた。",
      goal: "水素と酸素の体積を変えて、火花を飛ばし、残る気体が出ない(ちょうど、反応しきる)比を、見つけよう。" },
    { id: "pasteur", title: "パスツールの、光学分割", year: "1848年", who: "パスツール", emoji: "🔬", era: 4, gear: ["microscope", "racemic_acid"],
      period: "使えるもの: 顕微鏡、ピンセット、旋光計(偏光を、回す角度を測る)、ラセミ酸のナトリウムアンモニウム塩の結晶。 使えないもの: X線結晶構造解析。",
      story: "同じ組成なのに、光を回す酒石酸と、回さないラセミ酸がある。当時25歳のパスツールは、ラセミ酸の塩の結晶を、顕微鏡で調べて、気づいた。結晶の形が、2種類あり、左右が、鏡像になっている!",
      goal: "結晶を、ピンセットで、左型と右型に、仕分けよう。それぞれの溶液の、旋光度を、測る。" },
    { id: "faraday", title: "ファラデーの、電気分解の法則", year: "1833年", who: "ファラデー", emoji: "🧲", era: 3, gear: ["battery", "copper_sulfate", "electrolysis"],
      period: "使えるもの: ボルタ電堆(電池)、電流計(ガルバノメーター)、白金の電極、天秤、時計。 使えないもの: 電子の知識(1897年に発見)。",
      story: "ファラデーは、電気分解で、析出する物質の質量を、流した電気の量(電流 × 時間)と、比べた。電気の量と、物質の量の間に、簡単な関係が、あるはずだと考えた。",
      goal: "電流と時間を変えて、銅が析出する質量を、測ろう。関係を、見つける。" },
    { id: "wohler", title: "ヴェーラーの、尿素の合成", year: "1828年", who: "ヴェーラー", emoji: "🧪", era: 3, gear: ["ammonium_cyanate", "urea", "silver_nitrate", "nitric"],
      period: "使えるもの: 試薬(硝酸銀、硝酸、シュウ酸)、融点の測定、結晶の観察。 使えないもの: 赤外分光、NMR、質量分析。",
      story: "ヴェーラーは、シアン酸アンモニウムの溶液を、加熱して、蒸発させると、無色の結晶が得られた。その結晶は、シアン酸アンモニウムの性質を、示さなかった。尿から取り出した、尿素と、同じだろうか?",
      goal: "試験を選んで、結晶の正体を、調べよう。複数の試験で、尿素と、同じ性質か、確かめる。" },
  ];
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_replay2.js ---- */
// 追体験の課題(第2弾)と、ゲームとの連動: 課題でデータを取ると「知識」を得て、特定の実験・研究が、可能になる
(function (_T, _rowOf, _D) {
  const R = _D.REPLAY, rnd = R.rnd;
  // ---- 新しい概念(追体験の達成で、得る) ----
  _D.ITEM_ROWS.push(
    ["boyle_law", "ボイルの法則", "🎈", "concept", 3, "温度が一定なら、気体の体積は、圧力に反比例する(P×V=一定)。ポンプや圧縮機の設計の基礎になる。", "1662年 ボイル(追体験で得る)"],
    ["charles_law", "気体の膨張の法則", "🌡️", "concept", 3, "圧力が一定なら、気体の体積は、絶対温度に比例する。気体を冷やして、液体にする技術の基礎になる。", "1802年 ゲイ=リュサック(追体験で得る)"],
    ["nucleus", "原子核", "🎯", "concept", 4, "原子の質量と、正の電荷は、ごく小さな中心に、集まっている。原子の内部は、ほとんど空っぽ。核反応を、理解する鍵。", "1911年 ラザフォード(追体験で得る)"],
    ["elementary_charge", "電気素量", "🔋", "concept", 4, "電気の量には、これ以上、分けられない、最小の単位がある(約1.6×10⁻¹⁹ C)。電子1個の電荷。半導体を、理解する基礎になる。", "1909年 ミリカン(追体験で得る)"],
    ["periodic_prediction", "周期律による予言", "🗂️", "concept", 3, "周期表の空欄にあたる元素の性質は、隣の元素から、予測できる。予測があれば、探し方が分かる。", "1871年 メンデレーエフ(追体験で得る)"],
    ["process_optimization", "反応条件の最適化", "⚙️", "concept", 4, "収率は、温度・圧力・触媒の折り合いで決まる。最適な条件を、系統的に探す方法。工業プロセスの改良に、つながる。", "1909年 ハーバー(追体験で得る)"]
  );
  // 追体験の達成で得る知識
  _D.REPLAY_GRANTS = { boyle: "boyle_law", gaylussac: "charles_law", rutherford: "nucleus", millikan: "elementary_charge", mendeleev: "periodic_prediction", haber: "process_optimization" };
  // この知識がないと、できない実験(レシピのキー → 必要な知識)
  _D.REPLAY_GATES = {
    "copper+pressure_vessel+steam_engine": "boyle_law", // 圧縮機
    "glass_flask+iron+mercury": "boyle_law", // 真空ポンプ
    "air+refrigerator": "charles_law", // 空気の液化
    "radioactivity+uranium_ore+water": "nucleus", // 核分裂
    "copper+semiconductor": "elementary_charge", // トランジスタ
    "spectroscope+sphalerite": "periodic_prediction", // ガリウム・インジウム
    "argyrodite+fire+hydrogen": "periodic_prediction", // ゲルマニウム
    "erbium+fire+nitric": "periodic_prediction", // スカンジウム・イッテルビウム
  };
  // 産業技術の研究に、必要な知識
  (_D.IND_TECHS || []).forEach((t) => { if (t.id === "process") t.need = ["process_optimization"]; });

  // ---- 計算 ----
  const noise = (seed, amp) => (rnd(seed)() - 0.5) * 2 * amp;
  // ボイル: J字管に、水銀を注ぐ。閉じた側の、空気の柱の長さ(cm)。大気圧 760 mmHg
  R.boyle = function (h) { const P = 760 + h, L = 30.5 * 760 / P * (1 + noise(Math.round(h) + 3, 0.0025)); return { h, P, L: Math.round(L * 100) / 100, PV: Math.round(P * L) }; };
  // ゲイ=リュサック: 一定の圧力で、気体を温める。0℃で 1.000 L
  R.charles = function (T) { const V = (273.15 + T) / 273.15 * (1 + noise(Math.round(T) + 9, 0.002)); return { T, K: Math.round((T + 273.15) * 10) / 10, V: Math.round(V * 1000) / 1000, VT: Math.round(V / (T + 273.15) * 1e5) / 1e5 }; };
  // ラザフォード: α粒子を、金箔に当てる。角度ごとの、粒子の数
  R.rutherford = function (N, seed) {
    const r = rnd(seed), bins = [0, 0, 0, 0]; // 〜5° / 5〜30° / 30〜90° / 90°以上(跳ね返り)
    for (let i = 0; i < N; i++) { const u = r(); if (u < 0.9855) bins[0]++; else if (u < 0.9997) bins[1]++; else if (u < 0.99988) bins[2]++; else bins[3]++; }
    return { N, bins };
  };
  // メンデレーエフ: エカアルミニウム(のちのガリウム)の、予言と、実際
  R.eka = { neighbors: [["アルミニウム(Al)", 27.0, 2.70, 660], ["インジウム(In)", 114.8, 7.31, 157], ["亜鉛(Zn)", 65.4, 7.14, 420], ["ヒ素(As)", 74.9, 5.73, 817]], actual: { w: 69.7, d: 5.91, mp: 29.8 }, predicted: { w: 68, d: 5.9 } };
  R.ekaJudge = function (w, d) { const a = R.eka.actual; return { ew: Math.round(Math.abs(w - a.w) * 10) / 10, ed: Math.round(Math.abs(d - a.d) * 100) / 100, ok: Math.abs(w - a.w) <= 4 && Math.abs(d - a.d) <= 0.6 }; };
  // ハーバー: アンモニア合成の収率(平衡と、反応速度で決まる)
  R.haber = function (T, P) { const y = _D.yieldOf("hydrogen+iron+nitrogen", T, P, true); return { T, P, y: y ? y.y : 0, eq: y ? y.eq : 0, approach: y ? y.approach : 0 }; };
  // ミリカン: 油滴の電荷(10⁻¹⁹ C)。電気素量の整数倍
  R.millikanDrops = [3, 5, 2, 1, 4, 6, 2, 3, 8, 4, 5, 2];
  R.millikan = function (i) { const n = R.millikanDrops[i % R.millikanDrops.length]; return { i, q: Math.round(n * 1.602 * (1 + noise(i + 21, 0.006)) * 100) / 100, n }; };

  _D.REPLAYS.push(
    { id: "boyle", title: "ボイルの、気体の圧力の実験", year: "1662年", who: "ボイル", emoji: "🎈", era: 3, gear: ["mercury", "glass_flask"],
      period: "使えるもの: J字に曲げたガラス管、水銀、物差し、気圧計。 使えないもの: 電子式の圧力計。",
      story: "ボイルは、J字形のガラス管の、短い方を閉じて、空気を閉じ込めた。長い方から、水銀を注ぐと、閉じ込めた空気の柱は、縮んでいった。水銀の高さの差と、空気の柱の長さに、決まった関係があるはずだ。",
      goal: "水銀を、注ぎ足して、圧力(大気圧+水銀の高さの差)と、空気の柱の長さの、関係を調べよう(5回以上)。" },
    { id: "gaylussac", title: "ゲイ=リュサックの、気体の膨張の実験", year: "1802年", who: "ゲイ=リュサック", emoji: "🎈", era: 3, gear: ["glass_flask", "mercury", "thermometer"],
      period: "使えるもの: 水銀の栓をした目盛りつきの管、湯と氷、水銀温度計。 使えないもの: 温度の絶対零度の概念(のちに、ケルビンが、整理)。",
      story: "ゲイ=リュサックは、空気、水素、酸素などの気体を、同じ圧力のまま、温め、体積の変化を測った。気体の種類によらず、同じ割合で、膨らむことに気づいた。のちに、彼は、気球で、約7000 m まで昇り、高空の大気を調べた。",
      goal: "管の中の気体を、いろいろな温度にして、体積を測ろう(5回以上)。温度と体積の関係を、見つける。" },
    { id: "rutherford", title: "ラザフォードの、金箔の散乱実験", year: "1909年", who: "ラザフォード", emoji: "🎯", era: 4, gear: ["radioactivity", "gold", "electron"],
      period: "使えるもの: α線源(ラジウム)、薄い金箔、硫化亜鉛のスクリーン(粒子が当たると光る)、顕微鏡。 使えないもの: 電子式の、粒子検出器。",
      story: "当時の、有力な原子模型は、正電荷が、原子全体に、広がっている『ぶどうパン模型』(トムソン)だった。この模型なら、α粒子は、ほとんどまっすぐ、わずかに曲がるだけのはず。助手のガイガーとマースデンが、金箔に、α粒子を当てて、散乱した粒子を、数えた。",
      goal: "α粒子を、たくさん金箔に当てて、どの角度に、いくつ飛ぶかを調べよう。大きく跳ね返る粒子が、見つかるまで、続ける。" },
    { id: "mendeleev", title: "メンデレーエフの、元素の予言", year: "1871年", who: "メンデレーエフ", emoji: "🗂️", era: 3, gear: ["periodic"],
      period: "使えるもの: 周期表、既知の元素の、原子量・密度・融点のデータ。 使えないもの: 原子番号(1913年に、モーズリーが、確立)、分光分析。",
      story: "メンデレーエフは、周期表で、アルミニウムの下に、空欄を残した。『エカアルミニウム』と、名づけて、その性質を、隣の元素から、予測した。4年後に、ルコック・ド・ボワボードランが、ガリウムを発見した。",
      goal: "周期表の、まわりの元素のデータから、空欄の元素の、原子量と密度を、予測しよう。そして、実際に、発見された、ガリウムと、比べる。" },
    { id: "haber", title: "ハーバーの、アンモニア合成の条件探し", year: "1909年", who: "ハーバー", emoji: "🌾", era: 4, gear: ["compressor", "hydrogen", "nitrogen", "iron"],
      period: "使えるもの: 高圧の反応容器、圧縮機、鉄の触媒、ガスの分析。 使えないもの: コンピュータによる、条件の最適化。",
      story: "N₂ + 3H₂ ⇌ 2NH₃。ハーバーは、温度と圧力を、いろいろ変えて、アンモニアの収率を、測った。低温ほど、平衡は有利だが、反応が遅い。高温は、速いが、平衡が、不利。どこかに、ちょうどよい、条件があるはずだ。",
      goal: "温度と圧力を変えて、アンモニアの収率が、30%以上になる条件を、見つけよう。(圧力は、持っている装置で、決まる)" },
    { id: "millikan", title: "ミリカンの、油滴の実験", year: "1909年", who: "ミリカン", emoji: "🔋", era: 4, gear: ["electron", "microscope", "battery"],
      period: "使えるもの: 霧吹きの油滴、電場をかける平行な金属板、顕微鏡、ストップウォッチ。 使えないもの: 電子の、直接の観測。",
      story: "ミリカンは、霧吹きで、微小な油滴を、電場の中に、浮かべた。油滴は、帯電している。電場の強さと、落ちる速さから、1つ1つの油滴の電荷を、計算した。測った電荷は、どんな値だったのだろう。",
      goal: "たくさんの油滴の電荷を、測ろう(8個以上)。値のならびから、規則を、見つける。" }
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_replay3.js ---- */
// 追体験(第3弾): 新しい課題4つ(ブラウン運動・核分裂の発見・ベルナールの肝臓・分光分析)と、
// 最初の6課題(ラヴォアジエ〜ヴェーラー)を、通常の実験・知識の条件に結びつける
(function (_T, _rowOf, _D) {
  const R = _D.REPLAY, rnd = R.rnd;
  // ---- 新しい知識(追体験の達成で、得る) ----
  _D.ITEM_ROWS.push(
    ["quantitative_method", "定量的な実験", "⚖️", "concept", 3, "反応の前後の質量を、天秤で量って、比べる。数量で、確かめる方法が、近代化学の基礎になる。", "1774年 ラヴォアジエ(追体験で得る)"],
    ["pneumatic_chemistry", "気体化学", "🫧", "concept", 3, "気体を、水上置換などで、集めて、性質を調べる。空気は、1種類の気体ではないことが、分かる。", "1774年 プリーストリー(追体験で得る)"],
    ["gas_volume_law", "気体反応の法則", "💧", "concept", 3, "気体が反応するときの、体積は、簡単な整数比になる。分子の数の、手がかりになる。", "1805年 ゲイ=リュサック(追体験で得る)"],
    ["crystal_handedness", "結晶の右と左", "🔬", "concept", 4, "結晶の形に、左右の鏡像がある。分子にも、右手と左手のような、関係があるかもしれない。", "1848年 パスツール(追体験で得る)"],
    ["electric_quantity", "電気の量の測定", "⚡", "concept", 3, "電流×時間で、電気の量を表し、析出する物質の量と、比べる。", "1833年 ファラデー(追体験で得る)"],
    ["compound_identification", "物質の同定", "🧪", "concept", 3, "いくつかの試験で、性質を比べ、物質が、同じか、違うかを、確かめる。", "1828年 ヴェーラー(追体験で得る)"],
    ["molecular_motion", "分子の熱運動", "🌀", "concept", 4, "目に見えない分子は、絶えず、不規則に動いている。温度が高いほど、激しい。", "1827年 ブラウン/1908年 ペラン(追体験で得る)"],
    ["fission_products", "核分裂生成物", "☢️", "concept", 4, "ウランに中性子を当てると、より軽い元素(バリウムなど)ができる。化学分析で、原子核の分裂を、確かめる。", "1938年 ハーン(追体験で得る)"],
    ["homeostasis", "内部環境の恒常性", "🩸", "concept", 4, "体の中の環境(血糖など)は、体の働きによって、一定に、保たれる。", "1850年代 ベルナール(追体験で得る)"],
    ["spectral_analysis", "分光分析", "🌈", "concept", 3, "炎や光のスペクトル線の位置から、元素を、見分ける。未知の線は、未知の元素の、しるし。", "1860年 ブンゼン/キルヒホフ(追体験で得る)"]
  );
  Object.assign(_D.REPLAY_GRANTS, { lavoisier: "quantitative_method", priestley: "pneumatic_chemistry", cavendish: "gas_volume_law", pasteur: "crystal_handedness", faraday: "electric_quantity", wohler: "compound_identification", brown: "molecular_motion", hahn: "fission_products", bernard: "homeostasis", bunsen: "spectral_analysis" });
  Object.assign(_D.REPLAY_GATES, {
    "conservation+water_compound": "quantitative_method", // 原子論(ドルトン)は、定量的な実験の上に、成り立つ
    "fire+hgo": "pneumatic_chemistry", // 酸化水銀から、気体を集める
    "microscope+racemic_acid+sodium": "crystal_handedness", // 光学分割
    "balance+copper_sulfate+electricity": "electric_quantity", // ファラデーの法則
    "ammonium_cyanate+fire": "compound_identification", // 尿素の合成(同定)
    "cyclotron+uranium": "fission_products", // ネプツニウム・プルトニウム
    "dna+glucose+microbe": "homeostasis", // インスリン
    "lepidolite+spectroscope": "spectral_analysis", // ルビジウム・セシウム
  });
  // 自動で得る知識(気づき)の条件に、追体験の知識を、加える
  [["avogadro_law", "gas_volume_law"], ["reaction_rate", "molecular_motion"]].forEach(([id, need]) => { const i = _D.INSIGHTS.find((x) => x.id === id); if (i && !i.need.includes(need)) i.need.push(need); });

  // ---- 計算 ----
  const gauss = (r) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const ETA = { 20: 1.002e-3, 40: 0.653e-3, 60: 0.467e-3 };
  // ブラウン運動: 半径 0.5 µm の粒子。平面(顕微鏡の視野)での、平均二乗変位(µm²)= 4Dt
  R.brownD = (T) => 1.380649e-23 * (273.15 + T) / (6 * Math.PI * ETA[T] * 0.5e-6) * 1e12; // µm²/s
  R.brown = function (t, T, seed) {
    const r = rnd(seed), s = Math.sqrt(2 * R.brownD(T) * t); let sum = 0;
    for (let i = 0; i < 100; i++) { const x = gauss(r) * s, y = gauss(r) * s; sum += x * x + y * y; }
    const path = [[0, 0]], sd = Math.sqrt(2 * R.brownD(T) * t / 30); let px = 0, py = 0;
    for (let i = 0; i < 30; i++) { px += gauss(r) * sd; py += gauss(r) * sd; path.push([px, py]); }
    return { t, T, msd: Math.round(sum / 100 * 100) / 100, theory: Math.round(4 * R.brownD(T) * t * 100) / 100, path };
  };
  // ハーン: ウランに中性子を当てた生成物に、バリウムを加えて、分別結晶する。放射能(1分あたりの計数)
  R.hahnFrac = function (step, seed) {
    const r = rnd(seed + step * 7), n = (v) => Math.round(v * (1 + (r() - 0.5) * 0.06));
    return { step, observed: n(1000), ifRadium: Math.round(1000 * Math.pow(2.2, step)) }; // ラジウムなら、1回ごとに、約2倍に濃縮されるはず
  };
  // ベルナール: 肝臓の糖(ベネディクト反応の、強さ 0〜4)
  R.bernard = { blood: 3, washes: [3, 2, 1, 0], after: 3 };
  // 分光分析: 観察された線(nm)と、既知の元素
  R.spectrum = { lines: [589.0, 670.8, 766.5, 460.7, 455.5, 459.3], answer: ["Na", "Li", "K", "Sr", "?", "?"], known: ["Na", "K", "Li", "Sr", "Ca", "Ba"] };

  _D.REPLAYS.push(
    { id: "brown", title: "ブラウンの、分子運動の観察", year: "1827年(ペランの測定: 1908年)", who: "ブラウン", emoji: "🌀", era: 4, gear: ["microscope", "atom"],
      period: "使えるもの: 顕微鏡、水、微粒子、時計、温度の調節(湯)。 使えないもの: 電子顕微鏡、レーザー。",
      story: "植物学者のブラウンは、水に浮かべた花粉の粒が、顕微鏡の中で、絶えず、ふるえるように動くのを見た。生きているからだろうか? ところが、死んだ花粉や、鉱物の粉でも、同じように動いた。後に、ペランは、粒の動きを、定量的に調べ、分子の実在を、確かめた。",
      goal: "時間と温度を変えて、粒の動き(平均二乗変位)を測ろう(6回以上)。動きの大きさは、何で決まるか?" },
    { id: "hahn", title: "ハーンの、核分裂の発見", year: "1938年", who: "ハーン", emoji: "☢️", era: 4, gear: ["radioactivity", "uranium", "barium", "fractional"],
      period: "使えるもの: ウラン、中性子源、バリウムの塩、分別結晶の器具、放射線の計数管(ガイガー)。 使えないもの: 質量分析計。",
      story: "ウランに中性子を当てると、バリウムのように振る舞う、放射性の物質ができた。ハーンとシュトラスマンは、ラジウム(バリウムと、似た性質)ではないかと、疑った。ラジウムなら、分別結晶で、濃縮されるはずだ。",
      goal: "分別結晶を繰り返して、放射能が、濃縮されるかを、測ろう(4回)。生成物の正体は?" },
    { id: "bernard", title: "ベルナールの、肝臓の実験", year: "1855年ごろ", who: "ベルナール", emoji: "🩸", era: 4, gear: ["glucose", "copper_sulfate", "lye", "tartaric_acid"],
      period: "使えるもの: 銅の塩とアルカリと、酒石酸の試薬(糖を調べる)、水、摘出した肝臓。 使えないもの: 血糖値の測定器。",
      story: "当時は、糖は、植物だけが作り、動物は、食べて、取り込むだけ、と考えられていた。ベルナールは、糖を含まない食事を与えた動物の、血液と肝臓を調べた。また、摘出した肝臓を、水で洗い流して、糖を取り除き、一日置いて、もう一度、調べた。",
      goal: "糖の試験(赤く変わるほど、糖が、多い)を使って、血液と、洗った肝臓を、調べよう。体は、糖を作るだろうか?" },
    { id: "bunsen", title: "ブンゼンとキルヒホフの、分光分析", year: "1860年", who: "ブンゼン", emoji: "🌈", era: 3, gear: ["spectroscope", "sodium", "potassium", "lithium", "strontium"],
      period: "使えるもの: ブンゼンバーナー、プリズム分光器、既知の元素の、スペクトル線の表。 使えないもの: 回折格子の分光計(電子式)。",
      story: "ブンゼンとキルヒホフは、炎の光を、プリズムで、分けて、元素ごとに、決まった位置に、輝線が出ることを、見つけた。デュルクハイムの鉱泉水を、濃縮して、炎に入れると、既知の線のほかに、見たことのない、青い2本の線が、見えた。",
      goal: "観察した6本の線が、どの元素のものか、表と見比べて、分けよう。表にない線は、『未知』にする。" }
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_replay4.js ---- */
// 追体験(第4弾): ブラッグ・モーズリー・ミラー・ワトソンとクリック・フレミング。
// 課題の達成を、通常の実験だけでなく、研究(技術)や産業(工場・産業技術)の条件にも、広げる
(function (_T, _rowOf, _D) {
  const R = _D.REPLAY, rnd = R.rnd;
  _D.ITEM_ROWS.push(
    ["crystal_structure", "結晶構造の解析", "💎", "concept", 4, "X線を結晶に当て、反射の角度から、原子の面の間隔を求める。原子の並び方が、わかる。", "1913年 ブラッグ父子(追体験で得る)"],
    ["atomic_number", "原子番号", "🔢", "concept", 4, "元素のX線の波長は、原子核の陽子の数(原子番号)で決まる。周期表の本当の順序と、空欄が、はっきり分かる。", "1913年 モーズリー(追体験で得る)"],
    ["chemical_evolution", "化学進化", "🌩️", "concept", 4, "原始地球の気体と雷から、生命の材料(アミノ酸)が、自然にできる。生命の起源への、手がかり。", "1953年 ミラー(追体験で得る)"],
    ["double_helix", "二重らせん構造", "🧬", "concept", 4, "DNAは、2本の鎖が、らせん状に巻き、塩基(AとT、GとC)が、対になる。遺伝情報の複製の仕組みが、見える。", "1953年 ワトソンとクリック(追体験で得る)"],
    ["antibiosis", "抗生(カビが細菌を抑える)", "🍄", "concept", 4, "微生物が出す物質が、他の微生物の増殖を、抑える。薬としての、可能性。", "1928年 フレミング(追体験で得る)"]
  );
  Object.assign(_D.REPLAY_GRANTS, { bragg: "crystal_structure", moseley: "atomic_number", miller: "chemical_evolution", watsoncrick: "double_helix", fleming: "antibiosis" });
  Object.assign(_D.REPLAY_GATES, {
    "nucleic+xray": "crystal_structure", // DNAのX線解析
    "dna+microbe": "double_helix", // 遺伝子工学
    "xray+zircon": "atomic_number", // ハフニウム
    "columbite+xray": "atomic_number", // レニウム
    "fruit+microbe": "antibiosis", // ペニシリン
    "earth+glucose+microbe": "antibiosis", // ストレプトマイシン
    "ammonia+electricity+methane": "chemical_evolution", // アミノ酸の、放電合成(新しい経路)
  });
  // 新しい経路: メタンとアンモニアに、放電して、アミノ酸を得る(ミラー・ユーリーの実験)
  _D.RECIPE_ROWS.push([["methane", "ammonia", "electricity"], ["glycine", "alanine"], "メタンとアンモニアの気体に、電気の火花を飛ばし続けると、水が赤褐色になり、アミノ酸が、見つかった。", undefined, undefined, undefined, undefined, ["glass_flask"], { v: [10, 120], cur: 2 }]);
  _D.WHY["ammonia+electricity+methane"] = "メタン、アンモニア、水素、水蒸気の混合気体に、放電(雷)を、続けると、気体の分子が、壊れて、結びつき直し、シアン化水素やアルデヒドができる。これが水に溶けて、反応を重ね、アミノ酸(グリシン、アラニンなど)になる(ストレッカー合成)。生命の材料が、無生物の環境で、できる可能性を示した。";
  // ---- 研究(技術)の条件: 追体験で得る知識 ----
  const tech = (id, c) => { const t = _D.TECHS.find((x) => x.id === id); if (t && !t.req.includes(c)) t.req.push(c); };
  [["t_cryo", "charles_law"], ["t_accel", "nucleus"], ["t_earths", "electric_quantity"], ["t_rare", "spectral_analysis"], ["t_newmetal", "compound_identification"], ["t_periodic", "gas_volume_law"]].forEach(([t, c]) => tech(t, c));
  // ---- 産業の条件: 産業技術と、工場 ----
  const itech = (id, c) => { const t = _D.IND_TECHS.find((x) => x.id === id); if (t) t.need = [...(t.need || []), c]; };
  [["steampower", "boyle_law"], ["analysis", "quantitative_method"], ["recycle", "molecular_motion"], ["automation", "elementary_charge"]].forEach(([t, c]) => itech(t, c));
  _D.PLANT_NEED = { ammonia: "process_optimization", sulfuric: "gas_volume_law", nitric: "gas_volume_law", uranium: "fission_products", silicon: "elementary_charge", semiconductor: "elementary_charge", transistor: "elementary_charge", ic: "elementary_charge", aspirin: "compound_identification", penicillin: "antibiosis", streptomycin: "antibiosis", insulin: "homeostasis", hafnium: "atomic_number", rhenium: "atomic_number" };

  // ---- 計算 ----
  const gauss = (r) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  // ブラッグ: NaCl の(200)面。λ = 0.154 nm、d = 0.282 nm。 nλ = 2d sinθ
  R.bragg = { lambda: 0.154, d: 0.282 };
  R.braggPeaks = () => [1, 2, 3].map((n) => Math.asin(n * R.bragg.lambda / (2 * R.bragg.d)) * 180 / Math.PI);
  R.braggI = function (th) {
    const r = rnd(Math.round(th * 10) + 5); let I = 4 + r() * 3;
    R.braggPeaks().forEach((p, i) => { I += (100 / (i + 1.4)) * Math.exp(-Math.pow((th - p) / 0.55, 2)); });
    return Math.round(I);
  };
  // モーズリー: Kα の光子エネルギー E = 10.2 eV × (Z−1)²
  R.moseley = [[20, "Ca", 40.08], [22, "Ti", 47.87], [23, "V", 50.94], [24, "Cr", 52.0], [25, "Mn", 54.94], [26, "Fe", 55.85], [27, "Co", 58.93], [28, "Ni", 58.69], [29, "Cu", 63.55], [30, "Zn", 65.38]];
  R.moseleyE = function (Z) { const e = 10.2 * Math.pow(Z - 1, 2) / 1000 * (1 + (rnd(Z * 13)() - 0.5) * 0.008); return Math.round(e * 1000) / 1000; };
  // ミラー: 水・メタン・アンモニア・(水素)に放電。アミノ酸(µmol)
  R.miller = function (c, days) {
    const ok = c.ch4 && c.nh3 && c.spark, k = ok ? (c.h2 ? 1.4 : 1) : 0, f = Math.pow(days, 0.9);
    return { days, c, gly: Math.round(2.4 * f * k * 10) / 10, ala: Math.round(1.6 * f * k * 10) / 10, asp: Math.round(0.3 * f * k * 10) / 10, color: !ok ? "透明のまま" : days < 3 ? "淡い黄色" : days < 6 ? "赤みがかる" : "赤褐色" };
  };
  // ワトソンとクリック: 塩基の組成(%)(おおよその値)
  R.chargaff = [["ヒト", 30.9, 29.4, 19.9, 19.8], ["ウシ", 28.7, 27.2, 22.2, 22.0], ["酵母", 31.3, 32.9, 18.7, 17.1], ["大腸菌", 26.0, 23.9, 24.9, 25.2]];
  R.pair = { A: "T", T: "A", G: "C", C: "G" };
  // フレミング: 阻止円の直径(mm)
  R.flemingDils = [1, 10, 100, 1000, 10000];
  R.fleming = function (bact, dil) {
    const i = R.flemingDils.indexOf(dil), staph = [30, 26, 21, 15, 8][i], r = rnd(i * 7 + (bact === "staph" ? 1 : 2));
    return { bact, dil, mm: bact === "staph" ? Math.round(staph + (r() - 0.5) * 2) : 0 };
  };
  _D.REPLAYS.push(
    { id: "bragg", title: "ブラッグの、X線による結晶構造の解析", year: "1913年", who: "ブラッグ", emoji: "💎", era: 4, gear: ["xray", "salt"],
      period: "使えるもの: X線管、岩塩の単結晶、回転台、電離箱(X線の強さを測る)。 使えないもの: 電子式の、X線カメラ、コンピュータ。",
      story: "X線は、光の仲間(波)なのか、粒子なのか。ラウエは、結晶にX線を当てると、規則的な、回折の模様が出ることを見つけた。ブラッグ父子は、結晶を回しながら、X線の強さを測り、ある決まった角度で、強く反射することから、原子の面の間隔を、求めた。",
      goal: "結晶を、回転させて、X線の強さを測ろう。強さが、急に大きくなる角度(ピーク)を、2つ以上、見つける。" },
    { id: "moseley", title: "モーズリーの、原子番号の発見", year: "1913年", who: "モーズリー", emoji: "🔢", era: 4, gear: ["xray", "periodic"],
      period: "使えるもの: X線管、元素の板(標的)、結晶(分光用)、写真乾板。 使えないもの: 電子式の、エネルギー分析器。",
      story: "周期表は、原子量の順に、並んでいるが、コバルトとニッケルのように、原子量の順と、性質の順が、合わない所がある。モーズリーは、元素に電子をぶつけて出る、特性X線のエネルギーを、測った。",
      goal: "いろいろな元素の、特性X線のエネルギーを測り、元素の並びとの、関係を、見つけよう(6元素以上。コバルトとニッケルを、含める)。" },
    { id: "miller", title: "ミラーの、原始スープの実験", year: "1953年", who: "ミラー", emoji: "🌩️", era: 4, gear: ["methane", "ammonia", "electricity", "glass_flask"],
      period: "使えるもの: ガラスの密閉装置(フラスコ)、電極、水、メタン、アンモニア、水素、ペーパークロマトグラフィー(成分を調べる)。 使えないもの: 質量分析計。",
      story: "原始地球の大気は、メタン、アンモニア、水素、水蒸気だった、と考えられた。ミラーとユーリーは、この混合気体を、密閉装置に入れ、雷を模した、放電を、続けた。数日後、水は、赤褐色に、変わった。",
      goal: "気体の組み合わせと、放電の、有無を変えて、実験しよう(3回以上)。アミノ酸が、できる条件を、見つける。" },
    { id: "watsoncrick", title: "ワトソンとクリックの、DNAの二重らせん", year: "1953年", who: "ワトソンとクリック", emoji: "🧬", era: 4, gear: ["nucleic", "xray", "crystal_structure"],
      period: "使えるもの: シャルガフのデータ(塩基の量)、フランクリンの、X線回折写真、厚紙の、分子模型。 使えないもの: 電子顕微鏡、塩基配列の解読。",
      story: "DNAが、遺伝子の本体だと、分かってきた。しかし、その構造は?シャルガフは、DNAの塩基の量に、規則を見つけ、フランクリンは、X線写真を撮った。ワトソンとクリックは、これらを、手がかりに、模型を組み立てた。",
      goal: "塩基の量の規則を、見つけ、塩基の対を、決め、X線写真のデータから、らせんの構造を、考えよう。" },
    { id: "fleming", title: "フレミングの、ペニシリンの発見", year: "1928年", who: "フレミング", emoji: "🍄", era: 4, gear: ["microbe", "glucose", "microscope"],
      period: "使えるもの: 寒天培地、シャーレ、ブドウ球菌と大腸菌の培養、カビの培養液、顕微鏡。 使えないもの: 抗生物質の純粋な結晶、遠心分離機。",
      story: "休暇から戻ったフレミングは、放置していた、ブドウ球菌の培養皿に、青いカビが生え、その周りだけ、細菌が育っていないことに気づいた。カビが、細菌を殺す、何かを、出しているのか。",
      goal: "カビの培養液を薄めて、いろいろな細菌に試し、阻止円(細菌が育たない範囲)の大きさを、測ろう(4回以上)。" }
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_replay5.js ---- */
// 追体験(第5弾): ポーリングのαヘリックス・サンガーのインスリン配列・カロザースのナイロン・アボガドロ定数の測定
(function (_T, _rowOf, _D) {
  const R = _D.REPLAY, rnd = R.rnd;
  _D.ITEM_ROWS.push(
    ["protein_structure", "タンパク質の立体構造", "🌀", "concept", 4, "タンパク質の主鎖は、水素結合で、らせん(αヘリックス)やシートに、折りたたまれる。形が、働きを決める。", "1951年 ポーリング(追体験で得る)"],
    ["protein_sequence", "タンパク質の配列", "🔤", "concept", 4, "タンパク質は、アミノ酸が、決まった順序でつながった、鎖。順序を、1つずつ、決められる。", "1955年 サンガー(追体験で得る)"],
    ["polymer_chemistry", "高分子化学", "🧵", "concept", 4, "小さな分子を、ほぼ完全に、反応させると、数千個がつながった、長い分子ができる。繊維やプラスチックの、基礎。", "1935年 カロザース(追体験で得る)"],
    ["avogadro_number", "アボガドロ定数", "🔢", "concept", 4, "1 mol の粒子の数は、約6.0×10²³。電気分解(ファラデー定数)と、電気素量から、求められる。", "1900年代 ペラン・ミリカンら(追体験で得る)"]
  );
  Object.assign(_D.REPLAY_GRANTS, { pauling: "protein_structure", sanger: "protein_sequence", carothers: "polymer_chemistry", avogadro: "avogadro_number" });
  Object.assign(_D.REPLAY_GATES, {
    "casein+formaldehyde": "protein_structure", // ガラリット(タンパク質の架橋)
    "adipic_acid+ammonia+fire": "polymer_chemistry", // ナイロン
  });
  // 「物質量(モル)」の理解に、アボガドロ定数の測定が、必要になる
  { const i = _D.INSIGHTS.find((x) => x.id === "mole"); if (i && !i.need.includes("avogadro_number")) i.need.push("avogadro_number"); }
  // 工場に必要な知識: 1つでも、複数でも、よい(配列に、そろえる)
  _D.plantNeeds = (id) => [].concat((_D.PLANT_NEED && _D.PLANT_NEED[id]) || []);
  ["nylon", "pet", "polyethylene", "polypropylene", "pvc", "polystyrene"].forEach((id) => { _D.PLANT_NEED[id] = "polymer_chemistry"; });
  _D.PLANT_NEED.insulin = ["homeostasis", "protein_sequence"];

  // ---- 計算 ----
  // ポーリング: αヘリックス。1回転あたりのアミノ酸の数 n。N−H···O=C の水素結合の長さ(Å)は、n = 3.6 で、最も良い(約2.9 Å)
  R.pauling = function (n) { const d = 2.9 + 2.2 * Math.abs(n - 3.6), pitch = 1.5 * n; return { n, d: Math.round(d * 100) / 100, pitch: Math.round(pitch * 10) / 10, ok: d <= 3.1, clash: n < 3.3, loose: n > 3.9 }; };
  // サンガー: インスリンB鎖の、N末端10残基
  R.sanger = { seq: "FVNQHLCGSH", names: { F: "フェニルアラニン", V: "バリン", N: "アスパラギン", Q: "グルタミン", H: "ヒスチジン", L: "ロイシン", C: "システイン", G: "グリシン", S: "セリン" } };
  R.sangerFrags = () => { const s = R.sanger.seq, f = []; for (let i = 0; i < s.length - 1; i++) f.push(s.slice(i, i + 2)); const r = rnd(41); return f.map((x) => [r(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); };
  // カロザース: 縮合重合。平均重合度 Xn = (1 + r) / (1 + r − 2rp)
  R.carothers = function (r, hours, vac) { const pmax = vac ? 0.995 : 0.95, p = pmax * (1 - Math.exp(-hours / 1.5)), Xn = (1 + r) / (1 + r - 2 * r * p); return { r, hours, vac, p: Math.round(p * 10000) / 10000, Xn: Math.round(Xn * 10) / 10, mw: Math.round(Xn * 113), fiber: Xn >= 80 }; };
  // アボガドロ定数: 電気分解で、ファラデー定数 F を求め、電気素量 e で割る
  R.faradayConst = function (I, tMin, seed) { const Q = I * tMin * 60, m = 63.55 * Q / (2 * 96485) * (1 + (rnd(seed)() - 0.5) * 0.008); return { I, t: tMin, Q: Math.round(Q), m: Math.round(m * 1000) / 1000, F: Math.round(63.55 * Q / (2 * m)) }; };
  R.NA = (F, e) => F / e;

  _D.REPLAYS.push(
    { id: "pauling", title: "ポーリングの、αヘリックスの模型", year: "1951年", who: "ポーリング", emoji: "🌀", era: 4, gear: ["glycine", "alanine", "hydrogen_bond"],
      period: "使えるもの: 結合の長さ・角度の、精密なデータ(X線で、測ったもの)、紙と、厚紙の、分子模型。 使えないもの: コンピュータによる、構造計算。",
      story: "ポーリングは、病床で、紙を折って、ペプチドの鎖を、折り曲げ、水素結合が、うまくつながる、形を探した。主鎖の N−H と C=O が、水素結合で、結びつくように、巻くと、1回転あたり、アミノ酸が、何個になるだろうか。",
      goal: "1回転あたりのアミノ酸の数を変えて、模型を組み、水素結合が、ちょうど良い長さ(約2.9〜3.1 Å)になる、構造を探そう。" },
    { id: "sanger", title: "サンガーの、インスリンの配列決定", year: "1945〜55年", who: "サンガー", emoji: "🔤", era: 4, gear: ["glycine", "alanine", "hcl"],
      period: "使えるもの: N末端を標識する試薬(FDNB)、酸による部分加水分解、ペーパークロマトグラフィー。 使えないもの: 自動の、アミノ酸配列分析装置。",
      story: "タンパク質は、アミノ酸が、決まった順序で、つながっているのか、それとも、ばらばらなのか。サンガーは、鎖の端のアミノ酸を、標識し、鎖を、酸で、短い断片に切って、断片の、重なりを手がかりに、順序を、読み解いた。",
      goal: "N末端を標識して、最初のアミノ酸を知り、部分加水分解の断片(2つ組)を、つなぎ合わせて、10個の並びを、決めよう。" },
    { id: "carothers", title: "カロザースの、ナイロンの発明", year: "1935年", who: "カロザース", emoji: "🧵", era: 4, gear: ["adipic_acid", "ammonia"],
      period: "使えるもの: 反応釜(加熱・減圧)、2種類の原料(二塩基酸とジアミン)、粘度計、紡糸の装置。 使えないもの: 高分子の、分子量の、精密な測定機器。",
      story: "デュポン社の、カロザースは、小さな分子を、反応させて、長い鎖状の分子(高分子)を、作ろうとした。原料の割合と、反応の進み具合が、鎖の長さを決める。糸を引ける、長さに、するには?",
      goal: "原料のモル比、反応の時間、水を取り除くかを、変えて、平均重合度が、80以上(糸を引ける)の、ナイロンを、作ろう。" },
    { id: "avogadro", title: "アボガドロ定数の測定", year: "1900年代", who: "ペラン・ミリカン", emoji: "🔢", era: 4, gear: ["electric_quantity", "elementary_charge", "copper_sulfate"],
      period: "使えるもの: 電気分解の装置(電流計・時計・天秤)、あなたの測った、電気素量。 使えないもの: 質量分析計、X線結晶密度法。",
      story: "1 mol の物質の中に、粒子は、いくつあるのだろう。電気分解で、1 mol の電子が運ぶ電気の量(ファラデー定数)は、測れる。また、ミリカンの実験で、電子1個の電気量(電気素量)が、分かった。2つを、組み合わせれば…?",
      goal: "電気分解で、銅の析出量から、ファラデー定数を、求めよう(3回以上)。次に、電気素量で割って、1 mol の電子の個数を、計算する。" }
  );
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_know.js ---- */
// 知識の効果: 理解した概念(追体験で得る知識を含む)が、通常の実験の、成功率・収量・事故・分離の効率を、高める
(function (_T, _rowOf, _D) {
  // yield: 収率の上乗せ(kinds: 収率モデルの種類 eq=平衡 sel=最適温度 rate=反応速度 dec=熱分解 / minPress: この圧力以上で、効く)
  // acc: 事故の確率の削減(kinds: 事故の種類。省略は、すべて) drift: 火力の揺らぎの削減 eff: 分離の効率(分別結晶の、繰り返し回数が、減る)
  _D.KNOW_FX = [
    { id: "catalyst", need: ["catalyst"], name: "触媒の理解", emoji: "🧲", yield: 0.10, desc: "触媒を使う反応(収率で決まる反応)の収率 +10%。" },
    { id: "le_chatelier", need: ["le_chatelier"], name: "ル・シャトリエの原理", emoji: "⚖️", yield: 0.08, kinds: ["eq"], desc: "平衡で決まる反応の収率 +8%。条件を、押す向きが、分かる。" },
    { id: "arrhenius", need: ["arrhenius"], name: "アレニウスの式", emoji: "📈", yield: 0.08, kinds: ["rate", "sel", "dec"], desc: "反応速度や、最適温度で決まる反応の収率 +8%。" },
    { id: "process_optimization", need: ["process_optimization"], name: "反応条件の最適化(ハーバーの課題)", emoji: "⚙️", yield: 0.12, desc: "すべての収率の反応で、収率 +12%。" },
    { id: "boyle_law", need: ["boyle_law"], name: "ボイルの法則(追体験)", emoji: "🎈", yield: 0.06, minPress: 10, desc: "高圧(10気圧以上)での、反応の収率 +6%。圧縮の見積もりが、正確になる。" },
    { id: "charles_law", need: ["charles_law"], name: "気体の膨張の法則(追体験)", emoji: "🌡️", drift: 0.2, desc: "火力の揺らぎ −20%。温度の、制御が、うまくなる。" },
    { id: "quantitative_method", need: ["quantitative_method"], name: "定量的な実験(追体験)", emoji: "⚖️", acc: 0.10, desc: "実験の事故の確率 −10%。分量を、正確に、量る習慣。" },
    { id: "gas_volume_law", need: ["gas_volume_law"], name: "気体反応の法則(追体験)", emoji: "💧", acc: 0.15, kindsA: ["gas", "expl", "pressure"], desc: "有毒ガス・爆発・容器の破裂の事故 −15%。気体の量の、見積もりが、正確になる。" },
    { id: "compound_identification", need: ["compound_identification"], name: "物質の同定(追体験)", emoji: "🧪", acc: 0.10, kindsA: ["poison", "corr", "gas"], desc: "中毒・薬傷・有毒ガスの事故 −10%。物質を、見分けられる。" },
    { id: "spectral_analysis", need: ["spectral_analysis"], name: "分光分析(追体験)", emoji: "🌈", eff: 0.15, desc: "分別結晶などの、分離の効率 +15%。純度を、確かめながら、進められる。" },
    { id: "crystal_handedness", need: ["crystal_handedness"], name: "結晶の右と左(追体験)", emoji: "🔬", eff: 0.10, desc: "分離の効率 +10%。結晶を、見分けて、取り分けられる。" },
    { id: "crystal_structure", need: ["crystal_structure"], name: "結晶構造の解析(追体験)", emoji: "💎", eff: 0.10, desc: "分離の効率 +10%。結晶の、質を、見極められる。" },
    { id: "safety_first", need: ["safety_first"], name: "安全第一", emoji: "⛑️", acc: 0.10, desc: "実験の事故の確率 −10%。" },
    { id: "molecular_motion", need: ["molecular_motion"], name: "分子の熱運動(追体験)", emoji: "🌀", drift: 0.1, desc: "火力の揺らぎ −10%。温度の、意味が、分かる。" },
    { id: "protein_structure", need: ["protein_structure"], name: "タンパク質の構造(追体験)", emoji: "🧬", eff: 0.05, desc: "分離の効率 +5%。" },
  ];
  // 理解している知識から、効果を、まとめる。has: 所持の判定
  // 産業(工場)での、効果。cost=原料費の削減 yadd=歩留まりの上乗せ acc=事故の確率の削減
  const IND = { catalyst: { cost: 0.03, yadd: 0.01 }, le_chatelier: { yadd: 0.01 }, arrhenius: { cost: 0.02 }, process_optimization: { cost: 0.05, yadd: 0.02 }, quantitative_method: { cost: 0.03, acc: 0.10 }, gas_volume_law: { acc: 0.10 },
    compound_identification: { cost: 0.02, acc: 0.05 }, spectral_analysis: { yadd: 0.01 }, safety_first: { acc: 0.15 }, boyle_law: { yadd: 0.01 }, charles_law: { acc: 0.05 }, crystal_structure: { yadd: 0.01 }, molecular_motion: { cost: 0.02 }, protein_structure: { yadd: 0.01 } };
  _D.KNOW_FX.push(
    { id: "stoichiometry", need: ["stoichiometry"], name: "化学量論", emoji: "🧮", ind: { cost: 0.05 }, desc: "(産業)原料の、無駄が、減る。" },
    { id: "energy_conservation", need: ["energy_conservation"], name: "エネルギー保存", emoji: "🔋", ind: { cost: 0.04 }, desc: "(産業)燃料・電力の、無駄が、減る。" },
    { id: "polymer_chemistry", need: ["polymer_chemistry"], name: "高分子化学(追体験)", emoji: "🧵", ind: { cost: 0.03, yadd: 0.02 }, desc: "(産業)重合の、原料の無駄が、減り、歩留まりが、上がる。" },
    { id: "avogadro_number", need: ["avogadro_number"], name: "アボガドロ定数(追体験)", emoji: "🔢", ind: { cost: 0.02 }, desc: "(産業)物質量の、見積もりが、正確になる。" }
  );
  _D.KNOW_FX.forEach((k) => { if (!k.ind && IND[k.id]) k.ind = IND[k.id]; });
  _D.knowIndText = (k) => { if (!k.ind) return ""; const p = []; if (k.ind.cost) p.push("原料費 −" + Math.round(k.ind.cost * 100) + "%"); if (k.ind.yadd) p.push("歩留まり +" + Math.round(k.ind.yadd * 100) + "%"); if (k.ind.acc) p.push("事故率 −" + Math.round(k.ind.acc * 100) + "%"); return p.join("・"); };
  _D.knowFx = function (has) {
    const act = _D.KNOW_FX.filter((k) => k.need.every(has));
    return {
      active: act,
      indCost() { return act.reduce((a, k) => a + ((k.ind && k.ind.cost) || 0), 0); },
      indYadd() { return act.reduce((a, k) => a + ((k.ind && k.ind.yadd) || 0), 0); },
      indAcc() { return Math.max(0.4, 1 - act.reduce((a, k) => a + ((k.ind && k.ind.acc) || 0), 0)); },
      yieldMul(kind0, press) { const kind = kind0 === "rate2" ? "rate" : kind0 === "selp" ? "sel" : kind0; let m = 1; act.forEach((k) => { if (k.yield && (!k.kinds || k.kinds.includes(kind)) && (!k.minPress || press >= k.minPress)) m += k.yield; }); return m; },
      accMul(kind) { let m = 1; act.forEach((k) => { if (k.acc && (!k.kindsA || k.kindsA.includes(kind))) m -= k.acc; }); return Math.max(0.3, m); },
      driftMul() { let m = 1; act.forEach((k) => { if (k.drift) m -= k.drift; }); return Math.max(0.4, m); },
      effAdd() { return act.reduce((a, k) => a + (k.eff || 0), 0); },
    };
  };
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_myth.js ---- */
// 誤概念の訂正カード: 昔の説を、「なぜ、そう考えたか」「何が決め手で覆ったか」で、辿る
(function (_T, _rowOf, _D) {
  // need: どれかを発見すると、読める。 links: ゲームでの関連する発見。 q: 確認の問い(決め手は?)
  _D.MYTHS = [
    { id: "four", title: "四元素説(火・水・土・空気)", emoji: "🌍", period: "古代ギリシャ〜17世紀", need: ["fire", "water", "air", "earth"], links: ["fire", "water", "air", "earth", "oxygen", "water_compound"],
      theory: "万物は、火・水・土・空気の4つの元素が、さまざまな割合で、混ざってできている。(アリストテレス、紀元前4世紀)",
      why: "身のまわりの変化を、うまく分類できた。木が燃えると、火が出て(火)、煙が昇り(空気)、水がにじみ、灰(土)が残る。物には、熱い・冷たい・乾く・湿るという、性質があり、それらの組み合わせで、説明できた。",
      strong: "燃える、溶ける、蒸発する、固まる、といった日常の変化を、一通り、説明できた。約2000年、権威ある理論だった。",
      cracks: "『水』や『空気』を、さらに、分けられることが、後に分かった。また、『元素』は、実験で、確かめられていなかった。",
      turning: "1661年、ボイルが『懐疑的な化学者』で、実験で確かめられないものは、元素と呼べない、と主張した。1770〜80年代、空気が、酸素・窒素などの混合物であること、水が、水素と酸素の化合物であることが、実験で示された(プリーストリー、キャベンディッシュ、ラヴォアジエ)。",
      modern: "元素は、原子の種類(118種)。空気は混合物、水は、水素と酸素の化合物。火は、物質ではなく、燃焼という現象。",
      q: { text: "四元素説を、覆す決め手になった、実験は?", opts: ["水を電気で分解すると、水素と酸素が、得られた", "火を、強くしたら、土が、増えた", "空気を、冷やしたら、水になった"], ans: 0, why: "水が、2種類の気体からなる化合物だと、実験で示された。『水』は、元素ではなかった。" } },
    { id: "sulfur_mercury", title: "硫黄・水銀説(錬金術)", emoji: "⚗️", period: "8世紀〜17世紀", need: ["sm_theory", "cinnabar", "mercury"], links: ["sulfur", "mercury", "cinnabar", "gold", "sm_theory"],
      theory: "すべての金属は、『硫黄』(燃える性質)と、『水銀』(金属らしさ)から、できている。割合を変えれば、卑金属を、金に変えられる。(ジャービルに帰される、アラビアの錬金術)",
      why: "硫黄と水銀を、混ぜて熱すると、赤い辰砂(硫化水銀)ができる。逆に、辰砂を熱すると、水銀が得られる。金属が、より基本的な物質に、分けられ、組み合わせで、できるように見えた。",
      strong: "実際に、水銀と硫黄から、新しい物質(辰砂)が作れ、分解もできた。金属の、さまざまな性質を、説明する枠組みになった。",
      cracks: "どんなに、割合を変えても、鉛や銅から、金は、作れなかった。説が予言する、結果が、実験で、得られなかった。",
      turning: "17世紀以降、ボイルらが、『分けられない物質』を元素とする定義を示し、金属は、それぞれ、元素だと分かった(ラヴォアジエの元素表、1789年)。",
      modern: "水銀も、硫黄も、金も、それぞれ、別の元素。元素どうしは、化学反応では、変わらない。ただし、原子核の反応では、元素が変わる(放射性崩壊、核変換)。",
      q: { text: "『金属は、硫黄と水銀の混合物』という説が、成り立たないと分かった、理由は?", opts: ["どんな割合で混ぜても、金や銅や鉛ができなかった", "硫黄と水銀が、混ざらなかった", "辰砂が、できなかった"], ans: 0, why: "説の予言(割合しだいで、別の金属ができる)が、実験で、確かめられなかった。" } },
    { id: "phlogiston", title: "フロギストン説", emoji: "🕯️", period: "1700年代", need: ["combustion", "oxygen", "conservation"], links: ["oxygen", "hgo", "combustion", "conservation", "balance"],
      theory: "物が燃えるとき、可燃物から『フロギストン』という、燃える元素が、逃げ出す。金属を熱すると、フロギストンが、逃げて、灰(金属灰)になる。(シュタール、1700年代初め)",
      why: "燃えると、炎が上がり、何かが、出ていくように見える。木は、燃えて軽くなる。炭は、ほとんど、残らない。金属の灰に、炭を加えて熱すると、金属に戻る(炭が、フロギストンを与える、と説明できた)。",
      strong: "燃焼、金属の焼成、金属の製錬、呼吸、さびなど、多くの現象を、1つの原理で、統一的に、説明できた。",
      cracks: "金属を熱すると、灰は、元の金属より、重くなる。フロギストンが、逃げるなら、軽くなるはず。『フロギストンは、負の重さを持つ』と、説明を、付け足さざるを得なかった。",
      turning: "1774〜77年、ラヴォアジエは、密閉容器の中で、金属を熱し、天秤で、前後の質量を量った。全体の質量は、変わらず、空気の一部(酸素)が、金属と結びついて、重くなっていた。燃焼とは、物質が、酸素と、結びつくことだった。",
      modern: "燃焼は、物質が、酸素と、結びつく酸化反応。電子を失う変化として、より広く、定義されている(酸化還元反応)。",
      q: { text: "フロギストン説が、覆された、決め手は?", opts: ["密閉容器で、金属を熱して、前後の質量を、量った", "炎の色を、調べた", "木の灰を、集めた"], ans: 0, why: "定量的な測定。金属灰が、重くなる理由が、酸素と結びつくから、と分かった。" } },
    { id: "caloric", title: "熱素(カロリック)説", emoji: "🔥", period: "1700年代後半〜1840年代", need: ["energy_conservation", "exothermic", "boiling_point"], links: ["fire", "energy_conservation", "exothermic", "calorimeter"],
      theory: "熱は、『熱素』という、重さのない、流体で、熱い物から、冷たい物へ、流れる。熱素の総量は、保存される。(ラヴォアジエも、元素表に『熱素』を載せた)",
      why: "熱い物と冷たい物を、接触させると、温度が、均一になる。これは、何かが、移動したように見える。熱量計で、熱の出入りを量ると、保存される、ように見えた。",
      strong: "熱の伝わり方、比熱、潜熱(氷が融けるとき、吸収される熱)など、多くの測定結果を、うまく、説明できた。",
      cracks: "大砲の砲身を、削ると、いくらでも、熱が出てくる。熱素が、物質の中に、有限に含まれているなら、使い果たすはず。",
      turning: "1798年、ランフォードが、大砲の穴あけで、熱が出続けることに気づいた。のちに、ジュールが、羽根車を回して、水を温め、仕事と熱が、等価であることを、精密に測った(1840年代)。熱は、エネルギーの一形態だった。",
      modern: "熱は、物質の、分子の運動のエネルギー(の移動)。エネルギー保存の法則は、熱、仕事、化学エネルギーなどを、統一して扱う。",
      q: { text: "熱素説で、説明できなかった、観察は?", opts: ["砲身を削ると、熱が、出続ける", "熱い湯に、冷たい水を混ぜると、ぬるくなる", "氷が、融けるとき、熱を吸う"], ans: 0, why: "摩擦で、いくらでも、熱が生じるのは、熱が、物質に含まれる流体ではなく、運動のエネルギーだから。" } },
    { id: "vitalism", title: "生気論", emoji: "🌿", period: "18世紀〜1850年代", need: ["urea", "organic", "ammonium_cyanate"], links: ["urea", "ammonium_cyanate", "organic", "alcohol", "acetic_acid"],
      theory: "生物がつくる物質(有機物)は、『生命力(生気)』の働きで、できるもので、人間が、実験室で、作ることは、できない。(ベルセリウスらが、支持)",
      why: "有機物は、生物からしか、得られなかった。しかも、加熱すると、分解して、元に、戻せない。無機物とは、まったく違う、振る舞いをするように、見えた。",
      strong: "有機物と無機物の違いを、整理でき、有機物の分析を、進める、動機になった。",
      cracks: "自然には、有機物が、無機物から、できる現象が、まれに、あるかもしれない、という疑いが、あった。",
      turning: "1828年、ヴェーラーが、無機物のシアン酸アンモニウムから、尿素(有機物)を作った。のちに、コルベが酢酸を(1845年)、ベルテロが、多くの有機物を、無機物から、合成した。",
      modern: "有機化合物は、炭素を含む化合物。生物の体の外でも、合成できる。生命の働きは、化学反応で、説明できる(生化学)。",
      q: { text: "生気論に、打撃を与えた、ヴェーラーの実験は?", opts: ["無機物のシアン酸アンモニウムを熱して、尿素を得た", "尿を蒸発させて、尿素を得た", "酒を発酵させて、酢にした"], ans: 0, why: "生物を使わずに、有機物が、できた。有機物にも、特別な生命力は、要らない。" } },
    { id: "transmutation", title: "元素は、決して変わらない", emoji: "☢️", period: "1803年〜1902年", need: ["atom", "radioactivity", "periodic"], links: ["atom", "radioactivity", "radium", "polonium", "nucleus"],
      theory: "原子は、永久に、変わらない。ある元素が、別の元素に変わる、ことはない。(ドルトンの原子論。錬金術の批判として、化学の基本になった)",
      why: "化学反応では、原子の種類は、変わらない。錬金術師が、鉛を金に変えようとして、失敗し続けたことが、その証拠に、見えた。",
      strong: "化学反応の、質量関係(定比例の法則、倍数比例の法則)を、見事に説明し、化学を、定量的な科学にした。",
      cracks: "ウランやラジウムが、出し続ける、エネルギーの出所が、説明できなかった。",
      turning: "1902年、ラザフォードとソディは、放射性元素が、別の元素に、変わる(放射性崩壊)ことを示した。『錬金術のようだ!』とソディは叫んだ。のちに、人工的に、元素を変換する、核反応も、実現した。",
      modern: "化学反応では、元素は、変わらない。しかし、原子核の反応(放射性崩壊、核分裂、核融合、核変換)では、元素が、別の元素に、変わる。",
      q: { text: "『元素は、変わらない』という考えを、修正させた、発見は?", opts: ["放射性元素が、別の元素に、崩壊する", "金属が、酸化されて、重くなる", "鉱石から、金属が、取り出せる"], ans: 0, why: "放射性崩壊。原子核が、変わると、元素が変わる。化学反応の範囲では、依然として、成り立つ。" } },
    { id: "indivisible", title: "原子は、これ以上、分けられない", emoji: "⚛️", period: "古代〜1897年", need: ["atom", "electron"], links: ["atom", "electron", "vacuum_tube", "xray"],
      theory: "原子は、物質の、最小の粒で、内部のない、硬い球である。(ギリシャ語の『分けられない』が、語源。ドルトンの原子論でも、そう扱われた)",
      why: "原子論は、化学反応の質量関係を、うまく説明した。それ以上、細かく分ける実験は、できず、原子を、最小の単位と、考えるのが、自然だった。",
      strong: "元素ごとに、原子の質量が、決まっていて、化合物は、原子の決まった数の比、という、シンプルな考えで、多くの現象を、整理できた。",
      cracks: "陰極線、放射線、スペクトルなど、原子の内部に、構造がありそうな、現象が、次々と、見つかった。",
      turning: "1897年、J.J.トムソンが、陰極線の実験で、電子を発見した。電子は、すべての原子に共通で、水素原子の約1800分の1の質量しかない。原子は、内部構造を、持っていた。",
      modern: "原子は、原子核(陽子・中性子)と、電子からなる。陽子や中性子も、さらに、クォークからできている。",
      q: { text: "原子が、分けられるものだと、示した、最初の発見は?", opts: ["陰極線の正体である、電子の発見", "原子量の測定", "元素の周期表"], ans: 0, why: "電子。原子より、はるかに軽い粒子が、すべての原子から、取り出せた。" } },
    { id: "plum", title: "ぶどうパン模型", emoji: "🍇", period: "1904年〜1911年", need: ["electron", "radioactivity", "nucleus"], links: ["electron", "radioactivity", "nucleus"],
      theory: "原子は、正電荷の球(パン生地)の中に、電子(ぶどう)が、散らばっている。(J.J.トムソン、1904年)",
      why: "電子が、すべての原子に、含まれると分かった。原子全体は、電気的に中性なので、正電荷が、どこかに広がっている、と考えるのが、自然だった。",
      strong: "原子が、電子を出したり、受け取ったりして、イオンになる現象を、説明できた。",
      cracks: "この模型では、α粒子が、金箔を、通り抜けるとき、ほんのわずか、曲がる程度のはず。",
      turning: "1909年、ガイガーとマースデンが、α粒子を、金箔に当てると、ごくまれに(約8000個に1個)、大きく跳ね返ることを、見つけた。1911年、ラザフォードは、正電荷と質量が、ごく小さな中心(原子核)に、集中していると、結論した。",
      modern: "原子の中心に、原子核があり、その周りを、電子が、(量子力学的な)雲のように、取り巻いている。",
      q: { text: "ぶどうパン模型を、否定した、決め手は?", opts: ["α粒子が、金箔で、ごくまれに、大きく跳ね返った", "金箔が、薄かった", "電子が、見つかった"], ans: 0, why: "大きな跳ね返りは、重くて小さい、正電荷の核が、あると考えないと、説明できない。" } },
    { id: "no_molecule", title: "分子は、便利な仮説にすぎない", emoji: "🌀", period: "1800年代後半〜1908年", need: ["atom", "avogadro_law", "molecular_motion"], links: ["atom", "avogadro_law", "mole", "molecular_motion"],
      theory: "原子や分子は、計算に便利な、仮説にすぎず、実在するとは、限らない。物質は、エネルギーの、現れにすぎない。(オストワルトやマッハが、唱えた)",
      why: "当時、原子や分子は、直接、見えなかった。間接的な証拠しかなく、観察できないものを、実在と見なすのは、科学的でない、という考えが、強かった。",
      strong: "観察できる量(熱、エネルギー、化学量)だけで、熱力学や化学反応を、見事に、整理できた。",
      cracks: "原子論を認めると、ブラウン運動(粒がふらふら動く)が、分子の衝突で、説明できる。",
      turning: "1905年、アインシュタインが、ブラウン運動を、理論で予言した。1908年、ペランが、実験で測り、アボガドロ数を求めた。分子の実在が、確かめられ、オストワルトも、考えを改めた。",
      modern: "分子や原子は、実在する。走査型トンネル顕微鏡などで、1個ずつ、見ることもできる。",
      q: { text: "分子が、実在すると、確かめた、実験は?", opts: ["微粒子の、ブラウン運動の、定量的な測定", "気体の体積を、測った", "酸と塩基を、混ぜた"], ans: 0, why: "ブラウン運動の大きさから、アボガドロ数が、求まり、他の方法の値と、一致した。" } },
    { id: "spontaneous", title: "生物の、自然発生説", emoji: "🍷", period: "古代〜1860年代", need: ["microbe", "fermentation"], links: ["microbe", "fermentation", "cell", "wine"],
      theory: "腐った肉からウジが、泥から虫が、自然に、湧いて出る。微生物も、くさったものから、自然に、生まれる。",
      why: "放っておいた肉に、いつのまにか、ウジが湧く。煮た肉汁も、しばらくすると、濁って、微生物が現れる。『どこからも、来ていない』ように、見えた。",
      strong: "身近な、観察に合い、直感的に、納得しやすかった。顕微鏡で、微生物が見つかると、自然発生説が、再び、勢いを得た。",
      cracks: "ウジは、ハエの卵から、育つ(レディの実験、1668年)。微生物には、同様の、確かめが、難しかった。",
      turning: "1861年、パスツールは、首を白鳥のように曲げたフラスコに、肉汁を入れて、煮沸した。空気は入るが、微生物は、曲がった管に、引っかかる。何か月置いても、肉汁は、腐らなかった。首を折ると、すぐ腐った。",
      modern: "生物は、生物から、生まれる。微生物は、空気中にも、あらゆるところに、いる。殺菌・低温殺菌・無菌操作の基礎になった。",
      q: { text: "自然発生説を、否定した、パスツールの工夫は?", opts: ["首を曲げたフラスコで、空気は通すが、微生物は、通さない", "肉汁を、冷やした", "フラスコを、密閉して、空気を絶った"], ans: 0, why: "空気は入るが、微生物は、入れない。それでも、腐らなかったことが、微生物は、外から来ることを、示した。" } },
    { id: "acid_oxygen", title: "酸の本質は、酸素", emoji: "🧪", period: "1777年〜1810年", need: ["hcl", "chlorine", "oxygen"], links: ["hcl", "chlorine", "oxygen", "acid_base"],
      theory: "すべての酸は、酸素を含み、酸素が、酸性の原因である。(ラヴォアジエ。『酸素(oxygène)』は、ギリシャ語の『酸を作るもの』から)",
      why: "硫黄や、リンや、炭素を、燃やして、できる酸化物は、水に溶けて、酸になる。多くの酸が、酸素を、含んでいた。",
      strong: "硫酸、硝酸、リン酸など、当時知られていた、多くの酸を、説明できた。",
      cracks: "塩酸(塩化水素)は、酸なのに、酸素が、見つからなかった。当時、塩素は、酸素を含む化合物、と考えられていた。",
      turning: "1810年、デービーは、『酸素を含む、塩酸の酸化物』だと、思われていた物質から、酸素を取り去ろうと、あらゆる方法を試したが、できなかった。結論は、塩素は、単体の元素で、塩酸は、水素と塩素の化合物。酸を作るのは、酸素ではなく、水素だった。",
      modern: "酸は、水に溶けて、水素イオン(H⁺)を出す物質(アレニウス)。のちに、プロトン(H⁺)を、与える物質(ブレンステッド)、電子対を受け取る物質(ルイス)と、拡張された。",
      q: { text: "『酸は、酸素を含む』という説に、反する、物質は?", opts: ["塩酸(HCl)", "硫酸(H₂SO₄)", "硝酸(HNO₃)"], ans: 0, why: "塩酸は、水素と塩素の化合物で、酸素を含まないのに、強い酸。" } },
    { id: "galvani", title: "動物電気 vs 金属の電気", emoji: "🐸", period: "1780年代〜1800年", need: ["battery", "galvanic_cell"], links: ["battery", "galvanic_cell", "electrolysis", "electrode"],
      theory: "ガルヴァーニ: カエルの足の筋肉が、金属に触れて、けいれんするのは、動物の体内に、電気(動物電気)があるから。 / ボルタ: 電気の源は、異なる金属の、接触である。",
      why: "ガルヴァーニは、金属のメスで、カエルの脚の神経に触れると、脚が、跳ねることを見つけた。生き物に、電気的な力が、宿っている、と考えた。ボルタは、金属の種類が、関係することに、注目した。",
      strong: "どちらも、実験事実に基づく、論争だった。",
      cracks: "ガルヴァーニの説では、同じ金属では、動かない理由が、説明しにくい。ボルタの説は、動物の電気を、全否定していた。",
      turning: "1800年、ボルタは、カエルを使わず、銀と亜鉛の板を、塩水で湿らせた布を挟んで、重ねた『ボルタ電堆』で、電流を得た。金属と電解液の化学反応が、電気を作ると、分かった。のちに、神経や筋肉の電気も、実在すると、分かった(両者が、一部、正しかった)。",
      modern: "電池は、化学反応のエネルギーを、電気に変える。神経・筋肉の電気信号も、実在する(イオンの移動による)。",
      q: { text: "ボルタが、動物電気説に、対抗して、作った装置は?", opts: ["異なる金属と、塩水で作った、電池(ボルタ電堆)", "カエルを、使った実験装置", "電気を貯める、びん"], ans: 0, why: "カエルを使わずに、電流を得たので、電気の源が、金属と電解液の組み合わせだと、示せた。" } },
    { id: "proust", title: "化合物の組成は、連続的に変わる", emoji: "⚖️", period: "1799年〜1808年", need: ["atom", "conservation", "stoichiometry"], links: ["atom", "conservation", "stoichiometry", "avogadro_law"],
      theory: "化合物の組成は、作り方によって、連続的に、変わりうる。(ベルトレの主張。反応物の量しだいで、組成が、変わると考えた)",
      why: "溶液や合金は、混ぜる割合しだいで、組成が、連続的に変わる。同じように、化合物も、そうだと、考えるのが自然だった。",
      strong: "混合物や、溶液の性質を、うまく、説明できた。",
      cracks: "ある種の化合物(たとえば、酸化銅や、硫化鉄)を、どんな方法で作っても、組成が、同じではないか、という疑いが、あった。",
      turning: "プルーストは、10年近く、論争した末、化合物の組成は、作り方によらず、一定であること(定比例の法則、1799年)を、精密な分析で、示した。ドルトンの原子論(1803年)が、その説明を与えた。",
      modern: "化合物は、決まった組成(定比例の法則)をもつ。ただし、一部の固体(非化学量論的化合物)では、組成が、わずかに、変わりうる。",
      q: { text: "プルーストが、示したことは?", opts: ["化合物の組成は、作り方によらず、一定", "化合物の組成は、温度で、連続的に変わる", "化合物は、混合物と同じ"], ans: 0, why: "定比例の法則。原子の数の比が、決まっているから。" } },
    { id: "beriberi", title: "脚気は、細菌が、原因", emoji: "🌾", period: "1880年代〜1910年", need: ["thiamine", "microbe"], links: ["thiamine", "microbe", "penicillin", "msg"],
      theory: "脚気は、細菌による伝染病である。(当時の、多くの医学者が、そう考えた)",
      why: "パスツールとコッホの成功で、多くの病気が、細菌で説明できるようになった。脚気も、そのうち、病原菌が、見つかるだろう、と期待された。",
      strong: "感染症の、研究が進み、予防法(衛生)が、広がった。",
      cracks: "白米中心の食事をする人や、軍の、船や兵営に多く、細菌の感染では、説明しにくかった。海軍が、食事を、変えただけで、脚気が、激減した。",
      turning: "1910年、鈴木梅太郎が、米ぬかから、脚気を防ぐ物質(オリザニン)を、取り出した。細菌ではなく、必須の微量栄養素(ビタミンB1)の、不足が、原因だった。",
      modern: "ビタミンは、体内で作れないが、微量が、必要な栄養素。欠乏症(脚気、壊血病、くる病)がある。",
      q: { text: "脚気が、細菌の感染ではない、と分かる手がかりは?", opts: ["白米を、玄米や麦飯に変えると、患者が、減った", "患者から、細菌が、見つかった", "ワクチンが、効いた"], ans: 0, why: "食事の変更で、病気が、防げた。栄養の不足が、原因だった。" } },
    { id: "oxidation_only", title: "酸化とは、酸素と結びつくこと", emoji: "🔥", period: "1777年〜20世紀", need: ["redox", "electron_transfer", "oxidation"], links: ["oxidation", "reduction", "redox", "electron_transfer", "half_reaction"],
      theory: "酸化とは、物質が、酸素と、結びつくこと。還元とは、酸素を、失うこと。(ラヴォアジエ以来の、定義)",
      why: "燃焼や、金属のさびは、酸素との結合。製錬は、酸素を、奪う変化。この定義で、金属の製錬や、燃焼が、よく説明できた。",
      strong: "金属の酸化と還元(さびと製錬)を、筋道立てて、整理できた。",
      cracks: "水素を失う変化(エタノールがアセトアルデヒドになる)や、酸素が、関係しない反応(ナトリウムと塩素が結合して、塩化ナトリウムになる)も、酸化と、同じ性質を、示した。",
      turning: "電子の発見(1897年)と、原子の構造の解明で、酸化とは、電子を失うこと、還元とは、電子を、受け取ることと、定義が、広がった(酸化数)。酸素が関わらない反応も、同じ枠組みで、扱える。",
      modern: "酸化は、電子を失うこと(酸化数が増えること)、還元は、電子を、得ること(酸化数が減ること)。酸素や水素の、やりとりは、その、特別な場合。",
      q: { text: "ナトリウムが塩素と反応して、塩化ナトリウムになる反応は、酸化還元反応か?", opts: ["酸化還元反応(ナトリウムが電子を失い、塩素が電子を得る)", "酸化還元ではない(酸素が、関係しないから)", "酸素がある場合にだけ、酸化還元になる"], ans: 0, why: "電子の移動で、定義すると、酸素が関わらなくても、酸化還元反応と言える。" } },
  ];
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- elements_myth2.js ---- */
// 誤概念カードの、判定チャレンジ: 観察事実を、見て、「昔の説で、うまく説明できるか」を、判定する
(function (_T, _rowOf, _D) {
  // old: true = 昔の説でも、自然に説明できる / false = 昔の説では、説明が苦しい(新しい考えが、必要)
  const O = {
    four: [
      { text: "木を燃やすと、炎が出て、煙が昇り、灰が残る。", old: true, why: "火(炎)・空気(煙)・土(灰)に、分かれたと、説明できる。四元素説が、もっともらしく見えた、理由の1つ。" },
      { text: "湿った土を、日なたに置くと、乾く。", old: true, why: "水が、抜けて、土だけが残ったと、説明できる。" },
      { text: "水に電流を流すと、水素と酸素の、2種類の気体が出る。", old: false, why: "水は、元素ではなく、水素と酸素の化合物だった。『水』を、これ以上、分けられない元素とする、四元素説と合わない。" },
      { text: "密閉したガラスの鐘の中で、ろうそくが消えたあとも、空気は残っていたが、もう燃えなかった。", old: false, why: "空気は、1種類の元素ではなく、燃焼を助ける気体(酸素)と、助けない気体(窒素など)の、混合物だった。" },
    ],
    sulfur_mercury: [
      { text: "水銀と硫黄を、混ぜて熱すると、赤い辰砂ができる。", old: true, why: "水銀と硫黄から、新しい物質が作れる。説の、予言どおりに見える現象だった。" },
      { text: "辰砂を熱すると、水銀が、得られる。", old: true, why: "金属の水銀が、基本の原理に、戻ったように見える。" },
      { text: "どんな割合で、混ぜても、鉛や銅から、金は作れなかった。", old: false, why: "割合しだいで、金属が変わるなら、金も、作れるはず。実験が、説の予言に、反する。" },
      { text: "金属の銅や鉄を、いくら調べても、さらに、水銀と硫黄に、分けられなかった。", old: false, why: "金属が、硫黄と水銀から、できているなら、取り出せるはず。金属は、それぞれ、元素だった。" },
    ],
    phlogiston: [
      { text: "木を燃やすと、軽くなって、灰が残る。", old: true, why: "フロギストンが、逃げたので軽くなった、と説明できる。" },
      { text: "金属を熱すると、ぼろぼろの灰(金属灰)になる。", old: true, why: "金属から、フロギストンが、逃げて、灰が残る、と説明できる。" },
      { text: "密閉した容器の中で、金属を熱すると、途中で、燃焼が止まる。", old: true, why: "容器の中の空気が、フロギストンで、飽和したため、と説明できた(のちに、酸素が、使い尽くされたためと分かった)。" },
      { text: "金属を熱すると、灰は、元の金属より、重くなる。", old: false, why: "フロギストンが、逃げるなら、軽くなるはず。『負の重さ』という、無理な付け足しが、必要になる。" },
      { text: "密閉した容器で金属を熱したあと、全体の質量は変わらず、栓を開けると、空気が入り込んだ。", old: false, why: "空気の一部が、金属と結びついた。フロギストンが、外へ出たのなら、説明できない。" },
    ],
    caloric: [
      { text: "熱い湯と、冷たい水を混ぜると、ぬるくなる。", old: true, why: "熱素が、熱い方から、冷たい方へ、流れて、均一になった、と説明できる。" },
      { text: "氷を融かすには、温度が上がらなくても、熱を、与え続ける必要がある(潜熱)。", old: true, why: "熱素が、水の中に、結合して、隠れたため、と説明できた。" },
      { text: "大砲の砲身を、削り続けると、熱が、いくらでも出る。", old: false, why: "熱素が、物質に含まれる、有限の量なら、使い果たすはず。熱は、運動(仕事)から、生まれていた。" },
      { text: "羽根車で、水をかき混ぜる仕事をすると、仕事の量に比例して、水温が上がる。", old: false, why: "仕事と熱が、一定の比で、変換される(熱の仕事当量)。熱は、エネルギーの一形態だった。" },
    ],
    vitalism: [
      { text: "砂糖の溶液に、酵母を加えると、発酵して、アルコールができる。", old: true, why: "生物(酵母)の働きによる、変化として、生気論と、矛盾しない。" },
      { text: "尿素は、尿から、取り出された有機物である。", old: true, why: "生物の体から、得られた有機物。生気論と、矛盾しない。" },
      { text: "無機物のシアン酸アンモニウムを、熱すると、尿素ができた。", old: false, why: "生物を使わずに、有機物ができた。生気論の、核心(人間には、作れない)が、崩れた。" },
      { text: "炭素・水素・酸素などの、単体から、酢酸が、合成された(コルベ、1845年)。", old: false, why: "無機物だけから、有機物を作れる。有機物にも、特別な『生命力』は、要らない。" },
    ],
    transmutation: [
      { text: "炭と酸素から、二酸化炭素ができ、炭素が、回収できる。", old: true, why: "化学反応では、原子の種類は変わらない。この考えと、矛盾しない。" },
      { text: "どんな化学反応を、行っても、鉛が、金に変わることは、なかった。", old: true, why: "化学反応では、元素は、変わらない。錬金術の失敗は、その証拠に見えた。" },
      { text: "ラジウムは、放射線を出して、ラドンという、別の元素に変わる。", old: false, why: "原子核が、変わると、元素が変わる(放射性崩壊)。『元素は変わらない』は、化学反応の範囲でしか、成り立たなかった。" },
      { text: "ウランは、放射線を出しながら、段階的に、鉛にまで、変わっていく。", old: false, why: "崩壊系列。元素が、次々と、別の元素に、変わる。" },
    ],
    indivisible: [
      { text: "化合物は、決まった原子の数の、比でできている(水はH₂O)。", old: true, why: "原子を、最小の粒と考える、原子論の、成功例。" },
      { text: "元素ごとに、原子の質量が決まっている。", old: true, why: "原子論が、うまく説明した、質量関係。" },
      { text: "陰極線は、磁石で曲がり、負の電気を帯びた粒子の流れだった。", old: false, why: "原子より、はるかに軽い粒子(電子)が、取り出せた。原子は、分けられた。" },
      { text: "どんな金属から出る陰極線も、同じ性質の粒子だった。", old: false, why: "電子は、すべての原子に、共通の構成要素。原子には、内部構造がある。" },
    ],
    plum: [
      { text: "原子は、全体として、電気的に中性である。", old: true, why: "正電荷の球の中に、負電荷の電子が、散らばっていると、釣り合いが、取れる。" },
      { text: "原子は、電子を、失ったり、得たりして、イオンになる。", old: true, why: "表面に近い電子が、出入りすると、説明できる。" },
      { text: "α粒子の、ほとんどは、金箔を、わずかに曲がるだけで、通り抜けた。", old: true, why: "正電荷が、広がっていれば、α粒子は、大きく曲げられない。ぶどうパン模型の、予測と一致する。" },
      { text: "α粒子が、ごくまれに(約8000個に1個)、90°以上、跳ね返った。", old: false, why: "広がった正電荷では、大きな力が、生じない。重くて小さい、核が、必要。ラザフォードの、決め手になった。" },
    ],
    no_molecule: [
      { text: "気体の体積と圧力の関係(ボイルの法則)は、巨視的な測定だけで、整理できる。", old: true, why: "分子を、仮定しなくても、法則として、使える。だから、『分子は、仮説』と、言えた。" },
      { text: "熱は、エネルギーの移動として、熱力学で、扱える。", old: true, why: "原子や分子を、考えなくても、熱力学の法則は、成り立つ。" },
      { text: "花粉の粒が、水の中で、不規則に、ふるえ続ける。", old: false, why: "目に見えない水の分子が、絶えず、衝突している、と考えると、自然に説明できる。" },
      { text: "微粒子の動きの大きさが、時間と温度から、予言どおりに、求められた(アインシュタイン、ペラン)。", old: false, why: "分子の実在を、前提にした理論の予言が、定量的に、的中した。" },
    ],
    spontaneous: [
      { text: "放置した肉に、いつのまにか、ウジが、湧いた。", old: true, why: "どこからも、来ていないように見えるので、自然に、発生したと、考えやすかった。" },
      { text: "肉を、布で覆って、ハエを近づけないと、ウジが湧かない(レディ、1668年)。", old: false, why: "ウジは、ハエの卵から、育つ。自然発生では、ない。" },
      { text: "白鳥の首のフラスコの中の、肉汁は、空気に触れても、何か月も、腐らなかった。", old: false, why: "微生物は、空気中のちりに付いて、入ってくる。曲がった管で、止まれば、腐らない。" },
      { text: "白鳥の首を、折ると、肉汁が、すぐに、濁った。", old: false, why: "外から、微生物が、入ったため。自然発生なら、首の形に、関係なく、腐るはず。" },
    ],
    acid_oxygen: [
      { text: "硫黄を燃やして、できた気体を、水に溶かすと、酸性になる。", old: true, why: "硫黄の酸化物(酸素を含む)が、酸を作る。説と、合う。" },
      { text: "リンを燃やして、できた白い煙を、水に溶かすと、酸性になる。", old: true, why: "リンの酸化物(酸素を含む)が、酸を作る。説と、合う。" },
      { text: "塩酸(塩化水素)は、強い酸なのに、酸素を含んでいない。", old: false, why: "酸を作るのは、酸素ではなく、水素。デービーが、塩素が元素であることを、示した(1810年)。" },
      { text: "硫化水素(H₂S)の水溶液も、酸性を示す。酸素は、含まない。", old: false, why: "酸素を含まなくても、酸になる。酸性の共通点は、水素。" },
    ],
    galvani: [
      { text: "カエルの足を、2種類の金属で、つなぐと、足が、けいれんする。", old: true, why: "動物の体の中の『動物電気』が、流れた、と説明できる(ガルヴァーニの考え)。" },
      { text: "神経や筋肉には、実際に、微弱な電気信号が、流れている(のちに、確認された)。", old: true, why: "動物電気は、実在する。ガルヴァーニは、半分、正しかった。" },
      { text: "同じ金属だけで、つなぐと、けいれんが、起きにくい。", old: false, why: "動物電気が、原因なら、金属の種類は、関係ないはず。金属の組み合わせが、重要だった。" },
      { text: "カエルを使わず、銀と亜鉛の板と、塩水で湿らせた布を重ねるだけで、電流が得られた。", old: false, why: "電気の源は、金属と電解液の、化学反応。ボルタ電堆の、発明。" },
    ],
    proust: [
      { text: "銅と錫の合金は、混ぜる割合を、連続的に、変えられる。", old: true, why: "合金や溶液のように、割合が、連続的に変わるものも、ある。化合物も、同じと、考えた。" },
      { text: "食塩水の濃さは、連続的に、変えられる。", old: true, why: "溶液は、混合物。組成が、連続的に変わる。" },
      { text: "酸化銅を、どんな方法で作っても、銅と酸素の質量比は、いつも同じだった。", old: false, why: "化合物の組成は、作り方によらず、一定(定比例の法則)。連続的に変わる、という説と合わない。" },
      { text: "天然の炭酸銅と、人工の炭酸銅は、組成が同じだった。", old: false, why: "同じ化合物は、由来によらず、同じ組成をもつ。" },
    ],
    beriberi: [
      { text: "多くの感染症では、患者から、顕微鏡で、細菌が見つかる。", old: true, why: "細菌説は、多くの病気を、うまく説明した。脚気も、そうだろうと期待された。" },
      { text: "海軍が、白米中心の食事を、麦飯などに変えると、脚気が、激減した(高木兼寛)。", old: false, why: "食事を変えるだけで、防げた。細菌の感染では、説明しにくい。栄養の問題。" },
      { text: "ぬかを取り除いた白米だけを、食べさせた鶏に、脚気に似た症状が、出た(エイクマン)。", old: false, why: "食べ物の中の、必須の成分(ビタミンB1)が、不足したため。" },
      { text: "患者を、隔離しても、脚気は、なくならなかった。", old: false, why: "感染症なら、隔離で、減るはず。食事が、原因だった。" },
    ],
    oxidation_only: [
      { text: "鉄が、湿った空気中で、錆びて、重くなる。", old: true, why: "酸素と、結びついたので、酸化と呼べる。" },
      { text: "酸化銅を、水素の気流で熱すると、銅が戻る。", old: true, why: "酸化銅から、酸素が奪われた。還元の、典型例。" },
      { text: "ナトリウムが、塩素中で燃えて、塩化ナトリウムができる。", old: false, why: "酸素が、関わらないのに、酸化還元(電子の移動)の性質を示す。定義の拡張が、必要になった。" },
      { text: "亜鉛が、硫酸銅の溶液の、銅イオンを置き換えて、銅が析出する。", old: false, why: "酸素が、関係しない、電子の移動。『酸素と結びつく』だけでは、説明しきれない。" },
    ],
  };
  _D.MYTHS.forEach((m) => { if (O[m.id]) m.obs = O[m.id]; });
})(...(typeof module !== "undefined" ? (() => { const h = require("./elements_extra.js"); return [h._T, h._rowOf, h._D]; })() : [_T, _rowOf, _D]));

;
/* ---- i18n_apply.js ---- */
// 英語のとき、ゲームのデータ(アイテム名・説明・レシピの文・技術・時代・元素名)を、英語に置き換える。
// 全てのデータファイルの後、UI のファイルの前に読み込む。日本語のときは、何もしない。
//   - アイテム: I18N.items[id] = [名前, 説明]  /  レシピ: I18N.recipes[キー] = 文  /  技術: I18N.techs[id] = [名前, 説明]
//   - 由来(note)は、年代の判定(historyui)が日本語の原文を使うので、ここでは置き換えず、表示のときに I18N.tr で訳す
//   - 訳が無い項目は、日本語のまま(未訳でも動く)
(function () {
  const I = window.I18N;
  if (!I || I.lang !== "en" || typeof DATA === "undefined") return;
  const D = DATA;
  const keyOf = (ids) => [...ids].sort().join("+");
  const set = (row, i, v) => { if (v != null && v !== "") row[i] = v; };

  // 元素: 記号で、英語名を当てる(アイテム名・周期表)
  const EL = I.elNames || {};
  D.ITEM_ROWS.forEach((r) => { if (r[3] === "element" && r[7] && EL[r[7]]) r[1] = EL[r[7]]; });
  if (typeof PERIODIC !== "undefined") PERIODIC.forEach((e) => { if (EL[e[1]]) e[2] = EL[e[1]]; });
  if (typeof PERIODIC_CAT_NAME !== "undefined") Object.keys(PERIODIC_CAT_NAME).forEach((k) => { PERIODIC_CAT_NAME[k] = I.tr(PERIODIC_CAT_NAME[k]); });
  if (typeof PREDICTED !== "undefined") Object.keys(PREDICTED).forEach((k) => { PREDICTED[k] = I.tr(PREDICTED[k]); });

  // アイテムの名前・説明
  const IT = I.items || {};
  D.ITEM_ROWS.forEach((r) => { const t = IT[r[0]]; if (t) { set(r, 1, t[0]); set(r, 5, t[1]); } });

  // レシピの文(発見したときの物語)
  const RC = I.recipes || {};
  D.RECIPE_ROWS.forEach((r) => { const t = RC[keyOf(r[0])]; if (t) r[2] = t; if (typeof r[5] === "string") r[5] = I.tr(r[5]); });

  // 「なぜ起こるのか」(WHY: レシピの鍵 → 文) / 用途(USES: アイテムid → 文)
  const WH = I.why || {};
  if (D.WHY) Object.keys(D.WHY).forEach((k) => { if (WH[k]) D.WHY[k] = WH[k]; });
  const US = I.uses || {};
  if (D.USES) Object.keys(D.USES).forEach((k) => { if (US[k]) D.USES[k] = US[k]; });

  // 誤概念カード(MYTHS)・追体験の課題(REPLAYS): id ごとに、訳の入れ物を、同じ形で重ねる(文字列だけを置き換える)
  const deep = (t, src) => {
    if (typeof src === "string") return src;
    if (Array.isArray(src)) { src.forEach((x, i) => { if (x !== undefined && x !== null) t[i] = typeof t[i] === "object" && t[i] ? deep(t[i], x) : deep(null, x); }); return t; }
    if (src && typeof src === "object") { Object.keys(src).forEach((k) => { t[k] = typeof t[k] === "object" && t[k] ? deep(t[k], src[k]) : deep(null, src[k]); }); return t; }
    return t;
  };
  [["MYTHS", I.myths], ["REPLAYS", I.replays], ["EPISODES", I.episodes]].forEach(([k, tr]) => { if (D[k] && tr) D[k].forEach((m) => { if (tr[m.id]) deep(m, tr[m.id]); }); });
  // 時代別の用途(ERA_USES: アイテムid → [第1期, 第2期, 第3期, 第4期]の文)。ある期だけ訳したいときは、他を null にする
  if (D.ERA_USES && I.eraUses) Object.keys(I.eraUses).forEach((k) => { if (D.ERA_USES[k]) deep(D.ERA_USES[k], I.eraUses[k]); });
  // 歴史の人物(PEOPLE): key(由来の名前との照合に使う日本語)は、そのまま。表示する項目だけを、key ごとに訳す
  if (D.PEOPLE && I.people) D.PEOPLE.forEach((m) => { if (I.people[m.key]) deep(m, I.people[m.key]); });

  // 技術
  const TC = I.techs || {};
  D.TECHS.forEach((t) => { const x = TC[t.id]; if (x) { if (x[0]) t.name = x[0]; if (x[1]) t.desc = x[1]; } });

  // 時代・温度の段階
  D.ERAS.forEach((e) => { if (e) { e.name = I.tr(e.name); e.sub = I.tr(e.sub); } });
  D.TEMPS.forEach((t) => { if (t) { t.name = I.tr(t.name); t.c = I.tr(t.c); } });

  // データの表: 値の文字列を、辞書で置き換える(キー名・数値・記号は、そのまま)。ロジックに使う語を含む表は、ここに入れない
  const TABLES = ["HAZ_KINDS", "COOL_NAME", "EQUIP_LINES", "EQUIP_WHY", "BONDS", "SOURCES", "ELECTRODE_LABEL", "SPECIES", "LAB_LV", "PLANT_LV", "INSURANCE", "STOCK", "PATENT", "STAFF", "SECTORS", "EVENTS", "MEMBERS", "IND_TECHS", "KNOW_FX", "DIST", "FAMILIES", "EQUILIBRIA", "KINETICS", "SOLUB", "GAS_SOL", "WEAK_ACIDS", "DECAY", "IONIZE", "ION_INFO", "SOLUBILITY", "EQUATIONS", "YIELDS", "MOLS", "EXTRACTS", "REPLAY", "FORMULAS", "PROJECTS", "HALL", "FUND"];
  const seen = new Set();
  const walkT = (v) => {
    if (!v || typeof v !== "object" || seen.has(v)) return; seen.add(v);
    Object.keys(v).forEach((k) => { const x = v[k]; if (typeof x === "string") v[k] = I.tr(x); else walkT(x); });
  };
  TABLES.forEach((k) => { if (D[k]) walkT(D[k]); });

  // 由来(note)の訳は、表示のときに I18N.note() で引く(i18n_en_notes.js)
})();

;
/* ---- fx.js ---- */
// 効果音(Web Audio による合成)と演出(粒子・画面の揺れ・バナー・振動)
(function () {
  "use strict";
  const KEY = "eod_fx";
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const S = { sound: true, vol: 0.6, haptic: true, visual: !reduce };
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  // ---------------- 音 ----------------
  const A = { ctx: null, master: null, noise: null, echo: null };
  function ensure() {
    if (!S.sound) return false;
    try {
      if (!A.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
        A.ctx = new AC(); A.master = A.ctx.createGain(); A.master.gain.value = S.vol;
        const comp = A.ctx.createDynamicsCompressor(); A.master.connect(comp); comp.connect(A.ctx.destination);
        const len = A.ctx.sampleRate * 1.5, b = A.ctx.createBuffer(1, len, A.ctx.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        A.noise = b;
        // 余韻(エコー)
        const dl = A.ctx.createDelay(1); dl.delayTime.value = 0.17; const fb = A.ctx.createGain(); fb.gain.value = 0.33; const wet = A.ctx.createGain(); wet.gain.value = 0.5;
        A.echo = A.ctx.createGain(); A.echo.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(A.master);
      }
      if (A.ctx.state === "suspended") A.ctx.resume();
      A.master.gain.value = S.vol;
      return true;
    } catch (e) { return false; }
  }
  function tone(f, dur, o) {
    o = o || {}; const c = A.ctx, t0 = c.currentTime + (o.delay || 0);
    const osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type || "sine"; osc.frequency.setValueAtTime(f, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(o.gain || 0.15, t0 + (o.attack || 0.01)); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(A.master); if (o.echo) g.connect(A.echo);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }
  function noise(dur, o) {
    o = o || {}; const c = A.ctx, t0 = c.currentTime + (o.delay || 0);
    const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = A.noise; src.loop = true; f.type = o.type || "lowpass"; f.frequency.setValueAtTime(o.f0 || 1000, t0); f.Q.value = o.q || 0.7;
    if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(o.gain || 0.15, t0 + (o.attack || 0.01)); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(A.master); src.start(t0, Math.random()); src.stop(t0 + dur + 0.05);
  }
  const SCALE = { material: [523, 659, 784], compound: [587, 740, 880], tool: [392, 523, 659], element: [784, 988, 1175, 1568], concept: [523, 587, 659, 784, 880, 1047] };
  const SND = {
    tap() { tone(720, 0.05, { type: "triangle", gain: 0.06 }); },
    add() { tone(520, 0.08, { type: "triangle", gain: 0.11, to: 780 }); },
    remove() { tone(430, 0.09, { type: "triangle", gain: 0.09, to: 250 }); },
    tick() { tone(900, 0.03, { type: "square", gain: 0.035 }); },
    tab() { noise(0.18, { type: "bandpass", f0: 400, f1: 2600, gain: 0.07 }); },
    run(o) { // ぶくぶく泡
      for (let i = 0; i < 9; i++) tone(260 + Math.random() * 520, 0.09, { gain: 0.06, delay: i * 0.095 + Math.random() * 0.04, to: 500 + Math.random() * 600 });
      noise(0.85, { type: "lowpass", f0: 500, f1: 200, gain: 0.05 });
      if (o && o.fire) for (let i = 0; i < 14; i++) noise(0.04, { type: "highpass", f0: 3000, gain: 0.07, delay: Math.random() * 0.85 });
      if (o && o.elec) for (let i = 0; i < 6; i++) tone(90 + Math.random() * 60, 0.06, { type: "sawtooth", gain: 0.05, delay: Math.random() * 0.8, to: 400 });
    },
    discover(types, n) {
      const order = ["concept", "element", "tool", "compound", "material"], top = order.find((t) => types.includes(t)) || "material", notes = SCALE[top];
      const total = Math.min(notes.length + Math.max(0, types.length - 1), 8);
      for (let i = 0; i < total; i++) tone(notes[i % notes.length] * (i >= notes.length ? 2 : 1), 0.38, { type: top === "tool" ? "square" : top === "concept" ? "sine" : "triangle", gain: top === "tool" ? 0.07 : 0.15, delay: i * 0.085, echo: top === "concept" || top === "element" });
      if (top === "tool") { noise(0.15, { type: "bandpass", f0: 2200, gain: 0.1 }); tone(330, 0.4, { type: "square", gain: 0.05 }); }
      if (top === "element") for (let i = 0; i < 4; i++) tone(2100 + Math.random() * 1500, 0.12, { gain: 0.05, delay: 0.3 + i * 0.07 });
    },
    known() { tone(520, 0.1, { gain: 0.08 }); tone(520, 0.1, { gain: 0.06, delay: 0.12 }); },
    near() { tone(330, 0.25, { type: "triangle", gain: 0.09, to: 520 }); tone(520, 0.18, { type: "triangle", gain: 0.07, delay: 0.22, to: 600 }); },
    fail() { tone(300, 0.18, { type: "triangle", gain: 0.1, to: 200 }); tone(210, 0.28, { type: "triangle", gain: 0.1, delay: 0.16, to: 130 }); },
    accident(sev) {
      const s = sev || 2;
      noise(0.35 + s * 0.3, { type: "lowpass", f0: 2400, f1: 70, gain: 0.32 + s * 0.08 });
      tone(70, 0.5 + s * 0.2, { gain: 0.35, to: 28 });
      if (s >= 2) tone(900, 0.2, { type: "sawtooth", gain: 0.06, to: 150, delay: 0.05 });
      if (s >= 3) { noise(0.5, { type: "highpass", f0: 1500, gain: 0.12, delay: 0.25 }); tone(45, 0.9, { gain: 0.3, to: 22, delay: 0.15 }); }
    },
    ding() { tone(988, 0.3, { gain: 0.13, echo: true }); tone(1319, 0.45, { gain: 0.13, delay: 0.12, echo: true }); },
    sparkle() { [1568, 1976, 2349, 2637].forEach((f, i) => tone(f, 0.2, { gain: 0.06, delay: i * 0.06, echo: true })); },
    era() { [[262, 330, 392], [294, 370, 440], [330, 415, 494], [392, 494, 587]].forEach((ch, k) => ch.forEach((f) => tone(f, 0.55, { type: "sawtooth", gain: 0.045, delay: k * 0.22, attack: 0.04, echo: true }))); },
    tech() { noise(0.12, { type: "bandpass", f0: 1800, gain: 0.14 }); tone(220, 0.3, { type: "square", gain: 0.06 }); tone(440, 0.5, { gain: 0.1, delay: 0.14, to: 660, echo: true }); },
    collect() { tone(660, 0.12, { type: "triangle", gain: 0.1 }); tone(880, 0.25, { type: "triangle", gain: 0.1, delay: 0.1, echo: true }); },
    build() { tone(392, 0.15, { gain: 0.1 }); tone(587, 0.2, { gain: 0.1, delay: 0.1 }); noise(0.12, { type: "highpass", f0: 4000, gain: 0.06, delay: 0.25 }); },
    repair() { for (let i = 0; i < 3; i++) { noise(0.05, { type: "bandpass", f0: 1500, gain: 0.1, delay: i * 0.11 }); tone(260, 0.06, { type: "square", gain: 0.05, delay: i * 0.11 }); } },
    phase() { for (let i = 0; i < 7; i++) tone(1400 + Math.random() * 1400, 0.06, { gain: 0.04, delay: i * 0.05 }); noise(0.4, { type: "bandpass", f0: 1200, gain: 0.05 }); },
    coin() { tone(1319, 0.08, { type: "square", gain: 0.05 }); tone(1760, 0.18, { type: "square", gain: 0.05, delay: 0.07 }); },
    down() { tone(330, 0.2, { type: "triangle", gain: 0.08, to: 180 }); },
  };
  function play(name, a, b) { if (!S.sound || !ensure()) return; try { SND[name] && SND[name](a, b); } catch (e) {} }
  const vib = (p) => { if (S.haptic && navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} } };

  // ---------------- 演出(粒子) ----------------
  let cv = null, g2 = null, parts = [], raf = null;
  function canvas() {
    if (cv) return true;
    cv = document.createElement("canvas"); cv.id = "fxCanvas"; document.body.appendChild(cv); g2 = cv.getContext("2d");
    const rs = () => { cv.width = innerWidth; cv.height = innerHeight; }; rs(); addEventListener("resize", rs);
    return true;
  }
  function emit(n, x, y, o) {
    if (!S.visual) return; canvas();
    for (let i = 0; i < n; i++) {
      const a = (o.angle !== undefined ? o.angle : Math.random() * Math.PI * 2) + (Math.random() - 0.5) * (o.spread || 6.28), sp = (o.speed || 4) * (0.4 + Math.random() * 0.9);
      parts.push({ x: x + (Math.random() - 0.5) * (o.jx || 0), y: y + (Math.random() - 0.5) * (o.jy || 0), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: (o.life || 60) * (0.6 + Math.random() * 0.7), size: (o.size || 5) * (0.5 + Math.random()), g: o.g === undefined ? 0.12 : o.g, color: o.colors[Math.floor(Math.random() * o.colors.length)], shape: o.shape || "rect", rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3 });
    }
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function loop() {
    g2.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter((p) => p.life < p.max && p.y < cv.height + 40);
    parts.forEach((p) => {
      p.life++; p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.rot += p.vr;
      const a = Math.max(0, 1 - p.life / p.max); g2.globalAlpha = a; g2.fillStyle = p.color; g2.strokeStyle = p.color;
      if (p.shape === "circle") { g2.beginPath(); g2.arc(p.x, p.y, p.size / 2, 0, 6.28); g2.stroke(); }
      else if (p.shape === "dot") { g2.beginPath(); g2.arc(p.x, p.y, p.size / 2, 0, 6.28); g2.fill(); }
      else if (p.shape === "line") { g2.lineWidth = 2; g2.beginPath(); g2.moveTo(p.x, p.y); g2.lineTo(p.x - p.vx * 2.5, p.y - p.vy * 2.5); g2.stroke(); }
      else { g2.save(); g2.translate(p.x, p.y); g2.rotate(p.rot); g2.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66); g2.restore(); }
    });
    g2.globalAlpha = 1;
    raf = parts.length ? requestAnimationFrame(loop) : null;
    if (!raf) g2.clearRect(0, 0, cv.width, cv.height);
  }
  const TYPE_COL = { concept: ["#c9a0f0", "#ffd86b", "#8bd3ff", "#fff"], element: ["#6ec1b0", "#9fe8d6", "#ffd86b", "#fff"], tool: ["#7db8e8", "#cfe3ff", "#e8a33d"], compound: ["#e8a33d", "#ffcf7a", "#ff9a5a"], material: ["#ece6d8", "#e8a33d", "#cfd3dc"] };
  function flash(color, ms) {
    if (!S.visual) return; let f = document.getElementById("fxFlash");
    if (!f) { f = document.createElement("div"); f.id = "fxFlash"; document.body.appendChild(f); }
    f.style.transition = "none"; f.style.background = color; f.style.opacity = "0.55"; void f.offsetWidth; f.style.transition = `opacity ${ms || 500}ms`; f.style.opacity = "0";
  }
  function shake(power) {
    if (!S.visual) return; const b = document.body; b.style.setProperty("--shk", (power || 1) * 6 + "px"); b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake");
    setTimeout(() => b.classList.remove("shake"), 520);
  }
  function banner(text, sub) {
    if (!S.visual) return; let b = document.getElementById("fxBanner");
    if (!b) { b = document.createElement("div"); b.id = "fxBanner"; document.body.appendChild(b); }
    b.innerHTML = `<div class="bt">${text}</div><div class="bs">${sub || ""}</div>`; b.classList.remove("on"); void b.offsetWidth; b.classList.add("on");
    setTimeout(() => b.classList.remove("on"), 3000);
  }
  const rectOf = (sel) => { const e = document.querySelector(sel); if (!e) return { x: innerWidth / 2, y: innerHeight / 3 }; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, b: r.bottom }; };

  // ---------------- ゲームからのイベント ----------------
  const FAIL = /何も起こらなかった|ほとんど得られなかった|足りない|まだ何も出てこない|揺らいで|逃げてしまう|混ざってしまう|分けきれない|分けられない|反応が進まない|邪魔|溶け出して|台無し|消えてしまう/;
  const api = {
    onSay(t) {
      t = I18N.src(t); // 判定は日本語の原文で行う(訳文から原文を引く)
      if (/^発見:|⚠ 事故/.test(t)) return;
      if (/何かが起きそうだ|もう一つ何かが足りない/.test(t)) return play("near");
      if (/既に知っている/.test(t)) return play("known");
      if (/滴定成功|反応式を完成/.test(t)) return play("ding");
      if (/蒸留: .*を取り出した/.test(t)) { play("collect"); const r = rectOf("#bench"); emit(18, r.x, r.y, { colors: TYPE_COL.compound, speed: 3, spread: 6.28, g: 0.08, shape: "dot", size: 4, life: 45 }); return; }
      if (/濃縮された/.test(t)) return play("tick");
      if (/電池を組んだ/.test(t)) return play("build");
      if (/作り直した/.test(t)) return play("repair");
      if (/研究完了/.test(t)) return play("tech");
      if (/融けて|沸騰|凝固|昇華|凝華|凝縮/.test(t) && /^[^…]+: /.test(t)) { play("phase"); const r = rectOf("#bench"); emit(14, r.x, r.y, { colors: ["#cfe8ff", "#fff", "#8bd3ff"], speed: 2.5, shape: "circle", size: 7, g: -0.03, life: 50 }); return; }
      if (FAIL.test(t)) { play("fail"); vib(25); }
    },
    onToast(m0) {
      const m = I18N.src(m0); // 判定は日本語の原文、表示は訳文
      if (/新時代へ/.test(m)) { play("era"); banner($t("新時代へ"), m0.replace(/^[^:]+:\s*/, "")); const c = TYPE_COL.concept; emit(60, innerWidth / 2, innerHeight * 0.3, { colors: c, speed: 6, spread: 6.28, g: 0.1, life: 90 }); vib([30, 40, 60]); return; }
      if (/新しい知識|得た|安全第一/.test(m)) { play("sparkle"); const r = rectOf("#pt"); emit(12, r.x, r.y, { colors: TYPE_COL.concept, speed: 2.5, shape: "dot", size: 4, g: 0.02, life: 50 }); return; }
      if (/^正解|成功/.test(m)) { play("ding"); emit(30, innerWidth / 2, innerHeight * 0.45, { colors: TYPE_COL.material.concat(["#ffd86b"]), speed: 5, life: 70 }); vib(20); }
    },
    discover(types, gain) {
      const top = ["concept", "element", "tool", "compound", "material"].find((t) => types.includes(t)) || "material";
      play("discover", types, gain);
      vib(top === "concept" || top === "element" ? [20, 30, 40] : 20);
      const card = document.getElementById("card");
      if (card) { card.classList.remove("fx-concept", "fx-element", "fx-tool", "fx-compound", "fx-material"); card.classList.add("fx-" + top); setTimeout(() => card.classList.remove("fx-" + top), 3500); }
      const n = Math.min(90, 28 + types.length * 14 + (top === "concept" || top === "element" ? 24 : 0));
      emit(n, innerWidth / 2, innerHeight * 0.38, { colors: TYPE_COL[top], speed: 7, spread: 6.28, g: 0.14, life: 90, size: 7, jx: 20 });
      flash(top === "concept" ? "#c9a0f0" : top === "element" ? "#6ec1b0" : "#e8a33d", 600);
    },
    accident(sev) {
      const s = sev || 2; play("accident", s); vib(s >= 3 ? [80, 40, 160, 40, 200] : s === 2 ? [60, 40, 120] : [50]);
      shake(s); flash("#d84040", 700);
      const r = rectOf("#bench"); emit(30 + s * 20, r.x, r.y, { colors: ["#ffcf3a", "#ff8a30", "#ff4a30", "#fff3b0"], speed: 7 + s * 2, spread: 6.28, g: 0.22, life: 55, shape: "line", size: 6 });
      emit(10 + s * 8, r.x, r.y, { colors: ["#5a5a64", "#8a8a96"], speed: 2.5, g: -0.02, shape: "dot", size: 22, life: 70 });
    },
    bench(o) { const b = document.getElementById("bench"); if (!b) return; b.classList.toggle("heat", !!o.fire); b.classList.toggle("elec", !!o.elec); b.classList.toggle("cold", !!o.cold); },
  };

  // ---------------- 入力・クリック音 / ポイント演出 ----------------
  function wire() {
    document.addEventListener("pointerdown", () => ensure(), { once: true });
    document.addEventListener("click", (e) => {
      const t = e.target; if (!t || !t.closest) return;
      if (t.closest("#btnRun")) {
        const filled = document.querySelectorAll(".slot.filled").length; if (!filled) { play("fail"); return; }
        const slots = [...document.querySelectorAll(".slot.filled .sbody small")].map((s) => s.textContent);
        const fire = slots.includes($t("火")), elec = slots.includes($t("電気"));
        play("run", { fire, elec }); vib(15);
        const r = rectOf("#bench"); const o = { colors: fire ? ["#ffcf3a", "#ff8a30", "#ff6a20"] : elec ? ["#7fe7ff", "#d8f8ff"] : ["#cfe8ff", "#8bd3ff", "#fff"], speed: 1.8, angle: -1.57, spread: 1.2, g: fire ? -0.05 : -0.025, shape: fire || elec ? "dot" : "circle", size: fire || elec ? 4 : 9, life: 70, jx: (r.w || 200) * 0.6 };
        for (let k = 0; k < 6; k++) setTimeout(() => emit(5, r.x, r.b ? r.b - 10 : r.y, o), k * 140);
        return;
      }
      if (t.closest("[data-id]") && t.closest(".item")) return play("add");
      if (t.closest("[data-slot]")) return play("remove");
      if (t.closest("[data-amt]")) return play("tick");
      if (t.closest("[data-tech]")) { const b = t.closest("[data-tech]"); if (!b.disabled) play("tech"); return; }
      if (t.closest("#tabs button")) return play("tab");
      if (t.closest("button")) return play("tap");
    });
    // ポイントの増減を浮かび上がらせる
    const pt = document.getElementById("pt");
    if (pt && window.MutationObserver) {
      let prev = +pt.textContent || 0;
      new MutationObserver(() => {
        const cur = +pt.textContent || 0, d = cur - prev; prev = cur; if (!d) return;
        if (d > 0) setTimeout(() => play("coin"), 120);
        if (!S.visual) return;
        const r = pt.getBoundingClientRect(), f = document.createElement("div");
        f.className = "ptfloat " + (d > 0 ? "up" : "down"); f.textContent = (d > 0 ? "+" : "") + d; f.style.left = r.left + r.width / 2 + "px"; f.style.top = r.top + "px";
        document.body.appendChild(f); setTimeout(() => f.remove(), 1400);
      }).observe(pt, { childList: true, characterData: true, subtree: true });
    }
    renderSettings();
  }

  // ---------------- 設定(図鑑タブ) ----------------
  function renderSettings() {
    const host = document.getElementById("fxSettings"); if (!host) return;
    host.innerHTML = $t(`<div class="fxbox"><div class="stt">🔊 音と演出</div>`) +
      $t(`<label class="fxrow"><input type="checkbox" id="fxSnd" {0}> 効果音</label>`, [S.sound ? "checked" : ""]) +
      $t(`<label class="fxrow"><span>音量</span><input type="range" id="fxVol" min="0" max="1" step="0.05" value="{0}"></label>`, [S.vol]) +
      $t(`<label class="fxrow"><input type="checkbox" id="fxVib" {0}> 振動(対応する端末)</label>`, [S.haptic ? "checked" : ""]) +
      $t(`<label class="fxrow"><input type="checkbox" id="fxVis" {0}> 演出(紙吹雪・揺れ・フラッシュ)</label>`, [S.visual ? "checked" : ""]) +
      $t(`<button id="fxTest" class="mini">テスト音</button></div>`);
    const $ = (id) => document.getElementById(id);
    $("fxSnd").onchange = (e) => { S.sound = e.target.checked; save(); if (S.sound) play("ding"); };
    $("fxVol").oninput = (e) => { S.vol = +e.target.value; save(); if (A.master) A.master.gain.value = S.vol; };
    $("fxVol").onchange = () => play("tap");
    $("fxVib").onchange = (e) => { S.haptic = e.target.checked; save(); vib(30); };
    $("fxVis").onchange = (e) => { S.visual = e.target.checked; save(); if (S.visual) api.discover(["element"], 1); };
    $("fxTest").onclick = () => { play("discover", ["concept"], 1); };
  }

  window.FX = Object.assign(api, { play, settings: S, emit, flash, shake, banner, renderSettings });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire); else wire();
})();

;
/* ---- chemui.js ---- */
// 化学タブの拡張UI: 反応式(酸化還元・エネルギー)・イオン・分析試薬・滴定・モル計算
(function () {
  "use strict";
  let api = null;
  const D = () => api.DATA;
  const S = () => api.S();
  const has = (id) => api.has(id) || S().cheat;
  const owned = (id) => api.has(id);
  const spi = (id) => D().speciesInfo(id);
  const GAS = new Set(["hydrogen", "oxygen", "nitrogen", "chlorine", "co2", "co", "so2", "h2s", "ammonia", "methane", "ethylene", "ethane", "acetylene"]);
  // 分子ラボ(lab3d.html)に、3D の定義がある反応式。lab3d.js の RXNS の gid と同じ id を並べる
  const LAB_EQ = new Set(["water_syn", "methane_burn", "haber", "water_elec", "h2o2_dec", "sabatier", "hydrogenation", "coal_burn", "sulfur_burn", "hg_ox", "cu_ox", "rust", "nacl_elec", "hgo_dec", "cuo_h2", "pbo_h2", "thermite", "blast", "alumina_elec", "lime_slake", "caco3_dec", "limestone_acid", "na_water", "benzene_syn", "zn_acid", "cement", "neutral", "nacl_acid", "chlorate_dec", "carbide_water", "claus", "glucose_burn", "ferment"]);
  function openLab(id) {
    if (document.getElementById("labOverlay")) return;
    const o = document.createElement("div"); o.id = "labOverlay";
    o.innerHTML = `<button class="labclose">✕ ${$t("閉じる")}</button><iframe src="lab3d.html?embed=1&eq=${encodeURIComponent(id)}" title="3D"></iframe>`;
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const close = () => { o.remove(); document.removeEventListener("keydown", onKey); };
    o.querySelector(".labclose").onclick = close; document.addEventListener("keydown", onKey);
    document.body.appendChild(o);
  }
  // 実験の直後に出す「3Dで見る」: 反応式との対応(レシピの材料 → 反応式)から、その反応の 3D を開く
  let eqOfKey = null;
  function labEq(r) {
    if (!eqOfKey) { eqOfKey = {}; D().EQUATIONS.forEach((e) => { if (e.rec) eqOfKey[[...e.rec].sort().join("+")] = e; }); }
    const eq = r && eqOfKey[r.key];
    return eq && LAB_EQ.has(eq.id) ? eq : null;
  }
  const labUnlocked = () => has("enthalpy"); // 反応熱の概念を得ていれば(チートなら常に)
  const labLink = (id) => `<button class="lab3dlink" data-xa="lab3d" data-v="${id}">🔬3D</button>`;
  // 発見カードに足す HTML(ボタン、または、まだ開いていないことの案内)
  function labCard(r) {
    const eq = labEq(r); if (!eq) return "";
    return labUnlocked() ? `<button class="lab3dbtn" data-xa="lab3d" data-v="${eq.id}">🔬 ${$t("この反応を、分子の動きで見る(3D)")}</button>` : $t(`<div class="eqrow dim">🔒 「反応熱」の概念を得ると、この反応を3Dで見られる</div>`);
  }
  window.LAB3D = { cardHtml: labCard, open: openLab };
  const BASE_C = 0.1, VA = 20.0; // 滴定: NaOH 0.100 mol/L で、未知の塩酸 20.0 mL を滴定する

  let anaSample = null, anaReagent = null, anaLog = [], titrInd = "php", calcSel = null, calcVal = "", calcUnit = "g", quizQ = null;

  // ---------------- 反応式の計算 ----------------
  const name = (id) => { const sp = spi(id); return (sp && sp.name) || (api.items[id] ? api.items[id].name : id); };
  const formula = (id) => { const sp = spi(id); return sp ? sp.formula : id; };
  const side = (s) => s.map(([k, id]) => (k > 1 ? k : "") + formula(id)).join(" + ");
  const eqText = (eq) => side(eq.L) + " → " + side(eq.R);
  function eqDH(eq) {
    if (eq.dh !== undefined) return eq.dh;
    let t = 0; const HF = D().HF;
    for (const [k, id] of eq.R) { if (HF[id] === undefined) return null; t += k * HF[id]; }
    for (const [k, id] of eq.L) { if (HF[id] === undefined) return null; t -= k * HF[id]; }
    return +t.toFixed(1);
  }
  function sideLevel(s) { const HF = D().HF; let t = 0; for (const [k, id] of s) { if (HF[id] === undefined) return null; t += k * HF[id]; } return t; }
  // 酸化数の変化・酸化剤/還元剤・電子の数
  function redoxOf(eq) {
    const lists = (side_) => { const c = {}; side_.forEach(([k, id]) => { const sp = spi(id); Object.entries(sp.ox).forEach(([el, arr]) => { (c[el] = c[el] || []); for (let i = 0; i < k; i++) c[el].push(...arr); }); }); return c; };
    const L = lists(eq.L), R = lists(eq.R), changes = [];
    let electrons = 0;
    Object.keys(L).forEach((el) => {
      const a = [...L[el]].sort((x, y) => x - y), b = [...(R[el] || [])].sort((x, y) => x - y);
      const ua = [...new Set(a)], ub = [...new Set(b)];
      if (ua.join() === ub.join()) return;
      changes.push({ el, from: ua, to: ub });
      for (let i = 0; i < Math.min(a.length, b.length); i++) if (b[i] > a[i]) electrons += b[i] - a[i];
    });
    const avg = (arr) => arr.reduce((p, q) => p + q, 0) / arr.length;
    const oxidizers = new Set(), reducers = new Set();
    changes.forEach((ch) => {
      const rAvg = avg(R[ch.el]);
      eq.L.forEach(([, id]) => {
        const arr = spi(id).ox[ch.el]; if (!arr) return;
        const m = avg(arr);
        if (m > rAvg + 1e-6) oxidizers.add(id); else if (m < rAvg - 1e-6) reducers.add(id);
        else if (ch.to.some((v) => v > m) && ch.to.some((v) => v < m)) { oxidizers.add(id); reducers.add(id); } // 不均化
      });
    });
    return { changes, electrons, redox: changes.length > 0 && electrons > 0, oxidizers: [...oxidizers], reducers: [...reducers] };
  }
  const oxTxt = (arr) => arr.map((v) => (v > 0 ? "+" + v : v)).join($t("・"));

  // エネルギー図(模式)
  function energySVG(eq) {
    const eL = sideLevel(eq.L), eR = sideLevel(eq.R);
    if (eL === null || eR === null) return "";
    const dh = eq.dh !== undefined ? eq.dh : eR - eL;
    const sc = 50 / Math.max(Math.abs(dh), 60), d = Math.max(-50, Math.min(50, -dh * sc)); // d>0: 生成物のほうが低い
    const yL = 78 - d / 2, yR = 78 + d / 2;
    const peak = Math.min(yL, yR) - 36, cat = Math.min(yL, yR) - 18;
    const path = (p) => `M30 ${yL} L70 ${yL} C95 ${yL} 95 ${p} 120 ${p} C145 ${p} 145 ${yR} 170 ${yR} L210 ${yR}`;
    const col = dh < 0 ? "#e8923d" : "#7db8e8";
    return `<svg viewBox="0 0 240 130" class="molsvg esvg"><g font-family="sans-serif" font-size="9" fill="currentColor">` +
      `<line x1="26" y1="${yL}" x2="74" y2="${yL}" stroke="currentColor" stroke-width="2.4"/><line x1="166" y1="${yR}" x2="214" y2="${yR}" stroke="currentColor" stroke-width="2.4"/>` +
      `<path d="${path(peak)}" fill="none" stroke="${col}" stroke-width="1.8"/>` + (eq.cat ? $t(`<path d="{0}" fill="none" stroke="#6ec1b0" stroke-width="1.5" stroke-dasharray="3 3"/><text x="124" y="{1}" fill="#6ec1b0">触媒あり</text>`, [path(cat), cat - 4]) : "") +
      $t(`<text x="50" y="{0}" text-anchor="middle">反応物</text><text x="190" y="{1}" text-anchor="middle">生成物</text><text x="120" y="{2}" text-anchor="middle">活性化エネルギー(模式)</text>`, [yL + 14, yR + 14, peak - 5]) +
      `<line x1="222" y1="${yL}" x2="222" y2="${yR}" stroke="${col}" stroke-width="1.6"/><text x="236" y="${(yL + yR) / 2 + 3}" text-anchor="end" fill="${col}" font-size="9">ΔH</text></g></svg>`;
  }

  // ---------------- 反応式タブ ----------------
  function eqVisible(eq) {
    if (S().cheat) return true;
    if (eq.rec) return !!(S().eqSeen && S().eqSeen[eq.id]);
    return eq.need ? owned(eq.need) : false;
  }
  function reactionsHTML() {
    const eqs = D().EQUATIONS.filter(eqVisible);
    let html = $t(`<p class="lead">実験で起きた反応を、化学反応式として整理しよう。係数、電子の移動、熱が見えてくる。</p>`);
    if (!eqs.length) return html + $t(`<p class="lead">まだ反応式はない。実験で反応を起こすと、ここに記録される。</p>`);
    const sp = (id) => spi(id);
    eqs.forEach((eq) => {
      html += `<div class="eqcard"><h4>${eq.name}</h4><div class="kinds">${eq.tags.map((x) => `<span class="kind">${x}</span>`).join("")}</div>`;
      html += `<div class="eqline">${eqText(eq)}</div>`;
      // モル・質量・体積
      if (has("stoichiometry") || has("mole")) {
        const all = [...eq.L, ...eq.R];
        html += $t(`<div class="eqrow"><b>物質量の比</b> {0}  →  {1} (mol)</div>`, [eq.L.map(([k]) => k).join(" : "), eq.R.map(([k]) => k).join(" : ")]);
        if (has("molar_mass")) {
          const m = (s) => s.map(([k, id]) => (k * sp(id).mass).toFixed(1) + " g").join(" + ");
          const tl = eq.L.reduce((p, [k, id]) => p + k * sp(id).mass, 0), tr = eq.R.reduce((p, [k, id]) => p + k * sp(id).mass, 0);
          html += $t(`<div class="eqrow"><b>質量</b> {0} → {1}<br><small>{2} g → {3} g{4}</small></div>`, [m(eq.L), m(eq.R), tl.toFixed(1), tr.toFixed(1), has("conservation") ? $t("(質量保存)") : ""]);
        }
        if (has("molar_volume")) {
          const v = (s) => s.map(([k, id]) => (GAS.has(id) ? (k * 22.4).toFixed(1) + " L" : "—")).join(" + ");
          html += $t(`<div class="eqrow"><b>気体の体積(0℃・1気圧)</b> {0} → {1}</div>`, [v(eq.L), v(eq.R)]);
        }
      } else html += $t(`<div class="eqrow dim">🔒 係数の意味は「物質量(モル)」の概念で分かる</div>`);
      // 酸化還元
      const rx = redoxOf(eq);
      if (has("oxidation_number")) {
        if (rx.changes.length) {
          html += `<div class="eqrow"><b>${has("redox") ? $t("酸化還元反応") : $t("酸化数の変化")}</b>: ` + rx.changes.map((c) => `${c.el}(${oxTxt(c.from)} → ${oxTxt(c.to)})`).join($t("、")) + (has("electron_transfer") ? $t(`<br><small>電子 {0} 個が移動</small>`, [rx.electrons]) : "") + `</div>`;
          if (has("oxidizing_agent")) html += $t(`<div class="eqrow"><b>酸化剤</b> {0}　<b>還元剤</b> {1}</div>`, [rx.oxidizers.map(name).join($t("・")) || "—", rx.reducers.map(name).join($t("・")) || "—"]);
        } else html += $t(`<div class="eqrow"><b>酸化数</b>: 変化なし(酸化還元反応ではない)</div>`);
      } else html += $t(`<div class="eqrow dim">🔒 電子の移動は「酸化数」の概念で分かる</div>`);
      // エネルギー
      const dh = eqDH(eq);
      if (dh !== null) {
        if (has("enthalpy")) html += $t(`<div class="eqrow"><b>反応熱</b> ΔH = <b>{0}{1} kJ</b>({2}){3}</div>`, [dh > 0 ? "+" : "", dh, dh < 0 ? $t("発熱") : $t("吸熱"), eq.aq ? $t("(水溶液)") : ""]) + energySVG(eq);
        else html += $t(`<div class="eqrow"><b>熱</b> {0}</div>`, [dh < 0 ? $t("熱が出る(発熱反応)") : $t("熱を吸う(吸熱反応)")]);
        if (has("activation_energy") && eq.cat) html += $t(`<div class="eqrow"><small>触媒が活性化エネルギーの山を低くして、反応を速める</small></div>`);
      }
      if (LAB_EQ.has(eq.id)) html += has("enthalpy") ? `<button class="lab3dbtn" data-xa="lab3d" data-v="${eq.id}">🔬 ${$t("分子の動きを3Dで見る")}</button>` : $t(`<div class="eqrow dim">🔒 「反応熱」の概念を得ると、分子の動きを3Dで見られる</div>`);
      html += `</div>`;
    });
    if (has("hess_law")) html += $t(`<p class="lead">💡 ヘスの法則: 経路が違っても、反応熱の合計は同じ。生成熱(ΔfH)から、実験できない反応の熱も計算できる。</p>`);
    return html;
  }

  // ---------------- イオンタブ ----------------
  function ionsHTML() {
    if (!has("ion")) return $t(`<p class="lead">🔒 電気分解の実験を通して、物質が電気を帯びた粒子(イオン)に分かれることが分かる。</p>`);
    let html = $t(`<p class="lead">イオンは、電気を帯びた原子や原子団。水に溶けるとイオンに分かれる(電離)ものを電解質という。</p>`);
    const MV = api.MolViz, MOLS = D().MOLS;
    const lines = [];
    Object.keys(MOLS).forEach((id) => {
      if (!owned(id) && !S().cheat) return;
      const o = MOLS[id][1];
      if (o.kind === "ionic") {
        const m = MV.parse(MOLS[id][0]), cs = MV.components(m);
        lines.push(`<div class="ionrow"><b>${api.items[id].emoji} ${api.items[id].name}</b> <span>${o.formula || MV.formulaOf(m)} → ${cs.map((c) => (c.n > 1 ? c.n : "") + c.label).join(" + ")}</span></div>`);
      } else if (D().IONIZE[id]) lines.push(`<div class="ionrow"><b>${api.items[id].emoji} ${api.items[id].name}</b> <span>${D().IONIZE[id].eq}</span><small>${D().IONIZE[id].power}</small></div>`);
    });
    html += $t(`<h4>電離(水溶液中で)</h4>`) + (has("ionization") ? (lines.join("") || $t(`<p class="mdesc">電解質を発見すると、電離の様子が出る。</p>`)) : $t(`<div class="perf">🔒 「電離」の考え方を得ると、電離式が見える</div>`));
    // イオンの表
    html += $t(`<h4>イオンの色と炎色反応</h4><table class="btable"><tr><th>イオン</th><th>名前</th><th>水溶液の色</th><th>炎色</th></tr>`) +
      Object.entries(D().ION_INFO).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${v[0]}</td><td>${v[1]}</td><td>${has("flame_test") ? v[2] || "—" : "?"}</td></tr>`).join("") + `</table>`;
    // 沈殿の表
    const SOL = D().SOLUBILITY;
    html += $t(`<h4>沈殿の表(イオンの組み合わせ)</h4>`) + (has("precipitation") ?
      `<table class="btable soltable"><tr><th></th>${SOL.cols.map((c) => `<th>${c}</th>`).join("")}</tr>` +
      SOL.rows.map(([cat, row]) => `<tr><td><b>${cat}</b></td>${row.map((x) => `<td class="${x === "s" ? "sol" : x === $t("微溶") ? "part" : "ppt"}">${x === "s" ? $t("溶ける") : $t(x)}</td>`).join("")}</tr>`).join("") + `</table>` : $t(`<div class="perf">🔒 沈殿反応の実験で、表が見えてくる</div>`));
    return html;
  }

  // ---------------- 分析タブ ----------------
  const samplesOwned = () => Object.keys(D().PROPS).filter((id) => api.items[id] && (owned(id) || S().cheat));
  const reagentsOwned = () => Object.keys(D().REAGENTS).filter((id) => api.items[id] && (owned(id) || S().cheat));
  function testResult(sid, rid) {
    const P = D().PROPS[sid] || {}, kind = D().REAGENTS[rid];
    const ans = P.an || [], cats = P.cat || [];
    const R = { text: $t("変化は見られなかった。"), color: null, grants: [] };
    const has_ = (arr, x) => arr.includes(x);
    switch (kind) {
      case "litmus":
        if (P.ph === undefined) R.text = $t("固体なので、色は変わらなかった(溶かして調べよう)。");
        else if (P.ph < 5) { R.text = $t("リトマスは赤くなった。→ 酸性"); R.color = "#e05a5a"; } else if (P.ph > 8) { R.text = $t("リトマスは青くなった。→ アルカリ性"); R.color = "#4a7ae8"; } else { R.text = $t("リトマスは紫のまま。→ ほぼ中性"); R.color = "#9a6ad0"; }
        R.grants.push("indicator"); break;
      case "php":
        if (P.ph === undefined) R.text = $t("溶けていないので、色は変わらなかった。");
        else if (P.ph > 8.2) { R.text = $t("鮮やかな赤紫色になった。→ アルカリ性(pH 8.2以上)"); R.color = "#e0409a"; } else { R.text = $t("無色のまま。→ 酸性か中性(pH 8.2未満)"); R.color = "#cfd3dc"; }
        R.grants.push("indicator"); break;
      case "ph":
        R.text = P.ph === undefined ? $t("溶液でないので、測れない。") : `pH = ${P.ph}(${P.ph < 6.5 ? $t("酸性") : P.ph > 7.5 ? $t("アルカリ性") : $t("中性")})`; if (P.ph !== undefined) R.grants.push("ph"); break;
      case "ag":
        if (has_(ans, "Cl⁻")) { R.text = $t("白色の沈殿ができた。→ 塩化物イオン Cl⁻ が含まれる(AgCl)"); R.color = "#f0f0f0"; R.grants.push("precipitation"); }
        else if (has_(ans, "CO₃²⁻")) { R.text = $t("白〜淡黄色の沈殿ができた。→ 炭酸イオン(Ag₂CO₃)"); R.color = "#f0e8c0"; R.grants.push("precipitation"); }
        else if (has_(ans, "S²⁻")) { R.text = $t("黒色の沈殿ができた。→ 硫化物イオン(Ag₂S)"); R.color = "#303030"; R.grants.push("precipitation"); }
        else if (has_(ans, "OH⁻")) { R.text = $t("褐色の沈殿ができた。→ Ag₂O"); R.color = "#8a5a3a"; R.grants.push("precipitation"); }
        else if (has_(ans, "SO₄²⁻")) R.text = $t("わずかに白く濁った(硫酸銀はやや溶けにくい)。");
        break;
      case "ba":
        if (has_(ans, "SO₄²⁻")) { R.text = $t("白色の沈殿ができた。酸を加えても溶けない。→ 硫酸イオン SO₄²⁻(BaSO₄)"); R.color = "#f0f0f0"; R.grants.push("precipitation"); }
        else if (has_(ans, "CO₃²⁻")) { R.text = $t("白色の沈殿ができたが、酸を加えると溶けて泡が出た。→ 炭酸イオン CO₃²⁻"); R.color = "#f0f0f0"; R.grants.push("precipitation"); }
        break;
      case "limewater":
        if (P.co2) { R.text = $t("石灰水が白く濁った。→ 二酸化炭素(CaCO₃の沈殿)"); R.color = "#f0f0f0"; R.grants.push("precipitation"); }
        break;
      case "alkali": {
        const r = [["Cu²⁺", $t("青白色の沈殿 → Cu(OH)₂"), "#6a9aff"], ["Fe²⁺", $t("緑白色の沈殿 → Fe(OH)₂(空気中で赤褐色に変わる)"), "#a8c8a0"], ["Fe³⁺", $t("赤褐色の沈殿 → Fe(OH)₃"), "#a04a2a"],
          ["Zn²⁺", $t("白色の沈殿 → Zn(OH)₂(過剰に加えると溶ける)"), "#f0f0f0"], ["Ag⁺", $t("褐色の沈殿 → Ag₂O"), "#8a5a3a"], ["Pb²⁺", $t("白色の沈殿 → Pb(OH)₂"), "#f0f0f0"], ["Mg²⁺", $t("白色の沈殿 → Mg(OH)₂"), "#f0f0f0"], ["Al³⁺", $t("白色の沈殿(過剰に加えると溶ける)"), "#f0f0f0"]];
        const hit = r.find(([ion]) => has_(cats, ion));
        if (hit) { R.text = hit[1]; R.color = hit[2]; R.grants.push("precipitation"); }
        else if (has_(cats, "NH₄⁺")) R.text = $t("加熱するとアンモニアの刺激臭がした。→ アンモニウムイオン NH₄⁺");
        else if (P.acid) { R.text = $t("中和が起こった。熱が出て、塩と水ができる。"); R.grants.push("neutralization"); R.neutral = true; }
        break; }
      case "pb":
        if (has_(ans, "S²⁻")) { R.text = $t("黒色の沈殿ができた。→ 硫化物イオン(PbS)。腐った卵の臭いの気体にも反応する"); R.color = "#303030"; R.grants.push("precipitation"); }
        else if (has_(ans, "Cl⁻") || has_(ans, "SO₄²⁻") || has_(ans, "CO₃²⁻")) { R.text = $t("白色の沈殿ができた。(PbCl₂/PbSO₄/PbCO₃のどれか)"); R.color = "#f0f0f0"; R.grants.push("precipitation"); }
        break;
      case "mno4":
        if (P.red) R.text = $t("赤紫色が消えた。→ 還元剤(MnO₄⁻が還元されて、ほぼ無色のMn²⁺になった)"); else R.text = $t("赤紫色のまま。→ 還元剤ではない");
        R.color = P.red ? "#cfd3dc" : "#a03ab0"; break;
      case "h2o2":
        if (sid === "vitriol") { R.text = $t("淡緑色が黄褐色に変わった。Fe²⁺ が酸化されて Fe³⁺ になった。"); R.color = "#c8a040"; }
        else if (sid === "potassium_permanganate") R.text = $t("赤紫色が消え、酸素の泡が出た。過酸化水素が還元剤として働いた。");
        else if (P.red) R.text = $t("還元剤として反応した。");
        break;
      case "acid": {
        if (P.ph !== undefined && P.ph > 10 && !P.acid) { R.text = has_(ans, "CO₃²⁻") ? $t("盛んに泡(CO₂)が出ながら、中和が起こった。熱も出た。") : $t("中和が起こり、熱が出た。酸の H⁺ とアルカリの OH⁻ が結びついて水になった。"); R.grants.push("neutralization"); R.neutral = true; }
        else if (has_(ans, "CO₃²⁻")) { R.text = $t("盛んに泡が出た。→ 炭酸塩(CO₂が発生)"); R.color = "#cfe8ff"; }
        else if (has_(ans, "S²⁻") && P.solid) { R.text = $t("腐った卵の臭いの気体が出た。→ 硫化物(H₂S)"); R.color = "#e8d34a"; }
        else if (P.metal && ["zinc", "iron", "magnesium", "aluminium", "calcium", "sodium", "potassium", "lithium"].includes(sid)) { R.text = $t("水素の泡を出して溶けた。→ 酸より反応しやすい金属"); R.color = "#cfe8ff"; }
        else if (P.metal) R.text = $t("ほとんど溶けなかった。→ 酸より反応しにくい金属(銅など)");
        break; }
      case "flame": {
        const hit = cats.find((c) => D().FLAME[c]);
        if (hit) { R.text = $t(`炎が{0}に染まった。→ {1}`, [$t(D().FLAME[hit]).toLowerCase(), hit]); R.color = flameCol(D().FLAME[hit]); R.grants.push("flame_test"); }
        else R.text = $t("炎の色は変わらなかった。");
        break; }
    }
    return R;
  }
  const flameCol = (n) => ({ "黄色": "#f0d020", "赤紫色": "#c060d0", "赤色": "#e03030", "橙赤色": "#e8803a", "深赤色": "#c02040", "黄緑色": "#a8d838", "青緑色": "#30c8b0" })[n] || "#cfd3dc";
  function runTest() {
    const sid = anaSample, rid = anaReagent; if (!sid || !rid) return;
    const r = testResult(sid, rid);
    let gain = 0; r.grants.forEach((c) => { gain += api.grantConcept(c); });
    if (r.neutral) { const S_ = S(); S_.eqSeen = S_.eqSeen || {}; S_.eqSeen.neutral = 1; }
    anaLog.unshift({ s: sid, r: rid, text: r.text, color: r.color });
    anaLog = anaLog.slice(0, 6);
    api.save(); api.render();
  }
  function analysisHTML() {
    const ss = samplesOwned(), rs = reagentsOwned();
    let html = $t(`<p class="lead">試料に試薬を加えて、中に何が入っているかを調べよう。</p>`);
    if (!rs.length) html += $t(`<p class="mdesc">試薬がまだない。リトマス、硝酸銀、塩化バリウム、過マンガン酸カリウムなどを作ろう。</p>`);
    else {
      if (!anaSample || !ss.includes(anaSample)) anaSample = ss[0];
      if (!anaReagent || !rs.includes(anaReagent)) anaReagent = rs[0];
      const opt = (list, sel) => list.map((id) => `<option value="${id}" ${id === sel ? "selected" : ""}>${api.items[id].emoji} ${api.items[id].name}</option>`).join("");
      html += $t(`<div class="entool"><div class="row"><span class="lbl">試料</span><select class="x-sel" data-xsel="sample">{0}</select></div>`, [opt(ss, anaSample)]) +
        $t(`<div class="row" style="margin-top:6px"><span class="lbl">試薬</span><select class="x-sel" data-xsel="reagent">{0}</select></div>`, [opt(rs, anaReagent)]) +
        $t(`<div style="margin-top:8px"><button class="primary" data-xa="test">加えてみる</button></div></div>`);
      if (anaLog.length) html += `<div class="anlog">` + anaLog.map((l) => `<div class="anrow"><span class="dot" style="background:${l.color || "var(--line)"}"></span><div><b>${api.items[l.s].name} + ${api.items[l.r].name}</b><br>${l.text}</div></div>`).join("") + `</div>`;
    }
    html += titrationHTML();
    return html;
  }

  // ---------------- 滴定 ----------------
  function phNow(t) { // 強酸を強塩基で滴定
    const nA = t.c * VA, nB = BASE_C * t.added, V = VA + t.added;
    if (Math.abs(nA - nB) < 1e-9) return 7;
    return nA > nB ? -Math.log10((nA - nB) / V) : 14 + Math.log10((nB - nA) / V);
  }
  function indColor(ind, ph) {
    if (ind === "php") return ph > 8.2 ? "#e0409a" : "#e8ecf4";
    return ph < 5 ? "#e05a5a" : ph > 8 ? "#4a7ae8" : "#9a6ad0";
  }
  function titrationHTML() {
    let html = $t(`<h4>滴定: 塩酸の濃度を求めよう</h4>`);
    const ok = owned("burette") && owned("naoh") && owned("hcl") && (owned("litmus") || owned("phenolphthalein"));
    if (!has("concentration") && !S().cheat) return html + $t(`<div class="perf">🔒 「モル濃度」の考え方を得ると挑戦できる(ビュレットと指示薬も必要)</div>`);
    if (!ok && !S().cheat) return html + $t(`<div class="perf">🔒 ビュレット、塩酸、水酸化ナトリウム、指示薬(リトマスかフェノールフタレイン)が必要</div>`);
    const t = S().titr;
    if (!t || t.done) {
      return html + $t(`<p class="mdesc">濃度が分からない塩酸 {0} mL に、0.100 mol/L の水酸化ナトリウム水溶液を滴下して、ちょうど中和する体積を探す。</p><button class="primary" data-xa="titstart">新しい滴定を始める</button>{1}`, [VA.toFixed(1), t && t.done ? $t(`<p class="mdesc">前回の答え: {0} mol/L</p>`, [t.c.toFixed(3)]) : ""]);
    }
    const ph = phNow(t), col = indColor(titrInd, ph);
    html += `<div class="tflask"><div class="liquid" style="background:${col}"></div></div>` +
      $t(`<div class="titrow"><span>加えたNaOH: <b>{0} mL</b></span>{1}</div>`, [t.added.toFixed(2), has("ph") || owned("ph_meter") ? `<span>pH ${ph.toFixed(1)}</span>` : ""]) +
      $t(`<div class="titbtns"><button data-xa="tit" data-v="1">+1 mL</button><button data-xa="tit" data-v="0.1">+0.1 mL</button><button data-xa="tit" data-v="0.05">+0.05 mL</button><button data-xa="tit" data-v="reset">最初から</button></div>`) +
      $t(`<div class="titrow"><span>指示薬:</span><button class="seal {0}" data-xa="ind" data-v="php">フェノールフタレイン</button><button class="seal {1}" data-xa="ind" data-v="litmus">リトマス</button></div>`, [titrInd === "php" ? "on" : "", titrInd === "litmus" ? "on" : ""]) +
      $t(`<p class="mdesc">ちょうど色が変わった体積から、塩酸の濃度を計算しよう。(C×V の物質量が等しい)</p>`) +
      $t(`<div class="titrow"><input id="titAns" type="number" step="0.001" placeholder="塩酸の濃度 mol/L" class="x-in"><button class="primary" data-xa="titans">答える</button></div>`);
    return html;
  }
  function titrationAct(a, v) {
    const S_ = S();
    if (a === "titstart") { S_.titr = { c: Math.round((0.05 + Math.random() * 0.15) * 200) / 200, added: 0, done: false }; api.save(); api.render(); return; }
    const t = S_.titr; if (!t) return;
    if (a === "tit") { if (v === "reset") t.added = 0; else t.added = Math.min(60, +(t.added + +v).toFixed(2)); if (Math.abs(t.c * VA - BASE_C * t.added) < 0.006 * 1) api.grantConcept("neutralization"); api.save(); api.render(); return; }
    if (a === "ind") { titrInd = v; api.render(); return; }
    if (a === "titans") {
      const val = parseFloat(document.getElementById("titAns").value); if (isNaN(val)) { api.toast($t("濃度を入力しよう")); return; }
      if (Math.abs(val - t.c) / t.c <= 0.03) {
        t.done = true; let gain = 4; S_.titrDone = (S_.titrDone || 0) + 1;
        if (S_.titrDone <= 8) S_.pt += gain; else gain = 0;
        gain += api.grantConcept("titration"); api.grantConcept("neutralization");
        api.say($t(`滴定成功: 塩酸は {0} mol/L(答え {1}){2}`, [t.c.toFixed(3), val, gain ? " +" + gain + "pt" : ""]));
        api.toast($t("正解! 塩酸は ") + t.c.toFixed(3) + " mol/L");
      } else { api.toast($t("ずれている。当量点の体積を確かめて、 C(酸)×20.0 = 0.100×V を解こう")); }
      api.save(); api.render();
    }
  }

  // ---------------- モルタブ ----------------
  const calcable = () => { const MOLS = D().MOLS; return api.order.filter((id) => owned(id) && spi(id)); };
  function newQuiz() {
    const ids = calcable().filter((id) => spi(id).mass > 1); if (!ids.length) return null;
    const id = ids[Math.floor(Math.random() * ids.length)], n = [0.5, 1, 2, 3, 0.25, 1.5][Math.floor(Math.random() * 6)];
    return { id, n };
  }
  function moleHTML() {
    if (!has("molar_mass")) return $t(`<p class="lead">🔒 原子量の表(周期表)と天秤で、物質の重さを比べられるようになると、モルの考え方が見えてくる。</p>`);
    const ids = calcable(); if (!calcSel || !ids.includes(calcSel)) calcSel = ids[0];
    let html = $t(`<p class="lead">原子や分子は小さすぎて数えられない。そこで、6.02×10²³個を 1 mol として、重さで量る。</p>`);
    const opt = ids.map((id) => `<option value="${id}" ${id === calcSel ? "selected" : ""}>${api.items[id].emoji} ${api.items[id].name} (${formula(id)})</option>`).join("");
    html += $t(`<div class="entool"><div class="stt">物質量の計算</div><div class="row"><select class="x-sel" data-xsel="calc">{0}</select></div>`, [opt]) +
      $t(`<div class="row" style="margin-top:6px"><input id="calcVal" class="x-in" type="number" step="any" placeholder="数値" value="{0}"><select id="calcUnit" class="x-sel" data-xsel="unit"><option value="g" {1}>g(質量)</option><option value="mol" {2}>mol(物質量)</option></select></div><div id="calcOut" class="perf"></div></div>`, [calcVal, calcUnit === "g" ? "selected" : "", calcUnit === "mol" ? "selected" : ""]);
    if (has("mole")) {
      if (!quizQ) quizQ = newQuiz();
      if (quizQ) html += $t(`<div class="entool"><div class="stt">計算ドリル(正解で知識+1)</div><div class="mdesc"><b>{0} mol</b> の {1}({2})は、何 g?</div><div class="row"><input id="quizAns" class="x-in" type="number" step="any" placeholder="g"><button class="primary" data-xa="quiz">答える</button></div></div>`, [quizQ.n, name(quizQ.id), formula(quizQ.id)]);
    } else html += $t(`<div class="perf">🔒 「物質量(モル)」の考え方を得ると、粒子の数や計算ドリルが使える</div>`);
    return html;
  }
  function updateCalc() {
    const out = document.getElementById("calcOut"); if (!out || !calcSel) return;
    const sp = spi(calcSel), v = parseFloat(calcVal);
    let h = $t(`モル質量 <b>{0} g/mol</b>`, [sp.mass.toFixed(2)]);
    if (!isNaN(v) && v >= 0) {
      const mol = calcUnit === "g" ? v / sp.mass : v, g = calcUnit === "g" ? v : v * sp.mass;
      h += $t(`<br>物質量 <b>{0} mol</b>　質量 <b>{1} g</b>`, [mol.toPrecision(4), g.toPrecision(4)]);
      if (has("mole")) h += $t(`<br>粒子の数 <b>{0}</b> 個`, [(mol * 6.022e23).toExponential(3)]);
      if (has("molar_volume") && GAS.has(calcSel)) h += $t(`<br>気体の体積 <b>{0} L</b>(0℃・1気圧)`, [(mol * 22.4).toPrecision(4)]);
    }
    out.innerHTML = h;
  }
  function quizAct() {
    const v = parseFloat(document.getElementById("quizAns").value); if (isNaN(v) || !quizQ) return;
    const want = quizQ.n * spi(quizQ.id).mass;
    if (Math.abs(v - want) / want <= 0.02) {
      const S_ = S(); S_.quiz = (S_.quiz || 0) + 1; if (S_.quiz <= 20) S_.pt += 1;
      api.toast($t("正解! ") + want.toFixed(1) + " g" + (S_.quiz <= 20 ? "(+1pt)" : ""));
    } else api.toast($t("ちがう。質量 = 物質量 × モル質量 (") + spi(quizQ.id).mass.toFixed(2) + " g/mol)");
    quizQ = null; api.save(); api.render();
  }

  // ---------------- 反応式づくり(係数合わせ) ----------------
  const bld = { id: null, c: null, solved: false, oxAns: null, redAns: null, q: null };
  const ownsSp = (id) => (id === "carbon" ? owned("carbon") || owned("charcoal") : D().SPECIES[id] ? true : owned(id));
  const bldList = () => D().EQUATIONS.filter((eq) => has("atom") && ([...eq.L, ...eq.R].every(([, id]) => ownsSp(id)) || eqVisible(eq)));
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  function bldReset(id) { bld.id = id; const eq = D().EQUATIONS.find((e) => e.id === id); bld.c = { L: eq.L.map(() => 1), R: eq.R.map(() => 1) }; bld.solved = false; bld.oxAns = null; bld.redAns = null; bld.q = null; }
  function atomTotals(eq) {
    const tot = (s, cs) => { const c = {}; s.forEach(([, id], i) => Object.entries(spi(id).prof).forEach(([el, p]) => { c[el] = (c[el] || 0) + cs[i] * p.n; })); return c; };
    return [tot(eq.L, bld.c.L), tot(eq.R, bld.c.R)];
  }
  function builderHTML() {
    if (!has("atom")) return $t(`<p class="lead">🔒 原子論を得ると、反応式の係数を考えられるようになる。</p>`);
    const list = bldList();
    let html = $t(`<p class="lead">反応の前後で、原子の種類と数は変わらない。係数を調整して、左右の原子の数を等しくしよう。</p>`);
    if (!list.length) return html + $t(`<p class="lead">発見した物質の反応式が、ここで練習できる。`);
    if (!bld.id || !list.find((e) => e.id === bld.id)) bldReset(list[0].id);
    const eq = D().EQUATIONS.find((e) => e.id === bld.id), S_ = S();
    const opts = list.map((e) => `<option value="${e.id}" ${e.id === bld.id ? "selected" : ""}>${(S_.bld && S_.bld[e.id] ? "✅ " : "") + e.name}</option>`).join("");
    html += `<div class="entool"><select class="x-sel" data-xsel="bld">${opts}</select>`;
    const sp = (s, key) => s.map(([, id], i) => $t(`<div class="bsp"><div class="bc"><button data-xa="bm" data-s="{0}{1}">−</button><b>{2}</b><button data-xa="bp" data-s="{3}{4}">＋</button></div><div class="bf">{5}</div></div>`, [key, i, bld.c[key][i], key, i, formula(id)])).join($t('<span class="bplus">＋</span>'));
    html += `<div class="beq">${sp(eq.L, "L")}<span class="barrow">→</span>${sp(eq.R, "R")}</div>`;
    const [L, R] = atomTotals(eq), els_ = [...new Set([...Object.keys(L), ...Object.keys(R)])];
    const bal = els_.every((el) => (L[el] || 0) === (R[el] || 0));
    html += $t(`<table class="btable"><tr><th>原子</th><th>左辺</th><th>右辺</th><th></th></tr>`) + els_.map((el) => { const ok = (L[el] || 0) === (R[el] || 0); return `<tr><td><b>${el}</b></td><td>${L[el] || 0}</td><td>${R[el] || 0}</td><td>${ok ? "✅" : "❌"}</td></tr>`; }).join("") + `</table>`;
    const coefs = [...bld.c.L, ...bld.c.R], g = coefs.reduce((p, q) => gcd(p, q), 0);
    if (!bld.solved) {
      html += $t(`<div class="titbtns"><button class="primary" data-xa="bcheck">確認する</button><button data-xa="breset">係数を1に戻す</button></div>`);
      html += `<div class="perf">${bal ? (g > 1 ? $t("原子の数は合ったが、最も簡単な整数比にしよう。") : $t("原子の数が合った! 「確認する」を押そう。")) : $t("左右で、原子の数が違う元素がある。係数を調整しよう。")}</div>`;
    } else {
      html += $t(`<div class="eqline" style="font-size:18px">✅ {0}</div><p class="mdesc">反応式の完成!</p>`, [eqText(eq)]);
      const rx = redoxOf(eq);
      if (has("oxidation_number") && rx.redox) {
        const pick = (role, ans) => eq.L.map(([, id]) => `<button class="seal ${ans === id ? "on" : ""}" data-xa="bpick" data-role="${role}" data-sid="${id}">${formula(id)}</button>`).join("");
        html += $t(`<h4>酸化数で考えよう</h4><div class="eqrow">{0}</div>`, [rx.changes.map((c) => c.el + "(" + oxTxt(c.from) + " → " + oxTxt(c.to) + ")").join($t("、"))]) +
          $t(`<div class="eqrow"><b>酸化剤</b>(自分は還元される)は?<div class="chipset">{0}</div></div><div class="eqrow"><b>還元剤</b>(自分は酸化される)は?<div class="chipset">{1}</div></div>`, [pick("ox", bld.oxAns), pick("red", bld.redAns)]);
        const doneR = bld.oxAns && bld.redAns && rx.oxidizers.includes(bld.oxAns) && rx.reducers.includes(bld.redAns);
        if (doneR) html += $t(`<div class="perf">✅ 酸化還元の問題に正解!</div>`);
        else if (bld.oxAns && bld.redAns) html += $t(`<div class="perf">❌ どちらかが違う。酸化数が減る元素を含むものが酸化剤。</div>`);
      }
      if (has("mole") && eq.L.length) {
        if (!bld.q) { const k = [0.5, 1, 2, 3][Math.floor(Math.random() * 4)]; bld.q = { k, a: null }; }
        const i0 = 0, id0 = eq.L[i0][1], idR = eq.R[0][1], m0 = bld.q.k * eq.L[i0][0] * spi(id0).mass;
        html += $t(`<h4>反応式から量を求めよう</h4><div class="mdesc">{0}({1}) <b>{2} g</b> が完全に反応すると、{3}({4})は何 g できる?</div><div class="titrow"><input id="bldAns" class="x-in" type="number" step="any" placeholder="g"><button class="primary" data-xa="bcalc">答える</button></div>`, [name(id0), formula(id0), m0.toFixed(1), name(idR), formula(idR)]);
      }
    }
    return html + `</div>`;
  }
  function builderAct(a, v, ds) {
    const eq = D().EQUATIONS.find((e) => e.id === bld.id); if (!eq) return;
    const S_ = S(); S_.bld = S_.bld || {};
    if (a === "bp" || a === "bm") { const key = ds.s[0], i = +ds.s.slice(1); bld.c[key][i] = Math.max(1, Math.min(12, bld.c[key][i] + (a === "bp" ? 1 : -1))); api.render(); return; }
    if (a === "breset") { bldReset(bld.id); api.render(); return; }
    if (a === "bcheck") {
      const [L, R] = atomTotals(eq), coefs = [...bld.c.L, ...bld.c.R], g = coefs.reduce((p, q) => gcd(p, q), 0);
      const ok = Object.keys(L).concat(Object.keys(R)).every((el) => (L[el] || 0) === (R[el] || 0));
      if (!ok) { api.toast($t("まだ原子の数が合っていない")); return; }
      if (g > 1) { api.toast($t("最も簡単な整数の比にしよう")); return; }
      bld.solved = true; let gain = 0;
      if (!S_.bld[eq.id]) { S_.bld[eq.id] = 1; S_.pt += 3; gain += 3; }
      gain += api.grantConcept("chemical_equation");
      api.say($t("反応式を完成: ") + eqText(eq) + (gain ? " +" + gain + "pt" : "")); api.toast($t("正解! 反応式の完成") + (gain ? " (+" + gain + "pt)" : "")); api.save(); api.render(); return;
    }
    if (a === "bpick") {
      bld[ds.role === "ox" ? "oxAns" : "redAns"] = ds.sid;
      const rx = redoxOf(eq);
      if (bld.oxAns && bld.redAns && rx.oxidizers.includes(bld.oxAns) && rx.reducers.includes(bld.redAns) && !S_.bld[eq.id + "_r"]) { S_.bld[eq.id + "_r"] = 1; S_.pt += 2; api.toast($t("正解! (+2pt)")); api.grantConcept("oxidizing_agent"); api.save(); }
      api.render(); return;
    }
    if (a === "bcalc") {
      const val = parseFloat(document.getElementById("bldAns").value); if (isNaN(val) || !bld.q) return;
      const id0 = eq.L[0][1], idR = eq.R[0][1], want = bld.q.k * eq.R[0][0] * spi(idR).mass;
      if (Math.abs(val - want) / want <= 0.02) { if (!S_.bld[eq.id + "_c"]) { S_.bld[eq.id + "_c"] = 1; S_.pt += 2; api.toast($t("正解! ") + want.toFixed(1) + " g (+2pt)"); } else api.toast($t("正解! ") + want.toFixed(1) + " g"); bld.q = null; api.save(); api.render(); }
      else api.toast($t("ちがう。係数の比 = 物質量の比。質量 ÷ モル質量 で mol にして考えよう"));
    }
  }

  // ---------------- フック ----------------
  let eqByKey = null;
  function onRecipe(r) { // 実験が成功したときに呼ばれる。反応式との対応と、熱の観察
    if (!eqByKey) { eqByKey = {}; D().EQUATIONS.forEach((e) => { if (e.rec) eqByKey[[...e.rec].sort().join("+")] = e; }); }
    const eq = eqByKey[r.key]; if (!eq) return "";
    const S_ = S(); S_.eqSeen = S_.eqSeen || {}; const fresh = !S_.eqSeen[eq.id]; S_.eqSeen[eq.id] = 1;
    const dh = eqDH(eq); let note = "";
    if (dh !== null) {
      api.grantConcept(dh < 0 ? "exothermic" : "endothermic");
      note = owned("calorimeter") ? $t(`(熱量計: ΔH = {0}{1} kJ)`, [dh > 0 ? "+" : "", dh]) : dh < 0 ? $t("(熱が出た)") : $t("(熱を吸った)");
    }
    if (owned("enthalpy") || owned("calorimeter")) { if (Object.keys(S_.eqSeen).length >= 6 && owned("enthalpy")) api.grantConcept("hess_law"); }
    return (fresh ? $t(" 📐反応式を記録") : "") + (note ? " " + note : "") + (labEq(r) && labUnlocked() ? " " + labLink(eq.id) : "");
  }

  function render(i) { return [reactionsHTML, ionsHTML, analysisHTML, moleHTML, builderHTML][i](); }
  function after(i) { if (i === 3) updateCalc(); }
  function attach() {
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-xa]"); if (!t) return;
      const a = t.dataset.xa;
      if (a === "lab3d") { openLab(t.dataset.v); return; }
      if (a === "test") runTest(); else if (a === "quiz") quizAct(); else if (/^b(p|m|check|reset|pick|calc)$/.test(a)) builderAct(a, t.dataset.v, t.dataset); else titrationAct(a, t.dataset.v);
    });
    document.addEventListener("change", (e) => {
      const k = e.target && e.target.dataset && e.target.dataset.xsel; if (!k) return;
      if (k === "bld") { bldReset(e.target.value); api.render(); return; }
      if (k === "sample") anaSample = e.target.value; else if (k === "reagent") anaReagent = e.target.value;
      else if (k === "calc") { calcSel = e.target.value; updateCalc(); } else if (k === "unit") { calcUnit = e.target.value; updateCalc(); }
    });
    document.addEventListener("input", (e) => { if (e.target && e.target.id === "calcVal") { calcVal = e.target.value; updateCalc(); } });
  }
  window.EODX = { subs: [$t("反応式"), $t("イオン"), $t("分析"), $t("モル"), $t("反応式づくり")], init(a) { api = a; attach(); }, render, after, onRecipe };
})();

;
/* ---- dynui.js ---- */
// 溶解度・化学平衡・反応速度のシミュレーター(化学タブのサブタブ)
(function () {
  "use strict";
  const base = window.EODX; if (!base) return;
  let api = null;
  const R = 8.314, D = () => api.DATA, S = () => api.S();
  const has = (id) => api.has(id) || S().cheat;
  const items = () => api.items;
  const n0 = base.subs.length;

  const st = { sol: "saltpeter", solT: 20, amt: 60, T1: 80, T2: 20, demoT2: 20, gas: "co2", gasT: 20, gasP: 1, ksp: 0, qa: -3, qb: -3, cc: -9,
    eq: "haber", eqT: 450, eqP: 200, eqN: null, eqPrev: null, eqLast: null, wa: 0, waC: -1, waCb: -9,
    kin: "h2o2", kT: 25, kC: 1, kCat: false, kPow: false, dec: "c14", decN: 1 };

  // ---------------- 共通 ----------------
  const fmt = (x) => (x === 0 ? "0" : Math.abs(x) >= 1000 ? x.toExponential(2) : Math.abs(x) >= 100 ? x.toFixed(0) : Math.abs(x) >= 10 ? x.toFixed(1) : Math.abs(x) >= 1 ? x.toFixed(2) : Math.abs(x) >= 0.01 ? x.toFixed(3) : x.toExponential(2));
  function fmtTime(s) {
    if (!isFinite(s)) return "∞";
    if (s < 1e-3) return s.toExponential(2) + $t(" 秒"); if (s < 60) return s.toPrecision(3) + $t(" 秒"); if (s < 3600) return (s / 60).toPrecision(3) + $t(" 分");
    if (s < 86400) return (s / 3600).toPrecision(3) + $t(" 時間"); if (s < 3.156e7) return (s / 86400).toPrecision(3) + $t(" 日"); if (s < 3.156e10) return (s / 3.156e7).toPrecision(3) + $t(" 年");
    return (s / 3.156e7).toExponential(2) + $t(" 年");
  }
  const interp = (xs, ys, x) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; };
  const grant = (id, cond) => { if (cond !== false && !api.has(id)) { api.grantConcept(id); api.save(); } };
  const lock = (msg) => `<p class="lead">🔒 ${msg}</p>`;
  function plot(series, o) {
    const W = 290, H = 160, L = 38, B = 28, Tp = 10, Rr = 10, pw = W - L - Rr, ph = H - B - Tp;
    const sx = (x) => L + (x - o.x0) / (o.x1 - o.x0) * pw, sy = (y) => Tp + ph - (y - o.y0) / (o.y1 - o.y0) * ph;
    let s = `<svg viewBox="0 0 ${W} ${H}" class="molsvg dgraph"><g font-family="sans-serif" font-size="9" fill="currentColor" stroke="none">`;
    for (let i = 0; i <= 4; i++) { const xv = o.x0 + (o.x1 - o.x0) * i / 4, yv = o.y0 + (o.y1 - o.y0) * i / 4; s += `<text x="${sx(xv)}" y="${H - 14}" text-anchor="middle">${o.xf ? o.xf(xv) : fmt(xv)}</text><text x="${L - 4}" y="${sy(yv) + 3}" text-anchor="end">${o.yf ? o.yf(yv) : fmt(yv)}</text>`; }
    s += `<text x="${L + pw / 2}" y="${H - 2}" text-anchor="middle" fill="#8d93a8">${o.xl}</text><text x="8" y="${Tp + 8}" fill="#8d93a8">${o.yl}</text></g><g fill="none" stroke-width="1.4">`;
    s += `<rect x="${L}" y="${Tp}" width="${pw}" height="${ph}" stroke="#2d3348"/>`;
    series.forEach((se) => { s += `<polyline stroke="${se.color || "#e8a33d"}" ${se.dash ? 'stroke-dasharray="4 3"' : ""} points="${se.pts.map(([x, y]) => sx(x).toFixed(1) + "," + sy(Math.max(o.y0, Math.min(o.y1, y))).toFixed(1)).join(" ")}"/>`; });
    (o.marks || []).forEach((m) => { s += `<circle cx="${sx(m.x)}" cy="${sy(m.y)}" r="3.5" fill="${m.color || "#6ec1b0"}" stroke="none"/>`; });
    return s + `</g></svg>`;
  }
  const slider = (key, label, min, max, step, sub) => `<div class="drow"><span class="dl">${label}</span><input type="range" class="dr" data-din="${key}" data-dsub="${sub}" min="${min}" max="${max}" step="${step}" value="${st[key]}"><b class="dv" id="lab_${key}"></b></div>`;
  const select = (key, opts, sub) => `<select class="x-sel" data-dsel="${key}" data-dsub="${sub}">${opts.map(([v, t]) => `<option value="${v}" ${String(st[key]) === String(v) ? "selected" : ""}>${t}</option>`).join("")}</select>`;
  const setHTML = (id, h) => { const e = document.getElementById(id); if (e) e.innerHTML = h; };
  const setLab = (key, t) => { const e = document.getElementById("lab_" + key); if (e) e.textContent = t; };

  // ---------------- 溶解度 ----------------
  const solSubs = () => Object.keys(D().SOLUB).filter((id) => items()[id] && (api.has(id) || S().cheat));
  function solutionHTML() {
    if (!has("solubility")) return lock($t("温度計で測りながら、沈殿や結晶を観察すると、「溶解度」が見えてくる。"));
    const ids = solSubs();
    if (!ids.length) return $t(`<p class="lead">溶解度を調べる塩(食塩、硝石、硫酸銅など)を手に入れよう。</p>`);
    if (!ids.includes(st.sol)) st.sol = ids[0];
    const opts = ids.map((id) => [id, items()[id].emoji + " " + items()[id].name]);
    let h = $t(`<p class="lead">水100gに溶ける量は、物質と温度で決まっている。</p>`);
    h += $t(`<div class="entool"><div class="stt">溶解度曲線</div>{0}<div id="solPlot"></div>{1}<div id="solOut" class="perf"></div></div>`, [select("sol", opts, 0), slider("solT", $t("温度"), 0, 100, 1, 0)]);
    h += $t(`<div class="entool"><div class="stt">溶かして、冷やして、結晶を取り出す(再結晶)</div><div class="mdesc">水100 g に、選んだ物質を溶かす。</div>`) +
      slider("amt", $t("入れる量"), 1, 250, 1, 0) + slider("T1", $t("溶かす温度"), 0, 100, 1, 0) + slider("T2", $t("冷やす温度"), 0, 100, 1, 0) + `<div id="recOut" class="perf"></div></div>`;
    if (D().SOLUB.saltpeter && D().SOLUB.salt) h += $t(`<div class="entool"><div class="stt">硝酸カリウム50 g と食塩20 g の混合物を分ける</div><div class="mdesc">100℃の水100 g にすべて溶かし、冷やす。食塩は温度で溶解度がほとんど変わらないが、硝酸カリウムは大きく変わる。</div>`) + slider("demoT2", $t("冷やす温度"), 0, 80, 1, 0) + `<div id="demoOut" class="perf"></div></div>`;
    // 気体
    h += $t(`<div class="entool"><div class="stt">気体の溶解度</div>{0}`, [select("gas", Object.entries(D().GAS_SOL).map(([k, v]) => [k, v.name]), 0)]) + slider("gasT", $t("温度"), 0, 60, 1, 0) + slider("gasP", $t("圧力 (気圧)"), 1, 5, 0.5, 0) + `<div id="gasOut" class="perf"></div></div>`;
    // 溶解度積
    h += $t(`<div class="entool"><div class="stt">溶けにくい塩: 溶解度積 Ksp</div>{0}`, [select("ksp", D().KSP.map((k, i) => [i, k[0]]), 0)]) +
      slider("qa", $t("陽イオン濃度 (10^x mol/L)"), -7, 0, 0.5, 0) + slider("qb", $t("陰イオン濃度 (10^x mol/L)"), -7, 0, 0.5, 0) + slider("cc", $t("共通イオン(陰イオン)を加える (10^x)"), -9, 0, 0.5, 0) + `<div id="kspOut" class="perf"></div></div>`;
    return h;
  }
  const solAt = (id, T) => interp(D().SOLUB_T, D().SOLUB[id].S, T);
  function updateSolution() {
    const ids = solSubs(); if (!ids.length || !has("solubility")) return;
    const sp = D().SOLUB[st.sol]; if (!sp) return;
    setLab("solT", st.solT + " ℃"); setLab("amt", st.amt + " g"); setLab("T1", st.T1 + " ℃"); setLab("T2", st.T2 + " ℃"); setLab("demoT2", st.demoT2 + " ℃");
    setLab("gasT", st.gasT + " ℃"); setLab("gasP", st.gasP + $t(" 気圧")); setLab("qa", "10^" + st.qa); setLab("qb", "10^" + st.qb); setLab("cc", st.cc <= -9 ? $t("なし") : "10^" + st.cc);
    const ys = sp.S, ymax = Math.max(...ys) * 1.1;
    setHTML("solPlot", plot([{ pts: D().SOLUB_T.map((t, i) => [t, ys[i]]) }], { x0: 0, x1: 100, y0: 0, y1: ymax, xl: $t("温度 (℃)"), yl: $t("g/100g水"), marks: [{ x: st.solT, y: solAt(st.sol, st.solT) }] }));
    setHTML("solOut", $t(`{0}は {1}℃で水100 gに <b>{2} g</b> まで溶ける。<br><small>{3}</small>`, [items()[st.sol].name, st.solT, fmt(solAt(st.sol, st.solT)), sp.note]));
    const s1 = solAt(st.sol, st.T1), s2 = solAt(st.sol, st.T2), dis = Math.min(st.amt, s1), left = Math.max(0, st.amt - s1), cry = Math.max(0, dis - s2);
    setHTML("recOut", $t(`{0}℃の溶解度 {1} g → {2}。<br>{3}℃まで冷やすと、溶解度は {4} g → 結晶 <b>{5} g</b> が析出({6}%を回収)。`, [st.T1, fmt(s1), left > 0 ? $t(`<b>{0} g が溶け残り</b>(飽和溶液)`, [fmt(left)]) : $t("すべて溶けた"), st.T2, fmt(s2), fmt(cry), st.amt ? (cry / st.amt * 100).toFixed(0) : 0]));
    if (left > 0) grant("saturated_solution"); if (cry > 0.5) grant("recrystallization", has("saturated_solution"));
    if (D().SOLUB.saltpeter && D().SOLUB.salt) {
      const kc = Math.max(0, 50 - solAt("saltpeter", st.demoT2)), nc = Math.max(0, 20 - solAt("salt", st.demoT2));
      setHTML("demoOut", $t(`硝酸カリウムの結晶 <b>{0} g</b>、食塩の結晶 <b>{1} g</b>。<br>{2}`, [fmt(kc), fmt(nc), nc < 0.05 && kc > 0 ? $t("食塩は溶けたまま。<b>純粋な硝酸カリウム</b>が取り出せた。") : kc > 0 ? $t("食塩も混ざってしまった(冷やしすぎ)。") : $t("まだ結晶は出ない。もっと冷やそう。")]));
      if (nc < 0.05 && kc > 5) grant("recrystallization", has("saturated_solution") || true);
    }
    const g = D().GAS_SOL[st.gas], sg = interp(D().GAS_SOL_T, g.S, st.gasT) * st.gasP;
    setHTML("gasOut", $t(`{0}は {1}℃・{2}気圧で水100 gに <b>{3} g</b> 溶ける。<br><small>{4}</small><br><small>圧力が2倍になると溶ける量も2倍(ヘンリーの法則)。温度を上げると、気体は逆に溶けにくくなる。</small>`, [g.name, st.gasT, st.gasP, fmt(sg), g.note]));
    if (st.gasP !== 1) grant("henry_law");
    // Ksp
    const k = D().KSP[+st.ksp], [nm, Ksp, a, b, M, ci, ai] = k, c = st.cc <= -9 ? 0 : Math.pow(10, st.cc);
    const f = (s) => Math.pow(a * s, a) * Math.pow(b * s + c, b) - Ksp; let lo = 0, hi = 10; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
    const s = (lo + hi) / 2, A = Math.pow(10, st.qa), Bc = Math.pow(10, st.qb), Q = Math.pow(A, a) * Math.pow(Bc, b);
    setHTML("kspOut", $t(`{0}: Ksp = {1}<br>{2}溶解度 <b>{3} mol/L</b>({4} g/L)<br>`, [nm, Ksp.toExponential(1), c ? $t(`共通イオン {0} mol/L があるとき`, [c.toExponential(1)]) : $t("純水への"), s.toExponential(2), (s * M).toExponential(2)]) +
      `[${ci}]${a > 1 ? "^" + a : ""}[${ai}]${b > 1 ? "^" + b : ""} = ${Q.toExponential(1)} <b>${Q > Ksp ? $t("> Ksp → 沈殿する") : $t("< Ksp → 溶けたまま")}</b>`);
    if (st.qa !== -3 || st.qb !== -3) grant("ksp", has("ionization")); if (c > 0) grant("common_ion_effect", has("ksp"));
  }

  // ---------------- 化学平衡 ----------------
  const eqRx = () => D().EQUILIBRIA.find((e) => e.id === st.eq);
  function equilibrium(rx, TK, P, n) {
    const nu = rx.sp.map((s) => s[1]), dn = nu.reduce((p, q) => p + q, 0);
    const Tr = rx.Tref || 298.15, lnK = (rx.Kref ? Math.log(rx.Kref) : -rx.dG * 1000 / (R * Tr)) - (rx.dH * 1000 / R) * (1 / TK - 1 / Tr);
    let lo = -Infinity, hi = Infinity;
    nu.forEach((v, i) => { if (v > 0) lo = Math.max(lo, -n[i] / v); else hi = Math.min(hi, n[i] / -v); });
    if (!isFinite(lo)) lo = -1e3; if (!isFinite(hi)) hi = 1e3;
    const f = (x) => { let tot = 0; const ns = n.map((q, i) => { const v = Math.max(q + nu[i] * x, 1e-300); tot += v; return v; }); let s = dn * Math.log(P); nu.forEach((v, i) => { s += v * Math.log(ns[i] / tot); }); return s - lnK; };
    for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
    const x = (lo + hi) / 2;
    return { x, ns: n.map((q, i) => Math.max(0, q + nu[i] * x)), K: Math.exp(lnK), dn };
  }
  function equilibriumHTML() {
    if (!has("reversible_reaction")) return lock($t("アンモニアの合成など、反応が途中で止まる現象を発見すると、「可逆反応」が分かる。"));
    const rx = eqRx(); if (!st.eqN || st.eqN.length !== rx.sp.length) st.eqN = [...rx.n0];
    let h = $t(`<p class="lead">反応は、行ったり来たりしながら、やがて釣り合う。条件を変えて、平衡がどう動くか見よう。</p>`);
    h += `<div class="entool">${select("eq", D().EQUILIBRIA.map((e) => [e.id, e.name]), 1)}<div class="eqline" style="font-size:16px">${rx.eq}</div>` +
      slider("eqT", $t("温度"), rx.T[0] - 273, rx.T[1] - 273, 5, 1) + (rx.sp.some((s, i) => true) ? slider("eqP", $t("全圧 (気圧)"), 1, 400, 1, 1) : "") +
      `${rx.sp.map((s, i) => $t(`<div class="drow"><span class="dl">{0} (初期量)</span><button class="mini" data-da="n-" data-i="{1}">−</button><b id="n_{2}" class="dv" style="flex:1;text-align:center"></b><button class="mini" data-da="n+" data-i="{3}">＋</button></div>`, [s[0], i, i, i])).join("")}` +
      `<div id="eqVis"></div><div id="eqOut" class="perf"></div></div>`;
    if (rx.note) h += `<p class="mdesc">${rx.note}</p>`;
    // 弱酸
    h += $t(`<div class="entool"><div class="stt">弱酸・弱塩基の電離平衡</div>{0}`, [select("wa", D().WEAK_ACIDS.map((w, i) => [i, w.name]), 1)]) +
      slider("waC", $t("濃度 (10^x mol/L)"), -4, 0, 0.25, 1) + slider("waCb", $t("共通イオンを加える (10^x mol/L)"), -9, 0, 0.5, 1) + `<div id="waOut" class="perf"></div></div>`;
    return h;
  }
  function updateEquilibrium() {
    if (!has("reversible_reaction")) return;
    const rx = eqRx(); if (!st.eqN || st.eqN.length !== rx.sp.length) st.eqN = [...rx.n0];
    const TK = st.eqT + 273.15; setLab("eqT", st.eqT + " ℃ (" + (st.eqT + 273).toFixed(0) + " K)"); setLab("eqP", st.eqP + $t(" 気圧"));
    st.eqN.forEach((v, i) => setHTML("n_" + i, v.toFixed(1) + " mol"));
    const r = equilibrium(rx, TK, st.eqP, st.eqN), prod = rx.sp.map((s, i) => (s[1] > 0 ? r.ns[i] : 0)).reduce((p, q) => p + q, 0);
    const tot = r.ns.reduce((p, q) => p + q, 0);
    const bars = rx.sp.map(([nm, nu], i) => `<div class="ebar"><span>${nm}</span><i style="width:${Math.min(100, r.ns[i] / Math.max(...r.ns, 1e-9) * 100)}%;background:${nu > 0 ? "#6ec1b0" : "#e8a33d"}"></i><b>${r.ns[i].toFixed(3)} mol</b></div>`).join("");
    let vis = "";
    if (rx.colors) { const frac = r.ns[0] / tot; vis = $t(`<div class="tflask"><div class="liquid" style="background:{0};opacity:{1};height:75%"></div></div><div class="cap" style="text-align:center">フラスコの色(褐色 = NO₂)</div>`, [rx.colors[0], (0.15 + 0.85 * Math.min(1, frac * 1.6)).toFixed(2)]); }
    setHTML("eqVis", bars + vis);
    let shift = "";
    if (st.eqPrev !== null && st.eqLast) {
      const d = prod - st.eqPrev, upT = st.eqT > (st.eqPrevT === undefined ? st.eqT : st.eqPrevT), upP = st.eqP > (st.eqPrevP === undefined ? st.eqP : st.eqPrevP);
      const why = { T: rx.dH < 0 ? (upT ? $t("温度を上げると、熱を吸収する向き(逆反応)に傾く") : $t("温度を下げると、熱を出す向き(正反応)に傾く")) : (upT ? $t("温度を上げると、熱を吸収する向き(正反応)に傾く") : $t("温度を下げると、熱を出す向き(逆反応)に傾く")),
        P: r.dn === 0 ? "" : (upP ? $t("圧力を上げると、気体の分子数が減る向きに動く") : $t("圧力を下げると、気体の分子数が増える向きに動く")), n: $t("加えた物質を減らす向き(取り除いた物質を補う向き)に動く") }[st.eqLast];
      shift = Math.abs(d) < 1e-6 ? $t(`<br>平衡は<b>動かない</b>。{0}`, [st.eqLast === "P" && r.dn === 0 ? $t("(気体の分子数が変わらないので、圧力は無関係)") : ""]) : $t(`<br>前の状態から、<b>{0}</b>へ移動。<small>{1}</small>`, [d > 0 ? $t("生成物側(→)") : $t("反応物側(←)"), why || ""]);
      grant("le_chatelier");
    }
    st.eqPrev = prod; st.eqPrevT = st.eqT; st.eqPrevP = st.eqP;
    const x0 = rx.sp.filter((s) => s[1] < 0).map((s) => s[0]);
    setHTML("eqOut", $t(`K({0}℃) = <b>{1}</b>{2}<br>生成物の量 <b>{3} mol</b>{4} (反応の進み ξ = {5}){6}`, [st.eqT, r.K.toExponential(2), r.dn ? $t("(分圧の単位は気圧)") : "", prod.toFixed(3), st.eqN.length ? "" : "", r.x.toFixed(3), shift]));
    grant("equilibrium"); grant("equilibrium_constant", has("stoichiometry"));
    // 弱酸
    const w = D().WEAK_ACIDS[+st.wa], C = Math.pow(10, st.waC), Cb = st.waCb <= -9 ? 0 : Math.pow(10, st.waCb);
    setLab("waC", "10^" + st.waC + " = " + C.toExponential(1) + " mol/L"); setLab("waCb", st.waCb <= -9 ? $t("なし") : "10^" + st.waCb);
    const x = (-(Cb + w.Ka) + Math.sqrt((Cb + w.Ka) ** 2 + 4 * w.Ka * C)) / 2, pH = w.base ? 14 + Math.log10(x) : -Math.log10(x), alpha = x / C;
    setHTML("waOut", $t(`Ka = {0}　{1} = {2} mol/L<br>pH = <b>{3}</b>　電離度 α = <b>{4}%</b><br><small>{5}</small>`, [w.Ka.toExponential(1), w.base ? "[OH⁻]" : "[H⁺]", x.toExponential(2), pH.toFixed(2), (alpha * 100).toFixed(2), Cb ? $t("共通イオン(") + w.salt + $t(")を加えると、電離が抑えられ、pHの変化が小さい(緩衝作用)。") : $t("薄めるほど電離度は大きくなる(オストワルトの希釈律)。")]));
    grant("ionization_degree", has("ionization"));
  }

  // ---------------- 反応速度 ----------------
  const kRx = () => D().KINETICS.find((k) => k.id === st.kin);
  function kRate(rx, TC, cat, pow) {
    const TK = TC + 273.15, Ea = (cat && rx.catalyst ? rx.catalyst.Ea : rx.Ea) * 1000;
    const A = rx.k298 * Math.exp(rx.Ea * 1000 / (R * 298.15)); // 頻度因子(触媒でも変わらない)
    let k = A * Math.exp(-Ea / (R * TK));
    if (pow && rx.powder) k *= rx.powder;
    return k;
  }
  function kineticsHTML() {
    if (!has("reaction_rate")) return lock($t("熱の出る反応を、温度計で観察すると、「反応速度」の考え方が見えてくる。"));
    const rx = kRx(); if (st.kT < rx.T[0] || st.kT > rx.T[1]) st.kT = Math.max(rx.T[0], Math.min(rx.T[1], st.kT));
    let h = $t(`<p class="lead">反応には、一瞬のものも、何年もかかるものもある。温度、濃度、触媒、表面積で、速さはどう変わるか。</p>`);
    h += `<div class="entool">${select("kin", D().KINETICS.map((k) => [k.id, k.name]), 2)}` + slider("kT", $t("温度"), rx.T[0], rx.T[1], 1, 2) + slider("kC", $t("初期濃度 (mol/L)"), 0.1, 2, 0.1, 2);
    h += `<div class="drow">${rx.catalyst ? $t(`<label class="chk"><input type="checkbox" data-dchk="kCat" data-dsub="2" {0}> 触媒を加える({1})</label>`, [st.kCat ? "checked" : "", rx.catalyst.name]) : ""}${rx.powder ? $t(`<label class="chk"><input type="checkbox" data-dchk="kPow" data-dsub="2" {0}> 粉末にする(表面積 ×{1})</label>`, [st.kPow ? "checked" : "", rx.powder]) : ""}</div>`;
    h += `<div id="kinPlot"></div><div id="kinOut" class="perf"></div></div><p class="mdesc">${rx.note}</p>`;
    if (has("radioactivity")) h += $t(`<div class="entool"><div class="stt">放射性元素の崩壊(半減期)</div>{0}`, [select("dec", D().DECAY.map((d) => [d.id, d.name]), 2)]) + slider("decN", $t("経過時間(半減期の何倍か)"), 0, 6, 0.1, 2) + `<div id="decPlot"></div><div id="decOut" class="perf"></div></div>`;
    return h;
  }
  function updateKinetics() {
    if (!has("reaction_rate")) return;
    const rx = kRx(); setLab("kT", st.kT + " ℃"); setLab("kC", st.kC.toFixed(1) + " mol/L"); setLab("decN", st.decN.toFixed(1) + $t(" 倍"));
    const k = kRate(rx, st.kT, st.kCat, st.kPow), C0 = st.kC;
    const half = rx.order === 1 ? Math.LN2 / k : 1 / (k * C0), t90 = rx.order === 1 ? Math.LN10 / k : 9 / (k * C0);
    const cf = (t) => (rx.order === 1 ? C0 * Math.exp(-k * t) : C0 / (1 + k * C0 * t));
    const tmax = half * 4, pts = []; for (let i = 0; i <= 60; i++) { const t = tmax * i / 60; pts.push([t, cf(t)]); }
    const unit = tmax < 120 ? [1, $t("秒")] : tmax < 7200 ? [60, $t("分")] : tmax < 172800 ? [3600, $t("時間")] : tmax < 6e7 ? [86400, $t("日")] : [3.156e7, $t("年")];
    setHTML("kinPlot", plot([{ pts: pts.map(([t, c]) => [t / unit[0], c]) }], { x0: 0, x1: tmax / unit[0], y0: 0, y1: C0 * 1.05, xl: $t("時間 (") + unit[1] + ")", yl: $t("濃度 mol/L"), marks: [{ x: half / unit[0], y: C0 / 2 }] }));
    const k10 = kRate(rx, Math.min(rx.T[1] + 10, st.kT + 10), st.kCat, st.kPow) / k;
    setHTML("kinOut", $t(`速度定数 k = <b>{0}</b> {1}({2}次反応)<br>半減期 <b>{3}</b>　90%反応するまで <b>{4}</b><br>初期の速さ v = k·C{5} = {6} mol/(L·s)<br><small>温度を10℃上げると、速さは約 {7} 倍</small>`, [k.toExponential(2), rx.order === 1 ? "s⁻¹" : "L/(mol·s)", rx.order, fmtTime(half), fmtTime(t90), rx.order === 2 ? "²" : "", (k * Math.pow(C0, rx.order)).toExponential(2), k10.toFixed(1)]));
    const d = D().DECAY.find((x) => x.id === st.dec);
    if (d && document.getElementById("decPlot")) {
      const frac = Math.pow(0.5, st.decN), dp = []; for (let i = 0; i <= 60; i++) { const n = 6 * i / 60; dp.push([n, Math.pow(0.5, n) * 100]); }
      setHTML("decPlot", plot([{ pts: dp }], { x0: 0, x1: 6, y0: 0, y1: 105, xl: $t("半減期の数"), yl: $t("残り %"), marks: [{ x: st.decN, y: frac * 100 }] }));
      setHTML("decOut", $t(`{0}の半減期は <b>{1}</b>。<br>{2}倍({3})たつと、<b>{4}%</b>が残る。<br><small>放射性崩壊は、温度・圧力・化学結合によらず、半減期がいつも一定。</small>`, [d.name, fmtTime(d.t12), st.decN.toFixed(1), fmtTime(d.t12 * st.decN), (frac * 100).toFixed(1)]));
      grant("half_life", has("radioactivity"));
    }
  }

  // ---------------- 公開 ----------------
  const renders = [solutionHTML, equilibriumHTML, kineticsHTML];
  const updates = [updateSolution, updateEquilibrium, updateKinetics];
  function after(i) { updates[i](); }
  function attach() {
    document.addEventListener("input", (e) => {
      const t = e.target; if (!t || !t.dataset || t.dataset.din === undefined) return;
      const key = t.dataset.din, sub = +t.dataset.dsub, v = parseFloat(t.value);
      if (sub === 1 && (key === "eqT" || key === "eqP")) st.eqLast = key === "eqT" ? "T" : "P";
      st[key] = v;
      if (sub === 2) { if (key === "kT") grant("arrhenius", has("activation_energy")); if (key === "kC") grant("rate_law", has("concentration")); }
      updates[sub]();
    });
    document.addEventListener("change", (e) => {
      const t = e.target; if (!t || !t.dataset) return;
      if (t.dataset.dsel !== undefined) { const key = t.dataset.dsel, sub = +t.dataset.dsub; st[key] = isNaN(+t.value) || key === "sol" || key === "gas" || key === "kin" || key === "dec" || key === "eq" ? t.value : +t.value; if (key === "eq") { st.eqN = null; st.eqPrev = null; st.eqLast = null; const rx = eqRx(); st.eqT = Math.round(((rx.T[0] + rx.T[1]) / 2) - 273); st.eqP = rx.id === "no2" || rx.id === "hi" ? 1 : st.eqP; api.render(); return; } if (key === "kin") { const rx = kRx(); st.kT = Math.max(rx.T[0], Math.min(rx.T[1], st.kT)); st.kCat = false; st.kPow = false; api.render(); return; } if (key === "dec" || key === "gas" || key === "sol" || key === "ksp" || key === "wa") { updates[sub]();  return; } updates[sub](); }
      if (t.dataset.dchk) { st[t.dataset.dchk] = t.checked; if (t.dataset.dchk === "kPow") grant("collision_theory"); updates[+t.dataset.dsub](); }
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-da]"); if (!b) return;
      const a = b.dataset.da, i = +b.dataset.i;
      if (a === "n+" || a === "n-") { st.eqN[i] = Math.max(0, +(st.eqN[i] + (a === "n+" ? 0.5 : -0.5)).toFixed(1)); st.eqLast = "n"; updateEquilibrium(); }
    });
  }
  window.EODX = {
    subs: base.subs.concat([$t("溶解度"), $t("平衡"), $t("反応速度")]),
    init(a) { base.init(a); api = a; attach(); },
    render(i) { return i < n0 ? base.render(i) : renders[i - n0](); },
    after(i) { if (i < n0) base.after(i); else after(i - n0); },
    onRecipe: base.onRecipe,
  };
})();

;
/* ---- historyui.js ---- */
// 化学史: 年表・科学者・歴史の転換点・クイズ(化学タブのサブタブ)。dynui.js の後、game.js の前に読み込む。
(function () {
  "use strict";
  const base = window.EODX; if (!base) return;
  let api = null;
  const D = () => api.DATA, S = () => api.S(), has = (id) => api.has(id) || S().cheat, items = () => api.items;
  const n0 = base.subs.length;
  const H = () => { const s = S(); if (!s.hh) s.hh = { read: {}, solved: {}, ok: 0, tot: 0 }; return s.hh; };
  const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const st = { period: 0, person: null, q: null, ans: null };

  // ---- 年の読み取り ----
  function parseYear(note) {
    if (!note) return null;
    let m = note.match(/約(\d+)年前/); if (m) return 2000 - +m[1];
    m = note.match(/紀元前(\d+)年/); if (m) return -+m[1];
    m = note.match(/(\d{3,4})年代/); if (m) return +m[1] + 50;
    m = note.match(/(\d{3,4})年/); if (m) return +m[1];
    return null;
  }
  const personOf = (note) => (note || "").replace(/^[^年]*年(前|代)?\s*/, "").replace(/\(.*?\)/g, "").trim();
  const yearText = (note) => { const m = (note || "").match(/^(約\d+年前|紀元前\d+年|\d{3,4}年代|\d{3,4}年)/); return m ? m[1] : ""; };
  let cache = null;
  function events() {
    if (cache) return cache;
    cache = D().ITEM_ROWS.filter((r) => r[6] && parseYear(r[6]) !== null && ["element", "compound", "material", "concept", "tool"].includes(r[3]))
      .map((r) => ({ id: r[0], name: r[1], emoji: r[2], type: r[3], note: r[6], y: parseYear(r[6]), yt: yearText(r[6]), who: personOf(r[6]) })).sort((a, b) => a.y - b.y);
    return cache;
  }
  const PERIODS = [[$t("すべて"), -1e9, 1e9], [$t("古代・先史(〜500年)"), -1e9, 500], [$t("中世(500〜1600年)"), 500, 1600], [$t("17〜18世紀(1600〜1800年)"), 1600, 1800], [$t("19世紀"), 1800, 1900], [$t("20世紀前半"), 1900, 1950], [$t("20世紀後半〜"), 1950, 1e9]];
  const peopleOf = (note) => (D().PEOPLE || []).filter((p) => note && note.includes(p.key));
  const personUnlocked = (p) => p.works.some((id) => has(id)) || events().some((e) => e.note.includes(p.key) && has(e.id));
  const epUnlocked = (ep) => ep.need.some((id) => has(id));

  // ---- 年表 ----
  function timeline() {
    const [lab, lo, hi] = PERIODS[st.period], ev = events().filter((e) => e.y >= lo && e.y < hi);
    const mine = events().filter((e) => has(e.id)).length;
    let h = $t(`<p class="lead">元素・化合物・概念の発見や発明を、年代順に並べました。あなたが追体験した発見は、色が付きます。({0} / {1})</p>`, [mine, events().length]);
    h += `<div class="chips msub">` + PERIODS.map((p, i) => `<button data-hq="per" data-i="${i}" class="${st.period === i ? "on" : ""}">${p[0]}</button>`).join("") + `</div>`;
    h += `<div class="hl">` + ev.map((e) => {
      const got = has(e.id);
      return `<div class="hrow ${got ? "got" : "unk"}" id="hy-${e.id}"><div class="hy">${esc(e.yt)}</div><div class="hb">${got ? `<b>${e.emoji} ${esc(e.name)}</b> <small>${esc(e.who)}</small>` : $t(`<span class="muted">❔ まだ、見つけていない発見</span>`)}</div></div>`;
    }).join("") + `</div>`;
    return h || "";
  }
  // ---- 科学者 ----
  function people() {
    const P = D().PEOPLE || [], got = P.filter(personUnlocked);
    let h = $t(`<p class="lead">発見に関わった科学者たちです。関連する発見をすると、読めるようになります。({0} / {1})</p>`, [got.length, P.length]);
    if (st.person !== null && P[st.person] && personUnlocked(P[st.person])) {
      const p = P[st.person];
      h += $t(`<button data-hq="back">← 一覧へ</button><div class="why"><b>{0} {1}</b> <small>{2}・{3}</small><p>{4}</p>`, [p.emoji, esc(p.name), esc(p.life), esc(p.country), esc(p.bio)]) +
        $t(`<p><small>この人の業績に、関係する発見: {0}</small></p></div>`, [p.works.filter((id) => items()[id]).map((id) => `<span class="chip ${has(id) ? "ok" : ""}">${items()[id].emoji}${esc(items()[id].name)}</span>`).join("")]);
      return h;
    }
    h += P.map((p, i) => personUnlocked(p) ? $t(`<div class="cx"><div class="e">{0}</div><div><h4>{1} <small>{2}・{3}</small></h4><p>{4}…</p><button data-hq="pick" data-i="{5}">読む</button></div></div>`, [p.emoji, esc(p.name), esc(p.life), esc(p.country), esc(p.bio.slice(0, 50)), i]) : "").join("") || $t('<p class="lead">まだ、読める人物は、いません。</p>');
    return h;
  }
  // ---- 歴史の転換点 ----
  function episodes() {
    const E = D().EPISODES || [], got = E.filter(epUnlocked);
    let h = $t(`<p class="lead">化学の歴史を、変えた出来事です。あなたの発見と、結びつけて、読みましょう。初めて読むと、知識+3。({0} / {1})</p>`, [got.length, E.length]);
    h += E.map((ep, i) => {
      if (!epUnlocked(ep)) return $t(`<div class="cx unk2"><div class="e">❔</div><div><h4>まだ、読めません</h4><p>関連する発見が、必要です。</p></div></div>`);
      const open = st.ep === i, read = H().read[ep.id];
      return `<div class="cx"><div class="e">${ep.emoji}</div><div><h4>${esc(ep.title)} <small>${esc(ep.years)}${read ? $t("・既読") : ""}</small></h4>` +
        (open ? ep.body.map((t) => `<p>${esc(t)}</p>`).join("") + $t(`<p class="use">💡 {0}</p><p><small>あなたの発見: {1}</small></p><button data-hq="ep" data-i="-1">閉じる</button>`, [esc(ep.lesson), ep.links.filter((id) => items()[id]).map((id) => `<span class="chip ${has(id) ? "ok" : ""}">${items()[id].emoji}${esc(items()[id].name)}</span>`).join("")]) : $t(`<button data-hq="ep" data-i="{0}">読む</button>`, [i])) + `</div></div>`;
    }).join("");
    return h;
  }
  // ---- クイズ ----
  function pool() { return events().filter((e) => has(e.id) && e.y > 0 && e.who && e.who.length <= 14 && !/発見$/.test(e.who) && !/^他/.test(e.who)); }
  function makeQ() {
    const pl = pool(); if (pl.length < 4) return null;
    const pick = pl[Math.floor(Math.random() * pl.length)], type = Math.random() < 0.5 ? "who" : "year";
    const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    if (type === "who") {
      const dist = shuffle([...new Set(pl.map((e) => e.who).filter((w) => w !== pick.who))]).slice(0, 3);
      return { type, e: pick, text: $t(`「{0}」の発見・発明に、関わったのは?`, [pick.name]), opts: shuffle([pick.who, ...dist]), ans: pick.who };
    }
    const years = [...new Set(pl.map((e) => e.yt).filter((y) => y !== pick.yt))].sort((a, b) => Math.abs(parseYear(a) - pick.y) - Math.abs(parseYear(b) - pick.y)).slice(0, 6);
    const dist = shuffle(years).slice(0, 3);
    return { type, e: pick, text: $t(`「{0}」は、いつごろの発見・発明?`, [pick.name]), opts: shuffle([pick.yt, ...dist]), ans: pick.yt };
  }
  function quiz() {
    const h0 = H();
    let h = $t(`<p class="lead">これまでの発見から、化学史のクイズです。初めての正解で、知識+1。(正解 {0} / 挑戦 {1})</p>`, [h0.ok, h0.tot]);
    if (pool().length < 4) return h + $t('<p class="lead">🔒 年代の分かる発見が、4つ以上、必要です。</p>');
    if (!st.q) st.q = makeQ();
    const q = st.q; if (!q) return h;
    h += `<div class="why"><b>${esc(q.text)}</b></div><div class="ind-row">` + q.opts.map((o) => {
      const cls = st.ans === null ? "" : o === q.ans ? "primary" : o === st.ans ? "warnb" : "";
      return `<button class="${cls}" data-hq="ans" data-v="${esc(o)}" ${st.ans !== null ? "disabled" : ""}>${esc(o)}</button>`;
    }).join("") + `</div>`;
    if (st.ans !== null) {
      const ok = st.ans === q.ans, bio = peopleOf(q.e.note)[0];
      h += $t(`<div class="why"><b>{0}</b><p>{1} {2}: {3}</p>{4}</div><button class="primary" data-hq="next">次の問題</button>`, [ok ? $t("✅ 正解!") : $t("❌ 残念"), q.e.emoji, esc(q.e.name), esc(q.e.note), bio ? `<p>${bio.emoji} ${esc(bio.name)}(${esc(bio.life)}): ${esc(bio.bio)}</p>` : ""]);
    }
    return h;
  }
  const renders = [timeline, people, episodes, quiz];

  function attach() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-hq]"); if (!b) return;
      const a = b.dataset.hq, i = +b.dataset.i;
      if (a === "per") st.period = i;
      else if (a === "pick") st.person = i;
      else if (a === "back") st.person = null;
      else if (a === "ep") {
        st.ep = i < 0 ? null : i;
        const ep = (D().EPISODES || [])[i];
        if (ep && !H().read[ep.id]) { H().read[ep.id] = 1; S().pt += 3; api.say($t(`📖 「{0}」を読んだ(知識+3)`, [ep.title])); if (window.JOURNAL) JOURNAL.add(S(), { t: "read", title: ep.title }); api.toast($t("📖 知識 +3")); api.save(); }
      } else if (a === "ans") {
        const q = st.q; if (!q || st.ans !== null) return;
        st.ans = b.dataset.v; const h0 = H(); h0.tot++;
        if (st.ans === q.ans) { h0.ok++; if (!h0.solved[q.e.id]) { h0.solved[q.e.id] = 1; S().pt += 1; api.toast($t("✅ 正解! 知識 +1")); } else api.toast($t("✅ 正解!")); }
        api.save();
      } else if (a === "next") { st.q = null; st.ans = null; }
      api.render();
    });
  }
  // 発見のカード: 科学者の紹介
  window.HIST = {
    focus(id) { const e = events().find((x) => x.id === id); if (!e) return false; const i = PERIODS.findIndex((p, k) => k > 0 && e.y >= p[1] && e.y < p[2]); st.period = i > 0 ? i : 0; return true; },
    hasYear(id) { return events().some((x) => x.id === id); },
    // 学習の進み具合の集計(チートモードを除いた、実際の発見で、数える)
    stats() {
      const rl = (id) => api.has(id), ev = events(), P = D().PEOPLE || [], EP = D().EPISODES || [];
      return { events: { got: ev.filter((e) => rl(e.id)).length, total: ev.length }, people: { got: P.filter((p) => p.works.some(rl) || ev.some((e) => e.note.includes(p.key) && rl(e.id))).length, total: P.length }, episodes: { unlocked: EP.filter((ep) => ep.need.some(rl)).length, total: EP.length } };
    },
    cardHtml(id) {
      if (!api) return "";
      const r = D().ITEM_ROWS.find((x) => x[0] === id); if (!r || !r[6]) return "";
      const ps = peopleOf(r[6]); if (!ps.length) return "";
      return $t(`<div class="why"><b>🕰️ 化学史</b>`) + ps.slice(0, 2).map((p) => `<p>${p.emoji} <b>${esc(p.name)}</b>(${esc(p.life)}・${esc(p.country)}): ${esc(p.bio.length > 90 ? p.bio.slice(0, 90) + "…" : p.bio)}</p>`).join("") + $t(`<p><small>化学タブの「科学者」「歴史の転換点」で、詳しく読めます。</small></p></div>`);
    },
    newEpisodes() { // 新しく読めるようになった転換点
      if (!api) return [];
      const h0 = H(); h0.seen = h0.seen || {};
      const out = (D().EPISODES || []).filter((ep) => epUnlocked(ep) && !h0.seen[ep.id]);
      out.forEach((ep) => { h0.seen[ep.id] = 1; });
      return out;
    },
  };
  window.EODX = {
    subs: base.subs.concat([$t("化学史年表"), $t("科学者"), $t("歴史の転換点"), $t("歴史クイズ")]),
    init(a) { base.init(a); api = a; attach(); },
    render(i) { return i < n0 ? base.render(i) : renders[i - n0](); },
    after(i) { if (i < n0 && base.after) base.after(i); },
    onRecipe: base.onRecipe,
  };
})();

;
/* ---- replayui.js ---- */
// 歴史上の実験の追体験(化学タブのサブタブ)。historyui.js の後、game.js の前に読み込む。
(function () {
  "use strict";
  const base = window.EODX; if (!base) return;
  let api = null;
  const D = () => api.DATA, S = () => api.S(), has = (id) => api.has(id) || S().cheat, items = () => api.items;
  const n0 = base.subs.length;
  const H = () => { const s = S(); if (!s.hh) s.hh = { read: {}, solved: {}, ok: 0, tot: 0 }; if (!s.hh.replay) s.hh.replay = {}; return s.hh; };
  const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const nm = (id) => (items()[id] ? items()[id].name : id);
  const rp = { cur: null, s: {} }; // 実行中の課題の、状態
  const R = () => D().REPLAY;
  const def = (id) => D().REPLAYS.find((x) => x.id === id);
  const state = (id) => (rp.s[id] = rp.s[id] || { m: {}, mis: 0, runs: [], v: {} });

  const LESSON = {
    pauling: $t("主鎖の N−H と C=O が、4つ先のアミノ酸と、水素結合で結びつく、らせん(αヘリックス、1回転あたり約3.6個)が、最も安定。結合の長さ・角度の、正確なデータから、構造を、予測できる。タンパク質の形(折りたたみ)が、働きを決める。"),
    sanger: $t("タンパク質は、アミノ酸が、決まった順序で、つながった鎖。端を標識し、鎖を切って、断片の重なりを、つなぎ合わせると、順序が決まる。この考えで、インスリンの全配列が決まった(1955年)。配列が、働きを、決める。"),
    carothers: $t("縮合重合で、長い鎖を得るには、原料のモル比を1:1に近づけ、反応を、ほぼ完全に進める(水を取り除く)。平均重合度は、(1+r)÷(1+r−2rp)。反応が、99%以上、進んで、はじめて、糸を引ける、長さになる。"),
    avogadro: $t("ファラデー定数(電子1 molの電気量)を、電気素量(電子1個の電気量)で割ると、1 mol あたりの粒子の数(アボガドロ定数、約6.0×10²³)が求まる。別の方法でも、同じ値になることが、原子・分子の実在を、示した。"),
    bragg: $t("X線を結晶に当てると、原子の面で反射した波が、特定の角度で、強め合う(nλ = 2d sinθ)。角度から、面の間隔(約0.28 nm)が測れ、原子の、並び方が分かる。この方法が、DNAやタンパク質の、構造解析にも、使われた。"),
    moseley: $t("元素の特性X線のエネルギーは、原子番号(核の陽子数)で、決まる。周期表の並びの、本当の基準は、原子量ではなく、原子番号。これで、未発見の元素(43、61、72、75番など)の、探索の、指針が、確かになった。"),
    miller: $t("原始地球を、模した気体に、雷のような放電を続けると、アミノ酸ができた。生命の材料は、生命のない環境で、自然にできうる。生命の起源を、化学で、実験的に調べる(化学進化の研究)道を開いた。"),
    watsoncrick: $t("DNAの塩基は、AとT、GとCが、対になる(シャルガフの規則)。X線写真は、らせん構造を示した。この対とらせんを、組み合わせると、二重らせん。一方の鎖が決まれば、他方が決まるので、遺伝情報が、正確に、複製される。"),
    fleming: $t("カビの周りだけ、細菌が育たない。カビが、抗菌物質を出している。ごく微量で、効き、細菌の種類で、効き方が違う。この観察が、フローリーとチェーンらの、ペニシリンの精製と、抗生物質の時代につながった。"),
    brown: $t("目に見えない水の分子が、絶えず、不規則に動いて、微粒子にぶつかるため、粒がふらふらと動く。平均二乗変位は、時間に比例し、温度が高いほど、大きい。ペランは、これを測って、分子の実在を、確かめた(1908年)。"),
    hahn: $t("ウランに中性子を当てると、バリウムができた。ラジウムなら、分別結晶で、濃縮されるはずなのに、されない。原子核が、割れたのだ(核分裂)。化学分析が、物理学の理論(原子核の分裂)を、裏づけた。"),
    bernard: $t("糖を含まない食事でも、血液に糖があり、洗い流した肝臓にも、糖が再び現れた。動物の体は、糖を、自ら作り、一定に保つ(内部環境の恒常性)。のちに、インスリンなどのホルモンによる、調節が、明らかになった。"),
    bunsen: $t("元素は、固有の位置に、スペクトル線を出す。表にない線は、未知の元素のしるし。ブンゼンとキルヒホフは、この方法で、セシウムとルビジウムを発見し、太陽の成分も、調べられるようにした。"),
    boyle: $t("温度が一定なら、気体の圧力と体積の積は、一定(ボイルの法則)。気体は、圧縮すると、圧力が高くなる。この法則が、ポンプ、圧縮機、真空技術の、基礎になった。"),
    gaylussac: $t("圧力が一定なら、気体の体積は、絶対温度に比例する。気体の種類に、よらない。この性質から、絶対零度の考えが、生まれ、気体を冷やして、液体にする、技術につながった。"),
    rutherford: $t("金箔に当てたα粒子の、ごくまれな、大きな跳ね返りから、原子の正電荷と質量は、ごく小さな中心(原子核)に、集中していると分かった。原子は、ほとんど空っぽ。ぶどうパン模型は、覆された。"),
    mendeleev: $t("周期表の空欄の元素の性質を、予測し、のちに、発見された元素と、比べられた。予測と検証が、理論を、強くする。傾向は、予測できるが、融点のように、単純には、予測できない性質もある。"),
    haber: $t("平衡の有利さ(低温・高圧)と、反応の速さ(高温・触媒)の、折り合いを、探すのが、工業プロセスの、条件探し。ハーバーとボッシュは、この折り合いを、約400〜500℃・200気圧付近に、見つけた。"),
    millikan: $t("油滴の電荷は、基本の値(約1.6×10⁻¹⁹ C)の整数倍にしかならない。電気の量には、最小の単位があり、電子という粒子が、存在することを、示した。"),
    lavoisier: $t("天秤で、反応の前後の質量を量ると、燃焼(酸化)は、物質が、空気中の酸素と結びつく変化で、全体の質量は、変わらないことが分かった。これが、質量保存の法則。定量的な測定が、フロギストン説に、決着をつけた。"),
    priestley: $t("水銀灰を熱すると、金属の水銀と、燃焼を助ける気体(酸素)に分かれる。プリーストリーは、結果を、フロギストン説で解釈したが、同じ実験を、ラヴォアジエが、酸素説で、説明し直した。事実は、同じでも、解釈で、結論が変わる。"),
    cavendish: $t("水素と酸素は、体積比2:1で、過不足なく反応する。気体の体積比が、簡単な整数比になるのは、同じ体積の気体に、同じ数の分子が、含まれるから(アヴォガドロの法則)。水の組成が H₂O であることを、示す。"),
    pasteur: $t("同じ分子式でも、左右が、鏡像の関係にある分子(鏡像異性体)がある。一方は、光を右に、もう一方は、左に、同じ角度だけ、回す。等量を混ぜると、打ち消し合って、光を回さない(ラセミ体)。生体の分子は、片方だけを、使う。"),
    faraday: $t("析出する物質の質量は、流れた電気の量(電流×時間)に、比例する。同じ電気の量なら、物質1 mol あたり、必要な電子の数は、イオンの価数で、決まる(Cu²⁺なら、2個)。電気と物質のつながりが、のちの、電子の発見の、手がかりになった。"),
    wohler: $t("無機物から、有機物の尿素ができた。しかも、シアン酸アンモニウムと尿素は、同じ原子数でも、性質が違う異性体。『有機物は、生命の力でしか作れない』という、生気論に、打撃を与え、異性体の概念も、生んだ。"),
  };

  // ---- 部品 ----
  function mcq(id, key, q, opts, ans, why) {
    const s = state(id), got = s.m[key]; // got: {tried:[], ok:bool}
    const tried = (got && got.tried) || [], ok = got && got.ok;
    let h = `<div class="why"><b>${esc(q)}</b></div><div class="ind-row">` + opts.map((o, i) => {
      const cls = ok && i === ans ? "primary" : tried.includes(i) ? "warnb" : "";
      return `<button class="${cls}" data-rp="mcq" data-k="${key}" data-i="${i}" data-ans="${ans}" ${ok ? "disabled" : ""}>${esc(o)}</button>`;
    }).join("") + `</div>`;
    if (ok) h += `<p class="use">✅ ${esc(why)}</p>`; else if (tried.length) h += `<p class="warn">${$t(`❌ 観察したデータを、もう一度、見直してみよう。`)}</p>`;
    return h;
  }
  const done = (id, key) => !!(state(id).m[key] && state(id).m[key].ok);
  const mcqsDone = (id, keys) => keys.every((k) => done(id, k));
  const slider = (key, label, min, max, step, val, unit) => `<div class="drow"><span class="dl">${label}</span><input type="range" class="dr" data-rpin="${key}" min="${min}" max="${max}" step="${step}" value="${val}"><span class="dv"><b id="rpv_${key}">${val}</b> ${unit}</span></div>`;
  const table = (head, rows) => `<table class="rptb"><tr>${head.map((x) => `<th>${x}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;

  // ---- 課題ごとの画面。戻り値: { html, finished } ----
  const views = {
    lavoisier(id) {
      const s = state(id), L = (sealed) => s.v[sealed ? "sealed" : "open"];
      let h = `<div class="ind-row"><button data-rp="lav" data-sealed="0">${$t(`開放した坩堝で、加熱する`)}</button><button data-rp="lav" data-sealed="1">${$t(`密閉したフラスコで、加熱する`)}</button></div>`;
      const o = L(false), c = L(true);
      if (o) h += `<div class="why"><b>${$t(`🔥 開放(坩堝)`)}</b>` + table(["", $t("質量")], [[$t("錫(加熱前)"), o.metalBefore.toFixed(2) + " g"], [$t("加熱後(灰になった錫)"), o.metalAfter.toFixed(2) + " g"]]) + `</div>`;
      if (c) h += `<div class="why"><b>${$t(`🔥 密閉(フラスコ全体)`)}</b>` + table(["", $t("質量")], [[$t("加熱前(フラスコ+錫+空気)"), c.before.toFixed(2) + " g"], [$t("加熱後(密閉したまま)"), c.afterClosed.toFixed(2) + " g"], [$t("栓を開けた(空気が流れ込む音)"), c.afterOpen.toFixed(2) + " g"]]) + `<p class="muted">${$t(`中の錫は、一部が、白い灰に変わっていた。(中の固体の質量: {0} g → {1} g)`, [c.metalBefore.toFixed(2), c.metalAfter.toFixed(2)])}</p></div>`;
      if (!(o && c)) return { html: h + `<p class="lead">${$t(`開放と密閉の、両方を、行って、データを集めよう。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("開放して熱すると、錫の灰は、元の錫より?"), [$t("重くなった"), $t("軽くなった"), $t("変わらない")], 0, $t("重くなった。フロギストンが『逃げる』なら、軽くなるはず。何かが、加わったことになる。"));
      if (done(id, "a")) h += mcq(id, "b", $t("密閉したまま、フラスコ全体の質量は、加熱の前後で?"), [$t("増えた"), $t("減った"), $t("変わらない(0.01 g の測定誤差の範囲)")], 2, $t("変わらない。外から、何も入っていないので、全体の質量は、保存される。"));
      if (done(id, "b")) h += mcq(id, "c", $t("栓を開けると、空気が、流れ込んで、質量が増えた。フラスコの中で、何が起こったと考えられる?"), [$t("フロギストンが、フラスコの外に、逃げた"), $t("空気の一部が、錫と結びついて、フラスコの中の気体が、減った"), $t("錫が、別の元素に、変わった")], 1, $t("空気の一部(のちに、酸素と名づけられた)が、錫と結びついた。だから、灰は重くなり、中の気体が減って、圧力が下がり、栓を開けると、空気が入った。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    priestley(id) {
      const s = state(id), m = s.v.mass || 10;
      let h = `<div class="why"><b>${$t(`🔆 レンズで、水銀灰を加熱する`)}</b></div>` + slider("mass", $t("酸化水銀(水銀灰)"), 1, 20, 1, m, "g") + `<div class="ind-row"><button data-rp="pri">${$t(`レンズで、光を集めて、加熱する`)}</button></div>`;
      if (s.v.res) { const r = s.v.res; h += `<div class="why">` + table(["", $t("量")], [[$t("水銀灰"), r.m + " g"], [$t("できた水銀(銀色の玉)"), r.hg + " g"], [$t("集めた気体の体積(水上置換)"), r.o2mL + " mL"]]) + `<p class="muted">${$t(`気体の体積は、室温・1気圧で、約24 L/mol として、計算している。`)}</p></div>`; }
      if (!s.v.res) return { html: h, finished: false };
      const tests = [["candle", $t("ろうそくを入れる"), $t("炎が、空気中より、はるかに明るく、激しく燃えた!")], ["splint", $t("火種(くすぶる線香)を入れる"), $t("再び、炎を上げて、燃え出した。")], ["lime", $t("石灰水に通す"), $t("白く濁らない。(二酸化炭素ではない)")], ["water", $t("水に、どれだけ溶けるか"), $t("ほとんど、溶けない。(水上置換で、集められる)")]];
      h += `<div class="why"><b>${$t(`🧪 この気体の、性質を調べよう(2つ以上)`)}</b></div><div class="ind-row">` + tests.map((t) => `<button class="${s.v["t_" + t[0]] ? "on" : ""}" data-rp="pritest" data-t="${t[0]}">${t[1]}</button>`).join("") + `</div>`;
      h += tests.filter((t) => s.v["t_" + t[0]]).map((t) => `<p>▶ ${t[1]}: <b>${t[2]}</b></p>`).join("");
      if (tests.filter((t) => s.v["t_" + t[0]]).length < 2) return { html: h, finished: false };
      h += mcq(id, "a", $t("水銀灰 10 g から、得られる酸素は、約何 mL?(2HgO → 2Hg + O₂)"), [$t("約55 mL"), $t("約550 mL"), $t("約5500 mL")], 1, $t("10 g ÷ 216.6 = 0.046 mol の HgO から、O₂ は、半分の 0.023 mol。24 L/mol をかけると、約550 mL。"));
      if (done(id, "a")) h += mcq(id, "b", $t("ろうそくが、空気中より、明るく燃えた理由は?"), [$t("酸素の割合が、空気(約21%)より、高いから"), $t("気体が、熱かったから"), $t("水銀の蒸気が、燃えたから")], 0, $t("ほぼ純粋な酸素なので、約5倍の濃度。燃焼は、酸素との結合だから、激しくなる。"));
      return { html: h, finished: mcqsDone(id, ["a", "b"]) };
    },
    cavendish(id) {
      const s = state(id), h2 = s.v.h2 || 40, o2 = s.v.o2 || 40, runs = s.runs;
      let h = `<div class="why"><b>${$t(`⚡ ユーディオメーター`)}</b>${$t(`: 管に、気体を入れて、電気の火花を飛ばし、反応後の、残りの気体を、測る。`)}</div>` + slider("h2", $t("水素"), 10, 100, 1, h2, "mL") + slider("o2", $t("酸素"), 10, 100, 1, o2, "mL") + `<div class="ind-row"><button data-rp="gas">${$t(`火花を飛ばす`)}</button></div>`;
      if (runs.length) h += table([$t("水素"), $t("酸素"), $t("反応した水素"), $t("反応した酸素"), $t("残った気体"), $t("できた水")], runs.slice(-8).map((r) => [r.h2 + " mL", r.o2 + " mL", r.used.h2 + " mL", r.used.o2 + " mL", r.left.h2 > 0 ? `${$t(`水素 {0} mL`, [r.left.h2])}` : r.left.o2 > 0 ? `${$t(`酸素 {0} mL`, [r.left.o2])}` : $t('<b style="color:#6ee7a8">なし!</b>'), r.waterMg + " mg"]));
      if (!runs.some((r) => r.exact)) return { html: h + `<p class="lead">${$t(`残る気体が、出ない(ちょうど反応しきる)組み合わせを、探そう。`)}</p>`, finished: false };
      h += `<p class="use">${$t(`✅ 残る気体がない比を、見つけた!`)}</p>` + mcq(id, "a", $t("ちょうど、反応しきった、水素と酸素の体積比は?"), ["1 : 1", "2 : 1", "1 : 2"], 1, $t("水素 2 : 酸素 1。同じ温度・圧力では、気体の体積は、分子の数に比例する(アヴォガドロの法則)。"));
      if (done(id, "a")) h += mcq(id, "b", $t("水素2体積と、酸素1体積から、水ができる。水の1分子には、水素原子と酸素原子が、どんな比で、含まれる?"), [$t("水素 : 酸素 = 1 : 1"), $t("水素 : 酸素 = 2 : 1"), $t("水素 : 酸素 = 1 : 2")], 1, $t("2H₂ + O₂ → 2H₂O。水の分子は、水素原子2個と、酸素原子1個からなる(H₂O)。"));
      return { html: h, finished: mcqsDone(id, ["a", "b"]) };
    },
    pasteur(id) {
      const s = state(id), cr = s.v.cr || (s.v.cr = R().crystals(11)), lab = s.v.lab || (s.v.lab = Array(10).fill(null));
      const svg = (c) => { const w = 54, hgt = 54, k = c.size, x0 = 27, y0 = 27, pts = [[-16, -20], [16, -20], [24, 0], [16, 20], [-16, 20], [-24, 0]].map(([x, y]) => [x0 + x * k, y0 + y * k]), p = pts.map((q) => q.join(",")).join(" ");
        const fx = c.side === "R" ? 1 : -1, facet = `${x0 + fx * 24 * k},${y0} ${x0 + fx * 16 * k},${y0 - 20 * k} ${x0 + fx * 16 * k},${y0 + 20 * k}`; // 小さな面が、右か、左に付く
        return `<svg viewBox="0 0 ${w} ${hgt}" width="54" height="54" style="transform:rotate(${c.tilt}deg)"><polygon points="${p}" fill="#7fb0d8" stroke="#cfe6f7" stroke-width="1.2"/><polygon points="${facet}" fill="#e8a33d" stroke="#fff3d0" stroke-width="1"/></svg>`; };
      let h = `<div class="why"><b>${$t(`🔬 顕微鏡で、結晶を観察する`)}</b><p>${$t(`どの結晶にも、橙色の小さな面が、付いている。面が、右側(右型)か、左側(左型)かを、1つずつ、ピンセットで、仕分けよう。`)}</p></div><div class="crow">` +
        cr.map((c, i) => `<div class="cry">${svg(c)}<div class="ind-row"><button class="${lab[i] === "L" ? "on" : ""}" data-rp="lab" data-i="${i}" data-v="L">${$t(`左型`)}</button><button class="${lab[i] === "R" ? "on" : ""}" data-rp="lab" data-i="${i}" data-v="R">${$t(`右型`)}</button></div></div>`).join("") + `</div>`;
      if (!s.v.sorted) {
        if (lab.every((x) => x)) h += `<div class="ind-row"><button class="primary" data-rp="sortdone">${$t(`仕分け完了`)}</button></div>`;
        if (s.v.fail) h += `<p class="warn">${$t(`❌ 仕分けに、まちがいがありました({0}個)。もう一度、面が付いている、側を、よく見よう。`, [s.v.fail])}</p>`;
        return { html: h, finished: false };
      }
      const rot = R().rotation;
      h += `<div class="why"><b>${$t(`🌀 旋光計`)}</b>` + table([$t("溶液"), $t("旋光度")], [[$t("右型の結晶を、溶かした液"), `${$t(`+{0}°(右に回す)`, [rot.R.toFixed(1)])}`], [$t("左型の結晶を、溶かした液"), `${$t(`{0}°(左に回す)`, [rot.L.toFixed(1)])}`], [$t("両方を、等量、混ぜた液"), `${$t(`{0}°(回さない)`, [rot.mix.toFixed(1)])}`]]) + `</div>`;
      h += mcq(id, "a", $t("等量を混ぜると、旋光度が、0になるのは、なぜ?"), [$t("右に回す分と、左に回す分が、同じ大きさで、打ち消し合うから"), $t("溶けて、別の物質に、変わるから"), $t("測定の誤差だから")], 0, $t("鏡像の関係にある分子は、光を、同じ角度だけ、逆向きに回す。等量では、打ち消し合う(ラセミ体)。"));
      if (done(id, "a")) h += mcq(id, "b", $t("右型と左型の酒石酸は、どんな関係の分子?"), [$t("鏡像異性体(原子のつながりは、同じで、立体配置が、鏡像)"), $t("構造異性体(原子のつながりが、違う)"), $t("同位体(中性子の数が、違う)")], 0, $t("鏡像異性体。右手と左手のように、重ね合わせられない。化学的性質は、ほぼ同じだが、光の回し方と、生体への作用が、異なる。"));
      return { html: h, finished: mcqsDone(id, ["a", "b"]) };
    },
    faraday(id) {
      const s = state(id), I = s.v.I || 2, t = s.v.t || 20, runs = s.runs;
      let h = `<div class="why"><b>${$t(`⚡ 硫酸銅の水溶液を、電気分解する`)}</b>${$t(`: 陰極に、銅が析出する。天秤で、析出した銅の質量を、測る。`)}</div>` + slider("I", $t("電流"), 0.5, 5, 0.5, I, "A") + slider("t", $t("時間"), 5, 60, 5, t, $t("分")) + `<div class="ind-row"><button data-rp="far">${$t(`電気分解する`)}</button></div>`;
      if (runs.length) h += table([$t("電流"), $t("時間"), $t("電気の量(電流×時間)"), $t("析出した銅")], runs.slice(-8).map((r) => [r.I + " A", r.t + $t(" 分"), r.Q + " C", r.cu.toFixed(3) + " g"]));
      if (runs.length < 4 || new Set(runs.map((r) => r.Q)).size < 3) return { html: h + `<p class="lead">${$t(`電流と時間を、いろいろ変えて、4回以上(電気の量が、3通り以上)、測ろう。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("電気の量(電流×時間)が、2倍になると、析出する銅の質量は?"), [$t("半分"), $t("変わらない"), $t("2倍")], 2, $t("質量は、電気の量に、比例する(ファラデーの法則)。"));
      if (done(id, "a")) h += mcq(id, "b", $t("電流を2倍にして、時間を半分にすると、析出する銅の質量は?"), [$t("半分"), $t("同じ"), $t("2倍")], 1, $t("電気の量が、同じ(電流×時間)なので、析出する量も、同じ。"));
      if (done(id, "b")) h += mcq(id, "c", $t("銅 1 mol(63.55 g)を析出させるのに、約 193000 C(=96500 C × 2)が必要だった。Cu²⁺ が Cu になるのに、必要な電子の数は?"), [$t("1個"), $t("2個"), $t("4個")], 1, $t("Cu²⁺ + 2e⁻ → Cu。1 mol の電子は 96500 C(ファラデー定数)。銅は 2 mol の電子が、必要。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    wohler(id) {
      const s = state(id), T = R().wohlerTests;
      let h = `<div class="why"><b>${$t(`🧪 結晶の正体を、調べよう`)}</b><p>${$t(`A: 原料のシアン酸アンモニウム / B: 加熱して得た、無色の結晶 / C: 尿から取り出した、尿素。試験を選んで、3つの性質を、比べる(3つ以上)。`)}</p></div><div class="ind-row">` + T.map((t) => `<button class="${s.v["t_" + t.id] ? "on" : ""}" data-rp="wt" data-t="${t.id}">${t.name}</button>`).join("") + `</div>`;
      const ran = T.filter((t) => s.v["t_" + t.id]);
      if (ran.length) h += table([$t("試験"), $t("A シアン酸アンモニウム"), $t("B 加熱後の結晶"), $t("C 尿の尿素")], ran.map((t) => [t.name, t.a, t.b, t.b]));
      if (ran.length < 3 || !ran.some((t) => ["ag", "hno3", "oxalic", "mp"].includes(t.id))) return { html: h + `<p class="lead">${$t(`性質の違いが、分かる試験を、含めて、3つ以上、選ぼう。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("結果から、加熱後の結晶(B)は?"), [$t("シアン酸アンモニウムのまま"), $t("尿素と、同じ性質をもつ、別の物質"), $t("何も分からない")], 1, $t("BはAとは違う性質を示し、Cの尿素と、すべて一致する。加熱で、尿素に変わったと判断できる。"));
      if (done(id, "a")) h += mcq(id, "b", $t("この実験の意義は?"), [$t("無機物から、有機物(尿素)を、人間が、作れた"), $t("尿素が、無機物だと、分かった"), $t("尿素の融点が、分かった")], 0, $t("生物の体の外で、無機物から、尿素(有機物)を作れた。『有機物は、生命力がないと、作れない』という、生気論への、反証になった。"));
      if (done(id, "b")) h += mcq(id, "c", $t("シアン酸アンモニウム(NH₄OCN)と尿素(CO(NH₂)₂)は、同じ原子数なのに、性質が違う。この関係は?"), [$t("異性体"), $t("同素体"), $t("同位体")], 0, $t("分子式が同じで、原子のつながりが違う物質を、異性体という。ヴェーラーの発見は、異性体の概念にもつながった。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    boyle(id) {
      const s = state(id), hh = s.v.h === undefined ? 0 : s.v.h, runs = s.runs;
      let h = `<div class="why"><b>${$t(`🧪 J字管に、水銀を注ぎ足す`)}</b>${$t(`: 閉じた側の、空気の柱の長さ(cm)を、測る。圧力 = 大気圧(760 mmHg) + 水銀の高さの差。`)}</div>` + slider("h", $t("水銀の高さの差"), 0, 1500, 100, hh, "mmHg") + `<div class="ind-row"><button data-rp="boy">${$t(`測定する`)}</button></div>`;
      if (runs.length) h += table([$t("水銀の高さの差"), $t("圧力 P"), $t("空気の柱の長さ L"), "P × L"], runs.slice(-8).map((r) => [r.h + " mmHg", r.P + " mmHg", r.L.toFixed(2) + " cm", r.PV.toLocaleString()]));
      if (runs.length < 5 || new Set(runs.map((r) => r.h)).size < 4) return { html: h + `<p class="lead">${$t(`水銀の高さを変えて、5回以上(4通り以上)、測ろう。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("圧力が2倍になると、空気の柱の長さ(体積)は?"), [$t("2倍"), $t("半分"), $t("変わらない")], 1, $t("半分になる。圧力と体積は、反比例する。"));
      if (done(id, "a")) h += mcq(id, "b", $t("圧力と長さをかけた値(P × L)は?"), [$t("圧力が増すと、増える"), $t("ほぼ一定(測定の誤差の範囲)"), $t("圧力が増すと、減る")], 1, $t("ほぼ一定。温度が、変わらないとき、P × V = 一定(ボイルの法則)。"));
      if (done(id, "b")) h += mcq(id, "c", $t("温度を変えずに、気体を、3分の1の体積に、圧縮すると、圧力は?"), [$t("3分の1"), $t("同じ"), $t("3倍")], 2, $t("3倍。圧縮機は、この性質を使って、気体を高圧にする。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    gaylussac(id) {
      const s = state(id), T = s.v.T === undefined ? 0 : s.v.T, runs = s.runs;
      let h = `<div class="why"><b>${$t(`🌡️ 一定の圧力で、気体を温める`)}</b>${$t(`: 0℃で 1.000 L の気体を、いろいろな温度にして、体積を測る。`)}</div>` + slider("T", $t("温度"), -20, 100, 10, T, "℃") + `<div class="ind-row"><button data-rp="cha">${$t(`測定する`)}</button></div>`;
      if (runs.length) h += table([$t("温度(℃)"), $t("温度(0℃を273.15 K として)"), $t("体積 V"), $t("V ÷ 温度(K)")], runs.slice(-8).map((r) => [r.T + " ℃", r.K + " K", r.V.toFixed(3) + " L", r.VT.toFixed(5)]));
      if (runs.length < 5 || new Set(runs.map((r) => r.T)).size < 5) return { html: h + `<p class="lead">${$t(`温度を変えて、5回以上(5通り)、測ろう。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("体積は、何に、比例して増える?"), [$t("摂氏温度(℃)"), $t("絶対温度(K、−273.15℃を0とする)"), $t("温度によらず、一定")], 1, $t("絶対温度に比例する(V ÷ T が、ほぼ一定)。摂氏温度に比例するなら、0℃で体積が0になってしまう。"));
      if (done(id, "a")) h += mcq(id, "b", $t("V ÷ 温度(K)の値は?"), [$t("ほぼ一定"), $t("温度が上がると、増える"), $t("温度が上がると、減る")], 0, $t("ほぼ一定(約 0.00366 L/K)。気体の種類によらない。"));
      if (done(id, "b")) h += mcq(id, "c", $t("冷やして、グラフを延ばすと、体積が0になる温度は?"), ["0 ℃", $t("約 −273 ℃(絶対零度)"), $t("約 −100 ℃")], 1, $t("約 −273 ℃。これが、絶対零度。実際には、その前に、気体が液体になる。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    rutherford(id) {
      const s = state(id), tot = s.v.tot || [0, 0, 0, 0], N = tot.reduce((a, b) => a + b, 0);
      let h = `<div class="why"><b>${$t(`🎯 α粒子を、金箔に当てる`)}</b><p>${$t(`ぶどうパン模型(トムソン)の、予測: ほとんどの粒子は、まっすぐ進み、わずかに曲がる程度。90°以上、跳ね返る粒子は、ほぼ0。`)}</p></div><div class="ind-row"><button data-rp="rut" data-n="1000">${$t(`1,000個 当てる`)}</button><button data-rp="rut" data-n="5000">${$t(`5,000個 当てる`)}</button><button data-rp="rut" data-n="20000">${$t(`20,000個 当てる`)}</button></div>`;
      const pct = (x) => (N ? (x / N * 100).toFixed(N > 5000 ? 4 : 3) + "%" : "—");
      if (N) h += table([$t("角度"), $t("粒子の数(累計)"), $t("割合")], [[$t("ほぼ直進(〜5°)"), tot[0].toLocaleString(), pct(tot[0])], [$t("少し曲がる(5〜30°)"), tot[1].toLocaleString(), pct(tot[1])], [$t("大きく曲がる(30〜90°)"), tot[2].toLocaleString(), pct(tot[2])], [$t("跳ね返る(90°以上)"), `<b>${tot[3]}</b>`, pct(tot[3])]]) + `<p class="muted">${$t(`これまでに、{0} 個の粒子を、当てた。`, [N.toLocaleString()])}</p>`;
      if (tot[3] < 1) return { html: h + `<p class="lead">${$t(`跳ね返る粒子は、ごくまれ。見つかるまで、続けよう。`)}</p>`, finished: false };
      h += `<p class="use">${$t(`✅ 跳ね返った粒子が、見つかった!(「ティッシュペーパーに、15インチの砲弾を撃って、跳ね返ってきたような、ものだ」— ラザフォード)`)}</p>`;
      h += mcq(id, "a", $t("ほとんどの粒子が、素通りした。原子の内部は?"), [$t("ほとんど、空っぽ(物質のある部分は、ごく小さい)"), $t("ぎっしりと、詰まっている"), $t("一様な、粘土のよう")], 0, $t("ほとんど空っぽ。α粒子は、ほとんど、何にも、ぶつからずに通り抜ける。"));
      if (done(id, "a")) h += mcq(id, "b", $t("ごくまれに、大きく跳ね返る粒子があった。何が、考えられる?"), [$t("原子の質量と、正電荷が、小さな中心(原子核)に、集中している"), $t("実験の失敗"), $t("電子が、α粒子を、跳ね返した")], 0, $t("重い、正に帯電した、小さな核に、α粒子(正電荷)が、正面衝突して、はね返された。電子は、軽すぎて、α粒子を、跳ね返せない。"));
      if (done(id, "b")) h += mcq(id, "c", $t("原子核の大きさは、原子全体の、およそ何分の1?"), [$t("同じくらい"), $t("約1万〜10万分の1"), $t("約半分")], 1, $t("約1万〜10万分の1。原子を、野球場の大きさにたとえると、原子核は、中心の、ビー玉ほど。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    mendeleev(id) {
      const E = R().eka, s = state(id), w = s.v.w === undefined ? 68 : s.v.w, d = s.v.d === undefined ? 5.5 : s.v.d;
      let h = `<div class="why"><b>${$t(`🗂️ 周期表の、空欄(アルミニウムの下)の元素の、性質を予測する`)}</b><p>${$t(`空欄の、上下左右の元素の、データを、参考にしよう。`)}</p></div>` + table([$t("元素"), $t("原子量"), $t("密度(g/cm³)"), $t("融点(℃)")], E.neighbors.map((n) => [n[0], n[1], n[2], n[3]])) +
        `<p class="muted">${$t(`上下: アルミニウム ↔ インジウム、左右: 亜鉛 ↔ ヒ素。`)}</p>` + slider("w", $t("予測する原子量"), 50, 100, 0.5, w, "") + slider("d", $t("予測する密度"), 3, 9, 0.1, d, "g/cm³") + `<div class="ind-row"><button data-rp="eka">${$t(`予測して、発見された元素と、比べる`)}</button></div>`;
      if (!s.v.res) return { html: h, finished: false };
      const r = s.v.res;
      h += `<div class="why"><b>${$t(`📣 1875年、ガリウムが、発見された`)}</b>` + table(["", $t("あなたの予測"), $t("実際のガリウム"), $t("ずれ")], [[$t("原子量"), r.w, E.actual.w, r.ew], [$t("密度(g/cm³)"), r.d, E.actual.d, r.ed], [$t("融点(℃)"), $t("(平均:") + Math.round((660 + 157) / 2) + ")", E.actual.mp, $t("大きい")]]) + `<p class="muted">${$t(`メンデレーエフの予言: 原子量 約{0}、密度 約{1}。`, [E.predicted.w, E.predicted.d])}</p></div>`;
      if (!r.ok) return { html: h + `<p class="warn">${$t(`❌ まだ、ずれが大きい(原子量±4、密度±0.6 に、入れたい)。隣の元素の、値の平均を、参考に、もう一度。`)}</p>`, finished: false };
      h += `<p class="use">${$t(`✅ 予測が、的中した!`)}</p>` + mcq(id, "a", $t("融点は、上下の元素の、平均(約410℃)で、予測すると、実際(約30℃)と、大きくずれた。なぜ?"), [$t("性質によっては、傾向が、単純な平均では、ならないから"), $t("ガリウムは、周期表に、合わないから"), $t("測定が、間違っていたから")], 0, $t("密度や原子量は、平均に近いが、融点などは、結合の仕方に左右される。法則は、傾向を教えるが、細部まで、予測できるわけではない。"));
      if (done(id, "a")) h += mcq(id, "b", $t("ガリウムの発見で、周期表が、広く認められた理由は?"), [$t("未知の元素の性質を予測し、あとで、確かめられたから"), $t("周期表が、美しかったから"), $t("原子量が、正確だったから")], 0, $t("予測が、あとで、検証された。確かめられる予測ができることが、科学の理論の、強みだ。"));
      if (done(id, "b")) h += mcq(id, "c", $t("周期表の予測があると、新元素を探すとき、有利な点は?"), [$t("どんな性質の物質を、探せばよいか、分かる"), $t("探す必要が、なくなる"), $t("偶然に、頼るしかない")], 0, $t("性質の見当がつくので、鉱石の、どこに、どのような方法で探せばよいか、方針が立つ。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    haber(id) {
      const s = state(id), T = s.v.T === undefined ? 450 : s.v.T, runs = s.runs;
      const Ps = D().PRESS_LEVELS.filter((l) => !l.need || has(l.need)).map((l) => l.p), P = Ps.includes(s.v.P) ? s.v.P : Ps[0];
      let h = `<div class="why"><b>${$t(`⚗️ N₂ + 3H₂ ⇌ 2NH₃(発熱反応)`)}</b>${$t(`: 鉄の触媒を使い、温度と圧力を変えて、1時間反応させたときの、アンモニアの収率を、測る。`)}</div>` + slider("T", $t("温度"), 200, 700, 25, T, "℃") +
        `<div class="ind-row"><span class="muted">${$t(`圧力:`)}</span>` + Ps.map((p) => `<button class="${P === p ? "on" : ""}" data-rp="hp" data-p="${p}">${$t(`{0}気圧`, [p])}</button>`).join("") + `</div><div class="ind-row"><button data-rp="hab">${$t(`反応させる`)}</button></div>`;
      if (runs.length) h += table([$t("温度"), $t("圧力"), $t("平衡での収率(上限)"), $t("1時間で、平衡に近づいた割合"), $t("実際の収率")], runs.slice(-10).map((r) => [r.T + " ℃", r.P + $t(" 気圧"), (r.eq * 100).toFixed(0) + "%", (r.approach * 100).toFixed(0) + "%", `<b>${(r.y * 100).toFixed(1)}%</b>`]));
      if (!runs.some((r) => r.y >= 0.3)) return { html: h + `<p class="lead">${$t(`実際の収率が、30%以上になる条件を、探そう。(低温は、平衡では有利だが、反応が…?)`)}</p>`, finished: false };
      h += `<p class="use">${$t(`✅ 収率30%以上の条件を、見つけた!`)}</p>` + mcq(id, "a", $t("温度を上げると、平衡での収率の上限は?(この反応は、発熱反応)"), [$t("下がる"), $t("上がる"), $t("変わらない")], 0, $t("下がる。発熱反応は、温度を上げると、平衡が、原料側に傾く(ル・シャトリエの原理)。"));
      if (done(id, "a")) h += mcq(id, "b", $t("圧力を上げると、収率の上限は?(気体の分子数は、4個から、2個に減る)"), [$t("下がる"), $t("上がる"), $t("変わらない")], 1, $t("上がる。分子数が減る向き(生成物側)に、平衡が、傾く。"));
      if (done(id, "b")) h += mcq(id, "c", $t("低温ほど、平衡は有利なのに、約400〜500℃で、行うのは、なぜ?"), [$t("低温では、反応が、遅すぎて、実際には、ほとんど進まないから"), $t("低温では、装置が壊れるから"), $t("触媒が、低温では、反応を起こさないから")], 0, $t("平衡の有利さと、反応の速さの、折り合い。触媒で、反応を速め、必要な高圧を、かける。これが、ハーバー・ボッシュ法の、考え方。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    millikan(id) {
      const s = state(id), runs = s.runs;
      let h = `<div class="why"><b>${$t(`🔋 油滴の電荷を、測る`)}</b>${$t(`: 電場をかけて、油滴を、浮かべ、1つ1つの、電荷を求める。(単位: 10⁻¹⁹ C)`)}</div><div class="ind-row"><button data-rp="mil">${$t(`油滴を、1つ測る`)}</button></div>`;
      if (runs.length) h += `<p>${$t(`測定した電荷:`)} ` + runs.map((r) => `<span class="chip">${r.q.toFixed(2)}</span>`).join("") + `</p><p class="muted">${$t(`小さい順: {0}`, [runs.map((r) => r.q).sort((a, b) => a - b).map((q) => q.toFixed(2)).join(" , ")])}</p>`;
      if (runs.length < 8) return { html: h + `<p class="lead">${$t(`あと {0} 個以上、測ろう。値の並びに、規則は、ないだろうか。`, [8 - runs.length])}</p>`, finished: false };
      h += mcq(id, "a", $t("測った電荷の値は?"), [$t("どんな値でも、連続的に、散らばっている"), $t("ある基本の値の、整数倍に、集まっている"), $t("すべて、同じ値")], 1, $t("基本の値の整数倍(1倍、2倍、3倍…)になっている。"));
      if (done(id, "a")) h += mcq(id, "b", $t("その、基本の値(電気素量)は、約?"), [$t("約 0.16 × 10⁻¹⁹ C"), $t("約 1.6 × 10⁻¹⁹ C"), $t("約 16 × 10⁻¹⁹ C")], 1, $t("最も小さい値が、約1.6。他の値は、その整数倍。電子1個の電荷の大きさに、あたる。"));
      if (done(id, "b")) h += mcq(id, "c", $t("この結果は、電気について、何を示している?"), [$t("電気の量には、最小の単位があり、とびとびの値になる"), $t("電気は、連続した、液体のようなものだ"), $t("電気は、存在しない")], 0, $t("電荷は、量子化されている。電子という粒子が、存在することの、決定的な証拠になった。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    brown(id) {
      const s = state(id), t = s.v.t === undefined ? 10 : s.v.t, TT = s.v.TT || 20, runs = s.runs;
      let h = `<div class="why"><b>${$t(`🔬 顕微鏡で、水に浮かぶ微粒子(直径1 µm)を、観察する`)}</b>${$t(`: 一定時間の間に、粒が、どれだけ動いたかを、100個の粒で、測り、平均する(平均二乗変位、µm²)。`)}</div>` + slider("t", $t("観察する時間"), 1, 30, 1, t, $t("秒")) +
        `<div class="ind-row"><span class="muted">${$t(`水の温度:`)}</span>` + [20, 40, 60].map((x) => `<button class="${TT === x ? "on" : ""}" data-rp="bT" data-t="${x}">${x}℃</button>`).join("") + `</div><div class="ind-row"><button data-rp="bro">${$t(`観察する`)}</button></div>`;
      if (runs.length) {
        const last = runs[runs.length - 1], xs = last.path.map((p) => p[0]), ys = last.path.map((p) => p[1]), ext = Math.max(0.5, ...xs.map(Math.abs), ...ys.map(Math.abs)), sc = 60 / ext;
        h += `<div class="why"><b>${$t(`直近の、1個の粒の、軌跡`)}</b><svg viewBox="-70 -70 140 140" width="140" height="140" style="display:block"><rect x="-70" y="-70" width="140" height="140" fill="#0e1016"/><polyline fill="none" stroke="#e8a33d" stroke-width="1" points="${last.path.map((p) => (p[0] * sc).toFixed(1) + "," + (p[1] * sc).toFixed(1)).join(" ")}"/><circle cx="0" cy="0" r="2.5" fill="#6ec1b0"/></svg><p class="muted">${$t(`目盛り: 枠の端は、約 {0} µm`, [ext.toFixed(2)])}</p></div>`;
        h += table([$t("観察時間"), $t("水の温度"), $t("平均二乗変位")], runs.slice(-8).map((r) => [r.t + $t(" 秒"), r.T + " ℃", r.msd.toFixed(2) + " µm²"]));
      }
      const at20 = new Set(runs.filter((r) => r.T === 20).map((r) => r.t)).size, Ts = new Set(runs.map((r) => r.T)).size;
      if (runs.length < 6 || at20 < 3 || Ts < 2) return { html: h + `<p class="lead">${$t(`時間を変えて(20℃で3通り以上)、温度も変えて、6回以上、観察しよう。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("観察する時間が2倍になると、平均二乗変位は?"), [$t("約2倍(時間に比例)"), $t("約4倍"), $t("変わらない")], 0, $t("時間に比例する。粒は、不規則に、ふらふらと、動くので、距離そのものではなく、二乗の平均が、時間に比例する。"));
      if (done(id, "a")) h += mcq(id, "b", $t("水の温度を上げると、平均二乗変位は?"), [$t("大きくなる"), $t("小さくなる"), $t("変わらない")], 0, $t("大きくなる。温度が高いほど、水の分子の運動が激しく、(水の粘りも小さくなって)粒が、よく動く。"));
      if (done(id, "b")) h += mcq(id, "c", $t("死んだ花粉や、鉱物の粉でも、同じように動く。動きの原因は?"), [$t("目に見えない水の分子が、粒に、あらゆる方向から、不規則に、ぶつかっているから"), $t("粒が、生きているから"), $t("光が、粒を、押しているから")], 0, $t("水分子が、絶えず、不規則に運動し、粒に衝突している(分子の熱運動)。ペランは、この動きの大きさから、分子の大きさと数を求め、分子の実在を、確かめた。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    hahn(id) {
      const s = state(id), steps = s.runs;
      let h = `<div class="why"><b>${$t(`⚗️ ウランに中性子を当てた生成物に、バリウムを、加える`)}</b><p>${$t(`バリウムと、同じ挙動の、放射性の物質が、見つかった。ラジウム(バリウムの仲間)かもしれない。ラジウムは、塩化物の溶解度が、バリウムより、小さいので、分別結晶で、最初の結晶に、濃縮されるはずだ。`)}</p></div><div class="ind-row"><button data-rp="hah" ${steps.length >= 4 ? "disabled" : ""}>${$t(`分別結晶を、1回行う({0}/4)`, [steps.length])}</button></div>`;
      if (steps.length) h += table([$t("結晶化の回数"), $t("実測の放射能(1分間の計数 / バリウム100 mg)"), $t("ラジウムなら、予想される値")], [[$t("0(最初)"), 1000, 1000], ...steps.map((r) => [r.step, `<b>${r.observed}</b>`, r.ifRadium])]);
      if (steps.length < 4) return { html: h + `<p class="lead">${$t(`4回、分別結晶を、行って、放射能が、どう変わるかを、見よう。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("放射能は、濃縮されなかった。放射性の物質の正体は?"), [$t("バリウムそのもの(放射性のバリウム)"), $t("ラジウム"), $t("ウラン")], 0, $t("ラジウムなら、濃縮されるはず。バリウムから、分けられないのは、バリウム自身だから。"));
      if (done(id, "a")) h += mcq(id, "b", $t("ウラン(原子番号92)に、中性子を当てて、バリウム(原子番号56)ができた。これは、何を意味する?"), [$t("原子核が、ほぼ2つに割れた(核分裂)"), $t("原子核が、陽子を1個、失っただけ"), $t("ウランが、金に、変わった")], 0, $t("92 − 56 = 36 は、クリプトン(原子番号36)。原子核が、2つに割れた。マイトナーとフリッシュが、これを『核分裂』と、解釈した。"));
      if (done(id, "b")) h += mcq(id, "c", $t("割れたあとの質量の合計は、割れる前より、わずかに小さい。減った質量は?"), [$t("エネルギーに変わった(E = mc²)"), $t("消えてなくなった"), $t("熱として、水に溶けた")], 0, $t("質量が、エネルギーに変わった(E = mc²)。わずかな質量が、莫大なエネルギーになる。これが、原子力の、原理。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    bernard(id) {
      const B = R().bernard, s = state(id), v = s.v, lv = [$t("青(糖なし)"), $t("緑(わずかな糖)"), $t("黄(糖あり)"), $t("橙(糖が多い)"), $t("赤(糖が非常に多い)")];
      let h = `<div class="why"><b>${$t(`🧪 糖の試験(銅の塩とアルカリ)`)}</b>${$t(`: 糖があると、青色が、緑→黄→橙→赤へと、変わる。`)}</div><div class="ind-row">` +
        `<button class="${v.blood ? "on" : ""}" data-rp="bl">${$t(`糖を含まない食事の、血液を、調べる`)}</button>` +
        `<button data-rp="bw" ${(v.wash || 0) >= 4 ? "disabled" : ""}>${$t(`摘出した肝臓を、水で洗う({0}/4)`, [v.wash || 0])}</button>` +
        `<button class="${v.after ? "on" : ""}" data-rp="ba" ${(v.wash || 0) < 4 ? "disabled" : ""}>${$t(`洗った肝臓を、一日置いて、調べる`)}</button></div>`;
      if (v.blood) h += `<p>${$t(`▶ 血液:`)} <b>${lv[B.blood]}</b></p>`;
      for (let i = 0; i < (v.wash || 0); i++) h += `<p>${$t(`▶ 洗い水({0}回目):`, [i + 1])} <b>${lv[B.washes[i]]}</b></p>`;
      if ((v.wash || 0) >= 4) h += `<p class="muted">${$t(`洗い水に、糖は出なくなった(肝臓から、糖が、洗い流された)。`)}</p>`;
      if (v.after) h += `<p>${$t(`▶ 一日置いた肝臓:`)} <b>${lv[B.after]}</b></p>`;
      if (!(v.blood && (v.wash || 0) >= 4 && v.after)) return { html: h + `<p class="lead">${$t(`血液、洗い水、一日置いた肝臓を、順に調べよう。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("糖を含まない食事でも、血液に、糖があった。これは?"), [$t("体の中で、糖が作られている"), $t("実験が、失敗した"), $t("食事に、糖が入っていた")], 0, $t("糖を食べていないのに、血液に糖がある。体内で、作られている。"));
      if (done(id, "a")) h += mcq(id, "b", $t("洗い流して、糖が、なくなった肝臓に、一日後、また糖が現れた。何が、考えられる?"), [$t("肝臓が、(貯蔵していた物質から)糖を、作った"), $t("糖が、洗い流されていなかった"), $t("空気から、糖が、付いた")], 0, $t("洗い水に、糖が出なくなるまで洗ったのに、糖が、再び現れた。肝臓が、糖を作り、貯蔵している(のちに、グリコーゲンと分かった)。"));
      if (done(id, "b")) h += mcq(id, "c", $t("ベルナールが考えた『内部環境』の、意味は?"), [$t("体内の環境(血糖など)は、体の働きで、一定に保たれている"), $t("体は、外の環境に、そのまま、従う"), $t("体の中は、常に、大きく変動する")], 0, $t("体は、血糖などを、一定に保つ(恒常性)。この考えは、のちに、ホルモン(インスリンなど)による、調節の、研究につながった。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    bunsen(id) {
      const Sp = R().spectrum, s = state(id), lab = s.v.lab || (s.v.lab = Array(6).fill(null)), opts = ["Na", "K", "Li", "Sr", "Ca", "Ba", $t("未知")];
      let h = `<div class="why"><b>${$t(`🌈 既知の元素の、スペクトル線(nm)`)}</b><p class="muted">${$t(`Na: 589.0・589.6(黄) / K: 766.5・769.9(赤)・404.4(紫) / Li: 670.8(赤) / Sr: 460.7(青) / Ca: 422.7(紫)・622.0(橙) / Ba: 553.6(緑)`)}</p></div>` +
        `<div class="why"><b>${$t(`デュルクハイムの鉱泉水を、炎に入れて、観察した線`)}</b></div>` +
        Sp.lines.map((nmv, i) => `<div class="ind-row"><span style="min-width:80px"><b>${nmv} nm</b></span>` + opts.map((o) => `<button class="${lab[i] === o ? "on" : ""}" data-rp="bs" data-i="${i}" data-v="${o}">${o}</button>`).join("") + `</div>`).join("");
      if (!s.v.ok) {
        if (lab.every((x) => x)) h += `<div class="ind-row"><button class="primary" data-rp="bsdone">${$t(`この分類で、確認する`)}</button></div>`;
        if (s.v.fail) h += `<p class="warn">${$t(`❌ 分類に、まちがいが、あります({0}本)。位置を、表と、見比べよう。表の線と、ぴったり一致しないものは?`, [s.v.fail])}</p>`;
        return { html: h, finished: false };
      }
      h += `<p class="use">${$t(`✅ 4本は、既知の元素の線。残りの、青い2本(455.5・459.3 nm)は、表にない!`)}</p>`;
      h += mcq(id, "a", $t("表のどの元素にも、当てはまらない、青い線は、何を意味する?"), [$t("まだ、知られていない元素が、含まれている(のちの、セシウム)"), $t("器具が、汚れていた"), $t("光が、屈折しただけ")], 0, $t("未知の元素のしるし。ブンゼンは、鉱泉水を大量に濃縮して、新しい元素を取り出した。ラテン語の『青空(caesius)』にちなんで、セシウムと名づけた。"));
      if (done(id, "a")) h += mcq(id, "b", $t("スペクトル線の位置から、元素が分かるのは、なぜ?"), [$t("元素ごとに、原子が出す光の、波長が、決まっているから"), $t("炎の温度で、決まるから"), $t("色の見え方は、人によって、違うから")], 0, $t("原子の中の、電子が、特定のエネルギーの間を、移るとき、決まった波長の光を、出す。元素の『光の指紋』になる。"));
      if (done(id, "b")) h += mcq(id, "c", $t("この方法の、優れた点は?"), [$t("ごく微量でも、遠くの星でも、元素を、調べられる"), $t("元素を、大量に、集められる"), $t("金属の、重さが、量れる")], 0, $t("微量でも、元素が分かる。太陽の光を調べて、太陽の成分も、分かった(ヘリウムは、太陽で、先に見つかった)。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    bragg(id) {
      const s = state(id), th = s.v.th === undefined ? 10 : s.v.th, runs = s.runs, B = R().bragg;
      let h = `<div class="why"><b>${$t(`💎 岩塩の結晶に、X線(波長 {0} nm)を当て、結晶を回して、反射の強さを測る`, [B.lambda])}</b><p>${$t(`角度 θ は、X線と、結晶の面の、なす角。強さが、急に、大きくなる角度を探そう。`)}</p></div>` + slider("th", $t("角度 θ"), 5, 70, 0.5, th, "°") + `<div class="ind-row"><button data-rp="brg">${$t(`測る`)}</button><button data-rp="brgs">${$t(`5°ずつ、粗く測る(5〜70°)`)}</button></div>`;
      if (runs.length) { const sorted = [...runs].sort((a, b) => a.th - b.th); h += `<div class="why"><b>${$t(`測定結果(強さ)`)}</b>` + sorted.map((r) => `<div class="prow"><div class="plabel">${r.th.toFixed(1)}°</div><div class="pbar"><i style="width:${Math.min(100, r.I / 1.2).toFixed(0)}%"></i></div><div class="pnum">${r.I}</div></div>`).join("") + `</div>`; }
      const hi = runs.filter((r) => r.I > 20).map((r) => r.th).sort((a, b) => a - b), peaks = hi.filter((t, i) => i === 0 || t - hi[i - 1] > 4).length;
      if (peaks < 2) return { html: h + `<p class="lead">${$t(`強さが、20を超える、角度(ピーク)を、2つ以上、見つけよう。(見つけたピーク: {0}個)`, [peaks])}</p>`, finished: false };
      h += `<p class="use">${$t(`✅ ピークが、見つかった! 1番目のピークは、約 {0}°。`, [R().braggPeaks()[0].toFixed(1)])}</p>`;
      h += mcq(id, "a", $t("1番目のピーク(約15.8°、n=1)から、結晶の面の間隔 d を、求めよう。(nλ = 2d sinθ、λ = 0.154 nm)"), [$t("約 0.14 nm"), $t("約 0.28 nm"), $t("約 0.56 nm")], 1, $t("d = λ ÷ (2 sin15.8°) = 0.154 ÷ 0.544 ≒ 0.28 nm。原子の間隔の、大きさが、測れた。"));
      if (done(id, "a")) h += mcq(id, "b", $t("反射が、決まった角度でだけ、強くなるのは、なぜ?"), [$t("結晶の規則正しい原子面で反射した、X線が、強め合う角度だけ、だから"), $t("結晶が、X線を、吸収するから"), $t("X線の、波長が、変わるから")], 0, $t("隣り合う面で反射した波の、行路差が、波長の整数倍のとき、波が強め合う(ブラッグの条件)。"));
      if (done(id, "b")) h += mcq(id, "c", $t("X線で、原子の並びが分かる、理由は?"), [$t("X線の波長が、原子の間隔と、同程度(約0.1 nm)だから"), $t("X線は、目に見えないから"), $t("X線は、光より、速いから")], 0, $t("波長が、間隔と同程度だと、回折が、はっきり現れる。光(約500 nm)では、原子の間隔(約0.3 nm)を、測れない。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    moseley(id) {
      const s = state(id), runs = s.runs, M = R().moseley;
      let h = `<div class="why"><b>${$t(`🔢 元素に電子をぶつけて、出る、特性X線(Kα線)の、エネルギーを測る`)}</b></div><div class="ind-row">` + M.map((m) => `<button class="${runs.some((r) => r.Z === m[0]) ? "on" : ""}" data-rp="mos" data-z="${m[0]}">${m[1]}</button>`).join("") + `</div>`;
      if (runs.length) h += table([$t("元素"), $t("原子量"), $t("Kα線のエネルギー"), $t("√(エネルギー)")], [...runs].sort((a, b) => a.aw - b.aw).map((r) => [r.sym, r.aw, r.E.toFixed(3) + " keV", Math.sqrt(r.E).toFixed(3)]));
      if (runs.length < 6 || !runs.some((r) => r.Z === 27) || !runs.some((r) => r.Z === 28)) return { html: h + `<p class="lead">${$t(`6元素以上、測ろう。コバルト(Co)と、ニッケル(Ni)を、含めること。表は、原子量の順に、並んでいる。`)}</p>`, finished: false };
      h += `<p class="muted">${$t(`原子量の順では、ニッケル(58.69)が、コバルト(58.93)より、先に並ぶ。エネルギーでは?`)}</p>`;
      h += mcq(id, "a", $t("エネルギーの平方根(√E)は、何に、ほぼ比例して、増える?"), [$t("原子番号(ほぼ、Z − 1)"), $t("原子量"), $t("密度")], 0, $t("原子番号に、ほぼ比例する(Z=20〜30で、1つ増えるごとに、一定の幅で増える)。"));
      if (done(id, "a")) h += mcq(id, "b", $t("コバルトとニッケルは、原子量の順では、逆。X線のエネルギーの順に、並べると?"), [$t("ニッケルの方が、コバルトより、エネルギーが高く、周期表の順と一致する"), $t("コバルトの方が、高い"), $t("どちらも、同じ")], 0, $t("ニッケルの方が、エネルギーが高い(原子番号28 > 27)。周期表の順は、原子番号の順だった。"));
      if (done(id, "b")) h += mcq(id, "c", $t("周期表の、本当の、並びの基準は?"), [$t("原子番号(原子核の、陽子の数)"), $t("原子量"), $t("融点")], 0, $t("原子番号。これで、空欄(43、61、72、75番など)も、はっきり決まり、未発見の元素の、探索の指針になった。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    miller(id) {
      const s = state(id), c = s.v.c || { ch4: true, nh3: true, h2: true, spark: true }, days = s.v.days === undefined ? 3 : s.v.days, runs = s.runs;
      const tg = (k, n) => `<button class="${c[k] ? "on" : ""}" data-rp="mil2" data-k="${k}">${c[k] ? "✔ " : ""}${n}</button>`;
      let h = `<div class="why"><b>${$t(`🌩️ 密閉装置に、気体を入れ、放電を続ける`)}</b>${$t(`: 水(原始の海)は、いつも入れる。気体と放電を、選ぼう。`)}</div><div class="ind-row">${tg("ch4", $t("メタン CH₄"))}${tg("nh3", $t("アンモニア NH₃"))}${tg("h2", $t("水素 H₂"))}${tg("spark", $t("放電(雷)"))}</div>` + slider("days", $t("実験の日数"), 1, 7, 1, days, $t("日")) + `<div class="ind-row"><button data-rp="mil3">${$t(`実験する`)}</button></div>`;
      if (runs.length) h += table([$t("メタン"), $t("アンモニア"), $t("水素"), $t("放電"), $t("日数"), $t("水の色"), $t("グリシン"), $t("アラニン"), $t("アスパラギン酸")], runs.slice(-8).map((r) => [r.c.ch4 ? "○" : "×", r.c.nh3 ? "○" : "×", r.c.h2 ? "○" : "×", r.c.spark ? "○" : "×", r.days, r.color, r.gly + " µmol", r.ala + " µmol", r.asp + " µmol"]));
      if (runs.length < 3 || !runs.some((r) => r.gly > 0) || !runs.some((r) => r.gly === 0)) return { html: h + `<p class="lead">${$t(`3回以上、条件を変えて、実験しよう。アミノ酸が、できる場合と、できない場合を、両方、見つける。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("アミノ酸が、できるために、必要だった条件は?"), [$t("メタン・アンモニアと、放電(エネルギー)"), $t("水素だけ"), $t("どの条件も、必要ない")], 0, $t("メタン、アンモニア(材料)と、放電(エネルギー)が、そろったときだけ。水素は、あると、収量が、増えた。"));
      if (done(id, "a")) h += mcq(id, "b", $t("この実験が、示した可能性は?"), [$t("生命の材料(アミノ酸)は、原始地球の環境で、自然にできうる"), $t("生命は、自然には、生まれない"), $t("アミノ酸は、生物にしか、作れない")], 0, $t("生命のない、単純な気体と、雷の、エネルギーから、アミノ酸ができた。生命の起源を、化学で、研究する、道を開いた(化学進化)。"));
      if (done(id, "b")) h += mcq(id, "c", $t("実験の『放電』は、原始地球の何を、模している?"), [$t("雷"), $t("海の波"), $t("火山灰")], 0, $t("雷。強いエネルギーが、気体の分子を壊し、新しい分子ができる、きっかけになった。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    watsoncrick(id) {
      const s = state(id), C = R().chargaff, P = R().pair, pr = s.v.pr || (s.v.pr = { A: null, G: null });
      let h = `<div class="why"><b>${$t(`📊 シャルガフの、データ: 生物ごとの、DNAの塩基の割合(%)`)}</b></div>` + table([$t("生物"), $t("A(アデニン)"), $t("T(チミン)"), $t("G(グアニン)"), $t("C(シトシン)")], C.map((r) => r.map((x) => (typeof x === "number" ? x.toFixed(1) : x))));
      h += mcq(id, "a", $t("各生物で、4つの塩基の量には、どんな規則が、ある?"), [$t("A ≒ T、G ≒ C(それぞれ、ほぼ同量)"), "A ≒ G、T ≒ C", $t("4つとも、ほぼ25%ずつ")], 0, $t("A と T、G と C が、ほぼ同量。ただし、生物によって、A+T と G+C の割合は、違う。"));
      if (!done(id, "a")) return { html: h, finished: false };
      h += `<div class="why"><b>${$t(`🧩 模型づくり: 塩基の、対を決めよう`)}</b><p>${$t(`A と G の、相手は、それぞれ、どの塩基?(水素結合で、結びつく)`)}</p></div>` +
        ["A", "G"].map((b) => `<div class="ind-row"><span style="min-width:40px"><b>${$t(`{0} の相手:`, [b])}</b></span>` + ["A", "T", "G", "C"].map((o) => `<button class="${pr[b] === o ? "on" : ""}" data-rp="wcp" data-b="${b}" data-o="${o}">${o}</button>`).join("") + `</div>`).join("") + `<div class="ind-row"><button class="primary" data-rp="wcc">${$t(`この対で、確認する`)}</button></div>`;
      if (!s.v.pairOk) return { html: h + (s.v.pairFail ? `<p class="warn">${$t(`❌ 対が、合っていません。シャルガフのデータ(A ≒ T、G ≒ C)を、思い出そう。`)}</p>` : ""), finished: false };
      h += `<p class="use">${$t(`✅ A–T(水素結合2本)と、G–C(水素結合3本)。大きさが、同じ長さの、ペアになる!`)}</p>`;
      h += `<div class="why"><b>${$t(`📷 フランクリンの、X線写真のデータ`)}</b><p>${$t(`X字形の、模様。層の間隔: 0.34 nm(塩基が積み重なる間隔)と、3.4 nm(らせんの、1周期)。`)}</p></div>`;
      h += mcq(id, "b", $t("らせんの、1周期(3.4 nm)の中に、塩基は、何段、積み重なる?(0.34 nm ごとに1段)"), [$t("約10段"), $t("約3段"), $t("約34段")], 0, $t("3.4 ÷ 0.34 = 10。1周期に、約10塩基対。"));
      if (done(id, "b")) h += mcq(id, "c", $t("A と T、G と C が、対になることで、DNAが、複製できる理由は?"), [$t("片方の鎖の並びが決まれば、もう片方の並びが、決まる(相補性)"), $t("鎖が、切れないから"), $t("4つの塩基が、同じだから")], 0, $t("鎖が、ほどけて、それぞれが、鋳型になり、対になる塩基が、つく。同じDNAが、2本できる。『この構造は、複製の仕組みを、示唆する』とワトソンとクリックは、書いた。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) && s.v.pairOk };
    },
    fleming(id) {
      const s = state(id), runs = s.runs, bact = s.v.bact || "staph", dil = s.v.dil || 1, dils = R().flemingDils;
      let h = `<div class="why"><b>${$t(`🍄 カビの培養液を、細菌を塗った寒天に、置く`)}</b>${$t(`: 細菌が育たない範囲(阻止円)の、直径を測る。`)}</div><div class="ind-row"><span class="muted">${$t(`細菌:`)}</span><button class="${bact === "staph" ? "on" : ""}" data-rp="flb" data-v="staph">${$t(`ブドウ球菌`)}</button><button class="${bact === "ecoli" ? "on" : ""}" data-rp="flb" data-v="ecoli">${$t(`大腸菌`)}</button></div>` +
        `<div class="ind-row"><span class="muted">${$t(`培養液の、薄め方:`)}</span>` + dils.map((d) => `<button class="${dil === d ? "on" : ""}" data-rp="fld" data-v="${d}">${d === 1 ? $t("原液") : "1/" + d}</button>`).join("") + `</div><div class="ind-row"><button data-rp="flr">${$t(`培養して、観察する`)}</button></div>`;
      if (runs.length) h += table([$t("細菌"), $t("薄め方"), $t("阻止円の直径")], runs.slice(-10).map((r) => [r.bact === "staph" ? $t("ブドウ球菌") : $t("大腸菌"), r.dil === 1 ? $t("原液") : "1/" + r.dil, r.mm ? `<b>${r.mm} mm</b>` : $t("なし(育った)")]));
      const st_ = runs.filter((r) => r.bact === "staph"), ec = runs.filter((r) => r.bact === "ecoli");
      if (runs.length < 4 || !st_.length || !ec.length || new Set(st_.map((r) => r.dil)).size < 2) return { html: h + `<p class="lead">${$t(`4回以上、試そう。ブドウ球菌と大腸菌の、両方で、ブドウ球菌は、2通り以上の薄め方で。`)}</p>`, finished: false };
      h += mcq(id, "a", $t("カビの周りだけ、ブドウ球菌が、育たなかった。何が、考えられる?"), [$t("カビが、細菌の増殖を、抑える物質を、出している"), $t("カビが、細菌を、食べた"), $t("培地が、乾いた")], 0, $t("カビが、細菌の増殖を抑える物質(のちに、ペニシリンと名づけられた)を、出している。"));
      if (done(id, "a")) h += mcq(id, "b", $t("培養液を、1万倍に薄めても、阻止円ができた。わかることは?"), [$t("ごく少量でも、効く、強い物質"), $t("効果は、ない"), $t("薄めると、細菌が、増える")], 0, $t("ごく微量で、効く。薬としての、可能性を示す。"));
      if (done(id, "b")) h += mcq(id, "c", $t("大腸菌には、効かなかった。何を意味する?"), [$t("細菌の種類によって、効き方が、違う"), $t("実験の失敗"), $t("すべての細菌に、効く")], 0, $t("細菌の細胞壁の、作りの違いなどで、効く菌と、効かない菌がある(のちに、抗生物質の、選択性として、理解された)。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    pauling(id) {
      const s = state(id), n = s.v.n === undefined ? 3.0 : s.v.n, runs = s.runs;
      let h = `<div class="why"><b>${$t(`🌀 ペプチドの鎖を、らせんに巻く`)}</b>${$t(`: 主鎖の N−H と、C=O が、水素結合で、結びつく。1回転あたりのアミノ酸の数を変えて、水素結合(N···O)の長さを、見る。理想は、約2.9 Å。`)}</div>` + slider("n", $t("1回転あたりのアミノ酸の数"), 3, 4.5, 0.1, n, $t("個")) + `<div class="ind-row"><button data-rp="pau">${$t(`模型を組む`)}</button></div>`;
      if (runs.length) h += table([$t("1回転のアミノ酸の数"), $t("水素結合の長さ"), $t("1回転の高さ"), $t("判定")], runs.slice(-8).map((r) => [r.n.toFixed(1) + $t(" 個"), r.d.toFixed(2) + " Å", r.pitch + " Å", r.ok ? $t('<b style="color:#6ee7a8">理想的!</b>') : r.clash ? $t("原子が、重なってしまう") : r.loose ? $t("ゆるんで、水素結合が、届かない") : $t("もう少し")]));
      if (!runs.some((r) => r.ok)) return { html: h + `<p class="lead">${$t(`水素結合が、ちょうど良い長さ(約2.9〜3.1 Å)になる、巻き方を探そう。`)}</p>`, finished: false };
      h += `<p class="use">${$t(`✅ 理想的な、らせんが、組めた!`)}</p>` + mcq(id, "a", $t("αヘリックスで、水素結合は、何番目のアミノ酸の、間で、つながる?"), [$t("4つ先のアミノ酸(iとi+4)"), $t("隣のアミノ酸"), $t("10個先のアミノ酸")], 0, $t("主鎖の C=O と、4つ先の N−H が、結びつく。鎖全体が、水素結合の、はしごで、固定される。"));
      if (done(id, "a")) h += mcq(id, "b", $t("1回転あたりの、アミノ酸の数は?"), [$t("約3.6個"), $t("約2個"), $t("約10個")], 0, $t("約3.6個(1回転の高さは、約5.4 Å)。"));
      if (done(id, "b")) h += mcq(id, "c", $t("ポーリングの、方法の特徴は?"), [$t("結合の長さ・角度の、正確なデータを使い、立体模型で、構造を予測した"), $t("新しい元素を、発見した"), $t("顕微鏡で、分子を直接見た")], 0, $t("化学結合の、理論とデータで、構造を予測し、のちに、X線で、確かめられた(1951年)。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    sanger(id) {
      const S_ = R().sanger, s = state(id), seq = s.v.seq || null, frags = s.v.frags || (s.v.frags = R().sangerFrags()), used = s.v.used || (s.v.used = []);
      let h = `<div class="why"><b>${$t(`🔤 インスリンの、鎖の端を、調べる`)}</b><p>${$t(`FDNB(試薬)は、鎖の端(N末端)のアミノ酸に、結びついて、黄色の目印をつける。`)}</p></div><div class="ind-row"><button data-rp="sgn" ${seq ? "disabled" : ""}>${$t(`N末端を、標識して、調べる`)}</button></div>`;
      if (!seq) return { html: h, finished: false };
      h += `<p>${$t(`▶ 標識されたアミノ酸:`)} <b>${S_.names[seq[0]]}(${seq[0]})</b>${$t(`。これが、鎖の、最初。`)}</p><div class="why"><b>${$t(`🧪 酸で、鎖を、部分的に、切って、できた断片(2つ組)`)}</b><p>${$t(`断片の、前の文字が、すでに、決めた、鎖の、最後の文字と、同じものを、探して、つなげていこう。`)}</p></div>`;
      h += `<p>${$t(`これまでの並び:`)} <b style="font-size:16px;letter-spacing:2px">${seq.map((x) => x).join(" − ")}</b> <span class="muted">(${seq.length}/10)</span></p>`;
      if (seq.length < 10) {
        h += `<div class="ind-row">` + frags.map((f, i) => `<button class="${used.includes(i) ? "on" : ""}" data-rp="sgf" data-i="${i}" ${used.includes(i) ? "disabled" : ""}>${f[0]}${f[1]}</button>`).join("") + `</div>` + (s.v.bad ? `<p class="warn">${$t(`❌ その断片は、今の鎖の最後({0})から、始まっていません。`, [seq[seq.length - 1]])}</p>` : "");
        return { html: h, finished: false };
      }
      h += `<p class="use">${$t(`✅ 10個の並びが、決まった: {0}。`, [seq.join("")])}</p>` + `<p class="muted">${seq.map((x) => S_.names[x]).join(" → ")}</p>`;
      h += mcq(id, "a", $t("N末端を、標識する試薬の、役割は?"), [$t("鎖の端のアミノ酸を、見分ける目印になる"), $t("タンパク質を、分解する"), $t("タンパク質を、結晶にする")], 0, $t("標識すると、酸で、バラバラに切っても、端だった、アミノ酸が、分かる。順序を決める、最初の手がかりになる。"));
      if (done(id, "a")) h += mcq(id, "b", $t("断片の、重なりから、並びの順序が、分かるのは、なぜ?"), [$t("隣り合う断片が、共通のアミノ酸を、持っているから"), $t("断片が、1個ずつ、だから"), $t("断片の長さが、同じだから")], 0, $t("『FV』と『VN』は、Vを、共有している。共有する部分を、手がかりに、つなげられる。"));
      if (done(id, "b")) h += mcq(id, "c", $t("インスリンの、配列が、決まった(1955年)、意義は?"), [$t("タンパク質は、決まった配列をもつ、化学物質であることを示した"), $t("インスリンが、人工的に、作られた"), $t("DNAの構造が、分かった")], 0, $t("タンパク質は、決まったアミノ酸の順序をもつ(遺伝子が、その順序を決める)。サンガーは、1958年に、ノーベル化学賞を、受賞した。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    carothers(id) {
      const s = state(id), r = s.v.r === undefined ? 0.95 : s.v.r, hr = s.v.hr === undefined ? 3 : s.v.hr, vac = !!s.v.vac, runs = s.runs;
      let h = `<div class="why"><b>${$t(`🧵 二塩基酸と、ジアミンを、反応させる(縮合重合)`)}</b>${$t(`: 水が、できながら、分子が、つながっていく。平均重合度 Xn(1本の鎖に、つながった、単位の数)を、求める。`)}</div>` + slider("r", $t("原料のモル比(少ない方/多い方)"), 0.9, 1, 0.005, r, "") + slider("hr", $t("反応の時間"), 1, 10, 1, hr, $t("時間")) +
        `<div class="ind-row"><button class="${vac ? "on" : ""}" data-rp="car2">${$t(`{0}減圧して、水を取り除く`, [vac ? "✔ " : ""])}</button><button data-rp="car">${$t(`反応させる`)}</button></div>`;
      if (runs.length) h += table([$t("モル比"), $t("時間"), $t("水を取り除く"), $t("反応した割合 p"), $t("平均重合度 Xn"), $t("分子量"), $t("判定")], runs.slice(-8).map((x) => [x.r.toFixed(3), x.hours + $t(" 時間"), x.vac ? "○" : "×", (x.p * 100).toFixed(2) + "%", x.Xn, x.mw.toLocaleString(), x.fiber ? $t('<b style="color:#6ee7a8">糸を引ける!</b>') : $t("短い(もろい)")]));
      if (!runs.some((x) => x.fiber)) return { html: h + `<p class="lead">${$t(`平均重合度が、80以上になる条件を探そう。(Xn = (1+r) ÷ (1+r−2rp))`)}</p>`, finished: false };
      h += `<p class="use">${$t(`✅ 糸を引ける、長さの、ナイロンができた!`)}</p>` + mcq(id, "a", $t("長い分子を得るために、重要なことは?"), [$t("原料のモル比を、ほぼ1:1にし、反応を、ほぼ完全に進める"), $t("温度を、上げるだけ"), $t("原料を、たくさん、入れるだけ")], 0, $t("モル比がずれると、片方の末端だけが、残って、鎖が、短く終わる。反応が、99%以上、進まないと、非常に長い鎖は、できない。"));
      if (done(id, "a")) h += mcq(id, "b", $t("水を取り除く(減圧する)のは、なぜ?"), [$t("縮合で出る水を除くと、反応が、さらに進む(平衡が、生成物側に傾く)"), $t("水が、毒だから"), $t("水が、熱いから")], 0, $t("水を除くと、ル・シャトリエの原理で、反応が、完全に近づき、鎖が、長くなる。"));
      if (done(id, "b")) h += mcq(id, "c", $t("ナイロンを、引き伸ばすと(冷延伸)、強くなる理由は?"), [$t("分子鎖が、引きそろえられ、水素結合で、強く、結びつくから"), $t("分子が、小さくなるから"), $t("分子が、溶けるから")], 0, $t("鎖がそろい、アミド結合の間の、水素結合が、整然と、つながる。絹のような、強い繊維になる。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
    avogadro(id) {
      const s = state(id), runs = s.runs, I = s.v.I === undefined ? 2 : s.v.I, t = s.v.t === undefined ? 20 : s.v.t;
      let h = `<div class="why"><b>${$t(`⚡ 硫酸銅の電気分解で、ファラデー定数 F(電子 1 mol の電気量)を測る`)}</b><p>${$t(`析出した銅の質量 m から、F = Q × 63.55 ÷ (2 × m) を、求める。(Q = 電流 × 時間)`)}</p></div>` + slider("I", $t("電流"), 0.5, 5, 0.5, I, "A") + slider("t", $t("時間"), 10, 60, 10, t, $t("分")) + `<div class="ind-row"><button data-rp="avo">${$t(`電気分解する`)}</button></div>`;
      if (runs.length) h += table([$t("電流"), $t("時間"), $t("電気の量 Q"), $t("析出した銅"), $t("ファラデー定数 F")], runs.slice(-8).map((x) => [x.I + " A", x.t + $t(" 分"), x.Q + " C", x.m.toFixed(3) + " g", x.F.toLocaleString() + " C/mol"]));
      if (runs.length < 3) return { html: h + `<p class="lead">${$t(`電流と時間を、変えて、3回以上、測ろう。({0}/3)`, [runs.length])}</p>`, finished: false };
      const Fm = Math.round(runs.reduce((a, x) => a + x.F, 0) / runs.length), e = 1.602e-19, NA = R().NA(Fm, e);
      h += `<div class="why"><b>${$t(`📐 あなたの、測定値`)}</b><p>${$t(`ファラデー定数 F の平均:`)} <b>${Fm.toLocaleString()} C/mol</b>${$t(`(電子1 mol の電気量)`)}<br>${$t(`電気素量 e(ミリカンの、追体験):`)} <b>1.602 × 10⁻¹⁹ C</b>${$t(`(電子1個の電気量)`)}</p></div>`;
      h += mcq(id, "a", `${$t(`F ÷ e = {0} ÷ 1.602×10⁻¹⁹ を、計算すると?(1 mol の電子の、個数)`, [Fm.toLocaleString()])}`, [$t("約 6.0 × 10²³ 個"), $t("約 6.0 × 10¹⁹ 個"), $t("約 6.0 × 10²⁷ 個")], 0, `${$t(`F ÷ e ≒ {0} × 10²³。1 mol の中の、粒子の数(アボガドロ定数)が、求まった。`, [(NA / 1e23).toFixed(2)])}`);
      if (done(id, "a")) h += mcq(id, "b", $t("この数は、何を、表す?"), [$t("1 mol の粒子(原子・分子・電子)の個数"), $t("1 g の原子の個数"), $t("1 L の気体の質量")], 0, $t("1 mol あたりの、粒子の数。物質量(モル)の、定義の、基礎になる。"));
      if (done(id, "b")) h += mcq(id, "c", $t("ブラウン運動(ペラン)や、X線(結晶)など、別の方法で求めた値と、一致することは、何を示す?"), [$t("原子・分子が、実在すること"), $t("実験が、間違っていること"), $t("数が、時代で、変わること")], 0, $t("まったく違う、方法で、同じ値が得られる。これが、原子や分子が、実在する、強い証拠になった。"));
      return { html: h, finished: mcqsDone(id, ["a", "b", "c"]) };
    },
  };

  // ---- 全体の画面 ----
  // この課題の達成で、できるようになること
  function unlocks(rid) {
    const gc = D().REPLAY_GRANTS && D().REPLAY_GRANTS[rid]; if (!gc) return "";
    const J = $t("・");
    const outs = Object.entries(D().REPLAY_GATES || {}).filter(([, c]) => c === gc).map(([k]) => { const row = D().RECIPE_ROWS.find((x) => [...x[0]].sort().join("+") === k); if (!row) return ""; const real = row[1].filter((o) => items()[o] && items()[o].type !== "concept"); return real.length ? $t("{0}の実験", [real.map(nm).join(J)]) : row[1].filter((o) => items()[o]).map((o) => $t("{0}の発見", [nm(o)])).join(J); }).filter(Boolean);
    const techs = (D().IND_TECHS || []).filter((t) => (t.need || []).includes(gc)).map((t) => $t("産業技術「{0}」", [t.name]));
    const ins = (D().INSIGHTS || []).filter((i) => i.need.includes(gc)).map((i) => $t("{0}の理解", [nm(i.id)]));
    const rt = (D().TECHS || []).filter((t) => t.req.includes(gc)).map((t) => $t("研究「{0}」", [t.name]));
    const pl = Object.keys(D().PLANT_NEED || {}).filter((id) => D().plantNeeds(id).includes(gc)).map((id) => nm(id)).filter(Boolean);
    const kn = (D().KNOW_FX || []).filter((k) => k.need.includes(gc)).map((k) => k.desc);
    return [...outs, ...techs, ...rt, ...(pl.length ? [$t("産業: {0}{1}の工場", [pl.slice(0, 4).join(J), pl.length > 4 ? $t("など") : ""])] : []), ...ins].join($t("、")) + (outs.length || techs.length || ins.length || rt.length || pl.length ? $t("が、できるようになる。") : "") + (kn.length ? $t(" 効果: ") + kn.join(" ") : "");
  }

  function list() {
    const rep = H().replay;
    let h = `<p class="lead">${$t(`歴史上の有名な実験を、その時代の器具・材料だけで、追体験する課題です。データを読んで、科学者と同じ結論に、たどり着こう。初めて達成すると、知識ポイントがもらえます(星の数に応じて、増えます)。`)}</p>`;
    h += D().REPLAYS.map((r) => {
      const miss = r.gear.filter((g) => !has(g)), d = rep[r.id];
      return `<div class="cx ${miss.length ? "unk2" : ""}"><div class="e">${r.emoji}</div><div><h4>${esc(r.title)} <small>${$t(`{0}・{1}{2}`, [esc(r.year), esc(r.who), d ? $t("・") + "★".repeat(d.stars) + "☆".repeat(3 - d.stars) : ""])}</small></h4>` +
        (miss.length ? `<p class="warn">${$t(`必要な器具・材料: {0}`, [r.gear.map((g) => `${has(g) ? "✅" : "🔒"}${esc(nm(g))}`).join(" ")])}</p>` : `<p>${esc(r.goal)}</p>${unlocks(r.id) ? `<p class="use">${$t(`🔓 達成すると: {0}`, [esc(unlocks(r.id))])}</p>` : ""}<button class="primary" data-rp="start" data-rid="${r.id}">${d ? $t("もう一度、挑戦する") : $t("挑戦する")}</button>`) + `</div></div>`;
    }).join("");
    return h;
  }
  function challenge() {
    const r = def(rp.cur), v = views[r.id](r.id);
    let h = `<button data-rp="back">${$t(`← 課題の一覧へ`)}</button><div class="why"><b>${r.emoji} ${esc(r.title)}</b> <small>${$t(`{0}・{1}`, [esc(r.year), esc(r.who)])}</small><p>${esc(r.story)}</p><p><b>${$t(`課題:`)}</b> ${esc(r.goal)}</p><p class="muted">🔧 ${esc(r.period)}</p></div>`;
    h += v.html;
    if (v.finished) {
      const s = state(r.id), stars = s.mis <= 0 ? 3 : s.mis <= 2 ? 2 : 1, rep = H().replay;
      let gain = 0;
      if (!rep[r.id]) { gain = 4 + stars; rep[r.id] = { stars }; S().pt += gain; api.say(`${$t(`🔬 追体験「{0}」を達成(★{1}・知識+{2})`, [r.title, stars, gain])}`); if (window.JOURNAL) JOURNAL.add(S(), { t: "replay", title: r.title, stars }); api.toast(`${$t(`🔬 達成! 知識 +{0}`, [gain])}`); api.save(); }
      else if (stars > rep[r.id].stars) { rep[r.id].stars = stars; api.save(); }
      h += `<div class="why use"><b>${$t(`🎉 達成!({0}{1})`, ["★".repeat(stars), "☆".repeat(3 - stars)])}</b><p>${esc(LESSON[r.id])}</p>${gain ? `<p>${$t(`知識 +{0}`, [gain])}</p>` : ""}</div>`;
      const gc = D().REPLAY_GRANTS && D().REPLAY_GRANTS[r.id];
      if (gc) { if (!api.has(gc)) { api.grantConcept(gc); api.save(); } h += `<div class="why"><b>${$t(`🔓 「{0}」を得た`, [esc(nm(gc))])}</b><p>${esc(unlocks(r.id))}</p></div>`; }
    }
    return h;
  }
  function replay() { return rp.cur ? challenge() : list(); }

  function attach() {
    document.addEventListener("input", (e) => {
      const t = e.target; if (!t || t.dataset.rpin === undefined || !rp.cur) return;
      const s = state(rp.cur); s.v[t.dataset.rpin] = parseFloat(t.value);
      const lab = document.getElementById("rpv_" + t.dataset.rpin); if (lab) lab.textContent = t.value;
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-rp]"); if (!b) return;
      const a = b.dataset.rp, ds = b.dataset;
      if (a === "start") { rp.cur = ds.rid; rp.s[ds.rid] = null; state(ds.rid); }
      else if (a === "back") rp.cur = null;
      else if (rp.cur) {
        const s = state(rp.cur), Rl = R();
        if (a === "mcq") { const k = ds.k, i = +ds.i, g = (s.m[k] = s.m[k] || { tried: [], ok: false }); if (i === +ds.ans) g.ok = true; else { if (!g.tried.includes(i)) { g.tried.push(i); s.mis++; } } }
        else if (a === "lav") s.v[ds.sealed === "1" ? "sealed" : "open"] = Rl.lavoisier(ds.sealed === "1");
        else if (a === "pri") { const m = s.v.mass || 10; s.v.res = Object.assign({ m }, Rl.priestley(m)); }
        else if (a === "pritest") s.v["t_" + ds.t] = 1;
        else if (a === "gas") { const h2 = s.v.h2 || 40, o2 = s.v.o2 || 40; s.runs.push(Object.assign({ h2, o2 }, Rl.gasReact(h2, o2))); }
        else if (a === "lab") { s.v.lab = s.v.lab || Array(10).fill(null); s.v.lab[+ds.i] = ds.v; }
        else if (a === "sortdone") { const wrong = s.v.cr.filter((c, i) => c.side !== s.v.lab[i]).length; if (wrong === 0) { s.v.sorted = true; s.v.fail = 0; } else { s.v.fail = wrong; s.mis++; s.v.lab = Array(10).fill(null); } }
        else if (a === "far") { const I = s.v.I || 2, t = s.v.t || 20; s.runs.push(Object.assign({ I, t }, Rl.faraday(I, t))); }
        else if (a === "wt") s.v["t_" + ds.t] = 1;
        else if (a === "boy") { const h = s.v.h === undefined ? 0 : s.v.h; s.runs.push(Rl.boyle(h)); }
        else if (a === "cha") { const T = s.v.T === undefined ? 0 : s.v.T; s.runs.push(Rl.charles(T)); }
        else if (a === "rut") { const tot = s.v.tot || [0, 0, 0, 0], r = Rl.rutherford(+ds.n, Math.floor(Math.random() * 1e9)); r.bins.forEach((x, i) => { tot[i] += x; }); s.v.tot = tot; }
        else if (a === "eka") { const w = s.v.w === undefined ? 68 : s.v.w, d = s.v.d === undefined ? 5.5 : s.v.d; s.v.res = Object.assign({ w, d }, Rl.ekaJudge(w, d)); if (!s.v.res.ok) s.mis++; }
        else if (a === "hp") s.v.P = +ds.p;
        else if (a === "hab") { const T = s.v.T === undefined ? 450 : s.v.T, Ps = D().PRESS_LEVELS.filter((l) => !l.need || has(l.need)).map((l) => l.p), P = Ps.includes(s.v.P) ? s.v.P : Ps[0]; s.runs.push(Rl.haber(T, P)); }
        else if (a === "mil") s.runs.push(Rl.millikan(s.runs.length));
        else if (a === "pau") s.runs.push(Rl.pauling(s.v.n === undefined ? 3.0 : s.v.n));
        else if (a === "sgn") s.v.seq = [Rl.sanger.seq[0]];
        else if (a === "sgf") { const f = (s.v.frags || [])[+ds.i], seq = s.v.seq; if (f && seq) { if (f[0] === seq[seq.length - 1]) { seq.push(f[1]); (s.v.used = s.v.used || []).push(+ds.i); s.v.bad = false; } else { s.v.bad = true; s.mis++; } } }
        else if (a === "car2") s.v.vac = !s.v.vac;
        else if (a === "car") s.runs.push(Rl.carothers(s.v.r === undefined ? 0.95 : s.v.r, s.v.hr === undefined ? 3 : s.v.hr, !!s.v.vac));
        else if (a === "avo") s.runs.push(Rl.faradayConst(s.v.I === undefined ? 2 : s.v.I, s.v.t === undefined ? 20 : s.v.t, Math.floor(Math.random() * 1e6)));
        else if (a === "brg") { const th = s.v.th === undefined ? 10 : s.v.th; s.runs.push({ th, I: Rl.braggI(th) }); }
        else if (a === "brgs") { for (let t = 5; t <= 70; t++) if (!s.runs.some((r) => r.th === t)) s.runs.push({ th: t, I: Rl.braggI(t) }); }
        else if (a === "mos") { const Z = +ds.z, m = Rl.moseley.find((x) => x[0] === Z); if (m && !s.runs.some((r) => r.Z === Z)) s.runs.push({ Z, sym: m[1], aw: m[2], E: Rl.moseleyE(Z) }); }
        else if (a === "mil2") { s.v.c = s.v.c || { ch4: true, nh3: true, h2: true, spark: true }; s.v.c[ds.k] = !s.v.c[ds.k]; }
        else if (a === "mil3") { const c = Object.assign({ ch4: true, nh3: true, h2: true, spark: true }, s.v.c || {}), days = s.v.days === undefined ? 3 : s.v.days; s.runs.push(Rl.miller(c, days)); }
        else if (a === "wcp") { s.v.pr = s.v.pr || { A: null, G: null }; s.v.pr[ds.b] = ds.o; }
        else if (a === "wcc") { const pr = s.v.pr || {}; if (pr.A === Rl.pair.A && pr.G === Rl.pair.G) { s.v.pairOk = true; s.v.pairFail = false; } else { s.v.pairFail = true; s.mis++; } }
        else if (a === "flb") s.v.bact = ds.v;
        else if (a === "fld") s.v.dil = +ds.v;
        else if (a === "flr") s.runs.push(Rl.fleming(s.v.bact || "staph", s.v.dil || 1));
        else if (a === "bT") s.v.TT = +ds.t;
        else if (a === "bro") s.runs.push(Rl.brown(s.v.t === undefined ? 10 : s.v.t, s.v.TT || 20, Math.floor(Math.random() * 1e9)));
        else if (a === "hah") { if (s.runs.length < 4) s.runs.push(Rl.hahnFrac(s.runs.length + 1, 7)); }
        else if (a === "bl") s.v.blood = 1;
        else if (a === "bw") s.v.wash = Math.min(4, (s.v.wash || 0) + 1);
        else if (a === "ba") s.v.after = 1;
        else if (a === "bs") { s.v.lab = s.v.lab || Array(6).fill(null); s.v.lab[+ds.i] = ds.v; }
        else if (a === "bsdone") { const ans = Rl.spectrum.answer.map((x) => (x === "?" ? $t("未知") : x)), wrong = ans.filter((x, i) => x !== s.v.lab[i]).length; if (wrong === 0) { s.v.ok = true; s.v.fail = 0; } else { s.v.fail = wrong; s.mis++; } }
      }
      api.render();
    });
  }
  window.EODX = {
    subs: base.subs.concat([$t($t("追体験"))]),
    init(a) { base.init(a); api = a; attach(); },
    render(i) { return i < n0 ? base.render(i) : replay(); },
    after(i) { if (i < n0 && base.after) base.after(i); },
    onRecipe: base.onRecipe,
    get history() { return base.history; },
  };
  window.REPLAYUI = { open(id) { rp.cur = id; } };
})();

;
/* ---- notebookui.js ---- */
// 実験ノート(自分の発見の日記)と、誤概念の訂正カード(化学タブのサブタブ)。replayui.js の後、game.js の前に読み込む。
(function () {
  "use strict";
  const base = window.EODX; if (!base) return;
  let api = null;
  const D = () => api.DATA, S = () => api.S(), has = (id) => api.has(id) || S().cheat, items = () => api.items;
  const n0 = base.subs.length;
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const nm = (id) => (items()[id] ? items()[id].name : id);
  const emo = (id) => (items()[id] ? items()[id].emoji : "");
  const H = () => { const s = S(); if (!s.hh) s.hh = { read: {}, solved: {}, ok: 0, tot: 0 }; if (!s.hh.myth) s.hh.myth = {}; if (!s.hh.mj) s.hh.mj = {}; if (!s.hh.mj2) s.hh.mj2 = {}; return s.hh; };

  // ---- 日記の記録(ゲーム側から呼ぶ) ----
  const dateOf = (d) => (d == null ? "" : $t(`{0}年目 {1}月 {2}日`, [Math.floor(d / 360) + 1, Math.floor((d % 360) / 30) + 1, (d % 30) + 1]));
  window.JOURNAL = {
    add(Sv, e) {
      try {
        const j = (Sv.jr = Sv.jr || []);
        e.d = window.IND && window.IND.day ? window.IND.day() : null; e.n = Sv.nexp || 0; e.era = Sv.maxEra || 1; e.pt = Sv.pt;
        j.push(e); if (j.length > 1500) j.splice(0, j.length - 1500);
      } catch (err) { /* 記録に失敗しても、ゲームは続ける */ }
    },
  };
  // 以前のセーブデータから、発見の記録を復元する(1回だけ)
  function restore() {
    const s = S(); if (s.jrDone) return; s.jrDone = true;
    const j = (s.jr = s.jr || []), have = new Set(); j.forEach((e) => { (e.ids || [e.id]).forEach((x) => have.add(x)); });
    const old = [];
    (s.have || []).forEach((id) => {
      if (D().START_ITEMS.includes(id) || have.has(id) || !items()[id]) return;
      if (items()[id].type === "concept") old.push({ t: "concept", id, old: true });
      else old.push({ t: "discover", ids: [id], key: s.how && s.how[id], old: true });
    });
    s.jr = [...old, ...j];
  }
  // 歴史の年(アイテムの由来から)
  const histOf = (id) => { const r = D().ITEM_ROWS.find((x) => x[0] === id); return r && r[6] && /(約\d+年前|\d{3,4}年)/.test(r[6]) ? r[6] : ""; };
  function how(e) {
    const r = e.key && D().RECIPE_ROWS.find((x) => [...x[0]].sort().join("+") === e.key);
    const inp = r ? r[0] : e.key ? e.key.split("+") : [];
    const cond = [e.temp ? e.temp : "", e.sealed ? $t("密閉") : "", e.press > 1 ? e.press + $t("気圧") : ""].filter(Boolean).join($t("・"));
    return (inp.length ? $t("材料: ") + inp.map(nm).join(" + ") : "") + (cond ? `(${cond})` : "");
  }
  const ICON = { discover: "🧪", concept: "💡", tech: "🏛️", accident: "⚠️", era: "🌅", replay: "🔬", industry: "🏭", read: "📖", myth: "🧹", distill: "🍶" };
  function text(e) {
    const names = (e.ids || [e.id]).filter(Boolean).map((x) => emo(x) + nm(x)).join($t("、"));
    switch (e.t) {
      case "discover": return $t(`{0} を{1}。{2}{3}`, [names, D().EXTRACTS && D().EXTRACTS[e.key] ? $t("取り出した") : $t("作った"), how(e), e.gain ? $t(` 知識+{0}`, [e.gain]) : ""]);
      case "distill": return $t(`蒸留で、{0} を、取り出した。{1}`, [names, e.gain ? $t(` 知識+{0}`, [e.gain]) : ""]);
      case "concept": return $t(`「{0}」を、理解した。`, [nm(e.id)]);
      case "tech": return $t(`技術「{0}」の研究を、終えた。{1}`, [esc(e.name), e.grants ? "(" + e.grants.map(nm).join($t("・")) + $t(" を入手)") : ""]);
      case "accident": return $t(`事故が起きた。{0}{1}`, [esc(e.text || ""), e.lost ? $t(` 知識−{0}`, [e.lost]) : ""]);
      case "era": return $t(`第{0}期「{1}」に、入った。`, [e.eraNo, esc(e.name)]);
      case "replay": return $t(`追体験「{0}」を、達成した。({1})`, [esc(e.title), "★".repeat(e.stars)]);
      case "industry": return esc(e.text);
      case "read": return $t(`「{0}」を、読んだ。`, [esc(e.title)]);
      case "myth": return $t(`誤概念カード「{0}」を、訂正した。`, [esc(e.title)]);
      default: return esc(e.text || "");
    }
  }
  const FILTERS = [["all", $t("すべて")], ["discover", $t("発見")], ["concept", $t("知識")], ["tech", $t("技術")], ["accident", $t("事故")], ["replay", $t("追体験")], ["industry", $t("産業")], ["era", $t("時代")], ["read", $t("読書・訂正")]];
  const nb = { f: "all", edit: null, limit: 40, order: "new" };
  const inFilter = (e) => nb.f === "all" || e.t === nb.f || (nb.f === "discover" && e.t === "distill") || (nb.f === "read" && (e.t === "read" || e.t === "myth"));

  function notebook() {
    restore();
    const s = S(), j = s.jr || [], list = j.map((e, i) => ({ e, i })).filter((x) => inFilter(x.e));
    if (nb.order === "new") list.reverse();
    const cnt = (t) => j.filter((e) => e.t === t).length;
    const days = window.IND && window.IND.day ? window.IND.day() : 0;
    let h = $t(`<p class="lead">あなたの研究の、日記です。発見や事故、研究の記録が、自動で、書き込まれます。メモを、書き足すこともできます。</p>`);
    h += $t(`<div class="ind-top"><div class="stat"><small>記録</small><b>{0}</b></div><div class="stat"><small>発見</small><b>{1}</b></div><div class="stat"><small>知識</small><b>{2}</b></div><div class="stat"><small>事故</small><b>{3}</b></div><div class="stat"><small>経過</small><b>{4}日</b></div></div>`, [j.length, cnt("discover") + cnt("distill"), cnt("concept"), cnt("accident"), days]);
    h += `<div class="chips msub">` + FILTERS.map(([k, n]) => `<button data-nb="f" data-v="${k}" class="${nb.f === k ? "on" : ""}">${n}</button>`).join("") + `</div>`;
    h += $t(`<div class="ind-row"><button data-nb="order">{0}</button><button data-nb="export">ノートを、書き出す(テキスト)</button></div>`, [nb.order === "new" ? $t("新しい順 ⇅ 古い順へ") : $t("古い順 ⇅ 新しい順へ")]);
    if (!list.length) return h + $t('<p class="lead">まだ、記録がありません。実験をして、発見を、重ねよう。</p>');
    let last = null;
    h += `<div class="hl">` + list.slice(0, nb.limit).map(({ e, i }) => {
      const dt = e.old ? $t("これまでの記録(復元)") : e.d == null ? "" : dateOf(e.d), head = dt !== last ? `<div class="nbday">${esc(dt || "—")}</div>` : ""; last = dt;
      const hid = e.t === "discover" || e.t === "distill" ? (e.ids || []).map(histOf).filter(Boolean)[0] : "";
      const editing = nb.edit === i;
      return head + `<div class="nbrow nb-${e.t}"><div class="nbi">${ICON[e.t] || "•"}</div><div class="nbb"><div>${text(e)}</div>` +
        (hid ? $t(`<div class="nbh">🕰️ 歴史では: {0}</div>`, [esc(hid)]) : "") + links(e) +
        (editing ? $t(`<textarea id="nbmemo" rows="3" class="nbta" placeholder="気づいたこと、疑問、次にやりたいこと…">{0}</textarea><div class="ind-row"><button class="primary" data-nb="save" data-i="{1}">保存</button><button data-nb="cancel">やめる</button></div>`, [esc(e.memo || ""), i]) :
          `${e.memo ? `<div class="nbm">📝 ${esc(e.memo)}</div>` : ""}<button class="nbe" data-nb="edit" data-i="${i}">${e.memo ? $t("✎ 書き直す") : $t("✎ メモ")}</button>`) + `</div></div>`;
    }).join("") + `</div>`;
    if (list.length > nb.limit) h += $t(`<div class="ind-row"><button data-nb="more">さらに、{0}件 表示する</button></div>`, [Math.min(40, list.length - nb.limit)]);
    return h;
  }
  // 年表・図鑑・各タブへ戻るリンク
  function links(e) {
    const b = [], ids = (e.ids || [e.id]).filter((x) => x && items()[x]);
    ids.slice(0, 3).forEach((id) => {
      b.push($t(`<button data-go="codex" data-v="{0}">📖 {1}を図鑑で</button>`, [id, esc(nm(id))]));
      if (window.HIST && HIST.hasYear(id)) b.push($t(`<button data-go="hist" data-v="{0}">🕰️ 年表で</button>`, [id]));
    });
    if (e.t === "tech") b.push($t('<button data-go="tab" data-v="tech">🏛️ 技術タブへ</button>'));
    if (e.t === "replay") b.push($t('<button data-go="sub" data-v="追体験">🔬 追体験へ</button>'));
    if (e.t === "myth") b.push($t('<button data-go="sub" data-v="誤概念カード">🧹 誤概念カードへ</button>'));
    if (e.t === "read") b.push($t('<button data-go="sub" data-v="歴史の転換点">📖 歴史の転換点へ</button>'));
    if (e.t === "industry") b.push($t('<button data-go="tab" data-v="ind">🏭 産業タブへ</button>'));
    if (e.t === "era") b.push($t('<button data-go="sub" data-v="化学史年表">🕰️ 年表へ</button>'));
    return b.length ? `<div class="nblinks">${b.join("")}</div>` : "";
  }
  function exportText() {
    const s = S(), j = s.jr || [], lines = [$t("Elements of Discovery 実験ノート"), $t(`記録 {0}件`, [j.length]), ""];
    j.forEach((e) => { const dt = e.old ? $t("(復元)") : dateOf(e.d); lines.push(`${dt ? "[" + dt + "] " : ""}${text(e).replace(/<[^>]*>/g, "")}`); if (e.memo) lines.push($t("  メモ: ") + e.memo); });
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" })); a.download = "lab_notebook.txt"; a.click();
  }

  // ---- 誤概念の訂正カード ----
  const mc = { open: null, tried: {}, jt: {}, rand: null, randAns: null };
  const myths = () => D().MYTHS || [];
  const unlocked = (m) => m.need.some((id) => has(id));
  function mythView() {
    const M = myths(), got = M.filter(unlocked), fixed = M.filter((m) => H().myth[m.id]).length;
    let h = $t(`<p class="lead">昔の人々が、信じていた説は、なぜ、もっともらしく見え、何が決め手で、覆ったのでしょう。関連する発見をすると、読めるようになります。確認の問いに、答えると、知識+2。(訂正済み {0} / {1})</p>`, [fixed, M.length]);
    { // ランダム判定
      const pool = []; M.filter(unlocked).forEach((m) => (m.obs || []).forEach((o, i) => { if (!(H().mj[m.id] || {})[i]) pool.push({ m, i, o }); }));
      if (!mc.rand && pool.length) mc.rand = pool[Math.floor(Math.random() * pool.length)];
      if (mc.rand && (mc.randAns !== null || pool.some((x) => x.m.id === mc.rand.m.id && x.i === mc.rand.i))) {
        const r = mc.rand, a = mc.randAns;
        h += $t(`<div class="why"><b>🎲 ランダム判定: 『{0}』</b><p>{1}</p><div class="ind-row"><button class="{2}" data-mc="rans" data-a="1" {3}>昔の説で、説明できる</button><button class="{4}" data-mc="rans" data-a="0" {5}>昔の説では、苦しい</button></div>{6}</div>`, [esc(r.m.title), esc(r.o.text), a !== null && r.o.old ? "primary" : a === true && !r.o.old ? "warnb" : "", a !== null ? "disabled" : "", a !== null && !r.o.old ? "primary" : a === false && r.o.old ? "warnb" : "", a !== null ? "disabled" : "", a !== null ? $t(`<p class="{0}">{1} {2}</p><button class="primary" data-mc="rnext">次の判定</button>`, [a === r.o.old ? "use" : "warn", a === r.o.old ? $t("✅ 正解!") : $t("❌ 残念"), esc(r.o.why)]) : ""]);
      } else if (!pool.length && M.some((m) => m.obs)) h += $t('<p class="use">🏅 読めるカードの判定は、すべて、達成しました。</p>');
    }
    h += M.map((m) => {
      if (!unlocked(m)) return $t(`<div class="cx unk2"><div class="e">❔</div><div><h4>まだ、読めません</h4><p>関連する発見が、必要です。</p></div></div>`);
      const open = mc.open === m.id, done = H().myth[m.id];
      let b = `<div class="cx"><div class="e">${m.emoji}</div><div><h4>${esc(m.title)} <small>${esc(m.period)}${done ? $t("・訂正済み ✅") : ""}</small></h4>`;
      if (!open) return b + $t(`<button data-mc="open" data-v="{0}">読む</button></div></div>`, [m.id]);
      const sec = (t, x, cls) => `<div class="mcs ${cls || ""}"><b>${t}</b><p>${esc(x)}</p></div>`;
      b += sec($t("📜 その説"), m.theory) + sec($t("🤔 なぜ、そう考えたか"), m.why) + sec($t("✅ うまく説明できたこと"), m.strong, "ok") + sec($t("🔍 ほころび"), m.cracks, "warn") + sec($t("⚡ 何が決め手で、覆ったか"), m.turning, "key") + sec($t("🔬 現代の理解"), m.modern, "now");
      b += $t(`<p><small>関連する発見: {0}</small></p>`, [m.links.filter((id) => items()[id]).map((id) => `<span class="chip ${has(id) ? "ok" : ""}">${items()[id].emoji}${esc(items()[id].name)}</span>`).join("")]);
      const t = mc.tried[m.id] || [], q = m.q;
      b += `<div class="why"><b>❓ ${esc(q.text)}</b></div><div class="ind-row">` + q.opts.map((o, i) => `<button class="${done && i === q.ans ? "primary" : t.includes(i) ? "warnb" : ""}" data-mc="ans" data-v="${m.id}" data-i="${i}" ${done ? "disabled" : ""}>${esc(o)}</button>`).join("") + `</div>`;
      if (done) b += `<p class="use">✅ ${esc(q.why)}</p>`; else if (t.length) b += $t(`<p class="warn">❌ もう一度、「決め手」を、読み直してみよう。</p>`);
      if (m.obs && m.obs.length) {
        const solved = H().mj[m.id] || {}, nOk = m.obs.filter((o, i) => solved[i]).length;
        b += $t(`<div class="why"><b>🧭 判定チャレンジ({0}/{1})</b><p>次の観察は、『{2}』で、うまく説明できるか? 判定しよう。</p></div>`, [nOk, m.obs.length, esc(m.title)]);
        b += m.obs.map((o, i) => {
          const ok = solved[i], tr = (mc.jt[m.id] || {})[i];
          return $t(`<div class="jq"><div>{0}. {1}</div><div class="ind-row"><button class="{2}" data-mc="j" data-v="{3}" data-i="{4}" data-a="1" {5}>昔の説で、説明できる</button><button class="{6}" data-mc="j" data-v="{7}" data-i="{8}" data-a="0" {9}>昔の説では、苦しい</button></div>{10}</div>`, [i + 1, esc(o.text), ok && o.old ? "primary" : tr === 1 ? "warnb" : "", m.id, i, ok ? "disabled" : "", ok && !o.old ? "primary" : tr === 0 ? "warnb" : "", m.id, i, ok ? "disabled" : "", ok ? `<p class="use">✅ ${esc(o.why)}</p>` : tr !== undefined ? $t('<p class="warn">❌ もう一度、考えてみよう。</p>') : ""]);
        }).join("");
        if (H().mj2[m.id]) b += $t('<p class="use">🏅 判定チャレンジを、すべて達成!</p>');
      }
      return b + $t(`<button data-mc="close">閉じる</button></div></div>`);
    }).join("");
    return h;
  }

  function attach() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-nb],[data-mc],[data-go]"); if (!b) return;
      if (b.dataset.go) {
        const g = b.dataset.go, v = b.dataset.v;
        if (g === "codex") { api.go("codex", null, "cx-" + v); return; }
        if (g === "hist") { if (window.HIST) HIST.focus(v); api.go("mol", $t("化学史年表"), "hy-" + v); return; }
        if (g === "tab") { api.go(v); return; }
        if (g === "sub") { api.go("mol", v); return; }
        return;
      }
      if (b.dataset.nb) {
        const a = b.dataset.nb;
        if (a === "f") { nb.f = b.dataset.v; nb.limit = 40; nb.edit = null; }
        else if (a === "order") nb.order = nb.order === "new" ? "old" : "new";
        else if (a === "more") nb.limit += 40;
        else if (a === "edit") nb.edit = +b.dataset.i;
        else if (a === "cancel") nb.edit = null;
        else if (a === "save") { const ta = document.getElementById("nbmemo"), ent = (S().jr || [])[+b.dataset.i]; if (ent && ta) { ent.memo = ta.value.trim().slice(0, 500); api.save(); } nb.edit = null; }
        else if (a === "export") { exportText(); return; }
      } else {
        const a = b.dataset.mc, v = b.dataset.v;
        const solveObs = (mid, i, ans) => { // 判定の採点。初めての正解で、知識+1。すべて正解で、+2
          const m = myths().find((x) => x.id === mid), o = m && m.obs && m.obs[i]; if (!o) return null;
          const hh = H(), sv = (hh.mj[mid] = hh.mj[mid] || {}); if (sv[i]) return true;
          if (ans === o.old) { sv[i] = 1; S().pt += 1; if (m.obs.every((x, k) => sv[k]) && !hh.mj2[mid]) { hh.mj2[mid] = 1; S().pt += 2; api.toast($t("🏅 判定チャレンジ達成! 知識 +3")); } else api.toast($t("✅ 正解! 知識 +1")); api.save(); return true; }
          return false;
        };
        if (a === "j") { const ok = solveObs(v, +b.dataset.i, b.dataset.a === "1"); if (ok === false) { (mc.jt[v] = mc.jt[v] || {})[+b.dataset.i] = b.dataset.a === "1" ? 1 : 0; } }
        else if (a === "rans") { if (mc.rand && mc.randAns === null) { const ans = b.dataset.a === "1"; mc.randAns = ans; solveObs(mc.rand.m.id, mc.rand.i, ans); } }
        else if (a === "rnext") { mc.rand = null; mc.randAns = null; }
        else if (a === "open") mc.open = v; else if (a === "close") mc.open = null;
        else if (a === "ans") {
          const m = myths().find((x) => x.id === v), i = +b.dataset.i; if (!m || H().myth[v]) return;
          if (i === m.q.ans) { H().myth[v] = 1; S().pt += 2; api.say($t(`🧹 誤概念「{0}」を訂正した(知識+2)`, [m.title])); api.toast($t("🧹 知識 +2")); if (window.JOURNAL) JOURNAL.add(S(), { t: "myth", title: m.title }); api.save(); }
          else { (mc.tried[v] = mc.tried[v] || []).push(i); }
        }
      }
      api.render();
    });
  }
  window.EODX = {
    subs: base.subs.concat([$t("誤概念カード"), $t("実験ノート")]),
    init(a) { base.init(a); api = a; attach(); },
    render(i) { return i < n0 ? base.render(i) : [mythView, notebook][i - n0](); },
    after(i) { if (i < n0 && base.after) base.after(i); },
    onRecipe: base.onRecipe,
  };
})();

;
/* ---- studyui.js ---- */
// 用語集・復習・学習の進み具合(化学タブのサブタブ)。notebookui.js の後、game.js の前に読み込む。
(function () {
  "use strict";
  const base = window.EODX; if (!base) return;
  let api = null;
  const D = () => api.DATA, S = () => api.S(), has = (id) => api.has(id) || S().cheat, real = (id) => api.has(id), items = () => api.items;
  const n0 = base.subs.length;
  const esc = (t) => String(t == null ? "" : t).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const H = () => { const s = S(); if (!s.hh) s.hh = { read: {}, solved: {}, ok: 0, tot: 0 }; if (!s.hh.gl) s.hh.gl = {}; if (!s.hh.glm) s.hh.glm = {}; if (!s.hh.mj) s.hh.mj = {}; if (!s.hh.mj2) s.hh.mj2 = {}; if (!s.hh.myth) s.hh.myth = {}; if (!s.hh.replay) s.hh.replay = {}; return s.hh; };
  const CATS = [["concept", $t("概念"), "💡"], ["element", $t("元素"), "⚛️"], ["compound", $t("化合物"), "🧪"], ["material", $t("素材"), "🪨"], ["tool", $t("道具"), "🔧"]];
  const CAT = Object.fromEntries(CATS.map((c) => [c[0], c]));
  const st = { q: "", era: 0, cat: "all", limit: 60, rv: null, ans: null, sess: null, rcat: "all" };

  // ---- 用語(概念・元素・化合物・素材・道具) ----
  const termsAll = (cat) => D().ITEM_ROWS.filter((r) => CAT[r[3]] && r[5] && (cat === "all" || r[3] === cat) && has(r[0])).map((r) => ({ id: r[0], name: r[1], emoji: r[2], type: r[3], era: r[4], desc: r[5], note: r[6] || "", sym: r[7] || "" }));
  const stat = (id) => H().gl[id] || { box: 0, ok: 0, ng: 0 };
  const isWeak = (id) => { const x = H().gl[id]; return !!(x && x.ng > 0 && x.box < 2); };
  const stars = (id) => { const x = H().gl[id]; return x ? "★".repeat(x.box) + "☆".repeat(3 - x.box) : "☆☆☆"; };
  const firstSentence = (d) => { const s = d.split(/。|\.\s/)[0]; return (s.length > 56 ? s.slice(0, 56) + "…" : s) + $t("。"); };
  const mask = (d, name) => { let t = d; [name, (name || "").replace(/\(.*?\)/g, "")].filter(Boolean).forEach((n) => { t = t.split(n).join("○○"); }); return t; };
  const histOf = (id) => { const r = D().ITEM_ROWS.find((x) => x[0] === id); return r && r[6] && /(約\d+年前|\d{3,4}年)/.test(r[6]) ? r[6] : ""; };
  const formulaOf = (id) => (D().FORMULAS && D().FORMULAS[id]) || "";
  const useOf = (id) => { const u = D().usesFor ? D().usesFor(id, S().maxEra || 1) : null; return u ? u.now : (D().USES && D().USES[id]) || ""; };
  const links = (t) => $t(`<div class="nblinks"><button data-go="codex" data-v="{0}">📖 図鑑で</button>{1}{2}</div>`, [t.id, window.HIST && HIST.hasYear(t.id) ? $t(`<button data-go="hist" data-v="{0}">🕰️ 年表で</button>`, [t.id]) : "", t.type === "element" ? $t('<button data-go="tab" data-v="table">⚛️ 周期表で</button>') : ""]);

  // ---- 用語集 ----
  function glossary() {
    const all = termsAll("all"), T = termsAll(st.cat), eras = [...new Set(all.map((t) => t.era))].sort();
    const q = st.q.trim().toLowerCase();
    const list = T.filter((t) => (!st.era || t.era === st.era) && (!q || (t.name + t.desc + t.sym + formulaOf(t.id)).toLowerCase().includes(q))).sort((a, b) => a.era - b.era || a.name.localeCompare(b.name, "ja"));
    const weak = all.filter((t) => isWeak(t.id)).length, mast = all.filter((t) => stat(t.id).box >= 3).length;
    let h = $t(`<p class="lead">これまでに出会った、概念・元素・化合物・素材・道具の一覧です。({0}語・習得 {1}語・苦手 {2}語) 「復習」で、確認問題に挑戦できます。</p>`, [all.length, mast, weak]);
    h += $t(`<div class="chips msub"><button data-sg="cat" data-v="all" class="{0}">すべて {1}</button>`, [st.cat === "all" ? "on" : "", all.length]) + CATS.map(([k, n, e]) => `<button data-sg="cat" data-v="${k}" class="${st.cat === k ? "on" : ""}">${e}${n} ${all.filter((t) => t.type === k).length}</button>`).join("") + `</div>`;
    h += $t(`<div class="bar"><input type="search" id="glq" placeholder="名前・説明・記号・化学式で検索" value="{0}" style="min-width:200px"> <select id="gle"><option value="0">すべての時代</option>{1}</select> <span class="muted">{2}語</span></div>`, [esc(st.q), eras.map((e) => $t(`<option value="{0}" {1}>第{2}期 {3}</option>`, [e, st.era === e ? "selected" : "", e, esc(D().ERAS[e] ? D().ERAS[e].name : "")])).join(""), list.length]);
    h += list.slice(0, st.limit).map((t) => {
      const f = t.type === "element" ? t.sym : formulaOf(t.id), u = t.type === "concept" || t.type === "tool" ? "" : useOf(t.id);
      return $t(`<div class="cx" id="gl-{0}"><div class="e">{1}</div><div><h4>{2} <small>{3}{4}・第{5}期 {6}{7}</small></h4><p>{8}</p>{9}{10}{11}</div></div>`, [t.id, t.emoji, esc(t.name), CAT[t.type][1], f ? "・" + esc(f) : "", t.era, stars(t.id), isWeak(t.id) ? $t(" ⚠️苦手") : "", esc(t.desc), u ? $t(`<p class="use">🏭 用途: {0}</p>`, [esc(u)]) : "", t.note ? `<p class="how">${esc(t.note)}</p>` : "", links(t)]);
    }).join("") || $t('<p class="lead">一致する用語が、ありません。</p>');
    if (list.length > st.limit) h += $t(`<div class="ind-row"><button data-sg="more">さらに、{0}語 表示する</button></div>`, [Math.min(60, list.length - st.limit)]);
    return h;
  }

  // ---- 復習(ライトナー式: 間違えた用語は、よく出る) ----
  function pick(T) {
    const w = (t) => { const x = H().gl[t.id]; const b = !x ? 5 : [6, 3, 2, 1][x.box]; return b * (x && x.ng > x.ok ? 2 : 1); };
    const sum = T.reduce((a, t) => a + w(t), 0); let r = Math.random() * sum;
    for (const t of T) { r -= w(t); if (r <= 0) return t; }
    return T[T.length - 1];
  }
  const shuffle = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
  function makeQ(cat, weakOnly) {
    const T = termsAll(cat); if (T.length < 4) return null;
    const cand = weakOnly ? T.filter((x) => isWeak(x.id)) : T, t = pick(cand.length ? cand : T);
    const same = T.filter((x) => x.id !== t.id && x.type === t.type), pool0 = same.length >= 3 ? same : T.filter((x) => x.id !== t.id);
    const near = shuffle(pool0.filter((x) => Math.abs(x.era - t.era) <= 1)), far = shuffle(pool0);
    const pool = [...near, ...far].filter((x, i, arr) => arr.findIndex((y) => y.id === x.id) === i);
    const types = ["def", "term"];
    if (t.type === "element" && t.sym) types.push("sym", "sym");
    if (t.type === "compound" && formulaOf(t.id) && formulaOf(t.id).length <= 22) types.push("formula", "formula");
    if (["element", "compound", "material"].includes(t.type) && useOf(t.id)) types.push("use");
    const type = types[Math.floor(Math.random() * types.length)], opt = (x) => ({ id: x.id, label: x.emoji + " " + x.name }), nm3 = shuffle([t, ...pool.slice(0, 3)]).map(opt);
    if (type === "sym") return { type, t, prompt: $t("元素記号が、これになる元素は?"), text: t.sym, opts: nm3, ans: t.id };
    if (type === "formula") return { type, t, prompt: $t("化学式が、これになる物質は?"), text: formulaOf(t.id), opts: nm3, ans: t.id };
    if (type === "use") return { type, t, prompt: $t("次の用途に、使われる物質は?"), text: mask(useOf(t.id), t.name), opts: nm3, ans: t.id };
    if (type === "def") return { type, t, prompt: $t("この説明に、あてはまる用語は?"), text: mask(t.desc, t.name), opts: nm3, ans: t.id };
    const ds = pool.filter((x) => firstSentence(x.desc) !== firstSentence(t.desc)).slice(0, 3);
    return { type, t, prompt: $t("この用語の、意味は?"), text: t.emoji + " " + t.name, opts: shuffle([t, ...ds]).map((x) => ({ id: x.id, label: firstSentence(mask(x.desc, x.name === t.name ? "" : x.name)) })), ans: t.id };
  }
  function review() {
    const all = termsAll("all");
    let h = $t(`<p class="lead">用語の復習です。間違えた用語は、よく出てきます。3回、続けて正解すると、習得(★★★)です。習得するたびに、知識+1。</p>`);
    if (all.length < 4) return h + $t('<p class="lead">🔒 用語が、4つ以上、必要です。</p>');
    const weak = all.filter((t) => isWeak(t.id)).sort((a, b) => stat(b.id).ng - stat(a.id).ng);
    h += $t(`<div class="ind-top"><div class="stat"><small>用語</small><b>{0}</b></div><div class="stat"><small>習得(★★★)</small><b>{1}</b></div><div class="stat"><small>苦手</small><b>{2}</b></div></div>`, [all.length, all.filter((t) => stat(t.id).box >= 3).length, weak.length]);
    if (!st.sess) {
      h += $t(`<div class="chips msub"><span class="muted" style="align-self:center">出題の範囲:</span><button data-sg="rcat" data-v="all" class="{0}">すべて</button>`, [st.rcat === "all" ? "on" : ""]) + CATS.map(([k, n, e]) => `<button data-sg="rcat" data-v="${k}" class="${st.rcat === k ? "on" : ""}" ${termsAll(k).length < 4 ? "disabled" : ""}>${e}${n}</button>`).join("") + `</div>`;
      h += $t(`<div class="ind-row"><button class="primary" data-sg="start" data-n="10">10問で、復習する</button>{0}</div>`, [weak.length ? $t(`<button data-sg="start" data-n="5" data-weak="1">苦手な用語だけ(5問)</button>`) : ""]);
      if (weak.length) h += $t(`<h3 class="sec">⚠️ 苦手な用語</h3>`) + weak.slice(0, 8).map((t) => $t(`<div class="cx"><div class="e">{0}</div><div><h4>{1} <small>{2}・間違い {3}回</small></h4><p>{4}</p>{5}</div></div>`, [t.emoji, esc(t.name), CAT[t.type][1], stat(t.id).ng, esc(firstSentence(t.desc)), links(t)])).join("");
      if (st.last) h += $t(`<div class="why use"><b>前回の結果</b><p>{0} / {1} 問 正解</p></div>`, [st.last.ok, st.last.n]);
      return h;
    }
    const s = st.sess;
    if (s.n >= s.total) { st.last = { ok: s.ok, n: s.n }; st.sess = null; st.rv = null; st.ans = null; return review(); }
    if (!st.rv) st.rv = makeQ(st.rcat, s.weakOnly);
    const q = st.rv; if (!q) return h;
    h += $t(`<p class="muted">第 {0} 問 / {1}問(正解 {2})</p><div class="why"><b>{3}</b><p>{4}</p></div><div class="ind-col">`, [s.n + 1, s.total, s.ok, esc(q.prompt), esc(q.text)]) +
      q.opts.map((o) => { const cls = st.ans === null ? "" : o.id === q.ans ? "primary" : o.id === st.ans ? "warnb" : ""; return `<button class="${cls} gl-opt" data-sg="ans" data-v="${o.id}" ${st.ans !== null ? "disabled" : ""}>${esc(o.label)}</button>`; }).join("") + `</div>`;
    if (st.ans !== null) {
      const t = q.t, ok = st.ans === q.ans, f = t.type === "element" ? t.sym : formulaOf(t.id);
      h += `<div class="why"><b>${ok ? $t("✅ 正解!") : $t("❌ 残念")}</b><p>${t.emoji} <b>${esc(t.name)}</b>${f ? "(" + esc(f) + ")" : ""}: ${esc(t.desc)}</p>${histOf(t.id) ? `<p class="muted">🕰️ ${esc(histOf(t.id))}</p>` : ""}${links(t)}</div><button class="primary" data-sg="next">${s.n + 1 >= s.total ? $t("結果を見る") : $t("次の問題")}</button>`;
    }
    return h;
  }
  function record(q, chosen) {
    const hh = H(), x = (hh.gl[q.t.id] = hh.gl[q.t.id] || { box: 0, ok: 0, ng: 0 }), ok = chosen === q.ans;
    if (ok) { x.ok++; x.box = Math.min(3, x.box + 1); if (x.box >= 3 && !hh.glm[q.t.id]) { hh.glm[q.t.id] = 1; S().pt += 1; api.toast($t(`🎓 「{0}」を習得! 知識 +1`, [q.t.name])); } }
    else { x.ng++; x.box = 0; }
    return ok;
  }

  // ---- 学習の進み具合 ----
  const bar = (a, b, label) => `<div class="prow"><div class="plabel">${label}</div><div class="pbar"><i style="width:${b ? Math.min(100, a / b * 100).toFixed(1) : 0}%"></i></div><div class="pnum">${a} / ${b}</div></div>`;
  function progress() {
    const hh = H(), s = S(), R = D().REPLAYS || [], M = D().MYTHS || [], EP = D().EPISODES || [], P = D().PEOPLE || [];
    const byType = (ty) => D().ITEM_ROWS.filter((r) => r[3] === ty && r[5]);
    const got = (ty) => byType(ty).filter((r) => real(r[0])).length;
    const hs = window.HIST && HIST.stats ? HIST.stats() : { events: { got: 0, total: 0 }, people: { got: 0, total: P.length }, episodes: { unlocked: 0, total: EP.length } };
    const allTerms = D().ITEM_ROWS.filter((r) => CAT[r[3]] && r[5] && real(r[0]));
    const mast = allTerms.filter((r) => stat(r[0]).box >= 3), weak = allTerms.filter((r) => isWeak(r[0]));
    const readEp = EP.filter((e) => hh.read[e.id]).length, mythFix = M.filter((m) => hh.myth[m.id]).length, mythJ = M.filter((m) => hh.mj2[m.id]).length;
    const obsTotal = M.reduce((a, m) => a + (m.obs ? m.obs.length : 0), 0), obsOk = M.reduce((a, m) => a + Object.keys(hh.mj[m.id] || {}).length, 0);
    const repDone = R.filter((r) => hh.replay[r.id]).length, repStars = R.reduce((a, r) => a + (hh.replay[r.id] ? hh.replay[r.id].stars : 0), 0);
    const jr = s.jr || [];
    let h = $t(`<p class="lead">学んだことの、進み具合です。{0}</p>`, [s.cheat ? $t("(チートモード中も、実際に自分で、発見・達成したものだけを、数えます)") : ""]);
    // 総合
    const total = allTerms.length + readEp + mythFix + mythJ + repDone, goal = D().ITEM_ROWS.filter((r) => CAT[r[3]] && r[5]).length + EP.length + M.length * 2 + R.length;
    h += $t(`<div class="ind-top"><div class="stat"><small>発見した物質・知識</small><b>{0}</b></div><div class="stat"><small>習得した用語</small><b>{1}</b></div><div class="stat"><small>読んだ転換点</small><b>{2}/{3}</b></div><div class="stat"><small>達成した追体験</small><b>{4}/{5}</b></div></div>`, [allTerms.length, mast.length, readEp, EP.length, repDone, R.length]);
    h += $t(`<div class="why"><b>🏁 総合の進み具合</b>{0}</div>`, [bar(total, goal, $t("全体"))]);
    // 発見
    h += $t(`<h3 class="sec">🔎 発見したもの</h3>`) + CATS.map(([k, n, e]) => bar(got(k), byType(k).length, `${e} ${n}`)).join("") + bar(hs.events.got, hs.events.total, $t("🕰️ 年表の発見"));
    // 用語
    const byCat = CATS.map(([k, n, e]) => `${e}${n} ${mast.filter((r) => r[3] === k).length}`).join(" / ");
    h += $t(`<h3 class="sec">🎓 習得した用語</h3>`) + bar(mast.length, allTerms.length, $t("習得(★★★)")) + $t(`<p class="muted">内訳: {0}</p>`, [byCat]);
    h += mast.length ? `<p>${mast.slice(-24).map((r) => `<span class="chip ok">${r[2]}${esc(r[1])}</span>`).join("")}${mast.length > 24 ? $t(`<span class="muted"> …ほか{0}語</span>`, [mast.length - 24]) : ""}</p>` : $t('<p class="muted">まだ、習得した用語は、ありません。「復習」で、3回続けて正解しよう。</p>');
    if (weak.length) h += $t(`<p><b>⚠️ 苦手な用語 ({0}語)</b>: {1}<button data-go="sub" data-v="復習">復習する</button></p>`, [weak.length, weak.slice(0, 12).map((r) => `<span class="chip warn">${r[2]}${esc(r[1])}</span>`).join("")]);
    // 読んだカード
    h += $t(`<h3 class="sec">📖 読んだカード</h3>`) + bar(readEp, EP.length, $t("歴史の転換点(読んだ)")) + bar(hs.episodes.unlocked, EP.length, $t("歴史の転換点(読める)")) + bar(hs.people.got, hs.people.total, $t("科学者(読める)")) +
      bar(mythFix, M.length, $t("誤概念カード(訂正した)")) + bar(mythJ, M.length, $t("誤概念カード(判定を達成)")) + bar(obsOk, obsTotal, $t("判定チャレンジ(正解)"));
    const unread = EP.filter((e) => e.need.some((id) => real(id)) && !hh.read[e.id]);
    if (unread.length) h += $t(`<p><b>📚 まだ読んでいない転換点</b>: {0}<button data-go="sub" data-v="歴史の転換点">読む</button></p>`, [unread.slice(0, 6).map((e) => `<span class="chip">${e.emoji}${esc(e.title)}</span>`).join("")]);
    // 課題
    h += $t(`<h3 class="sec">🔬 達成した課題</h3>`) + bar(repDone, R.length, $t("追体験")) + bar(repStars, R.length * 3, $t("追体験(★の数)")) +
      `<p>${R.map((r) => { const d = hh.replay[r.id]; return `<span class="chip ${d ? "ok" : ""}">${r.emoji}${esc(r.who)} ${d ? "★".repeat(d.stars) : "—"}</span>`; }).join("")}</p>`;
    const ready = R.filter((r) => !hh.replay[r.id] && r.gear.every((g) => real(g)));
    if (ready.length) h += $t(`<p><b>🎯 挑戦できる追体験</b>: {0}<button data-go="sub" data-v="追体験">挑戦する</button></p>`, [ready.slice(0, 6).map((r) => `<span class="chip">${r.emoji}${esc(r.title)}</span>`).join("")]);
    h += bar(hh.ok, hh.tot, $t("歴史クイズ(正解 / 挑戦)")) + bar(jr.length, Math.max(jr.length, 50), $t("実験ノートの記録"));
    // 知識の効果
    { const fx = D().KNOW_FX || []; if (fx.length) {
      const on = fx.filter((k) => k.need.every((x) => real(x)));
      h += $t(`<h3 class="sec">🧠 知識の効果 ({0}/{1})</h3><p class="muted">理解した知識は、通常の実験の、収量・事故・火力の安定・分離の効率に、効きます。</p>`, [on.length, fx.length]) + fx.map((k) => { const ok = k.need.every((x) => real(x)); return `<div class="cx ${ok ? "" : "unk2"}"><div class="e">${k.emoji}</div><div><h4>${esc(k.name)} <small>${ok ? $t("有効") : $t("未習得(") + k.need.filter((x) => !real(x)).map((x) => (items()[x] ? items()[x].name : x)).join($t("・")) + $t("が必要)")}</small></h4><p>${esc(k.desc)}</p></div></div>`; }).join("");
    } }
    // バッジ
    const BG = [
      { n: $t("元素ハンター"), e: "⚛️", v: got("element"), t: [10, 30, 60, 118] }, { n: $t("化合物コレクター"), e: "🧪", v: got("compound"), t: [20, 60, 150, 250] },
      { n: $t("歴史家"), e: "📜", v: readEp, t: [3, 7, 11, 15] }, { n: $t("追体験の達人"), e: "🔬", v: repStars, t: [6, 15, 30, 48] },
      { n: $t("誤概念ハンター"), e: "🧹", v: mythFix + mythJ, t: [4, 10, 20, 30] }, { n: $t("用語マスター"), e: "🎓", v: mast.length, t: [15, 40, 90, 160] },
      { n: $t("クイズ王"), e: "👑", v: hh.ok, t: [10, 30, 60, 100] },
    ];
    const TIER = ["", "🥉", "🥈", "🥇", "🏆"];
    h += $t(`<h3 class="sec">🏅 バッジ</h3><div class="grid2">`) + BG.map((b) => {
      const k = b.t.filter((x) => b.v >= x).length, next = b.t[k];
      return `<div class="card" style="padding:8px 12px"><b>${b.e} ${b.n}</b> <span style="font-size:18px">${TIER[k] || "—"}</span><div class="muted" style="font-size:11.5px">${b.v}${next ? $t(` / 次の段階まで あと {0}`, [next - b.v]) : $t("(最高の段階!)")}</div></div>`;
    }).join("") + `</div>`;
    return h;
  }
  const renders = [glossary, review, progress];

  function attach() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-sg]"); if (!b) return;
      const a = b.dataset.sg;
      if (a === "start") { st.sess = { n: 0, ok: 0, total: +b.dataset.n, weakOnly: !!b.dataset.weak }; st.rv = null; st.ans = null; }
      else if (a === "ans") { if (st.ans === null && st.rv) { const ok = record(st.rv, b.dataset.v); st.ans = b.dataset.v; if (ok) st.sess.ok++; api.save(); } }
      else if (a === "next") { st.sess.n++; st.rv = null; st.ans = null; }
      else if (a === "cat") { st.cat = b.dataset.v; st.limit = 60; }
      else if (a === "rcat") st.rcat = b.dataset.v;
      else if (a === "more") st.limit += 60;
      api.render();
    });
    document.addEventListener("input", (e) => {
      if (!e.target || e.target.id !== "glq") return;
      st.q = e.target.value; st.limit = 60; const pos = e.target.selectionStart; api.render();
      const el = document.getElementById("glq"); if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    });
    document.addEventListener("change", (e) => { if (e.target && e.target.id === "gle") { st.era = +e.target.value; st.limit = 60; api.render(); } });
  }
  window.EODX = {
    subs: base.subs.concat([$t("用語集"), $t("復習"), $t("学習の進み具合")]),
    init(a) { base.init(a); api = a; attach(); },
    render(i) { return i < n0 ? base.render(i) : renders[i - n0](); },
    after(i) { if (i < n0 && base.after) base.after(i); },
    onRecipe: base.onRecipe,
  };
})();

;
/* ---- game.js ---- */
(() => {
  const { ERAS, ITEM_ROWS, PT_BY_TYPE, START_ITEMS, RECIPE_ROWS, TECHS, TEMPS, SEAL_NEED, MAX_AMT } = DATA;
  const SAVE_KEY = "eod_save_v1";
  const MAX_SLOTS = 3, HINT_COST = 3;
  const TYPE_LABEL = { material: $t("素材"), compound: $t("化合物"), tool: $t("道具"), element: $t("元素"), concept: $t("概念") };

  // ---- データ索引 ----
  const items = {}, order = [];
  ITEM_ROWS.forEach((r, i) => { items[r[0]] = { id: r[0], name: r[1], emoji: r[2], type: r[3], era: r[4], desc: r[5], note: I18N.note(r[6]), sym: r[7], idx: i }; order.push(r[0]); });
  order.sort((a, b) => items[a].era - items[b].era || items[a].idx - items[b].idx);
  const keyOf = (ids) => [...ids].sort().join("+");
  const recipes = RECIPE_ROWS.map(([inp, out, text, cond, ratio, miss, repeat, equip, elec]) => ({ inp, out, text, cond, ratio, miss, repeat, equip, elec, key: keyOf(inp) }));
  const recipeByKey = Object.fromEntries(recipes.map((r) => [r.key, r]));
  const ptOf = (id) => PT_BY_TYPE[items[id].type] + hallPerk("disc");
  // ---- 学術の殿堂(知識の使い道) ----
  function hallPerk(k) { const H = DATA.HALL; return H ? H.perks.slice(0, S.rank || 0).filter((p) => p[0] === k).reduce((a, p) => a + p[1], 0) : 0; }
  const hintCost = () => Math.max(1, HINT_COST - hallPerk("hint"));
  const hallCost = () => Math.round(DATA.HALL.base * Math.pow(DATA.HALL.growth, S.rank || 0));
  const hallTitle = (r) => { const H = DATA.HALL; return r < H.titles.length ? $t(H.titles[r]) : $t(H.generic, [r + 1]); };
  const PERK_TEXT = { hint: "ヒントの費用 −{0}", disc: "新しい発見ごとの知識 +{0}", order: "依頼の知識 +{0}" };
  const hallOpen = () => !!DATA.HALL && (S.cheat || (S.maxEra || 1) >= DATA.HALL.minEra);
  function hallBuy() {
    if (!hallOpen()) return;
    const c = hallCost(); if (S.pt < c) { toast($t("知識が足りない")); return; }
    S.pt -= c; S.rank = (S.rank || 0) + 1;
    if (window.JOURNAL) JOURNAL.add(S, { t: "industry", text: $t("学術の殿堂で、「") + hallTitle(S.rank - 1) + $t("」になった。") });
    say($t(`🎓 学術の殿堂: 「{0}」に昇格した(知識 -{1})`, [hallTitle(S.rank - 1), c])); save(); render();
  }
  function hallHtml() {
    if (!hallOpen()) return "";
    const H = DATA.HALL, r = S.rank || 0, c = hallCost(), p = H.perks[r];
    const perk = p ? $t(PERK_TEXT[p[0]], [p[1]]) : $t("称号のみ(特典は、使い切った)");
    return $t(`<h3 class='sec'>🎓 学術の殿堂</h3><p class="lead">知識があまったときの、使い道です。知識を払って、ランクを上げます。ランクが上がると、ささやかな特典が付き(ヒントの費用、新しい発見や依頼で得る知識)、特典を使い切ったあとも、称号が上がり続けます。</p><div class="tech"><h3><span>{0}</span><span>{1}pt</span></h3><p>次のランク「{2}」: {3}</p><button data-hall="1" class="{4}">{5}</button></div>`, [$t("いまのランク: ") + (r ? hallTitle(r - 1) : $t("まだ、ない")), c, hallTitle(r), perk, S.pt >= c ? "primary" : "", $t("昇格する")]);
  }

  // ---- 状態 ----
  const fresh = () => ({ have: [...START_ITEMS], techs: [], pt: 0, how: {}, seen: [...START_ITEMS], log: [$t("火と水を選んで「実験する」を押してみよう。")], maxEra: 1, cheat: false, prog: {}, acc: {}, injured: 0, safeDone: {}, phase: {}, states: {}, still: null, cellsBuilt: {}, goal: null, clues: [], orders: {} });
  let S = load();
  let slots = [], amts = []; // 素材IDと、それぞれの量
  let filter = "all";
  let busy = false;
  let temp = 2, sealed = false, ground = false, press = 1; // press: 圧力(atm)
  let cooling = 0;
  let dialT = null, dialMix = null;
  let srcSel = null, cells = 1, dynV = 12, anode = null, cathode = null; // 電気回路 // 蒸留の温度ダイヤル
  let vtl = 0, vent = false, ppe = false, slow = false, grad = false, purge = false, cool = false; // 手順と安全措置 // 実験条件(セッション内のみ)

  function load() {
    try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.have) return Object.assign(fresh(), s); } catch (e) {}
    return fresh();
  }
  const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} };
  const has = (id) => S.have.includes(id);
  // 時代は「節目の発見」で決まる(単にその時代のアイテムを持っているだけでは進まない)
  function currentEra() { let e = 1; for (let k = 2; k <= 4; k++) { if ((DATA.ERA_GATES[k] || []).every((id) => S.have.includes(id))) e = k; else break; } return e; }
  const $ = (id) => document.getElementById(id);
  const say = (t) => {
    if (window.FX) FX.onSay(t); S.log.unshift(t); S.log = S.log.slice(0, 30); };
  const elementCount = () => S.have.filter((i) => items[i].type === "element").length;

  // ---- 実験条件 ----
  const tempUnlocked = (l) => !TEMPS[l].need || has(TEMPS[l].need);
  const sealUnlocked = () => has(SEAL_NEED);
  function condText(c) {
    if (!c) return "";
    const parts = [];
    const [lo, hi] = c.t;
    if (!(lo === 1 && hi === 5)) parts.push(lo === hi ? TEMPS[lo].name : hi === 5 ? TEMPS[lo].name + $t("以上") : lo === 1 ? TEMPS[hi].name + $t("以下") : TEMPS[lo].name + $t("〜") + TEMPS[hi].name);
    if (c.sealed === true) parts.push($t("密閉")); else if (c.sealed === false) parts.push($t("開放(空気あり)"));
    if (c.fine) parts.push($t("粉末"));
    return parts.join($t("・"));
  }
  // 設備の性能
  const sum = (tbl) => Object.entries(tbl).reduce((a, [id, v]) => a + (has(id) ? v : 0), 0);
  const KNOW = () => (DATA.knowFx ? DATA.knowFx(has) : null); // 理解した知識の効果(収率・事故・火力の揺らぎ・分離の効率)
  const drift = () => Math.max(0.02, (DATA.DRIFT_BASE - sum(DATA.EQUIP_STAB)) * (KNOW() ? KNOW().driftMul() : 1));
  const efficiency = () => 1 + sum(DATA.EQUIP_EFF) + (KNOW() ? KNOW().effAdd() : 0);
  const maxTemp = () => { let m = 1; TEMPS.forEach((t, i) => { if (t && tempUnlocked(i)) m = Math.max(m, i); }); return m; };
  const fmt = (x) => String(+x.toFixed(2));

  // 条件を満たさない理由 (満たすなら null)
  function condFail(c, tt = temp) {
    if (!c) return null;
    if (tt < c.t[0]) return $t("反応の気配はあるのに、熱が足りないようだ。");
    if (tt > c.t[1]) return $t("熱が強すぎた。材料が台無しになってしまった。");
    if (c.sealed === true && !sealed) return $t("空気が反応の邪魔をしているようだ。空気を断ったらどうだろう。");
    if (c.sealed === false && sealed) return $t("密閉したせいで、反応に必要な空気が足りない。");
    if (c.fine && !ground) return $t("塊のままでは反応が進まない。細かくすり潰してみたらどうだろう。");
    return null;
  }

  const label = (i) => items[slots[i]].name + (amts[i] > 1 ? "×" + amts[i] : "");
  function ratioText(ra) { return Object.entries(ra).map(([id, n]) => items[id].name + " " + n).join(" : "); }
  // 配合比が合わなければ理由を返す
  function ratioFail(r) {
    if (!r.ratio) return null;
    const ids = Object.keys(r.ratio);
    const v = ids.map((id) => amts[slots.indexOf(id)] / r.ratio[id]);
    if (v.every((x) => Math.abs(x - v[0]) < 1e-9)) return null;
    const hi = v.indexOf(Math.max(...v)), lo = v.indexOf(Math.min(...v));
    return $t(`反応しかけたが、うまくいかない。{0}が多すぎる(または{1}が足りない)ようだ。`, [items[ids[hi]].name, items[ids[lo]].name]);
  }

  // ---- 物質の状態(固体・液体・気体) ----
  const TEMP_C = DATA.TEMP_C, COOL_C = DATA.COOL_C;
  const PH = {};
  ITEM_ROWS.forEach((r) => { const p = (r[7] && DATA.PHASE_SYM[r[7]]) || DATA.PHASE_ID[r[0]]; if (p) PH[r[0]] = p; });
  const COOL_NAME_ALL = DATA.COOL_NAME;
  const ST_ICON = { s: "🧊", l: "💧", g: "💨" }, ST_NAME = { s: $t("固体"), l: $t("液体"), g: $t("気体") };
  function stateAt(id, T) {
    const p = PH[id]; if (!p) return null;
    const [mp, bp, sub] = p;
    if (sub != null && (mp == null || T < mp) && T >= sub) return "g";
    if (mp == null && bp == null) return "s";
    if (mp != null && T < mp) return "s";
    if (bp != null && T >= bp) return "g";
    if (mp == null) return "s";
    return "l";
  }
  const ambient = (id) => DATA.AMBIENT_FORCE[id] || stateAt(id, 20);
  // 常温からTにしたときの状態変化
  function transitions(id, T) {
    const p = PH[id], s0 = ambient(id), s1 = stateAt(id, T);
    if (!p || s0 === s1) return { s0, s1, kinds: [] };
    const [mp, , sub] = p;
    const subType = sub != null && (mp == null || T < mp);
    const k = s0 + s1;
    const kinds = k === "sl" ? ["melting"] : k === "lg" ? ["boiling"] : k === "sg" ? (subType ? ["sublimation"] : ["melting", "boiling"])
      : k === "gl" ? ["condense"] : k === "ls" ? ["freezing"] : k === "gs" ? (subType ? ["deposition"] : ["condense", "freezing"]) : [];
    return { s0, s1, kinds };
  }
  const KIND_VALUE = (id, kind) => { const p = PH[id]; return kind === "melting" || kind === "freezing" ? p[0] : kind === "boiling" || kind === "condense" ? p[1] : p[2]; };
  const KIND_VERB = { melting: $t("融けて液体になった"), boiling: $t("沸騰して気体になった"), freezing: $t("凝固して固体になった"), condense: $t("凝縮して液体になった"), sublimation: $t("液体を経ずに直接気体になった(昇華)"), deposition: $t("気体が直接固体になった(凝華)") };
  function grantConcept(cid) {
    if (has(cid)) return 0;
    S.have.push(cid); S.seen.push(cid); S.pt += ptOf(cid);
    if (window.JOURNAL) JOURNAL.add(S, { t: "concept", id: cid });
    toast($t("新しい知識: ") + items[cid].name);
    return ptOf(cid);
  }
  // 観察を記録する。戻り値: 新規に観察した種類 [kind]
  function recordPhase(id, tr) {
    const o = (S.phase[id] = S.phase[id] || {});
    const fresh = [];
    tr.kinds.forEach((kd) => {
      const real = KIND_VALUE(id, kd);
      const val = has("thermometer") && real != null ? real : true;
      if (!o[kd]) fresh.push(kd);
      if (!o[kd] || (o[kd] === true && val !== true)) o[kd] = val;
    });
    S.states[id] = [...new Set((S.states[id] || "") + tr.s0 + tr.s1)].join("");
    return fresh;
  }
  // 融点・沸点・三態の気づき
  function checkPhaseInsights() {
    let gain = 0;
    const withKey = (a, b) => Object.values(S.phase).filter((o) => o[a] || o[b]).length;
    if (withKey("melting", "freezing") >= 2) gain += grantConcept("melting_point");
    if (withKey("boiling", "condense") >= 2) gain += grantConcept("boiling_point");
    if (Object.values(S.states).some((s) => s.length >= 3)) gain += grantConcept("three_states");
    return gain;
  }
  const KIND_CONCEPT = { melting: "melting", boiling: "boiling", freezing: "freezing", condense: "condense", sublimation: "sublimation", deposition: "deposition" };
  const curTempC = (hasFire) => (hasFire ? TEMP_C[temp] : COOL_C[cooling]);
  function phaseText(id) {
    const p = PH[id]; if (!p) return "";
    const o = S.phase[id] || {}, ch = S.cheat;
    const f = (v, real) => (ch || typeof v === "number" ? real + "℃" : $t("未測定(温度計が必要)"));
    const parts = [$t("常温: ") + ST_NAME[ambient(id)]];
    if (p[0] != null && (ch || o.melting || o.freezing)) parts.push($t("融点 ") + f(o.melting || o.freezing, p[0]));
    if (p[1] != null && (ch || o.boiling || o.condense)) parts.push($t("沸点 ") + f(o.boiling || o.condense, p[1]));
    if (p[2] != null && (ch || o.sublimation || o.deposition)) parts.push($t("昇華 ") + f(o.sublimation || o.deposition, p[2]));
    return parts.join($t(" ・ "));
  }

  // 物質単体を加熱・冷却して、状態変化を観察する
  function phaseExperiment(names) {
    if (slots.length < 1 || slots.length > 2) return false;
    const heated = slots.includes("fire");
    if (slots.length === 2 && !heated) return false;
    const subs = slots.filter((i) => i !== "fire");
    if (subs.length !== 1 || !PH[subs[0]]) return false;
    if (!heated && cooling === 0) return false;
    const id = subs[0], T = curTempC(heated);
    const tr = transitions(id, T);
    // 加熱で蒸気が出る有毒物・可燃物の危険
    if (!S.cheat) {
      const haz = new Set();
      if (tr.s1 === "g" && /[GP]/.test(tagsOf(id))) haz.add("gas");
      if (heated && tagsOf(id).includes("F")) haz.add("fire");
      const res = rollAccident(haz, 0.7);
      if (res.worst) { accident(res.worst.kind, res.worst.sev, names); return true; }
    }
    if (!tr.kinds.length) {
      say($t(`{0} … {1}のまま、変化は見られなかった。`, [names, ST_NAME[tr.s1]]));
      renderLab(); return true;
    }
    const fresh = recordPhase(id, tr);
    let gain = 0;
    fresh.forEach((kd) => { gain += 1; gain += grantConcept(KIND_CONCEPT[kd]); });
    const outs = [];
    tr.kinds.forEach((kd) => { const oid = DATA.PHASE_OUT[kd + ":" + id]; if (oid && !has(oid)) { S.have.push(oid); S.seen.push(oid); S.pt += ptOf(oid); gain += ptOf(oid); outs.push(oid); } });
    gain += checkPhaseInsights();
    S.pt += fresh.length; // 新しい観察ごとに +1 (概念の知識は grantConcept 内で加算済み)
    const last = tr.kinds[tr.kinds.length - 1], real = KIND_VALUE(id, last);
    say($t(`{0}: {1}。{2}{3}{4}`, [items[id].name, tr.kinds.map((kd) => KIND_VERB[kd]).join($t("、さらに")), has("thermometer") && real != null ? $t("(温度計は") + real + $t("℃を示した)") : "", gain ? " +" + gain + "pt" : "", outs.length ? " → " + outs.map((o) => items[o].name).join($t("・")) + $t("を得た") : ""]));
    save(); render();
    return true;
  }

  // ---- 分子の構造・化学結合・異性体 ----
  let molSub = 0, molSel = null;
  const MOLS = DATA.MOLS, FAMS = DATA.FAMILIES;
  const svgCache = {};
  const BOND_NAME = { covalent: $t("共有結合"), polar: $t("極性共有結合"), ionic: $t("イオン結合"), metallic: $t("金属結合"), coordinate: $t("配位結合") };
  const isMetalItem = (id) => items[id] && items[id].type === "element" && items[id].sym && MolViz.METALS.has(items[id].sym);
  const molAvail = (id) => has(id) && (MOLS[id] || isMetalItem(id));
  const famsOf = (id) => FAMS.filter((f) => f.members.some((m) => m.item === id));
  const famKnown = (f) => f.members.filter((m) => m.item && has(m.item)).length;
  function molSVG(id) {
    if (svgCache[id]) return svgCache[id];
    const [smi, o] = MOLS[id];
    return (svgCache[id] = MolViz.toSVG(smi, { full: o.full, hb: o.hb, label: items[id].name }));
  }
  const smilesSVG = (smi, o) => MolViz.toSVG(smi, o || {});
  // 概念の自動付与(結合・異性)
  function checkMolInsights() {
    let any = false;
    DATA.INSIGHTS.forEach((i) => { if (!has(i.id) && i.need.every(has)) { grantConcept(i.id); any = true; } });
    FAMS.forEach((f) => { if (famKnown(f) >= (f.min || 2)) f.grant.forEach((c) => { if (!has(c)) { grantConcept(c); any = true; } }); });
    if (any) save();
  }
  const chip = (t) => `<span class="bchip ${t}">${BOND_NAME[t]}</span>`;

  function molDetail(id) {
    const it = items[id];
    if (isMetalItem(id) && !MOLS[id]) {
      return $t(`<button class="mini back" data-molback="1">← 戻る</button><h3 class="mname">{0} {1} <small>{2}</small></h3>`, [it.emoji, it.name, it.sym]) +
        `<div class="molbox">${MolViz.metalLattice(it.sym)}</div><div class="bchips">${chip("metallic")}</div>` +
        $t(`<p class="mdesc">金属は、原子が価電子を出し合い、自由に動く電子(緑の点)が陽イオンの間を満たす「金属結合」でできている。電気や熱をよく伝え、叩いて広げられる。</p>`) +
        (it.desc ? `<p class="mdesc">${it.desc}</p>` : "");
    }
    const [smi, o] = MOLS[id], r = molSVG(id), info = r.info;
    const formula = o.formula || info.formula;
    const kindName = { ionic: $t("イオン結晶(ユニット)"), complex: $t("錯イオン"), network: $t("共有結合の結晶(部分図)") }[o.kind] || $t("分子");
    let html = $t(`<button class="mini back" data-molback="1">← 戻る</button><h3 class="mname">{0} {1} <small>{2}</small></h3>`, [it.emoji, it.name, formula]);
    html += `<div class="molbox">${r.svg}</div>`;
    if (o.lattice) html += $t(`<div class="molbox small">{0}<div class="cap">結晶では、陽イオンと陰イオンが交互に並ぶ</div></div>`, [MolViz.ionicLattice(...o.lattice)]);
    html += $t(`<div class="mmeta"><span>{0}</span><span>式量・分子量 {1}</span></div>`, [kindName, info.mass]);
    // 結合
    const rows = info.bonds.map((b) => `<tr><td>${b.key.replace("→", "→")}</td><td>${b.n}</td><td>${b.d}</td><td>${chip(b.type)}</td><td>${b.data ? b.data[0] + "Å / " + b.data[1] + "kJ" : "—"}</td></tr>`).join("");
    html += $t(`<h4>化学結合</h4><table class="btable"><tr><th>結合</th><th>数</th><th>Δχ</th><th>種類</th><th>長さ/エネルギー</th></tr>{0}</table><div class="perf">Δχ = 電気陰性度の差。0.4未満:無極性、0.4〜1.7:極性、1.7以上:イオン性</div>`, [rows]);
    // 立体形
    if (has("structural_formula") || S.cheat) {
      const sh = info.shapes; if (sh.length) html += $t(`<h4>立体形(VSEPR)</h4><div class="shapes">{0}</div>`, [sh.slice(0, 6).map((s) => $t(`{0}{1}: {2}(約{3}°)`, [s.el, s.atom + 1, s.name, s.angle])).join("<br>")]);
    } else html += $t(`<div class="perf">🔒 立体形は、「構造式」の考えを得ると分かる</div>`);
    if (o.polar && (has("covalent_bond") || S.cheat)) html += $t(`<h4>極性</h4><p class="mdesc">{0}</p>`, [o.polar]);
    if (PH[id] && (has(id))) html += `<p class="how">${phaseText(id)}</p>`;
    if (o.note) html += `<p class="mdesc">📝 ${o.note}</p>`;
    html += `<p class="mdesc">${it.desc}</p>`;
    // 異性体の仲間
    const fs_ = famsOf(id);
    fs_.forEach((f) => {
      html += $t(`<h4>異性体・同素体: {0} <small>{1}</small></h4><div class="sibs">`, [f.title, f.formula]) +
        f.members.filter((m) => m.item && m.item !== id).map((m) => (has(m.item) && MOLS[m.item]) ? `<button class="sib" data-mol="${m.item}">${items[m.item].emoji} ${items[m.item].name}</button>` : $t(`<span class="sib off">❔ まだ見つかっていない仲間</span>`)).join("") + `</div>`;
    });
    return html;
  }

  function molList() {
    const ids = order.filter(molAvail);
    if (!ids.length) return $t(`<p class="lead">発見した物質の分子構造が、ここに並ぶ。</p>`);
    return $t(`<div class="lead">発見した物質: {0}種。タップして構造を見よう。</div><div class="molgrid">`, [ids.length]) +
      ids.map((id) => { const it = items[id], o = MOLS[id]; const f = o ? (o.formula || MolViz.formulaOf(MolViz.parse(o[0]))) : it.sym;
        return `<button class="moltile" data-mol="${id}"><div class="e">${it.emoji}</div><div class="n">${it.name}</div><div class="f">${f}</div></button>`; }).join("") + `</div>`;
  }

  function bondsTab() {
    let html = $t(`<p class="lead">原子どうしをつなぐ力には、いくつかの種類がある。物質を発見するほど、その仕組みが見えてくる。</p>`);
    // 電気陰性度ツール
    if (has("covalent_bond") || S.cheat) {
      const els_ = Object.entries(MolViz.EN).sort((a, b) => a[1] - b[1]);
      const opt = (sel) => els_.map(([s, v]) => `<option value="${s}" ${s === sel ? "selected" : ""}>${s} (${v})</option>`).join("");
      html += $t(`<div class="entool"><div class="stt">電気陰性度で結合の種類を調べる</div><div class="row"><select class="en-sel" id="enA">{0}</select><span>−</span><select class="en-sel" id="enB">{1}</select></div><div id="enOut" class="perf"></div></div>`, [opt("Na"), opt("Cl")]);
    }
    DATA.BONDS.forEach((b) => {
      const ok = has(b.id) || S.cheat;
      html += `<div class="bondcard ${ok ? "" : "lock"}"><h4>${ok ? items[b.id].emoji : "🔒"} ${b.name}</h4>`;
      if (!ok) { const ins = DATA.INSIGHTS.find((x) => x.id === b.id); html += $t(`<p class="mdesc">まだ分からない。{0}</p></div>`, [ins ? $t("(関わる発見: ") + ins.need.filter((n) => !has(n)).slice(0, 3).map((n) => items[n].name).join($t("・")) + ")" : ""]); return; }
      html += `<div class="perf">${b.rule}</div><p class="mdesc">${b.summary}</p>`;
      let fig;
      if (b.id === "metallic_bond") fig = MolViz.metalLattice("Cu");
      else if (b.hb) fig = smilesSVG("O.O", { full: true, hb: [[0, 4]] }).svg;
      else if (b.id === "ionic_bond") fig = MolViz.ionicLattice("Na", "Cl", 1, 1);
      else if (MOLS[b.sample]) fig = molSVG(b.sample).svg;
      html += fig ? `<div class="molbox small">${fig}</div>` : "";
      html += `</div>`;
    });
    return html;
  }

  function isomersTab() {
    let html = $t(`<p class="lead">同じ分子式でも、つながり方や空間配置が違えば別の物質。異性体を集めよう。</p>`);
    const cats = FAMS.filter((f) => famKnown(f) >= 1 || S.cheat);
    if (!cats.length) return html + $t(`<p class="lead">まだ手がかりがない。有機化合物を発見しよう。</p>`);
    const fig = (m) => {
      if (m.item && MOLS[m.item] && (has(m.item) || S.cheat)) return `<button class="fmem" data-mol="${m.item}">${molSVG(m.item).svg}<div class="cap">${m.label}</div></button>`;
      if (m.concept) return `<div class="fmem">${smilesSVG(m.smiles, {}).svg}<div class="cap">${m.label}</div></div>`;
      if (m.item && (has(m.item) || S.cheat)) return `<div class="fmem txt"><div class="e">${items[m.item].emoji}</div><div class="cap">${m.label}${m.text ? "<br><small>" + m.text + "</small>" : ""}${m.mix ? $t("<br><small>(混合物)</small>") : ""}</div></div>`;
      return $t(`<div class="fmem off"><div class="e">❔</div><div class="cap">未発見</div></div>`);
    };
    cats.forEach((f) => {
      const k = famKnown(f), need = f.min || 2, unlocked = k >= need || S.cheat;
      html += `<div class="famcard"><h4>${f.title} <small>${f.formula}</small></h4>`;
      if (!unlocked) { html += $t(`<p class="mdesc">同じ分子式 {0} の、別の物質が存在する。探してみよう。(発見 {1}/{2})</p></div>`, [f.formula, k, f.members.filter((m) => m.item).length]); return; }
      html += `<div class="kinds">${f.kinds.map((x) => `<span class="kind">${x}</span>`).join("")}</div><p class="mdesc">${f.story}</p><div class="fmems">${f.members.map(fig).join("")}</div></div>`;
    });
    return html;
  }

  function renderMol() {
    const body = $("molBody"); if (!body) return;
    if (!has("atom") && !S.cheat) {
      // 追体験だけは、原子論の前から開く(酸素の発見に必要な「気体化学」を得る場所なので、原子論の後に置くと、堂々巡りになる)
      const ri = window.EODX ? EODX.subs.indexOf($t("追体験")) : -1;
      const lock = $t(`<p class="lead">🔒 物質が「原子」のつながりでできていると分かる(原子論)と、分子の構造が見えるようになる。</p>`);
      if (ri < 0) { body.innerHTML = lock; return; }
      const idx = 3 + ri;
      if (molSub !== idx) { body.innerHTML = $t(`<div class="chips msub"><button data-msub="{0}">追体験</button></div>`, [idx]) + lock + $t(`<p class="lead">🕯️ 「追体験」は、すでに開いています。歴史上の実験を再現して、新しい知識を得よう。</p>`); return; }
      body.innerHTML = $t(`<div class="chips msub"><button data-msub="{0}" class="on">追体験</button></div>`, [idx]) + EODX.render(ri);
      if (EODX.after) EODX.after(ri);
      return;
    }
    const tabs = [$t("構造図鑑"), $t("化学結合"), $t("異性体")].concat(window.EODX ? EODX.subs : []).map((n, i) => `<button data-msub="${i}" class="${molSub === i ? "on" : ""}">${n}</button>`).join("");
    let html = `<div class="chips msub">${tabs}</div>`;
    if (molSub === 0) html += molSel && (MOLS[molSel] || isMetalItem(molSel)) ? molDetail(molSel) : molList();
    else if (molSub === 1) html += bondsTab();
    else if (molSub === 2) html += isomersTab();
    else if (window.EODX) html += EODX.render(molSub - 3);
    body.innerHTML = html;
    if (window.EODX && molSub >= 3) EODX.after(molSub - 3);
    updateEN();
  }
  function updateEN() {
    const a = document.getElementById("enA"), b = document.getElementById("enB"), out = document.getElementById("enOut"); if (!a || !out) return;
    const d = Math.abs(MolViz.EN[a.value] - MolViz.EN[b.value]);
    const t = MolViz.classify(a.value, b.value, false);
    out.innerHTML = `Δχ = <b>${d.toFixed(2)}</b> → <b>${BOND_NAME[t]}</b>${t === "ionic" ? $t("(電子が移ってイオンになる)") : t === "polar" ? $t("(電子が電気陰性度の大きい側に偏る)") : t === "metallic" ? $t("(自由電子の海)") : $t("(電子をほぼ均等に共有)")}`;
  }

  // ---- 電池の自作: 2つの金属 + 電解液 → 起電力 ----
  function metalE(id) {
    if (id === "charcoal") return 0; // 炭素棒(水素電極に近い)
    const it = items[id];
    if (!it || !it.sym || DATA.POTENTIAL[it.sym] === undefined || it.sym === "H") return null;
    return DATA.POTENTIAL[it.sym];
  }
  function cellBuild(names) {
    if (slots.length !== 3) return false;
    const els = slots.filter((s) => DATA.ELECTROLYTES[s]);
    if (els.length !== 1) return false;
    const el = els[0], ms = slots.filter((s) => s !== el);
    if (ms.length !== 2 || ms[0] === ms[1] || metalE(ms[0]) === null || metalE(ms[1]) === null) return false;
    const [a, c] = ms.sort((x, y) => metalE(x) - metalE(y));
    const Ea = metalE(a), Ec0 = metalE(c), E = DATA.ELECTROLYTES[el];
    if (Ec0 - Ea < 0.05) { say($t(`{0} … 2つの金属がほとんど同じ性質で、電流は流れなかった。`, [names])); renderLab(); return true; }
    if (Ea < -2.5) { // 水と激しく反応する金属(Mg程度までは電池にできる)
      if (!S.cheat) { const res = rollAccident(new Set(["exo", "fire"]), 1); if (res.worst) { accident(res.worst.kind, res.worst.sev, names); return true; } }
      say($t(`{0} … {1}が電解液の水と激しく反応して泡立ち、電池にならなかった。`, [names, items[a].name])); renderLab(); return true;
    }
    if (!S.cheat) { // 酸や毒性の電解液の取り扱い
      const kinds = new Set([...hazardKinds([el], [], null, [], 1)].filter((k) => ["corr", "gas", "poison"].includes(k)));
      const res = rollAccident(kinds, 0.4);
      if (res.worst) { accident(res.worst.kind, res.worst.sev, names); return true; }
    }
    const inert = DATA.INERT.includes(c);
    let Ec = Ec0, eta, notes = [];
    const stable = E.ion === c;
    if (E.ox && inert) { Ec = Math.max(Ec0, 0.96); notes.push($t("硝酸が泡(水素)を酸化して消すため、電圧が落ちにくい")); }
    eta = stable ? 0.95 : E.acid ? 0.8 : E.alkali ? 0.85 : 0.88;
    if (stable) notes.push($t("陰極のまわりに、その金属自身のイオンがあるため、泡がつかず電圧が安定"));
    else if (!E.ox) notes.push($t("陰極に水素の泡がつき、使うほど電圧が落ちる(分極)"));
    if (E.acid && Ec0 < 0 && !inert) { eta *= 0.6; notes.push($t("酸が両方の金属を溶かしてしまい、電圧が出にくい")); }
    if (E.ox && !inert && Ec0 < 0.9) { eta *= 0.5; notes.push($t("硝酸が陰極の金属まで溶かしてしまう")); }
    if (E.acid && Ea < -0.2) notes.push($t("陽極が酸に直接溶け、使わなくても減っていく"));
    const V = +((Ec - Ea) * eta).toFixed(2);
    const level = stable && E.cond >= 2 ? 2 : 1;
    const drift = stable ? 0.02 : E.ox && inert ? 0.05 : 0.1;
    const id = `cell:${a}|${c}|${el}`;
    const name = $t(`{0}-{1}電池({2})`, [elLabel(a), elLabel(c), items[el].name]);
    const isNew = !S.cellsBuilt[id];
    if (isNew) S.cellsBuilt[id] = { a, c, el, V, level, drift, name, notes };
    let gain = 0;
    if (isNew) {
      gain += 2; S.pt += 2;
      gain += grantConcept("galvanic_cell");
      gain += grantConcept("emf");
      if (Object.keys(S.cellsBuilt).length >= 3) gain += grantConcept("electrochemical_series");
    }
    const vTxt = has("voltmeter") ? $t(`起電力 {0} V`, [V]) : V >= 2 ? $t("強い電流が出た") : V >= 1 ? $t("電球が点いた") : V > 0.4 ? $t("わずかに針が振れた") : $t("ほとんど電流が出ない");
    say(`${isNew ? $t("電池を組んだ") : $t("同じ電池を組み直した")}: ${name} — ${vTxt}${gain ? " +" + gain + "pt" : ""}`);
    syncElectricity(); save(); render();
    if (isNew) showCard(
      $t(`<div class="big">🔋</div><div class="kind">電池を自作した</div><h2>{0}</h2>`, [name]) +
      $t(`<div class="story">陽極(−): {0}(E° {1}V)<br>陰極(＋): {2}(E° {3}V)<br>電解液: {4}</div>`, [elLabel(a), Ea, elLabel(c), Ec0, items[el].name]) +
      `<div class="desc"><b>${vTxt}</b>${has("voltmeter") ? "" : $t("(電圧計があると数値で読める)")}</div>` +
      notes.map((n) => `<div class="desc">・${n}</div>`).join("") +
      (gain ? $t(`<div class="note">知識 +{0}</div>`, [gain]) : "")
    );
    return true;
  }

  // ---- 電気と電極 ----
  const SRC = DATA.SOURCES;
  const srcInfo = (id) => SRC[id] || (S.cellsBuilt[id] ? { name: S.cellsBuilt[id].name, perCell: S.cellsBuilt[id].V, maxCells: 40, drift: S.cellsBuilt[id].drift, level: S.cellsBuilt[id].level } : null);
  function syncElectricity() { // 電源を持てば『電気』が使える
    const any = Object.keys(SRC).some(has) || Object.keys(S.cellsBuilt).length > 0;
    if (any && !has("electricity")) { S.have.push("electricity"); S.seen.push("electricity"); }
    if (!any && has("electricity")) S.have.splice(S.have.indexOf("electricity"), 1);
  }
  const ownedSrc = () => Object.keys(SRC).filter(has).concat(Object.keys(S.cellsBuilt));
  function curSrc() { const l = ownedSrc(); if (!l.length) return null; if (!srcSel || !l.includes(srcSel)) srcSel = l[0]; return srcSel; }
  const nominalV = () => { const id = curSrc(); if (!id) return 0; return id === "dynamo" ? dynV : +(cells * srcInfo(id).perCell).toFixed(2); };
  const effectiveV = () => { const id = curSrc(); return id ? nominalV() * (1 + (Math.random() * 2 - 1) * srcInfo(id).drift) : 0; };
  const eAvail = () => DATA.ELECTRODES.filter(has);
  const anodeId = () => (eAvail().includes(anode) ? anode : eAvail()[0]);
  const cathodeId = () => (eAvail().includes(cathode) ? cathode : eAvail()[0]);
  const elLabel = (id) => (id ? DATA.ELECTRODE_LABEL[id] || items[id].name : $t("なし"));
  function elecText(e) {
    const spec = (s) => (s === "inert" ? $t("不活性(炭素/白金/金)") : s.map((x) => elLabel(x)).join("/"));
    return [$t(`電圧 {0}〜{1}V`, [e.v[0], e.v[1]]), e.cur === 3 ? $t("大電流(発電機)") : e.cur === 2 ? $t("安定した電源") : "", e.an ? $t("陽極:") + spec(e.an) : "", e.ca ? $t("陰極:") + spec(e.ca) : ""].filter(Boolean).join($t("・"));
  }
  function elecFail(r, V) {
    const e = r.elec; if (!e) return null;
    const id = curSrc(); if (!id) return $t("電源がない。");
    const s = srcInfo(id);
    if ((e.cur || 1) > s.level) return e.cur === 3 ? $t("電流が足りない。電池では力不足だ。巨大な電流を安定して流せる電源が要る。") : $t("電流が安定せず、きれいに反応しない。ボルタ電池は使うほど電圧が落ちてしまう。もっと安定した電池が要りそうだ。");
    if (V < e.v[0] * 0.5) return $t("何も起こらない。電圧がまるで足りない。");
    if (V < e.v[0]) return $t("電極に小さな泡がつくが、すぐに止まる。電圧が足りないようだ。");
    if (V > e.v[1]) return $t("電圧が高すぎて、別の反応(水の分解や電極の溶解)が起きてしまった。もう少し下げてみよう。");
    const ok = (spec, mat) => !spec || (spec === "inert" ? DATA.INERT.includes(mat) : spec.includes(mat));
    if (!ok(e.an, anodeId())) return e.an === "inert" ? $t("陽極の金属が溶け出して、目的の反応が起きない。溶け出さない電極(炭素や白金など)を陽極にしよう。") : $t("陽極の素材が合っていないようだ。この反応では、陽極の素材が結果を左右する。");
    if (!ok(e.ca, cathodeId())) return Array.isArray(e.ca) && e.ca[0] === "mercury" ? $t("析出した金属が、すぐ水や空気と反応して消えてしまう。析出した金属を捕まえておく工夫(液体の陰極)が要りそうだ。") : $t("陰極の素材が合っていないようだ。この反応では、陰極の素材が結果を左右する。");
    return null;
  }
  function elecPanel() {
    if (!slots.includes("electricity")) return "";
    const id = curSrc(); if (!id) return "";
    const s = srcInfo(id), list = ownedSrc(), vm = has("voltmeter"), nom = nominalV();
    const vtxt = vm ? nom + " V" : id === "dynamo" ? $t("出力 ") + dynV : $t("セル×") + cells;
    const a = anodeId(), c = cathodeId();
    return $t(`<div class="still elec"><div class="stt">⚡ 電気回路</div>`) +
      $t(`<div class="row"><span class="lbl">電源</span><button class="seal on" data-esrc="1">{0}{1}</button></div>`, [s.name, list.length > 1 ? " ⟳" : ""]) +
      `<div class="row"><span class="lbl">${id === "dynamo" ? $t("出力") : $t("直列")}</span><div class="dial"><button data-evolt="-5">−5</button><button data-evolt="-1">−1</button><b>${vtxt}</b><button data-evolt="1">+1</button><button data-evolt="5">+5</button></div></div>` +
      $t(`<div class="row"><span class="lbl">陽極＋</span><button class="seal on" data-eel="a">{0} ⟳</button><span class="lbl" style="margin-left:6px">陰極−</span><button class="seal on" data-eel="c">{1} ⟳</button></div>`, [elLabel(a), elLabel(c)]) +
      $t(`<div class="perf">電流: {0}{1}</div></div>`, [["", $t("弱い(使うと電圧が落ちる)"), $t("安定"), $t("大電流")][s.level], vm ? "" : $t("　(電圧計がないと、電圧は数値で分からない)")]);
  }

  // ---- 蒸留(沸点の差で成分を順に取り出す) ----
  const DIST = DATA.DIST;
  const sharpness = () => (has("rectification_column") ? 2 : has("fractionating_column") ? 8 : 25);
  const distillMix = () => {
    if (!slots.includes("alembic")) return null;
    const ms = slots.filter((i) => DIST[i]);
    return ms.length === 1 && slots.every((i) => i === ms[0] || i === "alembic" || i === "fire") ? ms[0] : null;
  };
  const stillOf = (mix) => {
    if (!S.still || S.still.mix !== mix) S.still = { mix, left: DIST[mix].comps.map((_, i) => i), got: 0 };
    return S.still;
  };
  const dialRange = (mix) => (DIST[mix].cold ? [-262, 30] : [Math.min(20, DIST[mix].start), 420]);
  const dialText = (mix) => (has("thermometer") ? dialT + "℃" : $t("火加減 ") + Math.round((dialT - DIST[mix].start) / 10));

  function stillPanel() {
    const mix = distillMix(); if (!mix) return "";
    const D0 = DIST[mix];
    if (dialMix !== mix) { dialMix = mix; dialT = D0.start; }
    const st = S.still && S.still.mix === mix ? S.still : null;
    const done = st ? D0.comps.filter((_, i) => !st.left.includes(i)).map((c) => c.name) : [];
    const left = st ? st.left.length : D0.comps.length;
    const fine = has("thermometer");
    return $t(`<div class="still"><div class="stt">⚗️ 蒸留: {0}{1}</div>`, [items[mix].name, D0.cold ? $t("(極低温)") : ""]) +
      $t(`<div class="row"><span class="lbl">温度</span><div class="dial"><button data-dial="-10">−10</button>{0}<b>{1}</b>{2}<button data-dial="10">+10</button></div></div>`, [fine ? '<button data-dial="-1">−1</button>' : "", dialText(mix), fine ? '<button data-dial="1">+1</button>' : ""]) +
      $t(`<div class="perf">分離能: 沸点が{0}℃以上離れた成分を分けられる{1}</div>`, [sharpness(), fine ? "" : $t("(温度計がないと細かな調整はできない)")]) +
      $t(`<div class="perf">取り出し済み: {0}　/　残り {1} 成分　<button class="mini" data-still="reset">仕込み直す</button></div></div>`, [done.length ? done.join($t("・")) : $t("なし"), left]);
  }

  function collectComp(mix, idx, names) {
    const D0 = DIST[mix], st = stillOf(mix), c = D0.comps[idx];
    st.left = st.left.filter((i) => i !== idx); st.got++;
    let gain = 0, isNew = false;
    if (c.out && !has(c.out)) { S.have.push(c.out); S.seen.push(c.out); S.pt += ptOf(c.out); gain += ptOf(c.out); isNew = true; if (window.JOURNAL) JOURNAL.add(S, { t: "distill", ids: [c.out], gain: ptOf(c.out) }); }
    gain += grantConcept("distillation");
    if (st.got >= 2) gain += grantConcept("fractional_distillation");
    if (!st.left.length) S.still = null;
    say($t(`蒸留: {0}を取り出した{1}`, [c.name, isNew ? "(" + items[c.out].name + $t("を発見") + (gain ? " +" + gain + "pt" : "") + ")" : gain ? "(+" + gain + "pt)" : ""]));
    save(); render();
    if (isNew) showCard($t(`<div class="big">{0}</div><div class="kind">蒸留で得た</div><h2>{1}</h2><div class="story">{2}</div><div class="desc">{3}</div>{4}<div class="note">知識 +{5}</div>`, [items[c.out].emoji, items[c.out].name, c.story, items[c.out].desc, items[c.out].note ? `<div class="note">${items[c.out].note}</div>` : "", gain]));
  }

  function runDistill(mix, names) {
    const D0 = DIST[mix], st = stillOf(mix), heated = slots.includes("fire");
    const R = st.left.map((i) => D0.comps[i]), c = R[0], idx = st.left[0], next = R[1];
    if (!D0.cold && !heated && dialT > 25) { say($t(`{0} … 加熱する火がない。`, [names])); renderLab(); return; }
    if (c.res) { collectComp(mix, idx, names); return; } // 底に残った成分
    const sharp = sharpness();
    const amp = Math.max(0.6, drift() * 30); // 火加減の揺らぎ(℃)
    const Te = dialT + (Math.random() * 2 - 1) * amp;
    const shown = has("thermometer") ? $t("(温度計: ") + Math.round(Te * 10) / 10 + "℃)" : "";
    if (Te < c.bp - 30) { say($t(`{0} … まだ何も出てこない。装置は冷たいままだ。{1}`, [names, shown])); renderLab(); return; }
    if (Te < c.bp) { say($t(`{0} … 蒸気がうっすら上がるが、液は落ちてこない。あと少し熱が要りそうだ。{1}`, [names, shown])); renderLab(); return; }
    const nextVol = next && !next.res ? next : null;
    if (nextVol && Te >= nextVol.bp - sharp) {
      if (nextVol.bp - sharp <= c.bp) say($t(`{0} … 沸点が近すぎて、この装置では分けきれない。次の成分が混ざってしまう。蒸気を何度も凝縮・蒸発させる仕掛けが要りそうだ。{1}`, [names, shown]));
      else say($t(`{0} … 温度が高すぎて、次の成分まで一緒に出てきた。混ざった留分は使えない。もう少し温度を下げて、やり直そう。{1}`, [names, shown]));
      renderLab(); return;
    }
    if (!S.cheat && heated && /F/.test(tagsOf(c.out))) { // 可燃性の蒸気が出るので引火の危険
      const res = rollAccident(new Set(["fire"]), 0.5);
      if (res.worst) { accident(res.worst.kind, res.worst.sev, names); return; }
    }
    collectComp(mix, idx, names);
  }

  // ---- 安全管理 ----
  const HZ = DATA.HAZ_KINDS, TAG = DATA.HAZ_TAGS;
  const TAG_ICON = { G: "☠️", P: "💀", F: "🔥", C: "🧪", R: "💥", X: "🧨", A: "☢️", Y: "🔆" };
  const TAG_NAME = { G: $t("有毒ガス"), P: $t("毒性"), F: $t("可燃性"), C: $t("腐食性"), R: $t("激しく反応"), X: $t("爆発性"), A: $t("放射性"), Y: $t("自然発火") };
  const tagsOf = (id) => TAG[id] || "";
  const anyTag = (ids, c) => ids.some((i) => tagsOf(i).includes(c));
  const gear = (id) => ppe && has(id);
  const anyPPE = () => has("goggles") || has("gloves") || has("respirator");

  // この実験に潜む危険の種類
  function hazardKinds(inp, out, cond, equip, tEff) {
    const k = new Set(), all = [...inp, ...out], fireIn = inp.includes("fire");
    if (anyTag(all, "G") || out.includes("roasting")) k.add("gas");
    if (anyTag(all, "P")) k.add("poison");
    if (anyTag(inp, "F") && fireIn) k.add("fire");
    const reactive = anyTag(inp, "R") && inp.some((i) => DATA.EXO_PARTNERS.includes(i));
    const neutral = inp.some((i) => DATA.ACIDS.includes(i)) && inp.some((i) => DATA.BASES.includes(i));
    if (reactive || neutral) k.add("exo");
    if (anyTag(all, "X") && (fireIn || (cond && cond.fine))) k.add("expl");
    if (anyTag(all, "C")) k.add("corr");
    if (anyTag(all, "A")) k.add("rad");
    if (anyTag(out, "Y")) k.add("pyro");
    if ((equip || []).includes("vacuum_pump")) k.add("vacuum");
    (DATA.HAZ_EXTRA[keyOf(inp)] || []).forEach((x) => k.add(x));
    if (sealed && out.some((o) => DATA.GAS_OUT.includes(o)) && !vent && !has("pressure_vessel")) k.add("pressure");
    const glassy = inp.some((i) => ["alembic", "glass", "glass_flask", "pottery"].includes(i)) || (equip || []).includes("glass_flask");
    if (fireIn && tEff >= 3 && glassy) k.add("thermal");
    if (inp.includes("electricity") && nominalV() >= 36) k.add("shock");
    return k;
  }

  // 現在の手順・設備で、どれだけ危険を抑えられるか
  function mitigation(kind) {
    let m = 0, down = 0;
    switch (kind) {
      case "gas": m = (vtl === 2 ? 1 : vtl === 1 ? 0.6 : 0) + (gear("respirator") ? 0.3 : 0); break;
      case "poison": m = (gear("gloves") ? 0.5 : 0) + (gear("respirator") ? 0.2 : 0) + (gear("goggles") ? 0.1 : 0) + (vtl ? 0.2 : 0); break;
      case "fire": m = purge ? 0.7 : 0; if (has("fire_bucket")) down = 1; break;
      case "exo": m = slow ? 0.85 : 0; if (gear("goggles")) down = 1; break;
      case "expl": m = (slow ? 0.4 : 0) + (purge ? 0.1 : 0); if (has("blast_shield")) down = 2; break;
      case "corr": m = (gear("goggles") ? 0.4 : 0) + (gear("gloves") ? 0.4 : 0) + (slow ? 0.2 : 0); break;
      case "rad": m = has("lead_shield") ? 1 : 0; break;
      case "pyro": m = cool ? 0.9 : 0; if (has("fire_bucket")) down = 1; break;
      case "pressure": m = vent || has("pressure_vessel") ? 1 : 0; if (has("blast_shield")) down = 1; break;
      case "thermal": m = grad ? 0.85 : 0; break;
      case "shock": m = gear("gloves") ? 0.7 : 0; break;
      case "vacuum": m = gear("goggles") ? 0.5 : 0; if (has("blast_shield")) down = 2; break;
    }
    return { m: Math.min(1, m), down };
  }

  function rollAccident(kinds, scale = 1) {
    let worst = null, ok = kinds.size > 0;
    for (const kd of kinds) {
      const { m, down } = mitigation(kd), H = HZ[kd];
      if (m < 0.5) ok = false;
      if (Math.random() < H.p * (1 - m) * scale * (KNOW() ? KNOW().accMul(kd) : 1)) {
        const sev = Math.max(1, H.sev - down);
        if (!worst || sev > worst.sev) worst = { kind: kd, sev };
      }
    }
    return { worst, ok };
  }

  function accident(kind, sev, names) {
    if (window.FX) FX.accident(sev, kind);
    const H = HZ[kind];
    const lost = sev === 1 ? 2 : sev === 2 ? 5 : 10;
    const before = S.pt;
    S.pt = Math.max(0, S.pt - lost);
    S.acc[kind] = (S.acc[kind] || 0) + 1;
    if (window.JOURNAL) JOURNAL.add(S, { t: "accident", text: (H && (H.name || H.label) ? H.name || H.label : kind) + "(" + names + ")", lost });
    const nBreak = sev === 3 ? 2 : sev === 2 ? 1 : kind === "thermal" || kind === "vacuum" ? 1 : 0;
    const broken = [];
    for (let i = 0; i < nBreak; i++) {
      let pool = DATA.BREAKABLE.filter(has);
      if (kind === "thermal") { const gl = ["glass_flask", "alembic"].filter(has); if (gl.length) pool = gl; }
      if (!pool.length) break;
      const b = pool[Math.floor(Math.random() * pool.length)];
      S.have.splice(S.have.indexOf(b), 1); broken.push(b);
    }
    if (sev >= 2) S.injured = sev === 3 ? 2 : 1;
    const first = !has("lesson_learned");
    if (first) { S.have.push("lesson_learned"); S.seen.push("lesson_learned"); }
    say($t(`⚠ 事故: {0}(-{1}pt{2})`, [H.title, before - S.pt, broken.length ? $t("、") + broken.map((b) => items[b].name).join($t("・")) + $t("が壊れた") : ""]));
    save(); render();
    const sevName = ["", $t("軽微"), $t("中程度"), $t("重大")][sev];
    showCard(
      $t(`<div class="big">{0}</div><div class="kind">事故({1})</div><h2>{2}</h2>`, [H.icon, sevName, H.title]) +
      $t(`<div class="story">{0}<br>原因: {1}</div>`, [names, H.cause]) +
      $t(`<div class="desc"><b>被害</b>: 知識 -{0}{1}{2}</div>`, [before - S.pt, broken.length ? $t("、") + broken.map((b) => items[b].emoji + items[b].name).join($t("・")) + $t("が壊れた(作り直せる)") : "", S.injured ? $t("、負傷して") + S.injured + $t("回休む") : ""]) +
      $t(`<div class="desc"><b>教訓</b>: {0}</div><div class="note">{1}</div>`, [H.lesson, H.hist]) +
      (first ? $t(`<div class="note">📓 「失敗の教訓」を得た</div>`) : "")
    );
  }

  // ---- 描画 ----
  function render() {
    syncElectricity();
    checkMolInsights();
    $("pt").textContent = S.pt;
    const era = currentEra();
    $("eraName").textContent = $t(`第{0}期 {1}`, [era, ERAS[era].name]);
    $("eraSub").textContent = ERAS[era].sub + (S.cheat ? " 🛠" : "") + (S.injured ? $t(" 🩹療養中") : "");
    const total = order.length;
    $("eraBar").style.width = (S.have.length / total * 100).toFixed(1) + "%";
    renderLab(); renderTech(); renderCodex(); renderTable(); renderMol();
    if (window.IND) IND.render();
    if (window.GOALS) GOALS.render();
  }

  function renderCond() {
    $("cond").innerHTML =
      $t(`<div class="row"><span class="lbl">温度</span><div class="temps">`) +
      TEMPS.slice(1).map((t, i) => { const l = i + 1, ok = tempUnlocked(l); return `<button data-temp="${l}" class="${temp === l ? "on" : ""} ${ok ? "" : "lock"}">${ok ? t.name : "🔒"}<small>${ok ? t.c : $t("？")}</small></button>`; }).join("") +
      $t(`</div></div><div class="row"><span class="lbl">容器</span><button class="seal {0} {1}" data-seal="1">{2}</button></div><div class="row"><span class="lbl">粒度</span><button class="seal {3} {4}" data-grind="1">{5}</button></div><div class="row"><span class="lbl">圧力</span><div class="chipset">{6}</div></div><div class="row"><span class="lbl">冷却</span><div class="chipset">{7}</div></div><div class="perf">熱の安定度 <b>{8}%</b> ・ 分離効率 <b>×{9}</b></div>`, [sealed ? "on" : "", sealUnlocked() ? "" : "lock", sealUnlocked() ? (sealed ? $t("密閉する(空気を断つ)") : $t("開放(空気あり)")) : $t("🔒 容器が必要"), ground ? "on" : "", has("mortar") ? "" : "lock", has("mortar") ? (ground ? $t("粉末(すり潰す)") : $t("塊のまま")) : $t("🔒 乳鉢が必要"), DATA.PRESS_LEVELS.map((l) => { const ok = !l.need || has(l.need); return `<button class="seal ${press === l.p ? "on" : ""} ${ok ? "" : "lock"}" data-press="${l.p}">${ok ? l.p + $t("気圧") : "🔒"}</button>`; }).join(""), DATA.COOL_NAME.map((n, i) => { const ok = !DATA.COOL_NEED[i] || has(DATA.COOL_NEED[i]); return `<button class="seal ${cooling === i ? "on" : ""} ${ok ? "" : "lock"}" data-cool="${i}">${ok ? n : "🔒"}${ok && i ? ` ${COOL_C[i]}℃` : ""}</button>`; }).join(""), Math.round((1 - drift()) * 100), fmt(efficiency())]);
  }

  function renderProc() {
    const ownDev = ["blast_shield", "lead_shield", "fire_bucket"].filter(has).map((d) => items[d].emoji + items[d].name);
    const vtlLabel = [$t("室内のまま"), $t("窓を開ける"), $t("ドラフト")][vtl];
    const b = (k, on, text, lock) => `<button class="seal ${on ? "on" : ""} ${lock ? "lock" : ""}" data-proc="${k}">${text}</button>`;
    // 危険予知: 選んだ素材のタグ + 事故で学んだ危険
    const letters = new Set();
    slots.forEach((id) => tagsOf(id).split("").forEach((c) => letters.add(c)));
    const rr = slots.length ? recipeByKey[keyOf(slots)] : null;
    const learned = [];
    if (rr) hazardKinds(rr.inp, rr.out, rr.cond, rr.equip, temp).forEach((kd) => { if (S.acc[kd]) learned.push(HZ[kd].icon + HZ[kd].name); });
    const warn = [...letters].map((c) => TAG_ICON[c] + TAG_NAME[c]).concat(learned);
    const hot = slots.includes("fire"), Tc = curTempC(hot);
    const stl = [...new Set(slots)].filter((id) => id !== "fire" && PH[id]).map((id) => {
      const a = ambient(id), b = stateAt(id, Tc);
      return `${items[id].name} ${a === b ? ST_ICON[a] + ST_NAME[a] : ST_ICON[a] + "→" + ST_ICON[b] + ST_NAME[b]}`;
    });
    const where = hot ? TEMPS[temp].name : COOL_NAME_ALL[cooling];
    const stateLine = stl.length ? `<div class="stline">🌡 ${has("thermometer") ? Tc + "℃" : where}: ${stl.join(" / ")}${!hot && cooling ? "" : ""}</div>` : "";
    $("proc").innerHTML = elecPanel() + stillPanel() + stateLine +
      $t(`<div class="row"><span class="lbl">手順</span><div class="chipset">`) +
      b("vtl", vtl > 0, $t("換気: ") + vtlLabel, false) +
      b("vent", vent, $t("排気管: ") + (vent ? $t("つける") : $t("なし")), !has("pottery")) +
      b("ppe", ppe, anyPPE() ? $t("保護具: ") + (ppe ? $t("着用") : $t("なし")) : $t("🔒 保護具"), !anyPPE()) +
      b("slow", slow, $t("投入: ") + (slow ? $t("少しずつ") : $t("一度に")), false) +
      b("grad", grad, $t("加熱: ") + (grad ? $t("ゆっくり") : $t("急に")), false) +
      b("purge", purge, $t("点火: ") + (purge ? $t("空気を追い出して") : $t("そのまま")), false) +
      b("cool", cool, $t("取り出し: ") + (cool ? $t("冷めてから") : $t("すぐ")), false) +
      `</div></div>` +
      (ownDev.length ? $t(`<div class="perf">設置中: {0}</div>`, [ownDev.join($t("　"))]) : "") +
      (warn.length ? $t(`<div class="hzline">⚠ 取り扱い注意: {0}</div>`, [warn.join(" / ")]) : "");
  }

  // ---- 持ち物の絞り込みボタン: ドラッグで並べ替え(順序は保存) ----
  const CHIP_DEF = { material: $t("素材"), compound: $t("化合物"), tool: $t("道具"), element: $t("元素"), concept: $t("概念") };
  function chipList() {
    const ord = (S.chipOrder || []).filter((k) => CHIP_DEF[k]);
    Object.keys(CHIP_DEF).forEach((k) => { if (!ord.includes(k)) ord.push(k); });
    return [["all", $t("すべて")]].concat(ord.map((k) => [k, CHIP_DEF[k]]));
  }
  function scrollToInv() {
    const inv = $("inv"), top = $("labtop"); if (!inv) return;
    const y = inv.getBoundingClientRect().top + window.scrollY - (top ? top.getBoundingClientRect().bottom : 0) - 8;
    try { window.scrollTo({ top: Math.max(0, y), behavior: "smooth" }); } catch (e) { window.scrollTo(0, Math.max(0, y)); }
  }
  let chipDrag = null, chipNoClick = false;
  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest && e.target.closest("#chips button[data-f]");
    if (!b || b.dataset.f === "all") return;
    chipDrag = { key: b.dataset.f, x: e.clientX, y: e.clientY, on: false, el: b, to: null };
  });
  document.addEventListener("pointermove", (e) => {
    if (!chipDrag) return;
    if (!chipDrag.on) { if (Math.hypot(e.clientX - chipDrag.x, e.clientY - chipDrag.y) < 8) return; chipDrag.on = true; chipDrag.el.classList.add("dragging"); }
    const t = document.elementFromPoint(e.clientX, e.clientY), c = t && t.closest && t.closest("#chips button[data-f]");
    document.querySelectorAll("#chips .dropto").forEach((x) => x.classList.remove("dropto"));
    chipDrag.to = c && c.dataset.f !== "all" && c.dataset.f !== chipDrag.key ? c.dataset.f : null;
    if (chipDrag.to) c.classList.add("dropto");
  });
  const endChipDrag = () => {
    const d = chipDrag; chipDrag = null; if (!d || !d.on) return;
    chipNoClick = true; setTimeout(() => { chipNoClick = false; }, 0);
    if (d.to) {
      const ord = chipList().slice(1).map((x) => x[0]), i = ord.indexOf(d.key), j = ord.indexOf(d.to);
      ord[i] = d.to; ord[j] = d.key; S.chipOrder = ord; save();
    }
    renderLab();
  };
  document.addEventListener("pointerup", endChipDrag);
  document.addEventListener("pointercancel", endChipDrag);

  function renderLab() {
    if (window.FX) FX.bench({ fire: slots.includes("fire"), elec: slots.includes("electricity"), cold: !slots.includes("fire") && cooling > 0 });
    renderCond();
    renderProc();
    $("slots").innerHTML = Array.from({ length: MAX_SLOTS }, (_, i) => {
      const id = slots[i];
      const body = id ? `<div data-slot="${i}" class="sbody">${items[id].emoji}<small>${items[id].name}</small></div><div class="stp"><b data-amt="${i}:-1">−</b><span>${amts[i]}${has("mole") ? "mol" : ""}</span><b data-amt="${i}:1">+</b></div>` : $t(`<small>空き</small>`);
      return (i ? '<span class="plus">+</span>' : "") + `<div class="slot ${id ? "filled" : ""}">${body}</div>`;
    }).join("");
    $("btnRun").disabled = busy || slots.length === 0;
    $("btnHint").disabled = busy || S.pt < hintCost();
    { const sm = $("btnHint").querySelector && $("btnHint").querySelector("small"); if (sm) sm.textContent = "-" + hintCost(); }
    $("btnHint").classList.toggle("goalon", !!(S.goal && !has(S.goal)));
    $("log").innerHTML = S.log.map((l) => `<p>${l}</p>`).join("");

    const f = chipList();
    $("chips").innerHTML = f.map(([k, n]) => `<button data-f="${k}" class="${filter === k ? "on" : ""}">${n}</button>`).join("");
    const list = order.filter((i) => has(i) && (filter === "all" || items[i].type === filter));
    $("inv").innerHTML = list.map((id) => {
      const it = items[id];
      return `<div class="item ${it.type}" data-id="${id}">${it.sym ? `<span class="sym">${it.sym}</span>` : ""}${S.seen.includes(id) ? "" : '<span class="new"></span>'}<div class="e">${it.emoji}</div><div class="n">${it.name}</div>${PH[id] && ambient(id) !== "s" ? `<span class="st">${ST_ICON[ambient(id)]}</span>` : ""}${tagsOf(id) ? `<span class="hz">${[...tagsOf(id)].map((c) => TAG_ICON[c]).join("")}</span>` : ""}${DATA.FORMULAS[id] ? `<div class="f">${DATA.FORMULAS[id]}</div>` : ""}</div>`;
    }).join("");
  }

  function techState(t) {
    if (S.techs.includes(t.id)) return "done";
    const ok = t.req.every(has) && (!t.reqEl || elementCount() >= t.reqEl);
    return ok ? "open" : "locked";
  }

  const effTag = (id) => (DATA.EQUIP_STAB[id] ? $t(`<em>安定+{0}%</em>`, [Math.round(DATA.EQUIP_STAB[id] * 100)]) : DATA.EQUIP_EFF[id] ? $t(`<em>効率+{0}%</em>`, [Math.round(DATA.EQUIP_EFF[id] * 100)]) : "");

  function renderEquip() {
    const cell = (id) => has(id) ? `<span class="eq on" title="${items[id].note}">${items[id].emoji} ${items[id].name}${effTag(id)}</span>` : S.cheat ? `<span class="eq off">${items[id].emoji} ${items[id].name}</span>` : `<span class="eq off">❔</span>`;
    return $t("<h3 class='sec'>設備の発展</h3><div class='perf box'>熱の安定度 <b>") + Math.round((1 - drift()) * 100) + $t("%</b>(火力の揺らぎ ") + Math.round(drift() * 100) + $t("%) ・ 分離効率 <b>×") + fmt(efficiency()) + "</b></div>" + DATA.EQUIP_LINES.map(([name, base, chain]) =>
      `<div class="eqline"><div class="eqname">${name}</div><div class="eqchain">${base ? `<span class="eq on base">${base}</span>` : ""}${chain.map(cell).join('<i>›</i>')}</div></div>`).join("");
  }

  const st_ok = (t) => !S.techs.includes(t.id) && (S.cheat || techState(t) === "open");
  function renderTech() {
    const open = TECHS.filter((t) => S.cheat || techState(t) !== "locked");
    const hidden = TECHS.length - open.length;
    const rows = open.map((t) => {
      const st = S.techs.includes(t.id) ? "done" : S.cheat ? "open" : techState(t);
      const free = S.cheat;
      const gr = t.grants.map((g) => items[g].emoji + items[g].name).join($t("・"));
      return $t(`<div class="tech {0}"><h3><span>{1}</span><span>{2}</span></h3><p>{3}</p><div class="gr">入手: {4}</div>`, [st, t.name, free ? $t("無料") : t.cost + "pt", t.desc, gr]) +
        (st === "done" ? $t(`<button disabled>完了</button>`) : (window.IND && st_ok(t) ? $t(`<button data-techg="{0}" class="{1}">資金で調達({2}・約{3}日)</button> `, [t.id, IND.canPay(IND.techGold(t)) ? "primary" : "", IND.easy() ? $t("無料") : IND.techGold(t) + "G", Math.max(7, t.cost * 3)]) : "") + $t(`<button class="{0}" data-tech="{1}" {2}>研究する{3}</button>`, [free || S.pt >= t.cost ? "primary" : "", t.id, !free && S.pt < t.cost ? "disabled" : "", free && techState(t) === "locked" ? $t("(前提を無視)") : ""])) + `</div>`;
    });
    const rpNeed = TECHS.filter((t) => !S.techs.includes(t.id) && t.req.some((r) => !has(r) && DATA.REPLAY_GRANTS && Object.values(DATA.REPLAY_GRANTS).includes(r)) && t.req.every((r) => has(r) || Object.values(DATA.REPLAY_GRANTS || {}).includes(r)));
    const rpHint = rpNeed.length ? $t(`<p class="lead">🔬 化学タブの「追体験」で得る知識が必要な研究: {0}</p>`, [rpNeed.map((t) => $t(`「{0}」({1})`, [t.name, t.req.filter((r) => !has(r)).map((r) => items[r].name).join($t("・"))])).join($t("、"))]) : "";
    $("techList").innerHTML = rpHint + renderEquip() + $t("<h3 class='sec'>研究</h3>") + rows.join("") + (hidden ? $t(`<p class="lead">🔒 まだ見えていない技術があと {0} 個。新しい発見が道を拓く。</p>`, [hidden]) : $t(`<p class="lead">すべての技術を開放した!</p>`)) + hallHtml();
  }

  // 入手方法(チート用): 実験レシピ or 技術
  function sourceText(id) {
    const r = recipes.find((x) => x.out.includes(id));
    if (r) {
      const c = [condText(r.cond), r.ratio ? $t("配合 ") + ratioText(r.ratio) : "", r.repeat ? $t("繰り返し ×") + r.repeat : "", r.equip ? $t("設備: ") + r.equip.map((e) => items[e].name).join($t("・")) : "", r.elec ? $t("電気: ") + elecText(r.elec) : ""].filter(Boolean).join($t("・"));
      return howLabel(r.key) + ": " + r.inp.map((x) => items[x].name).join(" + ") + (c ? " [" + c + "]" : "");
    }
    for (const [mix, d] of Object.entries(DIST)) {
      const k = d.comps.findIndex((c) => c.out === id);
      if (k >= 0) { const c = d.comps[k]; return $t("作り方: 蒸留(") + items[mix].name + $t(" + 蒸留器 + 火)") + (c.bp != null ? $t(" 沸点 ") + c.bp + "℃" : "") + (d.comps[k + 1] && !d.comps[k + 1].res && d.comps[k + 1].bp - c.bp < 25 ? $t(" ・ 分留管/精留塔が要る") : ""); }
    }
    const t = TECHS.find((x) => x.grants.includes(id));
    return t ? $t("入手: 技術「") + t.name + $t("」") : "";
  }

  function usesHtml(id, card) {
    const u = DATA.usesFor && DATA.usesFor(id, S.maxEra || 1);
    if (!u) return "";
    const era = Math.min(4, S.maxEra || 1);
    const past = u.past.length ? $t(`<details class="whyd"><summary>昔の用途</summary>{0}</details>`, [u.past.map((p) => $t(`<p class="use">第{0}期({1}): {2}</p>`, [p.era, ERAS[p.era].name, p.text])).join("")]) : "";
    return card ? $t(`<div class="why use"><b>🏭 第{0}期の用途</b><p>{1}</p>{2}</div>`, [era, u.now, past]) : $t(`<p class="use">🏭 第{0}期の用途: {1}</p>{2}`, [era, u.now, past]);
  }

  // 合成ではなく、抽出・精製・分離のレシピか
  const extractOf = (key) => (DATA.EXTRACTS && DATA.EXTRACTS[key]) || null;
  const howLabel = (key) => (extractOf(key) ? $t("取り出し方") : $t("作り方"));
  function extractHtml(key) {
    const e = extractOf(key); if (!e || !items[e.out] || !items[e.from]) return "";
    return $t(`<p class="use">🧺 {0}: {1}は、新しく作られるのではなく、もともと{2}に含まれていて、それを取り出す操作です。{3}</p>`, [e.kind, items[e.out].name, items[e.from].name, e.how]);
  }
  function whyHtml(r, open) {
    if (!DATA.explain) return "";
    const x = DATA.explain(r);
    return $t(`<div class="why"><b>🔬 なぜ起こるのか</b>{0}<p>{1}</p>{2}</div>`, [extractHtml(r.key), x.why, x.conds.length ? `<ul>${x.conds.map((c) => `<li>${c}</li>`).join("")}</ul>` : ""]);
  }

  function renderCodex() {
    $("btnCheat").textContent = $t("🛠 チートモード: ") + (S.cheat ? $t("ON(図鑑・技術を全開放)") : "OFF");
    $("btnCheat").classList.toggle("on", !!S.cheat);
    $("codexCount").textContent = $t(`発見 {0} / {1}`, [S.have.length, order.length]);
    let html = "";
    for (let e = 1; e <= 4; e++) {
      const ids = order.filter((i) => items[i].era === e);
      const got = ids.filter(has).length;
      html += $t(`<div class="eragrp"><span>第{0}期 {1}</span><small>{2}/{3}</small></div>`, [e, ERAS[e].name, got, ids.length]);
      const unk = ids.length - got;
      html += ids.map((id) => {
        const it = items[id];
        if (!has(id) && !S.cheat) return "";
        const rc = S.how[id] && recipeByKey[S.how[id]];
        const ct = rc && [condText(rc.cond), rc.ratio ? $t("配合 ") + ratioText(rc.ratio) : "", rc.repeat ? $t("繰り返し ×") + rc.repeat : "", rc.equip ? $t("設備: ") + rc.equip.map((e) => items[e].name).join($t("・")) : "", rc.elec ? $t("電気: ") + elecText(rc.elec) : ""].filter(Boolean).join($t("・"));
        const how = S.cheat ? `<p class="how">${sourceText(id)}</p>` : S.how[id] ? `<p class="how">${howLabel(S.how[id])}: ${S.how[id].split("+").map((x) => items[x].name).join(" + ")}${ct ? " [" + ct + "]" : ""}</p>` : "";
        return `<div class="cx ${has(id) ? "" : "unk2"}" id="cx-${id}"><div class="e">${it.emoji}</div><div><h4>${it.name}${has(id) ? "" : $t("(未発見)")} <small style="color:var(--dim)">${TYPE_LABEL[it.type]}${it.sym ? " · " + it.sym : ""}${DATA.FORMULAS[id] ? " · " + DATA.FORMULAS[id] : ""}</small></h4><p>${it.desc}</p>${usesHtml(id)}${it.note ? `<p class="how">${it.note}</p>` : ""}${PH[id] && (has(id) || S.cheat) ? `<p class="how">${phaseText(id)}</p>` : ""}${it.sym && DATA.POTENTIAL[it.sym] !== undefined && (S.cheat || has("activity_series")) && (has(id) || S.cheat) ? $t(`<p class="how">標準電極電位 E° {0}{1} V</p>`, [DATA.POTENTIAL[it.sym] > 0 ? "+" : "", DATA.POTENTIAL[it.sym]]) : ""}${how}${rc && DATA.explain ? $t(`<details class="whyd"><summary>なぜ起こる?</summary>{0}</details>`, [whyHtml(rc)]) : ""}</div></div>`;
      }).join("");
      if (unk && !S.cheat) html += $t(`<div class="cx unk"><div class="e">❔</div><div><h4>未発見 {0} 件</h4><p>実験と探索で埋めよう</p></div></div>`, [unk]);
    }
    const accs = Object.keys(HZ).filter((k) => S.acc[k] || S.cheat);
    if (accs.length) {
      html += $t(`<div class="eragrp"><span>⚠ 事故の記録</span><small>{0}回</small></div>`, [Object.values(S.acc).reduce((a, b) => a + b, 0)]);
      html += accs.map((k) => { const H = HZ[k]; return $t(`<div class="cx"><div class="e">{0}</div><div><h4>{1}{2}</h4><p>{3}</p><p class="how">対策: {4}</p><p>{5}</p></div></div>`, [H.icon, H.name, S.acc[k] ? " ×" + S.acc[k] : "", H.cause, H.lesson, H.hist]); }).join("");
    }
    const cb = Object.entries(S.cellsBuilt);
    if (cb.length) {
      html += $t(`<div class="eragrp"><span>🔋 自作電池の記録</span><small>{0}種</small></div>`, [cb.length]);
      html += cb.sort((x, y) => y[1].V - x[1].V).map(([, d]) => $t(`<div class="cx"><div class="e">🔋</div><div><h4>{0}</h4><p class="how">{1}　電流: {2}</p><p>{3}</p></div></div>`, [d.name, has("voltmeter") || S.cheat ? $t("起電力 ") + d.V + " V" : $t("電圧は未測定(電圧計が必要)"), ["", $t("弱い"), $t("安定")][d.level], (d.notes || []).join(" / ")])).join("");
    }
    $("codex").innerHTML = html;
  }

  // ---- 周期表 ----
  const symToItem = {};
  ITEM_ROWS.forEach((r) => { if (r[7]) symToItem[r[7]] = r[0]; });
  const gotSym = (sym) => symToItem[sym] && has(symToItem[sym]);

  function renderTable() {
    const unlocked = has("periodic");
    const found = PERIODIC.filter((e) => gotSym(e[1]));
    if (!unlocked) {
      $("tableLead").textContent = $t(`発見した元素: {0}。元素を整理する方法がまだ分からない…(原子論と元素の体系化が鍵)`, [found.length]);
      $("tableWrap").innerHTML = found.length
        ? `<div class="free-el">${found.map((e) => `<button class="pcell got" data-el="${e[1]}" style="background:var(--panel2)"><span>${items[symToItem[e[1]]].emoji}${e[1]}</span><small>${e[2]}</small></button>`).join("")}</div>`
        : "";
      return;
    }
    $("tableLead").textContent = found.length === 118 ? $t("全118元素を発見した! 人類の知の到達点だ。") : $t(`周期表 — 発見 {0} / 118。空欄は未発見の元素。点線はメンデレーエフが存在を予言した元素。`, [found.length]);
    const cells = PERIODIC.map((e) => {
      const [r, c] = periodicPos(e[0]);
      const got = gotSym(e[1]);
      return `<button class="pcell ${got ? "got" : ""} ${periodicCat(e[0])} ${PREDICTED[e[0]] ? "pred" : ""}" style="grid-row:${r};grid-column:${c}" data-el="${e[1]}"><i>${e[0]}</i>${e[1]}</button>`;
    }).join("");
    const legend = Object.entries(PERIODIC_CAT_NAME).map(([k, n]) => `<span><b class="got ${k} pcell" style="display:inline-block;width:10px;height:10px;padding:0"></b>${n}</span>`).join("");
    $("tableWrap").innerHTML = `<div class="ptwrap"><div class="pt-grid">${cells}</div></div><div class="legend">${legend}</div>`;
  }

  function showElement(sym) {
    const e = PERIODIC.find((x) => x[1] === sym);
    if (!e) return;
    const it = gotSym(sym) ? items[symToItem[sym]] : null;
    const cat = PERIODIC_CAT_NAME[periodicCat(e[0])];
    if (it) showCard($t(`<div class="big">{0}</div><div class="kind">原子番号 {1} · {2}</div><h2>{3} {4}</h2><div class="desc">{5}</div><div class="note">{6}</div>`, [it.emoji, e[0], cat, sym, e[2], it.desc, it.note]));
    else if (has("periodic")) showCard($t(`<div class="big">❔</div><div class="kind">原子番号 {0} · {1}</div><h2>{2}</h2><div class="desc">まだ発見されていない元素。{3}</div>`, [e[0], cat, sym, PREDICTED[e[0]] ? $t("メンデレーエフはこの空欄に「") + PREDICTED[e[0]] + $t("」があると予言した。") : $t("この空欄を埋める発見が、いつか訪れる。")]));
  }

  // ---- 操作 ----
  function addSlot(id) { if (slots.length < MAX_SLOTS && !busy) { slots.push(id); amts.push(1); if (!S.seen.includes(id)) { S.seen.push(id); save(); } renderLab(); } }

  function toast(msg) {
    if (window.FX) FX.onToast(msg); const t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), 2200); }

  function showCard(html, onClose) {
    $("card").innerHTML = html + `<button class="primary" id="cardOk">OK</button>`;
    $("modal").hidden = false;
    $("cardOk").onclick = () => { $("modal").hidden = true; onClose && onClose(); };
  }

  function checkEra() {
    const era = currentEra();
    if (era > S.maxEra) { S.maxEra = era; if (window.JOURNAL) JOURNAL.add(S, { t: "era", eraNo: era, name: ERAS[era].name }); if (window.IND && IND.onEra) IND.onEra(era); save(); return era; }
    return 0;
  }

  function run() {
    syncElectricity();
    if (busy || !slots.length) return;
    if (S.injured > 0 && !S.cheat) { S.injured--; say($t(`🩹 負傷の療養中で、実験は見送った。(あと{0}回休む)`, [S.injured])); save(); render(); return; }
    const names = slots.map((_, i) => label(i)).join(" + ");
    const key = keyOf(slots);
    const r = recipeByKey[key];
    busy = true; $("bench").classList.add("working"); renderLab();
    setTimeout(() => {
      $("bench").classList.remove("working"); busy = false;
      S.nexp = (S.nexp || 0) + 1;
      if (window.IND) IND.advance(1); // 実験1回で1日が経つ
      const dm = distillMix();
      if (dm) { runDistill(dm, names); return; }
      if (!r) {
        if (cellBuild(names)) return;
        if (phaseExperiment(names)) return;
        if (!S.cheat) { // むやみに混ぜるのも危ない
          const res = rollAccident(new Set([...hazardKinds(slots, [], null, [], temp)].filter((x) => ["exo", "fire", "expl"].includes(x))), 0.5);
          if (res.worst) { accident(res.worst.kind, res.worst.sev, names); return; }
        }
        const mr = recipes.find((x) => x.miss && x.inp.length === slots.length + 1 && slots.every((s) => x.inp.includes(s)));
        if (mr) { say(`${names} … ${mr.miss}`); renderLab(); return; }
        const nm_ = nearMiss();
        say(nm_ ? `${names} … ${nm_}` : $t(`{0} … 何も起こらなかった。`, [names]));
        renderLab(); return;
      }
      const gate = DATA.REPLAY_GATES && DATA.REPLAY_GATES[r.key];
      if (gate && !has(gate) && !S.cheat) { // 追体験で、得る知識が、必要な実験
        const rp_ = DATA.REPLAYS.find((x) => DATA.REPLAY_GRANTS[x.id] === gate);
        say($t(`{0} … 何かが起きそうだが、まだ理論が足りない。化学タブの「追体験」で、{1}のデータを取り、「{2}」を、理解しよう。`, [names, rp_ ? $t("「") + rp_.title + $t("」") : $t("関連する実験"), items[gate].name]));
        renderLab(); return;
      }
      const lack = (r.equip || []).find((e) => !has(e));
      // 火力の揺らぎ: 温度条件が厳しい反応でだけ効く
      let tEff = temp, drifted = false;
      if (r.cond && !(r.cond.t[0] === 1 && r.cond.t[1] === 5) && Math.random() < drift()) {
        tEff = Math.min(maxTemp(), Math.max(1, temp + (Math.random() < 0.5 ? -1 : 1)));
        drifted = tEff !== temp;
      }
      let fail = (lack && DATA.EQUIP_WHY[lack]) || condFail(r.cond, tEff) || ratioFail(r) || elecFail(r, r.elec ? effectiveV() : 0);
      if (fail && drifted && !lack && condFail(r.cond) === null) fail = $t(`火力が揺らいで{0}。安定した熱源と、温度を測る道具があれば防げそうだ。`, [tEff > temp ? $t("熱が上がりすぎた") : $t("熱が足りなくなった")]);
      if (fail) { say(`${names} … ${fail}`); renderLab(); return; }
      // 危険の判定
      let safeOk = false;
      const kinds = hazardKinds(r.inp, r.out, r.cond, r.equip, tEff);
      if (kinds.size && !S.cheat) {
        const res = rollAccident(kinds);
        if (res.worst) { accident(res.worst.kind, res.worst.sev, names); return; }
        safeOk = res.ok;
      }
      { // 反応中に見えた状態変化を覚えておく
        const Tn = curTempC(r.inp.includes("fire"));
        r.inp.forEach((id) => { if (PH[id] && id !== "fire") { const tr = transitions(id, Tn); if (tr.kinds.length) recordPhase(id, tr); } });
        checkPhaseInsights();
      }
      // 収率: 化学平衡と反応速度で、成功・不成功と収量が決まる
      let yNote = "";
      const ym = DATA.yieldOf ? DATA.yieldOf(r.key, (DATA.YIELDS[r.key] && DATA.YIELDS[r.key].ambient) ? COOL_C[cooling] : TEMP_C[tEff], press, sealed) : null; // 火を使わない反応は、実験室の温度(冷却の段階)で決まる
      if (ym && KNOW()) { const mul = KNOW().yieldMul((DATA.YIELDS[r.key] || {}).kind, press); if (mul > 1) { const ny = Math.min(Math.max(ym.y, 0.99), ym.y * mul); if (ny > ym.y) { ym.y = ny; ym.kmul = mul; } } } // 知識の効果で、収率が上がる
      if (ym) {
        if (ym.y < ym.threshold) { say($t(`{0} … {1}はほとんど得られなかった(収率 {2}%)。{3}`, [names, ym.what, (ym.y * 100).toFixed(1), ym.why])); renderLab(); return; }
        yNote = $t(` 📊収率{0}%{1}`, [(ym.y * 100).toFixed(0), ym.kmul ? $t(`(🧠知識の効果 ×{0})`, [ym.kmul.toFixed(2)]) : ""]);
        grantConcept("yield");
        S.bestY = S.bestY || {};
        const prev = S.bestY[r.key] || 0; let bonus = 0;
        if (ym.y > prev) { [0.1, 0.3, 0.6].forEach((m) => { if (prev < m && ym.y >= m) bonus += 2; }); S.bestY[r.key] = ym.y; }
        if (bonus) { S.pt += bonus; yNote += $t(`(自己ベスト +{0}pt)`, [bonus]); }
      }
      const eqNote = (window.EODX ? EODX.onRecipe(r) : "") + yNote; // 反応式・熱の観察・収率
      const fresh_ = r.out.filter((o) => !has(o));
      if (!fresh_.length) { say($t(`{0} … 既に知っている結果だ。{1}`, [names, eqNote])); renderLab(); return; }
      if (r.repeat) {
        const n = (S.prog[r.key] || 0) + efficiency();
        if (n < r.repeat - 1e-9) {
          S.prog[r.key] = n; S.pt += 1;
          say($t(`{0} … 結晶を取り分けては溶かし、再び析出させる。成分が少しずつ濃縮された。({1}/{2}) +1pt`, [names, fmt(n), r.repeat]));
          save(); render(); return;
        }
        delete S.prog[r.key];
      }
      let gain = 0;
      fresh_.forEach((o) => { const first = !S.how[o]; S.have.push(o); if (first) { S.how[o] = r.key; gain += ptOf(o); } if (!S.seen.includes(o)) S.seen.push(o); });
      if (gain === 0) { // 壊れた器具の作り直し
        say($t(`作り直した: {0}`, [fresh_.map((o) => items[o].name).join($t("、"))]));
        save(); slots = []; amts = []; render(); toast($t("作り直した: ") + fresh_.map((o) => items[o].name).join($t("、")));
        return;
      }
      if (safeOk) { // 正しい手順で危険な実験を成功させた
        if (!S.safeDone[r.key]) { S.safeDone[r.key] = 1; gain += 1; }
        if (!has("safety_first")) { S.have.push("safety_first"); S.seen.push("safety_first"); toast($t("⛑️ 「安全第一」を得た")); }
      }
      S.pt += gain;
      if (window.IND) IND.onDiscover(fresh_);
      if (window.JOURNAL) JOURNAL.add(S, { t: "discover", ids: fresh_.slice(), key: r.key, gain, temp: r.cond ? TEMPS[tEff].name : "", sealed: !!sealed, press });
      say($t(`発見: {0} (+{1}pt){2}`, [fresh_.map((o) => items[o].name).join($t("、")), gain, eqNote]));
      if (window.FX) FX.discover(fresh_.map((o) => items[o].type), gain);
      const newEra = checkEra();
      const newEp = window.HIST ? HIST.newEpisodes() : [];
      if (newEp.length) setTimeout(() => toast($t(`📖 歴史の転換点が読める: {0}`, [newEp[0].title])), 1800);
      save(); slots = []; amts = []; render();
      const body = fresh_.length === 1
        ? $t(`<div class="big">{0}</div><div class="kind">{1}を発見</div><h2>{2}</h2>`, [items[fresh_[0]].emoji, TYPE_LABEL[items[fresh_[0]].type], items[fresh_[0]].name])
        : $t(`<div class="kind">新発見</div><div class="multi">{0}</div>`, [fresh_.map((o) => `<div><div class="big">${items[o].emoji}</div>${items[o].name}</div>`).join("")]);
      const details = fresh_.map((o) => `<div class="desc"><b>${items[o].name}</b>: ${items[o].desc}</div>${window.HIST ? HIST.cardHtml(o) : ""}${usesHtml(o, true)}${items[o].note ? `<div class="note">${items[o].note}</div>` : ""}`).join("");
      showCard($t(`{0}<div class="story">{1}</div>{2}{3}<div class="note">知識 +{4}</div>`, [body, r.text, whyHtml(r) + (window.LAB3D ? LAB3D.cardHtml(r) : ""), details, gain]), () => {
        if (newEra) toast($t(`新時代へ: {0}`, [ERAS[newEra].name]));
      });
    }, 900);
  }

  // ---- 惜しい判定: 材料の一部が合っているときに、反応の兆しを返す(材料の名前は出さない) ----
  // 兆しは「手がかり」として残る(まだ作っていないものだけ)。種類: short=足りない / extra=余計 / swap=1つ違う
  function nearMiss() {
    const sl = [...new Set(slots)];
    let best = null;
    recipes.forEach((x) => {
      if (x.out.every(has) || x.miss) return;
      if (!x.inp.every(has) || recipeBlocks(x).length) return; // 今の手持ちと設備で、本当に実現できる反応だけが、兆しになる
      const I = new Set(x.inp), common = sl.filter((i) => I.has(i)).length;
      let kind = null, score = 0;
      if (I.size >= 2 && sl.length === I.size && common === I.size - 1 && common >= 1) { kind = "swap"; score = 4; }
      else if (common === I.size && sl.length === I.size + 1) { kind = "extra"; score = 3; }
      else if (common >= 1 && common === sl.length && sl.length === I.size - 1) { kind = "short"; score = 2; }
      if (kind && (!best || score > best.score)) best = { kind, score, r: x };
    });
    if (!best) return null;
    const t = kindOfOut(best.r);
    {
      S.clues = S.clues || [];
      const ck = keyOf(slots);
      S.clues = S.clues.filter((c) => c.ck !== ck);
      S.clues.unshift({ ck, ids: [...slots].sort(), k: best.kind, rk: best.r.key });
      S.clues = S.clues.slice(0, 12);
      save();
    }
    const feel = { mat: $t("かすかに、変化の兆しがある"), tool: $t("何かが組み上がりそうな、手応えがある"), concept: $t("何かが、分かりかけている気がする") }[t];
    if (best.kind === "swap") return feel + $t("。確かに近い。ただ、どれか1つが、違うのかもしれない。");
    if (best.kind === "extra") return feel + $t("。だが、余計なものが邪魔をしているようだ。");
    return feel + $t("。もう一つ、何かが足りない。");
  }
  function kindOfOut(r) { const ts = [...new Set(r.out.filter((o) => !has(o)).map((o) => items[o].type))]; return ts.length === 1 && ts[0] === "tool" ? "tool" : ts.length === 1 && ts[0] === "concept" ? "concept" : "mat"; }

  // ---- 目標: 目標のアイテムに至る道筋のうち、今できる一歩を探す ----
  // 戻り値: {kind:"recipe", r, depth, blocked} | {kind:"tech", t, depth} | {kind:"dist", mix, depth} | null
  const srcIndex = (() => { const m = {}; recipes.forEach((r) => r.out.forEach((o) => (m[o] = m[o] || []).push(r))); return m; })();
  function goalPlan(goal, depth = 0, seen = new Set()) {
    if (depth > 10 || seen.has(goal) || has(goal)) return null;
    seen.add(goal);
    const cands = [];
    (srcIndex[goal] || []).forEach((r) => {
      const gate = DATA.REPLAY_GATES && DATA.REPLAY_GATES[r.key];
      const need = [...r.inp.filter((i) => !has(i)), ...(r.equip || []).filter((e) => !has(e)), ...(gate && !has(gate) ? [gate] : [])];
      cands.push({ kind: "recipe", r, need, cost: need.length * 10 + r.inp.length });
    });
    TECHS.filter((t) => t.grants.includes(goal)).forEach((t) => cands.push({ kind: "tech", t, need: t.req.filter((i) => !has(i)), cost: t.req.filter((i) => !has(i)).length * 10 + 5 }));
    Object.keys(DIST).forEach((mix) => { if (DIST[mix].comps.some((c) => c.out === goal)) cands.push({ kind: "dist", mix, need: [mix, "alembic"].filter((i) => !has(i)), cost: [mix, "alembic"].filter((i) => !has(i)).length * 10 + 3 }); });
    cands.sort((a, b) => a.cost - b.cost);
    for (const c of cands) {
      if (!c.need.length) return Object.assign(c, { depth });
      for (const n of c.need) { const sub = goalPlan(n, depth + 1, new Set(seen)); if (sub) return sub; }
      if (c.kind === "recipe" && c.r.inp.every(has)) return Object.assign(c, { depth, blocked: true }); // 材料はあるが、設備や理論が足りない
    }
    return null;
  }

  // ---- ヒント: 持っている素材・設備・条件に応じて、出し方を変える ----
  // 実験を実行するために足りないものを調べる(名前は出さず、種類だけを返す)
  function recipeBlocks(r) {
    const blocks = [];
    { const g = DATA.REPLAY_GATES && DATA.REPLAY_GATES[r.key]; if (g && !has(g)) blocks.push($t("この実験には、まだ理論の理解が足りないようだ。化学タブの「追体験」で、歴史上の実験を、再現してみよう。")); }
    (r.equip || []).forEach((e) => { if (!has(e)) blocks.push(DATA.EQUIP_WHY[e] || $t("この実験には、まだ持っていない設備が要りそうだ。")); });
    if (r.cond) {
      const [lo, hi] = r.cond.t;
      if (!(lo === 1 && hi === 5)) { let any = false; for (let l = lo; l <= hi; l++) if (tempUnlocked(l)) any = true; if (!any) blocks.push($t("今の設備では届かない温度が必要そうだ。もっと強い熱源を作ろう。")); }
      if (r.cond.sealed === true && !sealUnlocked()) blocks.push($t("空気を断てる容器が要りそうだ。"));
      if (r.cond.fine && !has("mortar")) blocks.push($t("固い材料を細かくすり潰す道具が要りそうだ。"));
    }
    if (r.elec) {
      const list = ownedSrc();
      if (!list.length) blocks.push($t("電気を流す必要がありそうだ。電源になる装置を作ろう。"));
      else {
        const best = Math.max(...list.map((s) => srcInfo(s).level)), maxV = Math.max(...list.map((s) => srcInfo(s).maxV || srcInfo(s).perCell * srcInfo(s).maxCells));
        if (r.elec.v[0] > maxV) blocks.push($t("今の電源では、電圧が足りなそうだ。"));
        else if ((r.elec.cur || 1) > best) blocks.push($t("今の電源では、電流の強さや安定さが足りなそうだ。もっと強力な電源を考えよう。"));
      }
      const okEl = (spec) => !spec || (spec === "inert" ? DATA.INERT.some(has) : spec.some(has));
      if (!okEl(r.elec.an) || !okEl(r.elec.ca)) blocks.push($t("電極に使う素材が足りないようだ。"));
    }
    const ym = DATA.YIELDS && DATA.YIELDS[r.key];
    if (ym && !ym.ambient && !blocks.length) { // 収率の条件(圧力・温度)をまだ満たせない
      const lo = r.cond ? r.cond.t[0] : 1, hi = r.cond ? r.cond.t[1] : 5;
      const okNow = (allP) => { for (let l = lo; l <= hi; l++) { if (!allP && !tempUnlocked(l)) continue; for (const pl of DATA.PRESS_LEVELS) { if (!allP && pl.need && !has(pl.need)) continue; const y = DATA.yieldOf(r.key, TEMP_C[l], pl.p, r.cond && r.cond.sealed === true); if (y && y.y >= y.threshold) return true; } } return false; };
      if (!okNow(false) && okNow(true)) blocks.push($t("今の設備では、この反応を進める圧力や温度が足りなそうだ。もっと強力な装置を考えよう。"));
    }
    return blocks;
  }
  // 足りない材料の種類(名前は出さない)
  function missingKind(id) {
    const it = items[id];
    if (TECHS.some((t) => t.grants.includes(id))) return $t("探索で手に入る素材");
    if (it.type === "tool") return $t("まだ作っていない道具");
    if (it.type === "concept") return $t("まだ得ていない知識");
    if (it.type === "element") return $t("まだ見つけていない元素");
    return $t("別の実験で作る物質");
  }
  function hint() {
    if (S.pt < hintCost()) return;
    const nm = (i) => items[i].emoji + items[i].name;
    let gp = S.goal && !has(S.goal) ? goalPlan(S.goal) : null; // 目標があれば、その道筋の上のヒントだけを出す
    let cands = collect(gp);
    if (!cands.length && gp) { gp = null; cands = collect(null); }
    if (!cands.length) { say($t("今は、思いつく手がかりがない。「技術」から新しい探索を進めたり、手持ちの素材を観察してみよう。")); renderLab(); return; }
    const tier = Math.min(...cands.map((c) => c.tier)), pool = cands.filter((c) => c.tier === tier);
    const c = pool[Math.floor(Math.random() * pool.length)];
    S.pt -= hintCost();
    say(gp ? c.text.replace($t("ヒント: "), $t("🎯目標のヒント: ")) + (gp.depth ? $t(" (目標には、まだ手前の段階が必要なようだ)") : $t(" (目標は、もうすぐだ)")) : c.text);
    save(); render();
    function collect(gp) {
    const cands = []; // {tier, text}
    // 作れるものの種類で、文言を変える(道具・知識・物質)
    const kindOf = (r) => { const ts = [...new Set(r.out.filter((o) => !has(o)).map((o) => items[o].type))]; return ts.length === 1 && ts[0] === "tool" ? "tool" : ts.length === 1 && ts[0] === "concept" ? "concept" : "mat"; };
    const W = { mat: [$t("何かが起きる。"), $t("何かが起きそうだが、今のままでは足りない。"), $t("何かが起きそうだ。")], tool: [$t("何か、道具(装置)が作れそうだ。"), $t("何か、道具(装置)が作れそうだが、今のままでは足りない。"), $t("何か、道具(装置)が作れそうだ。")], concept: [$t("何かが、分かりそうだ。"), $t("何かが、分かりそうだが、今のままでは足りない。"), $t("何かが、分かりそうだ。")] };
    if (gp && gp.kind === "tech") cands.push({ tier: 1, text: $t("ヒント: 「技術」タブに、関係しそうな探索がある。「") + gp.t.name + $t("」") });
    recipes.forEach((r) => {
      if (gp && (gp.kind !== "recipe" || r !== gp.r)) return;
      if (!r.out.some((o) => !has(o))) return; // すでに全部持っている
      if (r.out.every((o) => has(o) || S.seen.includes(o))) { // 以前に発見したが、事故で壊れた器具: 新しい発見ではない。作り直せることだけ、伝える
        const broken = r.out.filter((o) => !has(o) && items[o].type === "tool");
        if (broken.length && r.inp.every((i) => has(i)) && !recipeBlocks(r).length) cands.push({ tier: 2, text: $t("ヒント: 壊れた") + broken.map(nm).join($t("・")) + $t("は、前と同じ材料(") + r.inp.map(nm).join(" + ") + $t(")で、作り直せそうだ。") });
        return;
      }
      const miss = r.inp.filter((i) => !has(i));
      if (miss.length > 1) return;
      const blocks = recipeBlocks(r);
      if (!miss.length && !blocks.length) { // すぐ実行できる
        const hide = Math.floor(Math.random() * r.inp.length);
        cands.push({ tier: 1, text: $t("ヒント: ") + r.inp.map((i, k) => (k === hide ? $t("？") : nm(i))).join(" + ") + $t(" で") + W[kindOf(r)][0] + (r.ratio ? $t("分量にも決まりがありそうだ。") : "") });
      } else if (!miss.length) { // 材料はそろっているが、設備や条件が足りない
        cands.push({ tier: 2, text: $t("ヒント: ") + r.inp.map(nm).join(" + ") + $t(" で") + W[kindOf(r)][1] + blocks[0] });
      } else { // 材料が1つ足りない
        const have_ = r.inp.filter((i) => has(i)).map(nm);
        cands.push({ tier: 3, text: $t("ヒント: ") + (have_.length ? have_.join(" + ") + $t(" に、") : "") + $t("もう1つ、") + missingKind(miss[0]) + $t("を加えると、") + W[kindOf(r)][2] + (blocks.length ? $t("さらに、") + blocks[0] : "") });
      }
    });
    // 蒸留で成分を取り出せる混合物
    Object.keys(DIST).forEach((mix) => {
      if (gp && (gp.kind !== "dist" || mix !== gp.mix)) return;
      if (!has(mix) || !DIST[mix].comps.some((c) => c.out && !has(c.out))) return;
      cands.push(has("alembic") ? { tier: 1, text: $t("ヒント: ") + nm(mix) + $t(" は、蒸留器で温度を上げながら加熱すると、成分が順に分かれて出てくるかもしれない。") }
        : { tier: 3, text: $t("ヒント: ") + nm(mix) + $t(" は、成分に分けられそうだ。液体を蒸気にして冷やす、特別な器具が要りそうだ。") });
    });
    return cands;
    }
  }

  function buyTech(id, byGold) {
    const t = TECHS.find((x) => x.id === id);
    if (!t || S.techs.includes(id)) return;
    if (byGold && window.IND) { // 資金で調達(探検隊・買い付け)
      if (!S.cheat && techState(t) !== "open") return;
      const g = IND.techGold(t);
      if (!S.cheat && !IND.canPay(g)) { toast($t("資金が足りない")); return; }
      if (!S.cheat) IND.pay(g);
      IND.advance(Math.max(7, t.cost * 3)); // 調達には時間がかかる
    } else {
    if (!S.cheat && (techState(t) !== "open" || S.pt < t.cost)) return;
    if (!S.cheat) S.pt -= t.cost;
    }
    S.techs.push(id);
    if (window.JOURNAL) JOURNAL.add(S, { t: "tech", name: t.name, grants: t.grants });
    t.grants.forEach((g) => { if (!has(g)) S.have.push(g); });
    say($t(`研究完了: {0} → {1} を入手`, [t.name, t.grants.map((g) => items[g].name).join($t("、"))]));
    const newEra = checkEra();
    save(); render();
    toast($t(`「{0}」完了`, [t.name]));
    if (newEra) setTimeout(() => toast($t(`新時代へ: {0}`, [ERAS[newEra].name])), 2400);
  }

  // ---- イベント ----
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-hall],[data-id],[data-slot],[data-amt],[data-f],[data-tab],[data-tech],[data-techg],[data-temp],[data-seal],[data-grind],[data-proc],[data-cool],[data-press],[data-dial],[data-still],[data-esrc],[data-evolt],[data-eel],[data-msub],[data-mol],[data-molback],[data-el]");
    if (t) {
      if (t.dataset.amt) { if (busy) return; const [i, dlt] = t.dataset.amt.split(":").map(Number); if (dlt < 0 && amts[i] <= 1) { slots.splice(i, 1); amts.splice(i, 1); } else amts[i] = Math.min(MAX_AMT, amts[i] + dlt); renderLab(); }
      else if (t.dataset.id) addSlot(t.dataset.id);
      else if (t.dataset.slot !== undefined) { if (!busy) { slots.splice(+t.dataset.slot, 1); amts.splice(+t.dataset.slot, 1); renderLab(); } }
      else if (t.dataset.f) { if (chipNoClick) return; filter = t.dataset.f; renderLab(); scrollToInv(); }
      else if (t.dataset.tech) buyTech(t.dataset.tech);
      else if (t.dataset.techg) buyTech(t.dataset.techg, true);
      else if (t.dataset.hall) hallBuy();
      else if (t.dataset.temp) { const l = +t.dataset.temp; if (busy) return; if (tempUnlocked(l)) { temp = l; renderCond(); } else toast($t("今の設備では、この温度は出せない")); }
      else if (t.dataset.seal) { if (busy) return; if (sealUnlocked()) { sealed = !sealed; renderCond(); } else toast($t("空気を断つには、まず容器が必要だ")); }
      else if (t.dataset.msub !== undefined) { molSub = +t.dataset.msub; molSel = null; renderMol(); }
      else if (t.dataset.mol) { molSel = t.dataset.mol; molSub = 0; renderMol(); window.scrollTo(0, 0); }
      else if (t.dataset.molback) { molSel = null; renderMol(); }
      else if (t.dataset.esrc) { if (busy) return; const l = ownedSrc(); if (l.length > 1) { srcSel = l[(l.indexOf(curSrc()) + 1) % l.length]; renderLab(); } }
      else if (t.dataset.evolt) { if (busy) return; const id = curSrc(); if (!id) return; const d = +t.dataset.evolt; if (id === "dynamo") dynV = Math.min(SRC.dynamo.maxV, Math.max(1, dynV + d)); else cells = Math.min(srcInfo(id).maxCells, Math.max(1, cells + d)); renderLab(); }
      else if (t.dataset.eel) { if (busy) return; const l = eAvail(); if (!l.length) return; if (t.dataset.eel === "a") anode = l[(l.indexOf(anodeId()) + 1) % l.length]; else cathode = l[(l.indexOf(cathodeId()) + 1) % l.length]; renderLab(); }
      else if (t.dataset.dial) { if (busy) return; const mix = distillMix(); if (!mix) return; const [lo, hi] = dialRange(mix); dialT = Math.min(hi, Math.max(lo, dialT + (+t.dataset.dial))); renderLab(); }
      else if (t.dataset.still) { if (busy) return; S.still = null; const mix = distillMix(); if (mix) dialT = DIST[mix].start; save(); renderLab(); toast($t("仕込み直した")); }
      else if (t.dataset.press) { if (busy) return; const lv = DATA.PRESS_LEVELS.find((l) => l.p === +t.dataset.press); if (!lv.need || has(lv.need)) { press = lv.p; renderLab(); } else toast($t("まだこの圧力は作れない")); }
      else if (t.dataset.cool) { if (busy) return; const i = +t.dataset.cool; const need = DATA.COOL_NEED[i]; if (!need || has(need)) { cooling = i; renderLab(); } else toast($t("まだこの温度まで冷やせない")); }
      else if (t.dataset.grind) { if (busy) return; if (has("mortar")) { ground = !ground; renderCond(); } else toast($t("細かくするには、すり潰す道具が必要だ")); }
      else if (t.dataset.proc) {
        if (busy) return;
        const k = t.dataset.proc;
        if (k === "vtl") { vtl = (vtl + 1) % 3; if (vtl === 2 && !has("fume_hood")) vtl = 0; }
        else if (k === "ppe") { if (anyPPE()) ppe = !ppe; else toast($t("身につける保護具がまだない")); }
        else if (k === "vent") { if (has("pottery")) vent = !vent; else toast($t("排気管をつなぐには容器が必要だ")); }
        else if (k === "slow") slow = !slow;
        else if (k === "grad") grad = !grad;
        else if (k === "purge") purge = !purge;
        else if (k === "cool") cool = !cool;
        renderLab();
      }
      else if (t.dataset.el) showElement(t.dataset.el);
      else if (t.dataset.tab) {
        document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b === t));
        ["lab", "tech", "table", "mol", "codex", "ind"].forEach((n) => ($("tab-" + n).hidden = n !== t.dataset.tab));
        window.scrollTo(0, 0);
      }
    }
  });
  document.addEventListener("change", (e) => { if (e.target.classList && e.target.classList.contains("en-sel")) updateEN(); });
  $("btnRun").onclick = run;
  $("btnClear").onclick = () => { if (!busy) { slots = []; amts = []; renderLab(); } };
  $("btnHint").onclick = hint;
  $("btnExport").onclick = () => { const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" }); const el = document.createElement("a"); el.href = URL.createObjectURL(blob); el.download = "eod-save.json"; el.click(); toast($t("セーブデータを書き出した")); };
  $("btnCheat").onclick = () => { S.cheat = !S.cheat; save(); render(); toast($t("チートモード ") + (S.cheat ? "ON" : "OFF")); };
  $("btnReset").onclick = () => { if (confirm($t("セーブデータをすべて消去して、最初の状態からやり直しますか?") + String.fromCharCode(10) + $t("(チートモードもOFFに戻ります。音や演出の設定は残ります)"))) { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} location.reload(); } };

  S.maxEra = currentEra(); // 旧セーブの時代表示を、新しい判定に合わせる
  // 画面の移動: タブ、化学タブのサブタブ(名前)、強調する要素の id
  function go(tab, subName, focusId) {
    document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
    ["lab", "tech", "table", "mol", "codex", "ind"].forEach((n) => { const e = $("tab-" + n); if (e) e.hidden = n !== tab; });
    if (tab === "mol" && subName && window.EODX) { const i = EODX.subs.indexOf($t(subName)); if (i >= 0) molSub = i + 3; }
    render();
    setTimeout(() => {
      const e = focusId && document.getElementById(focusId);
      if (e) { e.scrollIntoView({ block: "center" }); e.classList.add("hilite"); setTimeout(() => e.classList.remove("hilite"), 2600); } else window.scrollTo(0, 0);
    }, 60);
  }
  function setGoal(id) { S.goal = id || null; save(); render(); }
  window.EOD = { go, S: () => S, recipes, recipeBlocks, ambient, PH, hallPerk, hallBuy, hintCost, recipeByKey, currentEra, goalPlan, setGoal, TYPE_LABEL, kindOfOut, has, items, order, ptOf, grantConcept, save, render, toast, say, DATA, MolViz, showCard };
  if (window.EODX) EODX.init(window.EOD);
  render();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
})();

;
/* ---- industry.js ---- */
// 産業システム: 資金・時間・工場・人員・市場。game.js の後に読み込む。
(function () {
  const E = window.EOD, D = E && E.DATA;
  if (!D || !D.MARKET) return;
  const $ = (id) => document.getElementById(id);
  const S = () => E.S();
  const items = E.items;
  const nm = (id) => (items[id] ? items[id].name : id);
  const fmt = (n) => (Math.round(n * 10) / 10).toLocaleString("ja-JP");
  const keyOf = (a) => [...a].sort().join("+");
  const recipeOf = (id) => D.RECIPE_ROWS.find((r) => r[1].includes(id));
  const BASIC = new Set(["fire", "water", "earth", "wood", "stone", "air", "steam", "ash", "sand", "seawater", "ice"]);
  let tab = "overview", secFilter = "";

  function st() {
    const s = S();
    if (!s.ind) s.ind = { gold: D.GOLD_START, day: 0, easy: true, plants: {}, staff: {}, shock: {}, paid: {}, report: null, hist: [], earned: 0 };
    const I = s.ind; I.lab = I.lab || 1; I.patents = I.patents || {}; I.itech = I.itech || {}; I.improve = I.improve || {}; I.members = I.members || {}; I.effects = I.effects || []; I.insure = I.insure || 0; I.stock = I.stock || 0; I.rsv = I.rsv || { bal: 0, lv: 0 }; I.log = I.log || [];
    return I;
  }
  const easy = () => st().easy;
  const canPay = (c) => easy() || st().gold >= c;
  const pay = (c) => { if (!easy()) st().gold -= c; };

  // ---- 暦 ----
  const month = () => Math.floor(st().day / D.DAYS_PER_MONTH);
  function dateText() { const d = st().day; return $t(`{0}年目 {1}月 {2}日`, [Math.floor(d / 360) + 1, Math.floor((d % 360) / 30) + 1, (d % 30) + 1]); }

  // ---- 相場 ----
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h % 628) / 100; };
  function secIdx(sec) {
    const v = D.SECTORS[sec].vol;
    return Math.max(0.4, 1 + v * Math.sin(month() * 0.9 + hash(sec)) + (st().shock[sec] || 0));
  }
  const staffN = (r) => st().staff[r] || 0;
  const era = () => Math.min(4, S().maxEra || 1);
  const EC = D.ECON;
  const pressList = () => D.PRESS_LEVELS.filter((l) => !l.need || E.has(l.need)).map((l) => l.p);
  const fx = (k) => D.IND_TECHS.reduce((a, t) => a + (st().itech[t.id] && t.fx[k] ? t.fx[k] : 0), 0);
  const mem = () => Object.keys(st().members).map((id) => D.MEMBERS.find((m) => m.id === id)).filter(Boolean);
  const mfx = (k) => mem().reduce((a, m) => a + (typeof m.fx[k] === "number" ? m.fx[k] : 0), 0);
  const msec = (k, sec) => mem().reduce((a, m) => a + ((m.fx[k] || {})[sec] || 0), 0);
  const effSum = (k) => st().effects.reduce((a, e) => a + (typeof e.fx[k] === "number" ? e.fx[k] : 0), 0);
  const effSec = (k, sec) => st().effects.reduce((a, e) => a + ((e.fx[k] || {})[sec] || 0), 0);
  const stockMit = () => Math.min(0.95, D.STOCK[st().stock].mit + fx("stock"));
  const ctx = () => ({ era: era(), eng: staffN("engineer"), sales: staffN("salesman"), idx: secIdx, press: pressList(),
    know: D.knowFx ? D.knowFx(E.has) : null,
    cap: fx("cap") + mfx("cap") + effSum("cap"), cost: fx("cost") + (D.knowFx ? D.knowFx(E.has).indCost() : 0) - Math.max(0, effSum("cost")) * (1 - stockMit()), yadd: fx("yadd") + mfx("yadd") + (D.knowFx ? D.knowFx(E.has).indYadd() : 0), price: fx("price") + effSum("price"),
    ovh: Math.min(0.8, fx("ovh") + mfx("ovh")), dem: fx("dem") + effSum("dem"), imp: (id) => st().improve[id] || 0, patent: (id) => !!st().patents[id],
    sp: (sec) => msec("sp", sec) + effSec("sp", sec), sc: (sec) => msec("sc", sec) + effSec("sc", sec), sdem: () => 0, pdisc: Math.min(0.8, mfx("pdisc")) });
  const lab = () => D.LAB_LV[st().lab];
  const staffMax = (r) => D.STAFF[r].max + lab().staff;
  const patentLimit = () => lab().patents;
  const demand = (id) => EC.demand(id, era());
  const price = (id) => EC.price(id, ctx());
  const unitCost = (id) => EC.unitCost(id);
  const needs = (id) => EC.needs(id);
  const lack = (id) => needs(id).filter((n) => !E.has(n));
  const kneed = (id) => { const c = D.plantNeeds ? D.plantNeeds(id).find((k) => !E.has(k)) : null; return c || null; }; // 追体験で得る知識が、必要な工場
  const buildCost = (id, lv) => EC.buildCost(id, lv);
  const upkeep = (id, lv) => EC.upkeep(id, lv);
  const capOf = (lv) => EC.cap(lv, ctx());
  const plan = (id, lv) => EC.plan(id, lv, ctx());

  // ---- 月次決算 ----
  function rollEvents(rep, down) {
    const s = st();
    D.EVENTS.filter((e) => e.era <= era()).forEach((e) => {
      if (Math.random() >= e.p) return;
      if (e.type === "effect") {
        const old = s.effects.find((x) => x.id === e.id);
        if (old) old.left = Math.max(old.left, e.months); else s.effects.push({ id: e.id, name: e.name, emoji: e.emoji, left: e.months, fx: e.fx, desc: e.desc });
        rep.events.push($t(`{0}{1}: {2}({3}か月)`, [e.emoji, e.name, e.desc, e.months]));
        return;
      }
      // 災害: 工場に被害
      const ids = Object.keys(s.plants); if (!ids.length) { rep.events.push($t(`{0}{1}があったが、工場がなく、被害はなかった。`, [e.emoji, e.name])); return; }
      const hit = e.scope === "one" ? [ids[Math.floor(Math.random() * ids.length)]] : ids.filter(() => Math.random() < e.scope);
      if (!hit.length) { rep.events.push($t(`{0}{1}があったが、工場は、無事だった。`, [e.emoji, e.name])); return; }
      const red = Math.min(0.9, fx("disaster") + mfx("disaster"));
      let loss = 0; hit.forEach((id) => { loss += Math.round(D.ECON.baseCost(id, s.plants[id]) * e.sev * (1 - red)); down[id] = e.name; });
      const cover = D.INSURANCE[s.insure].cover, paid = Math.round(loss * cover);
      rep.dis += loss - paid; rep.insPaid += paid;
      rep.events.push($t(`{0}{1}: {2}が被災。被害 {3}G{4}。`, [e.emoji, e.name, hit.map(nm).join($t("・")), fmt(loss), paid ? $t(`のうち、保険が {0}G を補償`, [fmt(paid)]) : ""]));
    });
  }
  function settle() {
    const s = st(), rep = { month: month(), lines: [], rev: 0, cost: 0, up: 0, sal: 0, event: "", events: [], pt: 0, dis: 0, insPaid: 0, prem: 0, stk: 0, tax: 0, rsvUse: 0, rsvDep: 0 };
    // 相場の揺れ(ショックは徐々に収まる)
    Object.keys(s.shock).forEach((k) => { s.shock[k] *= 0.6; if (Math.abs(s.shock[k]) < 0.02) delete s.shock[k]; });
    const secs = Object.keys(D.SECTORS);
    if (Math.random() < 0.3) {
      const sec = secs[Math.floor(Math.random() * secs.length)], up = Math.random() < 0.5;
      s.shock[sec] = (up ? 1 : -1) * (0.15 + Math.random() * 0.25);
      rep.event = $t(`{0}{1}の需要が{2}している({3}{4}%)`, [D.SECTORS[sec].emoji, D.SECTORS[sec].name, up ? $t("急増") : $t("冷え込み"), up ? "+" : "−", Math.round(Math.abs(s.shock[sec]) * 100)]);
    }
    const down = {};
    rollEvents(rep, down);
    const c = ctx();
    const sf = Math.min(0.9, fx("safety") + mfx("safety"));
    const safety = 0.03 / (1 + 0.5 * staffN("safety")) * (1 - sf) * (D.knowFx ? D.knowFx(E.has).indAcc() : 1);
    Object.entries(s.plants).forEach(([id, lv]) => {
      if (down[id]) { rep.lines.push({ id, note: $t(`{0}で停止`, [down[id]]), profit: 0 }); return; }
      if (Math.random() < safety) {
        const loss = Math.round(buildCost(id, lv) * 0.3), paid = Math.round(loss * D.INSURANCE[s.insure].cover);
        rep.dis += loss - paid; rep.insPaid += paid; rep.lines.push({ id, note: $t(`事故で停止、修理費 {0}G{1}`, [loss, paid ? $t(`(保険が {0}G を補償)`, [paid]) : ""]), profit: -(loss - paid) }); return;
      }
      const p = D.ECON.plan(id, lv, c);
      rep.rev += p.rev; rep.cost += p.cost; rep.up += p.up;
      rep.lines.push({ id, note: $t(`{0}単位生産、{1}単位販売{2}`, [p.units, p.sold, p.sold < p.out ? $t("(需要不足)") : ""]), profit: p.profit });
    });
    Object.entries(s.staff).forEach(([r, n]) => { rep.sal += n * D.STAFF[r].salary; rep.pt += n * (r === "assistant" ? 1 : r === "scientist" ? 3 : 0); });
    mem().forEach((m) => { rep.sal += m.salary; });
    rep.pt += mfx("ptm");
    rep.ovh = D.ECON.overhead(Object.keys(s.plants).length, c);
    // 保険料・備蓄の保管費
    const base = Object.entries(s.plants).reduce((a, [id, lv]) => a + D.ECON.baseCost(id, lv), 0);
    rep.prem = Math.round(base * D.INSURANCE[s.insure].rate * (1 - Math.min(0.9, fx("premium") + mfx("premium"))));
    rep.stk = D.STOCK[s.stock].up;
    rep.roy = 0; Object.keys(s.patents).forEach((id) => { const r_ = D.ECON.royalty(id, c); rep.roy += r_; rep.lines.push({ id, note: $t("特許のライセンス収入"), profit: r_ }); });
    rep.rev += rep.roy; rep.pt += lab().ptm + (s.proj || 0) * ((D.PROJECTS || {}).ptmEach || 0) + fundPt();
    const pre = rep.rev - rep.cost - rep.up - rep.sal - rep.ovh - rep.dis - rep.prem - rep.stk;
    rep.tax = D.ECON.tax ? D.ECON.tax(pre) : 0; // 法人税(累進)
    const net = pre - rep.tax;
    rep.net = net;
    if (!easy()) {
      let g = net;
      if (net > 0 && D.RESERVE[s.rsv.lv]) { rep.rsvDep = Math.round(net * D.RESERVE[s.rsv.lv]); g -= rep.rsvDep; s.rsv.bal += rep.rsvDep; }
      s.gold += g;
      if (s.gold < 0 && s.rsv.bal > 0) { rep.rsvUse = Math.min(s.rsv.bal, -s.gold); s.gold += rep.rsvUse; s.rsv.bal -= rep.rsvUse; rep.events.push($t(`🛟 予備費 {0}G で、赤字を補った。`, [fmt(rep.rsvUse)])); }
      if (s.gold < 0) { // 資金が尽きたら、人員を1人解雇
        const r = Object.keys(s.staff).find((k) => s.staff[k] > 0), mm = Object.keys(s.members)[0];
        s.gold = Math.max(s.gold, 0);
        if (r) { s.staff[r]--; rep.event += $t(` 資金不足で{0}を1人解雇した。`, [D.STAFF[r].name]); }
        else if (mm) { delete s.members[mm]; rep.event += $t(` 資金不足で、{0}が去った。`, [D.MEMBERS.find((x) => x.id === mm).name]); }
      }
    }
    // 継続中のイベントの残り月数を、減らす
    s.effects.forEach((e) => { e.left--; }); s.effects = s.effects.filter((e) => e.left > 0);
    s.log = [...rep.events.map((t) => ({ m: rep.month, t })), ...s.log].slice(0, 12);
    s.earned += Math.max(0, rep.rev);
    if (rep.pt) S().pt += rep.pt;
    s.report = rep; s.hist = [net, ...s.hist].slice(0, 12);
    E.say($t(`📅 月次決算: 収入 {0}G / 支出 {1}G → {2}{3}G{4}{5}{6}`, [fmt(rep.rev), fmt(rep.cost + rep.up + rep.sal + rep.ovh + rep.dis + rep.prem + rep.stk + rep.tax), net >= 0 ? "+" : "", fmt(net), rep.pt ? $t(` / 研究 +{0}pt`, [rep.pt]) : "", rep.event ? " / " + rep.event : "", rep.events.length ? " / " + rep.events.join(" / ") : ""]));
  }
  function advance(days) {
    const s = st(), before = month();
    s.day += days;
    let n = month() - before;
    while (n-- > 0 && n < 24) settle();
  }

  // ---- 発見による収入(試料の売却・特許) ----
  function onDiscover(ids) {
    const s = st(); let g = 0;
    ids.forEach((id) => { if (s.paid[id] || !D.sellable(id)) return; s.paid[id] = 1; g += Math.round(D.marketOf(id).price * (1 + mfx("disc"))); });
    if (g > 0) { if (!easy()) s.gold += g; s.earned += g; E.say($t(`💰 発見の謝礼(試料の売却・特許): +{0}G`, [fmt(g)])); }
    return g;
  }

  // ---- 操作 ----
  function build(id, lv) {
    const s = st(), cur = s.plants[id] || 0;
    if (lv <= cur || lack(id).length || kneed(id)) return;
    const c = buildCost(id, lv) - (cur ? buildCost(id, cur) : 0);
    if (!canPay(c)) { E.toast($t("資金が足りない")); return; }
    pay(c); s.plants[id] = lv;
    if (window.JOURNAL) JOURNAL.add(S(), { t: "industry", text: $t(`{0}{1}の{2}を{3}した。`, [items[id].emoji, nm(id), D.PLANT_LV[lv].name, cur ? $t("拡張") : $t("建設")]) });
    E.say($t(`🏭 {0}の{1}を{2}した({3})`, [nm(id), D.PLANT_LV[lv].name, cur ? $t("拡張") : $t("建設"), easy() ? $t("無料") : fmt(c) + "G"]));
    E.save(); E.render();
  }
  function hire(role) {
    const s = st(), R = D.STAFF[role];
    if ((s.staff[role] || 0) >= staffMax(role)) return;
    if (!canPay(R.hire)) { E.toast($t("資金が足りない")); return; }
    pay(R.hire); s.staff[role] = (s.staff[role] || 0) + 1;
    E.say($t(`{0} {1}を雇った`, [R.emoji, R.name])); E.save(); E.render();
  }
  function fire(role) { const s = st(); if (s.staff[role] > 0) { s.staff[role]--; E.save(); E.render(); } }
  function labUp() {
    const s = st(), n = s.lab + 1, L = D.LAB_LV[n]; if (!L || (S().maxEra || 1) < L.era) return;
    if (!canPay(L.gold) || S().pt < L.pt) { E.toast($t("資金か知識が足りない")); return; }
    pay(L.gold); S().pt -= L.pt; s.lab = n; if (window.JOURNAL) JOURNAL.add(S(), { t: "industry", text: $t("研究所を、「") + L.name + $t("」に、拡張した。") }); E.say($t("🔬 研究所を「") + L.name + $t("」に拡張した")); E.save(); E.render();
  }
  const techOk = (t) => !st().itech[t.id] && (S().maxEra || 1) >= t.era && (t.req || []).every((q) => st().itech[q]) && (t.need || []).every((q) => E.has(q));
  function itechBuy(id) {
    const t = D.IND_TECHS.find((x) => x.id === id); if (!t || !techOk(t)) return;
    if (!canPay(t.gold) || S().pt < t.pt) { E.toast($t("資金か知識が足りない")); return; }
    pay(t.gold); S().pt -= t.pt; st().itech[id] = 1; if (window.JOURNAL) JOURNAL.add(S(), { t: "industry", text: $t("産業技術「") + t.name + $t("」を、確立した。") }); E.say($t("🏭 産業技術を確立した: ") + t.name); E.save(); E.render();
  }
  function patentBuy(id) {
    const s = st(); if (s.patents[id] || !E.has(id) || !D.sellable(id) || Object.keys(s.patents).length >= patentLimit()) return;
    const c = D.ECON.patentCost(id, ctx());
    if (!canPay(c)) { E.toast($t("資金が足りない")); return; }
    pay(c); s.patents[id] = 1; if (window.JOURNAL) JOURNAL.add(S(), { t: "industry", text: items[id].emoji + nm(id) + $t("の製法特許を、取得した。") }); E.say("📜 " + nm(id) + $t("の製法特許を取得した")); E.save(); E.render();
  }
  const impCost = (id) => { const lv = st().improve[id] || 0; return { gold: Math.round(D.ECON.baseCost(id, 1) * D.IMPROVE.goldMul * (lv + 1) * (1 - Math.min(0.8, mfx("imp")))), pt: D.IMPROVE.ptMul * (lv + 1) * (items[id].era || 1) }; };
  function improve(id) {
    const s = st(), lv = s.improve[id] || 0; if (!s.plants[id] || lv >= D.IMPROVE.max) return;
    const c = impCost(id);
    if (!canPay(c.gold) || S().pt < c.pt) { E.toast($t("資金か知識が足りない")); return; }
    pay(c.gold); S().pt -= c.pt; s.improve[id] = lv + 1; E.say("⚙️ " + nm(id) + $t("の工程を改良した(Lv") + (lv + 1) + ")"); E.save(); E.render();
  }
  // ---- 大型プロジェクト(使い道が尽きたあとの、際限のない使い道) ----
  const projN = () => st().proj || 0;
  const projCost = (k) => Math.round(D.PROJECTS.base * Math.pow(D.PROJECTS.growth, k));
  const projGain = (k) => D.PROJECTS.ptBase + D.PROJECTS.ptStep * (k + 1);
  const projInfo = (k) => { const P = D.PROJECTS, n = P.names[k]; return n ? { emoji: n[0], name: n[1], desc: n[2] } : { emoji: P.generic[0], name: $t(P.generic[1], [k + 1]), desc: P.generic[2] }; };
  const projOpen = () => (S().maxEra || 1) >= D.PROJECTS.minEra && st().lab >= D.PROJECTS.minLab;
  function projBuy() {
    const s = st(), k = projN(); if (easy() || !projOpen()) return;
    const c = projCost(k); if (!canPay(c)) { E.toast($t("資金が足りない")); return; }
    const I = projInfo(k), g = projGain(k);
    pay(c); s.proj = k + 1; S().pt += g;
    if (window.JOURNAL) JOURNAL.add(S(), { t: "industry", text: I.emoji + I.name + $t("を、成し遂げた。") });
    E.say(I.emoji + " " + $t(`大型プロジェクト「{0}」を成し遂げた(知識 +{1}、毎月の知識 +{2})`, [I.name, g, D.PROJECTS.ptmEach])); E.save(); E.render();
  }
  function projects() {
    const k = projN(), I = projInfo(k), c = projCost(k), P = D.PROJECTS;
    let h = $t(`<h3 class="sec">🌍 大型プロジェクト</h3><p class="lead">使い道が尽きても、挑める、世界規模の事業です。順番に1つずつ挑み、費用は、1つ成し遂げるごとに、{0}倍になります。報いは、知識(その場で、そして、毎月 +{1})で、月収は増えません。</p>`, [P.growth, P.ptmEach]);
    if (k) h += `<p class="lead">${$t("成し遂げた事業")}: ${Array.from({ length: Math.min(k, 12) }, (_, i) => projInfo(i).emoji).join("")}${k > 12 ? " …" : ""} (${k})</p>`;
    if (easy()) return h + $t(`<p class="lead"><small class="warn">イージーでは、資金が無尽蔵なので、挑めません(ノーマルのみ)。</small></p>`);
    if (!projOpen()) return h + $t(`<p class="lead"><small class="warn">第{0}期で、研究所を第{1}段階まで拡張すると、挑めます。</small></p>`, [P.minEra, P.minLab]) + $t(`<p class="lead"><small>最初の事業: {0} {1}(費用 {2}G)</small></p>`, [I.emoji, I.name, fmt(c)]);
    return h + $t(`<div class="cx"><div class="e">{0}</div><div><h4>{1} <small>{2}</small></h4><p>{3}</p><p>費用 <b>{4}G</b> ／ 報い: 知識 +{5}、毎月の知識 +{6}</p><button class="{7}" data-ind="proj">{8}</button></div></div>`, [I.emoji, I.name, $t("第{0}の事業", [k + 1]), I.desc, fmt(c), projGain(k), P.ptmEach, canPay(c) ? "primary" : "", $t("挑む")]);
  }
  // ---- 科学基金(使い道の、もう一つの列) ----
  const fundN = () => st().fund || 0;
  const fundPt = () => { const F = D.FUND; return F && fundN() >= F.base ? Math.floor(Math.log2(fundN() / F.base)) : 0; };
  const fundTitle = () => { const T = D.FUND.titles; let t = T[0]; T.forEach((x) => { if (fundN() >= x[0]) t = x; }); return t; };
  const fundOpen = () => (S().maxEra || 1) >= D.FUND.minEra && st().lab >= D.FUND.minLab;
  function fundGive(amt) {
    const s = st(); if (easy() || !fundOpen()) return;
    amt = Math.round(amt); if (amt <= 0 || !canPay(amt)) { E.toast($t("資金が足りない")); return; }
    const before = fundPt(); pay(amt); s.fund = fundN() + amt;
    if (window.JOURNAL) JOURNAL.add(S(), { t: "industry", text: $t("科学基金に寄付した: ") + fmt(amt) + "G" });
    E.say($t(`🏦 科学基金に {0}G を寄付した(元本 {1}G、毎月の知識 +{2})`, [fmt(amt), fmt(s.fund), fundPt()])); if (fundPt() > before) E.toast("🏦 " + $t("毎月の知識 +") + fundPt()); E.save(); E.render();
  }
  function fundCard() {
    const F = D.FUND, n = fundN();
    let h = $t(`<h3 class="sec">🏦 科学基金</h3><p class="lead">好きな額を、寄付できます(取り戻せません)。元本が2倍になるごとに、毎月の知識が+1。段階式のプロジェクトと違い、いくらでも、入れられます。月収は増えません。</p>`);
    if (easy()) return h + $t(`<p class="lead"><small class="warn">イージーでは、資金が無尽蔵なので、寄付できません(ノーマルのみ)。</small></p>`);
    if (!fundOpen()) return h + $t(`<p class="lead"><small class="warn">第{0}期で、研究所を第{1}段階まで拡張すると、寄付できます。</small></p>`, [F.minEra, F.minLab]);
    const t = fundTitle(), nx = F.titles.find((x) => x[0] > n), ptm = fundPt(), nextPt = F.base * Math.pow(2, ptm + 1);
    h += $t(`<div class="cx"><div class="e">🏦</div><div><h4>{0} <small>元本 {1}G</small></h4><p>毎月の知識 +{2}(次の +1 は、元本が {3}G になったとき){4}</p>`, [$t(t[1]), fmt(n), ptm, fmt(nextPt), nx ? $t(` ／ 次の称号「{0}」: 元本 {1}G`, [$t(nx[1]), fmt(nx[0])]) : ""]);
    h += `<div class="ind-row">` + F.steps.map((a) => `<button class="${canPay(a) ? "primary" : ""}" data-ind="fund" data-amt="${a}">+${fmt(a)}G</button>`).join("") + `<button data-ind="fund" data-amt="${Math.floor(st().gold / 2)}">${$t("資金の半分")}</button></div></div></div>`;
    return h;
  }
  // 税と管理費のしくみの説明(概要の画面)
  function taxCard() {
    const s = st(), rep = s.report, T = D.TAX || [], n = Object.keys(s.plants).length, O = D.OVH || {};
    const pre = rep ? Math.max(0, (rep.net || 0) + (rep.tax || 0)) : 0;
    let h = $t(`<div class="why"><b>💴 税と管理費のしくみ</b><p>月の決算で、利益(収入から、原料費・維持費・人件費・管理費・保険料などを引いた額)に、<b>法人税</b>がかかります。利益が大きいほど、税率が上がる(累進)ので、大きな事業ほど、手元に残る割合は、小さくなります。</p>`);
    let prev = 0; const rows = [];
    T.forEach(([lim, r]) => { const last = lim >= 1e11, on = pre > prev && (last || pre <= lim); rows.push(`<tr class="${on ? "on" : ""}"><td>${last ? $t("{0}G を超える分", [fmt(prev)]) : $t("{0}G まで", [fmt(lim)])}</td><td>${Math.round(r * 100)}%</td></tr>`); prev = lim; });
    h += `<table class="taxtb"><tr><th>${$t("月の利益のうち")}</th><th>${$t("税率")}</th></tr>${rows.join("")}</table>`;
    if (rep) h += $t(`<p>前月は、税引き前の利益 <b>{0}G</b> に対して、法人税 <b>{1}G</b>(実質 {2}%)。手元に残ったのは <b>{3}G</b> でした。</p>`, [fmt(pre), fmt(rep.tax || 0), pre ? Math.round((rep.tax || 0) / pre * 100) : 0, fmt(rep.net || 0)]);
    h += $t(`<p>管理費は、工場の数が増えるほど、増えます。<b>{0}か所</b>を超えると、急に重くなります。(いまの工場: {1}か所、管理費の目安 月 {2}G)</p>`, [(O.tail || {}).n || 15, n, fmt(D.ECON.overhead(n, ctx()))]);
    h += $t(`<p class="lead"><small>税は、「ノーマル」の資金にだけ、反映されます。</small></p></div>`);
    return h;
  }
  function wait(days) { advance(days); E.save(); E.render(); }

  // ---- 画面 ----
  const goldText = () => (easy() ? "∞" : fmt(st().gold));
  function pill(id) { return `<span class="pill">${items[id].emoji} ${items[id].name}</span>`; }
  function overview() {
    const s = st(), era = s.__era, rep = s.report;
    let h = $t(`<div class="ind-top"><div class="stat"><small>資金</small><b>{0} G</b></div><div class="stat"><small>日付</small><b>{1}</b></div>`, [goldText(), dateText()]) +
      $t(`<div class="stat"><small>稼働工場</small><b>{0}</b></div>{1}</div>`, [Object.keys(s.plants).length, s.effects.length ? $t(`<div class="stat"><small>続いている出来事</small><b>{0}</b></div>`, [s.effects.map((e) => e.emoji).join("")]) : ""]);
    h += `<div class="ind-row"><button data-ind="mode">${easy() ? $t("🟢 イージー(資金は無尽蔵)") : $t("🔴 ノーマル(資金に限りあり)")}</button>` +
      $t(`<button data-ind="wait" data-d="7">1週間待つ</button><button data-ind="wait" data-d="30">1か月待つ</button><button data-ind="wait" data-d="360">1年待つ</button></div>`);
    h += $t(`<p class="lead">実験は1回ごとに1日かかります。月が変わるたびに、工場の生産と販売、人件費の支払いなどが決算されます。新しい物質を初めて発見すると、試料の売却や特許で謝礼が入ります。</p>`);
    if (rep) {
      h += $t(`<div class="why"><b>📅 前月の決算</b><p>収入 {0}G{1} ／ 原料費 {2}G ／ 維持費 {3}G ／ 人件費 {4}G ／ 管理費 {5}G{6}{7}{8} ⇒ <b>{9}{10}G</b>{11}</p>`, [fmt(rep.rev), rep.roy ? $t(`(うち特許 {0}G)`, [fmt(rep.roy)]) : "", fmt(rep.cost), fmt(rep.up), fmt(rep.sal), fmt(rep.ovh || 0), rep.dis ? $t(` ／ 災害・事故 {0}G`, [fmt(rep.dis)]) : "", rep.prem ? $t(` ／ 保険料 {0}G`, [fmt(rep.prem)]) : "", (rep.stk ? $t(` ／ 保管費 {0}G`, [fmt(rep.stk)]) : "") + (rep.tax ? $t(` ／ 法人税 {0}G`, [fmt(rep.tax)]) : ""), rep.net >= 0 ? "+" : "", fmt(rep.net), rep.pt ? $t(` ／ 研究 +{0}pt`, [rep.pt]) : ""]) +
        (rep.event ? `<p>📰 ${rep.event}</p>` : "") + ((rep.events || []).map((t) => `<p>📰 ${t}</p>`).join("")) +
        (rep.lines.length ? `<ul>${rep.lines.map((l) => `<li>${items[l.id].emoji}${nm(l.id)}: ${l.note} (${l.profit >= 0 ? "+" : ""}${fmt(l.profit)}G)</li>`).join("")}</ul>` : "") + `</div>`;
    }
    return h + taxCard();
  }
  function market() {
    const have = S().have.filter((id) => D.sellable(id));
    const secs = Object.entries(D.SECTORS);
    let h = `<div class="ind-row">` + [["", $t("すべて")]].concat(secs.map(([k, v]) => [k, v.emoji + v.name])).map(([k, n]) => `<button class="${secFilter === k ? "on" : ""}" data-ind="sec" data-k="${k}">${n}</button>`).join("") + `</div>`;
    h += `<div class="idx">` + secs.map(([k, v]) => { const x = secIdx(k); return `<span class="chip ${x >= 1.05 ? "ok" : x <= 0.95 ? "warn" : ""}">${v.emoji}${v.name} ×${x.toFixed(2)}</span>`; }).join("") + `</div>`;
    const list = have.filter((id) => !secFilter || D.marketOf(id).sec === secFilter).sort((a, b) => price(b) - price(a));
    h += $t(`<p class="lead">発見済みの品目の相場です(単価は、業界の景気と営業担当で変わります)。工場を建てると、毎月自動で生産して販売します。</p>`);
    h += list.map((id) => {
      const m = D.marketOf(id), lv = st().plants[id] || 0, lk = lack(id), r = recipeOf(id);
      const margin = price(id) - unitCost(id), yi = EC.yieldInfo(id, ctx());
      let b = "";
      if (demand(id) <= 0) b = $t(`<small class="warn">この時代には、需要がありません</small>`);
      else if (lv < 3) {
        const nx = lv + 1, c = buildCost(id, nx) - (lv ? buildCost(id, lv) : 0), p = plan(id, nx);
        b = lk.length ? $t(`<small class="warn">必要な設備: {0}</small>`, [lk.map(nm).join($t("・"))]) : kneed(id) ? $t(`<small class="warn">必要な知識: {0}(化学タブの「追体験」で得る)</small>`, [nm(kneed(id))]) :
          $t(`<button class="{0}" data-ind="build" data-rid="{1}" data-lv="{2}">{3}: {4} ({5}) 月益 見込 {6}{7}G</button>`, [canPay(c) ? "primary" : "", id, nx, lv ? $t("拡張") : $t("建設"), D.PLANT_LV[nx].name, easy() ? $t("無料") : fmt(c) + "G", p.profit >= 0 ? "+" : "", fmt(p.profit)]);
      }
      return `<div class="cx"><div class="e">${items[id].emoji}</div><div><h4>${nm(id)} <small>${D.SECTORS[m.sec].name}${m.auto ? $t("(標準価格)") : ""}</small></h4>` +
        $t(`<p>単価 <b>{0}G</b> ／ 製造原価 {1}G ／ 月の需要 {2}単位{3} ／ {4}</p>`, [fmt(price(id)), fmt(unitCost(id)), demand(id), D.demandMul(id, m.sec, era()) > 1.4 ? " 📈" : D.demandMul(id, m.sec, era()) < 0.6 ? " 📉" : "", margin > 0 ? $t("利益あり") : $t('<span class="warn">赤字</span>')]) +
        `${(() => { const u = D.usesFor(id, era()); return u ? $t(`<p class="use">🏭 第{0}期の用途: {1}</p>`, [era(), u.now]) : ""; })()}${yi ? $t(`<p class="how">⚗️ 工業収率(平衡・反応速度): 1回あたり {0}% → 未反応分を循環して、実効 {1}%(最適: {2}℃・{3}気圧){4}</p>`, [(yi.y * 100).toFixed(0), (yi.yf * 100).toFixed(0), yi.temp, yi.press, yi.low ? $t(" <span class=\"warn\">圧力・温度の装置が足りず、収率が低い</span>") : ""]) : ""}<p class="how">${r ? $t("工業的製法: 実験室の配合(") + r[0].map(nm).join("+") + $t(")を大規模化") : $t("採掘・採取・蒸留などで調達")}${lv ? $t(` ／ <b>現在: {0}</b>`, [D.PLANT_LV[lv].name]) : ""}</p>${b}</div></div>`;
    }).join("") || $t('<p class="lead">売れる品目がまだありません。</p>');
    return h;
  }
  function invest() {
    const s = st(), era_ = era(), nx = D.LAB_LV[s.lab + 1], L = lab();
    let h = $t(`<div class="ind-top"><div class="stat"><small>研究所</small><b>{0}</b></div><div class="stat"><small>特許</small><b>{1}/{2}</b></div><div class="stat"><small>産業技術</small><b>{3}/{4}</b></div></div>`, [L.name, Object.keys(s.patents).length, patentLimit(), Object.keys(s.itech).length, D.IND_TECHS.length]);
    h += $t(`<h3 class="sec">🔬 研究所</h3><div class="cx"><div class="e">🏛️</div><div><h4>{0} <small>毎月の知識 +{1}・人員の上限 +{2}・特許 {3}件まで</small></h4><p>{4}</p>`, [L.name, L.ptm, L.staff, L.patents, L.desc]) +
      (nx ? (era_ < nx.era ? $t(`<small class="warn">第{0}期から拡張できます</small>`, [nx.era]) : $t(`<button class="{0}" data-ind="lab">「{1}」に拡張 ({2}・知識{3}pt)</button><p class="how">{4}</p>`, [canPay(nx.gold) && S().pt >= nx.pt ? "primary" : "", nx.name, easy() ? $t("無料") : fmt(nx.gold) + "G", nx.pt, nx.desc])) : $t("<small>最大の規模です</small>")) + `</div></div>`;
    { const fx_ = (D.KNOW_FX || []).filter((k) => k.ind), on = fx_.filter((k) => k.need.every((x) => E.has(x))), K = D.knowFx(E.has);
      h += $t(`<h3 class="sec">🧠 知識の効果(工場) {0}/{1}</h3><p class="lead">理解した知識は、工場にも効きます。合計: 原料費 −{2}%・歩留まり +{3}%・事故率 −{4}%。さらに、収率で決まる反応の歩留まりも、上がります。</p>`, [on.length, fx_.length, Math.round(K.indCost() * 100), Math.round(K.indYadd() * 100), Math.round((1 - K.indAcc()) * 100)]) +
        fx_.map((k) => { const ok = k.need.every((x) => E.has(x)); return `<div class="cx ${ok ? "" : "unk2"}"><div class="e">${k.emoji}</div><div><h4>${k.name} <small>${ok ? $t("有効") : $t("未習得")}</small></h4><p>${D.knowIndText(k)}</p></div></div>`; }).join(""); }
    h += $t(`<h3 class="sec">🏭 産業技術(工程の改良の研究)</h3><p class="lead">工場全体の効率を上げる研究です。資金と知識ポイントを使います。</p>`);
    h += D.IND_TECHS.map((t) => {
      const done = s.itech[t.id], locked = era_ < t.era, reqNg = (t.req || []).filter((q) => !s.itech[q]);
      return $t(`<div class="cx {0}"><div class="e">{1}</div><div><h4>{2} <small>第{3}期</small></h4><p>{4}</p>`, [locked ? "unk2" : "", done ? "✅" : "⚙️", t.name, t.era, t.desc]) +
        (done ? $t("<small>確立済み</small>") : locked ? $t(`<small class="warn">第{0}期から研究できます</small>`, [t.era]) : (t.need || []).some((q) => !E.has(q)) ? $t(`<small class="warn">必要な知識: {0}(化学タブの「追体験」で得る)</small>`, [(t.need || []).filter((q) => !E.has(q)).map(nm).join($t("・"))]) : reqNg.length ? $t(`<small class="warn">先に必要: {0}</small>`, [reqNg.map((q) => D.IND_TECHS.find((x) => x.id === q).name).join($t("・"))]) : $t(`<button class="{0}" data-ind="itech" data-rid="{1}">研究する ({2}・知識{3}pt)</button>`, [canPay(t.gold) && S().pt >= t.pt ? "primary" : "", t.id, easy() ? $t("無料") : fmt(t.gold) + "G", t.pt])) + `</div></div>`;
    }).join("");
    const cand = S().have.filter((id) => D.sellable(id) && D.demandMul(id, D.marketOf(id).sec, era_) > 0 && !s.patents[id]).sort((a, b) => D.ECON.royalty(b, ctx()) - D.ECON.royalty(a, ctx())).slice(0, 30);
    h += $t(`<h3 class="sec">📜 特許</h3><p class="lead">{0}</p>`, [D.PATENT.desc]);
    h += Object.keys(s.patents).map((id) => $t(`<div class="cx"><div class="e">{0}</div><div><h4>{1} <small>取得済み</small></h4><p>ライセンス収入 月 <b>{2}G</b></p></div></div>`, [items[id].emoji, nm(id), fmt(D.ECON.royalty(id, ctx()))])).join("");
    h += cand.map((id) => {
      const c = D.ECON.patentCost(id, ctx()), full = Object.keys(s.patents).length >= patentLimit();
      return $t(`<div class="cx"><div class="e">{0}</div><div><h4>{1} <small>{2}</small></h4><p>ライセンス収入 見込 月 {3}G</p>{4}</div></div>`, [items[id].emoji, nm(id), D.SECTORS[D.marketOf(id).sec].name, fmt(D.ECON.royalty(id, Object.assign(ctx(), { patent: () => true }))), full ? $t('<small class="warn">特許の枠がいっぱい(研究所を拡張)</small>') : $t(`<button class="{0}" data-ind="patent" data-rid="{1}">特許を取得 ({2})</button>`, [canPay(c) ? "primary" : "", id, easy() ? $t("無料") : fmt(c) + "G"])]);
    }).join("");
    return h + projects() + fundCard();
  }
  // ---- 研究員(専門分野)と、備え ----
  function memberHire(id) {
    const s = st(), m = D.MEMBERS.find((x) => x.id === id); if (!m || s.members[id]) return;
    if (Object.keys(s.members).length >= D.MEMBER_SLOTS[s.lab]) { E.toast($t("研究所の枠がいっぱい")); return; }
    if ((S().maxEra || 1) < m.era || (m.need && !E.has(m.need))) return;
    if (!canPay(m.gold) || S().pt < m.pt) { E.toast($t("資金か知識が足りない")); return; }
    pay(m.gold); S().pt -= m.pt; s.members[id] = 1; if (window.JOURNAL) JOURNAL.add(S(), { t: "industry", text: m.emoji + m.name + $t("を、研究所に迎えた。") }); E.say($t(`{0} {1}を、研究所に迎えた`, [m.emoji, m.name])); E.save(); E.render();
  }
  function memberFire(id) { const s = st(); if (s.members[id]) { delete s.members[id]; E.save(); E.render(); } }
  function setInsure(lv) { const s = st(), I = D.INSURANCE[lv]; if (!I || (I.era && (S().maxEra || 1) < I.era)) return; s.insure = lv; E.say($t("🛡️ 保険を「") + I.name + $t("」にした")); E.save(); E.render(); }
  function setStock(lv) {
    const s = st(), T = D.STOCK[lv]; if (!T || (T.era && (S().maxEra || 1) < T.era)) return;
    if (lv > s.stock) { const c = T.gold - D.STOCK[s.stock].gold; if (!canPay(c)) { E.toast($t("資金が足りない")); return; } pay(c); }
    s.stock = lv; E.say($t("📦 備蓄を「") + T.name + $t("」にした")); E.save(); E.render();
  }
  function setReserve(lv) { st().rsv.lv = lv; E.save(); E.render(); }
  function members() {
    const s = st(), slots = D.MEMBER_SLOTS[s.lab], n = Object.keys(s.members).length, era_ = era();
    let h = $t(`<p class="lead">研究所に迎える、専門家です。それぞれ、専門分野に応じた、固有の能力をもちます(枠: {0}/{1}・研究所を拡張すると、枠が増えます)。</p>`, [n, slots]);
    h += D.MEMBERS.map((m) => {
      const have = s.members[m.id], locked = era_ < m.era || (m.need && !E.has(m.need));
      return $t(`<div class="cx {0}"><div class="e">{1}</div><div><h4>{2} <small>{3}・第{4}期{5} ／ 給料 {6}G/月</small></h4><p>{7}</p>`, [locked ? "unk2" : "", m.emoji, m.name, m.field, m.era, m.need ? "・" + nm(m.need) + $t("が必要") : "", m.salary, m.desc]) +
        (have ? $t(`<small>在籍中</small> <button data-ind="mfire" data-rid="{0}">去ってもらう</button>`, [m.id]) : locked ? $t(`<small class="warn">{0}迎えられます</small>`, [era_ < m.era ? $t("第") + m.era + $t("期から") : nm(m.need) + $t("を発見すると")]) : $t(`<button class="{0}" data-ind="mhire" data-rid="{1}" {2}>迎える ({3}・知識{4}pt)</button>`, [canPay(m.gold) && S().pt >= m.pt && n < slots ? "primary" : "", m.id, n >= slots ? "disabled" : "", easy() ? $t("無料") : fmt(m.gold) + "G", m.pt])) + `</div></div>`;
    }).join("");
    return h;
  }
  function risk() {
    const s = st(), era_ = era(), base = Object.entries(s.plants).reduce((a, [id, lv]) => a + D.ECON.baseCost(id, lv), 0);
    const premMul = 1 - Math.min(0.9, fx("premium") + mfx("premium"));
    let h = $t(`<p class="lead">災害や不況は、突然、やってきます。保険・備蓄・予備費で備えましょう(イージーでは、お金は減りませんが、停止や、需要の変化は起こります)。</p>`);
    if (s.effects.length) h += $t(`<div class="why"><b>⚠️ いま、続いている出来事</b><ul>{0}</ul></div>`, [s.effects.map((e) => $t(`<li>{0}{1}(あと{2}か月): {3}</li>`, [e.emoji, e.name, e.left, e.desc])).join("")]);
    h += $t(`<h3 class="sec">🛡️ 保険</h3><div class="ind-row">`) + D.INSURANCE.map((I, i) => { const lk = I.era && era_ < I.era; return `<button class="${s.insure === i ? "on" : ""}" data-ind="insure" data-lv="${i}" ${lk ? "disabled" : ""}>${I.name}${i ? $t(` (補償{0}%・月 {1}G)`, [Math.round(I.cover * 100), fmt(base * I.rate * premMul)]) : ""}${lk ? $t(" 🔒第") + I.era + $t("期") : ""}</button>`; }).join("") + `</div>`;
    h += $t(`<h3 class="sec">📦 原料の備蓄</h3><div class="ind-row">`) + D.STOCK.map((T, i) => { const lk = T.era && era_ < T.era; return `<button class="${s.stock === i ? "on" : ""}" data-ind="stock" data-lv="${i}" ${lk ? "disabled" : ""}>${T.name}${i ? $t(` (高騰を{0}%抑える・{1}・保管費 月{2}G)`, [Math.round(T.mit * 100), easy() ? $t("無料") : fmt(T.gold) + "G", T.up]) : ""}${lk ? $t(" 🔒第") + T.era + $t("期") : ""}</button>`; }).join("") + `</div>`;
    h += $t(`<h3 class="sec">🛟 予備費</h3><p class="lead">黒字の月に、利益の一部を、積み立てます。赤字で資金が尽きたときに、使います。(積立額: <b>{0}G</b>)</p><div class="ind-row">`, [fmt(s.rsv.bal)]) + D.RESERVE.map((r, i) => `<button class="${s.rsv.lv === i ? "on" : ""}" data-ind="reserve" data-lv="${i}">${i ? $t("利益の") + Math.round(r * 100) + $t("%を積み立てる") : $t("積み立てない")}</button>`).join("") + `</div>`;
    h += $t(`<h3 class="sec">📰 起こりうる出来事(この時代)</h3><table><tr><th>出来事</th><th>確率(月)</th><th>内容</th></tr>{0}</table>`, [D.EVENTS.filter((e) => e.era <= era_).map((e) => `<tr><td>${e.emoji}${e.name}</td><td>${(e.p * 100).toFixed(1)}%</td><td class="eq">${e.desc}</td></tr>`).join("")]);
    if (s.log.length) h += $t(`<h3 class="sec">📜 最近の出来事</h3><ul>{0}</ul>`, [s.log.map((l) => `<li>${l.t}</li>`).join("")]);
    return h;
  }
  function plants() {
    const s = st(), ids = Object.keys(s.plants);
    if (!ids.length) return $t('<p class="lead">まだ工場がありません。「市場」から、発見した物質の工場を建てましょう。</p>');
    return ids.map((id) => {
      const lv = s.plants[id], p = plan(id, lv);
      return $t(`<div class="cx"><div class="e">{0}</div><div><h4>{1} <small>{2}</small></h4><p>月産 {3}単位 / 販売 {4}単位 / 収入 {5}G / 原料 {6}G / 維持 {7}G ⇒ <b>{8}{9}G</b></p>{10}</div></div>`, [items[id].emoji, nm(id), D.PLANT_LV[lv].name, p.units, p.sold, fmt(p.rev), fmt(p.cost), fmt(p.up), p.profit >= 0 ? "+" : "", fmt(p.profit), (() => { const il = s.improve[id] || 0, c = impCost(id); return il >= D.IMPROVE.max ? $t(`<small>工程の改良 Lv{0}(最大)</small>`, [il]) : $t(`<small>工程の改良 Lv{0}/{1}</small> <button class="{2}" data-ind="improve" data-rid="{3}">改良する ({4}・知識{5}pt) 原料費−8%・歩留まり+3%</button>`, [il, D.IMPROVE.max, canPay(c.gold) && S().pt >= c.pt ? "primary" : "", id, easy() ? $t("無料") : fmt(c.gold) + "G", c.pt]); })()]);
    }).join("");
  }
  function staff() {
    const era = S().maxEra || 1;
    return $t(`<p class="lead">人を雇うと、毎月、給料がかかります(イージーでは無料)。</p>`) + Object.entries(D.STAFF).map(([k, R]) => {
      const n = staffN(k), locked = era < R.era;
      return $t(`<div class="cx {0}"><div class="e">{1}</div><div><h4>{2} <small>{3}/{4}人 ／ 給料 {5}G/月 ／ 雇用 {6}G</small></h4><p>{7}</p>`, [locked ? "unk2" : "", R.emoji, R.name, n, staffMax(k), R.salary, R.hire, R.desc]) +
        (locked ? $t(`<small class="warn">第{0}期から雇えます</small>`, [R.era]) : $t(`<button class="{0}" data-ind="hire" data-r="{1}" {2}>雇う</button> <button data-ind="fire" data-r="{3}" {4}>解雇</button>`, [canPay(R.hire) && n < staffMax(k) ? "primary" : "", k, n >= staffMax(k) ? "disabled" : "", k, n ? "" : "disabled"])) + `</div></div>`;
    }).join("");
  }
  function render() {
    const el = $("indBody"); if (!el) return;
    const s = st();
    const chip = $("goldChip"); if (chip) chip.textContent = goldText();
    const tabs = [["overview", $t("概要")], ["market", $t("市場・工場建設")], ["plants", $t("稼働中の工場")], ["staff", $t("人員")], ["invest", $t("研究・投資")], ["members", $t("研究員")], ["risk", $t("備え")]];
    el.innerHTML = `<div class="chips msub">${tabs.map(([k, n]) => `<button data-ind="tab" data-k="${k}" class="${tab === k ? "on" : ""}">${n}</button>`).join("")}</div>` + { overview, market, plants, staff, invest, members, risk }[tab]();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-ind]"); if (!t) return;
    const a = t.dataset.ind;
    if (a === "tab") { tab = t.dataset.k; render(); }
    else if (a === "sec") { secFilter = t.dataset.k; render(); }
    else if (a === "mode") { const s = st(); if (!s.easy || confirm($t("ノーマルにすると、資金が限られます(現在の資金: ") + fmt(s.gold) + $t("G)。切り替えますか?"))) { s.easy = !s.easy; E.save(); E.render(); } }
    else if (a === "wait") wait(+t.dataset.d);
    else if (a === "build") build(t.dataset.rid, +t.dataset.lv);
    else if (a === "hire") hire(t.dataset.r);
    else if (a === "fire") fire(t.dataset.r);
    else if (a === "lab") labUp();
    else if (a === "itech") itechBuy(t.dataset.rid);
    else if (a === "patent") patentBuy(t.dataset.rid);
    else if (a === "proj") projBuy();
    else if (a === "fund") fundGive(+t.dataset.amt);
    else if (a === "improve") improve(t.dataset.rid);
    else if (a === "mhire") memberHire(t.dataset.rid);
    else if (a === "mfire") memberFire(t.dataset.rid);
    else if (a === "insure") setInsure(+t.dataset.lv);
    else if (a === "stock") setStock(+t.dataset.lv);
    else if (a === "reserve") setReserve(+t.dataset.lv);
  });

  // ---- 資金で技術(調達)を実行 ----
  const techGold = (t) => t.cost * 25;
  const reward = (g) => { if (!easy()) st().gold += g; st().earned += g; }; // 依頼の報酬
  // 時代の移行の助成金(ノーマルのみ・各時代で1度だけ): 資金が少ないまま、新しい時代に入ったとき、最初の手頃な工場を建てられる額まで、補う
  function onEra(era) {
    if (easy()) return;
    const s = st(), floor = (D.ERA_AID || [])[era] || 0; if (!floor) return;
    s.aid = s.aid || {}; if (s.aid[era]) return;
    s.aid[era] = 1;
    if (s.gold >= floor) return;
    const g = Math.round(floor - s.gold); s.gold += g; s.earned += g;
    if (window.JOURNAL) JOURNAL.add(S(), { t: "industry", text: $t("産業振興の助成金を受けた: ") + fmt(g) + "G" });
    E.say($t(`🏛️ 産業振興の助成金: +{0}G(第{1}期への移行を、国が後押しした)`, [fmt(g), era])); E.toast("🏛️ +" + fmt(g) + "G"); E.save();
  }
  window.IND = { onEra, reward, day: () => st().day, plan, unitCost, buildCost, price, lack, advance, onDiscover, render, easy, canPay, pay, techGold, goldText, date: dateText };
  render();
})();

;
/* ---- observe.js ---- */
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

;
/* ---- motive.js ---- */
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

    // ---- 錬金術から、近代化学へ ----
    ["gunpowder", "accident", "中国の錬金術師(9世紀ごろ)", "不老不死の薬を求めて、いろいろな粉を混ぜて熱していた者たちが、火傷や火事に見舞われたという。硝石と、黄色い石と、炭を、火のそばで合わせたら?", ["saltpeter", "sulfur", "charcoal"],
      "9世紀ごろの中国の道教の書に、これらを混ぜる危険への警告がある。薬を求めた実験の副産物が、世界の戦争を変えた。正確な発明者と年代は、はっきりしない。"],
    ["nitric", "intent", "中世の錬金術師(『偽ゲーベル』の名で伝わる、13世紀ごろ)", "硝石は、強い酸の油(硫酸)に出会うと、別の強い酸の気配を見せるという。金属を、さらによく溶かす『水』を、作れないか?", ["saltpeter", "sulfuric", "alembic"],
      "硝酸は、13世紀ごろの錬金術書に現れ、『強水』と呼ばれた。金と銀を分ける作業(試金)に、使われた。"],
    ["aqua_regia", "intent", "錬金術師", "金は、どんな酸にも溶けない。それでも『金属の王』を溶かす液体は、きっとあるはずだ。強い酸を、二つ合わせたら?", ["nitric", "hcl"],
      "硝酸と塩酸を混ぜると、金を溶かす王水になる。錬金術師は、金を溶かして、その『素』を取り出そうとした。成立の年代には、諸説がある。"],
    ["noble", "obs", "錬金術師", "金は、硝酸にも、塩酸にも溶けなかった。二つを合わせたときだけ、溶けた。金の『溶けにくさ』は、何を意味するのだろう?", ["aqua_regia", "gold"],
      "物質には、反応しやすいものと、しにくいものがある(のちの、イオン化傾向)。金や白金は、反応しにくく、貴金属と呼ばれる。"],
    ["ammonia", "obs", "古代〜中世の人々", "尿を置いておくと、鼻を刺すにおいがする。灰汁と混ぜると、においはさらに強くなる。この『におい』は、何者だろう?", ["urine", "lye"],
      "刺激臭の正体は、アンモニアだ。気体として取り出したのは、1774年のプリーストリーだ。肥料や火薬、のちの化学工業の、重要な原料になる。"],
    ["zinc", "intent", "ヨーロッパの化学者たち(マルクグラーフは、1746年)", "亜鉛華と呼ばれる白い粉は、昔から軟膏に使われてきた。この白い粉の中にも、金属が隠れていないだろうか?", ["zinc_oxide", "charcoal"],
      "亜鉛は、インドで、はるか昔から製錬されていた。ヨーロッパでは、マルクグラーフが1746年に、炭と熱して分離する方法を示した。亜鉛は、熱で蒸気になりやすく、空気を断たないと、すぐ燃えてしまう。"],
    ["hydrogen", "obs", "ヘンリー・キャベンディッシュ(1766年)", "金属を、酸に入れると、泡が出る。この泡は、いったい何者か? 火を近づけたら?", ["zinc", "sulfuric"],
      "キャベンディッシュは、これを『燃える空気』と呼んだ。空気よりずっと軽く、火をつけると燃える。のちに、ラヴォアジエが、『水を作るもの(水素)』と名づけた。"],
    ["co2", "obs", "ジョゼフ・ブラック(1750年代)", "石灰を水に溶かした、澄んだ水に息を吹き込むと、白く濁る。炭が燃えて、逃げていった空気にも、同じ性質はあるだろうか?", ["lime", "charcoal"],
      "ブラックは、これを『固定空気』と呼んだ。石灰水を濁らせる性質は、今も、二酸化炭素を確かめる方法として使われている。空気は、一種類ではなかった。"],
    ["hgo", "intent", "アントワーヌ・ラヴォアジエ(1770年代)", "水銀を、空気のある容器の中で、長く熱し続けたら、金属のままだろうか? そのとき、空気の側に、変化はないだろうか?", ["mercury"],
      "ラヴォアジエは、水銀を密閉容器で十数日熱し、表面に赤い粉ができ、空気の一部(約5分の1)が減ることを確かめた。燃焼は、空気の一部との結びつきだ、という発想の出発点になった。"],
    ["oxygen", "intent", "ジョゼフ・プリーストリー(1774年)・シェーレ", "水銀を空気中で熱してできた赤い粉は、もっと強く熱したら、元の銀色に戻るのだろうか? そのとき、何か出てこないか?", ["hgo"],
      "プリーストリーは、レンズで日光を集めて赤い粉を熱し、出てきた気体の中で、ろうそくがまぶしく燃えるのを見た。彼は『脱フロギストン空気』と呼んだ。この気体の意味を、燃焼の理論に結びつけたのは、ラヴォアジエだ。"],
    ["combustion", "intent", "アントワーヌ・ラヴォアジエ(1770年代)", "炭は、なぜ燃えるのだろう? 空気のうち、燃えるのに必要なのは、どの部分で、燃えたあと、その部分はどこへ行くのか?", ["oxygen", "charcoal"],
      "ラヴォアジエは、燃焼は、物質が酸素と結びつくことだと示した。それまでの、燃える物はフロギストンを出す、という説に代わり、化学を、量で考える科学に変えた。"],
    ["water_compound", "intent", "キャベンディッシュ(1781年ごろ)・ラヴォアジエ", "『燃える空気』を、酸素と合わせて燃やしたら、あとには、何が残るだろう? 容器の内側が、濡れるのはなぜか?", ["hydrogen", "oxygen"],
      "容器の内側についた露は、水だった。水は、元素ではなく、水素と酸素の化合物だった。2000年以上続いた『水は元素』という見方が、ここで、覆った。"],
    ["conservation", "intent", "アントワーヌ・ラヴォアジエ(1770年代)", "物が燃えたり、変わったりしても、関わった物の全体の重さは、変わらないのではないか? 容器を密閉して、天秤で量ってみよう。", ["balance", "hgo"],
      "ラヴォアジエは、反応の前後で、全体の質量が変わらないことを、精密な天秤で示した(質量保存の法則)。『消えた』ように見えるものは、気体として逃げただけだった。"],
    ["atom", "intent", "ジョン・ドルトン(1803〜1808年ごろ)", "物質は、いつも決まった重さの比で、結びつく。なぜ、決まっているのだろう? 目に見えない、最小の粒があるのではないか?", ["conservation", "water_compound"],
      "ドルトンは、元素ごとに、決まった重さの原子があると考えた(原子説)。定比例の法則と、質量保存の法則を、一つに説明する考えだった。"],
    ["battery", "accident", "ガルヴァーニとボルタ(1790年代)", "カエルの脚が、二種類の金属に触れて、ぴくぴく動いた。電気は、生き物の中だけでなく、金属どうしでも生まれるのではないか?", ["copper", "zinc", "salt"],
      "ガルヴァーニは『動物電気』を唱え、ボルタは、原因は金属の接触だと反論した。この論争のなかで、ボルタは、1800年に電堆(電池)を発明した。"],
    ["electrolysis", "intent", "ニコルソンとカーライル(1800年)", "電池の導線を、水に入れたら、両方から泡が出た。電気は、物質を、別のものに分けられるのだろうか?", ["battery", "water"],
      "電池が発明された、ほんの数週間後に、水の電気分解が行われた。電気で物質を分解できるという発見は、新しい元素の発見ラッシュに、つながった。"],
    ["sodium", "intent", "ハンフリー・デービー(1807年)", "電気は、水を分けた。ならば、塩や灰汁のように、火でも分解できなかった頑固な物質も、電気なら分けられるのではないか?", ["salt", "battery"],
      "デービーは、はじめ水溶液で試して失敗し、融かした物に電気を流して成功した。1807年に、カリウムとナトリウムを、相次いで得た。電気が、化学の新しい道具になった。"],
    ["urea", "accident", "フリードリヒ・ヴェーラー(1828年)", "アンモニウムの塩を、作ろうとして、熱した。できたものは、尿に含まれる成分と、同じ白い結晶だった。生き物の体なしに、作れてしまったのか?", ["ammonia", "co2"],
      "ヴェーラーは、無機物から尿素を作った。『生命の物質は、生命の力でしか作れない』という考え(生気論)に、疑問を投げかけたが、この考えが、すぐに消えたわけではない。"],
    ["microbe", "obs", "アントニ・ファン・レーウェンフック(1670年代)", "レンズを磨いて、池の水を、のぞいてみたら? 水の一滴に、何がいるだろう?", ["microscope", "water"],
      "レーウェンフックは、自作の顕微鏡で、動き回る小さな生き物を見つけ、『微小動物』と呼んだ。微生物の世界が、はじめて、人の目に、入った。"],
    ["penicillin", "accident", "アレクサンダー・フレミング(1928年)", "細菌を育てていた皿に、アオカビが生えてしまった。ところが、カビのまわりだけ、細菌が育っていない。", ["microbe", "fruit"],
      "フレミングは、失敗した皿を、捨てずに観察した。偶然の観察だったが、見逃さなかった点が大切だ。薬としての実用化は、フローリーとチェインらによって、1940年代に進んだ。"],

    // ---- 近代から現代へ ----
    ["cell", "obs", "ロバート・フック(1665年)", "薄く切ったコルクを、顕微鏡でのぞいたら、何が見えるだろう? 木の中は、ただの『詰まった物』なのか?", ["microscope", "wood"],
      "フックは、コルクが、小さな部屋が並ぶ蜂の巣のような構造だと知り、『セル(小部屋)』と呼んだ。彼が見たのは、死んだ細胞の壁だった。『すべての生物は細胞でできている』という考えは、19世紀に、確立する。"],
    ["nucleic", "intent", "フリードリヒ・ミーシャー(1869年)", "細胞の中心にある核を取り出して、酸で処理し、アルコールを加えたら、タンパク質とは違う物質が出てこないか?", ["cell", "hcl", "alcohol"],
      "ミーシャーは、病院の包帯についた膿の細胞から、リンを多く含む、不思議な物質を取り出し、『ヌクレイン』と名づけた。この物質が、遺伝の担い手だとは、当時は、誰も思わなかった。"],
    ["fermentation", "intent", "ルイ・パスツール(1850〜60年代)", "ワインが、酸っぱくなったり、うまく醸せなかったりするのは、なぜか? 酒の中を、顕微鏡で調べたら、何が見えるだろう?", ["microbe", "wine"],
      "パスツールは、発酵が、生きた酵母(微生物)のはたらきであること、そして、腐敗が、別の微生物のしわざであることを示した。白鳥の首のフラスコの実験で、『生物は自然に湧く』という自然発生説も、退けた。"],
    ["nitrogen", "intent", "ダニエル・ラザフォード(1772年)", "物を燃やし尽くした空気では、もう火が消え、ネズミも生きられない。それでも、空気は残っている。残った気体は、何者だろう?", ["air", "combustion"],
      "ラザフォードは、燃えも、呼吸もさせない空気を『有毒空気』と呼んだ。ラヴォアジエは、これを、『生命を支えないもの(アゾート)』と名づけ、のちに、窒素と呼ばれた。"],
    ["argon", "intent", "レイリーとラムゼー(1894年)", "空気から取った窒素は、化合物から作った窒素より、ごくわずかに重い。その、小さな差は、測りまちがいだろうか?", ["nitrogen", "magnesium"],
      "差は、わずか0.5%ほどだった。ラムゼーは、空気の窒素を、熱したマグネシウムで取り除き、残った、反応しない気体を見つけた。『なまけもの』を意味する、アルゴンと名づけられた。"],
    ["helium", "intent", "ウィリアム・ラムゼー(1895年)", "太陽の光にだけ見つかる、地上にない元素の線がある。ウランの鉱石を酸で処理したら、同じ線を出す気体が出るのではないか?", ["uranium_ore", "sulfuric", "spectroscope"],
      "太陽のスペクトルに、地上のどの元素とも合わない黄色い線があり、『ヘリオス(太陽)』にちなんで、ヘリウムと名づけられていた。ラムゼーは、ウラン鉱から出た気体に、同じ線を見つけて、地上にも存在することを、確かめた。"],
    ["electron", "intent", "J.J.トムソン(1897年)", "ほとんど空気を抜いた管の中を走る光線は、磁石で曲がるのだろうか? 光なのか、それとも、粒の流れなのか?", ["vacuum_tube", "battery"],
      "トムソンは、この光線が、磁石や電気で曲がることから、負の電気を持つ粒の流れだと結論した。その粒は、水素原子の、約2000分の1の重さだった。『原子は、それ以上、分けられない』という考えが、覆った。"],
    ["xray", "accident", "ヴィルヘルム・レントゲン(1895年)", "管を、黒い紙で、すっかり覆った。それなのに、離れた場所の蛍光板が、ぼんやり光った。管から、目に見えない、何かが出ているのでは?", ["vacuum_tube", "battery", "iron"],
      "レントゲンは、暗室で、別の実験をしていて、この光に気づいた。数週間、ほとんど誰にも告げず、調べ続け、夫人の手の骨の写真を撮った。正体が分からず、『X線』と名づけた。"],
    ["radioactivity", "accident", "アンリ・ベクレル(1896年)", "光る鉱物は、X線を出すのではないか? 日光に当てた、ウランの塩を、写真の乾板の上に置いたら、乾板は曇るだろうか? 曇りの日が続いたら?", ["uranium_ore", "xray"],
      "ベクレルは、日光が出ないあいだ、ウランの塩と乾板を、引き出しにしまった。念のため現像すると、乾板は強く感光していた。ウランは、光を当てなくても、見えない放射線を出し続けていた。"],
    ["radium", "intent", "マリー・キュリーとピエール・キュリー(1898年)", "ウラン鉱の残りかすの方が、ウランそのものより、強い放射線を出す。まだ知られていない、もっと強い元素が、混じっているのではないか?", ["ba_ra_sulfate", "radioactivity"],
      "キュリー夫妻は、何トンもの鉱石くずを処理し、1898年にポロニウムとラジウムを発見した。数年の作業で、ラジウムの塩を、約0.1グラム、取り出した。『放射能』という言葉も、マリー・キュリーの命名だ。"],
    ["fission", "intent", "ハーンとシュトラスマン(1938年)・マイトナーとフリッシュ", "ウランに、中性子を当てれば、より重い元素ができるはずだった。ところが、できた物の中から、ずっと軽いバリウムが見つかった。何が起きたのか?", ["uranium_ore", "radioactivity"],
      "ハーンとシュトラスマンは、化学分析で、バリウムを確かめた。亡命していたマイトナーとフリッシュが、ウランの原子核が、二つに割れたのだと解釈し、核分裂と名づけた。莫大なエネルギーが出ることも、分かった。"],
    ["dna", "intent", "フランクリン、ウィルキンス、ワトソン、クリックら(1950年代)", "核酸の繊維に、X線を当てて、写真に撮ったら、規則正しい模様が現れるのではないか? その模様は、分子のどんな形を、表しているのだろう?", ["nucleic", "xray"],
      "フランクリンらによるX線の回折像が、らせん構造の決定的な手がかりになった。ワトソンとクリックは、1953年に、二重らせんの模型を示した。塩基が対になる仕組みは、遺伝情報のコピーの、仕組みも、同時に説明した。"],
    ["gene_eng", "intent", "コーエンとボイヤー(1973年)", "DNAを、特定の場所で切る道具と、つなぐ道具があれば、ある生物の遺伝子を、細菌の中に、入れられるのではないか?", ["dna", "microbe"],
      "細菌が持つ、DNAを切る酵素と、つなぐ酵素を使って、遺伝子を組み換える技術が確立した。薬の生産などに役立つ一方、安全性や倫理の議論も、すぐに始まった。"],
    ["semiconductor", "obs", "ファラデーほか(19世紀〜20世紀前半)", "金属は、温めると、電気を通しにくくなる。ところが、ある種の結晶は、逆に、温めると、電気を通しやすくなる。ごく少量の不純物でも、性質が大きく変わる。なぜ?", ["silicon", "phosphorus"],
      "ファラデーは1833年に、硫化銀の電気抵抗が、温度とともに下がることに気づいた。純度と、微量の不純物(ドーピング)が、電気の通しやすさを、決める。理論が整うのは、20世紀の量子力学の後だ。"],
    ["transistor", "intent", "バーディーン、ブラッテン、ショックレー(1947年)", "真空管は、大きく、熱く、壊れやすい。固体の結晶だけで、電気信号を増幅できないか?", ["semiconductor", "copper"],
      "ベル研究所の研究者たちは、ゲルマニウムの結晶に、細い金属の針を当てて、信号の増幅に成功した(1947年)。トランジスタは、のちに、あらゆる電子機器を、小さく、省電力にした。"],
    ["ic", "intent", "キルビー(1958年)・ノイス(1959年)", "トランジスタや配線を、一つ一つ手でつなぐのは、大変で、壊れやすい。同じ結晶の上に、全部まとめて作れないか?", ["transistor", "silicon"],
      "キルビーとノイスは、別々に、一枚のチップの上に、部品と配線を作る方法を考えた。集積回路は、コンピュータを、小さく安く速くし、情報の時代を開いた。"],
    ["fertilizer", "intent", "フリッツ・ハーバーとカール・ボッシュ(1909〜1913年)", "空気の約8割は窒素なのに、植物は、そのままでは使えない。この、尽きない空気を、肥料に変えられないか? 水素と窒素を、強い圧力と高温で、反応させたら?", ["hydrogen", "air", "iron"],
      "ハーバーが実験室で成功し、ボッシュが、工業化した。ハーバー・ボッシュ法は、世界の食料生産を大きく支えた。一方、同じ技術は、火薬の原料にも使われ、科学の光と影を、象徴している。"],
    ["plastic", "intent", "レオ・ベークランド(1907年)", "天然の樹脂(セラック)は、高くて足りない。石炭や石油の成分を、反応させて、固めて、自由に成形できる材料は、作れないか?", ["petroleum", "sulfuric"],
      "ベークランドは、フェノールとホルムアルデヒドを反応させて、熱でも溶けない樹脂(ベークライト)を作った。完全に人工的に作られた、最初のプラスチックとされる。"],
    ["benzene", "intent", "ファラデー(1825年)・ベルトロ(1860年代)", "アセチレンを、強く熱したら、もっと複雑な、炭素と水素だけの物質に、変わるのではないか? あの、不思議に安定な油が、作れないか?", ["acetylene"],
      "ファラデーは、1825年に、鯨油のガスから、ベンゼンを取り出していた。ベルトロは、アセチレンを熱して、ベンゼンを合成した。ケクレが、環状構造を、夢で思いついたという話は、のちの回想で、真偽は定かでない。"],
    ["tartaric_acid_d", "intent", "ルイ・パスツール(1848年)", "成分は同じなのに、光の性質だけが違う、二つの酒石酸がある。その結晶を、顕微鏡で、よく見たら、形に違いはないだろうか?", ["racemic_acid", "microscope"],
      "パスツールは、結晶に、左右の形の違いを見つけ、ピンセットで選り分けた。左右で、光の回し方が逆の二つになった。分子にも、『右手と左手』の関係(鏡像)があることを、示した。"],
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


  // ---- 観察からの気づき ----
  // 素材の観察(observe.js)で、ある結果を見ると、研究ノートの問いが「出やすく」なる(先頭に出る)。
  // 行: [ノートの出力id, 観察した素材, 試験名, 結果の記号, 気づきの文(答えは書かない), 条件が揃っていなくても出すときの問い(省略可)]
  // 問い(最後の要素)があると、前提の材料が揃っていなくても、観察しただけで、そのノートが現れる。
  const LINKS = [
    ["co2", "limestone", "acid", "fizz", "気体が逃げている。この気体は、ほかの物が出す気体と、同じだろうか?", "石灰石に酸をかけると、泡が出た。逃げていく気体には、どんな性質があるのだろう? 石灰を溶かした水に通したら?"],
    ["co2", "charcoal", "fire", "burn", "燃えた炭は、軽い灰だけを残して消える。逃げた気体は、どこへ行ったのか?", "炭が燃えると、軽い灰しか残らない。逃げた気体にも、性質はあるだろうか? 石灰を溶かした水に通したら?"],
    ["lime", "limestone", "fire", "change", "火に当てると、姿が変わった。重さも、変わっているのではないか?"],
    ["hydrogen", "zinc", "acid", "fizz", "金属が、酸に溶けながら、気体を出している。この気体に、火を近づけたら?", "金属に酸をかけると、泡が出る。この泡の気体は、何者か? 火を近づけたら?"],
    ["hydrogen", "iron", "acid", "fizz", "金属が、酸に溶けながら、気体を出している。この気体に、火を近づけたら?", "金属に酸をかけると、泡が出る。この泡の気体は、何者か? 火を近づけたら?"],
    ["ammonia", "urine", "smell", "smell:pungent", "尿のにおいは、鼻を刺す。灰を溶かした水と混ぜたら、このにおいは強まるだろうか?", "尿を置いておくと、鼻を刺すにおいがする。そのにおいの正体は、何者だろう? 灰を溶かした水(灰汁)と混ぜたら?"],
    ["sodium", "salt", "flame", "f:黄色", "食塩の炎は、鮮やかな黄色だった。この黄色い光は、塩の中の何かが出している。それを、取り出せないか?", "食塩を炎に入れると、黄色に染まる。この色の元を、塩から取り出せないか? 電気が使えるなら?"],
    ["aqua_regia", "gold", "acid", "none", "金は、酸に、何の変化も示さなかった。それでも溶かす液体は、作れないか?", "金は、酸に何の変化も示さない。それでも溶かす液体が、あるはずだ。強い酸を、二つ合わせたら?"],
    ["charcoal", "wood", "fire", "burn", "木は燃えるが、煙が多い。もっとよい燃料に、変えられないか?", "薪は煙が多く、火力も弱い。空気を絞って、じっくり焼いたら、強い燃料にならないか?"],
    ["copper", "copper_ore", "look", "look:d", "鮮やかな緑の石。顔料にもなる。この石の中に、別のものが隠れていないか?", "緑の石は、顔料や飾りに使われてきた。窯や焚き火の中で、赤い金属の粒が混じることはないだろうか?"],
    ["mercury", "cinnabar", "fire", "change", "辰砂は、火に当てると、姿を変える。何が出てくるのか?"],
    ["lye", "ash", "water", "change", "灰を水に入れると、別のものに変わった。その水は、何かが違う。"],
  ].filter((l) => items[l[0]] && items[l[1]]);
  const obsOf = (l) => { const o = S().obs; return o && o[l[1]] && o[l[1]][l[2]]; };
  const fired = (l) => has(l[1]) && obsOf(l) === l[3];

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
  // いま見える「問い」。観察で気づいたものは、前提が揃っていなくても現れ、先頭に並ぶ
  function active() {
    const era = E.currentEra(), L = [], rest = [];
    MOTIVES.forEach((m) => {
      if (has(m.id) || (items[m.id].era || 1) > era) return;
      const ok = m.basis.every(has), ev = LINKS.filter((l) => l[0] === m.id && fired(l));
      const use = ev.find((l) => l[5]) || ev[0];
      if (ev.length && (ok || ev.some((l) => l[5]))) L.push(Object.assign({}, m, { ev: use, q: ok ? null : use[5] }));
      else if (ok) rest.push(m);
    });
    return L.concat(rest);
  }
  // 観察した直後に、新しく気づきが生まれたら、一度だけ知らせる
  function onObserve() {
    const s = S(); s.linkSeen = s.linkSeen || {};
    let n = 0;
    LINKS.forEach((l) => {
      const k = l.slice(0, 4).join("|");
      if (s.linkSeen[k] || !fired(l) || has(l[0])) return;
      s.linkSeen[k] = 1; n++;
    });
    if (n) { E.say("🧭 " + $t("観察から、研究ノートに、新しい問いが加わった。")); E.toast("🧭 " + $t("研究ノートに、新しい問い")); E.save(); E.render(); }
    return n;
  }
  const esc = (t) => String(t);

  function html() {
    sync();
    const s = S(), cur = active().slice(0, 3), ana = analogies().slice(0, 3), act = cur.concat(ana);
    let h = "";
    if (act.length) {
      h += `<h4 class="sec">${$t("🧭 研究ノート(歴史の問い)")}</h4>` + act.map((m) => {
        const goal = s.goal === m.id;
        return `<div class="gl-row"><div class="e">🧭</div><div><p><b>${$t(m.who)}</b>: “${esc(m.args ? $t(m.motive, m.args) : $t(m.q || m.motive))}”</p>${m.ev ? `<p class="obs-link">🔬 ${$t("観察から")}: ${items[m.ev[1]].emoji}${items[m.ev[1]].name} — ${window.OBSERVE ? OBSERVE.text(m.ev[2], m.ev[3], m.ev[1]) : ""} ${$t(m.ev[4])}</p>` : ""}<p class="how">${$t(KIND[m.kind])}${m.legend ? " ・ " + $t("伝承") : ""}</p></div><button class="${goal ? "on" : ""}" data-goal="${m.id}">${goal ? $t("目標中") : $t("目標にする")}</button></div>`;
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

  window.MOTIVE = { html, active, analogies, onObserve, MOTIVES, FAMILIES, PAIRS, LINKS };
})();

;
/* ---- goals.js ---- */
// 目標・依頼・手がかり・未発見シルエット。game.js の後に読み込む。
// 「次に何を目指すか」を見せて、総当たりを推理に変える。
(function () {
  const E = window.EOD, D = E && E.DATA;
  if (!E || !D) return;
  const $ = (id) => document.getElementById(id);
  const S = () => E.S();
  const items = E.items, has = E.has;
  const nm = (id) => (items[id] ? items[id].emoji + items[id].name : id);

  // 依頼: [id, 依頼人, 文章, ほしいもの, 見えるようになる条件(持っている物)]
  // 文章には、答えの名前も作り方も書かない。「何に困っているか」だけを書く。
  const ORDER_ROWS = [
    ["pottery", "🧓 村の長老", "水を溜められて、火にかけても割れない器がほしい。土と火で、何とかならんか。", "pottery"],
    ["charcoal", "⚒ 鍛冶屋", "薪では火力が足りん。煙が少なくて、もっと熱く燃える燃料はないか。", "charcoal", ["pottery"]],
    ["salt", "🐟 漁師", "獲った魚を長持ちさせたい。海の水を煮詰めると、白い粒が残るそうだ。", "salt", ["seawater"]],
    ["soap", "🧺 洗濯女", "油汚れがどうしても落ちない。泡立って、汚れを落とすものはないかしら。", "soap", ["lye"]],
    ["glass", "🏺 商人", "向こうが透けて見える器を売りたい。砂から作れるという噂だ。", "glass", ["sand"]],
    ["copper", "⛏ 旅の鉱夫", "緑の石を拾ったが、使い道が分からん。炭の火にくべたら、何か起きるだろうか。", "copper", ["copper_ore", "charcoal"]],
    ["bronze", "⚔ 兵士長", "銅は柔らかすぎて、刃がすぐ曲がる。もっと硬い金属がほしい。", "bronze", ["copper", "tin"]],
    ["wine", "🍇 神官", "祭りで使う、酔わせる飲み物がほしい。果実を壺に入れて待てば、とか。", "wine", ["fruit", "pottery"]],
    ["iron", "⚒ 鍛冶屋", "青銅よりさらに強い金属が、赤茶の石の中に眠っているそうだ。", "iron", ["iron_ore", "bronze"]],
    ["alcohol", "🩺 医者", "傷口を清める、強い液体がほしい。酒を、何とか濃くできないか。", "alcohol", ["alembic", "wine"]],
    ["mercury", "🧪 錬金術師", "赤い石を熱すると、流れる銀が出てくると古い書にある。", "mercury", ["cinnabar", "alembic"]],
    ["vitriol_acid", "⚗ 師の錬金術師", "どんな金属も溶かす、強い酸を作りたい。緑の結晶に、火を入れてみよ。", "sulfuric", ["vitriol", "alembic"]],
    ["gunpowder", "🏰 将軍", "雷のように爆ぜる粉があるという。城壁を崩せるほどの。", "gunpowder", ["saltpeter", "sulfur", "charcoal"]],
    ["aqua_regia", "👑 金細工師", "金だけは、どんな酸にも溶けない。王でも溶かす液はないものか。", "aqua_regia", ["nitric", "hcl"]],
    ["phosphorus", "🌙 夜の錬金術師", "暗闇で光る物質があるそうだ。人の尿から取れると聞いた。", "phosphorus", ["urine", "alembic"]],
    ["silver", "💰 造幣の役人", "鉛の中に、銀が隠れているという。取り出す方法を知りたい。", "silver", ["lead"]],
    ["brass", "🎺 楽器職人", "金色に輝いて、加工しやすい金属がほしい。銅に何かを混ぜるのか?", "brass", ["copper", "zinc"]],
    ["paper", "📜 書記", "羊皮紙は高すぎる。もっと安い、書き物の素材はないか。", "paper", ["cellulose"]],
    ["leather", "👞 靴屋", "獣の皮は、すぐに腐ってしまう。長持ちさせる方法はないか。", "leather", ["tannin", "fat"]],
    ["indigo", "🎨 染物屋", "空のように深い青で、布を染めたい。", "indigo", ["indigo_plant", "lye"]],
    ["quinine", "🩺 旅の医者", "熱病を鎮める木の皮がある。その薬効の本体を、取り出したい。", "quinine", ["cinchona_bark", "alcohol"]],
    ["sucrose", "🍬 菓子職人", "サトウキビの汁から、白く固い甘味を取りたい。", "sucrose", ["sugar_cane"]],
    ["combustion", "🔥 学者", "物はなぜ燃える? 燃えて重くなる金属があるのはなぜだ?", "combustion", ["balance"]],
    ["cement", "🏗 建築家", "石より硬く固まる、粉の材料がほしい。石灰石が鍵らしい。", "cement", ["lime"]],
    ["steam_engine", "🚂 鉄道技師", "水蒸気の力で、重い荷を動かせないか。", "steam_engine", ["iron"]],
    ["battery", "🔋 発明家", "雷のような力を、持ち運べる箱に入れたい。金属と酸が関わりそうだ。", "battery", ["zinc", "sulfuric"]],
    ["dynamo", "⚡ 技師", "回し続ければ、電気が生まれる機械はできないか。", "dynamo", ["electromagnet"]],
    ["microscope", "🔬 博物学者", "目に見えない小さな世界を、のぞいてみたい。", "microscope", ["lens"]],
    ["petroleum_kerosene", "🏮 灯火商", "鯨の油は高い。地下の黒い油から、明るい灯りの油は作れないか。", "kerosene", ["petroleum"]],
    ["plastic", "🏭 工場主", "割れず、錆びず、成形できる、新しい素材がほしい。", "plastic", ["petroleum"]],
    ["fertilizer", "🌾 農夫", "畑がやせて、作物が育たない。空気中の窒素を、肥料にできないか。", "fertilizer", ["ammonia"]],
    ["penicillin", "🏥 軍医", "傷が膿んで死ぬ兵が多すぎる。カビが、菌を抑えると聞いたのだが。", "penicillin", ["microbe"]],
    ["semiconductor", "📡 研究者", "電気を通したり、通さなかったりする、不思議な物質があるらしい。", "semiconductor", ["electron"]],
    ["transistor", "📻 技術者", "真空管は大きく熱い。もっと小さな、増幅の素子はないか。", "transistor", ["semiconductor"]],
    ["dna", "🧬 生物学者", "遺伝の正体は、いったい何でできているのだろう。", "dna", ["nucleic"]],
  ];
  const ORDERS = ORDER_ROWS.map(([id, who, text, want, after]) => ({ id, who, text, want, after: after || [] })).filter((o) => items[o.want]);
  D.ORDERS = ORDERS;
  // 依頼の報酬(資金): 時代ごとの「最初の手頃で強い工場」(第1〜2期 約360G・第3期 約980G・第4期 約1150〜1350G)を、
  // 3件前後の依頼で、建てられる額にそろえる。確かめ方: node tools/econ_orders.js
  const ORDER_GOLD = [0, 40, 150, 400, 500]; // [未使用, 第1期, 第2期, 第3期, 第4期]
  const rewardOf = (o) => { const era = Math.min(4, Math.max(1, items[o.want].era || 1)); return { pt: 2 + era + (E.hallPerk ? E.hallPerk("order") : 0), gold: ORDER_GOLD[era] }; };

  // ---- 未発見の「シルエット」: 今の手持ちで、見通せる範囲の未発見アイテム ----
  const src = {}; // id -> {rec:[recipe]}
  E.recipes.forEach((r) => r.out.forEach((o) => (src[o] = src[o] || []).push(r)));
  const techOf = (id) => D.TECHS.find((t) => t.grants.includes(id));
  const sameName = (id, text) => text.split(items[id].name).join("◯");
  function teaser(id) {
    const u = D.USES && D.USES[id];
    if (!u) return "";
    const t = sameName(id, String(u).split("。")[0]);
    return t.length > 42 ? t.slice(0, 42) + "…" : t;
  }
  function silhouettes(limit) {
    const S_ = S(), orderWants = new Set(visibleOrders().map((o) => o.want));
    const L = [];
    E.order.forEach((id) => {
      if (has(id) || orderWants.has(id) || id === S_.goal) return;
      let lvl = null; // 0=今の手持ちで試せる, 1=あと1つ
      (src[id] || []).forEach((r) => { const m = r.inp.filter((i) => !has(i)).length; if (m <= 1 && (lvl === null || m < lvl)) lvl = m; });
      const t = techOf(id);
      if (t && t.req.every(has)) lvl = lvl === null ? 0 : Math.min(lvl, 0);
      if (lvl === null) return;
      const era = items[id].era;
      if (era > E.currentEra()) return;
      L.push({ id, lvl, era });
    });
    L.sort((a, b) => a.lvl - b.lvl || b.era - a.era);
    return L.slice(0, limit);
  }

  // ---- 依頼 ----
  const orderDone = (o) => !!S().orders[o.id];
  function visibleOrders() {
    const era = E.currentEra();
    return ORDERS.filter((o) => !orderDone(o) && (has(o.want) || (items[o.want].era <= era && o.after.every(has))));
  }
  function claim(id) {
    const o = ORDERS.find((x) => x.id === id);
    if (!o || orderDone(o) || !has(o.want)) return;
    const r = rewardOf(o), s = S();
    s.orders[o.id] = 1; s.pt += r.pt;
    if (window.IND && IND.reward) IND.reward(r.gold);
    E.say($t(`📜 依頼を達成した: {0} (+{1}pt{2})`, [$t(o.who), r.pt, window.IND && !IND.easy() ? ` / +${r.gold}G` : ""]));
    E.toast($t("📜 依頼を達成!") + " +" + r.pt + "pt");
    if (window.JOURNAL) JOURNAL.add(s, { t: "industry", text: $t("依頼を果たした: ") + $t(o.who) + " → " + items[o.want].name });
    E.save(); E.render();
  }

  // ---- 表示 ----
  let open = true;
  const kindName = (id) => E.TYPE_LABEL[items[id].type];
  const kindCount = () => S().clues.length;
  function clueText(c) {
    const ids = c.ids.map(nm).join(" + ");
    const k = { swap: $t("近い(どれか1つが違う?)"), extra: $t("余計なものが入っている?"), short: $t("あと1つ足りない?") }[c.k];
    return `<span>${ids}</span> <small>${k}</small>`;
  }
  function render() {
    const el = $("goalPanel");
    if (!el) return;
    const s = S();
    // 目標を達成したら、外す
    if (s.goal && has(s.goal)) { s.goal = null; E.save(); }
    s.clues = (s.clues || []).filter((c) => { const r = E.recipeByKey[c.rk]; return r && !r.out.every(has); });
    const vo = visibleOrders().slice(0, 4), sil = silhouettes(5);
    const claimable = vo.filter((o) => has(o.want)).length;
    let h = "";
    // 目標
    if (s.goal) {
      const g = s.goal, plan = E.goalPlan(g);
      h += `<div class="gl-goal"><b>${$t("🎯 目標")}</b> <span class="gl-q">❔</span> ${kindName(g)}・${$t("第{0}期", [items[g].era])}${items[g].name.length ? " ・" + "◯".repeat(Math.min(items[g].name.length, 12)) : ""} <button data-goal="">${$t("外す")}</button>` +
        `<p>${teaser(g) ? $t("用途: ") + teaser(g) : ""}</p>` +
        `<p class="how">${$t("「ヒント」ボタンは、この目標への道筋を、示すようになる。")}${plan ? "" : $t("(今は、道筋が見えない)")}</p></div>`;
    }
    // 研究ノート(歴史の動機)
    const mt = window.MOTIVE ? MOTIVE.html() : { html: "", count: 0 };
    h += mt.html;
    // 依頼
    if (vo.length) {
      h += `<h4 class="sec">${$t("📜 依頼")}</h4>` + vo.map((o) => {
        const r = rewardOf(o), done = has(o.want), goal = s.goal === o.want;
        const ind = window.IND && !IND.easy();
        return `<div class="gl-row ${done ? "ok" : ""}"><div class="e">❔</div><div><p><b>${$t(o.who)}</b>: “${$t(o.text)}”</p><p class="how">${$t("報酬: 知識 +{0}", [r.pt])}${ind ? " / " + r.gold + "G" : ""} ・ ${kindName(o.want)}${done ? " ・ " + nm(o.want) : ""}</p></div>` +
          (done ? `<button class="primary" data-claim="${o.id}">${$t("納品")}</button>` : `<button class="${goal ? "on" : ""}" data-goal="${o.want}">${goal ? $t("目標中") : $t("目標にする")}</button>`) + `</div>`;
      }).join("");
    }
    // 手がかり
    if (s.clues.length) {
      h += `<h4 class="sec">${$t("🔍 手がかり(実験で見えた兆し)")}</h4>` + s.clues.slice(0, 6).map((c) => `<div class="gl-clue">${clueText(c)}</div>`).join("");
    }
    // シルエット
    if (sil.length) {
      h += `<h4 class="sec">${$t("❔ 次に狙えそうなもの")}</h4>` + sil.map((x) => {
        const it = items[x.id], goal = s.goal === x.id, tz = teaser(x.id);
        return `<div class="gl-row"><div class="e">❔</div><div><p><b>${kindName(x.id)}</b> <small>${$t("第{0}期", [x.era])} ・ ${"◯".repeat(Math.min(it.name.length, 12))}</small></p>${tz ? `<p class="how">${$t("用途: ")}${tz}</p>` : ""}</div><button class="${goal ? "on" : ""}" data-goal="${x.id}">${goal ? $t("目標中") : $t("目標にする")}</button></div>`;
      }).join("");
    }
    if (!h) h = `<p class="lead">${$t("今は、見通せる目標がない。新しい素材や道具を、見つけよう。")}</p>`;
    const sum = (s.goal ? "🎯 " : "") + $t("目標・依頼") + (vo.length ? ` <small>📜${vo.length}${claimable ? " ✅" + claimable : ""}</small>` : "") + (mt.count ? ` <small>🧭${mt.count}</small>` : "") + (s.clues.length ? ` <small>🔍${s.clues.length}</small>` : "");
    el.innerHTML = `<details class="gl" ${open ? "open" : ""}><summary>${sum}</summary>${h}</details>`;
    const d = el.querySelector("details");
    d.addEventListener("toggle", () => { open = d.open; });
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest("[data-goal],[data-claim]");
    if (!t) return;
    if (t.dataset.claim) { claim(t.dataset.claim); return; }
    if (t.dataset.goal !== undefined) { const g = t.dataset.goal; E.setGoal(g && S().goal !== g ? g : null); }
  });
  window.GOALS = { render, claim, ORDERS, silhouettes, visibleOrders };
  render();
})();

;
/* ---- tutorial.js ---- */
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

;
