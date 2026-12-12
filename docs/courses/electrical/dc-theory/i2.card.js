// canvas: loop
// Lesson i2, Voltage and resistance: the live loop with a resistor, the supply 0 to 24 V (opening on 12 V) and the
// resistance 1 to 48 Ω (opening on 6 Ω, where 2 A flows). The wires and battery are drawn perfect.
const LESSON = { V: { min: 0, max: 24, step: 0.5, value: 12 }, R: { min: 1, max: 48, step: 1, value: 6 } };
const STEPS = [
  { name: 'Energy for each coulomb', mode: 'explore', section: 1,
    text: 'What does the 12 V on a battery tell you? How much energy it gives each coulomb: 12 joules. A [[volt]] is just one joule per coulomb.\n\nThe counter counts the coulombs. The voltmeter reads the joules each one hands over in the resistor. Turn the supply up: every coulomb carries more, and the counter climbs faster.',
    state: { V: 12, R: 6, meter: 'voltmeter', counter: true, controls: ['V'] },
    foot: 'The wires are drawn perfect, so each coulomb hands the resistor all the energy the battery gave it.' },

  { name: 'Turned up to 18 V', mode: 'quiz', section: 1,
    task: 'The supply is turned up to 18 V. How much energy does each coulomb now hand over in the resistor?',
    state: { V: 18, R: 6, meter: 'voltmeter', ask: 'V', controls: [] },
    options: [
      { label: '12 J, as before', why: '12 J was the figure at 12 V. The supply sets the energy each coulomb gets, one joule for every volt, so at 18 V each one carries 18 J.' },
      { label: '3 J', why: 'That is 18 ÷ 6, which gives the current in amps, not energy. The energy each coulomb carries depends only on the voltage.' },
      { label: '18 J', right: true, why: 'One joule per coulomb for every volt, and with perfect wires the resistor takes it all.' },
      { label: '18 J in all, shared out among the coulombs', why: 'Voltage is not a store of energy. An 18 V supply gives 18 J to every single coulomb that passes, however many pass.' }],
    why: 'A volt is one joule per coulomb, so an 18 V supply gives each coulomb 18 J. The resistor takes all of it.',
    foot: 'A real battery\'s voltage sags a little when it delivers current; this one is drawn perfect.' },

  { name: 'The rule: W = QV', mode: 'explore', section: 2,
    text: 'The rule to remember: `W = QV`. Energy equals charge times voltage: W in joules, Q in coulombs, V in volts.\n\nIn its triangle, W sits on top, with Q and V side by side below. Cover the one you want, just as with Q = It. It needs the charge, not the current.',
    state: { V: 12, R: 6, meter: 'both', counter: true, triangle: 'WQV', controls: ['V'] },
    foot: 'Two 12 V batteries give each coulomb the same 12 J; the one with more amp-hours holds more energy.' },

  { name: 'An energy sum', mode: 'explore', section: 3,
    text: 'How much energy does a 12 V battery give 600 C of charge?\n1. Cover W: Q and V side by side, so `W = Q × V`.\n2. Put in the numbers: `W = 600 × 12`.\n3. Multiply: **W = 7200 J**.\nEach of the 600 coulombs carried 12 J.',
    state: { V: 12, R: 6, meter: 'both', counter: true, triangle: 'WQV', cover: 'W', controls: [] },
    foot: '600 C is what 2 A carries in 5 minutes.' },

  { name: 'A contactor coil', mode: 'quiz', section: 3,
    task: 'Now you. Say a contactor\'s coil takes 720 J from 30 C of charge. What is the supply voltage?',
    state: { V: 24, R: 48, meter: 'none', ask: 'V', triangle: 'WQV', controls: [] },
    answer: { value: 24, unit: 'V', decimals: 0, slips: [
      { value: 21600, why: 'That multiplies 720 by 30. Cover V on the triangle: W sits over Q, so divide.' },
      { value: 0.0417, why: 'That is 30 ÷ 720, upside down. W sits on top of the triangle, so V = W ÷ Q.' }] },
    hint: 'Cover V on the triangle: W sits over Q, so divide W by Q.',
    why: '1. Cover V: W over Q, so `V = W ÷ Q`.\n2. Put in the numbers: `V = 720 ÷ 30`.\n3. Divide: **V = 24 V**. Each coulomb handed the coil 24 J.',
    foot: 'With amps and seconds instead of coulombs, find the charge first with Q = It.' },

  { name: 'EMF and p.d.', mode: 'explore', section: 4,
    text: 'Where is the energy put in, and where is it taken out? The [[EMF]] is what the battery gives each coulomb. The [[potential difference]], or p.d., is what a part takes. Both are in volts.\n\nOpen the switch. Nothing flows, so the resistor takes nothing: its p.d. drops to 0 V. The gap now has the battery\'s whole voltage across it.',
    read: 'Where is the energy put in, and where is it taken out? The EMF is what the battery gives each coulomb. The potential difference, or p.d., is what a part takes. Both are in volts. With the switch open nothing flows, so the resistor takes nothing and its p.d. is 0 V. The gap has the battery\'s whole voltage across it.',
    still: { sw: false },
    state: { V: 12, R: 6, meter: 'voltmeter', emf: true, switch: 'closed', controls: ['switch'] },
    foot: 'Safety first: an open switch or a blown fuse can have the full supply voltage across it.' },

  { name: 'Twice the resistance', mode: 'quiz', section: 4,
    task: 'The resistance doubles from 6 Ω to 12 Ω, on the same 12 V. What does the voltmeter read now?',
    state: { V: 12, R: 12, meter: 'both', emf: true, ask: 'V', controls: [] },
    options: [
      { label: '6 V, as the current halves', why: 'The current does halve, but voltage is energy per coulomb, not per second. Fewer coulombs pass each second, yet each one still hands over the same 12 J.' },
      { label: '24 V, twice the resistance', why: 'The battery sets how much energy each coulomb gets: 12 J at 12 V. More resistance cannot give a coulomb more than the battery gave it, so the reading stays at 12 V.' },
      { label: '12 V, as before', right: true, why: 'Fewer coulombs pass each second, but each one still hands over 12 J.' }],
    why: 'The voltmeter reads the joules each coulomb hands over. The battery gives each one 12 J, and with perfect wires the resistor takes it all, whatever its resistance.',
    foot: 'The resistor keeps the same resistance at every setting; a real lamp\'s rises as it heats.' },

  { name: 'Resistance', mode: 'explore', section: 5,
    text: 'Why does one battery drive a big current through one part and a small one through another? [[Resistance]]: how much a part opposes the flow of charge, in ohms, Ω. In the water pipe, the pump is the battery and the narrow pipe the resistor.\n\nTurn the resistance up. The dots slow and the ammeter falls. The voltmeter holds steady, because each coulomb still hands over the same joules.',
    state: { V: 12, R: 6, meter: 'both', emf: true, view: 'pipe', controls: ['R'] },
    foot: 'You know the range from testing: a continuity test reads low ohms, good insulation megohms.' },

  { name: 'Conductance', mode: 'explore', section: 6,
    text: 'Sometimes the handier question is how easily a part lets charge through. That is its [[conductance]], G, in siemens, S.\n1. Write the rule: `G = 1 ÷ R`.\n2. Put in the number: `G = 1 ÷ 20`.\n3. Divide: **G = 0.05 S**.\nTwice the resistance, half the conductance.',
    state: { V: 12, R: 20, meter: 'both', emf: true, readouts: ['G'], controls: ['R'] },
    foot: 'A siemens is an amp per volt; the readout writes 0.05 S as 50.0 mS.' },

  { name: 'Put together', mode: 'synthesise', section: 6,
    text: 'Put it together. The supply sets the joules each coulomb carries, and the voltmeter shows them handed over. The supply and the resistance together set how many coulombs pass each second: more push or less resistance, more current. The ammeter and counter show that.\n\nOpen the switch: the flow stops, but the push waits across the gap.',
    read: 'Put it together. The supply sets the joules each coulomb carries, and the voltmeter shows them handed over. The supply and the resistance together set how many coulombs pass each second: more push or less resistance, more current. The ammeter and counter show that. With the switch open the flow stops, but the push waits across the gap.',
    state: { V: 12, R: 6, meter: 'both', emf: true, view: 'pipe', counter: true, switch: 'closed', controls: ['V', 'R', 'switch'] },
    foot: 'Water is only a picture: cut a pipe and it pours out; cut a wire and the flow just stops.' },

  { name: 'Four times the resistance', mode: 'quiz', section: 6,
    task: 'Now 24 Ω, four times the resistance, on the same 12 V. What does each coulomb hand over, and what happens to the conductance G?',
    state: { V: 12, R: 24, meter: 'both', emf: true, readouts: ['G'], ask: 'V', controls: [] },
    options: [
      { label: '3 J; G falls to a quarter', why: 'The conductance part is right: G = 1 ÷ R. But the energy each coulomb carries is set by the supply, 12 J at 12 V. More resistance means fewer coulombs a second, not less energy for each one.' },
      { label: '12 J; G rises four times', why: 'The energy part is right. But conductance is resistance turned upside down: G = 1 ÷ R. Four times the resistance gives a quarter of the conductance.' },
      { label: '12 J; G falls to a quarter', right: true, why: 'The supply still gives each coulomb 12 J, and G = 1 ÷ R, so four times the resistance is a quarter of the conductance.' },
      { label: '48 J; G falls to a quarter', why: 'A part cannot take more energy from a coulomb than the battery gave it. The battery gives each one 12 J, so the voltmeter stays at 12 V.' }],
    why: 'Each coulomb still hands over 12 J. G = 1 ÷ 24 = 0.0417 S, a quarter of 0.167 S. Only the coulombs a second fall.',
    foot: 'In a kettle the same current passes through flex and element; resistance decides which takes most energy.' },
];
