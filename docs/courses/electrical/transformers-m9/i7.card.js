// canvas: special
// Lesson i7: Special transformers. The autotransformer is the lesson's 200 V winding with its tap at 100 V and a
// 2,000 VA example load. The CT is the 200/5 CT from the lesson's practice: the line passes once, so 200 A in gives
// 5 A out from 200 × 1 ÷ 40, a 40-turn secondary. The VT gives 115 V, the lesson's standard low voltage.
const LESSON = { V: 200, N2: 40, rated: [200, 5], I: { min: 0, max: 200, step: 10, value: 200 }, V2: 115 };
const STEPS = [
  { name: 'One winding, tapped', mode: 'explore', section: 1,
    text: 'What if the two windings shared some turns? An [[autotransformer]] has just one winding. 200 V feeds all of it, and the output comes off a tap. Every turn has the same voltage, so half the turns give half the voltage. Slide the tap to see it.\n\nThe cost: the shared turns wire the output straight to the supply. So the output is not isolated.',
    read: 'What if the two windings shared some turns? An [[autotransformer]] has just one winding. 200 V feeds all of it, and the output comes off a tap. Every turn has the same voltage, so half the turns give half the voltage.\n\nThe cost: the shared turns wire the output straight to the supply. So the output is not isolated.',
    state: { view: 'auto', tap: 100, S: 0, controls: ['tap'] },
    foot: 'An ordinary transformer\'s windings are linked only by flux, so its output is isolated.' },

  { name: 'Put a load on', mode: 'explore', section: 2,
    text: 'Why bother? Part of the winding carries less current. Hang a 2,000 VA load on the 100 V tap. Cover I in the P = IV triangle: I = P ÷ V.\n1. Load: I = 2,000 ÷ 100 = 20 A.\n2. Power in equals power out: supply I = 2,000 ÷ 200 = 10 A.\n3. Current in equals current out at the tap: shared part 20 − 10 = **10 A**.\nAn ordinary transformer\'s 100 V winding would carry all 20 A. So the shared turns can be thinner wire.',
    state: { view: 'auto', tap: 100, S: 2000, va: true, controls: ['S'] },
    foot: 'Each part handles 100 V × 10 A = 1,000 VA. So only half the 2,000 VA is transformed.' },

  { name: 'Now you: a tap at 160 V', mode: 'quiz', section: 2,
    task: 'Now you: the tap moves up to 160 V, with the same 2,000 VA load. What current flows in the shared part?',
    state: { view: 'auto', tap: 160, S: 2000, ask: 'Ishared', controls: [] },
    answer: { value: 2.5, unit: 'A', decimals: 1, slips: [
      { value: 12.5, why: 'That is the load current, 2,000 ÷ 160. The shared part carries only the difference. Take away the 10 A that comes in from the top.' },
      { value: 10, why: 'That is the supply current, 2,000 ÷ 200. It flows in the top part. The shared part carries what is left: 12.5 − 10.' },
      { value: 22.5, why: 'That adds the two currents. At the tap, current in equals current out. 12.5 A leaves for the load, and 10 A comes in from the top. So take one from the other.' },
    ] },
    hint: 'Load current: 2,000 ÷ 160. Supply current: 2,000 ÷ 200. The shared part carries the difference.',
    why: '1. Load: I = 2,000 ÷ 160 = 12.5 A.\n2. Supply: I = 2,000 ÷ 200 = 10 A.\n3. Shared part: 12.5 − 10 = **2.5 A**.\nThe closer the ratio is to 1 to 1, the less the shared part carries.',
    foot: '160 V is an example tap. The supply is still 200 V.' },

  { name: 'A big current made small', mode: 'explore', section: 3,
    text: 'How does a meter read 200 A without 200 A going through it? A [[current transformer]], or CT, sits in series with the line. Here the line passes once through a ring, and the secondary has 40 turns. More turns means less current: 40 turns give a fortieth of the line current.\n1. Secondary current = line current × primary turns ÷ secondary turns.\n2. Secondary current = 200 × 1 ÷ 40.\n3. Secondary current = **5 A**.',
    state: { view: 'ct', I: 200, link: false, meter: true, trace: false, controls: [] },
    foot: 'This is a 200/5 CT: 200 A in the line gives 5 A out. CTs usually give 1 A or 5 A.' },

  { name: 'Now you: 120 A in the line', mode: 'quiz', section: 3,
    task: 'Now you: the line carries 120 A through the same 200/5 CT. What does the ammeter read?',
    state: { view: 'ct', I: 120, link: false, meter: true, trace: false, ask: 'I2', controls: [] },
    answer: { value: 3, unit: 'A', decimals: 0, slips: [
      { value: 4800, why: 'That multiplies by the 40 turns. More turns means less current, so the secondary current is the smaller one. Divide by 40.' },
      { value: 24, why: 'That divides by 5, the CT\'s output. Divide by the secondary turns instead: 120 × 1 ÷ 40.' },
      { value: 0.12, why: 'That divides by 1,000, as for a CT with 1,000 turns. This one has 40 turns, so divide by 40.' },
    ] },
    hint: 'Secondary current = line current × 1 ÷ 40.',
    why: '1. Write the rule: secondary current = line current × primary turns ÷ secondary turns.\n2. Put in the numbers: secondary current = 120 × 1 ÷ 40.\n3. Divide: secondary current = **3 A**.',
    foot: 'The CT is drawn ideal. A real one needs a little magnetising current, so it reads a little low.' },

  { name: 'Why the core stays calm', mode: 'explore', section: 3,
    text: 'A power transformer gets a fixed voltage, and its load sets the current. A CT gets a fixed current instead. Its primary has a tiny impedance compared with the circuit. So the load out on the line sets the current.\n\nIn the ring, the secondary\'s flux runs against the line\'s flux. So the core flux stays small, and so does the secondary voltage. Slide the line current.',
    read: 'A power transformer gets a fixed voltage, and its load sets the current. A CT gets a fixed current instead. Its primary has a tiny impedance compared with the circuit. So the load out on the line sets the current.\n\nIn the ring, the secondary\'s flux runs against the line\'s flux. So the core flux stays small, and so does the secondary voltage.',
    state: { view: 'ct', I: 200, link: false, meter: true, controls: ['I'] },
    foot: 'The flux arrows and the voltage trace are a sketch, not to scale.' },

  { name: 'Predict: the meter comes off', mode: 'quiz', section: 3,
    task: 'The line carries 200 A and the link is open. Now the ammeter comes off. What happens?',
    state: { view: 'ct', I: 200, link: false, meter: false, ask: 'open', controls: [] },
    options: [
      { label: 'Tall, sharp voltage peaks', right: true, why: 'Right. Nothing opposes the line\'s flux now, so the core saturates. Each time the flux flips over, the secondary makes a big voltage peak.' },
      { label: 'The voltage falls to zero', why: 'That treats it like a power transformer with no load. But the line current carries on, and now it magnetises the core alone. Its flux flips each half cycle and makes big voltage peaks.' },
      { label: 'The line current stops too', why: 'The load out on the line sets the line current, not the CT. So the line current carries on. Only the secondary current stops.' },
    ],
    why: '1. The line current carries on, but the secondary current stops.\n2. Nothing opposes the line\'s flux, so the core saturates.\n3. Near each zero of the line current, the flux flips fast: **tall, sharp voltage peaks**.',
    foot: '200 A is the CT\'s full rated current.' },

  { name: 'The safe way: short it first', mode: 'explore', section: 4,
    text: 'So never open a CT secondary while its line is live. The peaks can break down insulation, and they are dangerous to people.\n\nTo take a meter off, short the secondary first: close the link. The current now flows through the link, so the core stays calm. Then take the meter off. Try it in that order.',
    read: 'So never open a CT secondary while its line is live. The peaks can break down insulation, and they are dangerous to people.\n\nTo take a meter off, short the secondary first: close the link. The current now flows through the link, so the core stays calm. Then take the meter off.',
    state: { view: 'ct', I: 200, link: false, meter: true, controls: ['link', 'meter'] },
    still: { link: true, meter: false },
    foot: 'To put a meter back, connect it first. Then remove the short.' },

  { name: 'Predict: a short on a VT', mode: 'quiz', section: 4,
    task: 'Now a voltage transformer, or VT, across two lines. A short lands across its secondary. What happens?',
    state: { view: 'vt', short: true, ask: 'fuse', controls: [] },
    options: [
      { label: 'A fuse blows, and the meter reads 0 V', right: true, why: 'Right. A VT gets a fixed voltage, so a short draws a big current. The fuse in its secondary blows and clears it.' },
      { label: 'Nothing: a short makes a CT safe', why: 'That carries the CT\'s habit across. A CT gets a fixed current, so a short is safe. A VT gets a fixed voltage, and that drives a big current into a short.' },
      { label: 'The voltage jumps to tall peaks', why: 'That is an open CT, where nothing opposes the line\'s flux. Here the secondary is shorted, not opened. The trouble is a big current, not a big voltage.' },
    ],
    why: '1. A VT gets a fixed voltage, so a short draws a big current.\n2. A fuse blows, and the voltmeter reads **0 V**.',
    foot: 'The VT here steps the line voltage down to 115 V.' },

  { name: 'The VT: the opposite rule', mode: 'explore', section: 5,
    text: 'How does a relay read the voltage of a high-voltage line? A [[voltage transformer]], or VT, sits across the line, in parallel, like a voltmeter. It steps the voltage down to a standard low voltage, here 115 V.\n\nIt gets a fixed voltage, so a short draws a big current. So its secondary has fuses. Keep them in, and never short it.',
    state: { view: 'vt', short: false, controls: ['short'] },
    foot: '115 V and 120 V are standard VT outputs. A VT must survive an accidental short for one second.' },

  { name: 'Two rules, opposite ways', mode: 'synthesise', section: 5,
    text: 'Put the two rules side by side. A CT gets a fixed current, so its secondary must stay closed: through the meter, or the link. A VT gets a fixed voltage, so its secondary must never be shorted.\n\nEach one works by a changing flux, so each needs AC to do its job.',
    state: { view: 'ct', I: 200, link: false, meter: true, controls: ['I', 'link', 'meter'] },
    foot: 'A CT opened on a live line may stay magnetised, even if closed again at once.' },

  { name: 'Read the CT backwards', mode: 'quiz', section: 5,
    task: 'A motor feeder has the same 200/5 CT. Its ammeter reads 4 A. What current flows in the line?',
    state: { view: 'ct', I: 160, link: false, meter: true, trace: false, ask: 'Iline', controls: [] },
    answer: { value: 160, unit: 'A', decimals: 0, slips: [
      { value: 0.1, why: 'That divides the reading by the ratio. The line carries the bigger current, so multiply: 4 × 40.' },
      { value: 800, why: 'That multiplies by 200, the CT\'s rated line current. The ratio is 200 ÷ 5 = 40, so multiply by 40.' },
      { value: 20, why: 'That multiplies by 5, the rated output. The ratio is 200 ÷ 5 = 40, so the line carries 40 times the reading.' },
    ] },
    hint: 'Find the ratio: 200 ÷ 5 = 40. The line carries 40 times the meter\'s current.',
    why: '1. Find the CT\'s ratio: 200 ÷ 5 = 40.\n2. Scale the reading up: line current = 4 × 40.\n3. Multiply: line current = **160 A**.',
    foot: 'The line is 1 turn and the secondary 40, so the line always carries the bigger current.' },
];
