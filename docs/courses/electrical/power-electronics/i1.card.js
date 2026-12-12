// canvas: device
// Lesson i1, The diode and the Zener: a DC supply, the worked example's 290 Ω resistor and a diode or a 6.2 V Zener
// (the canvas's defaults), beside the V–I sketch. No LED on the canvas: a red LED through 290 Ω would be drawn
// healthy far past its 20 mA, so it stays in words. The "now you" asks the current on 15 V (30 mA) and the last
// question a Zener fitted forward on 18 V (17.3 V on the resistor), never the panel's 290 Ω or 890 Ω; no step before
// them shows those figures (the 15 V and 18 V settings are never read out as a current or resistor volts).
const STEPS = [
  { name: 'A one-way valve', mode: 'explore', section: 1,
    text: 'Why does a diode let current through one way only? It is one piece of silicon made in two halves. Where they meet, a small voltage holds current back. This is the barrier, about 0.6 to 0.7 V.\n\nTurn the supply up from zero. Once the supply beats the barrier, current flows round the loop.',
    read: 'Why does a diode let current through one way only? It is one piece of silicon made in two halves. Where they meet, a small voltage holds current back. This is the barrier, about 0.6 to 0.7 V.\n\nOnce the supply beats the barrier, current flows round the loop.',
    still: { V: 12 },
    state: { view: 'diode', V: 0, dir: 'forward', part: 'diode', controls: ['V'], readouts: ['Vd', 'Id'] },
    foot: 'A silicon diode, fed from the supply through a 290 Ω resistor.' },

  { name: 'Turn it round', mode: 'quiz', section: 1,
    task: 'The diode is turned round to face the reverse way, still on 12 V. How many volts sit across it?',
    state: { view: 'diode', V: 12, dir: 'reverse', part: 'diode', ask: 'Vd', controls: ['dir'], readouts: ['Vd', 'Id'] },
    options: [
      { label: 'All 12 V', right: true, why: 'Right. Reversed, it blocks, so almost no current flows. With no current, the resistor drops nothing. So the diode has the whole supply.' },
      { label: 'About 0.7 V', why: 'That is the forward drop, when the diode conducts. Turned round, it blocks. So it takes the whole supply, like an open switch.' },
      { label: 'None, 0 V', why: 'That pictures a blocking diode as dead. An open switch still has the supply across it. With almost no current, the resistor drops nothing, so the diode has all 12 V.' },
      { label: 'Half, 6 V', why: 'That shares the supply evenly, as two equal resistors would. The resistor drops volts only while current flows. With almost none, the diode has all 12 V.' }],
    why: 'Turned round, the diode blocks, so almost no current flows. With no current, the resistor drops nothing: 0 × 290 = 0 V. So **all 12 V** sits across the diode.',
    foot: 'The same loop as before: a 12 V supply and the 290 Ω resistor.' },

  { name: 'The forward curve', mode: 'explore', section: 2,
    text: 'How much voltage does a diode take once it conducts? Turn the supply up slowly and watch the dot climb. Below about 0.5 V on the diode, almost nothing flows. By about 0.7 V, the curve is nearly upright.\n\nNearly upright means the current can grow a lot while the voltage hardly moves.',
    read: 'How much voltage does a diode take once it conducts? As the supply rises, the dot climbs the curve. Below about 0.5 V on the diode, almost nothing flows. By about 0.7 V, the curve is nearly upright.\n\nNearly upright means the current can grow a lot while the voltage hardly moves.',
    still: { V: 6 },
    state: { view: 'diode', V: 1, dir: 'forward', part: 'diode', controls: ['V'], readouts: ['Vd', 'Id'] },
    foot: 'The curve is a sketch. A real diode\'s voltage still rises a little as its current grows.' },

  { name: 'Twice the supply', mode: 'quiz', section: 2,
    task: 'The diode faces forward. The supply goes up from 12 V to 24 V. About how many volts sit across the diode now?',
    state: { view: 'diode', V: 24, dir: 'forward', part: 'diode', ask: 'Vd', controls: ['V'], readouts: ['Vd', 'VR'] },
    options: [
      { label: 'About 0.7 V', right: true, why: 'Right. Past the knee, the curve is nearly upright. More current hardly moves the diode\'s voltage.' },
      { label: 'About 1.4 V', why: 'That doubles the diode\'s voltage along with the supply. A diode does not share the volts like a resistor. Once it conducts, its voltage barely moves.' },
      { label: 'About 12 V', why: 'That splits the 24 V evenly between the diode and the resistor. A conducting diode takes only its own small drop. The resistor takes the rest.' },
      { label: 'About 24 V', why: 'That is the whole supply. A diode takes it all only when it blocks. Facing forward, it conducts and drops about 0.7 V.' }],
    why: 'Past about 0.7 V, the curve is nearly upright. So the diode still drops **about 0.7 V**. The resistor takes the rest: 24 − 0.7 = 23.3 V.',
    foot: 'The same loop: the diode and its 290 Ω resistor, now on 24 V.' },

  { name: 'The rule: about 0.7 V', mode: 'explore', section: 2,
    text: 'The rule to remember: a silicon diode carrying 10 mA or more drops about 0.7 V. This is its [[forward voltage]]. The rest of the supply lands on the resistor.\n1. Take the supply: 12 V.\n2. Take off the diode\'s share: 12 − 0.7.\n3. The resistor gets **11.3 V**.',
    state: { view: 'diode', V: 12, dir: 'forward', part: 'diode', controls: [], readouts: ['Vd', 'VR', 'Id'] },
    foot: 'An LED is a diode that lights up. A typical red one drops about 2 V.' },

  { name: 'Push the reverse way', mode: 'explore', section: 3,
    text: 'What happens when you push the reverse way? Almost nothing flows, so the resistor drops nothing. The diode takes the whole supply. Even at 24 V, it still blocks.\n\nPush much harder and the join breaks down. That point is its [[breakdown voltage]]. For this diode, it is off the graph to the left.',
    still: { V: 24 },
    state: { view: 'diode', V: 12, dir: 'reverse', part: 'diode', controls: ['V'], readouts: ['Vd', 'Id'] },
    foot: 'Past breakdown, an ordinary diode is destroyed unless a big resistance limits its current.' },

  { name: 'A Zener, the reverse way', mode: 'quiz', section: 3,
    text: 'A [[Zener diode]] is built to work in breakdown without harm. This one breaks down at 6.2 V.',
    task: 'The Zener faces the reverse way, on 12 V. How many volts sit across it?',
    state: { view: 'diode', V: 12, dir: 'reverse', part: 'zener', ask: 'Vd', controls: ['part'], readouts: ['Vd', 'VR'] },
    options: [
      { label: '6.2 V', right: true, why: 'Right. Past 6.2 V, the Zener breaks down and conducts. So its voltage stays at 6.2 V.' },
      { label: '12 V', why: 'That treats the Zener as still blocking, like the ordinary diode. It blocks only up to 6.2 V. Past that, it breaks down and conducts.' },
      { label: '0.7 V', why: 'That is the forward drop. Here the Zener faces the reverse way. Reversed, it holds its breakdown voltage, 6.2 V.' },
      { label: '5.8 V', why: 'That is the resistor\'s share: 12 − 6.2. The Zener itself holds its breakdown voltage, 6.2 V.' }],
    why: 'Past 6.2 V, the Zener breaks down and conducts. So it holds **6.2 V**.',
    foot: 'Breakdown does a Zener no harm, as long as its current is too small to overheat it.' },

  { name: 'The Zener holds steady', mode: 'explore', section: 4,
    text: 'How can breakdown be useful? Turn the supply up from zero. Up to 6.2 V, the Zener blocks and takes it all. Past 6.2 V, its voltage stays put.\n\nThe extra volts land on the resistor. They push more current, and the Zener takes it. So a load wired across the Zener gets a steady 6.2 V.',
    read: 'How can breakdown be useful? Up to 6.2 V, the Zener blocks and takes the whole supply. Past 6.2 V, its voltage stays put.\n\nThe extra volts land on the resistor. They push more current, and the Zener takes it. So a load wired across the Zener gets a steady 6.2 V.',
    still: { V: 18 },
    state: { view: 'diode', V: 3, dir: 'reverse', part: 'zener', controls: ['V'], readouts: ['Vd', 'VR'] },
    foot: 'No load is drawn. With none, all the resistor\'s current goes through the Zener.' },

  { name: 'Size the resistor', mode: 'explore', section: 5,
    text: 'The rule to remember: the resistor takes the volts the Zener does not. Say 12 V feeds the 6.2 V Zener, and you want 20 mA.\n1. Find the resistor\'s volts: V = 12 − 6.2 = 5.8 V.\n2. Cover R: R = V ÷ I.\n3. Put in the numbers: R = 5.8 ÷ 0.020.\n4. Divide: **R = 290 Ω**.',
    state: { view: 'diode', V: 12, dir: 'reverse', part: 'zener', triangle: 'VIR', cover: 'R', controls: [], readouts: ['VR', 'Id'] },
    foot: '20 mA is 0.020 A. Put the current in amps, and R comes out in ohms.' },

  { name: 'Now you: a 15 V supply', mode: 'quiz', section: 5,
    task: 'The same 6.2 V Zener and 290 Ω resistor now sit on a 15 V supply. What current flows?',
    state: { view: 'diode', V: 15, dir: 'reverse', part: 'zener', triangle: 'VIR', cover: 'I', ask: 'Id', controls: [], readouts: ['VR', 'Id'] },
    answer: { value: 30, unit: 'mA', decimals: 0, slips: [
      { value: 51.7, why: 'That puts the whole 15 V on the resistor. The Zener keeps its 6.2 V. So the resistor has only 15 − 6.2 = 8.8 V.' },
      { value: 49.3, why: 'That takes off 0.7 V, the forward drop. The Zener faces the reverse way here. So it holds 6.2 V.' },
      { value: 21.4, why: 'That divides the Zener\'s 6.2 V by 290 Ω. The resistor has its own volts: 15 − 6.2 = 8.8 V. Use those.' },
      { value: 20, why: 'That is the current on 12 V. A higher supply puts more volts on the resistor, so more current flows.' }] },
    hint: 'Take the Zener\'s 6.2 V off the supply first. Then cover I: I = V ÷ R.',
    why: '1. Find the resistor\'s volts: V = 15 − 6.2 = 8.8 V.\n2. Cover I: I = V ÷ R.\n3. Put in the numbers: I = 8.8 ÷ 290.\n4. Divide: I = 0.0303 A, which is about **30 mA**.',
    foot: 'The resistor is the 290 Ω one, sized for 20 mA on a 12 V supply.' },

  { name: 'Both ways at once', mode: 'synthesise', section: 5,
    text: 'Now try the Zener both ways. Facing the reverse way, it holds 6.2 V once the supply passes that. Now flip it to face forward. Turn the supply and watch the dot.\n\nEither way, the resistor takes whatever the Zener does not.',
    read: 'Now try the Zener both ways. Facing the reverse way, it holds 6.2 V once the supply passes that. Facing forward, it acts like an ordinary diode and drops about 0.7 V.\n\nEither way, the resistor takes whatever the Zener does not.',
    still: { dir: 'forward' },
    state: { view: 'diode', V: 12, dir: 'reverse', part: 'zener', controls: ['V', 'dir'], readouts: ['Vd', 'Id'] },
    foot: 'The graph shows both ways: forward to the right, reverse to the left.' },

  { name: 'Fitted the wrong way', mode: 'quiz', section: 5,
    task: 'A 6.2 V Zener is fitted facing forward by mistake. The supply is 18 V. How many volts does the resistor take?',
    state: { view: 'diode', V: 18, dir: 'forward', part: 'zener', ask: 'VR', controls: [], readouts: ['Vd', 'VR'] },
    answer: { value: 17.3, unit: 'V', decimals: 1, slips: [
      { value: 11.8, why: 'That takes off 6.2 V. The Zener holds 6.2 V only when it faces the reverse way. Facing forward, it acts like an ordinary diode and drops about 0.7 V.' },
      { value: 18, why: 'That gives the resistor the whole supply. Facing forward, the Zener still drops about 0.7 V, like any diode. The resistor takes the rest.' },
      { value: 0, why: 'That treats the Zener as blocking. Facing forward, it conducts like an ordinary diode. So current flows, and the resistor takes most of the supply.' },
      { value: 0.7, why: 'That is the Zener\'s own share. The resistor takes the rest: 18 − 0.7.' }] },
    hint: 'Facing forward, a Zener acts like an ordinary diode. Take its drop off the supply.',
    why: '1. Facing forward, the Zener acts like an ordinary diode. It drops about 0.7 V.\n2. Resistor volts = supply − diode volts: V = 18 − 0.7.\n3. **V = 17.3 V**. A load across the Zener would get only 0.7 V, not 6.2 V.',
    foot: 'On the symbol, the bar marks the cathode. Fitted right, a Zener\'s cathode goes to the positive.' },
];
