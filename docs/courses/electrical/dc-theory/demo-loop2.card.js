// canvas: loop
// A second demo: a lesson whose supply can turn round (four-quadrant graph), not one of Dan's lessons.
const LESSON = { V: { min: -12, max: 12, step: 0.5, value: 6 }, R: { min: 1, max: 20, step: 0.5, value: 3 } };
const STEPS = [
  { name: 'Both ways', mode: 'explore', section: 1, text: 'Turn the cell round. A resistor passes current **both ways**.', state: { V: -6, graph: true, flow: 'both', controls: ['V', 'R', 'switch'], switch: 'open', meter: 'ammeters' } },
  { name: 'The lamp both ways', mode: 'explore', section: 1, text: 'The lamp bends the same both ways.', state: { V: -9, load: 'lamp', graph: true, flow: 'conventional', meter: 'both' } },
  { name: 'The diode blocks', mode: 'quiz', section: 2, task: 'The cell is turned round. What does the ammeter read?', state: { V: -6, load: 'diode', graph: true, ask: 'I', flow: 'both', emf: true },
    options: [{ label: '0 A', right: true, why: 'Turned round, the diode blocks.' }, { label: '2 A', why: 'That is the current the resistor alone would pass. The diode blocks it.' }], why: 'A diode conducts one way only.' },
  { name: 'What voltage', mode: 'quiz', section: 2, task: 'What supply drives 2 A through 3 Ω?', state: { V: 6, R: 3, ask: 'V', emf: true, meter: 'ammeter' }, answer: { value: 6, unit: 'V', decimals: 0, slips: [{ value: 1.5, why: 'That divides. Cover V: I and R side by side, multiply.' }] }, hint: 'V = I × R.', why: 'V = 2 × 3 = 6 V.' },
  { name: 'Wide loop', mode: 'synthesise', section: 3, text: 'All of it together.', state: { V: 12, R: 1, heat: true, view: 'pipe', meter: 'voltmeter', counter: true, time: 5, emf: true, readouts: ['R', 'G'], controls: ['V', 'R', 'meter'] } },
];
