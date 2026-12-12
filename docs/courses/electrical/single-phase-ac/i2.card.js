// canvas: sweep
// Lesson i2: Reactance and frequency. A 0.5 H coil and a 10 µF capacitor (the canvas's defaults, both example values),
// each on its own 230 V supply. The frequency slider runs from 20 Hz to 100 Hz in 5 Hz steps, opening on 50 Hz (UK
// mains); it also stops on 60 Hz (many ships) and on 71.2 Hz, where the two lines cross.
const LESSON = { f: { min: 20, max: 100, step: 5, value: 50 } };
const STEPS = [
  { name: 'Ohms that change with frequency', mode: 'explore', section: 1,
    text: 'How hard does a coil or a capacitor hold back an AC current? Find it just as for a resistor. Divide the volts across it by the amps through it. The answer is in ohms, and it is called [[reactance]], X.\n\nSlide the frequency. The coil\'s reactance, XL, climbs. The capacitor\'s, XC, falls.',
    read: 'How hard does a coil or a capacitor hold back an AC current? Find it just as for a resistor. Divide the volts across it by the amps through it. The answer is in ohms, and it is called [[reactance]], X.\n\nRaise the frequency, and the coil\'s reactance, XL, climbs. The capacitor\'s, XC, falls.',
    state: { view: 'reactance', f: 50, controls: ['f'], readouts: ['XL', 'XC'] },
    foot: 'A 0.5 H coil and a 10 µF capacitor, both example values, each on its own 230 V supply.' },

  { name: 'Predict: twice the frequency', mode: 'quiz', section: 1,
    task: 'The frequency doubles, from 40 Hz to 80 Hz. What happens to the coil\'s reactance, XL?',
    state: { view: 'reactance', f: 80, ask: 'XL', readouts: ['XL', 'IL'] },
    options: [
      { label: 'It doubles', right: true, why: 'Right. A coil\'s reactance grows in proportion to the frequency. Twice the frequency gives twice the ohms.' },
      { label: 'It halves', why: 'That is what a capacitor does. A coil pushes back harder when its current has to change faster. So a faster supply gives it more reactance, not less.' },
      { label: 'It stays the same', why: 'A resistor\'s ohms stay the same. A coil\'s ohms come from pushing back against change. A faster supply changes the current faster, so XL rises.' },
      { label: 'It rises a little', why: 'It rises by more than a little. XL grows in proportion to the frequency. Twice the frequency gives exactly twice the ohms.' },
    ],
    why: 'XL grows in proportion to the frequency. So **XL doubles**: 126 Ω at 40 Hz becomes 251 Ω at 80 Hz.',
    foot: 'The same 0.5 H coil on the same 230 V. Only the frequency changed.' },

  { name: 'A coil: faster means more ohms', mode: 'explore', section: 2,
    text: 'Why does a coil hold back more at a higher frequency? To reach the same peak in a shorter cycle, the current must change faster. A coil pushes back harder against a faster change. So the same 230 V drives less current.\n\nThe rule: `XL = 2πfL`. Read it as 2 times pi, times the frequency f in hertz, times the inductance L in henries.',
    state: { view: 'reactance', f: 50, controls: ['f'], readouts: ['XL', 'IL'] },
    foot: 'An ideal coil. A real coil\'s wire adds a little resistance, which does not change with frequency.' },

  { name: 'A capacitor: faster means fewer ohms', mode: 'explore', section: 3,
    text: 'Why does a capacitor hold back less at a higher frequency? Each cycle, it still charges up to the supply\'s peak. At a higher frequency it gets there in less time. The same charge in less time is a bigger current.\n\nThe rule: `XC = 1 ÷ (2πfC)`, with C in farads. Double the frequency and XC halves.',
    state: { view: 'reactance', f: 50, controls: ['f'], readouts: ['XC', 'IC'] },
    foot: '10 µF is 0.00001 F. Leave it in µF and the answer is a million times out.' },

  { name: 'Worked: both at 50 Hz', mode: 'explore', section: 4,
    text: 'A quick way at 50 Hz: 2πf is about 314. So XL = 314 × L.\n1. Put in 0.5 H: XL = 314 × 0.5.\n2. Multiply: XL = **157 Ω**.\nNow the capacitor: XC = 1 ÷ (314 × C).\n1. Put in 10 µF as 0.00001 F: XC = 1 ÷ (314 × 0.00001).\n2. Multiply the bottom: XC = 1 ÷ 0.00314.\n3. Divide: XC = **318 Ω**.',
    state: { view: 'reactance', f: 50, controls: [], readouts: ['XL', 'XC'] },
    foot: '2πf is ω, the angular velocity from phasors: about 314 at 50 Hz and 377 at 60 Hz.' },

  { name: 'Now you: XC on 60 Hz', mode: 'quiz', section: 4,
    task: 'Many ships run at 60 Hz, where 2πf is about 377. What is the 10 µF capacitor\'s XC there?',
    state: { view: 'reactance', f: 60, ask: 'XC', readouts: ['XL', 'XC'] },
    answer: { value: 265, unit: 'Ω', decimals: 0, slips: [
      { value: 318, why: 'That is XC at 50 Hz. At 60 Hz, 2πf is 377, not 314. A higher frequency gives a capacitor less reactance.' },
      { value: 382, why: 'That raises XC by a fifth, as a coil\'s would rise. A capacitor works the other way: more frequency, less reactance. Work out 1 ÷ (377 × 0.00001).' },
      { value: 0.00377, why: 'That is far too small for a capacitor\'s ohms. XC is 1 divided by the bottom, 377 × C. And C goes in as farads: 10 µF is 0.00001 F.' },
      { value: 26.5, why: 'That puts in 0.0001 F, which is 100 µF. 10 µF is 0.00001 F. So the bottom is ten times smaller, and XC is ten times bigger.' },
    ] },
    hint: 'Use XC = 1 ÷ (377 × C), with C in farads: 10 µF is 0.00001 F.',
    why: '1. Write the rule: XC = 1 ÷ (377 × C).\n2. Put in 0.00001 F: XC = 1 ÷ (377 × 0.00001).\n3. Multiply the bottom: XC = 1 ÷ 0.00377.\n4. Divide: XC = **265 Ω**.\nThat is less than the 318 Ω at 50 Hz, as it should be.',
    foot: '60 Hz is the supply on many ships. 50 Hz is UK mains.' },

  { name: 'The current: X in R\'s place', mode: 'explore', section: 5,
    text: 'How much current flows? Use the VIR triangle, with X in R\'s place. Cover I. One over the other means divide, so `I = V ÷ X`.\n1. Write the rule: I = V ÷ XC.\n2. Put in the numbers: I = 230 ÷ 318.\n3. Divide: I = **0.72 A**.',
    state: { view: 'reactance', f: 50, controls: ['f'], rule: 'VIX', cover: 'I', readouts: ['XC', 'IC'] },
    foot: 'At 100 Hz, XC halves to about 159 Ω, so the current doubles to about 1.45 A.' },

  { name: 'Now you: the current on 60 Hz', mode: 'quiz', section: 5,
    task: 'On 60 Hz, the capacitor\'s XC is 265 Ω. What current does it draw from the 230 V supply?',
    state: { view: 'reactance', f: 60, ask: 'IC', rule: 'VIX', cover: 'I', readouts: ['XC', 'IC'] },
    answer: { value: 0.87, unit: 'A', decimals: 2, slips: [
      { value: 0.72, why: 'That is the current at 50 Hz, with XC = 318 Ω. At 60 Hz, XC is smaller, so more current flows.' },
      { value: 60950, why: 'That multiplies V by X. Cover I on the triangle: V sits over X, and one over the other means divide.' },
      { value: 1.15, why: 'That is upside down: X ÷ V. V is on top of the triangle, so I = V ÷ X = 230 ÷ 265.' },
    ] },
    hint: 'Cover I on the triangle: I = V ÷ X, with V = 230 V and X = 265 Ω.',
    why: '1. Write the rule: I = V ÷ XC.\n2. Put in the numbers: I = 230 ÷ 265.\n3. Divide: I = **0.87 A**.\nAt 50 Hz it drew 0.72 A. Less reactance lets more current through.',
    foot: 'The supply is 230 V at either frequency. Only the reactance changes.' },

  { name: 'Where the lines cross', mode: 'explore', section: 6,
    text: 'What happens at the very lowest frequency? At 0 Hz, which is DC, a coil has no reactance. A capacitor charges once, then stops the current. So at the bottom, XL is zero and XC is sky-high.\n\nAs the frequency rises, XL climbs and XC falls. So the lines must cross. Here they cross near 71 Hz, where each is about 224 Ω. This crossing comes back in the lesson on resonance.',
    state: { view: 'reactance', f: 71.18, cross: true, controls: ['f'], readouts: ['XL', 'XC'] },
    foot: 'A resistor\'s ohms stay the same at every frequency, so its line would lie flat.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Now watch the current arrows too. Below 71 Hz, XC is the bigger, so the capacitor draws less current than the coil.\n\nSlide from 20 Hz to 100 Hz. The coil\'s arrow shrinks as the capacitor\'s grows.',
    read: 'Now watch the current arrows too. Below 71 Hz, XC is the bigger, so the capacitor draws less current than the coil.\n\nAs the frequency rises, the coil\'s arrow shrinks and the capacitor\'s grows.',
    state: { view: 'reactance', f: 50, cross: true, controls: ['f'], readouts: ['XL', 'XC', 'IL', 'IC'] },
    foot: 'Both arrows share one scale: at 50 Hz, the capacitor\'s 0.72 A is about half the coil\'s 1.46 A.' },

  { name: 'Which draws more at 90 Hz?', mode: 'quiz', section: 6,
    task: 'At 90 Hz, which part draws the bigger current?',
    state: { view: 'reactance', f: 90, cross: true, phasor: false, ask: 'IC', rule: 'VIX', cover: 'I', readouts: ['IL', 'IC'] },
    options: [
      { label: 'The capacitor', right: true, why: 'Right. At 90 Hz, XC is the lower line. Less reactance on the same 230 V means more current.' },
      { label: 'The coil', why: 'XL is the higher line at 90 Hz. More ohms hold back more current, so the coil lets less through. A bigger X gives a smaller I.' },
      { label: 'Both draw the same', why: 'Both have 230 V, but the current also depends on the ohms. They only draw the same where the lines cross, near 71 Hz.' },
      { label: 'Neither draws any', why: 'Reactance holds back an AC current. It does not block it. Only on DC, at 0 Hz, does a capacitor stop the current.' },
    ],
    why: '1. At 90 Hz, XC is the lower line.\n2. Cover I: I = V ÷ X. Smaller X, bigger I.\n3. So **the capacitor** draws more: 1.3 A, to the coil\'s 0.81 A.',
    foot: 'Each part has its own 230 V supply, so each current is just 230 V ÷ its own X.' },
];
