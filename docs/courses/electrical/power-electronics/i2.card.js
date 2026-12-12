// canvas: device
// Lesson i2, Transistors as switches: the switch view, a 24 V supply, a 12 Ω heater and a transistor (the canvas's
// defaults, the worked example's numbers). The Drive slider reads in % of the heater's full 2 A, so 50% on is 1 A.
// The "now you" puts 2.4 V across the transistor (90% on: 1.8 A, 4.32 W), never the panel's 12 V or 6 V; it hides
// the drive so its 90% does not give the current away. The 5 W limit on the synthesise step is named as an example.
const STEPS = [
  { name: 'A small signal, a big current', mode: 'explore', section: 1,
    text: 'How can a tiny signal switch a heater? You already know one answer: a contactor. A small current in its coil switches a much bigger one.\n\nA [[bipolar transistor]] does the same with no moving parts. A small current into its base controls the big current through its collector. Slide the drive and watch the current.',
    read: 'How can a tiny signal switch a heater? You already know one answer: a contactor. A small current in its coil switches a much bigger one.\n\nA bipolar transistor does the same with no moving parts. A small current into its base controls the big current through its collector. The more drive, the more current flows.',
    still: { drive: 100 },
    state: { view: 'switch', drive: 0, leads: true, arch: false, controls: ['drive'], readouts: ['It'] },
    foot: 'A 24 V DC supply feeds a 12 Ω heater through the transistor.' },

  { name: 'Fully off', mode: 'quiz', section: 1,
    task: 'The drive is fully off, so no current flows. How many volts sit across the transistor?',
    state: { view: 'switch', drive: 0, ask: 'VT', arch: false, controls: [], readouts: ['VT', 'It'] },
    options: [
      { label: 'All 24 V', right: true, why: 'Right. Fully off, it acts as an open switch. With no current, the heater drops nothing. So the transistor has the whole supply.' },
      { label: 'None, 0 V', why: 'That pictures an off switch as dead. An open switch still has the supply across it. With no current, the heater drops nothing, so all 24 V sits across the switch.' },
      { label: 'Half, 12 V', why: 'That shares the supply evenly with the heater. The heater drops volts only while current flows through it. With none, the transistor has all 24 V.' },
      { label: 'About 0.2 V', why: 'That is its drop when fully on. Fully off is the other end. It acts as an open switch, with the whole supply across it.' }],
    why: 'No current means no volts on the heater: 0 × 12 = 0 V. So the transistor has **all 24 V**. A meter across an open switch in a live circuit reads the same.',
    foot: 'The same circuit: a 12 Ω heater on a 24 V DC supply.' },

  { name: 'Off, on, or part-way', mode: 'explore', section: 2,
    text: 'Fully off, the transistor acts as an open switch: no current, all 24 V across it. Fully on, it acts as a closed switch. The heater sets the current, about 2 A. The transistor still drops a little, typically 0.2 V.\n\nPart-way on gives a current in between. Slide the drive and watch the V and I bars trade places.',
    read: 'Fully off, the transistor acts as an open switch: no current, all 24 V across it. Fully on, it acts as a closed switch. The heater sets the current, about 2 A. The transistor still drops a little, typically 0.2 V.\n\nPart-way on gives a current in between. As one of the V and I bars fills, the other empties.',
    state: { view: 'switch', drive: 50, arch: false, controls: ['drive'], readouts: ['VT', 'It'] },
    foot: 'The drive reads in % of the full 2 A, so 50% on lets 1 A through.' },

  { name: 'Cool when fully on', mode: 'quiz', section: 2,
    task: 'Fully on, the transistor carries the most current, about 2 A. Yet it stays cool. Why?',
    state: { view: 'switch', drive: 100, ask: 'Pt', controls: [], readouts: ['VT', 'It', 'Pt'] },
    options: [
      { label: 'Almost no volts sit across it', right: true, why: 'Right. Its heat is its volts times its current. Fully on, only about 0.2 V sits across it, so the heat is small.' },
      { label: 'A switch\'s current makes no heat', why: 'Current through anything with volts across it makes heat. A transistor is no different. It stays cool only because its volts are tiny.' },
      { label: 'The heater carries the current instead', why: 'The heater and the transistor are in series, so they carry the same 2 A. The transistor stays cool because only about 0.2 V sits across it.' },
      { label: '2 A is too small to make heat', why: 'Current alone does not decide the heat. The same transistor gets hot part-way on, with less current. Fully on, it stays cool because its volts are tiny.' }],
    why: 'Heat = volts across × current through. Fully on: 0.2 × 2 = **0.4 W**. The tiny voltage keeps the heat small, even with the biggest current.',
    foot: 'The same circuit, with the drive fully on.' },

  { name: 'The rule: P = V × I', mode: 'explore', section: 3,
    text: 'Where does a transistor get hot? The rule to remember: its heat = the volts across it × the current through it. On the power triangle, cover P. V and I sit side by side, so multiply: `P = V × I`.\n\nFully off: P = 24 × 0 = 0 W. Part-way, the volts and the current are both large at once. So P is large.',
    state: { view: 'switch', drive: 50, triangle: 'PVI', cover: 'P', controls: ['drive'], readouts: ['VT', 'It', 'Pt'] },
    foot: 'The P bar is its heat. It fills most part-way on.' },

  { name: 'A MOSFET', mode: 'explore', section: 3,
    text: 'A [[MOSFET]] is the other common kind. A voltage on its gate does the controlling. Its other leads are the drain and the source.\n\nFully on, it acts as a small resistor, here 0.1 Ω. So its heat is `P = I² × R`, as for any resistor. That has a square in it, so there is no triangle. Here, P = 2² × 0.1, about 0.4 W.',
    state: { view: 'switch', drive: 100, fet: true, leads: true, controls: ['drive'], readouts: ['VT', 'It', 'Pt'] },
    foot: '0.1 Ω is an example on-resistance. A real MOSFET\'s is on its datasheet.' },

  { name: 'Half-way on', mode: 'explore', section: 4,
    text: 'Say the heater and the transistor share the 24 V: 12 V each. How hot does the transistor get?\n1. Cover I for the heater: I = 12 ÷ 12 = 1 A.\n2. Cover P: P = V × I.\n3. Put in the numbers: P = 12 × 1.\n4. Multiply: **P = 12 W**.\nThat is 30 times the 0.4 W it makes fully on.',
    state: { view: 'switch', drive: 50, triangle: 'PVI', cover: 'P', controls: [], readouts: ['VT', 'It', 'Pt'] },
    foot: 'Here the transistor wastes as much as the heater uses: 12 W each.' },

  { name: 'Now you: 2.4 V across it', mode: 'quiz', section: 4,
    task: 'Now just 2.4 V sits across the transistor. The heater takes the rest of the 24 V. How much heat does the transistor make?',
    state: { view: 'switch', drive: 90, triangle: 'PVI', cover: 'P', ask: 'Pt', controls: [], readouts: ['VT', 'It', 'Pt'] },
    answer: { value: 4.32, unit: 'W', decimals: 2, accept: [4.3], slips: [
      { value: 4.8, why: 'That uses the full 2 A. With 2.4 V on the transistor, the heater gets 21.6 V. So 21.6 ÷ 12 = 1.8 A flows.' },
      { value: 0.48, why: 'That divides the transistor\'s 2.4 V by 12 Ω. The 12 Ω belongs to the heater. Use the heater\'s own volts, 21.6 V, to find the current.' },
      { value: 38.88, why: 'That uses the heater\'s 21.6 V. The transistor\'s heat uses the volts across the transistor: 2.4 V.' },
      { value: 0.4, why: 'That is the fully on heat, with only 0.2 V across it. Here 2.4 V sits across it, so it makes more heat.' }] },
    hint: 'Find the heater\'s volts first: 24 − 2.4. Cover I for the heater. Then use P = V × I for the transistor.',
    why: '1. Find the heater\'s volts: 24 − 2.4 = 21.6 V.\n2. Cover I for the heater: I = 21.6 ÷ 12 = 1.8 A.\n3. Cover P: P = 2.4 × 1.8.\n4. Multiply: **P = 4.32 W**, over ten times the fully on 0.4 W.',
    foot: 'The same 12 Ω heater on the 24 V supply.' },

  { name: 'Switch, never hold', mode: 'synthesise', section: 5,
    text: 'Why not hold it part-way, to turn the heater down? Because the part-way heat is wasted. Instead, flick it fully on and off fast. The share of time it is on sets the power.\n\nSay this transistor can get rid of only 5 W of heat, an example figure. Slide the drive: it stays out of the red only near fully off and fully on. Each changeover crosses the red for a moment. That brief heat is the [[switching loss]].',
    read: 'Why not hold it part-way, to turn the heater down? Because the part-way heat is wasted. Instead, flick it fully on and off fast. The share of time it is on sets the power.\n\nSay this transistor can get rid of only 5 W of heat, an example figure. It stays out of the red only near fully off and fully on. Each changeover crosses the red for a moment. That brief heat is the switching loss.',
    state: { view: 'switch', drive: 50, limit: 5, controls: ['drive'], readouts: ['Pt'] },
    foot: 'With its switch fully on or fully off, a switching design can be over 90% efficient.' },

  { name: 'It runs hot', mode: 'quiz', section: 5,
    task: 'A transistor switching a heater runs hot. What should you suspect first?',
    state: { view: 'switch', drive: 60, limit: 5, ask: 'Pt', controls: [], readouts: ['VT', 'It', 'Pt'] },
    options: [
      { label: 'Its drive is not turning it fully on', right: true, why: 'Right. Stuck part-way, it has volts across it and current through it at once. That makes far more heat than fully on.' },
      { label: 'The heater draws too much current', why: 'The most current flows fully on, and that is when it runs coolest. Current alone does not make it hot. Volts and current together do.' },
      { label: 'It spends too long fully off', why: 'Fully off, almost no current flows. So the heat is almost zero, however big the voltage. Time spent off keeps it cool.' },
      { label: 'The supply voltage is too high', why: 'Fully off, it carries no current. Fully on, it has tiny volts across it. Either way it stays cool. The heat comes from sitting part-way.' }],
    why: 'Heat = volts across × current through. Fully on or fully off, one of them is tiny. **Stuck part-way**, both are large. So check its drive signal first.',
    foot: 'Isolate and prove dead first. A power transistor\'s metal tab and heatsink can be live, and hot.' },
];
