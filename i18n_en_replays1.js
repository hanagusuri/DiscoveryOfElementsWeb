// 英語の辞書: 追体験の課題(REPLAYS)。第1部。 id ごとに、データと同じ形(文字列だけ)で書く
Object.assign(I18N.replays, {
  lavoisier: {
    title: "Lavoisier's Experiment on Conservation of Mass", year: "1774", who: "Lavoisier",
    period: "Usable: a precision balance (0.01 g), sealable glass flasks, tin, charcoal fire. Not usable: a mass spectrometer, a gas composition analyzer.",
    story: "At the time it was believed that when a metal is heated, “phlogiston” escapes and the metal turns into an ash (an oxide). Yet it was known that the ash of a metal is heavier than the original metal. Lavoisier set out to find, with a balance, what happens when it is heated in a sealed vessel.",
    goal: "Put tin in a flask, heat it, and weigh before and after on the balance. Do it both open and sealed.",
  },
  priestley: {
    title: "Priestley's Discovery of Oxygen", year: "1774", who: "Priestley",
    period: "Usable: a large convex lens (to gather sunlight), a trough filled with mercury, a glass bell jar, a candle. Not usable: an electric heater, a gas chromatograph.",
    story: "Priestley focused sunlight with a large lens on the red “mercury calx” (mercury oxide). Beads of mercury and a gas came out. When he put a candle in that gas, it burned astonishingly brightly.",
    goal: "Decide the amount of mercury oxide, heat it with the lens and measure the amount of gas that comes out. Test the properties of that gas.",
  },
  cavendish: {
    title: "The Synthesis of Water and the Laws of Gas Reactions", year: "1781–1805", who: "Cavendish",
    period: "Usable: a eudiometer (a tube for measuring gas volumes, with an electric spark), hydrogen, oxygen. Not usable: a mass spectrometer, a digital flow meter.",
    story: "Cavendish confirmed that burning hydrogen (“inflammable air”) in air makes water. Later Gay-Lussac and others noticed that the volumes in which gases react have simple whole-number ratios.",
    goal: "Vary the volumes of hydrogen and oxygen and fire the spark; find the ratio at which no gas is left over (it reacts exactly completely).",
  },
  pasteur: {
    title: "Pasteur's Optical Resolution", year: "1848", who: "Pasteur",
    period: "Usable: a microscope, tweezers, a polarimeter (measures the angle through which polarized light is rotated), crystals of the sodium ammonium salt of racemic acid. Not usable: X-ray crystallography.",
    story: "There is tartaric acid, which rotates light, and racemic acid, which does not, though they have the same composition. Pasteur, then 25, examined crystals of a salt of racemic acid under a microscope and noticed that the crystals come in two shapes, mirror images of each other!",
    goal: "Sort the crystals into left-handed and right-handed types with tweezers. Measure the optical rotation of the solution of each.",
  },
  faraday: {
    title: "Faraday's Laws of Electrolysis", year: "1833", who: "Faraday",
    period: "Usable: a voltaic pile (battery), an ammeter (galvanometer), platinum electrodes, a balance, a clock. Not usable: knowledge of the electron (discovered in 1897).",
    story: "Faraday compared the mass of substance deposited in electrolysis with the quantity of electricity that flowed (current × time). He believed there must be a simple relationship between the quantity of electricity and the amount of substance.",
    goal: "Vary the current and time and measure the mass of copper deposited. Find the relationship.",
  },
  wohler: {
    title: "Wöhler's Synthesis of Urea", year: "1828", who: "Wöhler",
    period: "Usable: reagents (silver nitrate, nitric acid, oxalic acid), melting-point measurement, observing crystals. Not usable: infrared spectroscopy, NMR, mass spectrometry.",
    story: "When Wöhler heated and evaporated a solution of ammonium cyanate, colorless crystals were obtained. The crystals did not show the properties of ammonium cyanate. Could they be the same as the urea extracted from urine?",
    goal: "Choose tests to investigate the identity of the crystals. Use several tests to confirm whether it has the same properties as urea.",
  },
  boyle: {
    title: "Boyle's Experiment on the Pressure of Gases", year: "1662", who: "Boyle",
    period: "Usable: a J-shaped glass tube, mercury, a ruler, a barometer. Not usable: an electronic pressure gauge.",
    story: "Boyle closed the short arm of a J-shaped glass tube and trapped air in it. When mercury was poured in from the long arm, the column of trapped air shrank. There must be a fixed relationship between the difference in mercury height and the length of the air column.",
    goal: "Keep pouring in mercury and investigate the relationship between pressure (atmospheric pressure plus the difference in mercury height) and the length of the air column (at least 5 times).",
  },
  gaylussac: {
    title: "Gay-Lussac's Experiment on the Expansion of Gases", year: "1802", who: "Gay-Lussac",
    period: "Usable: a graduated tube stoppered with mercury, hot water and ice, a mercury thermometer. Not usable: the concept of absolute zero (later organized by Kelvin).",
    story: "Gay-Lussac warmed gases such as air, hydrogen and oxygen at constant pressure and measured the change in volume. He noticed that they expand at the same rate whatever the kind of gas. Later he ascended in a balloon to about 7000 m to study the upper air.",
    goal: "Bring the gas in the tube to various temperatures and measure its volume (at least 5 times). Find the relationship between temperature and volume.",
  },
  rutherford: {
    title: "Rutherford's Gold Foil Scattering Experiment", year: "1909", who: "Rutherford",
    period: "Usable: an alpha-ray source (radium), thin gold foil, a zinc sulfide screen (it flashes when a particle strikes), a microscope. Not usable: electronic particle detectors.",
    story: "The leading model of the atom at the time was the “plum pudding model” (Thomson), in which positive charge is spread through the whole atom. With this model, alpha particles should go almost straight through, bending only slightly. His assistants Geiger and Marsden fired alpha particles at gold foil and counted the scattered particles.",
    goal: "Fire many alpha particles at the gold foil and investigate how many go off at which angles. Keep going until particles that bounce sharply back are found.",
  },
});
