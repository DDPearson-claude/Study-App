// canvas: triangle
// Lesson i7: Power factor correction. An older fluorescent fitting takes 69 W at a power factor of 0.6, lagging, on
// 230 V, 50 Hz (0.5 A, 92 VAr, 115 VA); a capacitor across it switches in stages of 46 VAr, up to four (example
// values, as the lesson says). The 0.9 worked example (58.6 VAr) falls between one stage and two, so it stays in words.
const LESSON = { V: 230, P: 69, pf: 0.6, stage: 46, stages: 4 };
const STEPS = [
  { name: 'Add a part, cut the current', mode: 'explore', section: 1,
    text: 'How can adding a part cut the current? Say an older fluorescent fitting takes 69 W on 230 V. Its choke makes its current lag, at a power factor of 0.6. It draws 0.5 A.\n\nSwitch in capacitor stages across it, and watch the supply current fall.',
    read: 'How can adding a part cut the current? Say an older fluorescent fitting takes 69 W on 230 V. Its choke makes its current lag, at a power factor of 0.6. It draws 0.5 A.\n\nWith capacitor stages switched in across it, the supply current falls.',
    state: { circuit: 'pfc', n: 0, phasor: false, controls: ['n'], readouts: ['I', 'pf'] },
    foot: 'The fitting and the 46 VAr capacitor stages are example values, on 230 V, 50 Hz.' },

  { name: 'The energy swaps on the spot', mode: 'explore', section: 1,
    text: 'The capacitor\'s current leads V by 90°, so its arrow points straight up. The fitting\'s current lags, so it points partly down. When the choke hands energy back, the capacitor takes it in. When the choke wants energy, the capacitor gives it out.\n\nSo the energy swaps between them, close to the fitting. The supply cable no longer carries it back and forth. So less current flows in the cable.',
    state: { circuit: 'pfc', n: 1, controls: [], readouts: [], triangle: false },
    foot: 'Just like a coil and a capacitor in parallel: their currents are in antiphase.' },

  { name: 'Does the fitting notice?', mode: 'quiz', section: 1,
    task: 'One stage is switched in. What happens to the 69 W the fitting takes?',
    state: { circuit: 'pfc', n: 1, ask: 'P', controls: [], readouts: ['I'] },
    options: [
      { label: 'It stays at 69 W', right: true, why: 'Right. The fitting keeps the same voltage, so it takes the same real power. The lamp gives the same light.' },
      { label: 'It falls below 69 W', why: 'That mixes up the watts with the supply current. The supply current falls, but the fitting still has 230 V across it. So it still draws 0.5 A and takes the same 69 W.' },
      { label: 'It rises above 69 W', why: 'That treats the capacitor as extra load that uses power. An ideal capacitor takes no real power. It only swaps energy with the choke, so the fitting stays at 69 W.' },
    ],
    why: 'The capacitor sits in parallel, so the fitting keeps its 230 V. It draws the same current and takes the same real power: **69 W**. Only the supply cable notices.',
    foot: 'One stage is 46 VAr.' },

  { name: 'What falls, what stays', mode: 'explore', section: 2,
    text: 'The fitting\'s 69 W lies along the base, and it stays put. The capacitor\'s VAr point down, against the fitting\'s 92 VAr pointing up. So the upright shrinks, and the slope shrinks with it. Power factor is P ÷ S, so it rises.\n\nOne stage of 46 VAr takes the power factor from 0.6 to 0.83. The supply current falls from 0.5 A to 0.36 A.',
    state: { circuit: 'pfc', n: 1, phasor: false, controls: ['n'], readouts: ['I', 'pf'] },
    foot: 'Only the cable from the supply to the capacitor carries less. The fitting\'s own lead still carries 0.5 A.' },

  { name: 'Sizing the capacitor', mode: 'explore', section: 3,
    text: 'How many VAr does the capacitor need? On the power triangle, the upright is the base times tan φ. That\'s TOA: cover O, and T and A sit side by side.\n\nSo the VAr now are P × tan φ1. The VAr you want to keep are P × tan φ2. The capacitor gives the difference. The rule to remember: `Qc = P × (tan φ1 − tan φ2)`. φ1 is the angle now, and φ2 the angle you want.',
    state: { circuit: 'pfc', n: 0, controls: [], readouts: [], rule: 'TOA', cover: 'O' },
    foot: 'Get each tan φ from its power factor: cos⁻¹, then tan, on a calculator.' },

  { name: 'Worked: the fitting to 0.9', mode: 'explore', section: 4,
    text: 'Say you want the fitting at 0.9.\n1. Put in the power: Qc = 69 × (tan φ1 − tan φ2).\n2. Turn each power factor into tan φ: Qc = 69 × (1.333 − 0.484).\n3. Subtract: Qc = 69 × 0.849.\n4. Multiply: Qc = **58.6 VAr**.\n5. Find the new current: 69 ÷ (230 × 0.9) = 0.33 A.',
    state: { circuit: 'pfc', n: 0, controls: [], readouts: ['I'], rule: 'TOA', cover: 'O' },
    foot: 'The stages here are 46 VAr each, so 0.9 falls between one stage and two.' },

  { name: 'Now you: all the way to 1', mode: 'quiz', section: 4,
    task: 'Now correct the fitting all the way, to a power factor of 1. What current does the supply carry then?',
    state: { circuit: 'pfc', n: 2, ask: 'I', triangle: false, controls: [], readouts: ['I'] },
    answer: { value: 0.3, unit: 'A', decimals: 2, slips: [
      { value: 0.5, why: 'That is the current before correction. At a power factor of 1, the same 69 W needs less current.' },
      { value: 0.33, why: 'That is the current at 0.9. Going all the way to 1 cuts it further. Divide by 230 × 1.' },
      { value: 3.33, why: 'That divides 230 by 69, upside down. The current is the watts over the volts times the power factor: 69 ÷ 230.' },
      { value: 0.18, why: 'That multiplies by the old power factor, 0.6. Divide the watts by the volts times the new power factor, 1.' },
    ] },
    hint: 'Use I = P ÷ (V × power factor), with a power factor of 1.',
    why: '1. Write the rule: I = P ÷ (V × power factor).\n2. Put in the numbers: I = 69 ÷ (230 × 1).\n3. Multiply: I = 69 ÷ 230.\n4. Divide: I = **0.3 A**, down from 0.5 A.\nThat takes two stages, 92 VAr: all of the fitting\'s own.',
    foot: 'The fitting still takes 69 W, so the lamp gives the same light.' },

  { name: 'Why suppliers care', mode: 'explore', section: 5,
    text: 'Why pay to fit capacitors? A poor power factor means more current for the same watts. So the supplier needs bigger transformers, lines and generators. More current also means more heat lost in every cable, because that heat goes with I²R.\n\nSo suppliers often charge a large user more when the power factor is below 0.9. Some draw that line at 0.95.',
    state: { circuit: 'pfc', n: 0, phasor: false, controls: ['n'], readouts: ['I', 'pf'] },
    foot: 'In new work, less current for the same watts means smaller cables and switchgear.' },

  { name: 'Too many stages', mode: 'quiz', section: 5,
    task: 'Three stages give 138 VAr, more than the fitting\'s own 92 VAr. Which way does the slope go now?',
    state: { circuit: 'pfc', n: 3, ask: 'lead', controls: [], readouts: ['pf'] },
    options: [
      { label: 'Below the base: leading', right: true, why: 'Right. The capacitor\'s 138 VAr beat the fitting\'s 92 VAr. 46 VAr are left over, pointing down, so the supply leads.' },
      { label: 'Above the base: lagging', why: 'That treats more correction as always better. Past the fitting\'s 92 VAr, the capacitor\'s VAr win. The upright now points down, so the supply leads.' },
      { label: 'Flat on the base: in step', why: 'Flat needs the VAr to cancel exactly, at two stages, 92 VAr. Three stages give 138 VAr, 46 more than the fitting\'s. So the upright points down.' },
    ],
    why: 'The fitting gives 92 VAr up, and three stages give 138 VAr down. That leaves 138 − 92 = 46 VAr, pointing down. So the slope sits **below the base**: the supply leads.',
    foot: 'Each stage is 46 VAr.' },

  { name: 'Never over-correct', mode: 'synthesise', section: 6,
    text: 'Put it together. Slide from 0 to 4 stages. The base never moves. Up to two stages, the upright shrinks and the current falls. Past two, the upright points down and the current rises again.\n\nToo many stages is a fault. A leading power factor heats the cables just as much as a lagging one. And a load\'s VAr fall when it runs light, which tips a big capacitor into leading. So aim a little under 1, such as 0.95. Never fit more VAr than the load\'s own.',
    read: 'Put it together. The base never moves. Up to two stages, the upright shrinks and the current falls. Past two, the upright points down and the current rises again.\n\nToo many stages is a fault. A leading power factor heats the cables just as much as a lagging one. And a load\'s VAr fall when it runs light, which tips a big capacitor into leading. So aim a little under 1, such as 0.95. Never fit more VAr than the load\'s own.',
    state: { circuit: 'pfc', n: 2, phasor: false, controls: ['n'], readouts: ['I', 'pf'] },
    foot: 'Where one set of capacitors serves a changing load, automatic control stops it over-correcting.' },

  { name: 'Last one: four stages', mode: 'quiz', section: 6,
    task: 'Four stages give 184 VAr, twice the fitting\'s own 92 VAr. What power factor does the supply see?',
    state: { circuit: 'pfc', n: 4, ask: 'lead', controls: [], readouts: ['I', 'pf'] },
    options: [
      { label: '0.6, leading', right: true, why: 'Right. 92 VAr are left over, pointing down: the fitting\'s own, flipped. So the triangle is the start\'s mirror image.' },
      { label: '0.6, lagging', why: 'The size is right, but not the direction. The capacitor\'s VAr now beat the fitting\'s, so the upright points down. The supply current leads.' },
      { label: '0.83, leading', why: 'That is three stages, with 46 VAr left over. Four stages leave 184 − 92 = 92 VAr. That is as big as the fitting\'s own, so the power factor is back to 0.6.' },
    ],
    why: '184 − 92 = 92 VAr are left over, pointing down: the fitting\'s own, flipped. So the slope is 115 VA again, below the base. Power factor = 69 ÷ 115 = **0.6, leading**: as bad as before.',
    foot: 'Each stage is 46 VAr.' },
];
