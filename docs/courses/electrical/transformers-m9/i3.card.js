// canvas: core
// Lesson i3, Turns ratio, currents and impedance: one unit of a three-phase bank, 440 V to 115 V (example values),
// its coils drawn 19 turns to 5, a heater on the secondary from 2.5 to 50 Ω (the canvas's defaults: no LESSON needed).
// The panel works the 5 Ω heater (23 A, 6.0 A, 73 Ω) and asks the 10 Ω one (3.0 A, 146 Ω), so the card asks a 2.5 Ω
// heater as a prediction and a 20 Ω heater as the "now you" (1.50 A, 293 Ω). The meters read to three figures
// (6.01 A, 2.65 kVA, 73.2 Ω), so the words use those figures where the canvas shows them. The reflect panel prints
// the ratio already squared, "5 Ω × 14.64 = 73.2 Ω", so its sum checks by hand.
const STEPS = [
  { name: 'Volts go with the turns', mode: 'explore', section: 1,
    text: 'How does a transformer turn 440 V into 115 V? Every turn on the core gets the same volts. So each coil\'s voltage goes with its turns.\n\nThe rule: `V1 ÷ V2 = N1 ÷ N2`. Read it as primary volts over secondary volts equals primary turns over secondary turns. This [[turns ratio]] has no units. Slide the heater: the 115 V holds at every load.',
    read: 'How does a transformer turn 440 V into 115 V? Every turn on the core gets the same volts. So each coil\'s voltage goes with its turns.\n\nThe rule: `V1 ÷ V2 = N1 ÷ N2`. Read it as primary volts over secondary volts equals primary turns over secondary turns. This [[turns ratio]] has no units. The 115 V holds at every load.',
    state: { view: 'ratio', R: 5, ratio: false, controls: ['R'] },
    foot: '440 V and 115 V are example values. Think of one transformer in a three-phase bank: three single-phase units, one per phase.' },

  { name: 'The turns ratio', mode: 'quiz', section: 1,
    task: '440 V goes in and 115 V comes out. What is the turns ratio, N1 ÷ N2, as a single number?',
    state: { view: 'ratio', R: 5, ask: 'ratio', controls: [] },
    answer: { value: 3.83, unit: '', decimals: 2, accept: [3.8], slips: [
      { value: 0.26, why: 'That puts the secondary on top: 115 ÷ 440. Write primary over secondary. A step-down gives a number above 1.' },
      { value: 325, why: 'That takes 115 from 440. A ratio compares by dividing: 440 ÷ 115.' }] },
    hint: 'The turns go with the volts: N1 ÷ N2 = V1 ÷ V2. Put the primary\'s 440 V on top.',
    why: '1. The turns go with the volts: N1 ÷ N2 = V1 ÷ V2.\n2. Put in the volts: N1 ÷ N2 = 440 ÷ 115.\n3. Divide: **3.83**, about 3.8 to 1.\nThe drawing agrees: 19 turns to 5 is 3.8.',
    foot: 'The coils are drawn in proportion, not with their real number of turns.' },

  { name: 'Amps go the other way', mode: 'explore', section: 2,
    text: 'If the volts go down, what happens to the amps? An ideal transformer loses nothing. So volts times amps is the same on both sides: `V1 × I1 = V2 × I2`.\n\nThe volts drop 3.83 times, so the amps rise 3.83 times. The shortcut: volts go with the turns, amps go the other way. The two power bars stay level.',
    state: { view: 'ratio', R: 5, power: true, controls: [] },
    foot: 'Apparent power is volts times amps, in VA. A real transformer loses a little.' },

  { name: 'Add load', mode: 'quiz', section: 2,
    task: 'The heater\'s resistance halves, to 2.5 Ω. Its current doubles, to 46 A. What happens to the current from the supply?',
    state: { view: 'ratio', R: 2.5, ask: 'I1', controls: ['R'] },
    options: [
      { label: 'It doubles too, to about 12 A', right: true, why: 'Right. The heater takes twice the power, so twice the power comes in. At a fixed 440 V, that is twice the current.' },
      { label: 'It stays at about 6 A', why: 'That treats the supply side as fixed. But power in equals power out. The heater now takes twice the power, so the supply gives twice the current.' },
      { label: 'It halves, to about 3 A', why: 'That mixes up the turns rule with the load. The turns ratio has not changed. The heater takes more current, so the supply gives more too.' },
      { label: 'It rises to 46 A, like the heater', why: 'The two sides do not carry the same current. The primary has 3.83 times the volts, so its current is 3.83 times smaller.' }],
    why: 'The heater takes twice the current at the same 115 V, so twice the power. Power in equals power out. At a fixed 440 V, the supply\'s 6.01 A becomes about **12 A**.',
    foot: 'Lower resistance means more load: the heater takes more current and more power.' },

  { name: 'The 5 Ω heater, worked', mode: 'explore', section: 3,
    text: 'A 5 Ω heater sits on the 115 V side. What current comes from the 440 V supply?\n1. Cover I on the VIR triangle: I2 = 115 ÷ 5 = 23 A.\n2. Amps go the other way, smaller on the high side: I1 = 23 × 115 ÷ 440 = **6.01 A**.\n3. Check: 440 × 6.01 and 115 × 23 both come to about 2.65 kVA.',
    state: { view: 'ratio', R: 5, power: true, controls: [] },
    foot: 'Like a gearbox: the volts drop 3.83 times and the amps rise 3.83 times.' },

  { name: 'Now you: a 20 Ω heater', mode: 'quiz', section: 3,
    task: 'A 20 Ω heater takes 5.75 A from the 115 V side. What current comes from the 440 V supply?',
    state: { view: 'ratio', R: 20, ask: 'I1', controls: [] },
    answer: { value: 1.5, unit: 'A', decimals: 2, accept: [1.51], slips: [
      { value: 22, why: 'That scales the wrong way: 5.75 × 440 ÷ 115. The 440 V side has the higher volts, so it carries the smaller current.' },
      { value: 5.75, why: 'That is the heater\'s current. The supply side has 3.83 times the volts, so its current is 3.83 times smaller.' },
      { value: 0.39, why: 'That divides by the turns ratio squared. The square is for moving ohms across. Current scales by the ratio once.' }] },
    hint: 'Amps go the other way. Scale the heater\'s 5.75 A by 115 ÷ 440.',
    why: '1. Amps go the other way: I1 = I2 × 115 ÷ 440.\n2. Put in the heater\'s current: I1 = 5.75 × 115 ÷ 440.\n3. Multiply, then divide: I1 = **1.50 A**.\nCheck: 440 × 1.50 and 115 × 5.75 both come to about 660 VA.',
    foot: 'Check your answer: volts times amps should match on both sides.' },

  { name: 'What the supply sees', mode: 'explore', section: 4,
    text: 'How big does the 5 Ω heater look from the 440 V side? The supply sees 440 V driving 6.01 A. Cover R on the VIR triangle: 440 ÷ 6.01 = 73.2 Ω.\n\nWhy so much bigger? The volts are 3.83 times higher, and the amps 3.83 times lower. Ohms are volts over amps, so both changes make the ohms bigger. They rise 3.83 × 3.83 times. That is the [[reflected impedance]], the load times the turns ratio squared: `Z1 = Z2 × (N1 ÷ N2)²`.',
    state: { view: 'ratio', R: 5, reflect: true, controls: [] },
    foot: 'Going the other way, from primary to secondary, divide by the ratio squared.' },

  { name: 'Now you: seen from the supply', mode: 'quiz', section: 5,
    task: 'Back to the 20 Ω heater. What resistance does the 440 V supply see?',
    state: { view: 'ratio', R: 20, meters: false, reflect: true, ask: 'Z1', controls: [] },
    answer: { value: 293, unit: 'Ω', decimals: 0, accept: [292, 289], slips: [
      { value: 76.6, why: 'That multiplies by the ratio once: 20 × 3.83. The ratio acts on the volts and on the amps, so square it.' },
      { value: 1.37, why: 'That divides by the ratio squared. Dividing moves ohms from the primary to the secondary. Seen from the supply, multiply.' },
      { value: 5.22, why: 'That divides by the ratio once: 20 ÷ 3.83. Seen from the 440 V side, the ohms get bigger, by the ratio squared.' }] },
    hint: 'Square the turns ratio, then multiply the heater\'s ohms by it.',
    why: '1. Square the turns ratio: (440 ÷ 115)² ≈ 14.64.\n2. Multiply the load by it: Z1 = 20 × 14.64.\n3. Multiply out: Z1 ≈ **293 Ω**.\nCheck: 440 ÷ 1.50 ≈ 293 Ω.',
    foot: 'The 20 Ω heater is an example value.' },

  { name: 'Put it together', mode: 'synthesise', section: 5,
    text: 'Put it together. Slide the heater\'s resistance. Lower ohms mean more load.\n\nThe heater\'s current rises. The supply\'s current rises with it, always 3.83 times smaller. The power bars stay level. The ohms the supply sees follow the heater, always about 14.6 times bigger.',
    read: 'Put it together. Lower ohms mean more load.\n\nThe heater\'s current rises. The supply\'s current rises with it, always 3.83 times smaller. The power bars stay level. The ohms the supply sees follow the heater, always about 14.6 times bigger.',
    state: { view: 'ratio', R: 5, power: true, reflect: true, controls: ['R'] },
    foot: 'These rules are for the ideal transformer. A real one loses a little power.' },

  { name: 'Halve the heater', mode: 'quiz', section: 5,
    task: 'The heater\'s resistance halves. What happens to the resistance the supply sees, and to the supply\'s current?',
    state: { view: 'ratio', R: 2.5, meters: false, reflect: true, ask: 'Z1', controls: [] },
    options: [
      { label: 'Half the ohms, so twice the amps', right: true, why: 'Right. The supply sees the heater times 14.6. Half the heater is half the ohms, and half the ohms draws twice the current.' },
      { label: 'The same ohms, so the same amps', why: 'That treats the reflected ohms as set by the transformer. But they are the load times 14.6. Change the load and they change with it.' },
      { label: 'A quarter the ohms, four times the amps', why: 'That squares the change in the load. Only the turns ratio is squared. The ohms seen follow the heater in step: half the heater, half the ohms.' },
      { label: 'Twice the ohms, so half the amps', why: 'That runs the wrong way. Less heater resistance is more load. The supply sees fewer ohms and draws more current.' }],
    why: 'The supply sees the load times the ratio squared, Z1 = Z2 × 14.6. Halve Z2 and Z1 halves too. On the same 440 V, half the ohms draws **twice the current**.',
    foot: 'As the load takes more current, the supply gives more, in the turns ratio.' },
];
