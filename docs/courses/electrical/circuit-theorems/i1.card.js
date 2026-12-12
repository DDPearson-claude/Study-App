// canvas: reducer
// Lesson i1, Choosing a method: count first, check after. The network: a 28 V charger behind 0.5 Ω (I_1, drawn up),
// a 5 Ω load (I_3, drawn down) and a 24 V battery behind 1 Ω (I_2, drawn up). At 28 V: 16I_3 = 80, so I_3 = 5 A,
// I_1 = 6 A and I_2 = −1 A (1 A into the battery); 168 W delivered = 18 + 1 + 125 + 24 W used.
// The card's own questions use the charger at 30 V, so the panel never works them: 16I_3 = 84, I_3 = 5.25 A,
// rails 26.25 V, I_1 = 7.5 A, 2.25 A into the battery, which takes in 24 × 2.25 = 54 W (225 W delivered =
// 171 W in the resistors + 54 W). The last question adds a second charger (26 V behind 1 Ω): four branches.
const LESSON = {
  branches: [
    { kind: 'src', E: 'E1', r: 0.5, name: 'charger', box: true, cur: 'I_1' },
    { kind: 'R', R: 5, name: 'load', cur: 'I_3' },
    { kind: 'src', E: 24, r: 1, name: 'battery', box: true, cur: 'I_2' },
  ],
};
const FOUR = [
  { kind: 'src', E: 28, r: 0.5, name: 'charger 1' },
  { kind: 'src', E: 26, r: 1, name: 'charger 2' },
  { kind: 'R', R: 5, name: 'load' },
  { kind: 'src', E: 24, r: 1, name: 'battery' },
];
const STEPS = [
  { name: 'Two sources, one load', mode: 'explore', section: 1,
    text: 'A charger and a battery both feed one load. Each sits on its own [[branch]]: a path from the top rail to the bottom rail. How much current does each carry? Series and parallel rules cannot tell you. They need one supply, and here two push at once.\n\nTurn the charger down and watch the battery\'s arrow turn round.',
    read: 'A charger and a battery both feed one load. Each sits on its own [[branch]]: a path from the top rail to the bottom rail. How much current does each carry? Series and parallel rules cannot tell you. They need one supply, and here two push at once.\n\nWith the charger turned down to 24 V, the battery\'s arrow has turned round. Now the battery helps feed the load.',
    still: { E1: 24 },
    state: { E1: 28, amps: 'named', sums: true, controls: ['E1'] },
    foot: 'Example values: a 28 V charger behind 0.5 Ω, and a 24 V battery behind 1 Ω.' },

  { name: 'Charger turned up', mode: 'quiz', section: 1,
    task: 'Say you turn the charger up from 28 V. What happens to the current into the battery?',
    options: [
      { label: 'It grows', right: true, why: 'The charger pushes harder, so the voltage between the rails rises. The battery\'s 1 Ω gets more volts across it, so more current flows in.' },
      { label: 'It shrinks', why: 'The charger does push harder. But that lifts the voltage between the rails. The battery stays at 24 V, so a higher rail pushes more current into it.' },
      { label: 'It stays the same', why: 'A battery holds its own voltage, not its current. Its current depends on how far the rails sit above its 24 V. Turn the charger up and that gap grows.' },
      { label: 'It turns round', why: 'That happens when you turn the charger down. The battery only helps once the rails fall below its 24 V. Turning the charger up lifts them further above it.' },
    ],
    why: 'Turning the charger up lifts the voltage between the rails. The battery stays at 24 V, so its 1 Ω gets more volts. More current flows in.',
    state: { E1: 28, amps: [3], ask: 'I3' },
    foot: 'The charger is drawn as a fixed EMF behind a fixed resistance.' },

  { name: 'Three currents, three equations', mode: 'explore', section: 2,
    text: 'This is plain Kirchhoff: give each branch its own current. How many equations do you need? One for each unknown current. Three branches carry three currents, so you write three:\n1. Junction: I₃ = I₁ + I₂. The load takes what both send.\n2. Charger loop: 28 = 0.5I₁ + 5I₃. Its 28 V shares out between its 0.5 Ω and the load.\n3. Battery loop: 24 = 1 × I₂ + 5I₃. Its 24 V shares out the same way.\nThe other junction and the outside loop only repeat these.',
    state: { E1: 28, amps: 'named', sums: true, loop: 1, drops: true },
    foot: 'Round the shaded charger loop, 3 V across the 0.5 Ω and 25 V across the load make 28 V.' },

  { name: 'Substitute and solve', mode: 'explore', section: 3,
    text: 'The simplest way is substitution. Write each source\'s current using the load\'s current, I₃.\n1. The load drops 5I₃, so the charger\'s 0.5 Ω drops 28 − 5I₃.\n2. Cover I: I₁ = (28 − 5I₃) ÷ 0.5 = 56 − 10I₃. Dividing by 0.5 just doubles.\n3. The same for the battery\'s 1 Ω: I₂ = 24 − 5I₃.\n4. Into the junction: I₃ = (56 − 10I₃) + (24 − 5I₃) = 80 − 15I₃.\n5. Add 15I₃ to both sides, as with any x: 16I₃ = 80.\n6. Divide by 16: **I₃ = 5 A**.',
    state: { E1: 28, amps: 'named', sums: true, triangle: 'VIR', cover: 'I' },
    foot: 'Work back: I₁ = 56 − 50 = 6 A, and I₂ = 24 − 25 = −1 A, as the arrows show.' },

  { name: 'Now you: the charger at 30 V', mode: 'quiz', section: 3,
    task: 'Now you. Say the charger is turned up to 30 V. What current does the load take?',
    answer: { value: 5.25, unit: 'A', decimals: 2, slips: [
      { value: 5, why: 'That is the load\'s current at 28 V. At 30 V the charger\'s term changes: I₁ = (30 − 5I₃) ÷ 0.5 = 60 − 10I₃.' },
      { value: 5.6, why: 'That forgot the I₃ on the left. I₃ = 84 − 15I₃ has I₃ on both sides. Add 15I₃ to both: 16I₃ = 84.' },
      { value: 7.5, why: 'That is the charger\'s current, I₁. The load\'s current is I₃: solve 16I₃ = 84 first.' },
      { value: 7.64, why: 'That divided the 30 by 0.5 but not the 5I₃. Divide the whole drop: (30 − 5I₃) ÷ 0.5 = 60 − 10I₃.' },
      { value: 6, why: 'That puts the charger\'s whole 30 V across the 5 Ω load. Its own 0.5 Ω drops some first, and the battery joins in.' },
    ] },
    hint: 'Write I₁ = (30 − 5I₃) ÷ 0.5 and I₂ = 24 − 5I₃. Put both into I₃ = I₁ + I₂.',
    why: '1. Cover I: I₁ = (30 − 5I₃) ÷ 0.5 = 60 − 10I₃.\n2. The battery: I₂ = 24 − 5I₃.\n3. Into the junction: I₃ = (60 − 10I₃) + (24 − 5I₃) = 84 − 15I₃.\n4. Gather the I₃ terms: 16I₃ = 84.\n5. Divide by 16: **I₃ = 5.25 A**.',
    state: { E1: 30, amps: [2], ask: 'I2', triangle: 'VIR', cover: 'I' },
    foot: 'Example values: only the charger has changed, from 28 V to 30 V.' },

  { name: 'Read the minus sign', mode: 'explore', section: 4,
    text: 'What does I₂ = −1 A mean? I₂ is counted going up, out of the battery. The minus says it really flows the other way. So 1 A flows into the battery\'s + terminal: it is charging.\n\nWhy? Call the bottom rail 0 V. The load has 5 A × 5 Ω = 25 V across it. So the top rail, tagged A, sits at 25 V. That is 25 − 24 = 1 V above the battery. Cover I: 1 V ÷ 1 Ω = 1 A flows in.',
    state: { E1: 28, amps: 'named', sums: true, nodes: true, triangle: 'VIR', cover: 'I' },
    foot: 'A source can also be a load: a battery on charge takes power in.' },

  { name: 'Now you: into the battery', mode: 'quiz', section: 4,
    task: 'Back to the charger at 30 V, where the load takes 5.25 A. How much current flows into the battery?',
    answer: { value: 2.25, unit: 'A', decimals: 2, accept: [-2.25], slips: [
      { value: 1, why: 'That is the figure at 28 V. At 30 V the load has 5.25 × 5 = 26.25 V across it. That is 2.25 V above the battery\'s 24 V.' },
      { value: 3.75, why: 'That is the drop across the charger\'s 0.5 Ω: 30 − 26.25. The battery\'s 1 Ω has 26.25 − 24 = 2.25 V across it.' },
      { value: 7.5, why: 'That is the charger\'s current, I₁. The battery gets only what the load does not take: 7.5 − 5.25.' },
      { value: 12.75, why: 'That adds the charger\'s 7.5 A and the load\'s 5.25 A. The charger\'s current splits: the load takes 5.25 A, and the battery gets the rest.' },
      { value: 26.25, why: 'That is the voltage between the rails, not a current. Take away the battery\'s 24 V, then cover I.' },
    ] },
    hint: 'Cover V for the load: 5.25 × 5. Take away the battery\'s 24 V. Then cover I for its 1 Ω.',
    why: '1. Cover V for the load: V = 5.25 × 5 = 26.25 V, the voltage between the rails.\n2. The battery\'s 1 Ω has 26.25 − 24 = 2.25 V across it.\n3. Cover I: I = 2.25 ÷ 1 = **2.25 A**, into the battery.\nSo I₂ = −2.25 A. The battery charges harder than at 28 V.',
    state: { E1: 30, amps: [3], ask: 'I3', triangle: 'VIR', cover: 'I' },
    foot: 'Example values: the charger at 30 V, the battery still 24 V behind 1 Ω.' },

  { name: 'Every watt is used', mode: 'explore', section: 5,
    text: 'How do you know the answer is right? Follow the energy. The rule: watts delivered = watts used.\n1. Cover P: the charger delivers 6 A × 28 V = 168 W.\n2. The three resistors use 18 W, 1 W and 125 W.\n3. The charging battery takes in 1 A × 24 V = 24 W.\n4. Add the used side: 18 + 1 + 125 + 24 = **168 W**. It balances.',
    state: { E1: 28, amps: 'named', sums: true, panel: 'ledger', triangle: 'PIV', cover: 'P' },
    foot: 'A resistor always uses power, I × I × R: the charger\'s 0.5 Ω takes 6 × 6 × 0.5 = 18 W.' },

  { name: 'Now you: the battery\'s watts', mode: 'quiz', section: 5,
    task: 'Back to the charger at 30 V: 2.25 A flows into the battery. How many watts does the battery take in?',
    answer: { value: 54, unit: 'W', decimals: 0, slips: [
      { value: 59.06, why: 'That used the 26.25 V between the rails. Part of that drops across the battery\'s 1 Ω. The battery itself takes in its EMF times its current: 2.25 × 24.' },
      { value: 67.5, why: 'That used the charger\'s 30 V. Use the battery\'s own EMF, 24 V.' },
      { value: 5.06, why: 'That is the power lost in the battery\'s 1 Ω: 2.25 × 2.25 × 1. The battery itself takes in 2.25 × 24.' },
      { value: 24, why: 'That is the figure at 28 V, with 1 A flowing in. Now 2.25 A flows in.' },
      { value: 10.67, why: 'That divides 24 by 2.25. Cover P: I and V sit side by side, so multiply.' },
    ] },
    hint: 'Cover P: P = I × V, with the battery\'s 24 V EMF as the V.',
    why: '1. Cover P: P = I × V.\n2. Use the battery\'s own EMF: P = 2.25 × 24.\n3. **P = 54 W**, taken in, on the used side.\nCheck: the charger delivers 7.5 × 30 = 225 W. The resistors use 171 W, and 171 + 54 = 225 W.',
    state: { E1: 30, amps: 'named', sums: true, panel: 'ledger', ask: 'ledger:battery', triangle: 'PIV', cover: 'P' },
    foot: 'Example values: the charger at 30 V, the battery still 24 V behind 1 Ω.' },

  { name: 'Watch the ledger', mode: 'synthesise', section: 5,
    text: 'Now turn the charger from 24 V up to 30 V and watch the ledger. Below about 26.4 V the battery sits in the delivered column: it helps feed the load. Above it, the battery moves to the used column: it is charging.\n\nAt every setting, the two totals match.',
    read: 'From 24 V up to 30 V, the ledger changes. Below about 26.4 V the battery sits in the delivered column: it helps feed the load. Above it, the battery moves to the used column: it is charging.\n\nAt every setting, the two totals match.',
    still: { E1: 24 },
    state: { E1: 28, amps: 'named', sums: true, panel: 'ledger', controls: ['E1'] },
    foot: 'When the watts will not balance, look for a wrong sign first.' },

  { name: 'Count first', mode: 'explore', section: 6,
    text: 'That took three equations. Could fewer do? Count before you write. A [[mesh]] is a window of the drawing: a loop with no loop inside it.\n\nHere there are 2 nodes and 2 meshes. Mesh analysis writes one equation per mesh: two. Nodal writes one per node, except the 0 V one: just one. Fewer nodes than meshes: nodal. Fewer meshes than nodes: mesh.',
    state: { E1: 28, ring: 'nodes', loop: 1, tally: true },
    foot: 'One load that changes: Thevenin. Each source\'s share wanted: superposition.' },

  { name: 'A second charger', mode: 'quiz', section: 6,
    task: 'Say a second charger joins on its own branch: four branches in all. How many equations would plain Kirchhoff need?',
    options: [
      { label: 'Four: one per branch current', right: true, why: 'Four branches carry four unknown currents, so you need four equations. One junction and three window loops give them.' },
      { label: 'Five: both junctions and three loops', why: 'With two nodes, the second junction equation only repeats the first. So it adds nothing new. Four unknown currents need just four equations: one junction and three window loops.' },
      { label: 'One: one per node, minus 0 V', why: 'One equation is nodal analysis, where the unknown is a node voltage. Plain Kirchhoff\'s unknowns are the four branch currents, so it needs four.' },
      { label: 'Three: one per window', why: 'One per window is mesh analysis, with a current round each window. Plain Kirchhoff gives every branch its own current, so four unknowns need four equations.' },
    ],
    why: 'Plain Kirchhoff needs one equation per branch current: 4. Count first, though. With 3 meshes, mesh analysis needs 3. With 2 nodes, nodal needs just 1.',
    state: { branches: FOUR, ring: 'nodes', tally: true, ask: 'tally' },
    foot: 'Example values: a second charger of 26 V behind 1 Ω.' },
];
