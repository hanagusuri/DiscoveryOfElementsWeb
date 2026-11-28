// 英語の辞書: 化学史の出来事(EPISODES)。第1部。 id ごとに、データと同じ形(文字列だけ)で書く
Object.assign(I18N.episodes, {
  ep_fire: {
    title: "Fire and Metal — The Beginning of Chemistry", years: "About 10,000 years ago to around 1000 BC",
    body: [
      "Humans learned to use fire to turn clay into pottery and ore into metal. This was the first practice of chemistry, changing one substance into another.",
      "Copper was obtained by heating ore with charcoal (reduction). Mixing in tin made bronze, and tools and weapons became harder (the Bronze Age). With techniques for making still higher temperatures (bellows), iron was obtained (the Iron Age). The height of temperature divided the ages.",
      "People then did not know “why”, but they chose ores, devised fuel and furnaces and built up experience. Later chemists gave this rule of thumb an explanation, oxidation and reduction.",
    ],
    lesson: "Chemistry began as a practical craft, and theory caught up later.",
  },
  ep_alchemy: {
    title: "Alchemy — A Craft Born from Failure", years: "Around the start of the Common Era to the 17th century",
    body: [
      "Alchemists tried to turn base metals into gold. It was believed that all metals are made of the principles of “sulfur” and “mercury” (the sulfur–mercury theory).",
      "The goal was never achieved, but the by-products were great. Laboratory instruments and techniques such as the still, the crucible, filtration and crystallization, and strong acids and many salts such as sulfuric acid, nitric acid, hydrochloric acid and aqua regia, were discovered. Brand distilled urine in search of gold and discovered phosphorus.",
      "Alchemy was secretive and its writings were often mystical, but its experimental techniques were inherited by later chemistry.",
    ],
    lesson: "Even a wrong theory, pursued with zeal in experiment, yields valuable discoveries.",
  },
  ep_boyle: {
    title: "Boyle and the Redefinition of Elements", years: "1661",
    body: [
      "Since ancient Greece, all things had been thought to be made of four elements, fire, water, earth and air. In 1661 Boyle criticized this in The Sceptical Chymist.",
      "Boyle argued, “Let us call a substance that cannot be divided further an element. Let us take as elements only what can be confirmed by experiment.” This was the starting point of modern chemistry, questioning nature by experiment rather than speculation.",
    ],
    lesson: "Redefining “what is an element” by experiment was the beginning of chemistry as a science.",
  },
  ep_phlogiston: {
    title: "From Phlogiston to Oxygen", years: "1700s",
    body: [
      "Stahl (early 1700s) explained that when something burns, a burning element called “phlogiston” escapes. It was baffling that metals get heavier when heated, but the theory was widely believed.",
      "In 1774 Priestley heated mercury oxide and obtained “dephlogisticated air” (oxygen). Scheele had also obtained the same gas independently. But neither gave up the phlogiston theory.",
      "Lavoisier heated metals in sealed vessels and weighed the mass before and after the reaction with a balance. The weight increased, but the total mass did not change. He concluded that burning is a substance combining with oxygen (1777). He also established the law of conservation of mass.",
    ],
    lesson: "Even with the same experimental results, a different interpretation (theory) changes the conclusion. Quantitative measurement settled it.",
  },
  ep_atom: {
    title: "Dalton's Atomic Theory and the Laws of Gases", years: "1803–1860",
    body: [
      "In 1803 Dalton thought that each element has atoms of a definite weight and that a compound is those atoms combined in fixed ratios (atomic theory).",
      "Gay-Lussac found that gases react in simple volume ratios. To explain this, Avogadro proposed the hypothesis that equal volumes of gas contain the same number of molecules (1811). But the distinction between atoms and molecules was not accepted then, and it was forgotten for about 50 years.",
      "At the Karlsruhe Congress in 1860, Cannizzaro introduced Avogadro's hypothesis, and atomic weights and molecular weights were sorted out. This led to Mendeleev's periodic table.",
    ],
    lesson: "Even an excellent hypothesis is not accepted at once. Understanding and appreciation take time.",
  },
  ep_electro: {
    title: "The Age of Electrochemistry", years: "1780–1830s",
    body: [
      "Galvani proposed “animal electricity” from the way a frog's leg moves when touched by metals. Volta thought the cause was contact between metals, made the voltaic pile (1800) and first obtained a continuous current.",
      "With this battery, Davy electrolyzed alkali compounds and isolated potassium and sodium (1807). Elements that even carbon could not reduce were extracted by the power of electricity.",
      "Faraday found that the amount of substance deposited in electrolysis is proportional to the quantity of electricity that flowed. That matter and electricity are deeply linked led later to the discovery of the electron.",
    ],
    lesson: "A new tool (the battery) made new discoveries (many elements) possible.",
  },
});
