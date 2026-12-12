// canvas: drive
// Lesson i7: Drives and UPS, three blocks in a row. A 400 V, 50 Hz supply; the DC link bare at 540 V (1.35 × 400) or
// light at about 564 V (1.41 × 400); the example pump motor is rated 400 V, 50 Hz, so 8 V for each hertz (240 V at
// 30 Hz, 320 V at 40 Hz in the lesson). The card's own questions use other figures: 25 Hz (200 V), 280 V (35 Hz) and
// the 7th harmonic (350 Hz). The rectifier and inverter are labelled blocks; precharge, the overvoltage trip and the
// battery charger are not drawn. The mains cut is shown only as an explore step: the canvas keeps the output's label
// while it asks about the traces after the cut.
const STEPS = [
  { name: 'Why AC to DC and back?', mode: 'explore', section: 1,
    text: 'Why turn AC into DC, only to turn it back into AC? The inverter builds its AC from the DC, not from the supply. So the output can have its own frequency and its own voltage.\n\nThe order to remember: AC in, then rectifier, [[DC link]] and inverter, then AC out. The DC link is the middle stage, where capacitors hold the DC. Slide the output frequency and watch only the output change.',
    read: 'Why turn AC into DC, only to turn it back into AC? The inverter builds its AC from the DC, not from the supply. So the output can have its own frequency and its own voltage.\n\nThe order to remember: AC in, then rectifier, [[DC link]] and inverter, then AC out. The DC link is the middle stage, where capacitors hold the DC.',
    state: { kind: 'drive', fout: 50, controls: ['fout'] },
    still: { fout: 30 },
    foot: 'The supply is the UK\'s 400 V, 50 Hz three-phase.' },

  { name: 'The volts at each block', mode: 'explore', section: 2,
    text: 'What voltage sits on the DC link? Take a drive on a 400 V, 50 Hz supply.\n1. The rectifier is six diodes, the bridge you know.\n2. Before smoothing, its DC averages 1.35 × 400 = 540 V.\n3. The capacitors lift it towards the supply\'s peak, 1.41 times the 400 V.\n4. On a light load, that is 1.41 × 400 = **about 564 V**.\nThe inverter\'s IGBTs then switch that DC on and off.',
    state: { kind: 'drive', fout: 50, link: 'light', rule: 'peak', controls: [] },
    foot: 'A heavy load pulls the DC link a little lower.' },

  { name: 'Predict: half the frequency', mode: 'quiz', section: 2,
    task: 'A 400 V, 50 Hz motor runs on a drive. The drive slows it to 25 Hz, half the frequency. What voltage does it give the motor?',
    state: { kind: 'drive', fout: 25, ask: 'out', controls: [] },
    options: [
      { label: '200 V', right: true, why: 'Right. The drive keeps the volts in step with the hertz. Half the hertz gets half of the 400 V.' },
      { label: '400 V', why: 'That keeps the full voltage while the frequency falls. The drive keeps the volts in step with the hertz, to hold the flux steady. So half the hertz gets half the volts.' },
      { label: '540 V', why: 'That is the DC inside the drive, not what the motor gets. The inverter builds the motor\'s voltage from it. It narrows its pulses to give the motor less.' },
      { label: '100 V', why: 'That halves it twice. Volts and hertz move in step. Half the hertz gives half the volts, not a quarter.' },
    ],
    why: 'The drive keeps the volts in step with the hertz. 25 Hz is half of 50 Hz, so the motor gets half of 400 V: **200 V**.',
    foot: 'The motor\'s 400 V, 50 Hz rating is an example.' },

  { name: 'Worked: a pump at 30 Hz', mode: 'explore', section: 3,
    text: 'A pump motor is rated 400 V, 50 Hz. You slow it to 30 Hz. What voltage does it get?\n1. Find the volts per hertz: 400 ÷ 50 = 8 V per Hz.\n2. Keep that ratio at 30 Hz: V = 8 × 30.\n3. Multiply: V = **240 V**.\nThe DC link does not change. The inverter narrows its pulses for 240 V. It repeats their pattern 30 times a second.',
    state: { kind: 'drive', fout: 30, rule: 'vout', readouts: ['vhz'], controls: ['fout'] },
    foot: 'The pump motor\'s 400 V, 50 Hz rating is an example.' },

  { name: 'Now you: 280 V at the motor', mode: 'quiz', section: 3,
    task: 'Now you. The drive gives the same pump motor 280 V. What frequency is it running at?',
    state: { kind: 'drive', fout: 35, ask: 'fout', controls: [] },
    answer: { value: 35, unit: 'Hz', decimals: 0, slips: [
      { value: 2240, why: 'That multiplies by 8. Volts = 8 × hertz, so turn it round: hertz = volts ÷ 8.' },
      { value: 50, why: 'That is the supply frequency. The motor gets less than its rated 400 V, so it runs slower than 50 Hz.' },
      { value: 26, why: 'That takes the ratio from the DC link: 540 ÷ 50. Use the motor\'s own rating: 400 ÷ 50 = 8 V per hertz.' },
    ] },
    hint: 'Volts per hertz: 400 ÷ 50 = 8. Then hertz = 280 ÷ 8.',
    why: '1. Find the volts per hertz: 400 ÷ 50 = 8 V per Hz.\n2. Turn it round: hertz = volts ÷ 8.\n3. Put in the volts: hertz = 280 ÷ 8.\n4. Divide: hertz = **35 Hz**.',
    foot: '280 V is an example reading.' },

  { name: 'A drive loses its mains', mode: 'explore', section: 4,
    text: 'What if the mains fails? Turn it off and watch the traces. The capacitors store only a little energy. They cover just a short break. Then the DC link sags away, and the drive\'s output stops.',
    read: 'What if the mains fails? The capacitors store only a little energy. They cover just a short break. Then the DC link sags away, and the drive\'s output stops.',
    state: { kind: 'drive', fout: 50, mains: true, controls: ['mains'] },
    still: { mains: false },
    foot: 'A whole break is shown. Real supplies also sag or spike without going out.' },

  { name: 'An online UPS rides through', mode: 'explore', section: 4,
    text: 'An [[online UPS]] is the same three blocks, with a battery on the DC link. Turn the mains off. The rectifier shuts off, and the battery holds the DC link up. The inverter was already running from DC. So the load sees no dip.',
    read: 'An [[online UPS]] is the same three blocks, with a battery on the DC link. If the mains fails, the rectifier shuts off. The battery holds the DC link up. The inverter was already running from DC. So the load sees no dip.',
    state: { kind: 'ups', mains: true, controls: ['mains'] },
    still: { mains: false },
    foot: 'Isolate a UPS\'s battery too. It stays live however long you wait.' },

  { name: 'The static bypass', mode: 'explore', section: 4,
    text: 'What if the inverter is badly overloaded, or the rectifier or inverter fails? A [[static bypass]] switches on fast. It is an electronic switch that feeds the load straight from the mains. The load stays on. But the rectifier and inverter no longer shield it from the mains.',
    state: { kind: 'ups', bypass: true, controls: [] },
    foot: 'The bypass path runs round all three blocks, from the mains to the load.' },

  { name: 'Where faults show', mode: 'explore', section: 5,
    text: 'Each block has a common failure: the rectifier\'s diodes, the DC link\'s capacitors, or an inverter switch. So check block by block, from the supply to the motor.\n1. Rectifier: compare the input current in the three lines. It shows the state of the diodes.\n2. DC link: it should read near 564 V on a light load.\n3. Inverter: look for pulses at the output, and a near-sine current.',
    state: { kind: 'drive', fout: 50, failures: true, link: 'light', controls: [] },
    foot: 'Before you touch it, isolate and lock off. The DC link capacitors stay charged after isolation, so wait the time marked on the drive. Then prove the DC link dead with a suitable meter.' },

  { name: 'Find the fault', mode: 'quiz', section: 5,
    task: 'The supply reads 400 V on all three lines, and the DC link about 564 V. But nothing reaches the motor. Which block has failed?',
    state: { kind: 'drive', fout: 50, fault: 'inverter', link: 'light', ask: 'fault', controls: [] },
    options: [
      { label: 'The inverter', right: true, why: 'Right. The DC link is healthy, so everything before it works. Only the inverter stands between the DC link and the motor.' },
      { label: 'The rectifier', why: 'The rectifier makes the DC. The DC link reads near the supply\'s peak, so the rectifier is doing its job.' },
      { label: 'The DC link', why: 'The DC link reads about 564 V, just where it should sit on a light load. So the fault lies further along.' },
    ],
    why: 'The supply and the DC link are both healthy. So the fault sits after the DC link: look at **the inverter** first.',
    foot: 'An example fault, found block by block.' },

  { name: 'Harmonics: the rectifier\'s side effect', mode: 'synthesise', section: 6,
    text: 'What does a drive do to the supply? The capacitors hold the DC link near the supply\'s peak. So the diodes conduct only near each peak, when the supply rises above it. The drive draws current in short gulps, not a smooth sine. The gulps carry [[harmonics]]: extra currents at whole multiples of 50 Hz.\n\nSix bumps a cycle make this a six-pulse rectifier. It makes the 5th, 7th, 11th, 13th and so on. The 5th is 5 × 50 = **250 Hz**.',
    state: { kind: 'drive', fout: 50, harmonics: true, link: 'light', readouts: ['h5'], controls: ['fout'] },
    foot: 'They come from the rectifier, not the inverter. UPS units make them too.' },

  { name: 'Now you: the 7th', mode: 'quiz', section: 6,
    task: 'The drive now runs its motor at 25 Hz. What frequency is the 7th harmonic in the supply current?',
    state: { kind: 'drive', fout: 25, harmonics: true, link: 'light', ask: 'harm', controls: [] },
    answer: { value: 350, unit: 'Hz', decimals: 0, slips: [
      { value: 175, why: 'That uses the motor\'s 25 Hz. The harmonics come from the rectifier, on the supply side. So they are multiples of the supply\'s 50 Hz.' },
      { value: 250, why: 'That is the 5th harmonic, 5 × 50. The 7th is 7 × 50.' },
      { value: 57, why: 'That adds 7 to 50. A harmonic is a whole multiple of the supply frequency, so multiply.' },
    ] },
    hint: 'Harmonics are whole multiples of the supply frequency, 50 Hz.',
    why: '1. Harmonics come from the rectifier, on the supply side.\n2. So they are multiples of the supply\'s 50 Hz, whatever the motor runs at.\n3. The 7th is 7 × 50 = **350 Hz**.',
    foot: 'The motor\'s 25 Hz is an example.' },
];
