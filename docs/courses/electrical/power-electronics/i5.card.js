// canvas: converter
// Lesson i5, DC-DC converters: the buck and buck-boost from 24 V, the boost from 5 V (the canvas's defaults). The duty
// slider moves in 1% steps here, so the panel's worked D = 0.21 (5 V from 24 V) sits on it. The panel works 25% → 6 V,
// D = 5 ÷ 24 = 0.21 (now you 18 V → 0.75), 80% → 25 V on the boost and 25% → −8 V on the buck-boost. So the card asks
// 35% → 8.4 V, 14.4 V → D = 0.6, the boost at 75% → 20 V and the buck-boost at 75% → −72 V. No step before a typed
// question shows a readout its slider could drive to that answer: the duty slider shows on step 1, with no readout,
// and on step 7 only once it is answered; the last step's buck-boost cannot be set from the topology step, held at 50%. The duty question
// hides the scope, since the pulses' width would show D. The converter canvas draws no triangle: Vout = D × Vin is
// three single values, so "cover D" is said in words. Efficiency, input current and the transformer analogy stay in the
// panel and the practice: the canvas draws none of them.
// Fixes after review (12 Dec): lit parts sit on a pale band (canvas); step 4 no longer shows the trace step 5 asks
// about, and holds the switch on (`still`), so its lit path cannot show the diode loop before step 5 asks; step 5's still rests in the off-time (`hold: 'off'`) so after Why the band runs diode, coil, load and back;
// step 7's scope shows once answered (`scope: 'ask'`), so the duty slider drives it.
const LESSON = { D: { min: 10, max: 90, step: 1, value: 50 } };
const STEPS = [
  { name: 'Why switch?', mode: 'explore', section: 1,
    text: 'How do you get a lower DC voltage without wasting power? A resistor can drop the spare volts, but it turns their power into heat. Dropping 5 V at 10 A wastes 50 W.\n\nPower is volts times amps. Fully on, a switch has almost no volts across it. Fully off, almost no current flows. So either way, a switch wastes very little. Slide D, the share of time it is on, and watch the output follow.',
    read: 'How do you get a lower DC voltage without wasting power? A resistor can drop the spare volts, but it turns their power into heat. Dropping 5 V at 10 A wastes 50 W.\n\nPower is volts times amps. Fully on, a switch has almost no volts across it. Fully off, almost no current flows. So either way, a switch wastes very little. Here a switch flicks on and off, and the output follows how long it stays on.',
    state: { topo: 'buck', D: 50, controls: ['D'] },
    foot: 'The switching is slowed right down. Real converters switch far faster.' },

  { name: 'The load sees the average', mode: 'explore', section: 2,
    text: 'What does the load get from a fast switch? A row of pulses: full volts, then none. Smooth them, and the load gets their average.\n\nThe [[duty cycle]], D, is the share of each cycle the switch is on. The average is D times the input: 0.25 × 24 = **6 V**.',
    state: { topo: 'buck', D: 25, rule: 'buck', readouts: ['Vout'], controls: [] },
    foot: 'D runs from 0, always off, to 1, always on. Here it is 0.25, or 25%.' },

  { name: 'Now you: 35%', mode: 'quiz', section: 2,
    task: 'The switch is now on 35% of each cycle, still from 24 V. What output voltage does the load get?',
    state: { topo: 'buck', D: 35, rule: 'buck', ask: 'Vout', readouts: ['Vout'], controls: [] },
    answer: { value: 8.4, unit: 'V', decimals: 1, slips: [
      { value: 15.6, why: 'That uses 0.65, the share the switch is off. D is the share it is on: 0.35.' },
      { value: 840, why: 'That puts D in as 35. Use the decimal: 35% is 0.35.' },
      { value: 24, why: 'That is the height of each pulse. The load gets the pulses\' average, so it is less.' }] },
    hint: 'Change 35% to a decimal. Then multiply it by the 24 V input.',
    why: '1. Change D to a decimal: D = 0.35.\n2. Put in the numbers: Vout = 0.35 × 24.\n3. Multiply: Vout = **8.4 V**.',
    foot: 'An example duty. A control circuit sets D to hold the output steady.' },

  { name: 'The coil keeps it flowing', mode: 'explore', section: 3,
    text: 'How do you smooth the pulses without wasting power? Put a coil in series with the load, and a capacitor across the load. You know a coil fights any change in its current.\n\nSwitch on: the input pushes current through the coil to the load. The coil\'s current ramps up, and it stores energy. When the switch opens, what will the coil\'s current do? Choose on the next step.',
    read: 'How do you smooth the pulses without wasting power? Put a coil in series with the load, and a capacitor across the load. You know a coil fights any change in its current.\n\nSwitch on: the input pushes current through the coil to the load. The coil\'s current ramps up, and it stores energy. The next step asks what happens when the switch opens.',
    state: { topo: 'buck', D: 50, scope: false, still: true, controls: [] },
    foot: 'The coil\'s current is drawn as a shape only, with no scale.' },

  { name: 'The switch opens', mode: 'quiz', section: 3,
    task: 'The switch is on, and the coil\'s current is ramping up. What does it do once the switch opens?',
    state: { topo: 'buck', D: 50, hold: 'off', ask: 'iL', controls: [] },
    options: [
      { label: 'Keeps flowing, ramping down', right: true, why: 'Right. The coil keeps its current going, round through the diode. It gives up its energy, so the current slowly falls.' },
      { label: 'Stops at once', why: 'A coil fights any change in its current, and stopping dead is the biggest change. Its voltage swings round to keep the current going.' },
      { label: 'Turns round and flows back', why: 'Nothing pushes it backwards. The coil keeps it going the same way, round through the diode and the load.' }],
    why: 'A coil fights any change, so its current cannot stop at once. The diode lets it loop round through the load. The coil gives up its energy, so the current **ramps down but keeps flowing**.',
    foot: 'Ideal parts: nothing is lost in the switch, the coil or the diode.' },

  { name: 'The buck rule', mode: 'explore', section: 4,
    text: 'Why does the load get the whole average? The pulses\' volts are shared between the coil and the load. Each cycle, the coil\'s current climbs, then falls back to where it started. So its push up and its push down cancel out. On average the coil takes no volts. This is a [[buck converter]], and its rule is `Vout = D × Vin`.\n\nWhat D gives 5 V from 24 V? Cover D: Vout sits over Vin, so divide.\n1. Write the rule for D: D = Vout ÷ Vin.\n2. Put in the numbers: D = 5 ÷ 24.\n3. Divide: D = **0.21**, on about 21% of the time.',
    state: { topo: 'buck', D: 21, rule: 'buck', readouts: ['Vout'], controls: [] },
    foot: 'The rule holds while the coil\'s current never falls to zero.' },

  { name: 'Now you: 14.4 V', mode: 'quiz', section: 4,
    task: 'Now you. A 24 V supply must feed a 14.4 V load. What duty cycle does the buck need?',
    state: { topo: 'buck', D: 60, scope: 'ask', rule: 'buck', readouts: ['Vout'], ask: 'D', controls: ['D'] },
    answer: { value: 0.6, decimals: 2, accept: [60], slips: [
      { value: 1.67, why: 'That divides the wrong way: 24 ÷ 14.4. Cover D, and Vout sits over Vin: 14.4 ÷ 24.' },
      { value: 0.4, why: 'That is the share the switch is off. D is the share it is on: 14.4 ÷ 24.' },
      { value: 40, why: 'That is the off-time as a percentage. D is the on-time share: 14.4 ÷ 24 = 0.6, or 60%.' }] },
    hint: 'Cover D in Vout = D × Vin: D = Vout ÷ Vin.',
    why: '1. Cover D: D = Vout ÷ Vin.\n2. Put in the numbers: D = 14.4 ÷ 24.\n3. Divide: D = **0.6**, on 60% of the time.',
    foot: 'Give D as a decimal or as a percentage.' },

  { name: 'The boost', mode: 'explore', section: 5,
    text: 'Can a switch and a coil give more than the input? Move the coil to the input side: a [[boost converter]]. Switch on, and the coil stores energy from the input. Switch off, and the coil keeps its current flowing. Now it sits in series with the input, so their voltages add. The output sits above the input.\n\nThe rule: `Vout = Vin ÷ (1 − D)`. From 5 V at 80%:\n1. Put in the numbers: Vout = 5 ÷ (1 − 0.8).\n2. Take D from 1: Vout = 5 ÷ 0.2.\n3. Divide: Vout = **25 V**.',
    read: 'Can a switch and a coil give more than the input? Put the coil on the input side instead: a [[boost converter]]. Switch on, and the coil stores energy from the input. Switch off, and the coil keeps its current flowing. Now it sits in series with the input, so their voltages add. The output sits above the input.\n\nThe rule: `Vout = Vin ÷ (1 − D)`. From 5 V at 80%:\n1. Put in the numbers: Vout = 5 ÷ (1 − 0.8).\n2. Take D from 1: Vout = 5 ÷ 0.2.\n3. Divide: Vout = **25 V**.',
    state: { topo: 'boost', D: 80, rule: 'boost', readouts: ['Vout'], controls: [] },
    foot: 'Near 100%, the rule climbs without limit. A real boost tops out well before that.' },

  { name: 'Now you: a boost at 75%', mode: 'quiz', section: 5,
    task: 'Now you. The same boost runs from 5 V at 75%. What output voltage comes out?',
    state: { topo: 'boost', D: 75, rule: 'boost', ask: 'Vout', readouts: ['Vout'], controls: [] },
    answer: { value: 20, unit: 'V', decimals: 0, slips: [
      { value: 3.75, why: 'That is the buck rule, 0.75 × 5. A boost steps up, so its output is above its 5 V input.' },
      { value: 6.67, why: 'That divides by D, 0.75. The rule divides by 1 − D, the share the switch is off: 0.25.' },
      { value: 1.25, why: 'That multiplies 5 by 0.25. The rule divides 5 by it.' }] },
    hint: 'Take D from 1 first. Then divide 5 V by what is left.',
    why: '1. Put in the numbers: Vout = 5 ÷ (1 − 0.75).\n2. Take D from 1: Vout = 5 ÷ 0.25.\n3. Divide: Vout = **20 V**.',
    foot: 'An example duty, on the same 5 V supply.' },

  { name: 'Buck-boost', mode: 'explore', section: 6,
    text: 'What if you need either more or less than the input? A [[buck-boost converter]] does both. Switch on, and the coil stores energy. Switch off, and the coil keeps its current going. It pushes that current up through the load, from bottom to top. So the output comes out the other way up.\n\nThe rule: `Vout = −Vin × D ÷ (1 − D)`. From 24 V at 25%:\n1. Put in the numbers: Vout = −24 × 0.25 ÷ 0.75.\n2. Multiply the top: Vout = −6 ÷ 0.75.\n3. Divide: Vout = **−8 V**.',
    state: { topo: 'buckboost', D: 25, rule: 'buckboost', readouts: ['Vout'], controls: [] },
    foot: 'All three use the same parts: a switch, a coil, a diode and a capacitor.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. Same parts, three layouts, all at 50%. A buck halves its input. A boost doubles it. A buck-boost gives the same size, the other way up.\n\nSo for lower volts out, use a buck. For higher, use a boost. For either, with the output the other way up, use a buck-boost.',
    state: { topo: 'buck', D: 50, controls: ['topo'], readouts: ['Vout'] },
    foot: 'A buck works like a DC step-down transformer: volts down, amps up.' },

  { name: 'Which rule?', mode: 'quiz', section: 6,
    task: 'Last one. The buck-boost runs from 24 V at 75%. What output voltage comes out?',
    state: { topo: 'buckboost', D: 75, rule: 'buckboost', ask: 'Vout', readouts: ['Vout'], controls: [] },
    answer: { value: -72, unit: 'V', decimals: 0, slips: [
      { value: 72, why: 'That forgets the minus sign. A basic buck-boost\'s output comes out the other way up.' },
      { value: 18, why: 'That is the buck rule, 0.75 × 24. A buck-boost also divides by 1 − D, and flips the sign.' },
      { value: 96, why: 'That is the boost rule, 24 ÷ 0.25. A buck-boost also multiplies by D, and flips the sign.' }] },
    hint: 'Use Vout = −Vin × D ÷ (1 − D). Multiply the top first.',
    why: '1. Put in the numbers: Vout = −24 × 0.75 ÷ 0.25.\n2. Multiply the top: Vout = −18 ÷ 0.25.\n3. Divide: Vout = **−72 V**.',
    foot: 'An example duty, on the same 24 V supply.' },
];
