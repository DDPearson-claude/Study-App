// canvas: reducer
// Lesson i5, Thevenin and Norton. The lesson's network: a 14 V charger and a 12 V battery, each behind its own 2 Ω
// (inside its branch), the battery in the middle and the load on the right, with terminals A and B just before it.
// Vth = 13 V, Rth = 1 Ω, IN = 13 A; a 12 Ω load draws 1 A; the most power is 42.25 W at RL = 1 Ω.
// The card's own questions use other example values, so the panel's working never gives them away: a 16 V charger
// (Vth = 16 − 1 × 2 = 14 V; most power 14 × 14 ÷ 4 = 49 W), a 6 Ω battery resistance (Rth = 12 ÷ 8 = 1.5 Ω) and a
// 9 Ω load (13 ÷ 10 = 1.3 A). Rth is read on the voltmeter, which turns into an ohmmeter with both sources killed
// and the load off. The network and its equivalent swap at once ('which') or sit side by side ('beside').
const TH = [{ kind: 'src', E: 14, r: 2, name: 'charger' }, { kind: 'src', E: 12, r: 2, name: 'battery' }, { kind: 'R', R: 'RL', name: 'load' }];
const TH16 = [{ kind: 'src', E: 16, r: 2, name: 'charger' }, { kind: 'src', E: 12, r: 2, name: 'battery' }, { kind: 'R', R: 'RL', name: 'load' }];
const TH6 = [{ kind: 'src', E: 14, r: 2, name: 'charger' }, { kind: 'src', E: 12, r: 6, name: 'battery' }, { kind: 'R', R: 'RL', name: 'load' }];
// The network goes in each step's state (branches), so the canvas's own checks keep its default network.
const LESSON = { RL: { min: 0.5, max: 25, step: 0.5, value: 12, label: 'Load RL' }, names: ['charger', 'battery'] };
const STEPS = [
  { name: 'What the load sees', mode: 'explore', section: 1,
    text: 'Why can a whole network act like one battery? The load connects to just two terminals, A and B. Lower the load\'s resistance and it draws more current. The voltage across it sags, just as a battery\'s does.\n\nSo, seen from A and B, the network can be swapped for one source behind one resistor. That is its [[Thevenin equivalent]].',
    read: 'Why can a whole network act like one battery? The load connects to just two terminals, A and B. As the load\'s resistance comes down, it draws more current. The voltage across it sags, just as a battery\'s does.\n\nSo, seen from A and B, the network can be swapped for one source behind one resistor. That is its [[Thevenin equivalent]].',
    state: { branches: TH, RL: 12, on: 'both', terminals: true, meterA: true, meterV: true, controls: ['RL'] },
    foot: 'Each 2 Ω stands for the source\'s own resistance and its cable together.' },

  { name: 'Predict: the load off', mode: 'quiz', section: 1,
    task: 'Now the load is off. What does the voltmeter across A and B read?',
    options: [
      { label: '13 V', right: true, why: 'Right. The battery pushes back, so 0.5 A flows round the loop. That drops 1 V in the charger\'s 2 Ω: 14 − 1 = 13 V.' },
      { label: '14 V', why: 'That treats the charger as if no current flowed. But with the load off, one loop is left. 0.5 A still flows round it, so the charger\'s 2 Ω drops 1 V.' },
      { label: '12 V', why: 'That is the battery\'s EMF. But the charger pushes harder, so 0.5 A flows into the battery. Its 2 Ω drops 1 V, which lifts A to 13 V.' },
      { label: '2 V', why: 'That is the net push round the loop, 14 − 12. It drives the loop current. The voltmeter reads the voltage at A, which is much higher.' },
    ],
    why: 'The battery pushes back, so the net 2 V drives 0.5 A round the loop\'s 4 Ω. That drops 1 V in the charger\'s 2 Ω. So A sits at 14 − 1 = **13 V**.',
    state: { branches: TH, on: 'both', terminals: true, load: false, meterV: true, ask: 'Vth', triangle: 'VIR', cover: 'I' },
    foot: 'The voltmeter is drawn taking no current from the circuit.' },

  { name: 'Vth: take the load off', mode: 'explore', section: 2,
    text: 'That reading is Vth, said "V Thevenin". The rule: Vth is the voltage across the terminals with nothing connected.\n1. Find the net push: 14 − 12 = 2 V.\n2. Add the loop\'s resistance: 2 + 2 = 4 Ω.\n3. Cover I: I = 2 ÷ 4 = 0.5 A.\n4. Find the charger\'s drop: 0.5 × 2 = 1 V.\n5. Take it off: Vth = 14 − 1 = **13 V**.\nCheck: two equal 2 Ω put A halfway between 14 V and 12 V.',
    state: { branches: TH, on: 'both', terminals: true, load: false, meterV: true, amps: true, drops: true, sums: true, triangle: 'VIR', cover: 'I' },
    foot: 'Never read Vth with the load still on. The load draws current, so the reading sags.' },

  { name: 'Now you: a 16 V charger', mode: 'quiz', section: 2,
    task: 'Say the charger were 16 V instead, as an example. The battery and both 2 Ω stay the same. What is Vth?',
    answer: { value: 14, unit: 'V', decimals: 0, slips: [
      { value: 4, why: 'That is the net push round the loop, 16 − 12. Use it to find the loop current. Then find the drop in the charger\'s 2 Ω.' },
      { value: 1, why: 'That is the loop current, in amps: 4 V ÷ 4 Ω. Now take its drop, 1 × 2 = 2 V, off the charger\'s 16 V.' },
      { value: 16, why: 'That is the charger\'s EMF. With the load off, 1 A still flows round the loop. Its drop in the charger\'s 2 Ω pulls A lower.' },
      { value: 28, why: 'That adds the two EMFs. They face each other round the loop, so they push against each other. The net push is 16 − 12 = 4 V.' },
      { value: 15, why: 'That takes off only 1 V. The loop current is 1 A, and it drops 1 × 2 = 2 V in the charger\'s 2 Ω.' },
    ] },
    hint: 'Find the loop current: 16 − 12 over the loop\'s 4 Ω. Take its drop in the charger\'s 2 Ω off 16 V.',
    why: '1. Find the net push: 16 − 12 = 4 V.\n2. Add the loop\'s resistance: 2 + 2 = 4 Ω.\n3. Cover I: I = 4 ÷ 4 = 1 A round the loop.\n4. Find the charger\'s drop: 1 × 2 = 2 V.\n5. Take it off: Vth = 16 − 2 = **14 V**.',
    state: { branches: TH16, on: 'both', terminals: true, load: false, meterV: true, ask: 'Vth', triangle: 'VIR', cover: 'I' },
    foot: 'The 16 V charger is an example value, used only on this step and the last.' },

  { name: 'Rth: kill and look in', mode: 'explore', section: 3,
    text: 'Suppose you could turn both sources down to zero. What would an ohmmeter read between A and B? That reading is Rth.\n\nKill both. Each source becomes a wire, and its 2 Ω stays. Both 2 Ω now join A to B, side by side. Product over sum: 2 × 2 ÷ (2 + 2) = **1 Ω**.',
    read: 'Suppose you could turn both sources down to zero. What would an ohmmeter read between A and B? That reading is Rth.\n\nKilled, each source becomes a wire, and its 2 Ω stays. Both 2 Ω now join A to B, side by side. Product over sum: 2 × 2 ÷ (2 + 2) = **1 Ω**.',
    still: { on: 'none' },
    state: { branches: TH, on: 'both', offers: ['both', 'none'], terminals: true, load: false, meterV: true, controls: ['on'] },
    foot: 'This kill is on paper only. Never put an ohmmeter on a network with live sources.' },

  { name: 'Now you: a 6 Ω battery resistance', mode: 'quiz', section: 3,
    task: 'Say the battery\'s resistance were 6 Ω instead, as an example. The charger keeps its 2 Ω. With both sources killed, what does the ohmmeter read?',
    answer: { value: 1.5, unit: 'Ω', decimals: 1, slips: [
      { value: 8, why: 'That adds them in series. With both sources killed, each resistor joins A to B on its own. They sit side by side, so use product over sum.' },
      { value: 4, why: 'That is the average of 2 and 6. Two in parallel give less than the smaller one. Use product over sum: 12 ÷ 8.' },
      { value: 12, why: 'That is the product alone. Divide it by the sum: 12 ÷ 8.' },
      { value: 2, why: 'That is the charger\'s 2 Ω alone. The battery\'s 6 Ω also joins A to B, side by side. So the total is less than 2 Ω.' },
    ] },
    hint: 'Both resistors join A to B side by side. Product over sum: (2 × 6) ÷ (2 + 6).',
    why: '1. Kill both: each source becomes a wire.\n2. Look in: 2 Ω and 6 Ω both join A to B, side by side.\n3. Product over sum: Rth = 12 ÷ 8 = **1.5 Ω**.\nIt is less than the smaller one, as two in parallel always are.',
    state: { branches: TH6, on: 'none', terminals: true, load: false, meterV: true, ask: 'Rth' },
    foot: 'The 6 Ω is an example value, used only on this step.' },

  { name: 'Same current, one line', mode: 'explore', section: 4,
    text: 'Seen from A and B, the network acts like 13 V behind 1 Ω. Slide the load: both ammeters read the same at every setting.\n\nThe load and Rth are in series, so the rule is `I = Vth ÷ (Rth + RL)`. At 12 Ω: 1 + 12 = 13 Ω, then cover I: 13 ÷ 13 = **1 A**. Each new load is one line.',
    read: 'Seen from A and B, the network acts like 13 V behind 1 Ω. At every load setting, both ammeters read the same.\n\nThe load and Rth are in series, so the rule is `I = Vth ÷ (Rth + RL)`. At 12 Ω: 1 + 12 = 13 Ω, then cover I: 13 ÷ 13 = **1 A**. Each new load is one line.',
    state: { branches: TH, RL: 12, on: 'both', terminals: true, meterA: true, equiv: 'beside', triangle: 'VIR', cover: 'I', controls: ['RL'] },
    foot: 'The equivalent only matches at A and B. It tells you nothing about currents inside the network.' },

  { name: 'Now you: a 9 Ω load', mode: 'quiz', section: 4,
    task: 'Now the load is 9 Ω, as an example. What current does it draw?',
    answer: { value: 1.3, unit: 'A', decimals: 1, slips: [
      { value: 1.44, why: 'That leaves Rth out: 13 ÷ 9. The load and Rth are in series, so add them first: 1 + 9 = 10 Ω.' },
      { value: 10, why: 'That is the total resistance, in ohms. Now cover I: 13 V ÷ 10 Ω.' },
      { value: 13, why: 'That is the current with A joined straight to B and no load at all. The 9 Ω load holds the current back. Add it to Rth first.' },
      { value: 1, why: 'That is the current with a 12 Ω load. A smaller resistance draws more.' },
    ] },
    hint: 'Add Rth and the load, then cover I: 13 ÷ (1 + 9).',
    why: '1. Add the resistances: 1 + 9 = 10 Ω.\n2. Cover I: I = 13 ÷ 10 = **1.3 A**.\nOn the real network it would take a fresh solve.',
    state: { branches: TH, RL: 9, on: 'both', terminals: true, meterA: true, equiv: 'thevenin', ask: 'I', triangle: 'VIR', cover: 'I' },
    foot: 'The 9 Ω load is an example value. The slider runs from 0.5 Ω to 25 Ω.' },

  { name: 'Norton: join A to B', mode: 'explore', section: 5,
    text: 'What current flows if you join A straight to B? That is the Norton current, IN, said "I Norton". Joined, the 13 V pushes through the 1 Ω alone. Cover I: IN = 13 ÷ 1 = **13 A**.\n\nSwap to the equivalent. The [[Norton equivalent]] is a 13 A current source with the same 1 Ω across it. The link carries 13 A either way.',
    read: 'What current flows if you join A straight to B? That is the Norton current, IN, said "I Norton". Joined, the 13 V pushes through the 1 Ω alone. Cover I: IN = 13 ÷ 1 = **13 A**.\n\nThe [[Norton equivalent]] is a 13 A current source with the same 1 Ω across it. The link carries 13 A in both.',
    still: { which: 'equiv' },
    state: { branches: TH, on: 'both', terminals: true, link: true, amps: true, sums: true, equiv: 'swap', norton: true, which: 'real', triangle: 'VIR', cover: 'I', controls: ['which'] },
    foot: 'Never short a real supply to find IN. Work it out as Vth ÷ Rth instead.' },

  { name: 'Most power to the load', mode: 'synthesise', section: 6,
    text: 'Which load takes the most power? Slide the load and watch the dot on the curve. A load of high resistance draws little current. A load of almost no resistance gets little voltage: nearly all of Vth drops in Rth.\n\nIn between, the power peaks when the load equals Rth, 1 Ω. The rule: `Pmax = Vth² ÷ 4Rth`, Vth squared over four times Rth. Here 13 × 13 ÷ (4 × 1) = **42.25 W**.',
    read: 'Which load takes the most power? The curve shows the load\'s power at every load. A load of high resistance draws little current. A load of almost no resistance gets little voltage: nearly all of Vth drops in Rth.\n\nIn between, the power peaks when the load equals Rth, 1 Ω. The rule: `Pmax = Vth² ÷ 4Rth`, Vth squared over four times Rth. Here 13 × 13 ÷ (4 × 1) = **42.25 W**.',
    still: { RL: 1 },
    state: { branches: TH, RL: 12, on: 'both', terminals: true, meterA: true, equiv: 'thevenin', panel: 'power', readouts: ['P'], controls: ['RL'] },
    foot: 'A supply is not run at this peak. Rth would waste as much power as the load gets.' },

  { name: 'Last one: the 16 V charger', mode: 'quiz', section: 6,
    task: 'Go back to the 16 V charger, with both 2 Ω. What is the most power a load can take from it?',
    answer: { value: 49, unit: 'W', decimals: 0, slips: [
      { value: 196, why: 'That is Vth squared, 14 × 14. Divide it by 4 × Rth: 196 ÷ 4.' },
      { value: 42.25, why: 'That is the most power with the 14 V charger. A 16 V charger raises Vth to 14 V, so work it again.' },
      { value: 64, why: 'That uses the charger\'s 16 V. The load sees Vth: the voltage at A with the load off, 14 V.' },
      { value: 98, why: 'That divides by 2 × Rth. At the peak the load gets half of Vth. Its current is also half of IN. Half times half is a quarter, so divide by 4 × Rth.' },
    ] },
    hint: 'Find Vth and Rth first. Then the most power is Vth × Vth ÷ (4 × Rth).',
    why: '1. Vth is 14 V, as you found before.\n2. Rth is still 1 Ω: the two 2 Ω side by side.\n3. Use the rule: Pmax = 14 × 14 ÷ (4 × 1).\n4. Divide: Pmax = 196 ÷ 4 = **49 W**.',
    state: { branches: TH16, RL: 12, on: 'both', terminals: true, panel: 'power', ask: 'P' },
    foot: 'The 16 V charger is the example from earlier. Rth depends only on the resistors.' },
];
