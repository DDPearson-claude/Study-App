// canvas: rectifier
// Lesson i4, Rectifiers and smoothing: 230 V single-phase mains at 50 Hz (peak 325 V) and a 400 V three-phase supply,
// the canvas's defaults (no LESSON needed). The panel works 0.318 × 325 = 103 V, 1.35 × 400 = 540 V, 1.41 × 400 = 564 V,
// the 2 A on 10 000 µF ripple (2 V, now you 1 A on 4700 µF = 2.1 V) and α = 0°, 60°, 90°. So the card asks the 230 V
// smoothed DC (324 V), 1 A on 1000 µF (10 V) and α = 30° (468 V). No step before a typed question shows a readout
// its sliders could drive to that answer: the smoothing step has no readout, and the firing-angle step shows the rule
// line's numbers and the falling average line, with no result readout. Q = CV's triangle carries the smoothing why.
// Fixes after review (12 Dec): lit parts sit on a pale band (canvas); step 12 draws D4 open once answered (`open: 4`),
// held at 15 ms so D2 and D3 light; step 2 names D1 and D4 on the positive half; step 9 says where α counts from.
const STEPS = [
  { name: 'One diode', mode: 'explore', section: 1,
    text: 'How do you get DC from AC? Put one diode in series with the load. A diode lets current through one way only.\n\nOn the positive half it conducts. On the negative half it blocks. So the load gets a bump, then a gap. This is a [[half-wave rectifier]]. Its average is only 0.318 of the peak.',
    state: { rect: 'half', rule: 'half', readouts: ['avg'], controls: ['rect'] },
    foot: '230 V mains peaks at 325 V. Each bump loses about 0.7 V in the diode.' },

  { name: 'Four diodes, two at a time', mode: 'explore', section: 2,
    text: 'How do you use the negative half too? Use four diodes in a square, a [[bridge rectifier]]. On the positive half, the supply\'s left side is positive. D1 carries the current up to the + rail, and D4 brings it back. The other two face the wrong way, so they block.\n\nOn the next half, the pairs swap. So both halves reach the load the same way up. The average doubles to 0.637 of the peak.',
    state: { rect: 'bridge', rule: 'full', readouts: ['avg'], controls: ['rect'] },
    foot: 'Each path runs through two diodes, so you lose two 0.7 V drops: about 1.4 V.' },

  { name: 'Which two now?', mode: 'quiz', section: 2,
    task: 'The scope is frozen on the negative half. Which two diodes carry the current now?',
    state: { rect: 'bridge', at: 15, still: true, ask: 'pair', controls: [] },
    options: [
      { label: 'D2 and D3', right: true, why: 'Right. The supply\'s right-hand side is positive now. D2 takes the current up to the + rail, and D3 brings it back.' },
      { label: 'D1 and D4', why: 'Those two carry the positive half. Now the supply has swapped ends. So D1 and D4 face the wrong way, and they block.' },
      { label: 'D1 and D2', why: 'Both of those lead up to the + rail. The current needs one diode up to the + rail and one back from the − rail.' }],
    why: 'On the negative half, the supply\'s right-hand side is positive. D2 carries the current up to the + rail. It flows down through the load, and D3 brings it back. So **D2 and D3** conduct.',
    foot: 'Every diode here points up, towards the + rail along the top.' },

  { name: 'Six diodes, six bumps', mode: 'explore', section: 3,
    text: 'What about a three-phase supply? Use six diodes, a pair on each line. At each moment, the diode on the most positive line feeds the + side. The one on the most negative line takes the current back.\n\nEach line takes a turn as most positive, and a turn as most negative. So the pair changes six times a cycle, and you get six bumps. The rule: `Vdc = 1.35 × VL`. Read it as DC volts equal 1.35 times the line voltage.',
    state: { rect: 'three', rule: 'avg3', readouts: ['avg'], controls: ['rect'] },
    foot: 'Example: 400 V between any two lines. Shallow dips need less smoothing.' },

  { name: 'Smoothing', mode: 'explore', section: 4,
    text: 'How do you turn bumps into steady DC? Put a capacitor across the load. It charges at each peak, then feeds the load until the next one. As it feeds the load, its voltage sags. That sag is the [[ripple]].\n\nBetween peaks, the load draws some charge, Q, from the capacitor. Cover V in `Q = CV`: the sag is `V = Q ÷ C`. So a bigger C sags less. More load current takes more charge, so it sags more.',
    state: { rect: 'bridge', cap: true, C: 470, I: 2, triangle: 'QCV', cover: 'V', controls: ['C', 'I'] },
    foot: 'Safety: a capacitor can stay charged after switch-off. Isolate the supply. Wait for it to discharge, or discharge it safely. Then prove it dead with a meter.' },

  { name: 'Near the peak', mode: 'quiz', section: 4,
    task: 'A 230 V single-phase bridge has a big capacitor and a light load. About what DC does the load see?',
    state: { rect: 'bridge', cap: true, C: 10000, I: 0.5, ask: 'out', readouts: ['peak'], controls: [] },
    answer: { value: 324, unit: 'V', decimals: 0, accept: [323, 325], slips: [
      { value: 207, why: 'That is the average of the bare bumps. The capacitor fills the dips, so the DC rides up near the peak.' },
      { value: 230, why: 'That is the RMS figure, the supply\'s rated voltage. The capacitor charges to the peak of each wave, which is higher.' },
      { value: 163, why: 'That divides 230 by √2. The peak is bigger than the RMS, so multiply: √2 × 230.' },
      { value: 103, why: 'That is one diode\'s average, with no capacitor. A bridge with a capacitor holds the DC near the peak.' }] },
    hint: 'With a light load, the capacitor holds the DC near the peak. The peak is √2, about 1.414, times the RMS voltage.',
    why: '1. With a light load, the capacitor holds the DC near the peak.\n2. Find the peak: √2 × 230 = 325 V.\n3. Take off 1.4 V for the two diodes: DC ≈ **324 V**.',
    foot: 'Example values: a 10 000 µF capacitor feeding a 0.5 A load.' },

  { name: 'Working out the ripple', mode: 'explore', section: 5,
    text: 'How big is the sag? The rule: `ripple ≈ I ÷ (f × C)`. Read it as: ripple volts are about the load amps, divided by the ripple frequency times the farads. Say a 50 Hz single-phase bridge feeds 2 A from 10 000 µF.\n1. Change C to farads: C = 0.01 F.\n2. A bridge on 50 Hz ripples at 100 Hz: ripple ≈ 2 ÷ (100 × 0.01).\n3. Multiply the bottom: ripple ≈ 2 ÷ 1.\n4. Divide: ripple ≈ **2 V**.',
    state: { rect: 'bridge', cap: true, C: 10000, I: 2, rule: 'ripple', readouts: ['f', 'ripple'], controls: [] },
    foot: 'A 2 V sag is too small to see on a 325 V scale, so read it in the readout.' },

  { name: 'Now you: a smaller capacitor', mode: 'quiz', section: 5,
    task: 'Now you. The same 50 Hz bridge feeds a 1 A load from 1000 µF. About how much ripple is there?',
    state: { rect: 'bridge', cap: true, C: 1000, I: 1, rule: 'ripple', ask: 'ripple', readouts: ['ripple'], controls: [] },
    answer: { value: 10, unit: 'V', decimals: 0, slips: [
      { value: 20, why: 'That uses 50 Hz, the supply\'s frequency. A single-phase bridge gives two bumps each cycle, so f is 100 Hz.' },
      { value: 1, why: 'That uses 0.01 F, the last capacitor. 1000 µF is ten times smaller: 0.001 F.' },
      { value: 0.1, why: 'That takes 1000 µF as 0.1 F. A microfarad is a millionth of a farad, so 1000 µF is 0.001 F.' }] },
    hint: 'Put C in farads first: 1000 µF = 0.001 F. A bridge on 50 Hz ripples at 100 Hz.',
    why: '1. Change C to farads: C = 0.001 F.\n2. Put in the numbers: ripple ≈ 1 ÷ (100 × 0.001).\n3. Multiply the bottom: ripple ≈ 1 ÷ 0.1.\n4. Divide: ripple ≈ **10 V**.',
    foot: 'Example values, on the same 230 V, 50 Hz mains.' },

  { name: 'Fire later', mode: 'explore', section: 6,
    text: 'How do you turn the DC up and down? Swap the six diodes for thyristors. A thyristor blocks until a pulse on its gate fires it. The [[firing angle]], α, is how long you wait to fire it, in degrees. You count from the moment a plain diode would start to conduct.\n\nFire later, and each bump starts later. It then runs on past the top of its wave, where the volts are lower. So the average DC falls. The rule: `Vdc = 1.35 × VL × cos α`. At 60°, cos α = 0.5, so the DC halves.',
    state: { rect: 'thyristor', alpha: 0, rule: 'alpha', controls: ['alpha'] },
    foot: 'The rule holds when the load keeps its current steady, as a big coil does.' },

  { name: 'Fired at 30°', mode: 'quiz', section: 6,
    task: 'The thyristors now fire at 30°, on the same 400 V supply. What is the average DC?',
    state: { rect: 'thyristor', alpha: 30, rule: 'alpha', ask: 'avg', readouts: ['avg'], controls: [] },
    answer: { value: 468, unit: 'V', decimals: 0, accept: [470], slips: [
      { value: 360, why: 'That takes a third off, as if the DC fell in a straight line to 90°. It follows cos α, and cos 30° is 0.866.' },
      { value: 270, why: 'That uses 0.5, which is sin 30°, or cos 60°. The rule uses cos, and cos 30° is 0.866. So the DC falls much less.' },
      { value: 83, why: 'That takes cos 30 with the calculator in radians. Set it to degrees: cos 30° = 0.866.' },
      { value: 540, why: 'That is firing at 0°, where cos α = 1. At 30° the thyristors wait a little, so the DC is a little lower.' }] },
    hint: 'Use Vdc = 1.35 × VL × cos α. With a calculator in degrees, cos 30° = 0.866.',
    why: '1. Write the rule: Vdc = 1.35 × 400 × cos 30°.\n2. Put in cos 30°: Vdc = 1.35 × 400 × 0.866.\n3. Multiply the first two: Vdc = 540 × 0.866.\n4. Multiply: Vdc ≈ **468 V**.',
    foot: 'Set your calculator to degrees before you take cos 30°.' },

  { name: 'Put it together', mode: 'synthesise', section: 4,
    text: 'Put it together. Try each rectifier, with the capacitor in and out. On 50 Hz mains, one diode ripples at 50 Hz. A single-phase bridge ripples at 100 Hz, and six diodes at 300 Hz.\n\nMore bumps a second leave less time to sag. So the same capacitor smooths better. The capacitor also lifts the DC towards the peak.',
    read: 'Put it together. On 50 Hz mains, one diode ripples at 50 Hz. A single-phase bridge ripples at 100 Hz, and six diodes at 300 Hz.\n\nMore bumps a second leave less time to sag. So the same capacitor smooths better. The capacitor also lifts the DC towards the peak.',
    state: { rect: 'bridge', cap: true, C: 2200, I: 2, alpha: 30, controls: ['rect', 'cap'], readouts: ['avg', 'f'] },
    foot: 'Pick Thyristors, and they fire at 30°, with no capacitor.' },

  { name: 'Ripple at 50 Hz', mode: 'quiz', section: 4,
    task: 'A single-phase bridge on 50 Hz mains ripples at 50 Hz. What is the fault?',
    state: { rect: 'bridge', cap: true, C: 1000, I: 2, open: 4, at: 15, ask: 'pair', controls: [] },
    options: [
      { label: 'A diode has gone open', right: true, why: 'Right. An open diode breaks one half\'s path. Only one bump a cycle gets through, so the bridge works as half-wave.' },
      { label: 'The capacitor is too small', why: 'A small capacitor sags more, so the ripple gets bigger. But the bumps still come 100 times a second. So it still ripples at 100 Hz.' },
      { label: 'Nothing, 50 Hz is normal', why: 'That uses the supply\'s frequency. A single-phase bridge gives two bumps each cycle. So on 50 Hz mains, a healthy one ripples at 100 Hz.' }],
    why: 'A healthy single-phase bridge gives two bumps a cycle: 100 Hz ripple on 50 Hz mains. Here one bump a cycle is missing. So one half\'s path is broken, most likely by **an open diode**. Isolate and discharge first. On diode test, it reads open both ways.',
    foot: 'Example values: a 1000 µF capacitor feeding a 2 A load.' },
];
