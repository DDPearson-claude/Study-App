// canvas: reducer
// Lesson i3, Nodal analysis. The network: the charger on the E1 slider (opening on 28 V) behind 0.5 Ω (2 S), the
// load on the RL slider (1 to 12 Ω, opening on 5 Ω) and a 24 V battery behind 1 Ω (1 S); the bottom rail is 0 V and
// the top rail is node A. Balance: (2 + 1 + G) × VA = 2 × E1 + 24. At 28 V and 5 Ω: 80 ÷ 3.2 = 25 V; 6 A in,
// 5 A to the load, 1 A into the battery.
// The card's own questions use other settings, so the panel never works them: at 1 Ω, VA = 20 V and the charger
// gives 2 × 8 = 16 A; with the charger at 26.5 V and a 2 Ω load, 3.5 × VA = 77, so VA = 22 V; the quick way with
// the charger at 30 V and a 1 Ω load, 4 × VA = 84, so VA = 21 V.
// The supernode bridge: a 12 V supply, four 1 Ω resistors, a 2 V source from A to B (+ at B): VA = 5 V, VB = 7 V.
// The question's bridge has a 0.5 Ω top-left resistor and a 3 V source: 36 = 5VA + 6, VA = 6 V, VB = 9 V, and the
// supply gives 2 × 6 + 3 = 15 A.
const LESSON = {
  branches: [
    { kind: 'src', E: 'E1', r: 0.5, name: 'charger', box: true },
    { kind: 'R', R: 'RL', name: 'load' },
    { kind: 'src', E: 24, r: 1, name: 'battery', box: true },
  ],
  names: ['supply', 'source'],
};
const BRIDGE = { view: 'bridge', E: 12, TL: 1, TR: 1, BL: 1, BR: 1, mid: 'src', Em: 2, names: { top: '', left: 'A', right: 'B', bottom: '0 V' } };
const STEPS = [
  { name: 'Read each node from 0 V', mode: 'explore', section: 1,
    text: 'Clip your black lead to the bottom rail and call it 0 V. That point is the [[reference node]]. Use the node joined to the most sources: here the bottom rail touches both. Put the red lead on the top rail, node A. The tag shows that reading, VA: the [[node voltage]] of A.\n\nTurn the load\'s resistance down. It draws more, VA falls, and below 24 V the battery\'s arrow turns round.',
    read: 'Clip your black lead to the bottom rail and call it 0 V. That point is the [[reference node]]. Use the node joined to the most sources: here the bottom rail touches both. Put the red lead on the top rail, node A. The tag shows that reading, VA: the [[node voltage]] of A.\n\nWith the load\'s resistance turned down to 2 Ω, it draws more and VA falls below 24 V. The battery\'s arrow turns round: now it helps feed the load.',
    still: { RL: 2 },
    state: { E1: 28, RL: 5, nodes: true, amps: 'arrows', controls: ['RL'] },
    foot: 'On a real board this is live testing: use fused test leads and your live-testing procedure.' },

  { name: 'Move the black lead', mode: 'quiz', section: 1,
    task: 'Say you clip the black lead to the top rail instead, and call that 0 V. What happens to the load\'s current?',
    options: [
      { label: 'It stays the same', right: true, why: 'Every reading drops by the same 25 V. The load\'s current depends on the difference across it, and that does not change.' },
      { label: 'It stops, as node A is now 0 V', why: 'That treats VA as the load\'s drop. The drop is the difference between its two ends. Now the bottom rail reads −25 V, so the difference is still 25 V.' },
      { label: 'It turns round', why: 'The bottom rail now reads −25 V, a negative number. But the top end is still the higher one. So the current still flows down through the load.' },
    ],
    why: 'Moving 0 V shifts every reading by the same amount. A current depends only on the difference across its resistor, so none changes.',
    state: { E1: 28, RL: 5, nodes: true, amps: [2], ask: 'I2' },
    foot: 'Example values: a 28 V charger, a 5 Ω load and a 24 V battery.' },

  { name: 'A difference over a resistance', mode: 'explore', section: 2,
    text: 'How much current flows through a resistor between two nodes? Cover I: the drop over the resistance. The drop is the difference between its two ends.\nThe rule: I = (V₁ − V₂) ÷ R. Read it as: one end\'s voltage minus the other\'s, over the resistance.\n\nTurn R upside down to get [[conductance]], G = 1 ÷ R, in siemens, S. Then I = G × (V₁ − V₂): you multiply instead of divide. The charger holds the bottom of its 0.5 Ω at 28 V, and the top is at VA. Its 0.5 Ω is 2 S, so its current is 2 × (28 − VA).',
    state: { E1: 28, RL: 5, ring: 'top', nodes: true, triangle: 'VIR', cover: 'I' },
    foot: 'Current flows from the higher end to the lower. Only differences count, so the 0 V point changes no current.' },

  { name: 'Now you: the charger\'s current', mode: 'quiz', section: 2,
    task: 'Now you. Say the load\'s resistance is turned down to 1 Ω, and node A falls to 20 V. What current flows in through the charger\'s 0.5 Ω?',
    answer: { value: 16, unit: 'A', decimals: 0, slips: [
      { value: 56, why: 'That is 2 × 28, the charger\'s side alone. The current depends on the difference across the 0.5 Ω: 2 × (28 − 20).' },
      { value: 40, why: 'That is 20 ÷ 0.5, node A\'s voltage over the resistance. The drop across the 0.5 Ω is the difference between its ends: 28 − 20 = 8 V.' },
      { value: 4, why: 'That multiplies the 8 V by 0.5 Ω. Cover I: V sits over R, so divide by 0.5, or multiply by the conductance, 2 S.' },
      { value: 8, why: 'That is the drop across the 0.5 Ω, 28 − 20 = 8 V. Now cover I: 8 ÷ 0.5, or 2 × 8.' },
    ] },
    hint: 'The charger holds its end of the 0.5 Ω at 28 V. Its conductance is 2 S. Multiply: 2 × (28 − 20).',
    why: '1. The drop across the 0.5 Ω: 28 − 20 = 8 V.\n2. Its conductance: G = 1 ÷ 0.5 = 2 S.\n3. Cover I: I = 8 ÷ 0.5 = **16 A**, into node A. With G it is 2 × 8, the same.',
    state: { E1: 28, RL: 1, nodes: true, amps: [1], ask: 'I1', triangle: 'VIR', cover: 'I' },
    foot: 'Example values: the charger is still 28 V behind 0.5 Ω.' },

  { name: 'Balance node A', mode: 'explore', section: 3,
    text: 'What must be true at node A? The current in equals the current out, as at any node. Write each current as G times a difference. Then the only unknown left is VA.\n\nThe rule: balance the currents at every node except 0 V. You need no loop equations at all.\n\nTurn the load\'s resistance. In always equals out.',
    read: 'What must be true at node A? The current in equals the current out, as at any node. Write each current as G times a difference. Then the only unknown left is VA.\n\nThe rule: balance the currents at every node except 0 V. You need no loop equations at all. At every load, in equals out.',
    state: { E1: 28, RL: 5, ring: 'top', nodes: true, amps: true, sums: true, controls: ['RL'] },
    foot: 'Predict first: VA must sit below the charger\'s 28 V, or it could not push current in.' },

  { name: 'Worked: find VA', mode: 'explore', section: 4,
    text: 'Find VA with the 5 Ω load.\n1. Turn each resistance into a conductance: charger 2 S, battery 1 S, load 0.2 S.\n2. In equals out: 2 × (28 − VA) + 1 × (24 − VA) = 0.2 × VA.\n3. Multiply out: 56 − 2VA + 24 − VA = 0.2VA.\n4. Add like terms, as with any x: 80 − 3VA = 0.2VA.\n5. Bring the VA terms to one side: 80 = 3.2VA.\n6. Divide by 3.2: **VA = 25 V**.',
    state: { E1: 28, RL: 5, ring: 'top', nodes: true, amps: true, sums: true },
    foot: 'Check: 6 A in from the charger = 1 A into the battery + 5 A into the load.' },

  { name: 'Now you: a new setting', mode: 'quiz', section: 4,
    task: 'Now you. Say the charger is set to 26.5 V and the load is 2 Ω. Balance node A. What voltage is it at?',
    answer: { value: 22, unit: 'V', decimals: 0, slips: [
      { value: 25.67, why: 'That leaves the load out. The load\'s 0.5 S takes current out of node A too: 0.5 × VA.' },
      { value: 15.4, why: 'That used the load\'s 2 Ω as its conductance. Turn it upside down: G = 1 ÷ 2 = 0.5 S.' },
      { value: 22.86, why: 'That kept the charger at 28 V. It is now 26.5 V: 2 × (26.5 − VA).' },
      { value: 14.43, why: 'That added the source voltages without their conductances. The charger\'s term is 2 × 26.5 = 53.' },
    ] },
    hint: 'Conductances: charger 2 S, battery 1 S, load 0.5 S. In equals out: 2 × (26.5 − VA) + 1 × (24 − VA) = 0.5 × VA.',
    why: '1. Conductances: charger 2 S, battery 1 S, load 0.5 S.\n2. In equals out: 2 × (26.5 − VA) + 1 × (24 − VA) = 0.5 × VA.\n3. Multiply out: 53 − 2VA + 24 − VA = 0.5VA.\n4. Add like terms: 77 − 3VA = 0.5VA.\n5. Gather the VA terms: 77 = 3.5VA.\n6. Divide by 3.5: **VA = 22 V**.',
    state: { E1: 26.5, RL: 2, nodes: true, ask: 'VA' },
    foot: 'Example values: the charger turned down a little, and a heavier load.' },

  { name: 'The quick way', mode: 'explore', section: 5,
    text: 'Look at the balance again. The 3.2 was 2 + 1 + 0.2: every conductance joined to node A. The 80 was 2 × 28 + 1 × 24: each source\'s voltage times its conductance.\n\nThe rule: (sum of G at the node) × V = sum of (G × V) at its neighbours. Read it: add up the conductances at the node, and multiply by its voltage. That equals each neighbour\'s voltage times its G, all added up. A neighbour is the far end of each resistor: here 28 V, 24 V and 0 V. A neighbour at 0 V adds nothing. The line under the drawing is that rule, written straight down.',
    state: { E1: 28, RL: 5, ring: 'top', nodes: true, quick: true },
    foot: 'Next time, write the quick line straight down and skip four steps of working.' },

  { name: 'Now you: the quick way', mode: 'quiz', section: 5,
    task: 'Now you, the quick way. Say the charger is at 30 V and the load is 1 Ω. What voltage is node A at?',
    answer: { value: 21, unit: 'V', decimals: 0, slips: [
      { value: 20, why: 'That is node A with the charger at 28 V. Now the charger\'s term is 2 × 30 = 60.' },
      { value: 28, why: 'That leaves the load out of the sum of G. The load\'s 1 S counts: 2 + 1 + 1 = 4.' },
      { value: 13.5, why: 'That added the voltages without their conductances. The right side is 2 × 30 + 1 × 24 = 84.' },
    ] },
    hint: 'Sum of G: 2 + 1 + 1. Sum of G × V: 2 × 30 + 1 × 24. Then divide.',
    why: '1. Write it down: (2 + 1 + 1) × VA = 2 × 30 + 1 × 24.\n2. Add up each side: 4 × VA = 84.\n3. Divide by 4: **VA = 21 V**.\nThe battery then gives 1 × (24 − 21) = 3 A, helping the charger.',
    state: { E1: 30, RL: 1, nodes: true, quick: true, ask: 'VA' },
    foot: 'Example values: the charger at 30 V, and a 1 Ω load.' },

  { name: 'Turn the load', mode: 'synthesise', section: 5,
    text: 'Now turn the load\'s resistance from 12 Ω down to 1 Ω. A smaller resistance has a bigger G. In the quick line, only the load\'s G changes. The sum of G grows, and the other side stays at 80. So VA = 80 ÷ (2 + 1 + G) falls. At 3 Ω, VA is 24 V and the battery\'s arrow vanishes. Below that, the battery turns round and helps the charger.',
    read: 'From 12 Ω down to 1 Ω, the load\'s G grows. The sum of G grows, and the other side stays at 80. So VA = 80 ÷ (2 + 1 + G) falls. At 3 Ω, VA is 24 V and the battery\'s arrow vanishes. Below that, the battery turns round and helps the charger.',
    still: { RL: 2 },
    state: { E1: 28, RL: 5, nodes: true, amps: true, sums: true, quick: true, readouts: ['GL'], controls: ['RL'] },
    foot: 'A real charger limits its current; this one is drawn as a fixed 28 V behind 0.5 Ω.' },

  { name: 'A source between two nodes', mode: 'explore', section: 6,
    text: 'What if a source joins two nodes with no resistor of its own? Here a 2 V source joins A to B, + at B. It has no G, so you cannot write its current. Ring A, B and the source as one [[supernode]]. Its current stays inside the ring.\n1. Balance the ring, in = out: (12 − VA) + (12 − VB) = VA + VB.\n2. Gather: 24 = 2VA + 2VB. Halve: VA + VB = 12.\n3. B is on the + side: VB = VA + 2.\n4. Substitute: 2VA + 2 = 12, so **VA = 5 V** and VB = 7 V.\nPress Supply only to make the source a plain wire: both then sit at 6 V.',
    read: 'What if a source joins two nodes with no resistor of its own? Here a 2 V source joins A to B, + at B. It has no G, so you cannot write its current. Ring A, B and the source as one [[supernode]]. Its current stays inside the ring.\n1. Balance the ring, in = out: (12 − VA) + (12 − VB) = VA + VB.\n2. Gather: 24 = 2VA + 2VB. Halve: VA + VB = 12.\n3. B is on the + side: VB = VA + 2.\n4. Substitute: 2VA + 2 = 12, so **VA = 5 V** and VB = 7 V.\nWithout the source, both would sit at 6 V.',
    state: Object.assign({}, BRIDGE, { BR: 1, on: 'both', meters: false, ring: 'super', nodes: true, amps: true, offers: ['both', 'only1'], controls: ['on'] }),
    foot: 'A 12 V supply and four 1 Ω resistors: each 1 Ω is 1 S, so each current is its voltage difference.' },

  { name: 'Now you: the supply\'s current', mode: 'quiz', section: 6,
    task: 'Now you. Say the top-left resistor is 0.5 Ω and the source is 3 V, with B still on its + side. What current does the 12 V supply give?',
    answer: { value: 15, unit: 'A', decimals: 1, slips: [
      { value: 12, why: 'That is only the current down to A, 2 × (12 − 6). The supply also feeds B through its 1 Ω: 12 − 9 = 3 A more.' },
      { value: 14, why: 'That leaves the 3 V source out, as a gap. Balance the ring and add the source\'s equation: VA = 6 V, VB = 9 V.' },
      { value: 13.8, why: 'That put A on the source\'s + side. B is on its + side, so B is higher: VB = VA + 3.' },
      { value: 6, why: 'That is VA, a voltage. The supply\'s current is the two currents leaving it: 2 × (12 − 6) + (12 − 9).' },
    ] },
    hint: 'Balance the ring: 2 × (12 − VA) + (12 − VB) = VA + VB. Add VB = VA + 3. Then add the two currents leaving the supply.',
    why: '1. Balance the ring: 2 × (12 − VA) + (12 − VB) = VA + VB.\n2. Gather: 36 = 3VA + 2VB.\n3. Add the source, VB = VA + 3: 36 = 5VA + 6, so VA = 6 V and VB = 9 V.\n4. The supply\'s current: 2 × (12 − 6) + (12 − 9) = 12 + 3 = **15 A**.',
    state: Object.assign({}, BRIDGE, { TL: 0.5, Em: 3, BR: 1, on: 'both', meters: true, ask: 'Is' }),
    foot: 'A general example: every other resistor is still 1 Ω.' },
];
