// canvas: phasor
// Lesson i5: Phasors, rotating arrows. The mains arrow, 325 V peak at 50 Hz (the canvas's defaults). B's phase
// slider runs from −180° to 180° in 15° steps (+ leads, − lags), opening 90° behind A.
const LESSON = { phi: { min: -180, max: 180, step: 15, value: -90 } };
const STEPS = [
  { name: 'An arrow that draws a wave', mode: 'explore', section: 1,
    text: 'How can a turning arrow draw a wave? Watch only its tip\'s height. Flat, it has none. Straight up, it is the arrow\'s whole length; straight down, the whole length below.\n\nCarried across, that height draws the sine wave, one cycle a turn. An arrow used like this is a [[phasor]]. Drag it round, or press Spin.',
    read: 'How can a turning arrow draw a wave? Watch only its tip\'s height. Flat, it has none. Straight up, it is the arrow\'s whole length; straight down, the whole length below.\n\nCarried across, that height draws the sine wave, one cycle a turn. An arrow used like this is a [[phasor]].',
    state: { spin: true, trace: 'pen', angle: true, controls: ['drag', 'play'] },
    still: { ang: 135 },
    foot: 'The arrow stands for UK mains: 325 V peak at 50 Hz, one turn every 20 ms.' },

  { name: 'How fast, and how long', mode: 'explore', section: 2,
    text: 'What sets the arrow\'s speed and its length? It turns once a cycle: at 50 Hz, 50 turns a second, one every 20 ms. Counted in radians, that turning rate is the angular velocity: ω = 2πf = 2 × π × 50 = 314 rad/s.\n\nIts length is the wave\'s peak, **325 V**. Pointing straight up, the tip gets exactly that high, and never higher.',
    state: { deg: 90, levels: ['peak'], controls: ['ang'] },
    foot: 'Some ships run at 60 Hz: there the arrow would go round 60 times a second.' },

  { name: 'The lowest point', mode: 'quiz', section: 2,
    task: 'The mains wave is at its lowest, −325 V. Where does its arrow point?',
    state: { deg: 0, controls: [], ask: 'none' },
    options: [
      { label: 'Straight down', right: true, why: 'Right. The height is the voltage. Straight down, the tip is the arrow\'s whole length below the line: −325 V, the lowest the wave goes.' },
      { label: 'Flat, pointing left', why: 'That is half a turn, 180°. Flat, the tip has no height, so the voltage there is zero: the wave crossing on its way down. The lowest point is a quarter turn further on.' },
      { label: 'Straight up', why: 'Straight up, the tip is the whole length above the line: the highest point, +325 V. The lowest point is the opposite, straight down.' },
    ],
    why: 'The voltage is the tip\'s height. The lowest height is the whole length below the line, so the arrow points **straight down**: three quarters of a turn, 270°.',
    foot: 'Three quarters of a turn is 15 ms at 50 Hz.' },

  { name: 'Arrows drawn in RMS', mode: 'explore', section: 2,
    text: 'Should the mains arrow be 325 V long, or 230 V? Either, if every arrow keeps to one. RMS is 0.707 of the peak, so draw every arrow 0.707 times as long and the lengths read RMS: 0.707 × 325 = **230 V**. The diagram keeps its shape.\n\nTheir heights then read low. So read a moment\'s voltage from the peak: the dot on the circle.',
    state: { length: 'rms', levels: ['peak', 'rms'], deg: 60, controls: ['drag', 'play'] },
    foot: '230 V at the socket is the RMS; 325 V is how far mains swings each way.' },

  { name: 'Reading the height', mode: 'explore', section: 3,
    text: 'How do you find the voltage at any moment? Use SOH. The arrow is the hypotenuse H, and its height is the opposite side O. Cover O: S and H sit side by side, so `O = S × H`. That is v = sin θ × length, with θ the angle turned.\n1. At 60°: v = sin 60° × 325.\n2. Look up the sine: v = 0.866 × 325.\n3. Multiply: v = **281.5 V**.',
    state: { triangle: 'soh', cover: 'O', deg: 60, angle: true, v: true, controls: ['ang'] },
    foot: 'Set the calculator to degrees: in radians, sin 60 gives −0.305.' },

  { name: 'Now you: 200°', mode: 'quiz', section: 3,
    task: 'The 325 V mains arrow has turned 200°. What is the voltage at that moment?',
    state: { triangle: 'soh', cover: 'O', deg: 200, angle: true, v: true, controls: [], ask: 'v' },
    answer: { value: -111, unit: 'V', decimals: 0, slips: [
      { value: 111, why: 'The size is right, but the sign is lost. Past 180° the arrow points below the flat line, so its height, the voltage, is negative.' },
      { value: -305, why: 'That uses the cosine, the flat side. The voltage is the height, the side opposite the angle: O = S × H, with S the sine.' },
      { value: -284, why: 'That is sin 200 with the calculator in radians. Set it to degrees: sin 200° is −0.342.' },
      { value: 325, why: 'That is the arrow\'s length, the peak. The voltage now is its height: sin 200° × 325.' },
    ] },
    hint: 'v = sin θ × length: sin 200° × 325, with the calculator in degrees.',
    why: '1. Write the rule: v = sin θ × length.\n2. Put in the angle and the length: v = sin 200° × 325.\n3. Look up the sine: v = −0.342 × 325.\n4. Multiply: v = **−111.2 V**, below the line.',
    foot: 'A real 50 Hz arrow reaches 200° about 11 ms after it sets off.' },

  { name: 'Two arrows', mode: 'explore', section: 4,
    text: 'What does a phase difference look like with arrows? Two waves of the same frequency are two arrows turning together. The whole drawing turns as one, so the angle between them never changes. That angle is the phase difference.\n\nThe arrow further round, anticlockwise, reaches the top first. Its wave peaks first, so it leads.',
    state: { b: true, phi: -90, spin: true, controls: ['phi', 'play'] },
    still: { ang: 90 },
    foot: 'A quarter turn, 90°, is a quarter cycle: 5 ms at 50 Hz.' },

  { name: 'Which leads?', mode: 'quiz', section: 4,
    task: 'A points straight up. B lies flat, pointing left. Which leads, and by how much?',
    state: { b: true, phi: 90, deg: 90, controls: [], ask: 'lead' },
    options: [
      { label: 'B leads A by 90°', right: true, why: 'Right. Turning anticlockwise, B is a quarter turn further round than A, so it reaches the top first.' },
      { label: 'A leads B by 90°', why: 'That takes A as ahead because it points up. But the arrows turn anticlockwise, and B is a quarter turn further round. B reaches the top first, so B leads.' },
      { label: 'B leads A by 180°', why: 'That counts from flat right to flat left. The phase difference is the angle between the two arrows, from straight up to flat left: a quarter turn, 90°.' },
    ],
    why: 'The arrows turn anticlockwise. A quarter turn on from A, straight up, is B, pointing left. So B reaches the top first: **B leads A by 90°**.',
    foot: 'Phasor diagrams turn anticlockwise by convention.' },

  { name: 'A drawing, not a thing', mode: 'explore', section: 5,
    text: 'Is anything really turning? No. Nothing in a cable goes round. The arrow just holds a whole wave in one drawing: its length is the size, its turning the frequency, its angle where in the cycle the wave is.\n\nFreeze the arrows at any moment and the angle between them stays the same. That frozen drawing is a [[phasor diagram]].',
    state: { b: true, phi: -60, deg: 30, controls: ['ang'] },
    foot: 'Adding two waves by adding their arrows comes next, with single-phase AC circuits.' },

  { name: 'Put together, in RMS', mode: 'synthesise', section: 5,
    text: 'Put it together, drawn in RMS. Each arrow is 0.707 of its peak, so the mains arrow reads 230 V. Both turn once every 20 ms, and the angle between them holds. Slide B round: the arrow further round leads.\n\nSo 230 V on your socket is the length of the mains phasor, drawn in RMS.',
    read: 'Put it together, drawn in RMS. Each arrow is 0.707 of its peak, so the mains arrow reads 230 V. Both turn once every 20 ms, and the angle between them holds. Here B sits 60° behind A, so A leads.\n\nSo 230 V on your socket is the length of the mains phasor, drawn in RMS.',
    state: { b: true, phi: -60, length: 'rms', angle: true, spin: true, controls: ['phi', 'play'] },
    still: { ang: 60 },
    foot: 'Arrows drawn in RMS reach 0.707 of the circle, which stays the peak.' },

  { name: 'Back to time', mode: 'quiz', section: 5,
    task: 'A leads B by 120°, at 50 Hz. How far apart in time are their peaks, in ms?',
    state: { b: true, phi: -120, dt: true, controls: [], ask: 'dt' },
    answer: { value: 6.67, unit: 'ms', decimals: 2, accept: [6.66, 6.7], slips: [
      { value: 120, why: 'That is the angle. Turn it into time: one turn, 360°, takes 20 ms at 50 Hz, so each ms is 18°.' },
      { value: 0.333, why: 'That is the share of a turn, 120 out of 360. Times it by the 20 ms a turn takes.' },
      { value: 2160, why: 'That multiplies by 18. Going from degrees to ms, divide: each ms is 18° at 50 Hz.' },
      { value: 13.33, why: 'That goes the long way round, 240°. The arrows are 120° apart the short way, and A is further round.' },
    ] },
    hint: 'One turn, 360°, takes 20 ms at 50 Hz, so each ms is 18°. Divide the angle by 18.',
    why: '1. One turn, 360°, takes 20 ms, so each ms is 18°.\n2. Turn the angle into time: Δt = 120 ÷ 18.\n3. Divide: Δt = **6.67 ms**, with A\'s peak first.',
    foot: 'At 60 Hz the same 120° would be a shorter gap: a turn there takes about 16.7 ms.' },
];
