// canvas: network
// Lesson i3, Series-parallel networks. The lesson's network: 24 V, R1 = 2 Ω, then R2 = 18 Ω and R3 = 9 Ω in parallel
// (pair 6 Ω, RT 8 Ω, 3 A; R1 drops 6 V, the pair 18 V; 1 A and 2 A). The questions use a second network so the panel
// never works them: R1 = 2 Ω with R2 = 20 Ω and R3 = 5 Ω (pair 100 ÷ 25 = 4 Ω, RT 6 Ω, 4 A, pair 16 V, I3 = 3.2 A,
// I2 = 0.8 A); then R3 = 20 Ω (pair 10 Ω, RT 12 Ω, 2 A, pair 20 V, I2 = 1 A).
// The slider tops (R1 14 Ω, R2 and R3 20 Ω) cover every value the steps use, and put RT at 14 + 10 = 24 Ω with every
// control at its highest, the supply's own figure: the canvas registers an RT readout on every page, and the self-test
// would otherwise read the drawn RT label at a second value as an echo of it.
const LESSON = { V: { value: 24 }, R1: { value: 2, max: 14 }, R2: { value: 18, max: 20 }, R3: { value: 9, max: 20 } };
const STEPS = [
  { name: 'Fold it into one', mode: 'explore', section: 1,
    text: 'How do you find the currents when some parts are in series and some in parallel? You need no new formula. Just shrink the network, find the supply current, then expand back.\n\nPress the buttons to fold it up. The ammeter holds 3 A all the way. So the one resistor at the end draws just what the whole network draws: it is the network\'s [[equivalent resistance]].',
    read: 'How do you find the currents when some parts are in series and some in parallel? You need no new formula. Just shrink the network, find the supply current, then expand back.\n\nFolded into one resistor, it still draws 3 A from the supply. That one resistor is the network\'s [[equivalent resistance]].',
    still: { reduce: 2 },
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, meter: 'A', amps: 'arrows', controls: ['reduce'] },
    foot: 'A 24 V DC supply with 2 Ω, 18 Ω and 9 Ω, as an example.' },

  { name: 'Colour the nodes', mode: 'explore', section: 2,
    text: 'Which parts are in parallel? Colour the wires to see. A wire has next to no resistance, so it loses next to no volts. Each unbroken run sits at one voltage: a [[node]], with its own colour and letter.\n\nR2 and R3 both run from B to C, the same two nodes, so they are in parallel. Turn R1: B\'s voltage moves, but R2 and R3 always share it.',
    read: 'Which parts are in parallel? Colour the wires to see. A wire has next to no resistance, so it loses next to no volts. Each unbroken run sits at one voltage: a [[node]], with its own colour and letter.\n\nR2 and R3 both run from B to C, the same two nodes, so they are in parallel. Whatever R1 is, R2 and R3 share B\'s voltage.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, nodes: true, controls: ['R1'] },
    foot: 'Every voltage is measured from the supply\'s negative terminal, called 0 V.' },

  { name: 'In series, or not?', mode: 'quiz', section: 2,
    task: 'R1 and R2 meet at node B. Are they in series?',
    options: [
      { label: 'No: B also feeds R3, so the current splits', right: true, why: 'Series needs a node that goes nowhere else. B runs on to R3 as well, so only part of R1\'s current reaches R2.' },
      { label: 'Yes: they are joined end to end at B', why: 'Joined end to end is not enough. In series, all the current through one must pass through the other. B also runs to R3, so some of R1\'s current goes that way instead.' },
      { label: 'Yes: they carry the same current', why: 'R1 carries the whole supply current, but at B it splits between R2 and R3. So R2 carries only part of it. That is exactly why they are not in series.' },
      { label: 'No: they share B, so they are in parallel', why: 'Parallel needs both ends on the same two nodes. R1 runs from A to B and R2 from B to C, so they share only one end. One shared node makes neither series nor parallel.' },
    ],
    why: 'In series, the node between two parts goes nowhere else. B also runs to R3, so R1\'s current splits there. R1 is in series with the R2 and R3 pair as a whole.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, nodes: true, meter: 'A', amps: ['R2'], ask: 'I2', controls: [] },
    foot: 'A run of wire is drawn perfect, with no resistance, so it sits at one voltage all along.' },

  { name: 'Shrink the pair', mode: 'explore', section: 3,
    text: 'Which group do you combine first? Any plain pair: here R2 and R3, in parallel. Write the pair as R2 ∥ R3, read "R2 in parallel with R3". Product over sum: `R2 ∥ R3 = R2 × R3 ÷ (R2 + R3)`, the two multiplied over the two added.\n1. Put in the numbers: R2 ∥ R3 = 18 × 9 ÷ (18 + 9).\n2. Multiply and add: R2 ∥ R3 = 162 ÷ 27.\n3. Divide: **R2 ∥ R3 = 6 Ω**, less than 9 Ω.\nTurn R3 and the pair stays below its smaller branch.',
    read: 'Which group do you combine first? Any plain pair: here R2 and R3, in parallel. Write the pair as R2 ∥ R3, read "R2 in parallel with R3". Product over sum: `R2 ∥ R3 = R2 × R3 ÷ (R2 + R3)`, the two multiplied over the two added.\n1. Put in the numbers: R2 ∥ R3 = 18 × 9 ÷ (18 + 9).\n2. Multiply and add: R2 ∥ R3 = 162 ÷ 27.\n3. Divide: **R2 ∥ R3 = 6 Ω**, less than 9 Ω.\nA parallel pair always stays below its smaller branch.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, readouts: ['Rpair'], controls: ['R3'] },
    foot: 'Two equal branches make half of one: 18 Ω with 18 Ω makes 9 Ω.' },

  { name: 'Now you: a new pair', mode: 'quiz', section: 3,
    task: 'Swap in a new pair, as an example: R2 = 20 Ω and R3 = 5 Ω. What is R2 ∥ R3?',
    answer: { value: 4, unit: 'Ω', decimals: 0, slips: [
      { value: 25, why: 'That adds them, the series rule. Side by side, the pair gives the current two paths, so it comes out less than its smaller branch, 5 Ω.' },
      { value: 100, why: 'That is the product, 20 × 5. Product over sum then divides it by the sum: 100 ÷ 25.' },
      { value: 12.5, why: 'That is the average of the two. A parallel pair is always less than its smaller branch, so it must come out under 5 Ω.' },
      { value: 0.25, why: 'That is 1/20 + 1/5, the reciprocals added but not turned back over. Product over sum skips the reciprocals: 100 ÷ 25.' },
    ] },
    hint: 'Product over sum: the two multiplied, over the two added.',
    why: 'Product over sum:\n1. R2 ∥ R3 = 20 × 5 ÷ (20 + 5).\n2. R2 ∥ R3 = 100 ÷ 25.\n3. **R2 ∥ R3 = 4 Ω**, less than the 5 Ω branch, as it must be.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 20, R3: 5, readouts: ['Rpair'], ask: 'Rpair', controls: [] },
    foot: 'Example values, picked so the sums come out whole.' },

  { name: 'What the supply sees', mode: 'explore', section: 4,
    text: 'What does the supply see now? Swap the pair for one 6 Ω block, and the network is a single chain, 2 Ω then 6 Ω. Fold that into one resistor too:\n1. Add the series part: RT = 2 + 6 = 8 Ω.\n2. Cover I: I = V ÷ RT.\n3. Put in the numbers: I = 24 ÷ 8 = **3 A**.\nAll 3 A passes through R1. Only at the pair does it split.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, reduce: 2, meter: 'A', triangle: 'VIR', cover: 'I', controls: [] },
    foot: '8 Ω is more than the bigger part, 6 Ω, as a series total always is.' },

  { name: 'Now you: the supply current', mode: 'quiz', section: 4,
    task: 'Your new network: R1 is 2 Ω and your pair is 4 Ω. What current does the 24 V supply give?',
    answer: { value: 4, unit: 'A', decimals: 0, slips: [
      { value: 12, why: 'That is 24 ÷ 2, as if the supply saw only R1. R1 and the pair are in series, so add them first.' },
      { value: 6, why: 'That is 24 ÷ 4, as if the supply saw only the pair. R1 is in series with it, so it counts too.' },
      { value: 0.889, why: 'That adds all three as if in series: 2 + 20 + 5 = 27 Ω. R2 and R3 share the current, so together they count as their 4 Ω pair.' },
      { value: 144, why: 'That multiplies, 24 × 6. Cover I in the triangle: V sits over R, so divide.' },
    ] },
    hint: 'Add R1 and the pair to get RT. Then cover I: I = V ÷ RT.',
    why: '1. Add the series part: RT = 2 + 4 = 6 Ω.\n2. Cover I: I = V ÷ RT.\n3. Put in the numbers: I = 24 ÷ 6 = **4 A**.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 20, R3: 5, meter: 'A', ask: 'I', triangle: 'VIR', cover: 'I', controls: [] },
    foot: 'The supply holds 24 V whatever current it gives; a real battery sags a little under load.' },

  { name: 'Expand back out', mode: 'explore', section: 5,
    text: 'How much does each part get? Undo the shrinking, a stage at a time:\n1. Cover V for R1: V1 = 3 × 2 = 6 V.\n2. Cover V for the pair: V2 = 3 × 6 = 18 V, on both branches.\n3. Cover I for each branch: I2 = 18 ÷ 18 = 1 A, and I3 = 18 ÷ 9 = **2 A**.\nCheck: 6 + 18 = 24 V, and 1 + 2 = 3 A.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, drops: true, amps: 'arrows', triangle: 'VIR', cover: 'V', controls: [] },
    foot: 'The 9 Ω branch takes twice the 18 Ω branch\'s current, so its arrow is twice as long.' },

  { name: 'Now you: expand yours', mode: 'quiz', section: 5,
    task: 'Back to your new network: 4 A flows into your 4 Ω pair. What current flows through R2, the 20 Ω branch?',
    answer: { value: 0.8, unit: 'A', decimals: 1, slips: [
      { value: 1.2, why: 'That puts the whole 24 V across R2: 24 ÷ 20. R1 takes its share first, so the pair gets only 4 × 4 = 16 V.' },
      { value: 4, why: 'That is the whole supply current. At the pair it splits between R2 and R3, and R2 takes only its share.' },
      { value: 3.2, why: 'That is R3\'s current, 16 ÷ 5. R2 is the bigger resistor, so it takes the smaller share.' },
      { value: 2, why: 'That splits the 4 A equally. The branches differ, so the bigger resistor takes less.' },
      { value: 80, why: 'That multiplies, 4 × 20. Cover I for R2: V sits over R, so divide its volts by its ohms.' },
    ] },
    hint: 'First cover V for the pair: V = 4 × 4. Then cover I for R2.',
    why: '1. Cover V for the pair: V2 = 4 × 4 = 16 V, on both branches.\n2. Cover I for R2: I2 = 16 ÷ 20 = **0.8 A**.\nCheck: R3 takes 16 ÷ 5 = 3.2 A, and 0.8 + 3.2 = 4 A.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 20, R3: 5, meter: 'A', amps: ['R2'], ask: 'I2', triangle: 'VIR', cover: 'I', controls: [] },
    foot: 'The same example values: 2 Ω, then 20 Ω and 5 Ω side by side, on 24 V.' },

  { name: 'Change one part', mode: 'synthesise', section: 6,
    text: 'What happens if R1 goes up? Predict first, then turn it from 2 Ω to 10 Ω.\n\nThe total rises, so the ammeter falls. R1 takes a bigger share of the 24 V, so node B and the voltmeter across R2 fall. Both branch arrows shrink.',
    read: 'What happens if R1 goes up from 2 Ω to 10 Ω? The total rises to 16 Ω, so the ammeter falls to 1.5 A. R1 takes a bigger share of the 24 V, so node B and the voltmeter across R2 fall to 9 V. Both branch arrows shrink.',
    still: { R1: 10 },
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, meter: 'AV', across: 'R2', nodes: true, amps: 'arrows', controls: ['R1'] },
    foot: 'A long cable in series with a load does the same: it cuts the current and power that reach it.' },

  { name: 'Every reading moves', mode: 'quiz', section: 6,
    task: 'Your new network again, where R2 took 0.8 A. Now R3 goes up from 5 Ω to 20 Ω. What current flows through R2 now?',
    answer: { value: 1, unit: 'A', decimals: 1, slips: [
      { value: 0.8, why: 'That is R2\'s current before. R2 has not changed, but the pair, the total and the pair\'s volts all have, so work it through again.' },
      { value: 1.2, why: 'That puts the whole 24 V across R2: 24 ÷ 20. R1 still takes its share first, so the pair gets less than 24 V.' },
      { value: 2, why: 'That is the whole supply current. At the pair it splits, and two equal branches take half each.' },
      { value: 0.571, why: 'That adds all three as if in series: 2 + 20 + 20 = 42 Ω. R2 and R3 sit side by side, so they count as their pair.' },
    ] },
    hint: 'Shrink first: two equal branches make half of one. Then add R1, cover I, and work back out.',
    why: '1. Pair the branches, two equal: 20 ÷ 2 = 10 Ω.\n2. Add R1: RT = 2 + 10 = 12 Ω.\n3. Cover I: I = 24 ÷ 12 = 2 A.\n4. Cover V for the pair: V2 = 2 × 10 = 20 V.\n5. Cover I for R2: I2 = 20 ÷ 20 = **1 A**, up from 0.8 A, though R2 never changed.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 20, R3: 20, amps: ['R2'], ask: 'I2', triangle: 'VIR', cover: 'I', controls: [] },
    foot: 'Example values: R1 = 2 Ω, and both branches 20 Ω, on 24 V.' },
];
