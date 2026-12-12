// canvas: core
// Lesson i1, The magnetic circuit: a closed steel core (0.3 m path, 8 cm², μr 1000) with a 500-turn coil on its left
// limb fed from a cell, the triangle MMF over Φ and S, and the ledger of MMF, reluctances and flux (all example values,
// as the lesson says). Current 0 to 3 A, air gap 0 to 2 mm (the canvas's defaults). Questions on the current hide the
// ledger, so the MMF row never gives the working away; the "now you" steps use 0.5 mWb and a 1.5 mm gap, never the
// panel's 0.6 A, 1 mm or 2 mm.
const STEPS = [
  { name: 'A circuit for flux', mode: 'explore', section: 1,
    text: 'Why is a transformer core a closed loop of iron? Iron carries flux far better than air. So a closed loop of iron gives the flux an easy path all the way round. Then a small current makes plenty of flux. That closed path is a [[magnetic circuit]].\n\nThe coil\'s push is its MMF: the current times the turns. It is measured in ampere-turns, At. Slide the current. More push drives more flux, just as more volts drive more amps.',
    read: 'Why is a transformer core a closed loop of iron? Iron carries flux far better than air. So a closed loop of iron gives the flux an easy path all the way round. Then a small current makes plenty of flux. That closed path is a magnetic circuit.\n\nThe coil\'s push is its MMF: the current times the turns. It is measured in ampere-turns, At. More push drives more flux, just as more volts drive more amps.',
    state: { view: 'magnetic', I: 0.6, gap: 0, triangle: false, controls: ['I'] },
    foot: 'Push the iron too hard and it saturates. Then the real flux falls short of the rule.' },

  { name: 'Double the current', mode: 'quiz', section: 1,
    task: 'The coil\'s current doubles, from 0.2 A to 0.4 A, on the same core. What happens to the flux?',
    state: { view: 'magnetic', I: 0.4, gap: 0, triangle: false, ask: 'phi', controls: [] },
    options: [
      { label: 'It doubles', right: true, why: 'Right. Twice the current is twice the push. The same core lets twice the flux through.' },
      { label: 'It stays the same', why: 'That treats the flux as set by the core alone. The core only holds the flux back. The push decides how much goes round, and the push has doubled.' },
      { label: 'It goes up four times', why: 'That squares the change, the way power goes with current squared. Flux follows the push in step, like current follows voltage. Twice the push gives twice the flux.' },
      { label: 'It halves', why: 'That runs the wrong way. More current means more push. More push drives more flux round the same core, not less.' }],
    why: 'The push goes from 500 × 0.2 = 100 At to 500 × 0.4 = 200 At. The core holds the flux back as before. So twice the push drives **twice the flux**.',
    foot: 'The coil has 500 turns, an example value.' },

  { name: 'How hard the path is', mode: 'explore', section: 2,
    text: 'What makes a path hard for flux? The same things that set a cable\'s resistance: length, area and material. How hard a path is for flux is its [[reluctance]], S.\n\nThe rule: `S = l ÷ (μ × A)`. Read it as reluctance equals length, divided by permeability times area. This core comes to **300,000 At/Wb**, ampere-turns per weber. Slide the current: S stays the same, like a cable\'s ohms.',
    read: 'What makes a path hard for flux? The same things that set a cable\'s resistance: length, area and material. How hard a path is for flux is its reluctance, S.\n\nThe rule: `S = l ÷ (μ × A)`. Read it as reluctance equals length, divided by permeability times area. This core comes to **300,000 At/Wb**, ampere-turns per weber. S stays the same at any current, like a cable\'s ohms.',
    state: { view: 'magnetic', I: 0.6, gap: 0, triangle: false, controls: ['I'] },
    foot: 'Example core: a 0.3 m path, 8 cm² (0.0008 m²) of steel, μr 1000. μ is μ0 × μr.' },

  { name: 'Ohm\'s law for flux', mode: 'explore', section: 3,
    text: 'How much flux will a given push drive? Flux is MMF over reluctance, as current is volts over ohms. The rule: `Φ = MMF ÷ S`. It is the VIR triangle with new letters.\n1. Find the push: MMF = 500 × 0.6 = 300 At.\n2. Cover Φ, one over the other: Φ = 300 ÷ 300,000.\n3. Divide: Φ = 0.001 Wb, which is **1 mWb**.',
    state: { view: 'magnetic', I: 0.6, gap: 0, cover: 'Φ', controls: [] },
    foot: 'Φ is in webers, Wb. 1 mWb is a thousandth of a weber.' },

  { name: 'Now you: half the flux', mode: 'quiz', section: 4,
    task: 'Same core, no gap: S is 300,000 At/Wb. What coil current puts 0.5 mWb round it?',
    state: { view: 'magnetic', I: 0.3, gap: 0, cover: 'MMF', ledger: false, ask: 'I', controls: ['I'] },
    answer: { value: 0.3, unit: 'A', decimals: 1, slips: [
      { value: 150, why: 'That is the MMF, in ampere-turns. The coil shares it over its 500 turns: 150 ÷ 500.' },
      { value: 300, why: 'That leaves the flux in milliwebers. Put it in webers first: 0.5 mWb is 0.0005 Wb. Then MMF = 0.0005 × 300,000 = 150 At.' },
      { value: 0.6, why: 'That is the current for 1 mWb. Half the flux needs half the push, so half the current.' }] },
    hint: 'Cover MMF: MMF = Φ × S, with Φ in webers. Then share the MMF over the 500 turns.',
    why: 'Quick way: half the flux needs half the push. So halve the 0.6 A that gave 1 mWb: 0.6 ÷ 2 = **0.3 A**.\nThe triangle gives the same:\n1. Cover MMF: MMF = Φ × S = 0.0005 × 300,000.\n2. Multiply: MMF = 150 At.\n3. Share it over the turns: I = 150 ÷ 500 = 0.3 A.',
    foot: 'A milliweber is a thousandth of a weber: 0.5 mWb is 0.0005 Wb.' },

  { name: 'A narrow cut of air', mode: 'explore', section: 5,
    text: 'Can a cut just 1 mm wide really matter? Open the gap to 1 mm. Watch Φ in the panel under the triangle.\n\nThe flux falls from 1.0 mWb to 0.23 mWb. That is under a quarter of the flux.',
    read: 'Can a cut just 1 mm wide really matter? With a 1 mm gap open, the flux falls from 1.0 mWb to 0.23 mWb. That is under a quarter of the flux.',
    still: { gap: 1 },
    state: { view: 'magnetic', I: 0.6, gap: 0, cover: 'Φ', controls: ['gap'] },
    foot: 'The gap is drawn far wider than 1 mm, so you can see it.' },

  { name: 'Why so much?', mode: 'quiz', section: 5,
    task: 'The 1 mm gap is a tiny part of the 0.3 m path. Yet it cuts the flux a great deal. Why?',
    state: { view: 'magnetic', I: 0.6, gap: 1, cover: 'Φ', ask: 'Sg', controls: [] },
    options: [
      { label: 'Air carries flux 1000 times worse', right: true, why: 'Right. Air\'s μr is about 1, the iron\'s 1000. So 1 mm of air holds the flux back like 1 m of iron.' },
      { label: 'The gap breaks the circuit for flux', why: 'Some flux still goes round: look at Φ. Air carries flux, just badly. The gap adds reluctance, but it does not break the circuit like a switch.' },
      { label: 'The gap makes the path much longer', why: 'The path grows by just 1 mm, on top of 300 mm. Length alone could not cut the flux this much. It is the air\'s poor permeability that does it.' },
      { label: 'The air wastes the flux as heat', why: 'A steady flux uses no power to cross a gap, so nothing heats up. The gap stores energy in its field instead. It holds the flux back because air carries flux so poorly.' }],
    why: 'Air\'s μr is about 1, the iron\'s 1000. So 1 mm of air acts like 1 m of iron. The gap adds **1,000,000 At/Wb**.',
    foot: '1 mm is a third of one percent of the 0.3 m path.' },

  { name: 'Add the gap in series', mode: 'explore', section: 6,
    text: 'How much flux do the 300 At drive now? The gap sits in series with the iron, so their reluctances add, like resistors.\n1. Swap the gap for iron: 1 mm of air acts like 1 m of iron.\n2. Scale: 0.3 m gave 300,000, so 1 m gives 1,000,000 At/Wb.\n3. Add them: S = 300,000 + 1,000,000 = 1,300,000 At/Wb.\n4. Cover Φ: Φ = 300 ÷ 1,300,000 ≈ **0.23 mWb**.',
    state: { view: 'magnetic', I: 0.6, gap: 1, cover: 'Φ', controls: [] },
    foot: 'The flux falls from 1 mWb to 0.23 mWb: under a quarter.' },

  { name: 'Now you: a 1.5 mm gap', mode: 'quiz', section: 6,
    task: 'Now the gap is 1.5 mm. You want 0.5 mWb round the core. What coil current do you need?',
    state: { view: 'magnetic', I: 1.8, gap: 1.5, cover: 'MMF', ledger: false, ask: 'I', controls: ['I'] },
    answer: { value: 1.8, unit: 'A', decimals: 1, slips: [
      { value: 0.3, why: 'That leaves out the gap. Its reluctance adds to the iron\'s, so you need far more push.' },
      { value: 1.5, why: 'That leaves out the iron. The iron\'s 300,000 At/Wb is still in series with the gap. Add it before you cover MMF.' },
      { value: 900, why: 'That is the MMF, in ampere-turns. The coil shares it over its 500 turns: 900 ÷ 500.' }] },
    hint: '1.5 mm of air acts like 1.5 m of iron. Find its reluctance, add the iron\'s, then cover MMF.',
    why: '1. Swap the gap for iron: 1.5 mm of air acts like 1.5 m of iron, which is 1,500,000 At/Wb.\n2. Add the iron: S = 300,000 + 1,500,000 = 1,800,000 At/Wb.\n3. Cover MMF: MMF = 0.0005 × 1,800,000 = 900 At.\n4. Share it over the turns: I = 900 ÷ 500 = **1.8 A**.',
    foot: 'The core and coil are the same: a 0.3 m path and 500 turns.' },

  { name: 'Win the flux back', mode: 'synthesise', section: 6,
    text: 'Put it together. The gap adds reluctance, so the same push drives less flux. More push can win it back.\n\nOpen the 1 mm gap. Then raise the current until Φ reads 1.0 mWb again. How many times the current did it take?',
    read: 'Put it together. The gap adds reluctance, so the same push drives less flux. More push can win it back.\n\nWith the 1 mm gap, 2.6 A puts the 1.0 mWb back. That is over four times the 0.6 A it took with no gap.',
    still: { gap: 1, I: 2.6 },
    state: { view: 'magnetic', I: 0.6, gap: 0, controls: ['gap', 'I'] },
    foot: 'Close the gap at a high current and the iron saturates. Then the rule no longer holds.' },

  { name: 'A contactor pulls in', mode: 'quiz', section: 6,
    task: 'A DC contactor pulls in, and the gap in its iron shuts. Its coil current stays the same. What happens to the flux?',
    state: { view: 'magnetic', I: 0.6, gap: 0, cover: 'Φ', ask: 'phi', controls: [] },
    options: [
      { label: 'It rises a lot: the reluctance falls', right: true, why: 'Right. With the gap shut, the reluctance falls a long way. The same MMF drives far more flux.' },
      { label: 'It stays the same: the current sets it', why: 'The current sets the push, not the flux. The flux is the push divided by the reluctance. Shut the gap and the reluctance falls, so the flux rises.' },
      { label: 'It rises a little: the path is shorter', why: 'The path is only a millimetre or so shorter. That alone changes little. The big change is losing the air, which held the flux back like a long run of iron.' },
      { label: 'It falls: the flux has less room', why: 'Shutting the gap gives the flux an easier path, not a tighter one. Iron carries flux far better than the air did. So the flux rises.' }],
    why: 'Shutting the gap takes out the air\'s big reluctance. Cover Φ: the same MMF over a much smaller S. So the flux **rises a lot**.',
    foot: 'An AC contactor coil is different. Its supply voltage sets the flux, so its current falls as the gap shuts.' },
];
