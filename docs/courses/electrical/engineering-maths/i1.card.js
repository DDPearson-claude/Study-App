// canvas: argand
// Lesson i1: Complex numbers for AC. The panel works 5 Ω turned twice (5 → j5 → −5, so j × j = −1), the motor
// 6 + j8 Ω with a −j16 Ω capacitor across it (16∠16.26° Ω), its supply current on 230 V (14.4∠−16.26° A), the branch
// check (23∠−53.13° A and j14.4 A) and plain ohms (6.15 Ω, 37 A); its "now you" is 3 + j4 Ω with −j8 Ω (8∠16.26° Ω).
// So the card's questions use other numbers, each named as an example: 4 Ω turned three times (−j4 Ω); a coil
// 4 + j3 Ω times a capacitor −j2 Ω (10∠−53.13°); the same motor with a −j20 Ω capacitor (14.9∠26.57° Ω), whose
// branch currents (13.8 − j18.4 A and j11.5 A) add to 13.8 − j6.9 A, 15.4 A at 26.57° behind.
const LESSON = { edge: 20, grid: 2, V: 230 };
const STEPS = [
  { name: 'The complex plane', mode: 'explore', section: 1,
    text: 'What does the j in 6 + j8 Ω actually do? Picture an impedance as an arrow on the [[complex plane]]. Across is resistance. Up is reactance.\n\nDrag the dot. The box gives the arrow two ways. [[Rectangular form]], a + jb, says how far across and how far up. [[Polar form]], r∠θ, read "r at angle θ", says how long and which way. Then press **× j**. The arrow turns a quarter turn anticlockwise, and keeps its length.',
    read: 'What does the j in 6 + j8 Ω actually do? Picture an impedance as an arrow on the [[complex plane]]. Across is resistance. Up is reactance.\n\nThe box gives the arrow two ways. [[Rectangular form]], a + jb, says how far across and how far up. [[Polar form]], r∠θ, read "r at angle θ", says how long and which way. Times j turns the arrow a quarter turn anticlockwise, and it keeps its length.',
    state: { view: 'drag', a: 5, b: 0, controls: ['a', 'b', 'xj'] },
    foot: 'An AC voltage or current has a size and a phase angle. One arrow holds both.' },

  { name: 'Three quarter turns', mode: 'quiz', section: 1,
    task: 'An arrow of 4 Ω points right. You press × j three times. Where does it point now?',
    state: { view: 'drag', a: 4, b: 0, turns: 3, ask: 'tip', controls: ['xj'] },
    options: [
      { label: '−j4 Ω, straight down', right: true, why: 'Three quarter turns anticlockwise take it up, then left, then down. Its length stays 4 Ω.' },
      { label: 'j4 Ω, straight up', why: 'That turns it the wrong way round. Three quarter turns clockwise would land up here. But × j always turns anticlockwise: up, then left, then down.' },
      { label: '−4 Ω, to the left', why: 'That is two quarter turns, a half turn. The third press turns it a quarter turn more, anticlockwise. From pointing left, that is straight down.' },
      { label: 'j12 Ω, straight up', why: 'That treats × j as making the arrow longer. A quarter turn never changes the length. So it stays 4 Ω long all the way round.' },
    ],
    why: '1. Turn once: j4, pointing up.\n2. Turn again: −4, pointing left.\n3. Turn a third time: **−j4 Ω**, pointing straight down.',
    foot: 'On AC, an angle is a time: 90° is a quarter of a cycle.' },

  { name: 'Why j × j = −1', mode: 'explore', section: 1,
    text: 'Watch 5 Ω take two quarter turns.\n1. Times j: j5, pointing up.\n2. Times j again: j × j5 = j²5, pointing left.\n3. Left is minus, so j²5 = −5.\nTwo quarter turns reverse the arrow. So **j × j = −1**. That is why maths calls j the square root of minus one. Just treat j as a quarter turn.',
    state: { view: 'drag', a: 5, b: 0, turns: 2, controls: ['xj'] },
    foot: 'Electricians write j, because i already stands for the current at an instant.' },

  { name: 'Coil up, capacitor down', mode: 'explore', section: 2,
    text: 'Why does a coil\'s arrow point up, and a capacitor\'s down? A coil\'s impedance is jωL, read "j omega L". ωL is its reactance, XL, with ω = 2πf. Cover V on the VIR triangle, with Z for R: `V = I × jXL`. So V is I\'s arrow turned a quarter turn anticlockwise. Anticlockwise is ahead in time. So V leads I in an L.\n\nA capacitor\'s impedance is 1 ÷ jωC. Dividing by j turns a quarter turn back: 1 ÷ j = −j. So it points down, and `V = I × −jXC`. V sits a quarter turn behind I. So I leads V in a C.',
    state: { view: 'parts', parts: ['R', 'L', 'C'], civil: true },
    foot: 'Example values: a 6 Ω resistor, a coil of 8 Ω and a capacitor of 16 Ω.' },

  { name: 'Which part points down?', mode: 'quiz', section: 2,
    task: 'This arrow is one part\'s impedance. Which part is it, and how do you write it?',
    state: { view: 'drag', a: 0, b: -16, ask: 'rect', controls: [] },
    options: [
      { label: 'A capacitor: −j16 Ω', right: true, why: 'Down is a quarter turn back, which is ÷ j. A capacitor\'s impedance is 1 ÷ jωC, so it is −j16 Ω.' },
      { label: 'A coil: +j16 Ω', why: 'A coil\'s arrow points up. Its impedance is jωL, and × j turns a quarter turn ahead. This arrow points down, a quarter turn back.' },
      { label: 'A capacitor: +j16 Ω', why: 'The part is right, but not the sign. Up is +j and down is −j. A capacitor\'s 1 ÷ jωC turns a quarter turn back, so it gets −j.' },
      { label: 'A resistor: −16 Ω', why: 'A resistor lies on the flat line, and −16 there would point left. This arrow points straight down. So it is all reactance, with no resistance.' },
    ],
    why: '1. Down is a quarter turn back, and 1 ÷ j = −j.\n2. A capacitor\'s impedance, 1 ÷ jωC, divides by j. So this is **a capacitor, −j16 Ω**.',
    foot: 'The 16 Ω is an example value.' },

  { name: 'Multiply: lengths and angles', mode: 'explore', section: 3,
    text: 'Why does multiplying add the angles? Look at j. It is an arrow 1 long at 90°, written 1∠90°. Times j adds 90° and keeps the length.\n\nHere w is 2∠90°. Drag z: z × w is always twice as long, and a quarter turn further round. The rule: multiply the lengths, add the angles. To divide, divide the lengths and take away the angles. To add, use rectangular instead: plain parts together, j parts together. So add in rectangular, multiply and divide in polar.',
    read: 'Why does multiplying add the angles? Look at j. It is an arrow 1 long at 90°, written 1∠90°. Times j adds 90° and keeps the length.\n\nHere w is 2∠90°. Wherever z points, z × w is twice as long, and a quarter turn further round. The rule: multiply the lengths, add the angles. To divide, divide the lengths and take away the angles. To add, use rectangular instead: plain parts together, j parts together. So add in rectangular, multiply and divide in polar.',
    state: { view: 'drag', a: 3, b: 4, times: [0, 2], controls: ['a', 'b'] },
    foot: 'You will also see r∠θ written re^(jθ), the exponential form. Its angles add the same way.' },

  { name: 'Multiply two impedances', mode: 'quiz', section: 3,
    task: 'Say a coil z = 10∠36.87° Ω and a capacitor w = 2∠−90° Ω. What is z × w?',
    state: { view: 'drag', a: 8, b: 6, times: [0, -2], ask: 'prod', controls: [] },
    options: [
      { label: '20∠−53.13°', right: true, why: 'The lengths multiply, 10 × 2 = 20. The angles add, 36.87° + (−90°) = −53.13°.' },
      { label: '12∠−53.13°', why: 'That adds the lengths, 10 + 2. Adding lengths only works for arrows in a line. To multiply, multiply them: 10 × 2 = 20.' },
      { label: '20∠126.87°', why: 'That takes the angles away: 36.87° − (−90°). Taking away is for dividing. To multiply, add them: 36.87° + (−90°) = −53.13°.' },
      { label: '5∠126.87°', why: 'That divides: 10 ÷ 2, with the angles taken away. Dividing is the opposite job. To multiply, multiply the lengths and add the angles.' },
    ],
    why: '1. Multiply the lengths: 10 × 2 = 20.\n2. Add the angles: 36.87° + (−90°) = −53.13°.\nSo z × w = **20∠−53.13°**.',
    foot: 'Example values: a coil of 8 + j6 Ω and a capacitor of −j2 Ω.' },

  { name: 'A motor and its capacitor', mode: 'explore', section: 4,
    text: 'What impedance does the supply see? Say a motor of 6 + j8 Ω has a −j16 Ω capacitor across it. Impedances in parallel combine just like resistors, so use product over sum.\n1. Write it: Z = (10∠53.13° × 16∠−90°) ÷ (6 + j8 − j16).\n2. Add the bottom, tip to tail: Z = (10∠53.13° × 16∠−90°) ÷ (6 − j8).\n3. Turn the bottom to polar. 6 − j8 is the motor\'s arrow flipped below the line: Z = (10∠53.13° × 16∠−90°) ÷ 10∠−53.13°.\n4. Multiply the top: Z = 160∠−36.87° ÷ 10∠−53.13°.\n5. Divide: Z = **16∠16.26° Ω**.',
    state: { view: 'example', show: ['z1', 'z2', 'sum', 'answer'], circuit: true },
    foot: 'Example values. In polar, 6 + j8 Ω is 10∠53.13° Ω: √(6² + 8²) = 10, and tan⁻¹(8 ÷ 6) = 53.13°.' },

  { name: 'Now you: a −j20 Ω capacitor', mode: 'quiz', section: 4,
    task: 'Now you. The same 6 + j8 Ω motor has a −j20 Ω capacitor across it. What size is the impedance the supply sees, in ohms?',
    state: { view: 'example', z2: [0, -20], show: ['z1', 'z2', 'sum', 'answer'], circuit: true, ask: 'answer' },
    answer: { value: 14.9, unit: 'Ω', decimals: 1, accept: [15], slips: [
      { value: 6.67, why: 'That treats them as plain ohms: 10 × 20 ÷ 30. The two arrows point different ways. So add the bottom part by part: 6 + j8 − j20 = 6 − j12.' },
      { value: 20, why: 'That takes the lengths away on the bottom: 20 − 10 = 10. Add in rectangular instead: 6 − j12, which is 13.42 Ω long.' },
      { value: 16.7, why: 'That divides by the j part of the bottom alone, 12. The bottom is 6 − j12. Its length is √(6² + 12²) = 13.42 Ω.' },
      { value: 11.1, why: 'That adds 6 and 12 as plain numbers for the bottom\'s length. They sit at right angles, so use Pythagoras: √(6² + 12²) = 13.42 Ω.' },
    ] },
    hint: 'Multiply the top lengths: 10 × 20 = 200. Then divide by the bottom\'s length, √(6² + 12²).',
    why: '1. Add the bottom: 6 + j8 − j20 = 6 − j12 Ω, which is 13.42∠−63.43° Ω.\n2. Multiply the top: 10∠53.13° × 20∠−90° = 200∠−36.87°.\n3. Divide the lengths: 200 ÷ 13.42 = 14.9.\n4. Take away the angles: −36.87° − (−63.43°) = 26.57°.\nSo Z = **14.9∠26.57° Ω**.',
    foot: 'The −j20 Ω capacitor is an example value.' },

  { name: 'The supply current', mode: 'explore', section: 5,
    text: 'What current does the supply cable carry? Cover I on the VIR triangle, with Z for R: I = V ÷ Z.\n1. Write it: I = 230∠0° ÷ 16∠16.26°.\n2. Divide the lengths, take away the angles: I = (230 ÷ 16)∠(0° − 16.26°).\n3. Do the sums: I = **14.4∠−16.26° A**.\nThe motor alone draws 23 A, 53.13° behind. With the capacitor, the supply carries 14.4 A, only 16.26° behind. So the power factor, cos φ, rises from cos 53.13° = 0.6 to cos 16.26° = 0.96.',
    state: { view: 'amps', show: ['I1', 'I'], circuit: true },
    foot: 'The supply is 230 V, the UK mains, taken as the 0° arrow. Real readings change with the motor\'s load.' },

  { name: 'Check: add the currents', mode: 'synthesise', section: 6,
    text: 'Check it by adding the branch currents as arrows.\n1. The motor takes 23∠−53.13° A, which is 13.8 − j18.4 A.\n2. The capacitor takes 230∠0° ÷ 16∠−90° = j14.4 A.\n3. Add the parts: 13.8 − j4 A, near enough. That is 14.4 A, about 16° behind. It agrees.\nTreat them as plain ohms and you get 10 × 16 ÷ 26 = 6.15 Ω. That means 37 A, far too much. The angles matter.',
    state: { view: 'amps', show: ['I1', 'I2', 'I'], circuit: true },
    foot: 'The parts are rounded to one decimal place. Exactly, the supply current is 14.375 A, 16.26° behind.' },

  { name: 'Last one: the −j20 Ω capacitor', mode: 'quiz', section: 6,
    task: 'Back to the −j20 Ω capacitor. Add the branch currents. What size is the supply current, in amps?',
    state: { view: 'amps', z2: [0, -20], show: ['I1', 'I2', 'I'], circuit: true, ask: 'I' },
    answer: { value: 15.4, unit: 'A', decimals: 1, slips: [
      { value: 34.5, why: 'That adds the lengths, 23 + 11.5. The two currents point different ways. So add them part by part: 13.8 − j18.4 + j11.5 = 13.8 − j6.9 A.' },
      { value: 32.9, why: 'That gives the capacitor\'s current −j, pulling it down. A capacitor\'s current leads its voltage, so it points up: +j11.5 A.' },
      { value: 20.7, why: 'That adds 13.8 and 6.9 as plain numbers. They sit at right angles, so use Pythagoras: √(13.8² + 6.9²).' },
      { value: 6.9, why: 'That is only the j part. The supply current also has its plain part, 13.8 A. Put the two together with Pythagoras.' },
    ] },
    hint: 'Add the j parts: −18.4 + 11.5. Then use Pythagoras on 13.8 and that answer.',
    why: '1. Add the parts: 13.8 − j18.4 + j11.5 = 13.8 − j6.9 A.\n2. Find the length: √(13.8² + 6.9²) = **15.4 A**.\n3. Find the angle: tan⁻¹(6.9 ÷ 13.8) = 26.57°, below the line, so behind.\n4. Check it the quick way: I = V ÷ Z = 230 ÷ 14.9 = 15.4 A. It agrees.',
    foot: 'The −j20 Ω capacitor is an example value, on the same 230 V supply.' },
];
