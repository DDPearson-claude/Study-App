// canvas: network
// Lesson i4, Kirchhoff's laws. The lesson's network: 24 V, R1 = 2 Ω, then R2 = 18 Ω and R3 = 9 Ω in parallel
// (3 A in, 1 A and 2 A out; R1 drops 6 V, each branch 18 V). The questions use other example values so the panel
// never works them: R2 = 6 Ω, R3 = 3 Ω (6 A in, 2 A and 4 A out); R1 = 4 Ω with them (R1 drops 16 V, the branches 8 V);
// and the fault loop: 24 V, R1 = 4 Ω, R2 = 8 Ω and a switch (2 A, drops 8 V, 16 V and 0 V).
// The slider tops (R1 15 Ω, R2 36 Ω, R3 12 Ω) cover every value the steps use, and put RT at 15 + 36 × 12 ÷ 48 = 24 Ω
// with every control at its highest, the supply's own figure: the canvas registers an RT readout on every page, and the
// self-test would otherwise read the drawn RT label at a second value as an echo of it.
const LESSON = { V: { value: 24 }, R1: { value: 2, max: 15 }, R2: { value: 18, max: 36 }, R3: { value: 9, max: 12 }, across: ['supply', 'R1', 'R2', 'R3', 'S'] };
const STEPS = [
  { name: 'In equals out', mode: 'explore', section: 1,
    text: 'Can 3 A flow into a junction and only 2.5 A flow out? No. No charge is made or lost where wires meet, so whatever flows in must flow out.\n\nTurn R2 and watch the ringed junction. The currents re-share, but out always adds up to in. That is [[Kirchhoff\'s current law]].',
    read: 'Can 3 A flow into a junction and only 2.5 A flow out? No. No charge is made or lost where wires meet, so whatever flows in must flow out.\n\nAt the ringed junction, 3 A comes in, and 1 A and 2 A go out. In equals out: 3 = 1 + 2. That is [[Kirchhoff\'s current law]].',
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, amps: true, kcl: true, sums: true, controls: ['R2'] },
    foot: 'The arrows show conventional current, from + round to −. The electrons drift the other way.' },

  { name: 'Balance the junction', mode: 'quiz', section: 1,
    task: 'Now R2 is 6 Ω and R3 is 3 Ω, as an example. 6 A flows into the junction, and 2 A leaves along R2. How much goes down the rail to R3?',
    answer: { value: 4, unit: 'A', decimals: 0, slips: [
      { value: 8, why: 'That adds the 2 A to the 6 A. The 2 A is part of the 6 A, leaving by one path. What comes in is shared out, never added to.' },
      { value: 2, why: 'That gives R3 the same as R2. But in must equal out, and 2 + 2 is not 6. R3 is the smaller resistor, so it takes the bigger share.' },
      { value: 6, why: 'That sends all of it down to R3. But 2 A has already left along R2, and no charge is made at a junction. Only the rest goes on.' },
      { value: 3, why: 'That halves the 6 A. Branches split by resistance, not in halves, and in must equal out: 2 + 3 is only 5 A.' },
    ] },
    hint: 'In equals out: 6 = 2 + the current to R3.',
    why: 'In equals out: 6 = 2 + I3, so I3 = 6 − 2 = **4 A**. R3, the smaller resistor, takes the bigger share.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 6, R3: 3, amps: true, kcl: true, sums: true, ask: 'I3', controls: [] },
    foot: 'Example values: 2 Ω, then 6 Ω and 3 Ω side by side, on 24 V.' },

  { name: 'Round a loop', mode: 'explore', section: 2,
    text: 'Follow one coulomb round the shaded loop. The 24 V supply gives it 24 J, and R1 and R2 take all 24 J off it before it gets back.\n\nTurn R2 up. The pair takes a bigger share and R1 a smaller one, yet the drops always add up to 24 V. Round any loop, the drops add up to the supply: that is [[Kirchhoff\'s voltage law]].',
    read: 'Follow one coulomb round the shaded loop. The 24 V supply gives it 24 J, and R1 and R2 take all 24 J off it: 24 = 6 + 18.\n\nWhatever R2 is, the drops round this loop add up to 24 V. Round any loop, the drops add up to the supply: that is [[Kirchhoff\'s voltage law]].',
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, kvl: true, loop: 2, sums: true, controls: ['R2'] },
    foot: 'A volt is a joule per coulomb, so a 24 V supply gives each coulomb 24 J.' },

  { name: 'The loop through R3', mode: 'quiz', section: 2,
    task: 'Now R1 is 4 Ω, R2 is 6 Ω and R3 is 3 Ω, as an example. Walk the shaded loop through R3. R1 drops 16 V. What does R3 drop?',
    answer: { value: 8, unit: 'V', decimals: 0, slips: [
      { value: 16, why: 'That is R1\'s drop again. Each part takes its own share, and the shares round the loop must add up to the supply.' },
      { value: 24, why: 'That gives R3 the whole supply. R1 has already taken 16 V of it, so only the rest is left for R3.' },
      { value: 40, why: 'That adds the drop to the supply. The drops add up to the supply, so take R1\'s away: what the supply gives, the parts take.' },
      { value: 12, why: 'That splits the 24 V in half. The parts share it by their resistance, not equally. Walk the loop: 24 = 16 + V3.' },
    ] },
    hint: 'Round the loop, the drops add up to the supply: 24 = 16 + V3.',
    why: 'Round the loop: 24 = 16 + V3, so V3 = 24 − 16 = **8 V**. The loop through R2 gives the same 8 V, as both branches join the same two nodes.',
    state: { net: 'mixed', V: 24, R1: 4, R2: 6, R3: 3, kvl: true, loop: 3, sums: true, ask: 'V3', controls: [] },
    foot: 'Example values: 4 Ω, then 6 Ω and 3 Ω side by side, on 24 V.' },

  { name: 'Fill a gap', mode: 'explore', section: 3,
    text: 'What if you cannot measure everything? The two laws fill the gaps, whatever the parts are:\n1. Read the supply: 24 V.\n2. Read R2: 18 V.\n3. Walk the loop: V1 = 24 − 18 = **6 V**.\nNow move the probes to R1: the meter agrees. One subtraction gave a reading you never took.',
    read: 'What if you cannot measure everything? The two laws fill the gaps, whatever the parts are, lamps and motors included:\n1. Read the supply: 24 V.\n2. Read R2: 18 V.\n3. Walk the loop: V1 = 24 − 18 = **6 V**.\nThe voltmeter across R1 agrees: one subtraction gave the reading.',
    still: { across: 'R1' },
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, meter: 'V', across: 'supply', controls: ['across'] },
    foot: 'The voltmeter is drawn taking no current; a real one takes a tiny amount.' },

  { name: 'A part you cannot reach', mode: 'quiz', section: 3,
    task: 'A new loop, with a switch. Say R1 is out of reach. The meter reads 16 V across R2, and 0 V across the closed switch. What does R1 drop?',
    answer: { value: 8, unit: 'V', decimals: 0, slips: [
      { value: 16, why: 'That is R2\'s reading. R1 takes its own share of the 24 V, and the shares must add up to the supply.' },
      { value: 24, why: 'That gives R1 the whole supply. R2 has already taken 16 V, so only the rest is left for R1.' },
      { value: 40, why: 'That adds R2\'s reading to the supply. Round a loop the drops add up to the supply, so take R2\'s away.' },
      { value: 0, why: 'That copies the switch. A closed switch drops nothing, but current flows through R1, so it takes a share.' },
    ] },
    hint: 'Walk the loop: 24 = V1 + 16 + 0.',
    why: 'Round the loop: 24 = V1 + 16 + 0, so V1 = 24 − 16 − 0 = **8 V**. You never had to touch R1.',
    state: { net: 'series', n: 2, V: 24, R1: 4, R2: 8, switch: 'closed', meter: 'V', across: 'R2', drops: true, ask: 'V1', controls: [] },
    foot: 'A healthy closed switch is drawn with no resistance; a real one\'s contacts drop a little.' },

  { name: 'Closed, yet 24 V', mode: 'explore', section: 4,
    text: 'A switch shows on, but the loop is dead: the ammeter reads 0 A. Where will the 24 V sit? Predict, then probe R1, R2 and the switch.\n\nOnly the switch holds the 24 V. With no current, R1 and R2 drop nothing, and the drops must still add up to 24 V. So the switch is open inside, whatever its lever says.',
    read: 'A switch shows on, but the loop is dead: the ammeter reads 0 A. The meter reads 0 V across R1 and R2, and 24 V across the switch.\n\nOnly the switch holds the 24 V. With no current, R1 and R2 drop nothing, and the drops must still add up to 24 V. So the switch is open inside, whatever its lever says.',
    still: { across: 'S', reveal: true },
    state: { net: 'series', n: 2, V: 24, R1: 4, R2: 8, switch: 'closed', fault: 'open', at: 'S', hidden: true, meter: 'AV', across: 'R1', controls: ['across', 'reveal'] },
    foot: 'Volt readings like these are taken live: use fused, shrouded probes, even at 24 V.' },

  { name: 'Which part is open?', mode: 'quiz', section: 4,
    task: 'Another dead loop, switch on. You read 0 V across the switch, 0 V across R1 and 24 V across R2. Which part is open?',
    options: [
      { label: 'R2 is open', right: true, why: 'The open part holds the whole 24 V. With no current, every healthy part drops nothing.' },
      { label: 'The switch is open', why: 'An open switch would hold the 24 V itself. It reads 0 V, so its contacts are making, and the break is somewhere else in the loop.' },
      { label: 'R1 is open', why: 'An open R1 would hold the whole 24 V. It reads 0 V only because no current flows through it, which is what every healthy part in a dead loop reads.' },
      { label: 'R2 is shorted', why: 'A shorted part reads 0 V across it, not the full supply, and current would still flow round the loop. All 24 V across R2 with nothing flowing says R2 is open.' },
    ],
    why: '0 + 0 + 24 = 24 V, so you have measured the whole loop. With no current, the healthy parts drop nothing. Only R2 holds the voltage, so R2 is open.',
    state: { net: 'series', n: 2, V: 24, R1: 4, R2: 8, switch: 'closed', fault: 'open', at: 'R2', hidden: true, meter: 'V', across: 'R2', ask: 'fault', controls: [] },
    foot: 'Example values: 4 Ω and 8 Ω on 24 V, as before.' },

  { name: 'Both laws at once', mode: 'synthesise', section: 5,
    text: 'Turn R2 and check both laws at once. The branch currents still add up to what the ammeter reads. The drops round the shaded loop still add up to 24 V.\n\nIf your currents ever fail to balance, current is leaving by a path you have not measured, such as a fault to earth, or a reading is wrong. If your drops fall short of the supply, a joint, fuse or length of cable in the loop is still unmeasured.',
    read: 'Both laws at once. The branch currents, 1 A and 2 A, add up to the 3 A the ammeter reads. The drops round the shaded loop, 6 V and 18 V, add up to 24 V. Whatever R2 is, both still balance.\n\nIf your currents ever fail to balance, current is leaving by a path you have not measured, such as a fault to earth, or a reading is wrong. If your drops fall short of the supply, a joint, fuse or length of cable in the loop is still unmeasured.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, meter: 'A', amps: true, kvl: true, loop: 2, sums: true, controls: ['R2'] },
    foot: 'An RCD compares the current going out with the current coming back, and trips when they differ by enough.' },

  { name: 'Readings that do not balance', mode: 'quiz', section: 5,
    task: 'You measure 3.5 A in the supply lead, but only 1 A along R2 and 2 A along R3. What does that tell you?',
    options: [
      { label: 'An unmeasured path is taking 0.5 A', right: true, why: 'In equals out at every junction, so the missing 0.5 A is going home some other way.' },
      { label: '0.5 A is piling up at the junction', why: 'Charge cannot pile up at a junction in a DC circuit. Whatever flows in flows out, all the time, so the missing 0.5 A must be leaving somewhere.' },
      { label: 'R1 has used up 0.5 A on the way', why: 'Current is not used up. R1 is in series with the supply, so all the current that enters it leaves it. It takes energy from the charge, not the charge itself.' },
      { label: 'R3 is open, so its share is lost', why: 'An open R3 would carry no current at all, yet it reads 2 A. And an open branch cuts the current coming in; it never leaves a gap between in and out.' },
    ],
    why: 'In equals out: 1 + 2 = 3 A, not 3.5 A. So 0.5 A is leaving by a path you have not measured, such as a fault to earth, or one reading is wrong.',
    state: { net: 'mixed', V: 24, R1: 2, R2: 18, R3: 9, ask: 'fault', controls: [] },
    foot: 'Example readings, taken with the circuit live.' },
];
