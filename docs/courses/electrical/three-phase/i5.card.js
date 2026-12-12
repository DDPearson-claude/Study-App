// canvas: threephase
// Lesson i5: Unbalanced star loads and the neutral. Heaters on a four-wire 230 V / 400 V supply (VL: 400), each
// load set by the current it draws at 230 V. The load slider (one phase at a time) runs 0 to 80 A in 5 A steps.
// One home per quantity: no readouts, so the neutral current lives on the canvas (its arrow, or its ammeter).
const LESSON = { VP: 230, VL: 400, load: { min: 0, max: 80, step: 5 }, loads: [40, 40, 40] };
const STEPS = [
  { name: 'What the neutral carries', mode: 'explore', section: 1,
    text: 'Where does each load\'s current go back to the supply? On a four-wire star, it goes back along the neutral. So the neutral carries all three currents added together.\n\nThe rule: the neutral current is the [[phasor sum]] of the three currents. That means you add them as arrows. Equal loads cancel, so the neutral carries nothing. Change one load and watch.',
    read: 'Where does each load\'s current go back to the supply? On a four-wire star, it goes back along the neutral. So the neutral carries all three currents added together.\n\nThe rule: the neutral current is the [[phasor sum]] of the three currents. That means you add them as arrows. Equal loads cancel, so the neutral carries nothing.',
    state: { loads: [60, 60, 60], phasor: 'I', meters: ['I3', 'IN'], controls: ['load'], ph: 'L3' },
    still: { L3: 30 },
    foot: 'Heaters, each set by the current it draws at 230 V.' },

  { name: 'Adding the arrows head to tail', mode: 'explore', section: 2,
    text: 'How do you add three currents that peak at different moments? Draw each as an arrow, as long as its current. Heater currents sit 120° apart, just like their voltages. Lay the arrows head to tail.\n\nEqual arrows close into a triangle, so their sum is zero. Unequal arrows leave a gap. The arrow that closes the gap is the neutral current.',
    state: { loads: [60, 60, 60], phasor: 'sum', chain: true, meters: ['I3'], controls: ['load'], ph: 'L3' },
    still: { L3: 30 },
    foot: 'Each arrow\'s length is its current in amps.' },

  { name: 'Predict the neutral', mode: 'quiz', section: 2,
    task: 'Heaters draw 20 A on L1 and L2, and 50 A on L3. What does the neutral carry?',
    state: { loads: [20, 20, 50], phasor: 'sum', chain: true, meters: ['I3'], ask: 'IN' },
    options: [
      { label: '30 A', right: true, why: 'Right. 20 A on each phase is a balanced set, so it cancels. Only 30 A on L3 is left over.' },
      { label: '90 A', why: 'That adds the currents as plain numbers. They sit 120° apart, so most of them cancel. Add them as arrows, head to tail.' },
      { label: '50 A', why: 'That is all of L3\'s current. But 20 A of it cancels with L1 and L2. Only the part they do not share flows in the neutral.' },
      { label: '0 A', why: 'Zero is right only when all three currents match. Here L3 carries more, so the arrows leave a gap.' },
    ],
    why: 'Take out the part all three share: 20 A on each cancels. That leaves 0 + 0 + 30 A. So the neutral carries **30 A**.',
    foot: 'Example values: a board of heaters.' },

  { name: 'Worked: 40 A, 60 A and 80 A', mode: 'explore', section: 3,
    text: 'Say heaters draw 40 A, 60 A and 80 A. What flows in the neutral?\n1. Add them as arrows: `IN = I1 + I2 + I3`.\n2. Put in the currents: IN = 40 A + 60 A + 80 A.\n3. Take out the part all three share. 40 A each cancels: IN = 0 + 20 A + 40 A.\n4. Lay the two leftovers head to tail: 20 A on L2, then 40 A on L3.\n5. Read the closing arrow: **IN = 34.6 A**.',
    state: { loads: [40, 60, 80], phasor: 'sum', chain: true, meters: ['I3'] },
    foot: 'The closing arrow matches no phase: it points its own way.' },

  { name: 'The trap, and a formula', mode: 'explore', section: 4,
    text: 'Why not take the smallest from the biggest? 80 − 40 = 40 A. That treats L1 and L3 as pointing opposite ways. They sit 120° apart, so that answer is wrong.\n\nAs a formula, for loads at the same power factor:\n`IN = √(I1² + I2² + I3² − I1×I2 − I2×I3 − I3×I1)`\nSquare each and add. Take away each pair multiplied. Then take the root.\n1. IN = √(1600 + 3600 + 6400 − 2400 − 4800 − 3200).\n2. IN = √1200 = **34.6 A**, as the drawing gives.',
    state: { loads: [40, 60, 80], phasor: 'sum', meters: ['I3', 'IN'] },
    foot: 'The shortcut, biggest minus smallest, works only when two currents are equal.' },

  { name: 'Now you: 30 A, 50 A and 60 A', mode: 'quiz', section: 4,
    task: 'Now you. Heaters draw 30 A on L1, 50 A on L2 and 60 A on L3. What does the neutral carry?',
    state: { loads: [30, 50, 60], phasor: 'sum', chain: true, meters: ['I3'], ask: 'IN' },
    answer: { value: 26.5, unit: 'A', decimals: 1, slips: [
      { value: 30, why: 'That is the biggest minus the smallest, 60 − 30. L1 and L3 sit 120° apart, not opposite. That shortcut works only when two currents are equal.' },
      { value: 140, why: 'That adds the currents as plain numbers. They sit 120° apart, so most of them cancel. Add them as arrows, or use the formula.' },
      { value: 36.1, why: 'That leaves out the pairs multiplied together. Square each and add, take away each pair, then take the root.' },
    ] },
    hint: 'Take 30 A off each first. Then IN = √(20² + 30² − 20 × 30).',
    why: '1. Take out the part all three share, 30 A each: 0, 20 A and 30 A are left.\n2. Use the formula on them: IN = √(20² + 30² − 20 × 30).\n3. Square and multiply: IN = √(400 + 900 − 600).\n4. Add up: IN = √700.\n5. Take the root: **IN = 26.5 A**.',
    foot: 'Example values: a board of heaters, all at the same power factor.' },

  { name: 'When the neutral breaks', mode: 'explore', section: 5,
    text: 'What if the neutral comes loose? With equal loads, nothing changes: it carried nothing. With unequal loads, the leftover current has no neutral to flow in. So the three line currents must add to zero by themselves. Each load\'s current depends on the voltage across it. So the load\'s star point shifts, or floats, until they do. This fault is an [[open neutral]].\n\nOpen the neutral. Then turn one load down.',
    read: 'What if the neutral comes loose? With equal loads, nothing changes: it carried nothing. With unequal loads, the leftover current has no neutral to flow in. So the three line currents must add to zero by themselves. Each load\'s current depends on the voltage across it. So the load\'s star point shifts, or floats, until they do. This fault is an [[open neutral]].',
    state: { loads: [40, 40, 40], phasor: 'float', controls: ['neutral', 'load'], ph: 'L1' },
    still: { neutral: false, L1: 15 },
    foot: 'Red marks a load above 253 V: 230 V plus 10%, the top of the supply\'s allowed range.' },

  { name: 'Which voltage rises?', mode: 'quiz', section: 5,
    task: 'Heaters draw 10 A on L1, and 50 A on each of L2 and L3. The neutral breaks. What happens to their voltages?',
    state: { loads: [10, 50, 50], neutral: 'open', phasor: 'float', ask: 'VA' },
    options: [
      { label: 'L1\'s rises; L2\'s and L3\'s fall', right: true, why: 'Right. The light load has the biggest resistance, so it takes the biggest share. L1 rises past 300 V.' },
      { label: 'L1\'s falls; L2\'s and L3\'s rise', why: 'That gives the high voltage to the heavy loads. A heavy load has a small resistance, so it takes a small share. The star point moves towards the heavy loads.' },
      { label: 'All three stay at 230 V', why: 'That holds only when the loads are equal. Here the neutral was carrying 40 A. With it gone, the star point has to move.' },
    ],
    why: 'The star point moves towards the heavy loads. So **the light load\'s voltage rises**, and the heavy loads\' fall. The light load can rise towards line voltage.',
    foot: 'Example values: a board of heaters.' },

  { name: 'Why the light load gets the high voltage', mode: 'explore', section: 6,
    text: 'Why the light load? It is just two resistors in series. With L3 off, the L1 and L2 heaters sit in series across the 400 V between L1 and L2.\n1. Cover R in VIR, so divide: L1\'s heaters are 230 ÷ 10 = 23 Ω. L2\'s are 230 ÷ 50 = 4.6 Ω.\n2. Compare them: 23 : 4.6 = 5 : 1. The same current flows through both, so the bigger resistance takes the bigger share.\n3. Find one part: 5 + 1 = 6 parts, so 400 V ÷ 6 = 66.7 V.\n4. Share it out: **L1 gets 333 V**, and L2 gets 66.7 V.',
    state: { loads: [10, 50, 0], neutral: 'open', phasor: 'float' },
    foot: 'Example values. L3 is off.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together on the 40, 60 and 80 A board. With the neutral sound, each load gets 230 V. The neutral carries the 34.6 A left over.\n\nOpen it. The star point moves towards L3, the heaviest load. L1, the lightest, rises to about 270 V. The light load can rise towards line voltage. That damages most single-phase equipment. Never disconnect a shared neutral with a phase live. Isolate all three and prove dead first.',
    read: 'Put it together on the 40, 60 and 80 A board. With the neutral sound, each load gets 230 V. The neutral carries the 34.6 A left over.\n\nWith it open, the star point moves towards L3, the heaviest load. L1, the lightest, rises to about 270 V. The light load can rise towards line voltage. That damages most single-phase equipment. Never disconnect a shared neutral with a phase live. Isolate all three and prove dead first.',
    state: { loads: [40, 60, 80], phasor: 'float', controls: ['neutral', 'load'], ph: 'L1' },
    still: { neutral: false },
    foot: 'Isolate all three phases and prove dead before you disconnect a shared neutral.' },

  { name: 'Now you: an open neutral', mode: 'quiz', section: 6,
    task: 'Now you. L3 is off. L1\'s heaters draw 20 A at 230 V, and L2\'s draw 60 A. The neutral breaks. What voltage do L1\'s heaters get?',
    state: { loads: [20, 60, 0], neutral: 'open', phasor: 'float', ask: 'VA' },
    answer: { value: 300, unit: 'V', decimals: 0, slips: [
      { value: 100, why: 'That is L2\'s share. The light load, L1, has the bigger resistance. So it takes the bigger share of the 400 V.' },
      { value: 230, why: 'That would hold with the neutral sound. With it broken, the two sets of heaters are in series across 400 V.' },
      { value: 200, why: 'That splits the 400 V equally. The shares follow the resistances, 3 : 1, not 1 : 1.' },
      { value: 400, why: 'That is the whole line voltage. L2\'s heaters are in series with L1\'s, so they take a share too.' },
    ] },
    hint: 'Find each resistance with VIR. Then share the 400 V in that ratio.',
    why: '1. Cover R in VIR, so divide: L1\'s heaters are 230 ÷ 20 = 11.5 Ω. L2\'s are 230 ÷ 60 = 3.83 Ω.\n2. Compare them: 11.5 : 3.83 = 3 : 1.\n3. Find one part: 3 + 1 = 4 parts, so 400 V ÷ 4 = 100 V.\n4. Share it out: **L1 gets 300 V**, and L2 gets 100 V.',
    foot: 'Example values: heaters on a four-wire board.' },
];
