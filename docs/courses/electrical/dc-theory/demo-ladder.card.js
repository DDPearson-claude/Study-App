// canvas: ladder
// A demo lesson that exercises every state key of the prefix ladder (not one of Dan's lessons).
const STEPS = [
  { name: 'The ladder', mode: 'explore', section: 1,
    text: 'Each rung is a power of ten, 1000 times the one below.\n\nGo **up** a rung and the number gets 1000 times smaller.',
    state: { value: 4700, unit: 'Ω', from: '', to: 'k', readouts: ['sci'] }, foot: 'A 4.7 kΩ resistor, as printed on its band.' },
  { name: 'Milliamps to microamps', mode: 'quiz', section: 2,
    task: 'Write 2.5 mA in microamps.', state: { value: 0.0025, unit: 'A', from: 'm', to: 'µ', ask: 'n' },
    options: [{ label: '2,500 µA', right: true, why: 'Down one rung is × 1000: 2.5 × 1000 = 2,500.' },
      { label: '0.0025 µA', why: 'That divides. A microamp is smaller than a milliamp, so you need more of them.' },
      { label: '25 µA', why: 'One rung is three powers of ten, not one. Multiply by 1000.' }],
    why: 'Down one rung: × 1000. 2.5 mA = 2,500 µA.' },
  { name: 'Your turn', mode: 'explore', section: 2,
    text: 'Drag the value up or down the ladder. Try another unit.',
    state: { value: 1e-6, unit: 'F', from: 'µ', controls: ['to', 'unit'], trail: false }, foot: 'A 1 µF capacitor.' },
  { name: 'Kilohertz to megahertz', mode: 'quiz', section: 3,
    task: 'A 470 kHz signal. How many MHz is that?', state: { value: 470000, unit: 'Hz', from: 'k', to: 'M', ask: 'n', readouts: ['sci'] },
    answer: { value: 0.47, unit: 'MHz', decimals: 2, slips: [{ value: 470000, why: 'That is in hertz. Go up one more rung to MHz.' }] },
    hint: 'Up one rung: ÷ 1000.', why: '470 ÷ 1000 = 0.47 MHz.' },
  { name: 'Any value', mode: 'synthesise', section: 4,
    text: 'Pick any value and any rung. The number is rewritten at each hop.',
    state: { value: 4.7e-9, unit: 'F', from: 'n', to: 'p', controls: ['to', 'unit', 'value'], readouts: ['sci'] }, foot: 'A 4.7 nF capacitor.' },
];
