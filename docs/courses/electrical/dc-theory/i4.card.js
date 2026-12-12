// canvas: loop
// Lesson i4, Ohm's law and the parts that break it. The supply turns round (−12 V to +12 V) so the resistor's line and the
// diode's block show both ways; the resistance reaches 480 Ω so the relay coil of part 4 sits on the loop.
const LESSON = { V: { min: -12, max: 12, step: 0.5, value: 6 }, R: { min: 1, max: 480, step: 1, value: 6 } };
const STEPS = [
  { name: 'Turn up the push', mode: 'explore', section: 1,
    text: 'What happens to the current when you turn up the push? A 6 Ω resistor sits across a 6 V supply, and the ammeter reads 1 A. Turn the supply up and watch the ammeter. The charges speed up as the current grows.',
    read: 'What happens to the current when you turn up the push? A 6 Ω resistor sits across a 6 V supply, and the ammeter reads 1 A. As the supply goes up, the ammeter climbs with it, and the charges speed up as the current grows.',
    state: { V: 6, R: 6, meter: 'ammeter', controls: ['V'] },
    foot: 'The dots are a picture: real electrons drift far too slowly to see.' },

  { name: 'Double the push', mode: 'quiz', section: 1,
    task: 'The supply goes from 6 V up to 12 V across the same 6 Ω resistor. It read 1 A before. What does the ammeter read now?',
    options: [
      { label: '2 A', right: true, why: 'Right. The same resistance meets twice the push, so twice the current flows.' },
      { label: '1 A', why: 'That keeps the current where it was, as if the resistor set it on its own. The resistor only sets how hard it opposes the flow. Twice the push against the same opposition drives twice the current.' },
      { label: '0.5 A', why: 'That halves it, as if more push met more opposition. A resistor\'s resistance barely changes with the voltage. So more push always drives more current through it, not less.' },
      { label: '4 A', why: 'That is four times, as if the current went with the square of the push. On a resistor the current keeps step with the voltage. Double one and the other just doubles.' },
    ],
    why: 'A resistor\'s resistance barely changes with the voltage. So twice the push drives twice the current: 1 A becomes 2 A.',
    state: { V: 12, R: 6, meter: 'ammeter', ask: 'I', controls: ['V'] },
    foot: 'The resistor holds its value here, where a real one drifts a little as it warms.' },

  { name: 'A straight line through zero', mode: 'explore', section: 2,
    text: 'Now the graph: volts across the resistor along the bottom, amps up the side. Turn the supply both ways: the dot rides a straight line through zero, so the resistor is [[ohmic]].\n\nThe slope, rise over run, is amps over volts: the conductance, 1 ÷ R. Turn R up and the line gets flatter.',
    read: 'Now the graph: volts across the resistor along the bottom, amps up the side. Both ways round, the dot rides a straight line through zero, so the resistor is [[ohmic]].\n\nThe slope, rise over run, is amps over volts: the conductance, 1 ÷ R, so a bigger R gives a flatter line.',
    state: { V: 6, R: 6, graph: true, meter: 'ammeter', readouts: ['G'], controls: ['V', 'R'] },
    foot: 'Below zero the cell is turned round, so the current flows the other way.' },

  { name: 'The rule: V = IR', mode: 'explore', section: 3,
    text: 'For an ohmic part, [[Ohm\'s law]] writes that line as a rule: `V = IR`. The volts across it equal the amps through it times its ohms.\n\nIn the VIR triangle, V sits on top, with I and R side by side. Cover the one you want: side by side means multiply, one over the other means divide.',
    state: { V: 12, R: 6, meter: 'both', triangle: 'VIR', controls: ['V'] },
    foot: 'Any two of V, I and R, in volts, amps and ohms, give you the third.' },

  { name: 'Now you: a relay coil', mode: 'quiz', section: 4,
    text: 'Say a relay coil on 24 V DC measures 480 Ω. Its current, worked:\n1. Cover I: I = V ÷ R.\n2. Put in the numbers: I = 24 ÷ 480.\n3. Divide: I = 0.05 A, which is **50 mA**.',
    task: 'Now the same coil on 6 V. What current does it draw?',
    read: 'Say a relay coil on 24 V DC measures 480 Ω. Its current, worked:\n1. Cover I: I = V ÷ R.\n2. Put in the numbers: I = 24 ÷ 480.\n3. Divide: I = 0.05 A, which is 50 mA.\nNow the same coil on 6 V. What current does it draw?',
    answer: { value: 0.0125, unit: 'A', decimals: 4, slips: [
      { value: 0.05, why: 'That is the current on 24 V. 6 V is a quarter of that push, so a quarter of the current flows.' },
      { value: 0.025, why: 'That is the current on 12 V. 6 V is half that push again, so half the current again.' },
      { value: 80, why: 'That is 480 ÷ 6, the ohms over the volts. Cover I in the triangle: V sits over R, so I = V ÷ R = 6 ÷ 480.' },
      { value: 2880, why: 'That multiplies the volts by the ohms. Cover I in the triangle: V sits over R, one over the other, so divide.' },
    ] },
    hint: 'Cover I: I = V ÷ R = 6 ÷ 480, in amps. Add mA after the number to give it in milliamps.',
    why: 'Cover I: I = 6 ÷ 480 = 0.0125 A, which is **12.5 mA**. A quarter of the push, a quarter of the 50 mA.',
    state: { V: 6, R: 480, meter: 'ammeter', ask: 'I', triangle: 'VIR', cover: 'I', controls: ['V'] },
    foot: 'Each rung down the prefix ladder is times 1000: 0.05 A is 50 mA.' },

  { name: 'Swap in a lamp', mode: 'explore', section: 5,
    text: 'What if the resistance itself changes? Swap in a 12 V filament lamp: at 12 V it draws 2 A. Now turn the supply down to 6 V. Half the push, but does the current halve?',
    read: 'What if the resistance itself changes? Swap in a 12 V filament lamp: at 12 V it draws 2 A. Half the push, 6 V, would halve a resistor\'s current. Does it halve the lamp\'s?',
    state: { V: 12, load: 'lamp', graph: true, meter: 'both', controls: ['V'] },
    foot: 'A 12 V 24 W filament lamp, kept at or under its 12 V.' },

  { name: 'A cooler lamp', mode: 'quiz', section: 5,
    task: 'At 6 V the lamp drew 1.32 A, not the 1 A half the push would give: about 4.55 Ω. Turn it down to 3 V and it draws 0.87 A. What is its resistance now?',
    answer: { value: 3.45, unit: 'Ω', decimals: 2, accept: [3.44, 3.4], slips: [
      { value: 6, why: 'That is its resistance at 12 V, when the filament is hottest. Work it from this dot: cover R, so R = V ÷ I = 3 ÷ 0.87.' },
      { value: 4.55, why: 'That is its resistance at 6 V. At 3 V the filament is cooler still, so it resists less. Cover R: R = 3 ÷ 0.87.' },
      { value: 0.29, why: 'That is 0.87 ÷ 3, amps over volts: the conductance, in siemens. Ohms are volts over amps, so R = V ÷ I.' },
      { value: 2.61, why: 'That multiplies the volts by the amps. Ohms are volts over amps: cover R, and V sits over I, so divide.' },
    ] },
    hint: 'Cover R in the triangle: R = V ÷ I = 3 ÷ 0.87.',
    why: 'Cover R: R = 3 ÷ 0.87 = **3.45 Ω**. At 6 V it was 4.55 Ω, and at 12 V 6 Ω. The cooler the filament, the lower its resistance.',
    state: { V: 3, load: 'lamp', meter: 'both', readouts: ['R'], ask: 'R', triangle: 'VIR', cover: 'R', controls: [] },
    foot: 'The lamp\'s curve is a sketch of its shape, not one lamp\'s measured figures.' },

  { name: 'Why it bends', mode: 'explore', section: 5,
    text: 'More current makes the filament hotter, and a hotter metal resists more: its jostling atoms get in the charges\' way. So R rises with the current, and the graph bends over.\n\nThe lamp is not ohmic. At any dot, its R is still V ÷ I.',
    state: { V: 12, load: 'lamp', graph: true, heat: 'glow', meter: 'both', readouts: ['R'], controls: ['V'] },
    foot: 'A cold lamp reads lower on a meter than it works out lit.' },

  { name: 'One way only', mode: 'explore', section: 6,
    text: 'A [[diode]] lets current through one way only. The 6 Ω resistor before it limits its current. Turn the supply up from 0.5 V: next to nothing flows until about 0.7 V sits across the diode, then the current shoots up.',
    read: 'A [[diode]] lets current through one way only. The 6 Ω resistor before it limits its current. Next to nothing flows until about 0.7 V sits across the diode, then the current shoots up.',
    state: { V: 0.5, R: 6, load: 'diode', graph: true, meter: 'both', controls: ['V'] },
    foot: 'For a silicon diode the turn-on is about 0.7 V; the exact figure depends on the diode.' },

  { name: 'Turned round', mode: 'quiz', section: 6,
    task: 'Now the cell is turned round: 12 V the other way, through the same 6 Ω and the diode. What does the ammeter read?',
    options: [
      { label: '0 A', right: true, why: 'Right. Turned round, the diode blocks, so no current flows anywhere in the loop.' },
      { label: '2 A, the other way', why: 'That is 12 ÷ 6, what the resistor alone would pass. But the diode is in the same loop, and turned round it blocks. With no current the resistor drops nothing, so the whole 12 V sits across the diode.' },
      { label: 'About 1.9 A, the other way', why: 'That treats the diode as working both ways, like a resistor. It conducts one way only. Turned round, it blocks and the ammeter reads zero.' },
    ],
    why: 'A diode lets current through one way only. Backwards it blocks: the whole 12 V sits across it, and the ammeter reads 0 A.',
    state: { V: -12, R: 6, load: 'diode', graph: true, meter: 'ammeter', ask: 'I', controls: ['V'] },
    foot: 'A real diode leaks a tiny current backwards, which is not drawn here.' },

  { name: 'Three parts side by side', mode: 'synthesise', section: 6,
    text: 'Swap the load and compare the graphs. The resistor\'s is a straight line through zero, so `V = IR` holds with one R. The lamp\'s bends over as its filament heats. The diode\'s lies flat, shoots up past about 0.7 V, and blocks the other way.',
    read: 'The resistor\'s graph is a straight line through zero, so `V = IR` holds with one R. The lamp\'s bends over as its filament heats. The diode\'s lies flat, shoots up past about 0.7 V, and blocks the other way.',
    state: { V: 6, R: 6, load: 'resistor', graph: true, meter: 'both', readouts: ['R'], controls: ['V', 'load'] },
    foot: 'The wires, the cell and the meters are drawn perfect, with no resistance of their own.' },

  { name: 'Resistor and diode together', mode: 'quiz', section: 6,
    task: 'Forward again: 12 V drives current through the 6 Ω resistor and the diode. About what does the ammeter read?',
    options: [
      { label: 'About 1.9 A', right: true, why: 'Right. The diode keeps about 0.7 V, so the resistor gets about 11.3 V, and 11.3 ÷ 6 is about 1.9 A.' },
      { label: '2 A', why: 'That is 12 ÷ 6, as if the resistor got the whole supply. A conducting diode keeps about 0.7 V across itself, so the resistor gets only the rest.' },
      { label: '0 A', why: 'That is the diode turned round. Here it points the way the current flows, from the + of the cell round to the −, so it conducts.' },
      { label: 'About 0.12 A', why: 'That is 0.7 ÷ 6, the diode\'s share over the resistor. The resistor\'s current comes from the volts across the resistor itself: 12 − 0.7 = 11.3 V.' },
    ],
    why: 'The diode takes about 0.7 V, and the resistor gets the rest: 12 − 0.7 = 11.3 V. Cover I: I = 11.3 ÷ 6, about **1.9 A**.',
    state: { V: 12, R: 6, load: 'diode', meter: 'ammeter', ask: 'I', triangle: 'VIR', cover: 'I', controls: ['load'] },
    foot: 'With the diode, R is the resistor in series before it.' },
];
