// canvas: conductor
// Lesson i2, Conductor materials: a copper or aluminium run, cross-section 1.5 to 10 mm² (opening on 2.5 mm², snapping
// to 2.5 and to 4.1, aluminium's match), length 10 to 100 m (opening on 50 m), warmed from 20 to 90 °C on the heat
// steps, and a 400 mm² solid copper conductor (an example size) for skin effect at DC, 60 Hz and 1 MHz. The card's own
// examples are named as examples: 40 m of 4 mm² copper (0.172 Ω), aluminium to match 4 mm² copper (6.56 mm²) and the
// 0.344 Ω run at 60 °C (0.398 Ω). R = ρ × L ÷ A and R2 = R1 × (1 + α × Δt) are rules, never triangles.
const LESSON = { A: { min: 1.5, max: 10, step: 0.1, value: 2.5 }, L: { min: 10, max: 100, step: 10, value: 50 }, T: { min: 20, max: 90, step: 5, value: 20 }, Aref: 2.5 };
const STEPS = [
  { name: 'What sets the ohms', mode: 'explore', section: 1,
    text: 'Why does a long, thin cable read more ohms than a short, thick one? At a fixed temperature, three things set the resistance. They are its length, its cross-section and its material.\n\nMake the run longer, and each metre adds its own bumps. Twice the length gives twice the ohms. Make it thicker, and more electrons drift side by side. Twice the area gives half the ohms.',
    read: 'Why does a long, thin cable read more ohms than a short, thick one? At a fixed temperature, three things set the resistance. They are its length, its cross-section and its material.\n\nA longer run has more metres, and each metre adds its own bumps. Twice the length gives twice the ohms. A thicker run lets more electrons drift side by side. Twice the area gives half the ohms.',
    still: { L: 100 },
    state: { view: 'area', mat: 'copper', A: 2.5, L: 50, controls: ['A', 'L'], readouts: ['R'] },
    foot: 'Metres add like resistors in series. Extra area works like branches in parallel.' },

  { name: 'The rule, worked', mode: 'explore', section: 2,
    text: 'How do you put a number on it? Each metal has a [[resistivity]], ρ, said "rho". It is the resistance of a piece 1 m long and 1 mm² in area. Copper\'s is about 0.0172 Ω·mm²/m.\n\nThe rule: `R = ρ × L ÷ A`. Resistance equals rho times length, divided by area. For 50 m of 2.5 mm² copper:\n1. Put in the numbers: R = 0.0172 × 50 ÷ 2.5.\n2. Multiply: R = 0.86 ÷ 2.5.\n3. Divide: R = **0.344 Ω**.',
    state: { view: 'area', mat: 'copper', A: 2.5, L: 50, rule: true, controls: ['L'], readouts: ['R'] },
    foot: 'Four quantities, so no triangle: just work it from left to right.' },

  { name: 'Now you: 40 m of 4 mm²', mode: 'quiz', section: 2,
    task: 'Say a run is 40 m of 4 mm² copper. What is its resistance?',
    state: { view: 'area', mat: 'copper', A: 4, L: 40, rule: true, ask: 'R', controls: [], readouts: ['R'] },
    answer: { value: 0.172, unit: 'Ω', decimals: 3, slips: [
      { value: 0.688, why: 'That is ρ × L, before you divide by the area. Finish the rule: 0.688 ÷ 4.' },
      { value: 2.752, why: 'That multiplies by the area. A bigger area means less resistance, so divide by it: 0.688 ÷ 4.' },
      { value: 0.00172, why: 'That swaps the length and the area. The length goes on top: R = 0.0172 × 40 ÷ 4.' }] },
    hint: 'Work it from left to right: R = 0.0172 × 40 ÷ 4.',
    why: '1. Write the rule: R = ρ × L ÷ A.\n2. Put in the numbers: R = 0.0172 × 40 ÷ 4.\n3. Multiply: R = 0.688 ÷ 4.\n4. Divide: R = **0.172 Ω**.',
    foot: 'With ρ in Ω·mm²/m, keep the length in metres and the area in mm².' },

  { name: 'Aluminium: wider but lighter', mode: 'explore', section: 3,
    text: 'Why are power lines aluminium, when copper conducts better? Aluminium\'s resistivity is 0.0282 Ω·mm²/m, 1.64 times copper\'s. So to match copper\'s ohms, it needs 1.64 times the area: 2.5 × 1.64 = 4.1 mm².\n\nBut size for size, aluminium weighs about 30% as much. So the matching run weighs 1.64 × 0.30 = 0.49 times as much as the copper. That is about half, so a line needs fewer supports. Widen the aluminium until its dot meets the dotted 2.5 mm² copper level.',
    read: 'Why are power lines aluminium, when copper conducts better? Aluminium\'s resistivity is 0.0282 Ω·mm²/m, 1.64 times copper\'s. So to match copper\'s ohms, it needs 1.64 times the area: 2.5 × 1.64 = 4.1 mm².\n\nBut size for size, aluminium weighs about 30% as much. So the matching run weighs 1.64 × 0.30 = 0.49 times as much as the copper. That is about half, so a line needs fewer supports. At 4.1 mm², the aluminium\'s dot meets the dotted 2.5 mm² copper level.',
    still: { A: 4.1 },
    state: { view: 'area', mat: 'aluminium', A: 2.5, L: 50, match: true, controls: ['mat', 'A'], readouts: ['R', 'W'] },
    foot: 'Where space is tight, copper gives the same ohms in a smaller cable.' },

  { name: 'Now you: match 4 mm²', mode: 'quiz', section: 3,
    task: 'Say you swap a 4 mm² copper run for aluminium, with the same length and resistance. What cross-section of aluminium do you need?',
    state: { view: 'area', mat: 'aluminium', A: 6.6, L: 50, ask: 'A', controls: [], readouts: [] },
    answer: { value: 6.56, unit: 'mm²', decimals: 2, accept: [6.6], slips: [
      { value: 2.44, why: 'That divides by 1.64. Aluminium resists more, so it needs more area, not less. Multiply: 4 × 1.64.' },
      { value: 5.64, why: 'That adds 1.64. Aluminium needs 1.64 times the area, so multiply: 4 × 1.64.' },
      { value: 1.2, why: 'That uses 0.30, aluminium\'s weight share. The area follows the resistivity: 4 × 1.64.' }] },
    hint: 'Aluminium needs 1.64 times copper\'s area for the same resistance.',
    why: '1. Aluminium needs 1.64 times copper\'s area.\n2. Multiply: A = 4 × 1.64.\n3. A = **6.56 mm²**, about 6.6 mm².',
    foot: 'Aluminium is the most used metal for power lines.' },

  { name: 'Aluminium joints need care', mode: 'explore', section: 4,
    text: 'Why do aluminium terminations need extra care? In air, aluminium quickly grows a hard oxide skin. That skin does not conduct, so good contact is hard.\n\nAluminium also creeps: under strong pressure it slowly yields. So a joint that starts tight can work loose. A loose joint has high resistance, and it gets hot. Whether a good aluminium joint is as reliable as copper is still argued.',
    state: { view: 'area', mat: 'aluminium', A: 4.1, L: 50, match: true, controls: [], readouts: ['R', 'W'] },
    foot: 'Deal with the oxide, use a terminal made for aluminium, and torque it as its maker says.' },

  { name: 'Heat adds ohms', mode: 'explore', section: 5,
    text: 'How much do copper\'s ohms rise as it warms? About the same for each degree, so the graph is nearly straight. Copper\'s [[temperature coefficient]], α, said "alpha", is about 0.0039 per °C. It gains about 0.39% for each degree.\n\nThe rule: `R2 = R1 × (1 + α × Δt)`. Hot ohms equal cold ohms times one plus alpha times the rise, Δt. Warm 0.344 Ω from 20 °C to 70 °C, the hottest a PVC cable may run:\n1. Find the rise, 50 °C: R2 = 0.344 × (1 + 0.0039 × 50).\n2. Work the bracket: R2 = 0.344 × 1.195.\n3. Multiply: R2 = **0.411 Ω**.',
    still: { T: 70 },
    state: { view: 'temp', A: 2.5, L: 50, T: 20, rule: true, controls: ['T'], readouts: ['R'] },
    foot: 'So a 50 °C rise adds about a fifth to copper\'s resistance.' },

  { name: 'Now you: 60 °C', mode: 'quiz', section: 5,
    task: 'Say the same 0.344 Ω run warms from 20 °C to 60 °C. What is its resistance now?',
    state: { view: 'temp', A: 2.5, L: 50, T: 60, rule: true, ask: 'R', controls: ['T'], readouts: ['R'] },
    answer: { value: 0.398, unit: 'Ω', decimals: 3, slips: [
      { value: 0.054, why: 'That is just the rise, 0.344 × 0.156. Add the one inside the bracket: 0.344 × 1.156.' },
      { value: 0.424, why: 'That takes 60 °C as the rise. The rise is from 20 °C: Δt = 60 − 20 = 40 °C.' },
      { value: 0.5, why: 'That adds 0.156 to the ohms. The bracket multiplies: R2 = 0.344 × 1.156.' }] },
    hint: 'Find the rise first: Δt = 60 − 20. Then R2 = 0.344 × (1 + 0.0039 × Δt).',
    why: '1. Find the rise: Δt = 60 − 20 = 40 °C.\n2. Multiply inside the bracket: R2 = 0.344 × (1 + 0.156).\n3. Add the one: R2 = 0.344 × 1.156.\n4. Multiply: R2 = **0.398 Ω**.',
    foot: 'Turn the rule round, and a hot reading tells you how hot a winding ran.' },

  { name: 'AC crowds outwards', mode: 'explore', section: 6,
    text: 'Does AC use the whole of a thick conductor? Not evenly. It crowds towards the surface. This is the [[skin effect]], and it grows as the frequency rises.\n\nOn DC, as here, the current fills the copper evenly. The graph shows how much current flows at each distance from the centre. On DC it is flat. The [[skin depth]] is roughly how deep most of the current flows.\n\nLenz\'s law explains it. The changing current makes a changing magnetic field inside the wire. That field pushes back hardest at the centre. So the current moves out.',
    state: { view: 'skin', freq: 'dc', controls: [] },
    foot: 'This is 400 mm² of solid copper, 22.6 mm across: an example size.' },

  { name: 'Predict: 60 Hz', mode: 'quiz', section: 6,
    task: 'At 60 Hz, copper\'s skin depth is about 8.5 mm. Where does the current flow in this copper?',
    state: { view: 'skin', freq: '60', ask: 'shade', controls: [] },
    options: [
      { label: 'Throughout, a little denser outside', right: true, why: 'Right. 8.5 mm is most of the 11.3 mm radius. So the current still fills most of the copper.' },
      { label: 'Only in a thin rim at the surface', why: 'That happens at a high frequency, like 1 MHz, where the skin depth is tiny. At 60 Hz the skin depth, 8.5 mm, is most of the 11.3 mm radius.' },
      { label: 'Evenly, just as on DC', why: 'On DC nothing changes, so nothing pushes the current outwards. On AC the changing field pushes it out a little, even at 60 Hz.' },
      { label: 'Mostly near the centre', why: 'It is the other way round. The changing field pushes back hardest at the centre. So the current moves outwards, towards the surface.' }],
    why: 'The radius is 22.6 ÷ 2 = 11.3 mm. The 8.5 mm skin depth is most of that, so the current fills **most of the copper**.',
    foot: 'The dashed ring marks the skin depth, 8.5 mm in from the surface.' },

  { name: 'Less area, more ohms', mode: 'synthesise', section: 6,
    text: 'Switch between DC, 60 Hz and 1 MHz. At 1 MHz the skin depth is only about 0.066 mm. So the current sits in a thin rim.\n\nSo on AC, less of the area carries the current. A smaller A in `R = ρ × L ÷ A` means more ohms than on DC.',
    read: 'From DC to 60 Hz to 1 MHz, the current crowds further out. At 1 MHz the skin depth is only about 0.066 mm. So the current sits in a thin rim.\n\nSo on AC, less of the area carries the current. A smaller A in R = ρ × L ÷ A means more ohms than on DC.',
    still: { freq: '1M' },
    state: { view: 'skin', freq: '60', controls: ['freq'] },
    foot: 'In a large power cable at 50 or 60 Hz, skin effect can add several percent to the resistance.' },

  { name: 'Halve the ohms', mode: 'quiz', section: 6,
    task: 'A copper run is 50 m of 2.5 mm². Which change halves its resistance?',
    state: { view: 'area', mat: 'copper', A: 2.5, L: 50, ask: 'R', controls: [], readouts: ['R'] },
    options: [
      { label: 'Double its cross-section, to 5 mm²', right: true, why: 'Right. Twice the area lets twice as many electrons drift side by side. So the ohms halve.' },
      { label: 'Double its length, to 100 m', why: 'Every metre adds its own share of bumps. So twice the length doubles the ohms, from 0.344 to 0.688 Ω.' },
      { label: 'Swap it for 2.5 mm² of aluminium', why: 'Aluminium resists more: its resistivity is 1.64 times copper\'s. Size for size, the ohms go up 1.64 times.' },
      { label: 'Warm it from 20 °C to 70 °C', why: 'Heat raises copper\'s resistance. A 50 °C rise adds about a fifth, from 0.344 to 0.411 Ω.' }],
    why: 'In `R = ρ × L ÷ A`, the area divides. So twice the area gives half the ohms: **0.344 Ω becomes 0.172 Ω**.',
    foot: 'Cable tables give a little more: each size\'s highest allowed resistance.' },
];

// Keep each number on its line with its unit (the kit does it for amps, volts and ohms, not for mm², m or °C), and
// each × or ÷ with the number after it.
STEPS.forEach(function (d) {
  var nb = function (s) { return s.replace(/(\d) (?=(?:mm²|mm|m|°C|MHz|Hz)(?![A-Za-z²]))/g, '$1\u00a0').replace(/ ([×÷]) /g, ' $1\u00a0'); };
  ['text', 'read', 'task', 'why', 'hint', 'foot'].forEach(function (k) { if (typeof d[k] === 'string') d[k] = nb(d[k]); });
  (d.options || []).forEach(function (o) { o.label = nb(String(o.label)); if (o.why) o.why = nb(o.why); });
});
