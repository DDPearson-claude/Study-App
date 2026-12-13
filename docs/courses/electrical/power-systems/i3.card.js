// canvas: network
// Lesson i3, Fault currents: the canvas's defaults (the grid at 0.01 per unit, the 11 kV line at 0.04, the 1 MVA,
// 5 % transformer at 0.05, a 400 V board, 1 MVA base). The panel works the stiff-supply fault at 28.9 kA (part 3),
// the whole chain at 14.4 kA with its "now you" without the line at 24.1 kA (part 4), and 10 MVA and 100 MVA (part 5).
// So the card asks which way the current moves when the grid and line are added (beside part 1), the line end in kA
// with the grid stiff (beside part 4), the fault level without the line (beside part 5), and the 500 kVA, 4 % unit on
// a stiff supply, worked on its own rating, beside part 5 too; the uneven faults (part 6) close the lesson. Busbars
// take clicks only where the step offers the fault choice (steps 1 and 10), and each asked set-up is one no earlier
// step draws: a stiff grid with the line, the grid without the line, and the 500 kVA unit. The fault box leaves out
// its fault-level row (level: false) until step 8 teaches it. The 440 V and 115 V boards stay in words (the
// practice text), never drawn.
const STEPS = [
  { name: 'A dead short', mode: 'explore', section: 1,
    text: 'How much current would a dead short draw? You measure this at an installation\'s origin: the prospective fault current. Now look at what feeds the board.\n\nA 1 MVA, 5 % transformer feeds this 400 V board. Above it is a stiff supply, which adds no impedance. Click the board to put a fault on it. Arrows show the fault current.',
    read: 'How much current would a dead short draw? You measure this at an installation\'s origin: the prospective fault current. Now look at what feeds the board.\n\nA 1 MVA, 5 % transformer feeds this 400 V board. Above it is a stiff supply, which adds no impedance. A fault on the board draws current down from the supply.',
    still: { fault: 'lv' },
    state: { grid: 'stiff', line: false, units: 'pu', level: false, fault: 'none', controls: ['fault'] },
    foot: 'The box gives the impedance back to the source, and the current it lets through.' },

  { name: 'One voltage behind one impedance', mode: 'explore', section: 1,
    text: 'Seen from the fault, everything behind it acts like one voltage behind one impedance. That is the Thevenin equivalent you know. Its impedance is the [[short-circuit impedance]] at that point.\n\nThe rule: fault current = voltage before the fault ÷ impedance. It is the VIR triangle again, with Z in place of R. Cover I: `I\u00a0=\u00a0V\u00a0÷\u00a0Z`.',
    state: { grid: 'stiff', line: false, units: 'pu', level: false, equiv: true, triangle: 'VIZ', cover: 'I' },
    foot: 'Short a 12 V battery with 0.01 Ω inside: 12 ÷ 0.01 = 1200 A.' },

  { name: 'Add the grid and the line', mode: 'quiz', section: 1,
    task: 'Now the grid and an 11 kV line sit behind the transformer too. What happens to the fault current at the board?',
    state: { grid: true, units: 'pu', level: false, fault: 'lv', triangle: 'VIZ', cover: 'I', ask: 'kA' },
    options: [
      { label: 'It halves', right: true, why: 'Right. The impedance back to the source has doubled, from 0.05 to 0.10 per unit. Twice the impedance lets half the current through.' },
      { label: 'It stays the same', why: 'That treats the transformer as the only thing that limits the current. But the fault current flows through the grid and the line too. Their impedance adds to the transformer\'s.' },
      { label: 'It doubles', why: 'That pictures more kit as more sources feeding the fault. The grid and the line add impedance in series. More impedance means less current, as I = V ÷ Z says.' },
      { label: 'It falls a little', why: 'That treats the grid and the line as small beside the transformer. Here they add 0.05 per unit, as much as the transformer itself. So Z doubles.' }],
    why: 'Cover I: I = V ÷ Z. The voltage stays the same. Z doubles, from 0.05 to 0.10 per unit. So the current **halves**, from 28.9 kA to 14.4 kA.',
    foot: 'Example values: the grid adds 0.01 per unit and the line 0.04.' },

  { name: 'One phase, in per unit', mode: 'explore', section: 2,
    text: 'Why work just one phase? A fault joining all three phases is balanced. Each phase carries the same size of current, 120° apart. So one phase gives the answer.\n\nIn per unit, the voltage before the fault is 1.0. So the rule is just `I\u00a0=\u00a01\u00a0÷\u00a0Z`. For amps, multiply by the base current. That is the current 1 MVA draws at the fault\'s voltage.',
    state: { grid: 'stiff', line: false, units: 'pu', level: false, bases: 'I', triangle: 'VIZ', cover: 'I' },
    foot: 'Base current at 400 V: 1 MVA ÷ (√3 × 0.4 kV) = 1.443 kA, the 1443 A by the board.' },

  { name: 'Twenty times full load', mode: 'explore', section: 3,
    text: 'What does a transformer\'s 5 % mean? At full load, 5 % of its voltage drops across its own impedance. In a dead short, the whole 100 % drops there. Twenty times the voltage drives twenty times the current: 100 ÷ 5 = 20.\n1. Find it in per unit: I = 1 ÷ 0.05 = 20 per unit.\n2. Its rating is the base, so full load is the base current, 1.443 kA.\n3. Convert to amps: I = 20 × 1.443 kA = **28.9 kA**.',
    state: { grid: 'stiff', line: false, units: 'pu', level: false, fault: 'lv', work: 'fault', triangle: 'VIZ', cover: 'I' },
    foot: 'With a stiff supply, that is the most steady fault current it can pass. The first peak can be higher.' },

  { name: 'The whole chain', mode: 'explore', section: 4,
    text: 'Real supplies are not stiff. Here the grid adds 0.01 per unit, and the line 0.04. Add them up, as you add Ze to R1 + R2.\n1. Add up the chain: Z = 0.01 + 0.04 + 0.05 = 0.10 per unit.\n2. Find the current: I = 1 ÷ 0.10 = 10 per unit.\n3. Convert to amps: I = 10 × 1.443 kA = **14.4 kA**.',
    state: { grid: true, units: 'pu', level: false, fault: 'lv', work: 'fault', triangle: 'VIZ', cover: 'I' },
    foot: 'More impedance back to the source means less fault current, just as with Ze.' },

  { name: 'Now you: the line end', mode: 'quiz', section: 4,
    task: 'Say the grid is stiff, adding no impedance. A fault hits the far end of the 11 kV line. What current flows there, in kA?',
    state: { grid: 'stiff', units: 'pu', level: false, fault: 'end', bases: 'I', triangle: 'VIZ', cover: 'I', ask: 'kA' },
    answer: { value: 1.31, unit: 'kA', decimals: 2, accept: [1.3], slips: [
      { value: 36.1, why: 'That uses the 400 V base current, 1.443 kA. This fault is at 11 kV, so use the 11 kV base current, 52.5 A.' },
      { value: 36.08, why: 'That uses the 400 V base current, 1.443 kA. This fault is at 11 kV, so use the 11 kV base current, 52.5 A.' },
      { value: 25, why: 'That is the current in per unit. Multiply by the 11 kV base current, 52.5 A, to get amps.' },
      { value: 1.05, why: 'That keeps the grid\'s 0.01 in the chain. Here the grid is stiff, so only the line\'s 0.04 is left.' }] },
    hint: 'Only the line sits behind the fault. Then use the base current at 11 kV, not at 400 V.',
    why: '1. Add up the chain: only the line, so Z = 0.04 per unit.\n2. Find the current: I = 1 ÷ 0.04 = 25 per unit.\n3. Convert at 11 kV: I = 25 × 52.5 A = 1312.5 A, about **1.31 kA**.',
    foot: 'Use the base current at the fault\'s own voltage.' },

  { name: 'Fault level', mode: 'explore', section: 5,
    text: 'How big is a fault, as a power? Engineers quote it as the [[fault level]], in MVA. The rule: fault level = base MVA ÷ Z, with Z in per unit.\n1. Put in the board\'s figures: fault level = 1 MVA ÷ 0.10.\n2. Divide: fault level = **10 MVA**.\nCheck it in amps: √3 × 0.4 kV × 14.4 kA is about 10 MVA.',
    state: { grid: true, units: 'pu', fault: 'lv', work: 'fault' },
    foot: 'All the kit there must withstand the fault current, and breakers must break it.' },

  { name: 'Leave out the line', mode: 'quiz', section: 5,
    task: 'Leave the line out, so the grid feeds the transformer directly. What is the fault level at the 400 V board?',
    state: { grid: true, line: false, units: 'pu', fault: 'lv', ask: 'MVA' },
    answer: { value: 16.7, unit: 'MVA', decimals: 1, slips: [
      { value: 24.1, why: 'That is the fault current in kA. The fault level is a power: base MVA ÷ Z.' },
      { value: 10, why: 'That is the fault level with the line in. Without it, Z is only 0.06 per unit.' },
      { value: 0.06, why: 'That is the impedance itself. Divide the 1 MVA base by it.' },
      { value: 20, why: 'That is the transformer alone, on a stiff supply. The grid\'s 0.01 per unit still sits behind it.' }] },
    hint: 'Z is 0.06 per unit here. Divide the base MVA by it.',
    why: '1. Add up the chain: Z = 0.01 + 0.05 = 0.06 per unit.\n2. Divide the base by it: fault level = 1 MVA ÷ 0.06.\n3. Divide: fault level = **16.7 MVA**.',
    foot: 'Less impedance back to the source gives a higher fault level.' },

  { name: 'Put it together', mode: 'synthesise', section: 5,
    text: 'Put it together. Click each busbar in turn, from the top down. Further from the grid, more impedance sits behind the fault. So the fault level falls: 100 MVA at the 11 kV busbar, 20 MVA at the line end, 10 MVA at the board.\n\nThe amps still jump up at 400 V. That is because the base current there is far bigger.',
    read: 'Put it together. Further down the chain, more impedance sits behind the fault. So the fault level falls: 100 MVA at the 11 kV busbar, 20 MVA at the line end, 10 MVA at the board.\n\nThe amps still jump up at 400 V. That is because the base current there is far bigger.',
    still: { fault: 'lv' },
    state: { grid: true, units: 'pu', fault: 'hv', bases: 'I', controls: ['fault'] },
    foot: 'A high fault level is usually a sign of a strong network, with low impedance back to the source.' },

  { name: 'A smaller transformer', mode: 'quiz', section: 5,
    task: 'A stiff supply now feeds the board through the 500 kVA, 4 % unit. What fault current flows at the board?',
    state: { grid: 'stiff', line: false, units: 'pu', xf: 1, fault: 'lv', bases: 'I', ask: 'kA' },
    options: [
      { label: '18.0 kA', right: true, why: 'Right. On its own rating the fault level is 0.5 ÷ 0.04 = 12.5 MVA. In kA: 12.5 ÷ (√3 × 0.4) = 18.0 kA.' },
      { label: '36.1 kA', why: 'That puts the 4 % on the 1 MVA base as it stands: 1 ÷ 0.04 = 25 MVA. But the 4 % is on its own 500 kVA rating. So the fault level is 0.5 ÷ 0.04 = 12.5 MVA.' },
      { label: '12.5 kA', why: 'That reads the fault level, 12.5 MVA, as kA. To turn MVA into kA, divide by √3 × 0.4 kV.' }],
    why: '1. Find the fault level on its own rating: 0.5 MVA ÷ 0.04 = 12.5 MVA.\n2. Turn MVA into kA: 12.5 ÷ (√3 × 0.4) = **18.0 kA**.\nOn the 1 MVA base it is 0.08 per unit, and 12.5 × 1.443 kA gives the same.',
    foot: 'Example values: a 500 kVA, 4 % transformer fed from a stiff supply.' },

  { name: 'Uneven faults', mode: 'explore', section: 6,
    text: 'What about an uneven fault, like one phase to earth? The three currents differ. So one phase no longer tells you the other two.\n\nThe usual method, [[symmetrical components]], splits them into three balanced sets. The positive set turns in the normal order, A, B, C. The negative set turns the other way, C, B, A. The zero set has all three in step.\n\nNow add each set\'s three currents. Positive and negative cancel to nothing, like a balanced load. The zero set adds up to three times one current. That current needs a way back, through neutral or earth.',
    state: { view: 'seq', sum: true },
    foot: 'Each set is balanced, so one phase of it is enough. The answers are then added back together.' },
];
