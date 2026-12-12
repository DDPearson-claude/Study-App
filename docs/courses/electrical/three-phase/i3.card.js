// canvas: threephase
// Lesson i3: Delta connection. LESSON.VL is 400 (nominal: line values 400 V, phase values 230 V). Three 40 Ω heater
// elements (an example) unless a step sets R. Readouts hold VL, VP, IL, IP and P, so the canvas never prints them:
// the subtraction's closing arrow is plain "IL", and the 'half' working is left out (the card's words carry it).
// Every step sets the connection and R, so Back keeps them right. Imax 10: the plain current arrows ('I') never
// draw more than a 10 A load current, so they are sized for that, not for the 17.3 A line current.
const LESSON = { VL: 400, R: 40, Imax: 10 };
const STEPS = [
  { name: 'Loads in a ring', mode: 'explore', section: 1,
    text: 'What if you join the three loads end to end, instead of to a star point? They close into a triangle. A line feeds each corner. It looks like the Greek letter Δ, so this is a [[delta connection]].\n\nThere is no star point, so there is no neutral. Switch to Star to see the same loads with one.',
    read: 'What if you join the three loads end to end, instead of to a star point? They close into a triangle. A line feeds each corner. It looks like the Greek letter Δ, so this is a [[delta connection]].\n\nThere is no star point, so there is no neutral. Three lines are all it needs.',
    state: { connect: 'delta', R: 40, phasor: 'V', controls: ['conn'] },
    foot: 'Three lines and no neutral make a three-wire system. Many ships use one at 440 V.' },

  { name: 'Each load across two lines', mode: 'explore', section: 2,
    text: 'What voltage does each load get? Both of its ends sit on lines. So it gets the voltage between those two lines.\n\nThe rule: in delta, `VL = VP`. On a UK supply that is 400 V. Switch to Star, and each load drops to 230 V, the phase voltage.',
    read: 'What voltage does each load get? Both of its ends sit on lines. So it gets the voltage between those two lines.\n\nThe rule: in delta, `VL = VP`. On a UK supply that is 400 V. In star, the same load gets only 230 V, the phase voltage.',
    state: { connect: 'delta', R: 40, phasor: 'V', readouts: ['VL', 'VP'], controls: ['conn'] },
    foot: 'On the right, V12 is the voltage across the load from L1 to L2.' },

  { name: 'Two currents meet', mode: 'quiz', section: 2,
    task: 'Each load carries 10 A. At corner L1, two load currents meet, 120° out of step. What does line L1 carry?',
    options: [
      { label: '17.3 A', right: true, why: 'The two currents are 120° apart, so they never fully add or fully cancel. The line carries 17.3 A, between 0 and 20.' },
      { label: '20 A', why: 'That adds 10 + 10 as plain numbers. The two currents are 120° out of step, so they never fully add.' },
      { label: '0 A', why: 'That takes 10 from 10 as plain numbers. The currents are 120° apart, so they never fully cancel.' },
      { label: '10 A', why: 'That treats the line as in series with one load, as in star. In delta two loads meet at each corner, so the line carries both.' },
    ],
    why: 'The line current is one load current minus the other, as arrows 120° apart. That gives 17.3 A. The next steps show why.',
    state: { connect: 'delta', R: 40, phasor: 'sub', of: 'I', build: 0, readouts: ['IL'], ask: 'IL' },
    foot: 'Example loads: three 40 Ω elements on 400 V. Each carries 400 ÷ 40 = 10 A.' },

  { name: 'Turn one round', mode: 'explore', section: 3,
    text: 'Count each load\'s current the same way round the ring. At corner L1, I12 leaves and I31 arrives. In equals out at a corner: IL + I31 = I12. So IL = I12 − I31.\n\nHow do you subtract an arrow? Turn it round. Here I31 swings round to point the other way. Then add it to I12, head to tail.',
    state: { connect: 'delta', R: 40, phasor: 'sub', of: 'I', build: 1, readouts: ['IP'] },
    foot: 'I12 is the current in the load between L1 and L2.' },

  { name: 'The 30° triangle', mode: 'explore', section: 4,
    text: 'Join the turned I31 to the tip of I12. The arrow that closes the triangle is the line current, IL.\n\nTurning I31 swung it 180°, so the 120° gap became 180° − 120° = 60°. A straight line is 180°, so 180° − 60° = 120° is left inside the joint. The two 10 A sides are equal, so the other two angles match. They share the 60° left over: 30° each.',
    state: { connect: 'delta', R: 40, phasor: 'sub', of: 'I', build: 2, angles: true, readouts: ['IP', 'IL'] },
    foot: 'A triangle\'s three angles always add up to 180°.' },

  { name: 'Halve it: CAH', mode: 'explore', section: 4,
    text: 'Halve the triangle. Each half has one load current, IP, as its long side, and a 30° angle. Half of IL sits next to the 30°. Cover A in CAH: half of IL = cos 30° × IP.\n1. Put in 10 A: half of IL = 0.866 × 10 = 8.66 A.\n2. Double it: IL = 2 × 8.66 = **17.3 A**.\nAnd 2 × 0.866 = 1.732, which is √3. So the rule: in a balanced delta, `IL = √3 × IP`.',
    state: { connect: 'delta', R: 40, left: 'rule', rule: 'CAH', cover: 'A', of: 'I', phasor: 'sub', build: 3, readouts: ['IP', 'IL'] },
    foot: '√3 is the same factor as in star. In delta it goes on the current.' },

  { name: 'Three 40 Ω elements', mode: 'explore', section: 5,
    text: 'Say a workshop heater has three 40 Ω elements, in delta on 400 V. What does each line carry? Remember "star: the volts get √3; delta: the amps do".\n1. Find the voltage: VP = VL = 400 V.\n2. Cover I in the VIR triangle. V sits over R, so divide: IP = 400 ÷ 40 = 10 A.\n3. Give the amps the √3: IL = 1.732 × 10 = **17.3 A**.',
    state: { connect: 'delta', R: 40, right: 'rule', rule: 'VIR', cover: 'I', readouts: ['VP', 'IP', 'IL'] },
    foot: 'Each element carries 10 A. A clamp meter on any line reads 17.3 A.' },

  { name: 'Now you: 25 Ω elements', mode: 'quiz', section: 5,
    task: 'Three 25 Ω elements are linked in delta on 400 V. What does each line carry?',
    answer: { value: 27.7, unit: 'A', decimals: 1, slips: [
      { value: 16, why: 'That is each element\'s current, IP = 400 ÷ 25. In delta the line carries √3 times that.' },
      { value: 9.24, why: 'That divides by √3, or gives each element 230 V as in star. In delta each element gets 400 V, and the line carries √3 times its current.' },
      { value: 32, why: 'That adds two element currents as plain numbers. They are 120° apart, so the line gets 1.732 times one, not 2 times.' },
      { value: 15.9, why: 'That gives each element 230 V, as in star. In delta each element gets the full 400 V.' },
    ] },
    hint: 'Find each element\'s current first: IP = 400 ÷ 25. Then give the amps the √3.',
    why: '1. Find the voltage: VP = VL = 400 V.\n2. Cover I in the VIR triangle. V sits over R, so divide: IP = 400 ÷ 25 = 16 A.\n3. Give the amps the √3: IL = 1.732 × 16 = **27.7 A**.',
    state: { connect: 'delta', R: 25, phasor: 'sub', of: 'I', build: 2, readouts: ['VP', 'IP', 'IL'], ask: 'IL' },
    foot: 'Example elements, 25 Ω each.' },

  { name: 'The same loads in star', mode: 'explore', section: 6,
    text: 'Rewire the 40 Ω elements in star. Each gets 230 V, the line voltage divided by √3. The resistance stays the same, so the current drops by √3 too: 230 ÷ 40 = 5.75 A.\n\nIn star the line current is the element\'s current, 5.75 A. In delta it was 17.3 A, three times as much. Switch between Star and Delta to compare.',
    read: 'Rewire the 40 Ω elements in star. Each gets 230 V, the line voltage divided by √3. The resistance stays the same, so the current drops by √3 too: 230 ÷ 40 = 5.75 A.\n\nIn star the line current is 5.75 A too, against 17.3 A in delta.',
    state: { connect: 'star', R: 40, phasor: 'I', readouts: ['VP', 'IP', 'IL'], controls: ['conn'] },
    foot: 'The same three 40 Ω elements, on the same 400 V supply.' },

  { name: 'Now you: 25 Ω in star', mode: 'quiz', section: 6,
    task: 'Now link the three 25 Ω elements in star, on the same supply. What does each line carry?',
    answer: { value: 9.2, unit: 'A', decimals: 1, slips: [
      { value: 16, why: 'That gives each element 400 V, as in delta. In star each gets the phase voltage, 230 V.' },
      { value: 15.9, why: 'That puts √3 on the current. In star the √3 goes on the volts, and the line current equals the element\'s current.' },
      { value: 27.7, why: 'That is the delta line current. In star the voltage drops by √3, and so does the current.' },
      { value: 5.31, why: 'That divides by √3 again. The 230 V already has the √3 taken off. In star the line current equals the element\'s current.' },
    ] },
    hint: 'In star each element gets 230 V. Then cover I in the VIR triangle: V over R.',
    why: '1. Find the voltage in star: VP = 230 V.\n2. Cover I in the VIR triangle. V sits over R, so divide: IP = 230 ÷ 25 = 9.2 A.\n3. In star, IL = IP = **9.2 A**.\nThat is a third of the 27.7 A in delta.',
    state: { connect: 'star', R: 25, phasor: 'I', right: 'rule', rule: 'VIR', cover: 'I', readouts: ['IP', 'IL'], ask: 'IL' },
    foot: 'The supply stays at 400 V between lines and 230 V to neutral.' },

  { name: 'A third of the power', mode: 'synthesise', section: 6,
    text: 'Power is volts times amps. In star, both fall by √3. So the power falls by √3 × √3 = 3.\n\nIn delta, each 40 Ω element gives 400 × 10 = 4 kW: 12 kW in all. In star, each gives 230 × 5.75, about 1.3 kW: about 4 kW in all. Switch between them and watch the power.',
    read: 'Power is volts times amps. In star, both fall by √3. So the power falls by √3 × √3 = 3.\n\nIn delta, each 40 Ω element gives 400 × 10 = 4 kW: 12 kW in all. In star, each gives 230 × 5.75, about 1.3 kW: about 4 kW in all. The line current is a third too.',
    state: { connect: 'delta', R: 40, phasor: 'I', readouts: ['IL', 'P'], controls: ['conn'] },
    foot: 'A star-delta starter uses this: a motor starts in star, then runs in delta.' },

  { name: 'Elements rated for 230 V', mode: 'quiz', section: 6,
    task: 'These elements are rated for 230 V, as in star. Someone links them in delta on 400 V. How much power does each give, against its rating?',
    options: [
      { label: 'About three times its rating', right: true, why: 'Its voltage rises by √3, and so does its current. So its power rises by √3 × √3 = 3.' },
      { label: 'About 1.7 times its rating', why: 'That counts only the voltage rising by √3. The current rises by √3 too, so the power rises by 3.' },
      { label: 'Its rated power, no more', why: 'The elements stay the same, but their voltage does not. 400 V pushes more current than 230 V, so they give far more power.' },
    ],
    why: 'In delta each element gets 400 V, √3 times its 230 V. Its current rises by √3 too. So its power is about three times: 4 kW against about 1.3 kW.',
    state: { connect: 'delta', R: 40, phasor: 'I', readouts: ['VP', 'P'], controls: ['conn'], ask: 'P' },
    foot: 'Check the rating plate before you link a load in delta.' },
];
