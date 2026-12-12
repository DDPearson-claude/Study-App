// canvas: sweep
// A second demo: lesson i2's parts (the canvas's defaults, 0.5 H and 10 µF) on 20 to 100 Hz in 5 Hz steps.
const LESSON = { f: { min: 20, max: 100, step: 5, value: 50 } };
const STEPS = [
  { name: 'Reactance', mode: 'explore', section: 1,
    text: 'Slide the frequency. XL climbs, XC falls.',
    state: { view: 'reactance', f: 50, controls: ['f'] }, foot: 'A 0.5 H coil and a 10 µF capacitor, as examples.' },
  { name: 'At 100 Hz', mode: 'quiz', section: 3,
    task: 'What does the capacitor draw at 100 Hz?', state: { view: 'reactance', f: 100, ask: 'IC', readouts: ['XC', 'IC'] },
    answer: { value: 1.45, unit: 'A', decimals: 2, slips: [{ value: 0.72, why: 'That is at 50 Hz.' }] },
    hint: 'I = V ÷ XC.', why: '230 ÷ 159 = 1.45 A.' },
  { name: 'They cross', mode: 'explore', section: 6,
    text: 'The lines cross near 71 Hz.',
    state: { view: 'reactance', f: 70, cross: true, rule: 'VIX', cover: 'I', readouts: ['XL', 'XC'] }, foot: 'XL = XC.' },
  { name: 'On many ships', mode: 'explore', section: 4,
    text: 'At 60 Hz.',
    state: { view: 'reactance', f: 60, cross: true }, foot: '60 Hz on many ships.' },
  { name: 'Low', mode: 'explore', section: 6,
    text: 'At 20 Hz.',
    state: { view: 'reactance', f: 20, cross: true, phasor: false }, foot: 'A sketch.' },
];
