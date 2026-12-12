// canvas: network
// Lesson i2: Parallel circuits and the current divider. Branches as rungs between a left rail at the supply's
// voltage and a right rail at 0 V; the supply 0 to 24 V in 1 V steps (opening on 12 V), up to three branches
// (opening on two), each 1 to 20 Ω (opening on 3, 6 and 2 Ω). No ammeter on a step that can add the third branch:
// three branches on 12 V draw 12 A, past the meter's 10 A fuse.
const LESSON = {
  V: { min: 0, max: 24, step: 1, value: 12 },
  R1: { min: 1, max: 20, step: 1, value: 3 },
  R2: { min: 1, max: 20, step: 1, value: 6 },
  R3: { min: 1, max: 20, step: 1, value: 2 },
};
const STEPS = [
  { name: 'Side by side', mode: 'explore', section: 1,
    text: 'Connect two resistors side by side, each on its own path. What voltage does each one get? All of it. Each joins the same two rails, so each has the full 12 V across it.\n\nParts joined like this are in [[parallel]], and each path is a [[branch]]. Move the probes from branch to branch.',
    read: 'Connect two resistors side by side, each on its own path. What voltage does each one get? All of it. Each joins the same two rails, so each has the full 12 V across it. Parts joined like this are in [[parallel]], and each path is a [[branch]].',
    state: { net: 'parallel', n: 2, V: 12, R1: 3, R2: 6, meter: 'V', across: 'R1', nodes: true, controls: ['across'] },
    still: { across: 'R2' },
    foot: 'Power distribution mostly works this way, so every load gets the same voltage and works on its own.' },

  { name: 'A third branch', mode: 'quiz', section: 1,
    task: 'Say a third branch, R3 = 2 Ω, is added. What does the voltmeter across R1 read now?',
    state: { net: 'parallel', n: 3, V: 12, R1: 3, R2: 6, R3: 2, meter: 'V', across: 'R1', ask: 'Vm', controls: [] },
    options: [
      { label: '12 V, as before', right: true, why: 'R1 still joins the same two rails, so it still has the full supply.' },
      { label: '8 V, as R3 takes some', why: 'That treats R3 as taking part of R1\'s voltage. Branches side by side do not share the voltage: each joins the same two rails, so each has the full 12 V.' },
      { label: '4 V, a third each', why: 'That shares the supply out between the three, as in series. Side by side, every branch is joined straight across the battery and gets all 12 V.' }],
    why: 'Each branch joins the same two rails, 12 V on the left and 0 V on the right. R3 gives the charge one more path, but R1 still has the full 12 V across it. The wires and battery are drawn perfect, so a new branch never pulls the rails down.',
    foot: 'The voltmeter is drawn ideal: it takes no current.' },

  { name: 'Each branch, its own current', mode: 'explore', section: 2,
    text: 'How much current does each branch take? Each has the full 12 V, so cover I: `I = V ÷ R`, one branch at a time.\n1. R1: I1 = 12 ÷ 3 = 4 A.\n2. R2: I2 = 12 ÷ 6 = 2 A.\n3. Add them: IT = 4 + 2 = **6 A**.\nHalf the resistance, twice the current.',
    state: { net: 'parallel', n: 2, V: 12, R1: 3, R2: 6, amps: true, triangle: 'VIR', cover: 'I', controls: ['V'] },
    foot: 'No charge is made or lost where the wires split, so the branch currents add up to the total.' },

  { name: 'R2 turned up', mode: 'quiz', section: 2,
    task: 'Say R2 is turned up from 6 Ω to 12 Ω. What happens to the current in R1?',
    state: { net: 'parallel', n: 2, V: 12, R1: 3, R2: 12, amps: 'arrows', triangle: 'VIR', cover: 'I', ask: 'I1', controls: [] },
    options: [
      { label: 'It stays the same as before', right: true, why: 'R1 still has the full 12 V, so it still takes 12 ÷ 3 = 4 A.' },
      { label: 'It rises, taking R2\'s lost current', why: 'That pictures a fixed current shared out, so what R2 gives up goes to R1. Each branch\'s current is set by its own voltage and resistance, and R1 still has 12 V across its 3 Ω.' },
      { label: 'It falls, as the total resistance rose', why: 'The total did rise, so the main lead now carries less. But R1\'s current depends only on the 12 V across it and its own 3 Ω.' },
      { label: 'It halves, just as R2\'s current does', why: 'That is series thinking, where one current flows through everything. In parallel each branch has its own path, so R2\'s change leaves R1 alone.' }],
    why: 'R1 still has 12 V, so cover I: I1 = 12 ÷ 3 = 4 A, as before. Only R2\'s current falls, to 12 ÷ 12 = 1 A, and the main lead carries 4 + 1 = 5 A. On a supply that holds its voltage, each branch works on its own.',
    foot: 'The arrows show conventional current, from the + terminal round to the −.' },

  { name: 'More branches, less resistance', mode: 'explore', section: 3,
    text: 'What resistance does the battery see? It drives 6 A from 12 V, so cover R: RT = 12 ÷ 6 = **2 Ω**, less than either branch.\n\nAdd a branch. One more path lets more current flow from the same voltage, so RT falls. Equal branches are easy: one branch divided by how many, so two 6 Ω side by side make 3 Ω.',
    read: 'What resistance does the battery see? It drives 6 A from 12 V, so cover R: RT = 12 ÷ 6 = **2 Ω**, less than either branch. Each branch you add is one more path, so more current flows from the same voltage and RT falls. Equal branches are easy: one branch divided by how many, so two 6 Ω side by side make 3 Ω.',
    state: { net: 'parallel', n: 2, V: 12, R1: 3, R2: 6, R3: 2, amps: true, triangle: 'VIR', cover: 'R', readouts: ['RT'], controls: ['n'] },
    still: { branches: 3 },
    foot: 'A parallel total is always less than its smallest branch.' },

  { name: 'Product over sum', mode: 'explore', section: 4,
    text: 'Can you find RT for two branches without the currents? Yes: [[product over sum]]. `RT = R1 × R2 ÷ (R1 + R2)`, the two multiplied over the two added.\n1. Put in the numbers: RT = 4 × 12 ÷ (4 + 12).\n2. Multiply the top: RT = 48 ÷ (4 + 12).\n3. Add the bottom: RT = 48 ÷ 16 = **3 Ω**.',
    state: { net: 'parallel', n: 2, V: 12, R1: 4, R2: 12, readouts: ['RT'], controls: ['R2'] },
    foot: '3 Ω is less than the smaller branch, 4 Ω, so it passes the sanity check.' },

  { name: 'Now you: two branches', mode: 'quiz', section: 4,
    task: 'Now you. Two branches, R1 = 10 Ω and R2 = 15 Ω. What is RT?',
    state: { net: 'parallel', n: 2, V: 12, R1: 10, R2: 15, ask: 'RT', controls: [] },
    answer: { value: 6, unit: 'Ω', decimals: 0, slips: [
      { value: 25, why: 'That adds them, as in series. In parallel the total is less than the smallest branch: product over sum.' },
      { value: 150, why: 'That is the product only. Divide it by the sum: 150 ÷ 25.' },
      { value: 12.5, why: 'That is halfway between the two. A parallel total is less than the smaller branch, 10 Ω.' }] },
    hint: 'Product over sum: multiply the two, add the two, then divide.',
    why: '1. Put in the numbers: RT = 10 × 15 ÷ (10 + 15).\n2. Multiply the top: RT = 150 ÷ (10 + 15).\n3. Add the bottom: RT = 150 ÷ 25 = **6 Ω**. Less than 10 Ω, so it passes the check.',
    foot: 'Relay coils in parallel on a control circuit combine the same way.' },

  { name: 'Three branches', mode: 'explore', section: 5,
    text: 'What about three branches? Just pair them, two at a time.\n1. Product over sum on 3 Ω and 6 Ω: R = 3 × 6 ÷ (3 + 6) = 18 ÷ 9 = 2 Ω.\n2. Pair that with R3, two equal 2 Ω branches: RT = 2 ÷ 2 = **1 Ω**.\n\nThe general rule does any number at once: add the reciprocals, then turn the answer upside down. `1 ÷ RT = 1 ÷ R1 + 1 ÷ R2 + 1 ÷ R3`.',
    state: { net: 'parallel', n: 3, V: 12, R1: 3, R2: 6, R3: 2, amps: true, controls: ['reduce'] },
    still: { reduce: 2 },
    foot: 'Check it with the currents: 4 + 2 + 6 = 12 A from 12 V is 1 Ω.' },

  { name: 'Splitting a known total', mode: 'explore', section: 6,
    text: 'Say all you know is the 3 A going into two branches. How does it split? Just remember: half the resistance takes twice the current.\n\n6 Ω is half of 12 Ω, so it takes two parts to the other\'s one. Three parts share 3 A, 1 A each, so the 6 Ω takes **2 A** and the 12 Ω takes 1 A. As a rule, the [[current divider]]: `I1 = IT × R2 ÷ (R1 + R2)`, the other branch on top.',
    state: { net: 'parallel', n: 2, V: 12, R1: 6, R2: 12, amps: true, hideV: true, controls: ['R2'] },
    foot: 'By the rule: I1 = 3 × 12 ÷ (6 + 12) = 36 ÷ 18 = 2 A.' },

  { name: 'Now you: split 12 A', mode: 'quiz', section: 6,
    task: 'Now you. 12 A goes into two branches, R1 = 2 Ω and R2 = 4 Ω. How much flows in R1?',
    state: { net: 'parallel', n: 2, V: 16, R1: 2, R2: 4, amps: ['total'], hideV: true, ask: 'I1', controls: [] },
    answer: { value: 8, unit: 'A', decimals: 0, slips: [
      { value: 4, why: 'That is R2\'s share. R1 has half the resistance, so it takes twice the current: the bigger share.' },
      { value: 6, why: 'That splits it equally. The branches differ, so the smaller resistance takes more: two parts to one.' }] },
    hint: 'Half the resistance takes twice the current: split 12 A into three parts, two for R1 and one for R2.',
    why: '1. Half the resistance, twice the current: two parts to one.\n2. Split 12 A into three parts: 4 A each.\n3. R1 takes two parts: I1 = **8 A**, and R2 takes 4 A.\nBy the rule, the other branch on top: I1 = 12 × 4 ÷ (2 + 4) = 48 ÷ 6 = 8 A.',
    foot: 'Equal branches split it equally: two take half each.' },

  { name: 'Put together', mode: 'synthesise', section: 6,
    text: 'Put it together. Every branch has the full supply. Each takes its own current, the most through the smallest resistance, and the currents add up in the main lead.\n\nAdd or take away a branch and move the probes. The main lead\'s current changes; a branch\'s voltage does not.',
    read: 'Put it together. Every branch has the full supply. Each takes its own current, the most through the smallest resistance, and the currents add up in the main lead. Adding a branch changes the main lead\'s current, never a branch\'s voltage.',
    state: { net: 'parallel', n: 2, V: 12, R1: 3, R2: 6, R3: 2, meter: 'V', across: 'R1', nodes: true, amps: true, controls: ['n', 'across'] },
    still: { branches: 3 },
    foot: 'Real leads have resistance, so a heavy extra load pulls every branch\'s voltage down.' },

  { name: 'The feed', mode: 'quiz', section: 6,
    task: 'Say a 24 V DC feed supplies two loads in parallel, 8 Ω and 12 Ω. What current does the feed carry?',
    state: { net: 'parallel', n: 2, V: 24, R1: 8, R2: 12, meter: 'A', amps: 'arrows', triangle: 'VIR', cover: 'I', ask: 'I', controls: [] },
    options: [
      { label: '5 A', right: true, why: 'Each load has the full 24 V: 3 A and 2 A, added in the feed.' },
      { label: '1.2 A', why: 'That adds the loads as if in series, 24 ÷ 20. In parallel each load has the full 24 V and its own path, so their currents add.' },
      { label: '2.5 A', why: 'That gives each load only 12 V, as if they shared the supply. Each joins the feed directly, so each has all 24 V.' },
      { label: '3 A', why: 'That is the 8 Ω load\'s current alone, as if current took only the easiest path. It takes every path, so the 12 Ω\'s 2 A adds on.' }],
    why: '1. Cover I for each load: 24 ÷ 8 = 3 A and 24 ÷ 12 = 2 A.\n2. Add them: IT = 3 + 2 = **5 A**.',
    foot: 'The feed\'s cable and its protective device have to carry this current.' },
];
