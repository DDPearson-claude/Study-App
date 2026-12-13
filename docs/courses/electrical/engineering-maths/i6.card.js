// canvas: switching
// Lesson i6, Laplace transforms. The lesson's circuit (the canvas defaults): 12 V DC switched onto an empty 100 µF
// capacitor through a resistor, the Resistance slider 5 to 20 kΩ in 5 kΩ steps, opening on 10 kΩ (τ = RC = 1 s, the
// bracket (s + 1), A = 12, B = −12, 7.58 V at one τ). The simplest method first: for one resistor and one capacitor the
// time constant is quicker, as the first step says, and the last question's why checks the Laplace answer against
// it. The panel works 10 kΩ and its "now you" 20 kΩ, so the card's own questions use 5 kΩ and 15 kΩ: the
// capacitor's swap in ohms (part 2), the bracket at 5 kΩ (part 3), the table at 15 kΩ (part 4) and the voltage 1 s
// after switch-on at 5 kΩ (part 6). The slider has only four places, so it shows only on the first step,
// where the working is hidden and it moves just the curve and τ, and on the last step, after every question.
const STEPS = [
  { name: 'Why a switch-on needs a shortcut', mode: 'explore', section: 1,
    text: 'Working out a switch-on from scratch takes calculus. What if you could treat a capacitor like a resistor, even during a switch-on? A [[Laplace transform]] does that: the calculus becomes plain algebra.\n\nFor one resistor and one capacitor, the time constant is quicker: τ = RC. Drag R and watch the curve stretch with τ. Laplace pays off with several loops, or a coil and a capacitor together.',
    read: 'Working out a switch-on from scratch takes calculus. What if you could treat a capacitor like a resistor, even during a switch-on? A [[Laplace transform]] does that: the calculus becomes plain algebra.\n\nFor one resistor and one capacitor, the time constant is quicker: τ = RC. As R grows, the curve stretches with τ. Laplace pays off with several loops, or a coil and a capacitor together.',
    state: { view: 'laplace', R: 10, swap: false, work: 'none', controls: ['R'], readouts: ['tau'] },
    foot: 'This circuit is simple on purpose, so you can check Laplace against an answer you know.' },

  { name: 'The swap list', mode: 'explore', section: 2,
    text: 'How does each part change? On AC, a coil\'s reactance rises with frequency, and a capacitor\'s falls. Think of s as how fast things change. So a coil grows with s, and a capacitor shrinks.\n\nThe swap list: a resistor stays R. A coil becomes `sL`. A capacitor becomes `1 ÷ sC`. Each is an impedance, in ohms. The 12 V switched on becomes `12 ÷ s`. The table, a few screens on, shows why.',
    state: { view: 'laplace', R: 10, swap: true, work: 'none', controls: [], readouts: [] },
    foot: 'The swaps hold for parts that start empty: no charge on a capacitor, no current in a coil.' },

  { name: 'The capacitor\'s swap', mode: 'quiz', section: 2,
    task: 'The capacitor is 100 µF, which is 0.0001 F. What is its swap, in ohms?',
    options: [
      { label: '10,000 ÷ s', right: true, why: 'Right. 1 ÷ sC = 1 ÷ (0.0001 × s), which is 10,000 ÷ s ohms.' },
      { label: '0.0001s', why: 'That is sC, the swap turned upside down. A capacitor\'s swap shrinks as s grows, like its reactance at a higher frequency. So it is 1 ÷ sC = 10,000 ÷ s.' },
      { label: '10,000s', why: 'That multiplies by s, as a coil\'s swap does. A capacitor divides by s, since its reactance falls with frequency. So it is 10,000 ÷ s.' },
      { label: '0.01 ÷ s', why: 'That puts in 100 as if it were farads. Change it to farads first: 0.0001 F. Then 1 ÷ 0.0001 = 10,000, so 10,000 ÷ s.' },
    ],
    why: '1. Write the swap: Z = 1 ÷ sC.\n2. Put in farads: Z = 1 ÷ (0.0001 × s).\n3. Divide 1 by 0.0001: Z = **10,000 ÷ s** ohms.',
    state: { view: 'laplace', R: 10, swap: true, work: 'none', ask: 'ZC', controls: [], readouts: [] },
    foot: 'µ means a millionth, so 100 µF is 0.0001 F.' },

  { name: 'The transfer function', mode: 'explore', section: 3,
    text: 'What does a circuit do to whatever you feed in? Output ÷ input is its [[transfer function]], H(s), read "H of s". Here the output is the capacitor\'s voltage. It takes its share of the supply, like a voltage divider: its impedance over the total.\n\nRead the working down. Multiply top and bottom by sC. The top becomes 1, and the bottom sRC + 1: `H(s) = 1 ÷ (sRC + 1)`. At 10 kΩ, RC is 1 s, so `H(s) = 1 ÷ (s + 1)`. Then output = input × H(s): `Vc(s) = 12 ÷ (s(s + 1))`.',
    state: { view: 'laplace', R: 10, swap: true, work: 'answer', controls: [], readouts: [] },
    foot: 'H(s) depends only on the parts, not on the supply.' },

  { name: 'Now you: the bracket at 5 kΩ', mode: 'quiz', section: 3,
    task: 'At 5 kΩ, RC is 0.5 s, so H(s) = 1 ÷ (0.5s + 1). Divide top and bottom by 0.5. Both ? are the same number. What is it?',
    answer: { value: 2, unit: '', decimals: 0, slips: [
      { value: 0.5, why: 'That is RC itself. Dividing by 0.5 is the same as doubling: 1 ÷ 0.5 = 2.' },
      { value: 1, why: 'That is the bracket at 10 kΩ, where RC is 1 s. At 5 kΩ, divide by 0.5 instead: 1 ÷ 0.5 = 2.' },
      { value: 5, why: 'That is the resistance in kΩ. The number comes from RC: 1 ÷ 0.5 = 2.' },
    ] },
    hint: 'Divide the 1 on top, and the 1 in the bracket, by 0.5. Dividing by 0.5 doubles a number.',
    why: '1. Start: H(s) = 1 ÷ (0.5s + 1).\n2. Divide top and bottom by 0.5: H(s) = (1 ÷ 0.5) ÷ (s + 1 ÷ 0.5).\n3. Simplify: H(s) = **2 ÷ (s + 2)**.\nThe 2 is 1 ÷ RC.',
    state: { view: 'laplace', R: 5, swap: true, graph: false, work: 'tf', ask: 'a', controls: [], readouts: [] },
    foot: 'The table needs plain s in each bracket. So the working divides top and bottom by RC.' },

  { name: 'The table: back to time', mode: 'explore', section: 4,
    text: 'The algebra gives an answer in s, not the curve. Here that is 12 ÷ (s(s + 1)). It splits into 12 ÷ s − 12 ÷ (s + 1). Two screens on, you will see how. A table of pairs turns each piece back into time:\n`V ÷ s` gives V, a steady level.\n`V ÷ (s + a)` gives `V × e^(−at)`, read "e to the minus a t": a curve that falls from V towards zero.\nSo 12 ÷ s − 12 ÷ (s + 1) gives 12 − 12e^(−t). The number added to s is 1 ÷ τ.',
    state: { view: 'laplace', R: 10, swap: true, work: ['answer', 'split', 'time'], controls: [], readouts: [] },
    foot: 'A full table has many more pairs. These two cover a simple switch-on onto DC.' },

  { name: 'Back to time at 15 kΩ', mode: 'quiz', section: 4,
    task: 'At 15 kΩ the split is 12 ÷ s − 12 ÷ (s + 0.67). What does the table turn it into?',
    options: [
      { label: '12 − 12e^(−0.67t)', right: true, why: 'Right. 12 ÷ s gives a steady 12. 12 ÷ (s + 0.67) gives 12e^(−0.67t).' },
      { label: '12 − 12e^(−1.5t)', why: 'That puts τ, 1.5 s, in the power. The power takes the number added to s, which is 0.67, or 1 ÷ τ. So it is 12e^(−0.67t).' },
      { label: '12t − 12e^(−0.67t)', why: 'That turns 12 ÷ s into 12t, a voltage that climbs for ever. In the table, V ÷ s gives V, a steady level. So 12 ÷ s gives a steady 12.' },
    ],
    why: '1. Turn back 12 ÷ s: a steady 12.\n2. Turn back 12 ÷ (s + 0.67): 12e^(−0.67t).\n3. Put them together: vc(t) = **12 − 12e^(−0.67t)**.',
    state: { view: 'laplace', R: 15, swap: true, graph: false, work: ['split', 'time'], ask: 'time', controls: [], readouts: [] },
    foot: 'Here RC is 1.5 s, and 0.67 is 1 ÷ 1.5, rounded.' },

  { name: 'Split it: the cover-up rule', mode: 'explore', section: 5,
    text: 'No table pair looks like 12 ÷ (s(s + 1)). So split it into one fraction for each bracket: A ÷ s + B ÷ (s + 1). This is called [[partial fractions]].\n\nThe cover-up rule finds A and B. Put your finger over one bracket. Put in the s that makes it zero. The sum that is left gives the number on top.\n1. Find A: cover s, put s = 0: A = 12 ÷ (0 + 1) = 12.\n2. Find B: cover (s + 1), put s = −1: B = 12 ÷ (−1) = −12.\n3. Write it out: 12 ÷ (s(s + 1)) = 12 ÷ s − 12 ÷ (s + 1).',
    state: { view: 'laplace', R: 10, swap: true, work: ['answer', 'split'], controls: [], readouts: [] },
    foot: 'The cover-up rule works when the brackets are all different, as here.' },

  { name: 'Now you: 1 s at 5 kΩ', mode: 'quiz', section: 6,
    task: 'At 5 kΩ, Vc(s) = 24 ÷ (s(s + 2)). Split it and turn it back. What is the capacitor\'s voltage 1 s after switch-on?',
    answer: { value: 10.4, unit: 'V', decimals: 1, slips: [
      { value: 7.6, why: 'That is the value at one τ. Here τ is 0.5 s, so 1 s is two τ. Put t = 1 into 12 − 12e^(−2t).' },
      { value: 1.6, why: 'That is the dying piece, 12e^(−2), what is still to come. The voltage is 12 minus it: 12 − 1.6 = 10.4 V.' },
      { value: 4.7, why: 'That puts τ, 0.5, in the power. The power takes the number added to s: e^(−2t), so e^(−2) at 1 s.' },
      { value: 20.8, why: 'That uses 24 for A. The cover-up divides by what is left: A = 24 ÷ (0 + 2) = 12.' },
    ] },
    hint: 'The cover-up gives A = 24 ÷ 2 and B = 24 ÷ (−2). Then put t = 1 into A + B × e^(−2t).',
    why: '1. Split it: Vc(s) = 12 ÷ s − 12 ÷ (s + 2).\n2. Turn it back: vc(t) = 12 − 12e^(−2t).\n3. Put in t = 1 s: vc = 12 − 12e^(−2).\n4. Find e^(−2): vc = 12 − 12 × 0.135 = **10.4 V**.\nThe quick check agrees: τ = 0.5 s, so 1 s is two τ, and 12 × (1 − e^(−2)) is 10.4 V too.',
    state: { view: 'laplace', R: 5, swap: true, graph: false, work: ['answer', 'time'], ask: 'time', controls: [], readouts: [] },
    foot: 'Work out the power first, then use your calculator\'s eˣ key.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Here is the whole switch-on, numbered, one action a line. Drag R: every line reworks, and the curve stretches.\n\nThe number added to s is always 1 ÷ RC. A stays 12, the final voltage, and B stays −12. The last line checks it: 7.58 V at one τ, just as the time constant says.',
    read: 'Here is the whole switch-on, numbered, one action a line. As R changes, every line reworks, and the curve stretches.\n\nThe number added to s is always 1 ÷ RC. A stays 12, the final voltage, and B stays −12. The last line checks it: 7.58 V at one τ, just as the time constant says.',
    state: { view: 'laplace', R: 10, swap: true, work: 'all', controls: ['R'], readouts: ['tau'] },
    foot: 'Ideal parts: the capacitor starts empty and leaks nothing, and the switch closes in no time.' },
];
