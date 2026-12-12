// canvas: bands
// Lesson i1, Conductors, insulators and semiconductors: copper and diamond first, then silicon (and germanium at the
// end), their energy bands drawn to one scale (gaps at 0 K: silicon 1.2 eV, germanium 0.78 eV, diamond 6 eV; copper's
// bands overlap), each with a strip of atoms below and a push across it. Temperature 0 to 150 °C, opening on 20 °C.
// Silicon's gap label stays out of sight until the typed question asks it (step 5), so nothing earlier gives it away.
const LESSON = { temp: { min: 0, max: 150, step: 5, value: 20 } };
const STEPS = [
  { name: 'Free or held', mode: 'explore', section: 1,
    text: 'Why does a cable\'s copper core carry current, while its PVC carries almost none? Both are packed with electrons. What matters is whether those electrons are free to move.\n\nTurn on the push. It puts a voltage across both strips. Copper\'s free electrons drift towards the + end. Diamond\'s electrons only lean, held beside their atoms. The boxes above each strip come next.',
    read: 'Why does a cable\'s copper core carry current, while its PVC carries almost none? Both are packed with electrons. What matters is whether those electrons are free to move.\n\nWith a push across each strip, copper\'s free electrons drift towards the + end. Diamond\'s electrons only lean, held beside their atoms. The boxes above each strip come next.',
    still: { push: true },
    state: { cols: ['copper', 'diamond'], kinds: false, temp: 20, push: false, controls: ['push'] },
    foot: 'In a metal, about one electron per atom is free. The dots are a sketch, not a real count.' },

  { name: 'What kind is diamond?', mode: 'quiz', section: 1,
    task: 'With the push on, diamond\'s electrons only lean. None of them drift along. What kind of material is diamond?',
    state: { cols: ['copper', 'diamond'], temp: 20, push: true, ask: 'kind', col: 'diamond', controls: [] },
    options: [
      { label: 'An insulator', right: true, why: 'Right. Its electrons are held to their atoms, so almost no current flows.' },
      { label: 'A conductor', why: 'A conductor has free electrons that drift when pushed, like copper\'s. Diamond\'s electrons stay beside their atoms. So almost no current flows.' },
      { label: 'A semiconductor', why: 'A semiconductor sits in between. A few of its electrons are free, and more as it warms. Diamond\'s strip has none free at all.' }],
    why: 'A voltage pushes on diamond\'s electrons, but they are held tight. They cannot move along, so almost no current flows. That makes diamond an **insulator**.',
    foot: 'The push is a voltage across each strip, from the − end to the + end.' },

  { name: 'Two shelves of energy', mode: 'explore', section: 2,
    text: 'What frees a held electron? Energy. Picture two shelves of energy, called bands. Higher up the page means more energy.\n\nThe lower shelf is the [[valence band]], where the outer electrons sit. An electron on the upper shelf, the [[conduction band]], is free to roam. The space between is the [[band gap]]. No electron can sit inside the gap. So an electron jumps all of it, or stays put.',
    state: { cols: ['diamond'], kinds: false, temp: 20, push: false, controls: [] },
    foot: 'A gap is measured in electron-volts, eV: the energy one electron gains moving through 1 volt.' },

  { name: 'No gap, or a wide one', mode: 'explore', section: 3,
    text: 'Where do copper and diamond sit? Copper\'s two bands overlap, so it has no gap. Its outer electrons are already free.\n\nDiamond\'s lower band is completely full. There is no empty place to move into, so no electron can move along it. To carry current, one would have to jump the gap. Diamond\'s gap is wide, about 6 eV. So its electrons stay held.',
    state: { cols: ['copper', 'diamond'], kinds: true, temp: 20, push: true, controls: ['push'] },
    foot: 'In a cable, the copper\'s electrons are free and the insulation\'s electrons are held.' },

  { name: 'Silicon\'s gap, to scale', mode: 'quiz', section: 3,
    task: 'Silicon joins them. Every gap here is drawn to one scale. Silicon\'s gap stands one fifth as tall as diamond\'s 6 eV gap. How wide is silicon\'s gap?',
    read: 'Silicon joins copper and diamond. Every gap is drawn to one scale. Silicon\'s gap stands one fifth as tall as diamond\'s 6 eV gap. How wide is silicon\'s gap?',
    state: { cols: ['copper', 'silicon', 'diamond'], kinds: false, temp: 20, push: false, ask: 'gap', col: 'silicon', controls: [] },
    answer: { value: 1.2, unit: 'eV', decimals: 1, slips: [
      { value: 30, why: 'That multiplies by 5. Silicon\'s gap is drawn shorter, so it is smaller than diamond\'s. Divide instead: 6 ÷ 5.' },
      { value: 5, why: 'That is how many times taller diamond\'s gap is. The question asks for silicon\'s gap in eV: 6 ÷ 5.' }] },
    hint: 'A shorter gap is a smaller gap. Share diamond\'s 6 eV into 5: 6 ÷ 5.',
    why: '1. Silicon\'s gap is one fifth of diamond\'s.\n2. Divide: 6 ÷ 5.\n3. Silicon\'s gap is **1.2 eV**, at 0 K.',
    foot: 'Silicon\'s gap is drawn at its size at 0 K, absolute zero, the coldest possible.' },

  { name: 'A small gap heat can cross', mode: 'explore', section: 4,
    text: 'What about silicon? It is a [[semiconductor]], in between a conductor and an insulator. A semiconductor\'s gap is small, about 1 eV as a rule of thumb. Silicon\'s is 1.2 eV at 0 K.\n\nAt room temperature, heat lifts a few electrons across. Each one is then free to carry current. Heat gives electrons small, random kicks. A few kicks are big enough for 1.2 eV. Almost none are big enough for diamond\'s 6 eV. Warm it up, and more dots jump.',
    read: 'What about silicon? It is a semiconductor, in between a conductor and an insulator. A semiconductor\'s gap is small, about 1 eV as a rule of thumb. Silicon\'s is 1.2 eV at 0 K.\n\nAt room temperature, heat lifts a few electrons across. Each one is then free to carry current. Heat gives electrons small, random kicks. A few kicks are big enough for 1.2 eV. Almost none are big enough for diamond\'s 6 eV. The warmer it gets, the more dots jump.',
    still: { temp: 120 },
    state: { cols: ['copper', 'silicon', 'diamond'], kinds: true, temp: 20, push: true, controls: ['temp'] },
    foot: 'Light can give the kick too. That is how a solar cell makes current.' },

  { name: 'Warm the silicon', mode: 'quiz', section: 4,
    task: 'Warm the silicon, and more electrons jump its gap. Which way does its resistance go?',
    read: 'Silicon warms, and more electrons jump its gap. Which way does its resistance go?',
    state: { cols: ['silicon'], kinds: true, trend: true, temp: 100, push: true, ask: 'trend', col: 'silicon', controls: [] },
    options: [
      { label: 'It falls', right: true, why: 'Right. Each electron that jumps is free to carry current. More free electrons, less resistance.' },
      { label: 'It rises', why: 'That is what a metal does: same free electrons, more bumps. Silicon gains free electrons as it warms. More of them carry current, so its resistance falls.' },
      { label: 'It stays the same', why: 'Heat changes how many electrons silicon has free. More free electrons carry more current for the same push. So its resistance cannot stay the same.' }],
    why: 'Each electron that jumps the gap is free to carry current. Warmer silicon has more of them. So its resistance **falls**.',
    foot: 'Each dot in the upper band is an electron that has jumped the gap.' },

  { name: 'Heat: one rises, one falls', mode: 'explore', section: 5,
    text: 'Warm copper, and its resistance rises, as in a filament lamp. Warm silicon, and it falls. Why? A warm metal keeps the same number of free electrons. But its atoms shake harder, so its electrons bump into them more. So copper\'s resistance rises.\n\nSilicon\'s atoms shake too. But heat frees more electrons, and that matters more. Its resistance falls.\n\nThe rule: warm a metal and its resistance generally rises. Warm a semiconductor and it generally falls.',
    still: { temp: 120 },
    state: { cols: ['copper', 'silicon'], kinds: true, trend: true, temp: 20, push: true, controls: ['temp'] },
    foot: 'A copper winding reads more ohms straight after a long run than cold next morning.' },

  { name: 'Sort three materials', mode: 'explore', section: 6,
    text: 'Copper, silicon and diamond: what is each, and what does heat do?\n1. Check for overlap. Copper\'s bands overlap, so it is a conductor.\n2. Compare the gaps. Silicon\'s 1.2 eV is close to 1 eV, so it is a semiconductor.\n3. Look at diamond. Its gap is 6 eV, far wider than 1 eV. So it is an insulator.\n4. Predict the heat. Copper\'s resistance rises. Silicon\'s falls.',
    state: { cols: ['copper', 'silicon', 'diamond'], kinds: true, trend: true, temp: 20, push: true, controls: ['temp'] },
    foot: 'The gaps are drawn at their size at 0 K, to one scale.' },

  { name: 'Germanium joins in', mode: 'synthesise', section: 6,
    text: 'Here is germanium. Its gap is 0.78 eV at 0 K, smaller than silicon\'s. So it is a semiconductor too, and its resistance falls as it warms.\n\nWarm all three with the push on. Copper\'s electrons get knocked about more. Germanium gains free electrons. Diamond\'s stay held.',
    read: 'Here is germanium. Its gap is 0.78 eV at 0 K, smaller than silicon\'s. So it is a semiconductor too, and its resistance falls as it warms.\n\nWarmed with the push on, copper\'s electrons get knocked about more. Germanium gains free electrons. Diamond\'s stay held.',
    still: { temp: 150 },
    state: { cols: ['copper', 'germanium', 'diamond'], kinds: true, trend: true, temp: 20, push: true, controls: ['temp', 'push'] },
    foot: 'Germanium\'s gap is drawn to the same scale as the others, at its size at 0 K.' },

  { name: 'Same voltage, warmer', mode: 'quiz', section: 6,
    task: 'Copper and silicon sit on the same steady voltage. Both warm up to 100 °C. What happens to each current?',
    state: { cols: ['copper', 'silicon'], kinds: true, trend: true, temp: 100, push: true, ask: 'trend', controls: [] },
    options: [
      { label: 'Copper\'s dips, and silicon\'s rises', right: true, why: 'Right. Copper\'s resistance rises, so less current flows. Silicon\'s falls, so more flows.' },
      { label: 'Copper\'s rises, and silicon\'s dips', why: 'That swaps them. Warm copper bumps more, so its current dips. Warm silicon frees more electrons, so its current rises.' },
      { label: 'Both rise, copper\'s and silicon\'s', why: 'Copper\'s electrons were free already. Heat only adds bumps, so its current dips. Only silicon gains free electrons.' },
      { label: 'Both dip, copper\'s and silicon\'s', why: 'That treats silicon like copper. Heat frees more of silicon\'s electrons. Its resistance falls, so its current rises.' }],
    why: 'Same voltage: more ohms let less current through. Copper\'s resistance rises, so its current dips. Silicon\'s resistance falls, so its current **rises**.',
    foot: 'Pure silicon follows this. Diodes and transistors have other elements added, so not always.' },
];
