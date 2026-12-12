// canvas: threephase
// Lesson i4: Three-phase power. Line values on a 400 V supply (VL: 400, phase values 230 V). The motor is
// 15 kW (an example); its power factor slider runs from 0.6 to 1 and opens on 0.85, so the bank is sized
// from 0.85 to 0.95: 4.4 kVAr. One home per quantity: S (kVA) is a readout, so the triangle's slope shows
// only its unit; the line current lives on the L1 ammeter and the IL working; P, Q and Qc on the canvas.
const LESSON = { VP: 230, VL: 400, P: 15, pf: { min: 0.6, max: 1, step: 0.01, value: 0.85 }, loads: [20, 20, 20] };
const STEPS = [
  { name: 'Three phases, three times one', mode: 'explore', section: 1,
    text: 'How much power does a balanced three-phase load take? Each phase does the same work. So the total is just three times one phase.\n\nThe rule: `P = 3 × VP × IP × cos φ`. That is three times the phase voltage, times the phase current, times the power factor. φ, said "phi", is the angle between one load\'s voltage and its current.\n\nSlide the power factor and watch the kW.',
    read: 'How much power does a balanced three-phase load take? Each phase does the same work. So the total is just three times one phase.\n\nThe rule: `P = 3 × VP × IP × cos φ`. That is three times the phase voltage, times the phase current, times the power factor. φ, said "phi", is the angle between one load\'s voltage and its current.',
    state: { connect: 'star', loads: [20, 20, 20], pf: 0.85, phasor: 'VI', angle: true, controls: ['pf'], work: ['P3'] },
    foot: 'Example: a balanced star load drawing 20 A a phase, at 230 V a phase.' },

  { name: 'The same power from line values', mode: 'explore', section: 2,
    text: 'Remember the delta heater: 400 V and 10 A on each element, 12 kW in all. In delta the amps get √3, so each line carries √3 × 10 = 17.3 A.\n\nOn the job you measure line values. In star, VP = VL ÷ √3 and IP = IL. Put those into the three-times rule: P = 3 × (VL ÷ √3) × IL × cos φ. And 3 ÷ √3 is just √3, because √3 × √3 = 3. So `P = √3 × VL × IL × cos φ`. Read it as root three, times the line voltage, times the line current, times the power factor. Delta gives the same rule.\n\nCheck it on the heater: 1.732 × 400 × 17.3 × 1 is about **12 kW**.',
    state: { connect: 'delta', R: 40, pf: 1, phasor: 'VI', meters: ['VL', 'IL'], work: ['P3', 'PL'] },
    foot: 'Three 40 Ω heater elements in delta on 400 V. A heater\'s power factor is 1.' },

  { name: 'Which sum?', mode: 'quiz', section: 2,
    task: 'A clamp on L1 reads 30 A. A meter across L1 and L2 reads 400 V. The power factor is 1. Which sum gives the power?',
    state: { connect: 'star', loads: [30, 30, 30], pf: 1, phasor: 'VI', meters: ['VL', 'IL'], ask: 'P' },
    options: [
      { label: '1.732 × 400 × 30 × 1', right: true, why: 'Right. Line values go with √3. That gives about 20.8 kW.' },
      { label: '3 × 400 × 30 × 1', why: 'That mixes the two forms. The 3 goes with phase values, not the line voltage. It gives 36 kW, √3 times too much.' },
      { label: '1.732 × 230 × 30 × 1', why: 'That puts the phase voltage in the line rule. The answer comes out √3 times too small. The √3 rule needs the voltage between two lines.' },
    ],
    why: '1. Line values take √3: P = √3 × VL × IL × cos φ.\n2. Put in the readings: P = 1.732 × 400 × 30 × 1.\n3. Multiply: P = 20 784 W, about **20.8 kW**.',
    foot: 'Example: a balanced star load drawing 30 A a phase.' },

  { name: 'The power triangle for the whole load', mode: 'explore', section: 3,
    text: 'Each phase has its own power triangle: kW and kVAr as the sides, kVA the slope. The three phases match, so the whole load\'s triangle is the same shape, three times as big. It has the same power factor as one phase.\n\nThe slope is the kVA, called S. The power factor is P ÷ S, so `S = P ÷ cos φ`. Here 15 ÷ 0.85 = **17.6 kVA**.',
    state: { connect: 'motor', pf: 0.85, right: 'ptri', ptri: 'phases', readouts: ['S'] },
    foot: 'Example: a motor taking 15 kW from 400 V, at a power factor of 0.85.' },

  { name: 'Which angle?', mode: 'quiz', section: 4,
    task: 'Your meters give you V12, a line voltage, and I1, a line current. Which angle\'s cosine goes in the power rule?',
    state: { connect: 'star', loads: [20, 20, 20], pf: 0.85, phasor: 'VI', lineAngle: true, meters: ['VL', 'IL'], ask: 'angle' },
    options: [
      { label: 'φ, from V1 to I1', right: true, why: 'Right. φ is one load\'s own angle, between its voltage and its current. Its cosine is the power factor.' },
      { label: 'φ + 30°, from V12 to I1', why: 'That angle mixes a line voltage with a line current. V12 sits 30° ahead of V1, so the angle is 30° too big. Its cosine gives too little power.' },
      { label: '30°, from V1 to V12', why: 'That is just the gap between a phase voltage and a line voltage. It is the same for every load. It tells you nothing about this load\'s power factor.' },
    ],
    why: 'Use φ, one load\'s own angle. The angle between a line voltage and a line current is out by a further 30°. So take cos φ from the rating plate, or from one load.',
    foot: 'Example: 20 A loads at a power factor of 0.85, so φ is 31.8°.' },

  { name: 'Worked: the motor\'s current', mode: 'explore', section: 4,
    text: 'Say the motor takes 15 kW from 400 V at a power factor of 0.85. What does each line carry?\n1. Turn the rule round: IL = P ÷ (√3 × VL × cos φ).\n2. Put in the numbers, P in watts: IL = 15 000 ÷ (1.732 × 400 × 0.85).\n3. Multiply out the bottom: IL = 15 000 ÷ 589.\n4. Divide: **IL = 25.5 A**.',
    state: { connect: 'motor', pf: 0.85, right: 'both', phasor: 'VI', meters: ['IL'], work: ['IL'], readouts: ['S'] },
    foot: 'The 15 kW is the power the motor takes from the supply.' },

  { name: 'Now you: a lower power factor', mode: 'quiz', section: 4,
    task: 'Now you. The same 15 kW motor runs at a power factor of 0.75 on 400 V. What does each line carry?',
    state: { connect: 'motor', pf: 0.75, right: 'both', phasor: 'VI', meters: ['IL'], ask: 'IL' },
    answer: { value: 28.9, unit: 'A', decimals: 1, slips: [
      { value: 21.7, why: 'That leaves out the power factor. 15 000 ÷ (1.732 × 400) is the current at a power factor of 1. Divide by 0.75 as well.' },
      { value: 16.2, why: 'That multiplies by the power factor instead of dividing. The power factor sits on the bottom of the rule. A lower power factor needs more current, not less.' },
      { value: 50.2, why: 'That uses 230 V, the phase voltage, in the line rule. The √3 rule needs the line voltage, 400 V.' },
      { value: 16.7, why: 'That uses 3 with the line voltage. The 3 goes with phase values. Line values take √3.' },
    ] },
    hint: 'Turn the rule round: IL = P ÷ (√3 × VL × cos φ), with P in watts.',
    why: '1. Turn the rule round: IL = P ÷ (√3 × VL × cos φ).\n2. Put in the numbers: IL = 15 000 ÷ (1.732 × 400 × 0.75).\n3. Multiply out the bottom: IL = 15 000 ÷ 519.6.\n4. Divide: **IL = 28.9 A**, up from 25.5 A at 0.85.',
    foot: 'The kW stays at 15 kW. Only the power factor has changed.' },

  { name: 'A capacitor bank', mode: 'explore', section: 5,
    text: 'How do you cut that 25.5 A without cutting the work? Add a [[capacitor bank]]: three equal capacitors on the lines. A motor\'s current lags its voltage. A capacitor\'s current leads, as CIVIL says. So the bank\'s kVAr cancels part of the motor\'s kVAr.\n\nSwitch it in. The kVAr falls, so the slope gets shorter, and so does the current. The kW stays at 15.',
    read: 'How do you cut that 25.5 A without cutting the work? Add a [[capacitor bank]]: three equal capacitors on the lines. A motor\'s current lags its voltage. A capacitor\'s current leads, as CIVIL says. So the bank\'s kVAr cancels part of the motor\'s kVAr.\n\nWith the bank in, the kVAr falls. So the slope gets shorter, and so does the current. The kW stays at 15.',
    state: { connect: 'motor', pf: 0.85, right: 'both', phasor: 'VI', meters: ['IL'], controls: ['bank'] },
    still: { bank: true },
    foot: 'The bank is drawn as three capacitors in star, sized to reach 0.95.' },

  { name: 'Worked: sizing the bank', mode: 'explore', section: 6,
    text: 'How big a bank takes the motor to 0.95? Cover O in TOA: kVAr = tan φ × kW. Before, that is tan φ1 × kW. After, it is tan φ2 × kW. The bank supplies the difference: `Qc = P × (tan φ1 − tan φ2)`.\n1. Find the angles with cos⁻¹: cos⁻¹ 0.85 = 31.8° and cos⁻¹ 0.95 = 18.2°. So Qc = 15 × (tan 31.8° − tan 18.2°).\n2. Look up the tangents: Qc = 15 × (0.620 − 0.329).\n3. Take away: Qc = 15 × 0.291.\n4. Multiply: **Qc = 4.4 kVAr**.',
    state: { connect: 'motor', left: 'rule', rule: 'TOA', cover: 'O', right: 'ptri', bank: true, pf: 0.85, work: ['Qc'] },
    foot: 'For the same kVAr, a delta bank needs a third of the capacitance of a star bank.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. The kW stays at 15 whatever you do. Raise the power factor, with the slider or the bank, and the line current falls.\n\nWith the kW fixed, new current = old current × old power factor ÷ new power factor. So the bank takes 25.5 A down to 25.5 × 0.85 ÷ 0.95 = **22.8 A**.',
    read: 'The kW stays at 15 whatever you do. Raise the power factor, with the slider or the bank, and the line current falls.\n\nWith the kW fixed, new current = old current × old power factor ÷ new power factor. So the bank takes 25.5 A down to 25.5 × 0.85 ÷ 0.95 = **22.8 A**.',
    state: { connect: 'motor', pf: 0.85, right: 'both', phasor: 'VI', meters: ['IL'], controls: ['pf', 'bank'], work: ['IL'] },
    still: { bank: true },
    foot: 'Over-correct and the power factor goes leading. Then the current rises again.' },

  { name: 'The kVA after the bank', mode: 'quiz', section: 6,
    task: 'The bank is in, so the supply sees a power factor of 0.95. The motor still takes 15 kW. What is the kVA now?',
    state: { connect: 'motor', pf: 0.85, bank: true, right: 'ptri', readouts: ['S'], ask: 'S' },
    answer: { value: 15.8, unit: 'kVA', decimals: 1, slips: [
      { value: 17.6, why: 'That is the kVA before the bank went in. The bank raised the power factor to 0.95. So use 0.95 in S = P ÷ cos φ.' },
      { value: 14.3, why: 'That multiplies the kW by the power factor. The kVA is the slope, the longest side. So divide: S = P ÷ cos φ.' },
      { value: 4.9, why: 'That is the kVAr left after the bank, 9.3 − 4.4. The kVA is the slope, not the upright side.' },
    ] },
    hint: 'Use the power triangle: S = P ÷ cos φ, with the new power factor.',
    why: '1. Write the rule: S = P ÷ cos φ.\n2. Put in the new power factor: S = 15 ÷ 0.95.\n3. Divide: **S = 15.8 kVA**, down from 17.6 kVA.',
    foot: 'The bank takes 4.4 kVAr off the upright side. The kW side stays at 15 kW.' },
];
