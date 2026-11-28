// 英語の辞書: 追体験の課題(REPLAYS)。第2部(最終)。
Object.assign(I18N.replays, {
  mendeleev: {
    title: "Mendeleev's Prediction of Elements", year: "1871", who: "Mendeleev",
    period: "Usable: the periodic table, data on atomic weight, density and melting point of known elements. Not usable: atomic number (established by Moseley in 1913), spectroscopic analysis.",
    story: "Mendeleev left a blank below aluminium in the periodic table. He named it “eka-aluminium” and predicted its properties from the neighboring elements. Four years later, Lecoq de Boisbaudran discovered gallium.",
    goal: "From the data of the surrounding elements in the periodic table, predict the atomic weight and density of the blank element. Then compare it with gallium, which was actually discovered.",
  },
  haber: {
    title: "Haber's Search for Conditions for Ammonia Synthesis", year: "1909", who: "Haber",
    period: "Usable: a high-pressure reaction vessel, a compressor, an iron catalyst, gas analysis. Not usable: computer optimization of conditions.",
    story: "N₂ + 3H₂ ⇌ 2NH₃. Haber varied the temperature and pressure in many ways and measured the yield of ammonia. At lower temperatures the equilibrium is more favorable but the reaction is slow. At high temperatures it is fast but the equilibrium is unfavorable. Somewhere there must be good conditions.",
    goal: "Vary the temperature and pressure and find conditions where the ammonia yield is 30% or more. (The pressure is limited by the equipment you have.)",
  },
  millikan: {
    title: "Millikan's Oil Drop Experiment", year: "1909", who: "Millikan",
    period: "Usable: oil droplets from an atomizer, parallel metal plates to apply an electric field, a microscope, a stopwatch. Not usable: direct observation of electrons.",
    story: "Millikan floated tiny oil droplets in an electric field with an atomizer. The droplets are charged. From the strength of the field and the speed of fall, he calculated the charge on each droplet. What values did the measured charges take?",
    goal: "Measure the charges of many oil droplets (8 or more). From the pattern of the values, find the rule.",
  },
  brown: {
    title: "Brown's Observation of Molecular Motion", year: "1827 (Perrin's measurement: 1908)", who: "Brown",
    period: "Usable: a microscope, water, fine particles, a clock, temperature control (hot water). Not usable: an electron microscope, lasers.",
    story: "The botanist Brown saw grains of pollen floating in water constantly jittering in the microscope. Was it because they were alive? But dead pollen and mineral dust moved the same way. Later, Perrin investigated the motion of the grains quantitatively and confirmed the reality of molecules.",
    goal: "Vary the time and temperature and measure the motion of the grains (mean squared displacement) (6 or more times). What decides the size of the motion?",
  },
  hahn: {
    title: "Hahn's Discovery of Nuclear Fission", year: "1938", who: "Hahn",
    period: "Usable: uranium, a neutron source, barium salts, fractional crystallization equipment, a radiation counter (Geiger). Not usable: a mass spectrometer.",
    story: "When uranium was bombarded with neutrons, a radioactive substance that behaved like barium formed. Hahn and Strassmann suspected it was radium (which has properties similar to barium). If it were radium, it should be concentrated by fractional crystallization.",
    goal: "Repeat fractional crystallization and measure whether the radioactivity is concentrated (4 times). What is the true nature of the product?",
  },
  bernard: {
    title: "Bernard's Liver Experiment", year: "around 1855", who: "Bernard",
    period: "Usable: reagents for sugar (copper salt, alkali and tartaric acid), water, an excised liver. Not usable: a blood glucose meter.",
    story: "At the time it was thought that only plants make sugar and animals merely take it in by eating. Bernard examined the blood and liver of animals fed a diet containing no sugar. He also washed an excised liver with water to remove the sugar, left it for a day and examined it again.",
    goal: "Using the sugar test (the redder it turns, the more sugar), examine the blood and the washed liver. Does the body make sugar?",
  },
  bunsen: {
    title: "Bunsen and Kirchhoff's Spectroscopic Analysis", year: "1860", who: "Bunsen",
    period: "Usable: a Bunsen burner, a prism spectroscope, a table of spectral lines of known elements. Not usable: an electronic diffraction-grating spectrometer.",
    story: "Bunsen and Kirchhoff split flame light with a prism and found that bright lines appear at fixed positions for each element. When they concentrated the mineral water of Dürkheim and put it in the flame, besides the known lines they saw two blue lines they had never seen.",
    goal: "Compare the six lines you observed against the table and sort out which element each belongs to. Mark lines not in the table as “unknown”.",
  },
  bragg: {
    title: "Bragg's X-ray Analysis of Crystal Structure", year: "1913", who: "Bragg",
    period: "Usable: an X-ray tube, a single crystal of rock salt, a turntable, an ionization chamber (measures the intensity of X-rays). Not usable: electronic X-ray cameras, computers.",
    story: "Are X-rays a kind of light (a wave) or particles? Laue found that shining X-rays on a crystal produces a regular diffraction pattern. Bragg and his son measured the intensity of X-rays while rotating the crystal and, from the fact that it reflects strongly at certain angles, worked out the spacing between planes of atoms.",
    goal: "Rotate the crystal and measure the X-ray intensity. Find two or more angles (peaks) where the intensity suddenly rises.",
  },
  moseley: {
    title: "Moseley's Discovery of Atomic Number", year: "1913", who: "Moseley",
    period: "Usable: an X-ray tube, plates of elements (targets), a crystal (for spectroscopy), photographic plates. Not usable: an electronic energy analyzer.",
    story: "The periodic table is arranged in order of atomic weight, but in places such as cobalt and nickel, the order of atomic weight and the order of properties do not agree. Moseley measured the energy of the characteristic X-rays emitted when electrons strike elements.",
    goal: "Measure the characteristic X-ray energies of various elements and find the relationship with the order of the elements (6 or more elements, including cobalt and nickel).",
  },
  miller: {
    title: "Miller's Primordial Soup Experiment", year: "1953", who: "Miller",
    period: "Usable: a sealed glass apparatus (flasks), electrodes, water, methane, ammonia, hydrogen, paper chromatography (to examine the components). Not usable: a mass spectrometer.",
    story: "The atmosphere of the early Earth was thought to be methane, ammonia, hydrogen and water vapor. Miller and Urey put this mixed gas in a sealed apparatus and kept up an electric discharge imitating lightning. After a few days, the water turned reddish brown.",
    goal: "Experiment while varying the combination of gases and whether there is a discharge (3 or more times). Find the conditions under which amino acids form.",
  },
  watsoncrick: {
    title: "Watson and Crick's Double Helix of DNA", year: "1953", who: "Watson and Crick",
    period: "Usable: Chargaff's data (the amounts of bases), Franklin's X-ray diffraction photographs, cardboard molecular models. Not usable: an electron microscope, sequencing of bases.",
    story: "It had become clear that DNA is the substance of genes. But what is its structure? Chargaff found a rule in the amounts of the bases in DNA, and Franklin took X-ray photographs. Watson and Crick used these as clues to build a model.",
    goal: "Find the rule in the amounts of the bases, decide the base pairs and work out the helical structure from the X-ray photograph data.",
  },
  fleming: {
    title: "Fleming's Discovery of Penicillin", year: "1928", who: "Fleming",
    period: "Usable: agar medium, Petri dishes, cultures of Staphylococcus and E. coli, a mold culture broth, a microscope. Not usable: pure crystals of the antibiotic, a centrifuge.",
    story: "Returning from vacation, Fleming noticed that blue mold had grown on a Staphylococcus culture dish he had left, and that bacteria had not grown only around it. Was the mold giving off something that kills bacteria?",
    goal: "Dilute the mold broth and try it on various bacteria, and measure the size of the zone of inhibition (the range where bacteria do not grow) (4 or more times).",
  },
  pauling: {
    title: "Pauling's Alpha-Helix Model", year: "1951", who: "Pauling",
    period: "Usable: precise data on bond lengths and angles (measured by X-ray), paper and cardboard molecular models. Not usable: computer structure calculation.",
    story: "Pauling, in a sickbed, folded paper into a peptide chain and searched for shapes in which the hydrogen bonds line up well. If the backbone's N−H and C=O are coiled so they bond by hydrogen bonds, how many amino acids per turn would it be?",
    goal: "Build models while changing the number of amino acids per turn, and search for a structure in which the hydrogen bonds have just the right length (about 2.9–3.1 Å).",
  },
  sanger: {
    title: "Sanger's Sequencing of Insulin", year: "1945–55", who: "Sanger",
    period: "Usable: a reagent that labels the N-terminus (FDNB), partial hydrolysis with acid, paper chromatography. Not usable: an automatic amino acid sequencer.",
    story: "Are the amino acids of a protein linked in a definite order, or randomly? Sanger labeled the amino acid at the end of the chain, cut the chain with acid into short fragments and worked out the order from the overlaps of the fragments.",
    goal: "Label the N-terminus to learn the first amino acid, then join the fragments from partial hydrolysis (pairs) to determine the sequence of 10.",
  },
  carothers: {
    title: "Carothers's Invention of Nylon", year: "1935", who: "Carothers",
    period: "Usable: a reaction vessel (heating and reduced pressure), two raw materials (a dibasic acid and a diamine), a viscometer, spinning equipment. Not usable: instruments for precisely measuring the molecular weight of polymers.",
    story: "Carothers of DuPont tried to react small molecules to make long chain-like molecules (polymers). The proportion of raw materials and how far the reaction has gone decide the chain length. How can it be made long enough to draw into thread?",
    goal: "Vary the molar ratio of raw materials, the reaction time and whether water is removed, and make nylon with an average degree of polymerization of 80 or more (enough to draw into thread).",
  },
  avogadro: {
    title: "Measuring the Avogadro Constant", year: "1900s", who: "Perrin and Millikan",
    period: "Usable: electrolysis apparatus (ammeter, clock, balance), the elementary charge you measured. Not usable: a mass spectrometer, the X-ray crystal density method.",
    story: "How many particles are there in 1 mol of a substance? The quantity of electricity carried by 1 mol of electrons in electrolysis (the Faraday constant) can be measured. And Millikan's experiment gave the charge of a single electron (the elementary charge). If the two are combined...?",
    goal: "From the amount of copper deposited in electrolysis, find the Faraday constant (3 or more times). Next, divide by the elementary charge to calculate the number of electrons in 1 mol.",
  },
});
