// canvas: circuit
// Lesson i4: The practical transformer. The lesson's example: a 440 V to 115 V transformer with R1 = 0.22 Ω,
// R2 = 0.015 Ω, X1 = 0.44 Ω, X2 = 0.03 Ω, 25 A on the 440 V side at full load and a core branch of 1 A (all example
// values, as the lesson says). The panel works R = 0.44 Ω (11 V) and X = 0.88 Ω (22 V), so the card's own questions
// use other currents: 15 A on R1, 10 A on R, and the whole drop at 5 A.
const LESSON = { V1: 440, V2: 115, R1: 0.22, R2: 0.015, X1: 0.44, X2: 0.03, Ic: 1 };
const STEPS = [
  { name: 'Four small flaws', mode: 'explore', section: 1,
    text: 'Why does a real transformer draw current with nothing connected? And why does its output dip a little under load? An ideal transformer can\'t explain either.\n\nA real one has four small flaws. Its windings have resistance. Some flux leaks. Its core needs current to carry flux, and it heats up. Each flaw is drawn as one resistor or one coil, round an ideal transformer. The drawing is called the [[equivalent circuit]].\n\nSlide the load. The leaked flux and the volt drops grow with it.',
    read: 'Why does a real transformer draw current with nothing connected? And why does its output dip a little under load? An ideal transformer can\'t explain either.\n\nA real one has four small flaws. Its windings have resistance. Some flux leaks. Its core needs current to carry flux, and it heats up. Each flaw is drawn as one resistor or one coil, round an ideal transformer. The drawing is called the [[equivalent circuit]].\n\nAs the load rises, the leaked flux and the volt drops grow with it.',
    state: { view: 'eq', circuit: 'full', I: 0, coreI: false, controls: ['I'] },
    foot: 'The values are an example: a 440 V to 115 V transformer, opening with nothing connected.' },

  { name: 'Predict: full load', mode: 'quiz', section: 1,
    task: 'With nothing connected, the core branch draws 1 A. Now the load takes its full 25 A. What does the core branch draw?',
    state: { view: 'eq', circuit: 'full', I: 25, core: false, ask: 'Ic' },
    options: [
      { label: 'Still about 1 A', right: true, why: 'Right. The supply voltage sets the core\'s flux, and the load hardly changes it. So the core branch keeps its 1 A.' },
      { label: 'About 25 A', why: 'That treats every part as carrying the load current. Only the series parts carry it. The core branch sits across the supply, so the voltage sets its current, not the load.' },
      { label: 'About 0 A', why: 'That expects the load current to do the core\'s job. But the core still needs its own flux, load or no load. So it keeps drawing about 1 A.' },
    ],
    why: 'The core branch sits across the supply. The supply voltage sets its flux, and the load hardly changes it. So it draws about **1 A** at any load.',
    foot: 'The 25 A full-load current and the 1 A core current are example values.' },

  { name: 'Series or across?', mode: 'explore', section: 1,
    text: 'Ask one question of each part: does it carry the load current? If it does, it sits in series with a winding. If the supply voltage sets it, it sits across, in parallel.\n\nSlide the load. The drops across the series parts grow. The core branch keeps its 1 A.',
    read: 'Ask one question of each part: does it carry the load current? If it does, it sits in series with a winding. If the supply voltage sets it, it sits across, in parallel.\n\nAs the load rises, the drops across the series parts grow. The core branch keeps its 1 A.',
    state: { view: 'eq', circuit: 'full', I: 25, core: false, controls: ['I'] },
    foot: 'Each drop over a part is its current times its value, I × R or I × X.' },

  { name: 'Resistance and leaked flux', mode: 'explore', section: 2,
    text: 'The windings are long runs of copper wire, so they have resistance: R1 and R2. Most flux runs round the core, through both windings. A little leaks through the air, round one winding only.\n\nThat leaked flux is made by the winding\'s own current. That is just what a plain coil does. So it acts like a small coil in series: X1 and X2, the [[leakage reactance]]. Slide the load. More current makes more leaked flux.',
    read: 'The windings are long runs of copper wire, so they have resistance: R1 and R2. Most flux runs round the core, through both windings. A little leaks through the air, round one winding only.\n\nThat leaked flux is made by the winding\'s own current. That is just what a plain coil does. So it acts like a small coil in series: X1 and X2, the [[leakage reactance]]. More load current makes more leaked flux.',
    state: { view: 'eq', circuit: 'none', I: 25, controls: ['I'] },
    foot: 'The loops are a sketch of where the leaked flux goes, not a measurement.' },

  { name: 'Three times the current', mode: 'quiz', section: 2,
    task: 'At 5 A, R1 drops 1.1 V. The load rises to 15 A. What does R1 drop now?',
    state: { view: 'eq', circuit: 'full', I: 15, core: false, ask: 'VR1' },
    options: [
      { label: '3.3 V', right: true, why: 'Right. The drop is I × R, so three times the current gives three times the drop.' },
      { label: '9.9 V', why: 'That is nine times, as if the drop went with the current squared. It doesn\'t. The drop is just I × R, so three times the current gives 3.3 V.' },
      { label: '1.1 V', why: 'That treats the drop as fixed, like the resistance. R1 stays 0.22 Ω, but the drop is I × R. Three times the current gives three times the drop: 3.3 V.' },
    ],
    why: 'Cover V on the VIR triangle: I and R sit side by side, so multiply.\n1. Write the rule: V = I × R.\n2. Put in the numbers: V = 15 × 0.22.\n3. Multiply: V = **3.3 V**, three times the 1.1 V at 5 A.',
    foot: 'R1, the primary\'s resistance, is 0.22 Ω in this example.' },

  { name: 'The core\'s two currents', mode: 'explore', section: 3,
    text: 'Why does the core need current? Its reluctance isn\'t zero, so it needs some MMF, turns times current. The small current that builds the flux is the [[magnetising current]]. Like a plain coil\'s current, it just builds the field. So it is drawn as a coil across the winding, Xm.\n\nThe core also heats, from hysteresis and eddy currents. The current that feeds this heat is in step with the voltage, like a heater\'s. So it is drawn as a resistor across the winding, Rc.',
    state: { view: 'eq', circuit: 'full', I: 0, core: false, controls: [] },
    foot: 'Both core currents follow the supply voltage, which sets the flux through E = 4.44 × f × N × Φmax.' },

  { name: 'The simple circuit', mode: 'explore', section: 4,
    text: 'The core branch has a far higher impedance than the series parts. So it draws only a small current. The series parts drop only a few per cent of the supply voltage. So the core branch sees almost the same voltage at the supply terminals. Move it there, and the answers hardly change.\n\nThen R2 joins R1 as one R, seen from the 440 V side. X2 joins X1 as one X.\n\nThe rule to remember: a part that carries the load current goes in series. A part the supply voltage sets goes across.',
    state: { view: 'eq', circuit: 'simple', I: 25, core: false, controls: ['I'] },
    foot: 'The no-load current is often about 3 to 5% of rated current. Some transformers draw less, some more.' },

  { name: 'Worked: the total resistance', mode: 'explore', section: 5,
    text: 'What resistance does the 440 V side see? R2 sits on the 115 V side. Seen from the 440 V side, it looks bigger by the turns ratio squared, just like a load. Then add it to R1. The rule: `R = R1 + R2 × (N1 ÷ N2)²`.\n1. Put in: R = 0.22 + 0.015 × (440 ÷ 115)².\n2. Divide: R = 0.22 + 0.015 × 3.83².\n3. Square: R = 0.22 + 0.015 × 14.6.\n4. Multiply: R = 0.22 + 0.22.\n5. Add: R = **0.44 Ω**.\nAt 25 A, cover V on the VIR triangle: V = 25 × 0.44 = **11 V**.',
    state: { view: 'eq', circuit: 'simple', I: 25, core: false, work: 'R', controls: [] },
    foot: 'The voltage ratio, 440 ÷ 115, stands in for the turns ratio.' },

  { name: 'Now you: a lighter load', mode: 'quiz', section: 5,
    task: 'The load falls to 10 A. R is still 0.44 Ω. What voltage does R drop now?',
    state: { view: 'eq', circuit: 'simple', I: 10, core: false, work: 'R', ask: 'VR' },
    answer: { value: 4.4, unit: 'V', decimals: 1, slips: [
      { value: 11, why: 'That is the drop at full load, 25 A. The load is now 10 A, so the drop is smaller: V = 10 × 0.44.' },
      { value: 2.2, why: 'That uses R1 alone, 0.22 Ω. R2, seen from the 440 V side, adds another 0.22 Ω. So R is 0.44 Ω: V = 10 × 0.44.' },
      { value: 2.35, why: 'That adds R2 straight onto R1: 0.22 + 0.015 = 0.235 Ω. R2 must be multiplied by the turns ratio squared first. That makes R = 0.44 Ω.' },
      { value: 8.8, why: 'That is the drop across X, 10 × 0.88. The question asks about R, 0.44 Ω: V = 10 × 0.44.' },
    ] },
    hint: 'Cover V on the VIR triangle: V = I × R. Use I = 10 A and R = 0.44 Ω.',
    why: 'Cover V on the VIR triangle: I and R sit side by side, so multiply.\n1. Write the rule: V = I × R.\n2. Put in the numbers: V = 10 × 0.44.\n3. Multiply: V = **4.4 V**.',
    foot: 'Seen from the 440 V side, R stays 0.44 Ω at any load.' },

  { name: 'The whole drop', mode: 'synthesise', section: 5,
    text: 'At 25 A, R drops 11 V. X adds up the same way: X = 0.44 + 0.03 × 14.6 = 0.88 Ω. So X drops 25 × 0.88 = 22 V. The drop across R is in step with the current. The drop across X is a quarter of a cycle ahead. So add them like the sides of the impedance triangle.\n1. Write the rule: V = √(11² + 22²).\n2. Square each: V = √(121 + 484).\n3. Add: V = √605.\n4. Take the root: V = **24.6 V**, not 33 V.\nEvery drop grows in step with the load current.',
    state: { view: 'eq', circuit: 'simple', I: 25, core: false, work: 'V', controls: [] },
    foot: 'How far the output really falls also depends on the load\'s power factor.' },

  { name: 'Last one: at 5 A', mode: 'quiz', section: 5,
    task: 'Now the load is 5 A. R drops 2.2 V and X drops 4.4 V. What is the whole drop across them?',
    state: { view: 'eq', circuit: 'simple', I: 5, core: false, work: 'V', ask: 'V' },
    answer: { value: 4.9, unit: 'V', decimals: 1, slips: [
      { value: 6.6, why: 'That adds the two drops as plain numbers. They are a quarter of a cycle apart, so they never peak together. Add them like the impedance triangle: V = √(2.2² + 4.4²).' },
      { value: 24.2, why: 'That is the sum of the squares, 4.84 + 19.36. Take the square root to get back to volts.' },
      { value: 24.6, why: 'That is the whole drop at full load, 25 A. At 5 A every drop is smaller: V = √(2.2² + 4.4²).' },
    ] },
    hint: 'Add the drops like the impedance triangle: V = √(VR² + VX²).',
    why: '1. Write the rule: V = √(2.2² + 4.4²).\n2. Square each: V = √(4.84 + 19.36).\n3. Add: V = √24.2.\n4. Take the root: V = **4.9 V**.',
    foot: 'Seen from the 440 V side, R is 0.44 Ω and X is 0.88 Ω.' },
];
