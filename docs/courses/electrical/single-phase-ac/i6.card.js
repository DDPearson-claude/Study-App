// canvas: phase
// Lesson i6: Real, reactive and apparent power. 230 V, 50 Hz. The example motor's real power is held at 1840 W as φ
// opens; a second example motor (steps 7 and 12) has its current held at 15 A instead.
const LESSON = { P: 1840, I: 15, phi: { min: 0, max: 60, step: 1, value: 0 } };
const STEPS = [
  { name: 'A heater\'s power', mode: 'explore', section: 1,
    text: 'How much power does a heater actually use? Multiply its voltage by its current at each instant. That gives the power at that instant: the shading.\n\nThe two keep in step, so they are plus together, then minus together. Either way the product is plus, so power only flows in. Its average, the dashed line, is the [[real power]] P, in watts.',
    state: { part: 'R', pwave: true, spin: true, controls: ['play'] },
    foot: 'A heater is a resistor. The power is drawn on its own scale: only its shape matters here.' },

  { name: 'A coil\'s power', mode: 'explore', section: 2,
    text: 'Now take an ideal coil. Its current lags the voltage by 90°. For one quarter cycle, the two have the same sign. So power flows in and builds the field. In the next quarter the signs differ, so the energy flows back.\n\nIt gives back all it took. So its average sits on zero, and it uses no real power. Power that goes back and forth is [[reactive power]] Q, in volt-amperes reactive, VAr.',
    state: { part: 'L', pwave: true, spin: true, controls: ['play'] },
    foot: 'An ideal coil has no resistance, so none of the energy turns into heat.' },

  { name: 'A motor\'s current', mode: 'quiz', section: 2,
    task: 'A 1840 W heater on 230 V draws 8 A. A motor also uses 1840 W, but its current lags by 60°. How does its current compare with the heater\'s 8 A?',
    state: { part: 'load', phi: 60, below: 'none', readouts: ['I'], ask: 'I', controls: [] },
    options: [
      { label: 'More than 8 A', right: true, why: 'Right. Part of its current only carries power back and forth. The cable carries that part too.' },
      { label: 'Exactly 8 A', why: 'That counts only the current that does work. A motor\'s current also has a part that carries power back and forth. That part flows in the cable too, so the total is more.' },
      { label: 'Less than 8 A', why: 'Some power does flow back each cycle. But it flows back along the same cable, as current. That adds to the current, so the total is more than 8 A.' },
    ],
    why: 'The motor\'s current has two parts. One keeps in step and does the work. The other only moves power back and forth. The cable carries both, so the readout shows **16 A**: twice the heater\'s 8 A.',
    foot: 'An example motor on 230 V, using the same 1840 W as the heater.' },

  { name: 'What the cable carries', mode: 'explore', section: 3,
    text: 'What does the cable see? It carries the whole current: the part that does work and the part that goes back and forth. φ is the angle the current lags by. As φ opens, the dashed average stays at 1840 W, but the current climbs.\n\nVolts times amps is the [[apparent power]] S, in volt-amperes, VA. Cover S: `S = V × I`. Size the cable and its protection on S.',
    state: { part: 'load', phi: 0, pwave: true, below: 'none', rule: 'SVI', cover: 'S', readouts: ['I'], controls: ['phi'] },
    foot: 'A cable heats up with the current through it, and a breaker trips on current too.' },

  { name: 'Volts times amps', mode: 'quiz', section: 3,
    task: 'Now φ is 60°, and the motor draws 16 A from 230 V. What apparent power does the cable carry?',
    state: { part: 'load', phi: 60, below: 'none', rule: 'SVI', ask: 'S', controls: [] },
    answer: { value: 3680, unit: 'VA', decimals: 0, slips: [
      { value: 1840, why: 'That is P, the real power, in watts. The cable carries the whole current, 16 A. Multiply the volts by those amps.' },
      { value: 14.4, why: 'That divides the volts by the amps. In the triangle, V and I sit side by side, so multiply them.' },
    ] },
    hint: 'Cover S in the triangle: S = V × I.',
    why: '1. Cover S: S = V × I.\n2. Put in the numbers: S = 230 × 16.\n3. Multiply: S = **3680 VA**, which is 3.68 kVA.',
    foot: 'The same example motor, still using 1840 W.' },

  { name: 'The power triangle', mode: 'explore', section: 4,
    text: 'How do P, Q and S fit together? Split the current into two parts. One keeps in step with the voltage and carries P. The other is a quarter cycle behind and carries Q. Arrows a quarter cycle apart are at right angles. So Q stands at right angles to P.\n\nP lies along the base, Q stands upright, and S is the slope. Remember: kW and kVAr are the sides, kVA is the slope. Pythagoras gives `S² = P² + Q²`: S squared is P squared plus Q squared.',
    state: { part: 'load', phi: 36.87, controls: ['phi'] },
    foot: 'The angle between P and S is φ, how far the current lags the voltage.' },

  { name: 'Find Q', mode: 'quiz', section: 4,
    task: 'Say another motor draws 15 A from 230 V, so S is 3.45 kVA. A wattmeter on it reads 2.07 kW. What is Q?',
    state: { part: 'load', hold: 'I', phi: 53.13, ask: 'Q', controls: [] },
    answer: { value: 2.76, unit: 'kVAr', decimals: 2, slips: [
      { value: 1.38, why: 'That is S − P. The powers do not add in a straight line: Q is at right angles to P. Use Pythagoras: Q = √(S² − P²).' },
      { value: 5.52, why: 'That is S + P. S is the slope, the longest side, so Q must be shorter than S. Use Pythagoras: Q = √(S² − P²).' },
      { value: 4.02, why: 'That adds the squares. S is the slope, so S² = P² + Q². Take P² away from S² instead.' },
    ] },
    hint: 'S is the slope, so Q = √(S² − P²).',
    why: '1. Put the kVA and kW into Pythagoras: Q = √(3.45² − 2.07²).\n2. Square each one: Q = √(11.9025 − 4.2849).\n3. Subtract: Q = √7.6176.\n4. Take the square root: Q = **2.76 kVAr**.',
    foot: '15 A and 2.07 kW are example figures for a second motor.' },

  { name: 'Power factor', mode: 'explore', section: 5,
    text: 'What share of the volt-amps does useful work? That share is the [[power factor]], PF. CAH says cos φ is the side next to the angle over the slope. Here that is P over S.\n\nCover PF: `PF = P ÷ S`, which is cos φ. Cover P: `P = PF × S`, which is `V × I × cos φ`. A heater\'s PF is 1. An ideal coil\'s is 0.',
    state: { part: 'load', phi: 36.87, rule: 'PF', cover: 'PF', controls: ['phi'] },
    foot: 'Think of a pint with a head. The beer is the kW, and the whole glass is the kVA. Power factor is beer over glass.' },

  { name: 'A motor, worked', mode: 'explore', section: 6,
    text: 'Say a single-phase motor on 230 V draws 10 A. A wattmeter on it reads 1.84 kW.\n1. Multiply volts by amps: S = 230 × 10 = 2300 VA = 2.3 kVA.\n2. Divide the kW by the kVA: PF = 1.84 ÷ 2.3 = **0.8**, lagging.\n3. Put the kVA and kW into Pythagoras: Q = √(2.3² − 1.84²).\n4. Square each one: Q = √(5.29 − 3.3856).\n5. Subtract: Q = √1.9044.\n6. Take the square root: Q = **1.38 kVAr**.',
    state: { part: 'load', phi: 36.87, rule: 'PF', cover: 'PF', readouts: ['I', 'pf'], controls: [] },
    foot: 'At a power factor of 1, just 8 A would do the same work: 1840 W ÷ 230 V.' },

  { name: 'Now you: 16 A', mode: 'quiz', section: 6,
    task: 'Now you: back to the 16 A motor on 230 V. Its wattmeter reads 1.84 kW. What is its power factor?',
    state: { part: 'load', phi: 60, timing: false, below: 'none', rule: 'PF', readouts: ['pf'], ask: 'pf', controls: [] },
    answer: { value: 0.5, unit: '', decimals: 2, slips: [
      { value: 2, why: 'That divides S by P. The power factor is the share that does work, so it is never more than 1. Divide the watts by the volt-amps.' },
      { value: 8, why: 'That is 1840 ÷ 230, the current a power factor of 1 would need. First find S = V × I, then divide P by it.' },
      { value: 0.8, why: 'That is the 10 A motor\'s power factor. This one draws 16 A for the same watts. So S is bigger, and the share that works is smaller.' },
    ] },
    hint: 'First S = V × I. Then PF = P ÷ S.',
    why: '1. Multiply volts by amps: S = 230 × 16 = 3680 VA.\n2. Divide the watts by the volt-amps: PF = 1840 ÷ 3680.\n3. Divide: PF = **0.5**, lagging.\nThe cable carries twice the 8 A the watts alone need.',
    foot: 'Example figures. A motor\'s power factor changes with how hard it works.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Real power does the work. Reactive power only goes back and forth. The cable carries both, as the apparent power S.\n\nAs φ opens, P stays at 1840 W. The power factor falls, the current climbs and S stretches. At a power factor of 0.5, the cable carries twice the current the watts need.',
    state: { part: 'load', phi: 36.87, pwave: true, readouts: ['I', 'pf'], controls: ['phi'] },
    foot: 'So size the cable, its protection and the supply on S, not on the watts.' },

  { name: 'Same amps, less work', mode: 'quiz', section: 6,
    task: 'The 15 A motor again, but now its current lags by 60°. What real power does it use?',
    state: { part: 'load', hold: 'I', phi: 60, rule: 'PF', ask: 'P', controls: [] },
    answer: { value: 1725, unit: 'W', decimals: 0, accept: [1720, 1721], slips: [
      { value: 3450, why: 'That is S, all the volt-amps. Only the share PF does work. Cover P: P = PF × S, with PF = cos 60°.' },
      { value: 2988, why: 'That uses sin 60°, which gives Q. The power factor is cos φ: the side next to the angle over the slope.' },
      { value: 2990, why: 'That is Q, the reactive power. The real power is the base: P = PF × S, with PF = cos 60°.' },
      { value: 2070, why: 'That was its real power at a power factor of 0.6. At 60° the power factor is cos 60° = 0.5, so the real power falls.' },
    ] },
    hint: 'Cover P: P = PF × S. Here S = 230 × 15 and PF = cos 60°.',
    why: '1. Find S: S = 230 × 15 = 3450 VA.\n2. Find PF: PF = cos 60° = 0.5.\n3. Cover P: P = 0.5 × 3450.\n4. Multiply: P = **1725 W**.\nThe same 15 A now does less work.',
    foot: 'The same example motor, its current held at 15 A.' },
];
