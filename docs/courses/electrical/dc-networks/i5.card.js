// canvas: network
// Lesson i5: Internal resistance. One cell net: E and r in a dashed box, a load R, the terminal voltmeter.
// r runs down to 0.01 Ω and R to 0.05 Ω so the car battery (part 5) and the two-readings example (16 V, 0.25 Ω, 1.75 Ω) fit.
const LESSON = {
  E: { min: 1, max: 24, step: 0.5, value: 12 },
  r: { min: 0.01, max: 5, step: 0.01, value: 1 },
  RL: { min: 0.05, max: 10, step: 0.05, value: 5 },
};
const STEPS = [
  { name: 'The headlamps dim', mode: 'explore', section: 1,
    text: "Crank a car's starter and the headlamps dim. Where did their volts go?\n\nStart with one battery and one load, R. Turn R down so it draws more current, and watch the voltmeter across the battery's terminals fall.",
    read: "Crank a car's starter and the headlamps dim. Where did their volts go?\n\nStart with one battery and one load, R. The more current R draws, the lower the voltmeter across the battery's terminals reads.",
    state: { net: 'cell', E: 12, r: 1, RL: 5, meter: 'V', amps: 'arrows', controls: ['RL'] },
    foot: 'A 12 V battery with 1 Ω inside and a 5 Ω load: example values. The arrows grow with the current.' },

  { name: 'Nothing connected', mode: 'quiz', section: 1,
    task: 'The switch is open, so no current flows. What does the voltmeter across the terminals read now?',
    state: { net: 'cell', E: 12, r: 1, RL: 5, switch: 'open', meter: 'V', ask: 'Vt', controls: ['switch'] },
    options: [
      { label: '12 V', right: true, why: 'Right. With no current, nothing is spent inside the battery, so the terminals give the full EMF.' },
      { label: '10 V', why: 'That was the reading on load, while current flowed. The shortfall comes from current passing through the battery itself. With the switch open no current flows, so there is no shortfall.' },
      { label: '0 V', why: "The open switch stops the current, but the voltmeter still sits straight across the battery's two terminals. Nothing between them is broken, so it reads the battery's own voltage." },
    ],
    why: 'With no current, the battery spends nothing on itself. So the terminals give its full EMF: 12 V. A reading with nothing connected is how you read the EMF.',
    foot: 'The voltmeter is drawn ideal: it takes no current of its own.' },

  { name: 'A resistance inside', mode: 'explore', section: 1,
    text: 'Why less on load? The current flows through the battery itself, and a real battery resists it a little: its [[internal resistance]], r.\n\nr sits in series with R, so they share the EMF like any series pair. The terminals get what is left: the [[terminal voltage]], V. Turn r down and watch V climb.',
    read: 'Why less on load? The current flows through the battery itself, and a real battery resists it a little: its [[internal resistance]], r.\n\nr sits in series with R, so they share the EMF like any series pair. The terminals get what is left: the [[terminal voltage]], V. The smaller r is, the closer V comes to the EMF.',
    state: { net: 'cell', E: 12, r: 1, RL: 5, meter: 'V', drops: true, amps: true, controls: ['r'] },
    foot: 'A real battery has no point between its EMF and r to probe: you only measure the two together, at the terminals.' },

  { name: 'The lost volts', mode: 'explore', section: 2,
    text: 'How many volts does the battery spend inside? Just Ohm\'s law on r alone. In this triangle V is the lost volts, the volts across r. Cover it: I and r sit side by side, so multiply.\n\nAt 2 A through 1 Ω, that is 2 × 1 = **2 V**: the [[lost volts]]. Turn R down: more current, more lost volts.',
    read: 'How many volts does the battery spend inside? Just Ohm\'s law on r alone. In this triangle V is the lost volts, the volts across r. Cover it: I and r sit side by side, so multiply.\n\nAt 2 A through 1 Ω, that is 2 × 1 = **2 V**: the [[lost volts]]. More current means more lost volts.',
    state: { net: 'cell', E: 12, r: 1, RL: 5, drops: true, amps: true, triangle: 'VIr', cover: 'V', controls: ['RL'] },
    foot: 'Each amp costs r volts inside the battery.' },

  { name: 'What is left', mode: 'explore', section: 2,
    text: 'The drops round the loop add up to the EMF: the lost volts inside, the terminal voltage outside. So the terminals get what is left.\n\nThe rule to remember: `V = E − Ir`. The terminal voltage is the EMF minus the current times r. It has a minus, so no triangle: find Ir first, then take it off E.',
    state: { net: 'cell', E: 12, r: 1, RL: 5, kvl: true, meter: 'V', amps: true, controls: ['RL'] },
    foot: 'A battery gives its full EMF at the terminals only when no current flows.' },

  { name: 'Worked: 12 V on 5 Ω', mode: 'explore', section: 3,
    text: 'Say the 12 V battery has 1 Ω inside and drives 5 Ω. What do its terminals read?\n1. Add the loop: R + r = 5 + 1 = 6 Ω.\n2. Cover I. Here V is the EMF and R the whole loop: I = 12 ÷ 6 = 2 A.\n3. Write the rule: V = 12 − 2 × 1.\n4. Take off the lost volts: V = 12 − 2 = **10 V**.',
    state: { net: 'cell', E: 12, r: 1, RL: 5, meter: 'V', amps: true, triangle: 'VIR', cover: 'I', controls: ['RL'] },
    foot: 'Check it across the load: V = IR = 2 × 5 = 10 V, the same.' },

  { name: 'Now you: 24 V on 5.5 Ω', mode: 'quiz', section: 3,
    task: 'Say a 24 V battery has 0.5 Ω inside and drives a 5.5 Ω load. What do its terminals read?',
    state: { net: 'cell', E: 24, r: 0.5, RL: 5.5, meter: 'V', amps: 'arrows', ask: 'Vt', triangle: 'VIR', cover: 'I', controls: [] },
    answer: { value: 22, unit: 'V', decimals: 1, slips: [
      { value: 24, why: 'That is the EMF. On load the battery spends Ir volts inside itself, so the terminals read less.' },
      { value: 2, why: 'That is the lost volts, 4 × 0.5. The terminals get what is left: take them off the 24 V.' },
      { value: 21.8, why: 'That leaves r out of the current: 24 ÷ 5.5 = 4.36 A. The current crosses r too, so add it first: 24 ÷ (5.5 + 0.5) = 4 A.' },
      { value: 26, why: 'That adds the lost volts. They are spent inside the battery, so take them away: V = E − Ir.' },
    ] },
    hint: 'Add the loop first: I = 24 ÷ (5.5 + 0.5). Then V = E − Ir.',
    why: '1. Add the loop: R + r = 5.5 + 0.5 = 6 Ω.\n2. Cover I: I = 24 ÷ 6 = 4 A.\n3. Write the rule: V = 24 − 4 × 0.5.\n4. Take off the lost volts: V = 24 − 2 = 22 V.',
    foot: 'A 24 V battery with 0.5 Ω inside: example values.' },

  { name: 'Two readings', mode: 'explore', section: 4,
    text: 'How do you find r when you cannot get inside the battery? Take two readings. Say it reads 16 V switched off: that is the EMF. Switched on, it reads 14 V while 8 A flows.\n1. Find the lost volts: 16 − 14 = 2 V.\n2. Cover r. The triangle\'s V is the lost volts, not the 14 V on the meter: r = 2 ÷ 8 = **0.25 Ω**.',
    state: { net: 'cell', E: 16, r: 0.25, RL: 1.75, switch: 'closed', meter: 'AV', triangle: 'VIr', cover: 'r', controls: ['switch'] },
    foot: 'A battery on charge makes hydrogen: keep sparks away from one on charge or just charged, and switch off before you connect or disconnect at its terminals.' },

  { name: 'Now you: find r', mode: 'quiz', section: 4,
    task: 'With nothing connected, this battery reads 12 V. On load it reads 10 V while 5 A flows. What is its internal resistance?',
    state: { net: 'cell', E: 12, r: 0.4, RL: 2, meter: 'AV', ask: 'r', triangle: 'VIr', cover: 'r', controls: [] },
    answer: { value: 0.4, unit: 'Ω', decimals: 1, slips: [
      { value: 2, why: "That is 10 ÷ 5, the terminal voltage over the current. It gives the load's resistance, not r. Use the lost volts: 12 − 10 = 2 V." },
      { value: 2.4, why: 'That is 12 ÷ 5, the EMF over the current: the whole loop, load and r together. Only the lost volts are spent across r.' },
      { value: 10, why: 'That multiplies the lost volts by the current. Cover r in the triangle: the volts sit over I, so divide: 2 ÷ 5.' },
    ] },
    hint: 'Find the lost volts first: 12 − 10 = 2 V. They are the triangle\'s V, not the meter\'s 10 V. Then cover r: lost volts ÷ current.',
    why: '1. Take the no-load reading as the EMF: E = 12 V.\n2. Find the lost volts: 12 − 10 = 2 V.\n3. Cover r: r = 2 ÷ 5.\n4. Divide: r = 0.4 Ω.',
    foot: 'Example readings. Read V and I at the same moment, while that current flows. r is only a snapshot.' },

  { name: 'Crank it', mode: 'explore', section: 5,
    text: 'Back to the car. The headlamps and the starter sit in parallel, so the battery sees them as one load, R. It starts on the headlamps alone.\n\nSlide R down as the starter cuts in. The current leaps, and every amp loses 0.01 V inside: the triangle\'s V. So the terminal voltage falls and the headlamps dim.',
    read: 'Back to the car. The headlamps and the starter sit in parallel, so the battery sees them as one load, R. On the headlamps alone, about 10 A flows.\n\nAs the starter cuts in, R falls and the current leaps. Every amp loses 0.01 V inside: the triangle\'s V. So the terminal voltage falls and the headlamps dim.',
    state: { net: 'cell', E: 12, r: 0.01, RL: 1.2, meter: 'V', amps: true, drops: true, triangle: 'VIr', cover: 'V', controls: ['RL'] },
    still: { RL: 0.05 },
    foot: 'Say 12 V and 0.01 Ω inside: example values. When the engine fires the starter stops, and the voltage recovers.' },

  { name: 'The most power', mode: 'synthesise', section: 6,
    text: 'How do you get the most power into a load? Slide R and watch the dot on the curve. It peaks where R equals r.\n\nBut there the battery heats itself just as much, so half the power is wasted. That is why a battery is normally run with R far bigger than r.',
    read: 'How do you get the most power into a load? The curve peaks where R equals r.\n\nBut there the battery heats itself just as much, so half the power is wasted. That is why a battery is normally run with R far bigger than r.',
    state: { net: 'cell', E: 12, r: 1, RL: 5, plot: true, meter: 'V', readouts: ['P', 'Pr'], controls: ['RL', 'r'] },
    foot: 'On the 5 Ω load the load gets 20 W and the battery wastes just 4 W.' },

  { name: 'Most power from 24 V', mode: 'quiz', section: 6,
    task: 'Say a 24 V battery has 2 Ω inside. For the most power, its load is matched to it: R = r = 2 Ω. How much power reaches the load?',
    state: { net: 'cell', E: 24, r: 2, RL: 2, triangle: 'PIV', cover: 'P', ask: 'P', readouts: ['P'], controls: [] },
    options: [
      { label: '72 W', right: true, why: 'Right. 6 A at 12 V gives 72 W, and the battery heats itself with the same 72 W.' },
      { label: '144 W', why: 'That is 24 × 6, the EMF times the current: all the power the battery makes. Half of it heats the battery, so the load gets only the terminal voltage times the current.' },
      { label: '288 W', why: 'That is 24 × 24 ÷ 2, as if the whole 24 V sat across the load. The current crosses r as well, so the load only gets the 12 V left at the terminals.' },
    ],
    why: 'R = r, so the EMF splits evenly.\n1. Find the current: I = 24 ÷ (2 + 2) = 6 A.\n2. Find V: V = 24 − 6 × 2 = 12 V.\n3. Cover P: P = V × I = 12 × 6 = 72 W.',
    foot: 'A 24 V battery with 2 Ω inside: example values.' },
];
