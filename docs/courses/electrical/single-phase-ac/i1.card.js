// canvas: phase
// Lesson i1: R, L and C on AC, which one leads. UK mains, 230 V at 50 Hz (the canvas defaults); one part at a time.
const STEPS = [
  { name: 'A heater keeps in step', mode: 'explore', section: 1,
    text: 'What does a heater\'s current do while the supply swings? It just follows the voltage. Ohm\'s law works at every instant: cover I, and `I = V ÷ R`. Double the voltage, and the current doubles at that same instant.\n\nSo the two waves peak together and cross zero together. The two arrows point the same way as they turn.',
    state: { part: 'R', spin: true, rule: 'VIR', cover: 'I', controls: ['play'] },
    foot: 'UK mains: 230 V at 50 Hz. One cycle takes 20 ms, shown here 150 times slower.' },

  { name: 'Charge flows in first', mode: 'explore', section: 2,
    text: 'How does a capacitor\'s voltage go up? Charge has to flow onto its plates first. That flow is the current.\n\nThe faster the voltage climbs, the faster charge must flow. The voltage climbs fastest as it crosses zero. So the current is at its biggest then. At the voltage\'s peak the plates are full, and the current stops. So the current peaks a quarter cycle before the voltage: it [[leads]] by 90°.',
    state: { part: 'C', deg: 0, controls: ['ang', 'play'] },
    foot: 'The + and − marks show the charge on the plates. It grows with the voltage.' },

  { name: 'How far ahead?', mode: 'quiz', section: 2,
    task: 'The current leads the voltage by 90°. At 50 Hz, how many milliseconds before the voltage\'s peak does the current peak?',
    state: { part: 'C', deg: 0, trace: 'pen', spin: true, ask: 'dt', controls: [] },
    answer: { value: 5, unit: 'ms', decimals: 0, slips: [
      { value: 20, why: 'That is a whole cycle at 50 Hz. The current is only 90° ahead, which is a quarter of a cycle. So take a quarter of 20 ms.' },
      { value: 10, why: 'That is half a cycle, 180°. The current is 90° ahead, which is a quarter of a cycle. So take a quarter of 20 ms, not half.' },
      { value: 90, why: 'That is the angle, in degrees. The question wants the time in ms. 90° is a quarter of a cycle, and one cycle at 50 Hz takes 20 ms.' },
      { value: 2.5, why: 'That is an eighth of a cycle. 90° is a quarter of 360°, so take a quarter of 20 ms.' },
    ] },
    hint: 'One cycle at 50 Hz takes 20 ms. 90° is a quarter of a cycle.',
    why: '1. Find one cycle: T = 1 ÷ 50 = 0.02 s, which is 20 ms.\n2. 90° is a quarter of 360°.\n3. Take a quarter for the gap: Δt = 20 ÷ 4 = **5 ms**.',
    foot: 'An ideal capacitor on UK mains, 230 V at 50 Hz.' },

  { name: 'A coil pushes back', mode: 'explore', section: 3,
    text: 'What does a coil do when you change its current? It pushes back. Its back-EMF tries to keep the current as it is. The faster the current changes, the bigger the back-EMF.\n\nAn [[ideal coil]] has no resistance in its wire. So the coil is the only thing the supply pushes against. Its back-EMF matches the supply at every instant.',
    state: { part: 'L', deg: 45, controls: ['ang', 'play'] },
    foot: 'The rings show the coil\'s magnetic field. They grow with its current.' },

  { name: 'At the voltage\'s peak', mode: 'explore', section: 3,
    text: 'The back-EMF matches the supply, so it is biggest at the voltage\'s peak. The biggest back-EMF means the fastest change. A sine changes fastest as it crosses zero. So the current crosses zero as the voltage peaks.\n\nWhile the voltage is plus, it keeps pushing the current up. So the current peaks a quarter cycle later. It [[lags]] the voltage by 90°.',
    state: { part: 'L', deg: 90, trace: 'pen', controls: ['ang', 'play'] },
    foot: 'A contactor coil and a choke are real coils. Their wire has resistance, so they lag by less than 90°.' },

  { name: 'Stored, then handed back', mode: 'explore', section: 4,
    text: 'Why do a coil and a capacitor fall out of step? Both store energy and hand it back. A capacitor\'s voltage comes from its charge, so current must flow first. A coil\'s current cannot jump, so the supply\'s voltage must push first.\n\nThe shading is the power at each instant: the volts times the amps. Same signs give plus, and energy flows in. Opposite signs give minus, and energy flows back. A resistor only takes energy.',
    state: { part: 'C', pwave: true, spin: true, controls: ['part', 'play'] },
    foot: 'The dashed line is the average power, the real power. For an ideal coil or capacitor it sits on zero.' },

  { name: 'CIVIL', mode: 'explore', section: 5,
    text: 'How do you remember which way round? Just say [[CIVIL]]. C is for capacitor and L is for coil.\n\nC, I, V: in a C, I comes before V, so the current leads. V, I, L: V comes before I in an L, so the current lags. A resistor has no letter in the word: it keeps in step.',
    state: { part: 'C', civil: true, spin: true, controls: ['part', 'play'] },
    foot: '"Before" means the wave that peaks first. On the circle, that arrow sits further round anticlockwise.' },

  { name: 'Which part?', mode: 'quiz', section: 5,
    task: 'Read the two waves. Which part is on the supply?',
    state: { part: 'L', deg: 225, trace: 'pen', ask: 'part', controls: [] },
    options: [
      { label: 'A coil', right: true, why: 'Right. The voltage peaked first, so I lags V. V comes before I in an L.' },
      { label: 'A capacitor', why: 'A capacitor\'s current comes first: C, I, V. Here the voltage peaked at 5 ms and the current at 10 ms. So V comes first, and that is an L.' },
      { label: 'A resistor', why: 'A resistor\'s current peaks with its voltage. Here the two peaks are 5 ms apart, a quarter cycle. So the part stores energy and hands it back.' },
    ],
    why: 'The voltage peaked at 5 ms and the current at 10 ms. So V comes before I: V, I, L. The part is a coil.',
    foot: 'Compare like with like: a peak with a peak, or a zero crossing with a zero crossing.' },

  { name: 'Drawing the arrows', mode: 'explore', section: 6,
    text: 'How do you draw the arrows for a part on the supply? Draw the voltage flat, then place the current with CIVIL. For a capacitor:\n1. Draw the voltage flat: V at 0°.\n2. Read CIVIL: I comes before V, so I leads by 90°.\n3. Turn I ahead, anticlockwise: I at 0° + 90°.\n4. Add: I at **90°**, pointing straight up.',
    state: { part: 'C', deg: 0, civil: true, controls: ['part'] },
    foot: 'The arrows turn anticlockwise, so "ahead" means further round anticlockwise.' },

  { name: 'Now you: V at 30°', mode: 'quiz', section: 6,
    task: 'Now you: the arrows have turned, so V points at 30°. The part is a coil. At what angle do you draw I?',
    state: { part: 'L', deg: 30, ask: 'lead', hideI: true, controls: [] },
    answer: { value: -60, unit: '°', decimals: 0, accept: [300], slips: [
      { value: 120, why: 'That turns I ahead, anticlockwise, as for a capacitor. A coil is V, I, L: V comes first, so I sits behind. Turn I back, clockwise: take 90° away.' },
      { value: -90, why: 'That is where I sits when V is flat. Here V has turned to 30°, and I turns with it. Start from 30° and take 90° away.' },
      { value: 30, why: 'That puts I with V, as for a resistor. A coil\'s current lags by 90°, so take 90° away from 30°.' },
      { value: 60, why: 'That is 90° − 30°, the wrong way round. Start from V\'s angle and take 90° away: 30° − 90°.' },
    ] },
    hint: 'Start from V at 30°. V, I, L: the current sits 90° behind, so take 90° away.',
    why: '1. Start from V: V at 30°.\n2. Read CIVIL: V comes before I in an L, so I lags by 90°.\n3. Turn I back, clockwise: I at 30° − 90°.\n4. Subtract: I at **−60°**, the same as 300°.',
    foot: 'Angles count anticlockwise from flat, pointing right. Clockwise angles are minus.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'A resistor\'s current keeps in step with its voltage. A capacitor\'s current peaks a quarter cycle before its voltage. A coil\'s peaks a quarter cycle after. At 50 Hz, a quarter cycle is 5 ms.\n\nA coil and a capacitor store energy and hand it back. CIVIL tells you which way round.',
    state: { part: 'L', spin: true, civil: true, dt: true, controls: ['part', 'play'] },
    foot: 'An older fluorescent fitting has a coil in it, called a choke. So its current lags.' },

  { name: 'Read the arrows', mode: 'quiz', section: 6,
    task: 'V points straight up, and I points flat to the left. Which part is on the supply?',
    state: { part: 'C', deg: 90, ask: 'part', controls: [] },
    options: [
      { label: 'A capacitor', right: true, why: 'Right. I sits 90° further round anticlockwise, so it leads. In a C, I comes before V.' },
      { label: 'A coil', why: 'A coil\'s current sits 90° behind V, clockwise of it. That would point flat to the right. Here I is anticlockwise of V, so it leads.' },
      { label: 'A resistor', why: 'A resistor\'s current points the same way as V: here, straight up. These two arrows are 90° apart, so the part stores energy.' },
    ],
    why: 'I sits 90° anticlockwise of V, so I is ahead: it leads. C, I, V: in a C, I comes before V. The part is a capacitor.',
    foot: 'The circle is a picture of the timing. Nothing in the cable turns.' },
];
