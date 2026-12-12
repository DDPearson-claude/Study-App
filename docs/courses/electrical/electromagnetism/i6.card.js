// canvas: transient
// Lesson i6, Capacitors. The plates are the lesson's 1000 µF across 12 V (12 mC, 72 mJ); the supply runs 0 to 24 V
// and the capacitance 100 to 2000 µF in 100 µF steps. The combinations use C1 and C2 (10 to 470 µF).
const LESSON = {
  V: { min: 0, max: 24, step: 1, value: 12 },
  C: { min: 100, max: 2000, step: 100, value: 1000 },
  C1: { min: 10, max: 470, step: 10, value: 100 },
  C2: { min: 10, max: 470, step: 10, value: 100 },
};
const STEPS = [
  { name: 'Two plates and a gap', mode: 'explore', section: 1,
    text: 'What happens if you wire two metal plates to a supply, with an insulating gap between them? That is a [[capacitor]]. The supply pulls electrons off one plate and pushes them onto the other. One turns +, the other − by the same amount.\n\nCurrent flows only while they fill. The arrows shrink as the voltmeter nears the supply, because less push is left over to drive it. Turn the supply up and more charge piles on.',
    read: 'What happens if you wire two metal plates to a supply, with an insulating gap between them? That is a [[capacitor]]. The supply pulls electrons off one plate and pushes them onto the other. One turns +, the other − by the same amount.\n\nCurrent flows only while they fill. It dies away as the voltmeter nears the supply, because less push is left over to drive it. A higher supply piles more charge on.',
    state: { view: 'plates', V: 12, C: 1000, R: 10000, sw: 'charge', controls: ['V', 'sw'] },
    foot: 'The plates are drawn far apart with a few charges. A real capacitor\'s are very close and carry vast numbers.' },

  { name: 'Twice the volts', mode: 'quiz', section: 1,
    task: 'At 12 V this 1000 µF capacitor holds 12 mC. You turn the supply up to 24 V. How much charge does it hold now?',
    options: [
      { label: '24 mC', right: true, why: 'Right. Twice the push moves twice the charge across before the plates\' voltage catches up with the supply.' },
      { label: '12 mC', why: 'That treats it like a tank of set size, already full. A capacitor holds charge for each volt, not a fixed amount, so more push moves more charge on.' },
      { label: '48 mC', why: 'That is four times as much, as if the charge went with the voltage squared. The charge rises in step with the voltage: twice the volts, twice the charge.' },
      { label: '6 mC', why: 'That halves it, as if a higher voltage needed less charge. The supply\'s push is what moves the charge, so more push moves more onto the plates.' },
    ],
    why: 'The plates fill until they match the supply, and their voltage rises in step with their charge. So 24 V needs twice the 12 mC: 24 mC.',
    state: { view: 'plates', V: 24, C: 1000, sw: 'charge', ask: 'Q', readouts: ['Q'], controls: [] },
    foot: '1000 µF is an example value. The resistor sets how fast it fills, not how much it holds.' },

  { name: 'Charge per volt: Q = CV', mode: 'explore', section: 2,
    text: 'How much charge does it hold? Double the volts, double the charge. That charge per volt is its [[capacitance]], in farads. The rule: `Q = CV`, charge equals capacitance times voltage.\n1. Cover Q, so multiply: Q = C × V.\n2. Put in the numbers: Q = 1000 µF × 12 V.\n3. µF times volts gives µC: Q = 12,000 µC.\n4. Up a rung, ÷ 1000: **Q = 12 mC**.',
    state: { view: 'plates', V: 12, C: 1000, sw: 'charge', triangle: 'QCV', cover: 'Q', controls: ['V', 'C'], readouts: ['Q'] },
    foot: 'A farad is one coulomb per volt. The slider writes 1000 µF one rung up the ladder, as 1 mF.' },

  { name: 'Now you: read the voltmeter', mode: 'quiz', section: 2,
    task: 'Say a 2000 µF capacitor holds 18 mC. What does the voltmeter across it read?',
    answer: { value: 9, unit: 'V', decimals: 0, slips: [
      { value: 36000, why: 'That multiplies the charge by the capacitance. Cover V on the triangle: Q sits over C, one over the other, so divide.' },
      { value: 111, why: 'That divides C by Q, the wrong way up. Cover V: Q is on top, so V = Q ÷ C, charge over capacitance.' },
    ] },
    hint: 'Cover V: V = Q ÷ C. Put the charge in µC first, so µC over µF gives volts.',
    why: '1. Cover V, one over the other means divide: V = Q ÷ C.\n2. Put the charge in µC: 18 mC = 18,000 µC.\n3. Put in the numbers: V = 18,000 ÷ 2000.\n4. Divide: **V = 9 V**.',
    state: { view: 'plates', V: 9, C: 2000, sw: 'charge', triangle: 'QCV', cover: 'V', ask: 'V', controls: [] },
    foot: 'Example values. µC over µF gives volts: the micros cancel.' },

  { name: 'What sets the size', mode: 'explore', section: 3,
    text: 'Why does one capacitor hold more per volt than another? Bigger plates give the charge more room. A smaller gap lets the + and − pull on each other harder. Both raise C. Drag C up: the same 12 V piles on more charge.\n\nFor flat plates in air, `C = ε0 × A ÷ d`: the [[permittivity]] of free space, times the plate area, over the gap.',
    read: 'Why does one capacitor hold more per volt than another? Bigger plates give the charge more room. A smaller gap lets the + and − pull on each other harder. Both raise C, so the same 12 V piles on more charge.\n\nFor flat plates in air, `C = ε0 × A ÷ d`: the [[permittivity]] of free space, times the plate area, over the gap.',
    state: { view: 'plates', V: 12, C: 1000, sw: 'charge', size: true, controls: ['C'], readouts: ['Q'] },
    foot: 'ε0 is 8.85 pF per metre, so plates of 1 m², 1 mm apart in air make just 8.85 nF. Any other insulator in the gap raises C.' },

  { name: 'Side by side: they add', mode: 'explore', section: 4,
    text: 'How do two capacitors combine? Side by side, in parallel, each one has the same voltage, so each holds its own Q = CV and the charges add.\n\nParallel capacitances just add: `C = C1 + C2`. Two 100 µF make **200 µF**. That is the opposite way round to resistors.',
    state: { view: 'combine', arr: 'parallel', n: 2, C1: 100, C2: 100, controls: ['C1', 'C2'], readouts: ['Ct'], rule: 'parallel' },
    foot: 'A parallel total is always more than the largest capacitor.' },

  { name: 'In a row: product over sum', mode: 'explore', section: 4,
    text: 'In series the same current fills each one, so each holds the same charge. Their voltages add, so that charge needs more volts: less capacitance. It is the shortcut for two resistors in parallel, product over sum:\n1. Write it: C = 100 × 100 ÷ (100 + 100).\n2. Top and bottom: C = 10,000 ÷ 200.\n3. Divide: **C = 50 µF**.',
    state: { view: 'combine', arr: 'series', n: 2, C1: 100, C2: 100, controls: ['C2'], readouts: ['Ct'], rule: 'series' },
    foot: 'A series total is always less than the smallest capacitor.' },

  { name: 'Now you: two in series', mode: 'quiz', section: 4,
    task: 'Say a 220 µF and a 330 µF capacitor are joined in series. What capacitance do they act as?',
    answer: { value: 132, unit: 'µF', decimals: 0, slips: [
      { value: 550, why: 'That adds them, which is the rule for parallel. In series each holds the same charge and their voltages add, so the total is less than the smaller one.' },
      { value: 72600, why: 'That is the product, 220 × 330, on its own. Product over sum: divide it by the sum, 220 + 330 = 550.' },
      { value: 275, why: 'That is halfway between them. A series total is less than the smallest capacitor, so it must come out under 220 µF.' },
    ] },
    hint: 'Product over sum: C = 220 × 330 ÷ (220 + 330).',
    why: '1. Write product over sum: C = 220 × 330 ÷ (220 + 330).\n2. Top and bottom: C = 72,600 ÷ 550.\n3. Divide: **C = 132 µF**, less than the smaller 220 µF.',
    state: { view: 'combine', arr: 'series', n: 2, C1: 220, C2: 330, ask: 'Ct', readouts: ['Ct'], rule: 'series', controls: [] },
    foot: 'Example values. Keep them in µF and the answer comes out in µF.' },

  { name: 'The energy it holds', mode: 'explore', section: 5,
    text: 'How much energy does it hold? The work it took to charge it: `E = ½CV²`, half the capacitance times the voltage squared.\n1. Square 12 V: E = 0.5 × 1000 µF × 144.\n2. µF × V² gives µJ: E = 72,000 µJ.\n3. Up a rung, ÷ 1000: **E = 72 mJ**.\nTurn the supply to 24 V: twice the charge, four times the energy.',
    read: 'How much energy does it hold? The work it took to charge it: `E = ½CV²`, half the capacitance times the voltage squared.\n1. Square 12 V: E = 0.5 × 1000 µF × 144.\n2. µF × V² gives µJ: E = 72,000 µJ.\n3. Up a rung, ÷ 1000: **E = 72 mJ**.\nAt 24 V it holds twice the charge and four times the energy.',
    state: { view: 'plates', V: 12, C: 1000, sw: 'charge', controls: ['V'], readouts: ['Q', 'energy'], rule: 'energyC' },
    foot: 'The energy sits in the electric field between the plates.' },

  { name: 'It stays charged', mode: 'explore', section: 6,
    text: 'What happens when the supply is switched off? If nothing gives the charge a path back, it stays on the plates. Same charge, same voltage: the meter holds 12 V.\n\nNow switch to discharge. The resistor gives the charge a path, and the voltage falls to zero.',
    read: 'What happens when the supply is switched off? If nothing gives the charge a path back, it stays on the plates. Same charge, same voltage: the meter holds 12 V.\n\nGive it a path, a resistor across it, and the charge drains away until the voltage is zero.',
    state: { view: 'plates', V: 12, C: 1000, sw: 'hold', controls: ['sw'] },
    foot: 'Drawn perfect: a real capacitor slowly leaks, and some build charge back up with no supply.' },

  { name: 'Before you touch it', mode: 'synthesise', section: 6,
    text: 'Put it together. Switched off, a capacitor can keep its charge, and its energy climbs with the voltage squared.\n\nSo before you work on or near one, isolate the supply and wait while a bleeder resistor drains it. Then measure it, discharge what is left with proper equipment, prove it dead, and check again.',
    state: { view: 'plates', V: 24, C: 1000, sw: 'discharge', controls: ['sw'] },
    foot: 'Here the resistor is the bleeder. A 470 µF capacitor at 400 V holds 37.6 J, over 500 times the 72 mJ.' },

  { name: 'Still holding', mode: 'quiz', section: 6,
    task: 'Say a 2000 µF capacitor was charged to 24 V, then switched off with nothing across it. How much energy does it still hold?',
    answer: { value: 576, unit: 'mJ', decimals: 0, slips: [
      { value: 576000, why: 'That is the energy in µJ. The box is in mJ: up a rung, ÷ 1000, gives 576 mJ.' },
      { value: 0.576, why: 'That is the energy in joules. The box is in mJ: down a rung, × 1000, gives 576 mJ.' },
      { value: 0, why: 'That takes it as dead because the supply is off. With no path back, the charge stays on the plates, and the energy stays with it.' },
      { value: 1152, why: 'That drops the half: C × V² gives 1,152,000 µJ. The voltage rose from nothing to 24 V as it charged, so on average it was half that.' },
      { value: 24, why: 'That forgets to square the voltage: 0.5 × 2000 × 24. Square it first: 24 × 24 = 576.' },
      { value: 48, why: 'That is the charge, Q = CV = 48 mC, not the energy. Energy needs the voltage squared, and the half: E = ½CV².' },
    ] },
    hint: 'Square the voltage, times by C, then halve: E = 0.5 × 2000 µF × 576.',
    why: '1. Square the voltage: E = 0.5 × 2000 µF × 576.\n2. Multiply, µF times volts squared gives µJ: E = 576,000 µJ.\n3. Up a rung, ÷ 1000: **E = 576 mJ**.\nIt keeps all of it until something drains it.',
    state: { view: 'plates', V: 24, C: 2000, sw: 'hold', ask: 'energy', readouts: ['energy'], rule: 'energyC', controls: [] },
    foot: 'Example values. A capacitor can hold its charge for some time after the power is off.' },
];
