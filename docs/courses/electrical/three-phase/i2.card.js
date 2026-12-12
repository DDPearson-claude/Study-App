// canvas: threephase
// Lesson i2: Star connection. LESSON.VL is left unset, so the line voltage is worked from the 230 V phase voltage:
// 398.4 V (400 V is the nominal figure, said in words). Loads are example heaters set by what they draw at 230 V.
// No readouts: every value's home is the canvas (the meters, V1's label, the subtraction's labels, the working lines).
// The VL voltmeter and the 'half' working never share a step. Every step sets VP and the loads, so Back keeps them right.
const LESSON = { load: { min: 0, max: 20, step: 5 } };
const STEPS = [
  { name: 'The star', mode: 'explore', section: 1,
    text: 'How do you join three loads to a three-phase supply? In a star, one end of each load goes to its own line. The other three ends join at one point, the star point. The neutral runs from there.\n\nDrawn out, the loads make a Y: a [[star connection]]. On the right, the three phase voltages are equal arrows, 120° apart. Slide the phase voltage: they stay equal and 120° apart.',
    read: 'How do you join three loads to a three-phase supply? In a star, one end of each load goes to its own line. The other three ends join at one point, the star point. The neutral runs from there.\n\nDrawn out, the loads make a Y: a [[star connection]]. On the right, the three phase voltages are equal arrows, 120° apart.',
    state: { connect: 'star', VP: 230, loads: [10, 10, 10], phasor: 'V', values: true, controls: ['VP'] },
    foot: 'On the right, the UK supply: 230 V from each line to neutral, 120° apart.' },

  { name: 'Phase and line values', mode: 'explore', section: 1,
    text: 'Phase values belong to one load. The [[phase voltage]], VP, is across one load, from its line to the star point. The phase current, IP, flows through one load.\n\nLine values are what you measure on the lines. The line current, IL, flows in one line.',
    state: { connect: 'star', VP: 230, loads: [10, 10, 10], phasor: 'V', values: true, meters: ['VP'] },
    foot: 'In the UK, 230 V is declared between each line and neutral.' },

  { name: 'The line current', mode: 'quiz', section: 1,
    task: 'Each load now draws 15 A. What does the ammeter in L1 read?',
    answer: { value: 15, unit: 'A', decimals: 0, slips: [
      { value: 26, why: 'That puts √3 on the current: 1.732 × 15. In star, the line and its load are in series, so they carry the same current.' },
      { value: 8.66, why: 'That divides by √3. Nothing branches off between L1 and its load, so the current cannot shrink on the way.' },
      { value: 45, why: 'That adds all three loads. The ammeter in L1 carries only L1\'s load current. The others flow in their own lines.' },
    ] },
    hint: 'Follow L1 to its load. Does anything branch off on the way?',
    why: '1. Follow L1 to its load: nothing branches off.\n2. So the line and its load are in series: IL = IP.\n3. IL = **15 A**.',
    state: { connect: 'star', VP: 230, loads: [15, 15, 15], phasor: 'V', meters: ['IL'], ask: 'IL' },
    foot: 'Example loads, each drawing 15 A at 230 V.' },

  { name: 'Line current equals phase current', mode: 'explore', section: 2,
    text: 'Nothing branches off between a line and its load. So they are in series, and series current is the same all the way round.\n\nThe rule: in star, `IL = IP`. Change L1\'s load. The ammeter in L1 follows it, balanced or not.',
    read: 'Nothing branches off between a line and its load. So they are in series, and series current is the same all the way round.\n\nThe rule: in star, `IL = IP`. Whatever L1\'s load draws, the ammeter in L1 reads the same, balanced or not.',
    state: { connect: 'star', VP: 230, loads: [15, 15, 15], phasor: 'V', values: true, meters: ['IL'], controls: ['load'], ph: 'L1' },
    foot: 'A clamp meter on any line of a star reads that line\'s load current.' },

  { name: 'The voltage between two lines', mode: 'quiz', section: 2,
    task: 'V1 and V2 are each 230 V, 120° apart. What does a voltmeter between L1 and L2 read?',
    options: [
      { label: '398.4 V', right: true, why: 'The meter reads V1 minus V2, two arrows 120° apart. That gives 398.4 V, called 400 V.' },
      { label: '460 V', why: 'That adds 230 + 230 as plain numbers. The meter reads the difference of two arrows 120° apart, which is less.' },
      { label: '230 V', why: 'That is one load\'s voltage, the phase voltage. The meter spans two loads, from L1 to L2, so it reads more.' },
      { label: '0 V', why: 'That would be right only if L1 and L2 were in step. They are 120° apart, so a voltage sits between them.' },
    ],
    why: 'The meter reads how far L1 is above L2: V1 − V2. Two 230 V arrows 120° apart differ by 398.4 V, not 460 V. The next steps show why.',
    state: { connect: 'star', VP: 230, loads: [10, 10, 10], phasor: 'V', values: true, meters: ['VL'], ask: 'VL' },
    foot: 'Example loads, each drawing 10 A at 230 V.' },

  { name: 'Turn V2 round', mode: 'explore', section: 3,
    text: 'The meter reads how far L1 is above L2: V1 minus V2. Think of two shelves measured from the floor. The gap is one height minus the other. This gap is the [[line voltage]], VL.\n\nHow do you subtract an arrow? Minus V2 is just V2 turned round. Then add it to V1, head to tail.',
    state: { connect: 'star', VP: 230, loads: [10, 10, 10], phasor: 'sub', build: 1, meters: ['VL'] },
    foot: 'Turning an arrow round swings it through 180°.' },

  { name: 'The 30° triangle', mode: 'explore', section: 4,
    text: 'How long is that arrow? Here the turned V2 sits on V1\'s tip. Turning it swung it 180°, so the 120° gap became 180° − 120° = 60°. A straight line is 180°, so 180° − 60° = 120° is left inside the joint.\n\nThe two 230 V sides are equal, so the other two angles match. They share the 60° left over: 30° each.',
    state: { connect: 'star', VP: 230, loads: [10, 10, 10], phasor: 'sub', build: 2, angles: true, meters: ['VL'] },
    foot: 'A triangle\'s three angles always add up to 180°.' },

  { name: 'Halve it: CAH', mode: 'explore', section: 4,
    text: 'Halve the triangle. Each half has a 230 V hypotenuse, its long side, and a 30° angle. Half of VL sits next to the 30°. Cover A in CAH: `A = C × H`.\n1. Write the rule: half of VL = cos 30° × 230.\n2. Multiply: half of VL = 0.866 × 230 = 199.2 V.\n3. Double it: VL = 2 × 199.2 = **398.4 V**.\nThat rounds to 400 V, the UK\'s nominal line voltage.',
    state: { connect: 'star', VP: 230, loads: [10, 10, 10], left: 'rule', rule: 'CAH', cover: 'A', phasor: 'sub', build: 3, work: ['half'] },
    foot: 'cos 30° = 0.866, on any calculator set to degrees.' },

  { name: 'Now you: a 200 V phase', mode: 'quiz', section: 4,
    task: 'Say the phase voltage is 200 V, an example. What line voltage does the triangle give?',
    answer: { value: 346.4, unit: 'V', decimals: 1, slips: [
      { value: 400, why: 'That adds 200 + 200 as plain numbers. The two arrows are 120° apart, so the line voltage is less than their sum.' },
      { value: 173.2, why: 'That is half of VL, one half of the triangle. Double it for the whole line voltage.' },
      { value: 200, why: 'That is the phase voltage, one load\'s voltage. The line voltage spans two loads, so it is bigger.' },
    ] },
    hint: 'Cover A in CAH: half of VL = cos 30° × 200. Then double it.',
    why: '1. Write the rule: half of VL = cos 30° × 200.\n2. Multiply: half of VL = 0.866 × 200 = 173.2 V.\n3. Double it: VL = 2 × 173.2 = **346.4 V**.',
    state: { connect: 'star', VP: 200, loads: [10, 10, 10], left: 'rule', rule: 'CAH', cover: 'A', phasor: 'sub', build: 3, work: ['half'], ask: 'VL' },
    foot: '200 V is just an example, to practise the method.' },

  { name: 'Root three', mode: 'explore', section: 5,
    text: 'The last steps worked out VL = 2 × cos 30° × VP. And 2 × cos 30° = 1.732, which is √3. So in a balanced star, `VL = √3 × VP`. To go back, divide: `VP = VL ÷ √3`.\n\nSlide VP: the triangle keeps its shape. Remember it as "star: the volts get √3; delta: the amps do".',
    read: 'The last steps worked out VL = 2 × cos 30° × VP. And 2 × cos 30° = 1.732, which is √3. So in a balanced star, `VL = √3 × VP`. To go back, divide: `VP = VL ÷ √3`.\n\nAs VP changes, the triangle keeps its shape. Remember it as "star: the volts get √3; delta: the amps do".',
    state: { connect: 'star', VP: 230, loads: [10, 10, 10], phasor: 'sub', build: 2, meters: ['VL', 'VP'], controls: ['VP'], work: ['VL'] },
    foot: 'Going back: 400 ÷ 1.732 = 231 V, the 230 V phase voltage you know.' },

  { name: 'Two voltages from one supply', mode: 'synthesise', section: 6,
    text: 'A four-wire star gives two voltages. Single-phase loads go from a line to neutral, on 230 V. Three-phase loads go across the lines, on the nominal 400 V.\n\nThe neutral carries the three line currents added. Balanced, they add to zero. Change a load and watch the neutral\'s current grow.',
    read: 'A four-wire star gives two voltages. Single-phase loads go from a line to neutral, on 230 V. Three-phase loads go across the lines, on the nominal 400 V.\n\nThe neutral carries the three line currents added. Balanced, they add to zero. Unequal loads leave some current over, and the neutral carries that.',
    state: { connect: 'star', VP: 230, loads: [20, 20, 20], phasor: 'sum', chain: true, meters: ['VL', 'VP', 'IN'], controls: ['load'], ph: 'L1' },
    foot: 'The meter shows 398.4 V, worked from 230 V. The nominal figure is 400 V.' },

  { name: 'Heaters in star', mode: 'quiz', section: 6,
    task: 'A heater has three 46 Ω elements in star, on a 400 V supply. What does each line carry?',
    answer: { value: 5, unit: 'A', decimals: 1, slips: [
      { value: 8.7, why: 'That gives one element the full 400 V, or puts √3 on the current. In star each element gets the phase voltage, 400 ÷ 1.732 = 231 V.' },
      { value: 2.9, why: 'That divides by √3 twice. Divide once for the element\'s voltage. Then the line current equals the element\'s current.' },
      { value: 15, why: 'That adds three elements\' currents. Each line carries only its own element\'s current.' },
    ] },
    hint: 'First find each element\'s voltage: VP = VL ÷ 1.732. Then cover I in the VIR triangle: V over R.',
    why: '1. Find the element\'s voltage: VP = 400 ÷ 1.732 = 231 V.\n2. Cover I in the VIR triangle. V sits over R, so divide: IP = 231 ÷ 46 = 5.0 A.\n3. In star, IL = IP = **5.0 A**.',
    state: { connect: 'star', VP: 230, R: 46, phasor: 'V', right: 'rule', rule: 'VIR', cover: 'I', meters: ['IL'], ask: 'IL' },
    foot: 'Example elements, 46 Ω each.' },
];
