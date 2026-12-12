// canvas: reducer
// Lesson i2, Mesh analysis: a current round each window. The network: supply A, 28 V behind 2 Ω; a shared 4 Ω load;
// supply B on the E2 slider (16 to 32 V, opening on 24 V) behind 4 Ω. Mesh A: 28 = 6IA − 4IB; mesh B:
// −E2 = 8IB − 4IA, so IA = 2IB + E2 ÷ 4 and 28 = 8IB + 1.5 × E2. At 24 V: IB = −1 A, IA = 4 A, load 5 A, 20 V.
// The card's own questions use other settings, so the panel never works them: at 20 V, IA = 4.5 A and IB = −0.25 A
// (load 4.75 A); at 32 V, IB = −2.5 A and IA = 3 A (load 5.5 A); at 16 V, IB = +0.5 A and IA = 5 A (supply B
// charging). The supermesh: a 4 A source in the middle and a 4 Ω load on the right give IA = 2 A, IB = 6 A; the
// question's 1 A source gives 28 = 6IA + 4, IA = 4 A and IB = 5 A, the load's current.
// The network goes on every step (the canvas's own checks work the default charger network, so LESSON keeps it).
const LESSON = { names: ['supply A', 'supply B'] };
const MESH = [{ kind: 'src', E: 28, r: 2, name: 'supply A' }, { kind: 'R', R: 4, name: 'load' }, { kind: 'src', E: 'E2', r: 4, name: 'supply B' }];
const SUPER = [{ kind: 'src', E: 28, r: 2, name: 'supply A' }, { kind: 'I', I: 4, name: 'source' }, { kind: 'R', R: 4, name: 'load' }];
const SUPER1 = [{ kind: 'src', E: 28, r: 2, name: 'supply A' }, { kind: 'I', I: 1, name: 'source' }, { kind: 'R', R: 4, name: 'load' }];
const STEPS = [
  { name: 'A current round each window', mode: 'explore', section: 1,
    text: 'What if each window had its own current, going round and round it? Draw one in each window, both clockwise: IA on the left, IB on the right. Each is a [[mesh current]]. Two windows need two equations, where plain Kirchhoff took three.\n\nTurn supply B up and watch IB grow more negative. A minus just means it really flows anticlockwise.',
    read: 'What if each window had its own current, going round and round it? Draw one in each window, both clockwise: IA on the left, IB on the right. Each is a [[mesh current]]. Two windows need two equations, where plain Kirchhoff took three.\n\nWith supply B turned up to 28 V, IB grows more negative, from −1 A to −1.75 A. A minus just means it really flows anticlockwise.',
    still: { E2: 28 },
    state: { branches: MESH, E2: 24, mesh: true, sums: true, controls: ['E2'] },
    foot: 'Drawn small to learn on: with 2 nodes, nodal would need just 1 equation. Mesh wins with fewer meshes than nodes.' },

  { name: 'The shared load', mode: 'quiz', section: 1,
    task: 'Say supply B is set to 20 V: IA = 4.5 A and IB = −0.25 A, both clockwise. What current flows down through the load?',
    options: [
      { label: '4.75 A', right: true, why: 'In the load, IA runs down and IB runs up. So the load carries their difference: 4.5 − (−0.25) = 4.75 A.' },
      { label: '4.25 A', why: 'That adds the two: 4.5 + (−0.25). Both do pass through the load. But clockwise round each window, they run through it opposite ways. So one counts plus and the other minus.' },
      { label: '4.5 A', why: 'That is IA alone. The load sits in both windows, so IB passes through it too. It runs the opposite way, so take it away.' },
      { label: '0.25 A', why: 'That is the size of IB alone. The load sits in both windows, so IA passes through it as well.' },
    ],
    why: 'Clockwise, IA runs down through the load and IB runs up it. So the load carries IA − IB = 4.5 − (−0.25) = 4.75 A. Taking away a minus adds.',
    state: { branches: MESH, E2: 20, amps: [2], ask: 'I2' },
    foot: 'Example values: supply B turned down from 24 V to 20 V.' },

  { name: 'The shared branch', mode: 'explore', section: 2,
    text: 'What flows in the branch two windows share? Both mesh currents pass through it, running opposite ways. So one counts plus and the other minus. A branch on the outside is in one window only. It carries just that window\'s current.\n\nThe rule: a shared branch carries one mesh current minus the other. Down the load, that is IA − IB = 4 − (−1) = **5 A**.\n\nTurn supply B. The load always carries IA − IB.',
    read: 'What flows in the branch two windows share? Both mesh currents pass through it, running opposite ways. So one counts plus and the other minus. A branch on the outside is in one window only. It carries just that window\'s current.\n\nThe rule: a shared branch carries one mesh current minus the other. Down the load, that is IA − IB = 4 − (−1) = **5 A**.\n\nAt every setting of supply B, the load carries IA − IB.',
    state: { branches: MESH, E2: 24, mesh: true, sums: true, controls: ['E2'] },
    foot: 'Taking away a minus adds: 4 − (−1) = 4 + 1 = 5.' },

  { name: 'Walk round mesh A', mode: 'explore', section: 3,
    text: 'Walk round mesh A, clockwise. You pass up through supply A, from − to +, so its 28 V counts plus. The drops must add up to it.\n1. The 2 Ω drops 2IA. The load carries IA − IB, so it drops 4(IA − IB).\n2. Write the loop rule: 28 = 2IA + 4(IA − IB).\n3. Multiply out the bracket: 28 = 2IA + 4IA − 4IB.\n4. Add the IA terms: **28 = 6IA − 4IB**.\nThat is your current times your mesh\'s 6 Ω, minus your neighbour\'s times the shared 4 Ω. So the shared load carries your mesh current minus your neighbour\'s.',
    state: { branches: MESH, E2: 24, mesh: true, loop: 1, drops: true, sums: true },
    foot: 'The drawn drops agree: 8 V across the 2 Ω and 20 V across the load make 28 V.' },

  { name: 'Mesh B\'s equation', mode: 'quiz', section: 3,
    task: 'Walk round mesh B, clockwise. Which equation do you get?',
    options: [
      { label: '−24 = 8IB − 4IA', right: true, why: 'Supply B pushes against IB, so its 24 V goes in with a minus. All of mesh B is 4 + 4 = 8 Ω. It shares 4 Ω with mesh A.' },
      { label: '24 = 8IB − 4IA', why: 'That gives supply B a plus. Clockwise, IB runs down through supply B, from + to −. So supply B pushes against IB, and its 24 V goes in with a minus.' },
      { label: '−24 = 4IB − 4IA', why: 'That uses only supply B\'s own 4 Ω. IB flows round the whole mesh: supply B\'s 4 Ω and the shared 4 Ω. That makes 8 Ω.' },
      { label: '−24 = 8IB + 4IA', why: 'That adds the neighbour\'s current. In the shared load, IA runs the other way to IB. So it comes in with a minus: − 4IA.' },
    ],
    why: '1. Supply B pushes against IB: −24.\n2. Mesh B is 4 + 4 = 8 Ω: 8IB.\n3. The shared 4 Ω: − 4IA.\nSo **−24 = 8IB − 4IA**.',
    state: { branches: MESH, E2: 24, mesh: true, loop: 2, ask: 'IB' },
    foot: 'Example values: supply B is 24 V behind 4 Ω.' },

  { name: 'Solve the pair', mode: 'explore', section: 4,
    text: 'Now solve the pair by substitution.\n1. Mesh B: −24 = 8IB − 4IA. Add 4IA + 24 to both sides: 4IA = 8IB + 24.\n2. Divide by 4: IA = 2IB + 6.\n3. Put it into mesh A: 28 = 6(2IB + 6) − 4IB.\n4. Multiply out: 28 = 12IB + 36 − 4IB.\n5. Gather the IB terms: 28 = 8IB + 36.\n6. Take 36 from both sides: −8 = 8IB.\n7. Divide by 8: **IB = −1 A**.\n8. Work back: IA = 2 × (−1) + 6 = **4 A**.',
    state: { branches: MESH, E2: 24, mesh: true, sums: true },
    foot: 'A calculator\'s equation mode solves the same pair: key in 6, −4, 28, then −4, 8, −24.' },

  { name: 'Now you: supply B at 32 V', mode: 'quiz', section: 4,
    task: 'Now you. Say supply B is turned up to 32 V. Solve the pair. What current does the load take?',
    answer: { value: 5.5, unit: 'A', decimals: 1, slips: [
      { value: 5, why: 'That is the load\'s current with supply B at 24 V. Mesh B changes: −32 = 8IB − 4IA.' },
      { value: 0.5, why: 'That adds the mesh currents: 3 + (−2.5). In the load they run opposite ways, so take one from the other: 3 − (−2.5).' },
      { value: 3, why: 'That is IA, supply A\'s current. The load carries IA − IB = 3 − (−2.5).' },
      { value: 2.5, why: 'That is the size of IB, supply B\'s current. The load carries IA − IB = 3 − (−2.5).' },
      { value: 1.5, why: 'That gives supply B a plus. Clockwise, IB runs down through supply B, from + to −. So its 32 V goes in with a minus: −32 = 8IB − 4IA.' },
      { value: 8, why: 'That used only supply B\'s 4 Ω for mesh B. IB flows round the whole mesh, so use 4 + 4 = 8 Ω: −32 = 8IB − 4IA.' },
    ] },
    hint: 'Mesh B: −32 = 8IB − 4IA. Get IA on its own, put it into 28 = 6IA − 4IB, then take IB from IA.',
    why: '1. Mesh B: −32 = 8IB − 4IA, so IA = 2IB + 8.\n2. Into mesh A: 28 = 6(2IB + 8) − 4IB = 8IB + 48.\n3. Solve: 8IB = −20, so IB = −2.5 A. Then IA = 2 × (−2.5) + 8 = 3 A.\n4. The load: IA − IB = 3 − (−2.5) = **5.5 A**.',
    state: { branches: MESH, E2: 32, amps: [2], ask: 'I2' },
    foot: 'Example values: only supply B has changed, from 24 V to 32 V.' },

  { name: 'Read the answers and check', mode: 'explore', section: 5,
    text: 'What does IB = −1 A mean? A negative mesh current really flows the other way. So 1 A flows up out of supply B\'s + terminal: it is delivering.\n\nCheck the volts. A supply\'s terminals give its EMF minus its own drop: V = E − Ir. Read it: terminal volts = EMF − current × its own resistance.\n1. Cover V: the load has 5 A × 4 Ω = 20 V.\n2. Supply A: 28 V − 4 A × 2 Ω = 20 V.\n3. Supply B: 24 V − 1 A × 4 Ω = 20 V.',
    state: { branches: MESH, E2: 24, amps: true, drops: true, sums: true, triangle: 'VIR', cover: 'V' },
    foot: 'All three branches join the same two rails, so their volts must agree.' },

  { name: 'Supply B turned down', mode: 'quiz', section: 5,
    task: 'Say supply B is turned down to 16 V, and IA comes out at 5 A. Is supply B delivering power, or taking it in?',
    options: [
      { label: 'Taking power in', right: true, why: 'IB comes out at +0.5 A, so it flows clockwise. Clockwise, it runs down into supply B\'s + terminal. So supply B is being charged.' },
      { label: 'Delivering power', why: 'A positive mesh current just flows clockwise. Clockwise, IB runs down through supply B, into its + terminal. Current flowing in at + means it takes power in.' },
      { label: 'Neither: no current flows', why: 'IB passes zero only near 18.7 V. At 16 V, mesh A gives IB = +0.5 A, so current does flow in supply B.' },
    ],
    why: '1. Mesh A with IA = 5 A: 28 = 6 × 5 − 4IB, so IB = +0.5 A.\n2. Positive means clockwise: down into supply B\'s + terminal.\nSo supply B **takes power in**: it is being charged.',
    state: { branches: MESH, E2: 16, mesh: true, loop: 2, ask: 'IB' },
    foot: 'Example values: supply B turned down from 24 V to 16 V.' },

  { name: 'The watts balance too', mode: 'synthesise', section: 5,
    text: 'Now turn supply B from 16 V up to 32 V and watch both. The load always carries IA − IB. Near 18.7 V, IB passes zero and supply B changes column. Below that it takes power in; above it, it delivers.\n\nAt every setting, the watts delivered match the watts used.',
    read: 'From 16 V up to 32 V, the load always carries IA − IB. Near 18.7 V, IB passes zero and supply B changes column. Below that it takes power in; above it, it delivers.\n\nAt every setting, the watts delivered match the watts used.',
    still: { E2: 16 },
    state: { branches: MESH, E2: 24, mesh: true, sums: true, panel: 'ledger', controls: ['E2'] },
    foot: 'Two checks that agree, volts and watts, are worth trusting.' },

  { name: 'A current source: the supermesh', mode: 'explore', section: 6,
    text: 'Now change the network. The middle branch becomes a 4 A current source: a supply that holds its current fixed. Supply B goes, and the load moves to the right.\n\nA loop through the source would bring in its unknown voltage. So walk round the outside of both meshes, skipping the source: a [[supermesh]].\n1. The 2 Ω carries IA, and the load carries IB: 28 = 2IA + 4IB.\n2. Up the middle flows IB − IA. The source sets it to 4 A: IB = IA + 4.\n3. Substitute: 28 = 2IA + 4(IA + 4) = 6IA + 16.\n4. Solve: 6IA = 12, so **IA = 2 A**. The load carries IB = 6 A.',
    state: { branches: SUPER, mesh: true, loop: 'super', drops: true, sums: true },
    foot: 'An ideal current source holds exactly 4 A; a real one only comes close.' },

  { name: 'Now you: a 1 A source', mode: 'quiz', section: 6,
    task: 'Now you. Say the source holds 1 A instead of 4 A. What current does the load take?',
    answer: { value: 5, unit: 'A', decimals: 1, slips: [
      { value: 6, why: 'That is the load\'s current with the 4 A source. The source\'s equation changes: IB = IA + 1.' },
      { value: 4, why: 'That is IA, supply A\'s current. The load is on the outside of mesh B, so it carries IB.' },
      { value: 4.33, why: 'That turned the source round: IB = IA − 1. The source pushes up, and up the middle flows IB − IA. So IB = IA + 1.' },
      { value: 4.67, why: 'That leaves the source out: 28 ÷ 6. The source still links the meshes: IB = IA + 1.' },
      { value: 7, why: 'That puts all 28 V across the 4 Ω load. Supply A\'s own 2 Ω drops some first.' },
    ] },
    hint: 'Walk the supermesh: 28 = 2IA + 4IB. The source gives IB = IA + 1. Substitute; the load carries IB.',
    why: '1. Walk the supermesh: 28 = 2IA + 4IB.\n2. The source: IB = IA + 1.\n3. Substitute: 28 = 2IA + 4(IA + 1) = 6IA + 4.\n4. Solve: 6IA = 24, so IA = 4 A and IB = 5 A.\n5. The load is on the outside of mesh B, so it carries **IB = 5 A**.',
    state: { branches: SUPER1, amps: [3], loop: 'super', ask: 'I3' },
    foot: 'Example values: an ideal source of 1 A between the meshes.' },
];
