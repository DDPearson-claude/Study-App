// canvas: harmonic
// Lesson i7, Fourier series: harmonics and distortion. The square view is a 50 Hz cycle (20 ms) built from odd harmonics,
// each the fundamental's size ÷ its number; the drive view is an example drive's current on 60 Hz, a 20 A fundamental plus
// a 5th and a 7th (all RMS); the pulses view is a sketch with no numbers. Part 5 (harmonic currents bending the supply
// voltage) has no picture of its own, so its step shows the drive's current that causes it. THD is a rule, never a
// triangle. The questions ask what the panel beside them does not work out: the 7th's frequency on 50 Hz (part 1), the
// 9th's size (part 2), THD up to the 9th (part 3) and a drive with 6 A and 4 A (part 6). No slider or readout that could
// show a question's answer comes before it: the opening drive step has its two sliders but no THD, no bars and no
// triangle; the Highest harmonic slider first shows after the 7th's frequency is asked, with no THD and no bars; the
// THD rule is worked at the 7th with the slider hidden; and the drive's THD shows only on the last two steps.
// The 7th's slider stops at 6 A: above that the drive's right-angle picture reaches the time axis's labels and the
// caption over it. The 7th is the smaller of the two on a drive anyway.
const LESSON = { I7: { min: 0, max: 6, step: 1, value: 3 } };
const STEPS = [
  { name: 'A drive\'s lumpy current', mode: 'explore', section: 1,
    text: 'What does a variable speed drive\'s supply current look like? It is lumpy. Here it is a 60 Hz sine plus two smaller, faster sines. Drag their sizes and watch the lumps change.\n\nAny wave that repeats, however lumpy, is a sum of smooth sines. Their frequencies are whole-number multiples of the wave\'s own.',
    read: 'What does a variable speed drive\'s supply current look like? It is lumpy. Here it is a 60 Hz sine plus two smaller, faster sines. The bigger they are, the lumpier the current.\n\nAny wave that repeats, however lumpy, is a sum of smooth sines. Their frequencies are whole-number multiples of the wave\'s own.',
    state: { view: 'drive', I5: 4, I7: 3, controls: ['I5', 'I7'], readouts: [] },
    foot: 'Example values on a 60 Hz supply, as on many ships: 20 A, with 4 A of 5th and 3 A of 7th, all RMS.' },

  { name: 'Sines add up', mode: 'explore', section: 1,
    text: 'Can smooth sines make a lumpy wave? Here a 50 Hz sine has a 150 Hz sine added at a third of its size. The fundamental is the sine at the wave\'s own frequency, here 50 Hz. The thick line is their sum. Its top dips in the middle.\n\nThe 150 Hz sine is the 3rd [[harmonic]]: 3 times the fundamental\'s frequency. Writing a wave as a sum like this is a [[Fourier series]]. A wave not centred on zero also needs a steady DC level.',
    state: { view: 'square', top: 3, square: false, controls: [], readouts: [] },
    foot: 'One cycle at 50 Hz takes 20 ms, the width of the graph.' },

  { name: 'The 7th on 50 Hz', mode: 'quiz', section: 1,
    task: 'Harmonics run at whole-number multiples of the fundamental. On this 50 Hz wave, what frequency is the 7th harmonic?',
    answer: { value: 350, unit: 'Hz', decimals: 0, slips: [
      { value: 57, why: 'That adds 7 to 50. A harmonic multiplies: the 7th runs at 7 times the fundamental, 7 × 50 Hz.' },
      { value: 7, why: 'That is just its number. It runs at 7 times the fundamental\'s frequency: 7 × 50 Hz.' },
      { value: 420, why: 'That is the 7th on a 60 Hz supply. This wave is 50 Hz, so 7 × 50 Hz.' },
    ] },
    hint: 'Multiply the harmonic\'s number by the fundamental\'s frequency.',
    why: '1. Write the rule: frequency = number × fundamental.\n2. Put in the 7th on 50 Hz: frequency = 7 × 50.\n3. Multiply: frequency = **350 Hz**.\nIt fits 7 whole cycles into the fundamental\'s one.',
    state: { view: 'square', top: 7, square: false, ask: 'freq', controls: [], readouts: [] },
    foot: '50 Hz is the UK supply. Many ships run at 60 Hz.' },

  { name: 'Odd harmonics build a square', mode: 'explore', section: 2,
    text: 'A square wave is the classic example. It is general maths, chosen because its harmonics follow one simple rule. Which harmonics build a square wave? Only the odd ones: the 3rd, 5th, 7th and so on. Raise the highest harmonic and watch the sum square up.\n\nThe rule to remember: each odd harmonic is the fundamental\'s size ÷ its number. So the 3rd is a third, and the 5th a fifth. To fit a square 1 high, the fundamental peaks a little higher: 4 ÷ π, about 1.27.',
    read: 'A square wave is the classic example. It is general maths, chosen because its harmonics follow one simple rule. Which harmonics build a square wave? Only the odd ones: the 3rd, 5th, 7th and so on. As more are added, the sum squares up.\n\nThe rule to remember: each odd harmonic is the fundamental\'s size ÷ its number. So the 3rd is a third, and the 5th a fifth. To fit a square 1 high, the fundamental peaks a little higher: 4 ÷ π, about 1.27.',
    state: { view: 'square', top: 5, controls: ['top'], readouts: [] },
    still: { top: 7 },
    foot: 'A true square wave needs harmonics far beyond the 15th.' },

  { name: 'The 9th\'s size', mode: 'quiz', section: 2,
    task: 'Now the 9th is added. How big is it, as a share of the fundamental?',
    options: [
      { label: '11.1%, a ninth', right: true, why: 'Right. Each odd harmonic is the fundamental\'s size ÷ its number. 1 ÷ 9 = 0.111, or 11.1%.' },
      { label: '9%, its number', why: 'That uses the number itself as a percentage. The size is the fundamental\'s ÷ the number, so 1 ÷ 9. That is 11.1%.' },
      { label: '1.2%, an 81st', why: 'That divides by the number squared, 9 × 9 = 81. The size divides by the number only once: 1 ÷ 9 = 11.1%. Squares come in later, for THD.' },
      { label: '14.3%, a seventh', why: 'That is the 7th\'s size, the one before it. The 9th is smaller again: 1 ÷ 9 = 11.1%.' },
    ],
    why: '1. Write the rule: size = fundamental ÷ number.\n2. Put in the 9th, with the fundamental as 100%: size = 100% ÷ 9.\n3. Divide: size = **11.1%**.',
    state: { view: 'square', top: 9, bars: true, ask: 'size', controls: [], readouts: [] },
    foot: 'On a 50 Hz wave, the 9th runs at 450 Hz.' },

  { name: 'Why odd only?', mode: 'explore', section: 2,
    text: 'Why only odd ones? A square wave\'s second half is its first half upside down. So every sine in it must flip over halfway through too. Half a fundamental cycle holds one and a half cycles of the 3rd. After one and a half cycles, a sine is upside down. So the 3rd flips, and so does every odd harmonic.\n\nA 2nd harmonic fits one whole cycle into that half. It comes back the same way up. Now the dashed copy, the second half flipped, no longer matches.',
    state: { view: 'square', even: true, halves: true, controls: [], readouts: [] },
    foot: 'The 2nd harmonic at half the fundamental\'s size is an example value.' },

  { name: 'THD: how far from a sine', mode: 'explore', section: 3,
    text: 'How far is a wave from a pure sine? [[Total harmonic distortion]], THD, puts a number on it. The rule: THD = the harmonics\' RMS together ÷ the fundamental\'s RMS × 100%.\n\nEach harmonic heats a resistor just as it would on its own, and the heats add. Heat goes with current squared, so the squares add. Square each size, add them, then take the root. Here each size is a share of the fundamental, taken as 1.',
    state: { view: 'square', top: 7, work: true, controls: [], readouts: [] },
    foot: 'With only the fundamental, THD is 0%: a pure sine.' },

  { name: 'Now you: up to the 9th', mode: 'quiz', section: 3,
    task: 'Now add the 9th, at 0.111 of the fundamental. What is the THD up to the 9th?',
    answer: { value: 42.9, unit: '%', decimals: 1, accept: [42.8], slips: [
      { value: 41.4, why: 'That is the THD up to the 7th. Add the 9th\'s square too: 0.111² is about 0.0123.' },
      { value: 78.7, why: 'That adds the sizes straight: 0.333 + 0.2 + 0.143 + 0.111. RMS values add by their squares. Square, add, then take the root.' },
      { value: 18.4, why: 'That stops before the root. The squares add to 0.1838. Take its root: 0.429, or 42.9%.' },
      { value: 18.3, why: 'That stops before the root. The squares add to about 0.183. Take its root: about 0.429, or 42.9%.' },
    ] },
    hint: 'Square each size: 0.333, 0.2, 0.143 and 0.111. Add them, then take the root.',
    why: '1. Square each size: 0.1111, 0.0400, 0.0204 and 0.0123.\n2. Add them: 0.1111 + 0.0400 + 0.0204 + 0.0123 = 0.1838.\n3. Take the root: √0.1838 = 0.429.\n4. Times 100%: THD = **42.9%**.\nThe 9th adds only 1.5%, because it is small.',
    state: { view: 'square', top: 9, work: true, ask: 'thd', controls: [], readouts: [] },
    foot: 'A perfect square wave would reach about 48.3%.' },

  { name: 'Why a drive bends its current', mode: 'explore', section: 4,
    text: 'Why is a drive\'s current lumpy, when a heater\'s is a smooth sine? A heater\'s resistance stays put, so its current follows the voltage. A drive is a [[non-linear load]]: its current does not follow the voltage. Its front end turns AC into DC. Diodes charge a capacitor, which holds its voltage near the supply\'s peak.\n\nA diode only conducts while the supply is above the capacitor\'s voltage. That happens only near each peak. So the current comes in short pulses, and pulses are a sum of harmonics.',
    state: { view: 'pulses' },
    foot: 'A six-pulse drive, with six diodes on a three-phase supply, makes the 5th, 7th, 11th, 13th and higher harmonics.' },

  { name: 'Bent current bends the voltage', mode: 'explore', section: 5,
    text: 'Why should the other loads care? This lumpy current flows back through the generator or transformer, and the cables. Each has impedance. Cover V on the VIR triangle, with Z in R\'s place. I and Z sit side by side, so multiply: `V = I × Z`. So each harmonic current makes its own voltage drop.\n\nMost of the supply\'s impedance is the reactance of its windings. Reactance rises with frequency, so at the 5th it is about 5 times bigger. Those drops bend the voltage every other load sees.',
    state: { view: 'drive', I5: 4, I7: 3, controls: [], readouts: [] },
    foot: 'On ships, variable speed drives are a common three-phase non-linear load.' },

  { name: 'Now you: a drive\'s THD', mode: 'quiz', section: 6,
    task: 'Say the drive draws 20 A at the fundamental, 6 A at the 5th and 4 A at the 7th. What is its current THD?',
    answer: { value: 36.1, unit: '%', decimals: 1, accept: [36], slips: [
      { value: 50, why: 'That adds them straight: 6 + 4 = 10 A. RMS values add by their squares: √(36 + 16) = 7.21 A.' },
      { value: 260, why: 'That skips the root: 52 ÷ 20 = 2.6. Take the root of 52 first, which is 7.21 A.' },
      { value: 7.2, why: 'That is the harmonics together, in amps. Divide by the 20 A fundamental, then times by 100%.' },
      { value: 33.9, why: 'That divides by the total current, about 21.3 A. THD divides by the fundamental alone: 20 A.' },
    ] },
    hint: 'Square the 5th and the 7th, add them, take the root, then divide by 20 A.',
    why: '1. Write the rule: THD = √(I5² + I7²) ÷ I1 × 100%.\n2. Square the harmonics: THD = √(36 + 16) ÷ 20 × 100%.\n3. Add them: THD = √52 ÷ 20 × 100%.\n4. Take the root: THD = 7.21 ÷ 20 × 100%.\n5. Divide: THD = **36.1%**.',
    state: { view: 'drive', I5: 6, I7: 4, pyth: true, ask: 'thd', controls: [], readouts: ['thd'] },
    foot: '6 A and 4 A are example values, all RMS, with the higher harmonics left out.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Drag the 5th and the 7th. The 5th and the 7th are the two short sides of a right-angled triangle. Together they make the long side. At 4 A and 3 A they make 5 A together, not 7 A. So THD = 5 ÷ 20 = 25%.\n\nAny repeating wave is a fundamental plus harmonics. THD is the harmonics\' RMS over the fundamental\'s, as a percentage.',
    read: 'The 5th and the 7th are the two short sides of a right-angled triangle. Together they make the long side. At 4 A and 3 A they make 5 A together, not 7 A. So THD = 5 ÷ 20 = 25%.\n\nAny repeating wave is a fundamental plus harmonics. THD is the harmonics\' RMS over the fundamental\'s, as a percentage.',
    state: { view: 'drive', I5: 4, I7: 3, pyth: true, controls: ['I5', 'I7'], readouts: ['thd'] },
    foot: 'Some analysers divide by the total current instead. Check which THD yours shows.' },
];
