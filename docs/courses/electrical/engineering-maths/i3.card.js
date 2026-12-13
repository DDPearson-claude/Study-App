// canvas: slope
// Lesson i3: Rates of change, why CIVIL works. The ramp is a capacitor's voltage climbing 12 V in 0.1 s (120 V/s;
// 56 mA on 470 µF), then held. The mains is 230 V, 50 Hz (peak 325 V, steepest slope about 102,000 V/s); its
// capacitor is 10 µF (peak 1.02 A, RMS 0.72 A, 318 Ω) and its coil 0.5 H (peak current 2.07 A, voltage up to 325 V).
// The 2 H contactor coil and the switch-off spike are words only (the foot of step 4); the 20 µF capacitor and the
// 60 Hz supply are example values in the questions, worked from the lesson's rules, and not drawn.
const STEPS = [
  { name: 'How fast is it climbing?', mode: 'explore', section: 1,
    text: 'How fast is a capacitor\'s voltage climbing? Here it climbs steadily from 0 V to 12 V in 0.1 s, then holds. Its rate is rise over run:\n1. Write the rule: rate = rise ÷ run.\n2. Put in the numbers: rate = 12 V ÷ 0.1 s.\n3. Divide: rate = **120 V each second**, or 120 V/s.\nThe lower graph plots the rate. Slide the dot: it stays the same all along the climb.',
    read: 'How fast is a capacitor\'s voltage climbing? Here it climbs steadily from 0 V to 12 V in 0.1 s, then holds. Its rate is rise over run:\n1. Write the rule: rate = rise ÷ run.\n2. Put in the numbers: rate = 12 V ÷ 0.1 s.\n3. Divide: rate = **120 V each second**, or 120 V/s.\nThe lower graph plots the rate. It stays the same all along the climb.',
    state: { curve: 'ramp', rise: true, tangent: false, below: 'slope', t: 0.05, controls: ['t'], readouts: ['value', 'slope'] },
    foot: 'The 12 V and the 0.1 s are example values.' },

  { name: 'Closer and closer', mode: 'explore', section: 1,
    text: 'What if the graph curves? Then its slope keeps changing. Draw a line through the dot and a second point. That line is a [[secant]]. Slide the second point closer. The line settles onto the [[tangent]], the line that just touches the curve at the dot.\n\nThe tangent\'s slope is the [[derivative]], written `dv/dt` and read "d v by d t". It is how fast v changes at that instant.',
    read: 'What if the graph curves? Then its slope keeps changing. Draw a line through the dot and a second point. That line is a [[secant]]. As the second point closes in, the line settles onto the [[tangent]], the line that just touches the curve at the dot.\n\nThe tangent\'s slope is the [[derivative]], written `dv/dt` and read "d v by d t". It is how fast v changes at that instant.',
    state: { curve: 'sine', secant: true, below: false, t: 2, gap: 4, controls: ['t', 'gap'], readouts: ['secant', 'slope'] },
    still: { gap: 0.5 },
    foot: 'The curve is one cycle of the 230 V, 50 Hz mains, which peaks at 325 V.' },

  { name: 'A capacitor\'s current', mode: 'explore', section: 2,
    text: 'Why does a capacitor\'s current follow the slope? Each extra volt needs more charge, as Q = CV says. That charge flows in through the wire. Current is charge each second. So the current is C times the volts gained each second.\n\nThe rule: `i = C × dv/dt`. The current equals the capacitance times the voltage\'s slope. On a 470 µF capacitor:\n1. Put in 470 µF as 0.00047 F: i = 0.00047 × 120.\n2. Multiply: i = **0.056 A, about 56 mA**.\nOnce the voltage holds, its slope is 0. So the current is 0.',
    state: { curve: 'ramp', below: 'current', t: 0.05, controls: ['t'], readouts: ['slope', 'below'] },
    foot: '470 µF is an example value. A real capacitor leaks a tiny current, even when its voltage holds.' },

  { name: 'A coil\'s voltage', mode: 'explore', section: 3,
    text: 'What sets a coil\'s voltage? How fast its current changes. You know the kickback rule, e = L × ΔI ÷ Δt. Shrink Δt to an instant: `v = L × di/dt`, read "d i by d t". The voltage equals the inductance times the current\'s slope.\n\nHere a 0.5 H coil carries mains current. At the current\'s peak the tangent is flat, so di/dt is 0. The coil has no voltage there. Where the current changes fastest, its voltage is biggest.',
    state: { curve: 'coil', below: false, t: 5, controls: ['t'], readouts: ['value', 'slope'] },
    foot: 'Switching a coil off makes di/dt huge: thousands of volts can spark across the contacts. On a DC coil, a diode across it lets the current die away gently.' },

  { name: 'What shape do the slopes make?', mode: 'quiz', section: 3,
    task: 'Picture the tangent\'s slope plotted below, at every instant of the mains. When does that wave of slopes peak?',
    state: { curve: 'sine', below: 'slope', marks: true, tangent: false, t: 0, ask: 'shape', controls: [], readouts: ['slope'] },
    options: [
      { label: 'A quarter cycle before the mains peaks', right: true, why: 'The slope is biggest as the mains crosses zero going up. That comes a quarter cycle before the mains\' own peak.' },
      { label: 'At the same instant as the mains peaks', why: 'That plots the voltage, not its slope. At the mains\' peak the tangent is flat, so the slope there is 0. The slope wave peaks somewhere else.' },
      { label: 'A quarter cycle after the mains peaks', why: 'After its peak the mains is falling, so its slope there is below zero. The slope is biggest as the mains crosses zero going up. That comes before the peak.' },
    ],
    why: '1. Crossing zero going up, the slope is biggest.\n2. At the peak, the slope is 0.\n3. So the slopes peak **a quarter cycle before the mains peaks**.',
    foot: 'One cycle of the 50 Hz mains takes 20 ms.' },

  { name: 'The slope of a sine is a cosine', mode: 'explore', section: 4,
    text: 'Slide the dot and watch the slopes build a second wave below. It is biggest where the mains crosses zero going up. It is zero where the mains is flat.\n\nThat wave is a [[cosine]]: the same shape as the sine, a quarter cycle ahead. The rule: the slope of a sine is a cosine, 90° ahead. Its peak is ω × the sine\'s peak, with ω = 2πf.',
    read: 'As the dot moves, the slopes build a second wave below. It is biggest where the mains crosses zero going up. It is zero where the mains is flat.\n\nThat wave is a [[cosine]]: the same shape as the sine, a quarter cycle ahead. The rule: the slope of a sine is a cosine, 90° ahead. Its peak is ω × the sine\'s peak, with ω = 2πf.',
    state: { curve: 'sine', below: 'slope', trace: 'pen', marks: true, t: 0, controls: ['t'], readouts: ['slope'] },
    still: { ts: 20 },
    foot: 'The slope wave peaks at about 102,000 V/s. That is how fast the mains climbs as it crosses zero.' },

  { name: 'When does the current peak?', mode: 'quiz', section: 4,
    task: 'A capacitor\'s current is C times the voltage\'s slope. On the mains, when does its current peak?',
    state: { curve: 'sine', below: 'current', lead: true, t: 0, ask: 'lead', controls: [], readouts: ['below'] },
    options: [
      { label: 'A quarter cycle before the voltage', right: true, why: 'The current follows the slope, and the slope peaks as the voltage crosses zero going up. That is 5 ms before the voltage peaks.' },
      { label: 'At the same instant as the voltage', why: 'That is how a resistor behaves: its current follows the size of the voltage. A capacitor\'s current follows the voltage\'s slope. At the voltage\'s peak the slope is 0, so the current is 0.' },
      { label: 'A quarter cycle after the voltage', why: 'That is how a coil\'s current behaves. A capacitor\'s current follows the voltage\'s slope instead. The slope peaks before the voltage does, so the current comes first.' },
    ],
    why: '1. The current is C times the slope.\n2. The slope of a sine peaks a quarter cycle ahead.\n3. So the current peaks **5 ms before the voltage**.',
    foot: 'A 10 µF capacitor across the 230 V, 50 Hz mains.' },

  { name: 'In an L, V leads I', mode: 'explore', section: 5,
    text: 'So in a capacitor, the current leads. A coil works the other way round. Its voltage is L times the current\'s slope. So the voltage peaks a quarter cycle before the current.\n\nThat is CIVIL. In a C, I leads V. In an L, V leads I. Now the slope explains it.',
    state: { curve: 'coil', lead: true, t: 0, controls: ['t'], readouts: ['value', 'below'] },
    foot: 'A 0.5 H coil on the mains, peak current 2.07 A. A real coil\'s resistance makes its lead a little under 90°.' },

  { name: 'The current into a mains capacitor', mode: 'explore', section: 6,
    text: 'How much current flows into the 10 µF capacitor as the mains crosses zero? The slope is steepest there, so this is its peak.\n1. Find the steepest slope. The rule: a sine\'s steepest slope is ω × its peak. dv/dt = 314 × 325 = 102,000 V/s.\n2. Write the rule: i = C × dv/dt.\n3. Put in 10 µF as 0.00001 F: i = 0.00001 × 102,000.\n4. Multiply: i = **1.02 A**.',
    state: { curve: 'sine', below: 'current', t: 0, controls: ['t'], readouts: ['value', 'below'] },
    foot: 'ω = 2πf, about 314 at 50 Hz. The peak is 230 ÷ 0.707 = 325 V.' },

  { name: 'Now you: a 20 µF capacitor', mode: 'quiz', section: 6,
    task: 'Now you. Say a 20 µF capacitor sits across the same mains. The steepest slope is still 102,000 V/s. What current flows in as the voltage crosses zero?',
    // The 20 µF capacitor is not drawn: the picture shows the mains and its slope, and nothing on it is hidden.
    state: { curve: 'sine', below: 'slope', t: 0, ask: 'none', controls: [], readouts: [] },
    answer: { value: 2.04, unit: 'A', decimals: 2, slips: [
      { value: 1.02, why: 'That is the 10 µF capacitor\'s current. This one has twice the capacitance. For the same slope it takes twice the current.' },
      { value: 1.44, why: 'That is the RMS current, 2.04 × 0.707. As the voltage crosses zero the current is at its peak. So keep the full figure.' },
      { value: 20.4, why: 'That puts 20 µF in as 0.0002 F, ten times too big. A microfarad is a millionth of a farad, so 20 µF is 0.00002 F.' },
      { value: 2040000, why: 'That puts 20 µF in as 20 F. A microfarad is a millionth of a farad, so 20 µF is 0.00002 F.' },
    ] },
    hint: 'Use i = C × dv/dt, with 20 µF as 0.00002 F: i = 0.00002 × 102,000.',
    why: 'Twice the capacitance takes twice the current: 2 × 1.02 = 2.04 A. By the rule:\n1. Write the rule: i = C × dv/dt.\n2. Put in 20 µF as 0.00002 F: i = 0.00002 × 102,000.\n3. Multiply: i = **2.04 A**.',
    foot: '20 µF is an example value. The lower graph is the mains\' slope.' },

  { name: 'Check it with reactance', mode: 'synthesise', section: 6,
    text: 'Check the 10 µF answer with its reactance, `XC = 1 ÷ ωC`. Here that is 318 Ω.\n1. Turn the peak into RMS: 1.02 × 0.707 = 0.72 A.\n2. Cover I in the VIR triangle, with XC for R: I = 230 ÷ 318 = 0.72 A.\nThe two agree. So the reactance rule, XC = 1 ÷ ωC, is the slope rule in another form.',
    state: { curve: 'sine', below: 'current', lead: true, t: 0, controls: ['t'], readouts: ['value', 'below'] },
    foot: 'Taking a slope turns a sine 90° ahead and scales it by ω. That is the jω in jωL.' },

  { name: 'On a 60 Hz supply', mode: 'quiz', section: 6,
    task: 'Say the same 230 V comes at 60 Hz, as many ships use. How does the 10 µF capacitor\'s peak current change?',
    // The 60 Hz supply is not drawn: the picture stays at 50 Hz, and nothing on it is hidden.
    state: { curve: 'sine', below: 'current', lead: true, t: 0, ask: 'none', controls: [], readouts: [] },
    options: [
      { label: 'More: the wave is steeper', right: true, why: 'At 60 Hz the wave reaches the same peak sooner, so it is steeper. ω rises from 314 to 377, 1.2 times as much. So the current is 1.2 × 1.02, about 1.22 A.' },
      { label: 'The same: the voltage is the same', why: 'That uses the size of the voltage alone. A capacitor\'s current follows how fast the voltage changes. At 60 Hz the wave climbs to the same peak in less time, so it is steeper.' },
      { label: 'Less: its reactance rises', why: 'That is how a coil behaves: its reactance rises with frequency. A capacitor\'s reactance, 1 ÷ ωC, falls as ω rises. A faster wave is steeper, so more current flows.' },
      { label: 'None: a capacitor blocks AC', why: 'A capacitor blocks steady DC, where the slope is 0. AC never stops changing, so current keeps flowing in and out. A faster wave makes more of it.' },
    ],
    why: '1. The steepest slope is ω × peak.\n2. ω rises from 314 to 377, 1.2 times.\n3. So the current is 1.2 × 1.02 = **1.22 A**.',
    foot: 'The picture stays at 50 Hz. 230 V at 60 Hz is an example.' },
];
