// canvas: sim
// Lesson i3, Simulating before building. Module 6's network: a 28 V charger behind 0.5 Ω and a 24 V battery behind
// 1 Ω feed a 5 Ω load; node A is the top rail, node 0 the bottom rail. The hand column solves the drawing, the
// simulator column the netlist. The panel works node A at 25 V (part 3), the short's 56 + 24 = 80 A (part 4) and a
// 50 Ω slip at 26.5 V (part 5), so the card's own questions use other cases: what the simulator gives when the netlist
// matches, the load's current with the short (0 A), which way a 2 Ω slip moves node A (down, to 22.9 V), and node A
// with a 1 Ω slip (80 = 4 × V_A, so 20 V), and what a match proves. No free slider shows the simulator's answers
// before those questions: step 1's slider shows the netlist only, and the synthesise step's comes after them.
// Fixes after review: step 2 gives the node balance's sign rule (the battery's −1 A); a "Fix the slip" step sits
// between the 1 Ω "now you" and the match question, so no two quizzes run together; the match question now comes
// before the summing-up, which says why a match does not prove the built circuit.
const LESSON = { RL: { min: 1, max: 50, step: 1, value: 5 }, drawn: 5 };
const STEPS = [
  { name: 'Try it before you build it', mode: 'explore', section: 1,
    text: 'Could you try a circuit out before you build it? A [[circuit simulator]] does just that. You describe the circuit as a [[netlist]]: one line for each part. Each line gives the part, the two nodes it joins and its value.\n\nDrag the load\'s value. Only the netlist changes. The drawing keeps its 5 Ω.',
    read: 'Could you try a circuit out before you build it? A [[circuit simulator]] does just that. You describe the circuit as a [[netlist]]: one line for each part. Each line gives the part, the two nodes it joins and its value.\n\nChange the load\'s value in the netlist, and only the netlist changes. The drawing keeps its 5 Ω.',
    state: { RL: 5, parts: ['netlist'], focus: 'load', controls: ['RL'] },
    foot: 'SPICE is one well-known simulator for circuits. Tools such as Simulink simulate whole systems.' },

  { name: 'It balances each node', mode: 'explore', section: 2,
    text: 'How does the simulator get its answers? The same way you do by hand. It balances each node: current in equals current out.\n\nThe balance counts both sources as feeding node A. Their currents add up to the load\'s current. If one comes out negative, it really flows the other way. Here the battery is charging, so its current is −1 A. The charger\'s 6 A + (−1 A) = 5 A, the load\'s current.\n\nEach resistance becomes a conductance, 1 ÷ R: 2 S, 1 S and 0.2 S. A bigger network just means more balances.',
    state: { RL: 5, parts: ['netlist', 'balance'] },
    foot: 'Every netlist picks one node as 0 V. Here it is the bottom rail, node 0.' },

  { name: 'What will the simulator say?', mode: 'quiz', section: 2,
    task: 'The netlist matches the drawing, line for line. Your hand answer puts node A at 25 V. What will the simulator give?',
    options: [
      { label: '25 V, the same as your answer', right: true, why: 'Right. It writes the same balance from the same values. So it gets the same 25 V.' },
      { label: '28 V, the charger\'s voltage', why: 'The charger loses some volts in its own 0.5 Ω as it sends current. So node A sits below its 28 V. The simulator solves that balance just as you do.' },
      { label: '24 V, the battery\'s voltage', why: 'The battery is taking in current, so node A must sit above its 24 V. Current flows from the higher voltage to the lower.' },
    ],
    why: '1. The netlist matches the drawing, so the values are the same.\n2. The simulator writes the same balance you would.\n3. So it gets the same answer: **25 V**.',
    state: { RL: 5, parts: ['netlist', 'columns', 'balance'], ask: 'sim' },
    foot: 'A simulator does by computer the same node analysis you do on paper.' },

  { name: 'Check it by hand', mode: 'explore', section: 3,
    text: 'Can you trust the simulator\'s 25 V? Check it by hand first. Call node A\'s voltage V, and solve it:\n1. Write the balance: 2 × (28 − V) + 1 × (24 − V) = 0.2 × V.\n2. Multiply out: 56 − 2V + 24 − V = 0.2V.\n3. Collect like terms, as with any x: 80 = 3.2V.\n4. Divide by 3.2: V = **25 V**.\nBoth columns say 25 V. They agree.',
    state: { RL: 5, parts: ['netlist', 'columns', 'balance'] },
    foot: 'The currents check too: 6 A from the charger = 1 A into the battery + 5 A in the load.' },

  { name: 'A fault on screen', mode: 'quiz', section: 4,
    task: 'Why simulate, if you can work it by hand? You can try a fault you would never try on real kit. Put a short across the load: node A falls to 0 V. What current does the 5 Ω load take?',
    options: [
      { label: '0 A', right: true, why: 'Right. The short holds node A at 0 V. With no voltage across it, the load takes no current.' },
      { label: '5 A', why: 'That is the load\'s current before the fault. The short pulls node A down to 0 V. With 0 V across it, the load takes nothing.' },
      { label: '80 A', why: 'That is the current in the short itself. The short has no resistance, so all the current takes it. The load has 0 V across it, so it takes none.' },
    ],
    why: 'The short holds node A at 0 V, so the load has 0 V across it. Cover I in the VIR triangle: I = 0 ÷ 5 = **0 A**.',
    state: { RL: 5, short: true, parts: ['netlist', 'columns', 'balance'], ask: 'IL' },
    foot: 'The model\'s short is ideal: no resistance at all. A real one has a little.' },

  { name: 'The fault currents', mode: 'explore', section: 4,
    text: 'Now work what flows. Node A is at 0 V, so each source\'s whole voltage sits across its own resistance. Cover I in the VIR triangle: I = V ÷ R.\n1. The charger: I = 28 ÷ 0.5 = 56 A.\n2. The battery: I = 24 ÷ 1 = 24 A.\n3. Both flow into the short: 56 + 24 = **80 A**.\nSwitch the short off and on to compare.',
    read: 'Now work what flows. Node A is at 0 V, so each source\'s whole voltage sits across its own resistance. Cover I in the VIR triangle: I = V ÷ R.\n1. The charger: I = 28 ÷ 0.5 = 56 A.\n2. The battery: I = 24 ÷ 1 = 24 A.\n3. Both flow into the short: 56 + 24 = **80 A**.',
    still: { short: true },
    state: { RL: 5, short: true, parts: ['netlist', 'columns', 'balance'], controls: ['short'] },
    foot: 'A real battery usually has far less resistance inside it than 1 Ω. So a real short would draw far more.' },

  { name: 'A typing slip', mode: 'quiz', section: 5,
    task: 'The simulator solves the netlist you typed. Say the load is typed as 2 Ω, not 5 Ω. Where will it put node A?',
    options: [
      { label: 'Below 25 V', right: true, why: 'Right. A 2 Ω load draws more current than 5 Ω. More current loses more volts in the 0.5 Ω and the 1 Ω. So node A sits lower.' },
      { label: 'Above 25 V', why: 'That is what a lighter load does, such as 50 Ω. A 2 Ω load is heavier: it draws more current. More current loses more volts inside the sources, so node A drops.' },
      { label: 'At 25 V, as drawn', why: 'That is your hand answer, for the circuit as drawn. The simulator never sees the drawing. It solves the netlist, and the netlist says 2 Ω.' },
    ],
    why: '1. The netlist says 2 Ω, a heavier load, so more current flows.\n2. More current loses more volts in the 0.5 Ω and the 1 Ω.\n3. So node A sits **below 25 V**: the simulator says 22.9 V.',
    state: { RL: 2, parts: ['netlist', 'columns'], ask: 'simVA' },
    foot: 'A wrong value gives an answer that looks just as sure as a right one.' },

  { name: 'Find the slip', mode: 'explore', section: 5,
    text: 'Your 25 V and the simulator\'s 22.9 V disagree. One of them is wrong, so find which before you trust either.\n\nCheck each netlist line against the drawing. The load\'s line says 2 Ω, but the drawing says 5 Ω. The balance shows it too: 0.5 × V, where yours has 0.2 × V.',
    state: { RL: 2, focus: 'load', parts: ['netlist', 'columns', 'balance'] },
    foot: 'When they disagree, check values, connections and units first.' },

  { name: 'Now you: a 1 Ω slip', mode: 'quiz', section: 5,
    task: 'Now the load is typed as 1 Ω. Work out by hand where the simulator will put node A.',
    read: 'Now the load is typed as 1 Ω. Where will the simulator put node A?',
    answer: { value: 20, unit: 'V', decimals: 0, slips: [
      { value: 25, why: 'That is the circuit as drawn, with its 5 Ω load. The simulator solves the netlist, where the load is 1 Ω. So its balance has 1 × V on the right.' },
      { value: 22.9, why: 'That is the 2 Ω slip from before. A 1 Ω load is 1 S, so the right-hand side is 1 × V.' },
      { value: 26.7, why: 'That leaves the load out of the balance. The 1 Ω load still takes current, so keep 1 × V on the right.' },
      { value: 15.2, why: 'That puts the resistances where the conductances go. Turn each into 1 ÷ R first: 0.5 Ω is 2 S, and 1 Ω is 1 S.' },
    ] },
    hint: 'A 1 Ω load is 1 S. So 2 × (28 − V) + 1 × (24 − V) = 1 × V.',
    why: '1. A 1 Ω load is 1 S: 2 × (28 − V) + 1 × (24 − V) = 1 × V.\n2. Multiply out: 56 − 2V + 24 − V = V.\n3. Collect like terms: 80 = 4V.\n4. Divide by 4: V = **20 V**.',
    state: { RL: 1, focus: 'load', parts: ['netlist', 'columns'], ask: 'simVA' },
    foot: '1 Ω typed for 5 Ω is an example slip: one wrong digit.' },

  { name: 'Fix the slip', mode: 'explore', section: 5,
    text: 'Retype the load as 5 Ω, as drawn, and run it again. Now both columns read 25 V, and they agree.\n\nSo a hand check catches a typing slip. Check every line of the netlist before you trust its answer.',
    state: { RL: 5, focus: 'load', parts: ['netlist', 'columns'] },
    foot: 'A model is quick to change and run again, far quicker than a rebuild.' },

  { name: 'What a match proves', mode: 'quiz', section: 5,
    task: 'The netlist is fixed, and both columns read 25 V again. What does that match prove?',
    options: [
      { label: 'Your sums and the model agree', right: true, why: 'Right. The simulator solved what you typed, and your sums give the same. The built circuit still needs testing.' },
      { label: 'The built circuit will work as drawn', why: 'Your sums and the model both start from the same drawing, so a drawing mistake fools both. The model also leaves things out, such as how a real charger controls its output. Only testing proves the built circuit.' },
      { label: 'No prototype or testing is needed now', why: 'A prototype still teaches practical things, such as how easy the design is to make. And only testing proves the built circuit. A model can do neither.' },
    ],
    why: 'A match shows **your sums and the model agree**. Both start from the same drawing, and the model leaves things out. So only testing proves the built circuit.',
    state: { RL: 5, parts: ['netlist', 'columns'], ask: 'agree' },
    foot: 'Keep the model with the calculation pack, so someone else can run it again.' },

  { name: 'What a match tells you', mode: 'synthesise', section: 5,
    text: 'Drag the load\'s value. The simulator follows the netlist, and yours follows the drawing. Bring it back to 5 Ω and they agree.\n\nA match means the model and your sums agree. Both start from the same drawing. A mistake in the drawing gives them both the same wrong answer. The model also leaves things out, such as how a real charger controls its output. So only testing the built circuit proves it.',
    read: 'As the load\'s value in the netlist moves, the simulator follows it, and yours follows the drawing. Back at 5 Ω, they agree.\n\nA match means the model and your sums agree. Both start from the same drawing. A mistake in the drawing gives them both the same wrong answer. The model also leaves things out, such as how a real charger controls its output. So only testing the built circuit proves it.',
    state: { RL: 5, parts: ['netlist', 'columns', 'balance'], controls: ['RL'] },
    foot: 'A prototype still teaches practical things, such as how easy the design is to make.' },
];
