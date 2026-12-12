// canvas: transient
// Lesson i7, RC and RL transients. The capacitor steps are the lesson's 10 kΩ with 100 µF from 12 V (τ = 1 s, on a
// 5 s axis, so five τ ends it); the coil steps are its 2 H contactor coil at 0.5 A on 24 V, its 48 Ω winding drawn as
// the resistor (τ = 42 ms, on a 500 ms axis). One resistance slider serves both, so it runs 10 Ω to 20 kΩ on a log
// scale. The opening step is the plates view (with the VIR triangle). The τ labels sit on a background, so at short
// time constants the current passes behind the 1τ label. Step 2 hides the τ marks: τ is not taught yet.
const LESSON = {
  V: { min: 1, max: 24, step: 1, value: 12 },
  R: { min: 10, max: 20000, value: 10000 },
  C: { min: 10, max: 100, step: 10, value: 100 },
  L: { min: 1.5, max: 4, step: 0.5, value: 2 },
  tmax: { RC: 5, RL: 0.5 },
};
const STEPS = [
  { name: 'Fast, then slow', mode: 'explore', section: 1,
    text: 'Why does a capacitor charge fast, then slowly? Only the resistor\'s share of the supply drives the current. At switch-on the capacitor is empty, so all 12 V sits across the resistor. Cover I: I = 12 ÷ 10,000 = **1.2 mA**, its biggest.\n\nAs the voltmeter climbs, less is left for the resistor, so the arrows shrink and it fills more slowly. This settling is a [[transient]].',
    read: 'Why does a capacitor charge fast, then slowly? Only the resistor\'s share of the supply drives the current. At switch-on the capacitor is empty, so all 12 V sits across the resistor. Cover I: I = 12 ÷ 10,000 = **1.2 mA**, its biggest.\n\nAs the capacitor\'s voltage climbs, less is left for the resistor. So the current shrinks and it fills more slowly. This settling is a [[transient]].',
    state: { view: 'plates', V: 12, R: 10000, C: 100, sw: 'charge', controls: ['sw'], readouts: ['I0'], triangle: 'VIR', cover: 'I' },
    foot: 'A 10 kΩ resistor and a 100 µF capacitor on 12 V: example values.' },

  { name: 'Now you: at 9 V', mode: 'quiz', section: 1,
    task: 'The graph plots this circuit charging: the capacitor\'s voltage against time. When the capacitor has charged to 9 V, what current flows?',
    answer: { value: 0.3, unit: 'mA', decimals: 1, slips: [
      { value: 1.2, why: 'That is the current at switch-on, when the empty capacitor pushed back with nothing. At 9 V it takes 9 of the 12 V, so only 3 V is left for the resistor.' },
      { value: 0.9, why: 'That puts the capacitor\'s 9 V across the resistor. Only what is left of the supply drives the current: 12 − 9 = 3 V.' },
      { value: 2.1, why: 'That adds the capacitor\'s 9 V to the supply\'s 12 V. The capacitor pushes back against the supply, so take it away: 12 − 9 = 3 V.' },
    ] },
    hint: 'Take the capacitor\'s 9 V from the 12 V, then cover I on the VIR triangle: I = V ÷ R.',
    why: '1. Take the capacitor\'s share away: 12 − 9 = 3 V across the resistor.\n2. Cover I on the VIR triangle: I = 3 ÷ 10,000.\n3. Divide: I = 0.0003 A, which is **0.3 mA**.',
    state: { view: 'curve', circ: 'RC', V: 12, R: 10000, C: 100, sw: 'charge', ask: 'I0', marks: false, controls: [] },
    foot: 'The supply is drawn perfect: it holds 12 V whatever current it gives.' },

  { name: 'The pace: τ = RC', mode: 'explore', section: 2,
    text: 'How long does it take? A bigger C needs more charge for each volt. A bigger R lets that charge in more slowly. So their product sets the pace: the [[time constant]], `τ = RC`, in seconds.\n\nIt works as a triangle: τ on top, R and C side by side. Drag R up to 20 kΩ and the whole curve stretches out to twice the time.',
    read: 'How long does it take? A bigger C needs more charge for each volt. A bigger R lets that charge in more slowly. So their product sets the pace: the [[time constant]], `τ = RC`, in seconds.\n\nIt works as a triangle: τ on top, R and C side by side. Double R to 20 kΩ and the whole curve stretches out to twice the time.',
    state: { view: 'curve', circ: 'RC', V: 12, R: 10000, C: 100, sw: 'charge', controls: ['R'], rule: 'tauRC' },
    foot: 'A smaller R or C gives a shorter τ, so the circuit responds faster.' },

  { name: 'One τ: 63.2%. Five τ: done', mode: 'explore', section: 3,
    text: 'Where is it after one τ? 63.2% of the way to the supply. Each τ closes 63.2% of the gap that is left:\n1. After one τ the gap is 100 − 63.2 = 36.8%.\n2. The next τ closes 0.632 × 36.8 = 23.3%.\n3. Add it on: 63.2 + 23.3 = **86.5%** after two τ.\nAfter five τ more than 99% is done, so call it finished.',
    state: { view: 'curve', circ: 'RC', V: 12, R: 10000, C: 100, sw: 'charge', controls: ['sw'] },
    foot: 'Discharging, it falls the same way: each τ takes 63.2% of what is left.' },

  { name: 'On the way down', mode: 'quiz', section: 3,
    task: 'The capacitor is full at 12 V. You switch it to discharge through the resistor. What is its voltage after one τ?',
    answer: { value: 4.4, unit: 'V', decimals: 1, slips: [
      { value: 7.6, why: 'That is where a charge reaches after one τ, 63.2% of the way up. Discharging, one τ takes away 63.2% of what is there, so 36.8% is left.' },
      { value: 0, why: 'One τ never finishes the job. It closes 63.2% of the gap, here the gap down to zero, so 36.8% of the voltage is still there.' },
      { value: 6, why: 'That is halfway. One τ goes further than halfway, 63.2% of the gap, so less than half is left: 36.8%.' },
    ] },
    hint: 'Discharging, 36.8% is left after one τ: take 0.368 × 12.',
    why: '1. Each τ closes 63.2% of the gap, here the gap down to zero.\n2. So after one τ, 100 − 63.2 = 36.8% is left.\n3. Take 36.8% of 12 V: 0.368 × 12 = **4.4 V**.',
    state: { view: 'curve', circ: 'RC', V: 12, R: 10000, C: 100, sw: 'discharge', ask: 'pct', controls: [] },
    foot: 'The same 10 kΩ and 100 µF as before, now switched across each other.' },

  { name: 'Worked: a one-second τ', mode: 'explore', section: 4,
    text: 'Say a 10 kΩ resistor charges a 100 µF capacitor from 12 V. What is τ, and where is the voltage after it?\n1. Cover τ, side by side means multiply: τ = R × C.\n2. Put in the numbers: τ = 10 kΩ × 100 µF.\n3. kΩ times µF gives ms: τ = 1000 ms.\n4. Up a rung, ÷ 1000: **τ = 1 s**.\n5. Take 63.2% of 12 V: 0.632 × 12 = **7.58 V**.',
    state: { view: 'curve', circ: 'RC', V: 12, R: 10000, C: 100, sw: 'charge', readouts: ['tau'], rule: 'tauRC', controls: [] },
    foot: 'Kilo is one rung up the prefix ladder and micro two down, so kΩ × µF lands one down, on ms.' },

  { name: 'Now you: 6.8 kΩ', mode: 'quiz', section: 4,
    task: 'Say a 6.8 kΩ resistor charges the same 100 µF capacitor. What is τ?',
    answer: { value: 0.68, unit: 's', decimals: 2, slips: [
      { value: 680, why: 'That is the answer in ms, read as seconds. kΩ times µF gives ms, so 680 ms. Go up a rung, ÷ 1000: 0.68 s.' },
      { value: 0.068, why: 'That divides 6.8 by 100. The rule multiplies: τ = R × C = 6.8 kΩ × 100 µF = 680 ms, which is 0.68 s.' },
    ] },
    hint: 'Cover τ: R and C side by side, so multiply. kΩ times µF gives ms.',
    why: '1. Cover τ, side by side means multiply: τ = R × C.\n2. Put in the numbers: τ = 6.8 kΩ × 100 µF.\n3. kΩ times µF gives ms: τ = 680 ms.\n4. Up a rung, ÷ 1000: **τ = 0.68 s**.',
    state: { view: 'curve', circ: 'RC', V: 12, R: 6800, C: 100, sw: 'charge', ask: 'tau', readouts: ['tau'], rule: 'tauRC', controls: [] },
    foot: 'An example value: a smaller resistor lets the charge in faster.' },

  { name: 'A coil: the current climbs', mode: 'explore', section: 5,
    text: 'What changes with a coil? Remember its back-EMF: the faster the current changes, the bigger it is. At switch-on no current flows yet, so the resistor drops nothing. All 24 V sits across the coil, so the current climbs at its fastest. As it grows, the resistor takes more, the coil less, and the climb slows.\n\nThe rule: `τ = L ÷ R`, henries over ohms, in seconds. A bigger L slows it.',
    state: { view: 'curve', circ: 'RL', V: 24, R: 48, L: 2, sw: 'charge', controls: ['L'], rule: 'tauRL' },
    foot: 'A 2 H contactor coil on 24 V, its 48 Ω winding drawn as the resistor: example values.' },

  { name: 'Worked: the contactor coil', mode: 'explore', section: 5,
    text: 'Say the 2 H contactor coil draws 0.5 A from 24 V. How long does its current take to build?\n1. Cover R on the VIR triangle: R = 24 ÷ 0.5 = 48 Ω.\n2. Divide: τ = L ÷ R = 2 ÷ 48 = **0.042 s**, about 42 ms.\n3. Times by five: about **0.21 s** to build up fully.',
    state: { view: 'curve', circ: 'RL', V: 24, R: 48, L: 2, sw: 'charge', readouts: ['tau'], rule: 'tauRL', controls: [] },
    foot: 'One τ gives 63.2% of the final 0.5 A, about 0.32 A.' },

  { name: 'Now you: a 24 Ω winding', mode: 'quiz', section: 5,
    task: 'Say a coil has the same 2 H but a 24 Ω winding, on the same 24 V. What is τ now?',
    answer: { value: 83, unit: 'ms', decimals: 0, slips: [
      { value: 0.083, why: 'That is τ in seconds. The box is in ms: down a rung, × 1000, gives 83 ms.' },
      { value: 21, why: 'That halves τ, as less resistance does with a capacitor. For a coil τ = L ÷ R, so half the R doubles it. The final current is bigger, so there is more change to fight.' },
      { value: 42, why: 'That is the 48 Ω coil\'s τ. The resistance sits under L in τ = L ÷ R, so halving it changes τ.' },
      { value: 48, why: 'That multiplies L by R, as τ = RC does. For a coil it is L over R: 2 ÷ 24.' },
    ] },
    hint: 'τ = L ÷ R: divide the 2 H by the 24 Ω, then turn seconds into ms.',
    why: '1. Write the rule: τ = L ÷ R.\n2. Put in the numbers: τ = 2 ÷ 24.\n3. Divide: τ = 0.083 s.\n4. Down a rung, × 1000: **τ = 83 ms**, twice the 42 ms.',
    state: { view: 'curve', circ: 'RL', V: 24, R: 24, L: 2, sw: 'charge', ask: 'tau', readouts: ['tau'], rule: 'tauRL', controls: [] },
    foot: 'Example values: the same coil with half the winding resistance.' },

  { name: 'What each one holds', mode: 'synthesise', section: 6,
    text: 'What does each one refuse to do? A capacitor resists a sudden change in voltage: its voltage moves only as fast as charge arrives. A coil resists a sudden change in current: its back-EMF fights any change.\n\nHere the coil is switched off with a path across it. Its current carries on and dies away, while its voltage flips to keep it going.',
    state: { view: 'curve', circ: 'RL', V: 24, R: 48, L: 2, sw: 'discharge', controls: ['L'] },
    foot: 'With no path, a relay coil can spark across its opening contacts. A flyback diode gives it one.' },

  { name: 'Wait for the bleeder', mode: 'quiz', section: 6,
    task: 'The supply is isolated. A 20 kΩ bleeder resistor drains a 40 µF capacitor from 12 V. At least how long should you wait before you measure it?',
    answer: { value: 4, unit: 's', decimals: 1, slips: [
      { value: 0.8, why: 'That is one τ. After one τ, 36.8% of the voltage is still there. Count five τ to call it finished.' },
      { value: 4000, why: 'That is the answer in ms, read as seconds. kΩ times µF gives ms: 5 × 800 ms = 4000 ms, which is 4 s.' },
      { value: 0.16, why: 'That divides τ by five. Five τ is five times as long as one: 5 × 0.8 s.' },
    ] },
    hint: 'Find τ = R × C, then times by five.',
    why: '1. Cover τ and multiply: 20 kΩ × 40 µF = 800 ms = 0.8 s.\n2. Times by five: 5 × 0.8 = **4 s**, the least you should wait.\nThen measure it, discharge what is left with proper equipment, prove it dead, and check again.',
    state: { view: 'curve', circ: 'RC', V: 12, R: 20000, C: 40, sw: 'discharge', ask: 'tau', readouts: ['tau'], rule: 'tauRC', controls: [] },
    foot: 'Five τ leaves under 1%, and 1% of a high voltage can still hurt.' },
];
