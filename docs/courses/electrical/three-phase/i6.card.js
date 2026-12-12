// canvas: threephase
// Lesson i6: Measuring three-phase power. A 230 V / 400 V supply (VL: 400). The two-wattmeter load is a
// balanced box drawing 20 A a line, lagging like a motor; its power factor slider runs from 0.3 to 1, so W2
// can fall through zero at 0.5 and go negative below it. The four-wire three-wattmeter board is drawn as a
// comb. One home per quantity: Wt (the meters added) is a readout; each meter's own reading is on the canvas.
// The phase sequence is fixed (L1, L2, L3), so the lesson's point that it decides which meter falls is not shown.
const LESSON = { VP: 230, VL: 400, pf: { min: 0.3, max: 1, step: 0.01, value: 1 }, load: { min: 0, max: 80, step: 5 }, loads: [20, 20, 20] };
const STEPS = [
  { name: 'What a wattmeter reads', mode: 'explore', section: 1,
    text: 'What does a wattmeter actually measure? It has two coils. The [[current coil]] sits in series with a line, so the line current flows through it. The [[voltage coil]] connects across two points.\n\nIt multiplies the voltage by the current, then by the cosine of the angle between them. Here each meter sees its own phase\'s voltage and current. So that cosine is the power factor.\n\nSlide the power factor and watch the readings.',
    read: 'What does a wattmeter actually measure? It has two coils. The [[current coil]] sits in series with a line, so the line current flows through it. The [[voltage coil]] connects across two points.\n\nIt multiplies the voltage by the current, then by the cosine of the angle between them. Here each meter sees its own phase\'s voltage and current. So that cosine is the power factor.',
    state: { connect: 'comb', neutral: 'closed', loads: [20, 20, 20], pf: 0.8, watt: 3, phasor: 'VI', angle: true, controls: ['pf'], work: ['W'] },
    foot: 'Example: a balanced four-wire load drawing 20 A a phase at 230 V.' },

  { name: 'Four wires: three wattmeters', mode: 'explore', section: 2,
    text: 'How do you measure a four-wire star with unequal loads? Use one wattmeter per phase. Each current coil goes in its own line. Each voltage coil goes from that line to the neutral.\n\nThe rule: `P = W1 + W2 + W3`. On the heater board: 9.2 + 13.8 + 18.4 = **41.4 kW**. One meter times three works only on a balanced load.',
    state: { connect: 'comb', neutral: 'closed', loads: [40, 60, 80], pf: 1, watt: 3, phasor: 'VI', readouts: ['Wt'], work: ['W'] },
    foot: 'The heater board: 40, 60 and 80 A at 230 V, at unity power factor.' },

  { name: 'Now you: a heater board', mode: 'quiz', section: 2,
    task: 'Now you. A heater board draws 20 A, 30 A and 50 A at 230 V. What do its three wattmeters add up to, in kW?',
    state: { connect: 'comb', neutral: 'closed', loads: [20, 30, 50], pf: 1, watt: 3, phasor: 'VI', readouts: ['Wt'], ask: 'Wt' },
    answer: { value: 23, unit: 'kW', decimals: 0, slips: [
      { value: 13.8, why: 'That is the meter on L1, times three. That only works on a balanced load. Here the phases differ, so add all three.' },
      { value: 34.5, why: 'That is the meter on L3, times three. The board is unbalanced, so one meter cannot stand for all three.' },
      { value: 39.8, why: 'That uses the line rule, √3 × 230 × 100. Each meter reads one phase: 230 V times its own current. Just add the three.' },
    ] },
    hint: 'Each meter reads 230 V × its current × 1. Add the three.',
    why: '1. Write the rule: P = W1 + W2 + W3.\n2. Heaters run at unity power factor, so each meter reads 230 V × its current: P = 4.6 + 6.9 + 11.5.\n3. Add them: **P = 23 kW**.',
    foot: 'Example values. Heaters run at unity power factor.' },

  { name: 'Three wires: two wattmeters', mode: 'explore', section: 3,
    text: 'What if there is no neutral, as on a three-wire system? Then two wattmeters are enough. Put their current coils in two lines, L1 and L2. Take both voltage coils to the third line, L3.\n\nThe rule: `P = W1 + W2`, balanced or not, star or delta. This is the [[two-wattmeter method]]. Use one meter fewer than the number of wires.',
    state: { connect: 'box', watt: 2, loads: [20, 20, 20], pf: 1, phasor: 'VI', readouts: ['Wt'] },
    foot: 'Example: a balanced 400 V load drawing 20 A in each line.' },

  { name: 'Why two meters are enough', mode: 'explore', section: 4,
    text: 'Why can two meters do the work of three? With three meters, every voltage coil goes to one shared point, the neutral. Move that point, and every meter\'s voltage changes by the same amount. Each reading changes by that amount times its own current.\n\nOn three wires, the three currents add to zero, even on unequal loads. So the changes cancel, and the total stays the same. Put the shared point on L3: its meter reads zero, so leave it out.',
    state: { connect: 'box', watt: 2, loads: [40, 60, 80], pf: 1, phasor: 'sum', chain: true, readouts: ['Wt'], controls: ['load'], ph: 'L1' },
    foot: 'You need this only for the why, not to use the method.' },

  { name: 'How many meters?', mode: 'quiz', section: 4,
    task: 'Many ships run a three-wire 440 V supply. This board is four-wire, with current in its neutral. How many wattmeters does each need?',
    state: { connect: 'comb', neutral: 'closed', loads: [40, 60, 80], pf: 1, phasor: 'sum', chain: true, ask: 'Wt' },
    options: [
      { label: 'Two, then three', right: true, why: 'Right. Three wires need two meters. Four wires with current in the neutral need three.' },
      { label: 'Three, then three', why: 'Three wires need only two. With no neutral, the line currents add to zero. So two meters read the whole power.' },
      { label: 'Two, then two', why: 'Two meters work on four wires only when the neutral carries nothing. Here it carries 34.6 A. So the line currents do not add to zero, and you need three.' },
      { label: 'Three, then four', why: 'That is one meter per wire. Use one meter fewer than the number of wires: two for three wires, three for four.' },
    ],
    why: 'One meter fewer than the wires: **two** for the ship\'s three wires, **three** for the board\'s four.',
    foot: 'The board is the 40, 60 and 80 A heater board: 34.6 A in its neutral.' },

  { name: 'What the two readings tell you', mode: 'explore', section: 5,
    text: 'On a balanced load, do the two meters read the same? Only at unity power factor. Each sees a line voltage and a line current 30° apart. One meter\'s voltage is 30° ahead of its current, the other\'s 30° behind.\n\nNow let the current lag by φ. One meter\'s angle becomes 30° − φ, the other\'s 30° + φ. Lower the power factor and watch W2 fall.',
    read: 'On a balanced load, do the two meters read the same? Only at unity power factor. Each sees a line voltage and a line current 30° apart. One meter\'s voltage is 30° ahead of its current, the other\'s 30° behind.\n\nNow let the current lag by φ. One meter\'s angle becomes 30° − φ, the other\'s 30° + φ. As the power factor falls, W2 falls.',
    state: { connect: 'box', watt: 2, loads: [20, 20, 20], pf: 1, phasor: 'meters', controls: ['pf'], readouts: ['Wt'], work: ['W'] },
    still: { pf: 0.5 },
    foot: 'A balanced 400 V load drawing 20 A in each line, lagging like a motor.' },

  { name: 'Reading the pair', mode: 'quiz', section: 5,
    task: 'On this balanced load, W1 reads 6.44 kW and W2 reads −0.895 kW. What does that tell you?',
    state: { connect: 'box', watt: 2, loads: [20, 20, 20], pf: 0.4, phasor: 'meters', ask: 'angle' },
    options: [
      { label: 'The power factor is below 0.5', right: true, why: 'Right. W2 reads zero at 0.5. Below 0.5 its angle passes 90°, so it reads negative.' },
      { label: 'The power factor is between 0.5 and 1', why: 'Between 0.5 and 1, both meters read above zero. One reads less than the other, but neither goes negative.' },
      { label: 'W2 is wired the wrong way round', why: 'A negative reading is normal here. Below a power factor of 0.5, W2\'s angle passes 90°. Its cosine is then negative.' },
      { label: 'The load must be unbalanced', why: 'The readings differ on a balanced load too. They match only at unity power factor. As the power factor falls, they spread apart.' },
    ],
    why: 'At 0.5, W2\'s angle is 30° + 60° = 90°, so it reads zero. Below 0.5 it reads negative. So **the power factor is below 0.5**: here, 0.4.',
    foot: 'A balanced 400 V load drawing 20 A in each line.' },

  { name: 'Worked: a motor on two wattmeters', mode: 'explore', section: 6,
    text: 'Say a balanced 400 V motor draws 20 A at a power factor of 0.8. The meters read 7.94 kW and 3.14 kW. What power does it take?\n1. Write the rule: P = W1 + W2.\n2. Put in the readings: P = 7.94 kW + 3.14 kW.\n3. Add them: **P = 11.08 kW**, about 11.1 kW.\n4. Check with the power rule: P = 1.732 × 400 × 20 × 0.8 = 11.1 kW.',
    state: { connect: 'box', watt: 2, loads: [20, 20, 20], pf: 0.8, phasor: 'VI', angle: true, readouts: ['Wt'], work: ['W'] },
    foot: 'Both readings are above zero, so the power factor is between 0.5 and 1.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. The phasors show φ, the load\'s own angle. The working shows W1 at 30° − φ and W2 at 30° + φ. Slide the power factor: their sum is always the whole power.\n\nOn a balanced load the pair also tells you the power factor. Equal readings mean unity. One at zero means 0.5. One negative means below 0.5.',
    read: 'Put it together. The phasors show φ, the load\'s own angle. The working shows W1 at 30° − φ and W2 at 30° + φ. Their sum is always the whole power.\n\nOn a balanced load the pair also tells you the power factor. Equal readings mean unity. One at zero means 0.5. One negative means below 0.5.',
    state: { connect: 'box', watt: 2, loads: [20, 20, 20], pf: 1, phasor: 'VI', angle: true, controls: ['pf'], readouts: ['Wt'], work: ['W'] },
    still: { pf: 0.5 },
    foot: 'Many ships run a three-wire 440 V system. There, two wattmeters read the power of any load.' },

  { name: 'Now you: a negative reading', mode: 'quiz', section: 6,
    task: 'Now you. On a balanced load, W1 reads 6.17 kW and W2 reads −1.32 kW. What power does the load take?',
    state: { connect: 'box', watt: 2, loads: [20, 20, 20], pf: 0.35, phasor: 'meters', readouts: ['Wt'], ask: 'angle' },
    answer: { value: 4.85, unit: 'kW', decimals: 2, slips: [
      { value: 7.49, why: 'That adds the size of the negative reading. A negative reading is taken away. So P = 6.17 − 1.32.' },
      { value: 6.17, why: 'That leaves W2 out. Both meters count, even when one reads below zero. Take its size away from W1.' },
    ] },
    hint: 'P = W1 + W2, and W2 is negative.',
    why: '1. Write the rule: P = W1 + W2.\n2. Put in the readings: P = 6.17 kW + (−1.32 kW).\n3. Take its size away: **P = 4.85 kW**. The negative reading means the power factor is below 0.5.',
    foot: 'Example readings on a 400 V load drawing 20 A in each line.' },
];
