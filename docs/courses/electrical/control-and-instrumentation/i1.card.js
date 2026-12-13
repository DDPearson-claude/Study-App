// canvas: opamp
// Lesson i1: Op-amps. The panel works the non-inverting amplifier at 0.5 V, R1 10 kΩ, Rf 90 kΩ (5 V out; now you:
// Rf 40 kΩ, 2.5 V) and the inverting one at 0.5 V, 10 kΩ, 100 kΩ (−5 V; now you: 1 V, Rf 20 kΩ, −2 V). So the card's
// questions use other numbers: the minus input at 0.3 V with Rf 140 kΩ; non-inverting 0.4 V, R1 20 kΩ, Rf 100 kΩ
// (gain 6, 2.4 V); inverting 0.2 V, R1 10 kΩ, Rf 150 kΩ (gain −15, −3 V); both resistors doubled from 60 and 20 kΩ
// to 120 and 40 kΩ (gain 4 both times); the summing amplifier's example 0.5 V and 0.3 V through 10 kΩ each into
// Rf 10 kΩ (0.05 + 0.03 = 0.08 mA, −0.8 V). The integrator's example parts, 100 kΩ and 10 µF, make it fall 1 V each
// second with 1 V in, until it stops at the example −15 V supply.
// Fixes after review (12 Dec): step 1 says why the minus input comes back (the chip boosts the difference and the
// rising output lifts it); step 6 says why the output goes below 0 V and reads the rule out; step 11 gives the
// integrator's chain (the capacitor charges steadily, one side at 0 V, so the output falls steadily); "difference",
// not "gap"; the summing task names Rf and its working gives units and the VIR triangle.
const STEPS = [
  { name: 'Feedback holds the inputs equal', mode: 'explore', section: 1,
    text: 'What does an op-amp do? It boosts the difference between its two inputs, plus and minus. Here part of the output is fed back to the minus input. That is [[negative feedback]].\n\nMove Rf. If the minus input slips below 0.5 V, the chip boosts that difference. The output rises and lifts the minus input back up. It stops when both inputs read 0.5 V.',
    read: 'What does an op-amp do? It boosts the difference between its two inputs, plus and minus. Here part of the output is fed back to the minus input. That is [[negative feedback]].\n\nIf the minus input slips below the plus input, the chip boosts that difference. The output rises and lifts the minus input back up. It stops when both inputs read 0.5 V.',
    state: { circuit: 'noninv', Rf: 90, R1: 10, Vin: 0.5, currents: false, rule1: false, controls: ['Rf'] },
    foot: 'Negative feedback is also how a cruise control holds its speed.' },

  { name: 'Predict the minus input', mode: 'quiz', section: 1,
    task: 'Now Rf is 140 kΩ, and the plus input sits at 0.3 V. What does the minus input read?',
    options: [
      { label: '0.3 V', right: true, why: 'Right. Feedback moves the output until the minus input matches the plus input.' },
      { label: '0 V', why: 'That treats the minus input as tied to 0 V, because R1 runs down to 0 V. But R1 is only the bottom half of a divider. Feedback lifts the minus input to match the plus input\'s 0.3 V.' },
      { label: '4.5 V', why: 'That is the output. The minus input gets only part of it, through Rf and R1. That part is just enough to match the plus input.' },
    ],
    why: 'The output moves until the difference between the inputs is almost nothing. So the minus input settles at the plus input\'s voltage: **0.3 V**.',
    state: { circuit: 'noninv', Rf: 140, R1: 10, Vin: 0.3, currents: false, rule1: false, ask: 'Vminus', controls: [] },
    foot: 'This is an ideal op-amp, a teaching model of the real chip.' },

  { name: 'The two golden rules', mode: 'explore', section: 2,
    text: 'Two rules are all you need for every circuit here.\n\nRule 1: no current flows into either input. See the 0 mA at each pin.\nRule 2: the output does whatever makes the inputs equal, `V+ = V−`. Move Vin and watch the minus input follow.\n\nRule 2 needs negative feedback. Rule 1 holds either way.',
    read: 'Two rules are all you need for every circuit here.\n\nRule 1: no current flows into either input. See the 0 mA at each pin.\nRule 2: the output does whatever makes the inputs equal, `V+ = V−`. Whatever Vin is, the minus input follows it.\n\nRule 2 needs negative feedback. Rule 1 holds either way.',
    state: { circuit: 'noninv', Rf: 90, R1: 10, Vin: 0.5, controls: ['Vin'] },
    foot: 'A real chip takes a tiny input current and leaves a tiny difference. Here both are too small to matter.' },

  { name: 'Making a signal bigger', mode: 'explore', section: 3,
    text: 'How do you make a small voltage bigger, the same way up? Feed it into the plus input, as here. The [[gain]] is how many times bigger the output is.\nThe rule to remember: `gain = 1 + Rf ÷ R1`. Read it as one plus Rf divided by R1.\n1. Put in the numbers: gain = 1 + 190 ÷ 10.\n2. Divide: gain = 1 + 19 = 20.\n3. Times the input: 20 × 0.5 V = **10 V**.',
    state: { circuit: 'noninv', Rf: 190, R1: 10, Vin: 0.5, controls: ['Rf'], readouts: ['gain'] },
    foot: 'A gain of 20 turns a 0 to 0.5 V sensor signal into a drive\'s 0 to 10 V input.' },

  { name: 'Now you: the same way up', mode: 'quiz', section: 3,
    task: 'Now you. R1 is 20 kΩ, Rf is 100 kΩ, and the input is 0.4 V. What does the output read?',
    answer: { value: 2.4, unit: 'V', decimals: 1, slips: [
      { value: 2, why: 'That uses Rf ÷ R1 = 5 as the gain. The rule adds 1 to it: gain = 1 + 5 = 6.' },
      { value: 6, why: 'That is the gain. Multiply it by the 0.4 V input to get the output.' },
      { value: -2, why: 'That uses the inverting rule. Here the input goes into the plus input, so the output keeps its sign. Use gain = 1 + Rf ÷ R1.' },
      { value: 0.48, why: 'That turns the ratio upside down: R1 ÷ Rf = 0.2. Use Rf ÷ R1 = 100 ÷ 20 = 5.' },
    ] },
    hint: 'Find the gain first: 1 + Rf ÷ R1. Then multiply it by the input.',
    why: '1. Write the rule: gain = 1 + Rf ÷ R1.\n2. Put in the numbers: gain = 1 + 100 ÷ 20.\n3. Divide and add: gain = 1 + 5 = 6.\n4. Times the input: 6 × 0.4 V = **2.4 V**.',
    state: { circuit: 'noninv', Rf: 100, R1: 20, Vin: 0.4, ask: 'Vout', controls: [] },
    foot: 'With feedback, the gain depends only on the two resistors, not on the chip.' },

  { name: 'Bigger and flipped', mode: 'explore', section: 4,
    text: 'What if the input goes in through R1, and the plus input goes to 0 V? Rule 2 holds the minus input at 0 V too. Yet no current flows into it. That point is a [[virtual earth]].\n\nThe current in R1 flows on through Rf, so the two arrows match. It flows from the 0 V point to the output. Current flows from higher voltage to lower, so the output sits below 0 V. The rule: `gain = −Rf ÷ R1`, read as minus Rf divided by R1. The minus means flipped.',
    state: { circuit: 'inv', Rf: 100, R1: 10, Vin: 0.5, controls: ['Vin'], readouts: ['gain'] },
    foot: 'Example values: 0.5 V in, R1 at 10 kΩ and Rf at 100 kΩ.' },

  { name: 'Now you: flipped', mode: 'quiz', section: 4,
    task: 'Now you. 0.2 V goes in through R1 = 10 kΩ, with Rf at 150 kΩ. What does the output read?',
    answer: { value: -3, unit: 'V', decimals: 1, slips: [
      { value: 3, why: 'That drops the minus sign. An inverting amplifier flips the signal, so a plus input gives a minus output.' },
      { value: -15, why: 'That is the gain. Multiply it by the 0.2 V input to get the output.' },
      { value: -3.2, why: 'That adds 1, as the non-inverting rule does. The inverting rule has no 1: gain = −150 ÷ 10 = −15.' },
      { value: 3.2, why: 'That uses the non-inverting rule. Here the input goes in through R1, so use gain = −Rf ÷ R1.' },
    ] },
    hint: 'Gain = −Rf ÷ R1. Then multiply it by the input.',
    why: '1. Write the rule: gain = −Rf ÷ R1.\n2. Put in the numbers: gain = −150 ÷ 10 = −15.\n3. Times the input: −15 × 0.2 V = **−3 V**.',
    state: { circuit: 'inv', Rf: 150, R1: 10, Vin: 0.2, ask: 'Vout', controls: [] },
    foot: 'An ideal op-amp: its minus input sits at exactly 0 V here.' },

  { name: 'Ratio, not size', mode: 'explore', section: 5,
    text: 'Do bigger resistors give more gain? No. Only their ratio counts. Here both are 10 kΩ, a gain of 2. Set both to 100 kΩ: the gain stays 2, and only the arrows shrink.\n\nNow drag Rf to 0 Ω, a plain wire. The gain is 1 + 0 = 1, so the output copies the input. That is a [[buffer]].',
    read: 'Do bigger resistors give more gain? No. Only their ratio counts. Both at 10 kΩ give a gain of 2. Both at 100 kΩ still give 2, and only the current shrinks.\n\nWith Rf at 0 Ω, a plain wire, the gain is 1 + 0 = 1. The output copies the input. That is a [[buffer]].',
    state: { circuit: 'noninv', Rf: 10, R1: 10, Vin: 0.5, controls: ['R1', 'Rf'], readouts: ['gain'] },
    foot: 'A buffer takes no current from what feeds it, yet it can drive a load.' },

  { name: 'Both doubled', mode: 'quiz', section: 5,
    task: 'Rf and R1 were 60 kΩ and 20 kΩ, a gain of 4. Now both are doubled. What is the gain now?',
    options: [
      { label: '4', right: true, why: 'Right. 120 ÷ 40 = 3, the same ratio as before. So the gain is still 1 + 3 = 4.' },
      { label: '8', why: 'That expects bigger resistors to give more gain. Both doubled, so Rf ÷ R1 is still 120 ÷ 40 = 3. The gain stays 1 + 3 = 4.' },
      { label: '2', why: 'That expects bigger resistors to weaken the signal. They only carry less current. The ratio is still 3, so the gain stays 4.' },
      { label: '3', why: 'That is Rf ÷ R1 on its own. The non-inverting rule adds 1 to it: 1 + 3 = 4.' },
    ],
    why: '1. Find the ratio: Rf ÷ R1 = 120 ÷ 40 = 3.\n2. Add 1: gain = 1 + 3 = **4**, the same as before.',
    state: { circuit: 'noninv', Rf: 120, R1: 40, Vin: 0.25, ask: 'gain', readouts: ['gain'], controls: [] },
    foot: 'Example values, with 0.25 V on the plus input.' },

  { name: 'Boosting a difference', mode: 'explore', section: 6,
    text: 'What if a tiny signal rides on a big voltage both wires share? A [[differential amplifier]] boosts only the difference between its two inputs.\n\nHere 5 V and 5.05 V go in, just 0.05 V apart. Rf ÷ R1 = 100 ÷ 10 = 10, so it boosts that 10 times. Out comes **0.5 V**. The shared 5 V is left out.',
    state: { circuit: 'diff', controls: [] },
    foot: 'Example values. Rule 2 still holds: both inputs sit at 4.59 V.' },

  { name: 'Put together: the integrator', mode: 'synthesise', section: 6,
    text: 'What if a capacitor takes Rf\'s place? That makes an integrator. A steady input pushes a steady current into the capacitor. So it charges, and its voltage climbs steadily. Its left side sits at the virtual earth, 0 V. So the output, on its right side, falls steadily. With these example parts it falls 1 V each second.\n\nIt cannot pass the supply, an example −15 V. There it stops, and rule 2 fails: the minus input drifts off 0 V. Empty the capacitor to watch again.',
    read: 'What if a capacitor takes Rf\'s place? That makes an integrator. A steady input pushes a steady current into the capacitor. So it charges, and its voltage climbs steadily. Its left side sits at the virtual earth, 0 V. So the output, on its right side, falls steadily. With these example parts it falls 1 V each second.\n\nIt cannot pass the supply, an example −15 V. There it stops, and rule 2 fails: the minus input drifts off 0 V.',
    state: { circuit: 'integrator', Vin: 1, t: 18, currents: false, controls: ['Vin', 'reset'] },
    foot: 'Example parts: 100 kΩ and 10 µF, on a ±15 V supply.' },

  { name: 'Adding two signals', mode: 'quiz', section: 6,
    task: '0.5 V and 0.3 V go in through 10 kΩ each. Rf is 10 kΩ. What is the output?',
    options: [
      { label: '−0.8 V', right: true, why: 'Right. 0.05 mA and 0.03 mA join at the virtual earth. Then 0.08 mA through 10 kΩ drops 0.8 V, below 0 V.' },
      { label: '+0.8 V', why: 'That adds the inputs but forgets the flip. The current flows from the virtual earth, at 0 V, through Rf to the output. So the output sits below 0 V.' },
      { label: '−0.2 V', why: 'That takes the difference, as a differential amplifier does. Here both currents flow into the virtual earth together. So they add.' },
    ],
    why: '1. Cover I on the VIR triangle: 0.5 V ÷ 10 kΩ = 0.05 mA, 0.3 V ÷ 10 kΩ = 0.03 mA.\n2. Add them, by rule 1: 0.08 mA.\n3. Cover V: 0.08 mA × 10 kΩ = 0.8 V.\n4. Current flows from 0 V to the output: **−0.8 V**.',
    state: { circuit: 'summing', ask: 'Vout', controls: [] },
    foot: 'A smaller input resistor would give that input more weight.' },
];
