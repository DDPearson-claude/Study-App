// canvas: circuit
// Lesson i5: Losses, tests and efficiency. The lesson's example: a 10 kVA, 440 V to 115 V transformer, open-circuit
// reading 60 W (iron loss), short-circuit reading 240 W (full-load copper loss), power factor 1 (example values, as the
// lesson says). The open-circuit test feeds the 115 V winding: 4.35 A is the lesson's assumed 5% of the rated 87 A. The
// short-circuit test needs 22 V (5% of 440 V) for rated current, 22.7 A. The panel works full load (97.1%), half load
// (97.7%) and a 36 W / 100 W "now you", so the card asks about 5.5 V on the short-circuit test (15 W) and 75% load
// (97.5%). Voltage regulation (part 6) is not drawn: its steps show the simple equivalent circuit, whose R and X carry
// the load current, and work an example in words. Its values and the core branch's current are hidden there
// (values: false), so the 1 A of the lesson before does not reappear unexplained.
const LESSON = { kVA: 10, V1: 440, V2: 115, Pfe: 60, Pcu: 240, pf: 1, effMin: 90, i0: 0.05, scShare: 0.05 };
const STEPS = [
  { name: 'Two losses', mode: 'explore', section: 1,
    text: 'Where does a transformer\'s lost power go? Into heat, in two places.\n\nThe core heats up, from hysteresis and eddy currents. That is the [[iron loss]]. The supply voltage sets the core\'s flux, so the iron loss stays about the same at any load. The windings heat up too. That is the [[copper loss]], I² × R. So it grows with the load current squared.\n\nThe rule: `copper loss = x² × full-load copper loss`. Here x is the share of full load, so half load is x = 0.5. Slide the load. The iron line stays flat, and the copper curve climbs.',
    read: 'Where does a transformer\'s lost power go? Into heat, in two places.\n\nThe core heats up, from hysteresis and eddy currents. That is the [[iron loss]]. The supply voltage sets the core\'s flux, so the iron loss stays about the same at any load. The windings heat up too. That is the [[copper loss]], I² × R. So it grows with the load current squared.\n\nThe rule: `copper loss = x² × full-load copper loss`. Here x is the share of full load, so half load is x = 0.5. As the load rises, the iron line stays flat, and the copper curve climbs.',
    state: { view: 'test', bench: 'none', peak: false, x: 100, controls: ['x'] },
    foot: 'The top graph is the efficiency. Its scale starts at 90%, so near no load the curve starts off the bottom.' },

  { name: 'Predict: the open circuit', mode: 'quiz', section: 1,
    task: 'Rated voltage, 115 V, goes on the 115 V winding. The 440 V winding is left open. Which loss does the wattmeter read?',
    state: { view: 'test', bench: 'oc', graph: false, ask: 'ocLoss' },
    options: [
      { label: 'Practically the iron loss', right: true, why: 'Right. Full voltage gives the normal flux, so the core has its full iron loss. The current is tiny, so the copper loss is tiny.' },
      { label: 'Practically the copper loss', why: 'Copper loss needs current, and only the small no-load current flows here. At 5% of rated current, the copper loss is 0.05² = 0.0025 of its full-load value. That is tiny.' },
      { label: 'Nothing, as no power comes out', why: 'No power comes out, but power still goes in. The core still heats up with its normal flux. Every watt going in is that heat.' },
    ],
    why: 'Nothing comes out, so every watt going in is loss. Rated voltage gives the normal flux, so the core has its full iron loss. Only the small no-load current flows, so the copper loss is tiny. So the wattmeter reads practically the **iron loss**.',
    foot: 'The transformer is an example: 10 kVA, 440 V to 115 V.' },

  { name: 'The open-circuit test', mode: 'explore', section: 2,
    text: 'Nothing comes out of the open winding. So every watt going in is lost as heat. Rated voltage gives the normal flux, so the core has its full iron loss. Here that is 60 W.\n\nOnly the no-load current flows, 4.35 A. That is 5% of the 115 V winding\'s rated current, 87 A, an example figure. Copper loss goes with the current squared: 0.05² = 0.0025. So the copper loss is a quarter of one per cent of its full-load value. That is tiny.',
    state: { view: 'test', bench: 'oc', graph: false, named: ['oc'], controls: [] },
    foot: 'Safety: the open winding is live at its full 440 V. Treat its terminals as live.' },

  { name: 'The short-circuit test', mode: 'explore', section: 3,
    text: 'Now the other way round. A link shorts the 115 V winding. Feed the 440 V winding from a low voltage, turned up from zero. Stop when rated current flows, 22.7 A. That takes only about 4 to 7% of rated voltage. Here it is 5%, just 22 V.\n\nThe link delivers no power, so every watt going in is loss. Full current gives the full-load copper loss, 240 W. The low voltage means low flux, so the iron loss is tiny. Turn it up from 0 V.',
    read: 'Now the other way round. A link shorts the 115 V winding. Feed the 440 V winding from a low voltage, turned up from zero. Stop when rated current flows, 22.7 A. That takes only about 4 to 7% of rated voltage. Here it is 5%, just 22 V.\n\nThe link delivers no power, so every watt going in is loss. Full current gives the full-load copper loss, 240 W. The low voltage means low flux, so the iron loss is tiny.',
    state: { view: 'test', bench: 'sc', graph: false, named: ['oc', 'sc'], vsc: 0, controls: ['vsc'] },
    foot: 'Safety: never use full voltage here. If 5% of rated voltage drives rated current, full voltage drives about 20 times it.' },

  { name: 'Turn it down', mode: 'quiz', section: 3,
    task: 'At 22 V the wattmeter reads 240 W. Turn the voltage down to 5.5 V, a quarter of that. What does the wattmeter read now?',
    state: { view: 'test', bench: 'sc', graph: false, named: ['oc', 'sc'], vsc: 5.5, ask: 'scW', controls: ['vsc'] },
    answer: { value: 15, unit: 'W', decimals: 0, slips: [
      { value: 60, why: 'That takes a quarter of 240 W, a straight line. A quarter of the voltage drives a quarter of the current. Copper loss goes with the current squared: 0.25² × 240.' },
      { value: 240, why: 'That is the reading at rated current. Less voltage drives less current, so the copper loss falls: 0.25² × 240.' },
      { value: 120, why: 'That halves the loss. The current falls to a quarter, and the loss goes with its square: 0.25² = 0.0625 of 240 W.' },
    ] },
    hint: 'A quarter of the voltage drives a quarter of the current. Use copper loss = x² × 240 W, with x = 0.25.',
    why: '1. A quarter of the voltage drives a quarter of the current, so x = 0.25.\n2. Write the rule: copper loss = 0.25² × 240.\n3. Square: copper loss = 0.0625 × 240.\n4. Multiply: copper loss = **15 W**.',
    foot: 'Here the current rises and falls in step with the voltage, so 5.5 V drives 5.68 A.' },

  { name: 'Efficiency from the losses', mode: 'explore', section: 4,
    text: 'Efficiency is output power ÷ input power. Why not just meter both? They differ by only about 1 to 3%. A small meter error could be as big as the gap.\n\nSo use the two test readings instead. The input is just the output plus the two losses: `efficiency = output ÷ (output + iron + copper)`. The working under the graphs follows the load slider.',
    state: { view: 'test', bench: 'both', named: ['oc', 'sc'], peak: false, x: 100, vsc: 22, controls: ['x'] },
    foot: 'Output is the load\'s kVA × its power factor. Here the power factor is 1, so 10 kVA gives 10 kW.' },

  { name: 'Where is it best?', mode: 'quiz', section: 4,
    task: 'The iron loss is 60 W. The full-load copper loss is 240 W. At what load is the efficiency best?',
    state: { view: 'test', bench: 'none', x: 100, ask: 'best' },
    options: [
      { label: 'Half load', right: true, why: 'Right. x = √(60 ÷ 240) = √0.25 = 0.5. There the copper loss is 60 W, equal to the iron loss.' },
      { label: 'Full load', why: 'That expects a transformer to work best when it works hardest. But at full load the copper loss is 240 W, four times the iron loss. A lighter load wastes a smaller share.' },
      { label: 'A quarter load', why: 'That is 60 ÷ 240 = 0.25, without the square root. Copper loss goes with the load squared, so take the root: √0.25 = 0.5, half load.' },
    ],
    why: 'It is best where the copper loss equals the iron loss.\n1. Write the rule: x = √(60 ÷ 240).\n2. Divide: x = √0.25.\n3. Take the root: x = **0.5**, half load.',
    foot: 'The power factor is 1 throughout.' },

  { name: 'Worked: full load', mode: 'explore', section: 5,
    text: 'What is the efficiency at full load? The output is 10 kW, or 10,000 W.\n1. Write the rule: efficiency = 10,000 ÷ (10,000 + 60 + 240).\n2. Add the losses: efficiency = 10,000 ÷ (10,000 + 300).\n3. Add the bottom: efficiency = 10,000 ÷ 10,300.\n4. Divide: efficiency = 0.971, or **97.1%**.',
    state: { view: 'test', bench: 'none', named: ['oc', 'sc'], x: 100, controls: [] },
    foot: 'At half load, the peak, both losses are 60 W: 5,000 ÷ 5,120 = 97.7%.' },

  { name: 'Now you: three-quarter load', mode: 'quiz', section: 5,
    task: 'Now the load is 75% of full load. What is the efficiency?',
    state: { view: 'test', bench: 'none', named: ['oc', 'sc'], x: 75, ask: 'eff' },
    answer: { value: 97.5, unit: '%', decimals: 1, slips: [
      { value: 97.1, why: 'That is the efficiency at full load. At 75% the output is 7,500 W and the copper loss is 0.75² × 240 = 135 W.' },
      { value: 97.7, why: 'That is the peak, at half load. At 75% the copper loss is 0.75² × 240 = 135 W, more than the iron loss.' },
      { value: 96.9, why: 'That scales the copper loss in a straight line, 0.75 × 240 = 180 W. It goes with the load squared: 0.75² × 240 = 135 W.' },
      { value: 0.975, why: 'That is the efficiency as a fraction. Times 100 to give it as a percentage.' },
    ] },
    hint: 'The output is 7,500 W. Find the copper loss: 0.75² × 240 W. Then efficiency = output ÷ (output + iron + copper).',
    why: '1. Find the output: 0.75 × 10,000 = 7,500 W.\n2. Find the copper loss: 0.75² × 240 = 135 W.\n3. Write the rule: efficiency = 7,500 ÷ (7,500 + 60 + 135).\n4. Add the bottom: efficiency = 7,500 ÷ 7,695.\n5. Divide: efficiency = **97.5%**.',
    foot: 'The power factor is 1, so the output is 0.75 × 10 kW = 7.5 kW.' },

  { name: 'Put it together', mode: 'synthesise', section: 5,
    text: 'Put it together. Open circuit, full volts: iron loss. Short circuit, full amps: copper loss. Those two readings give the efficiency at any load.\n\nSlide the load. The efficiency peaks where the copper loss equals the iron loss, here at half load.',
    read: 'Put it together. Open circuit, full volts: iron loss. Short circuit, full amps: copper loss. Those two readings give the efficiency at any load.\n\nThe efficiency peaks where the copper loss equals the iron loss, here at half load.',
    state: { view: 'test', bench: 'both', named: ['oc', 'sc'], x: 50, vsc: 22, controls: ['x'] },
    foot: 'The iron loss is there whenever the transformer is energised, load or no load.' },

  { name: 'Voltage regulation', mode: 'explore', section: 6,
    text: 'How much does the output voltage fall under load? The load current flows through R and X in series. Their drops grow with the load. So the full-load voltage is usually lower than the no-load voltage.\n\nThat fall, as a percentage, is the [[voltage regulation]]. Two rules are in use: `fall ÷ no-load voltage × 100` and `fall ÷ full-load voltage × 100`. So check which one a figure uses.',
    state: { view: 'eq', circuit: 'simple', core: false, values: false, drops: false, controls: [] },
    foot: 'A lower regulation is not always better: some transformers have a high impedance on purpose, to keep fault currents down.' },

  { name: 'Last one: regulation', mode: 'quiz', section: 6,
    task: 'Say a transformer gives 115 V with no load and 111 V at full load. Divide by the no-load voltage. What is its regulation?',
    state: { view: 'eq', circuit: 'simple', core: false, values: false, drops: false, controls: [], ask: 'none' },
    answer: { value: 3.5, unit: '%', decimals: 1, slips: [
      { value: 3.6, why: 'That divides by the full-load voltage, 111 V. The question asks for the no-load basis: 4 ÷ 115.' },
      { value: 4, why: 'That is the fall in volts, 115 − 111. Regulation is the fall as a percentage: divide by 115 V, then times 100.' },
      { value: 96.5, why: 'That is 111 ÷ 115, the share of the voltage that is left. Regulation is the share lost: the 4 V fall ÷ 115.' },
      { value: 0.035, why: 'That is the fall as a fraction. Times 100 to give it as a percentage.' },
    ] },
    hint: 'Find the fall: 115 − 111. Divide it by the no-load voltage, 115 V. Then times 100 for a percentage.',
    why: '1. Find the fall: 115 − 111 = 4 V.\n2. Divide by the no-load voltage: 4 ÷ 115 = 0.035.\n3. Times 100: regulation = **3.5%**.\nOn the full-load basis it is 4 ÷ 111 = 3.6%.',
    foot: 'The 115 V and 111 V are example figures.' },
];
