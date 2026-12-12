// canvas: field
// Lesson i2, Magnetomotive force, field strength and permeability: the coil cut through along its length, its turns
// N 50 to 500 (opening on 200), its current 0 to 2 A (opening on 0.5 A) and its length 0.05 to 0.5 m (opening on
// 0.2 m), with an iron core of μr 1000 (an example) that saturates at 1.6 T (an example). The coil's area is 0.0004 m².
const LESSON = { I: { min: 0, max: 2, step: 0.1, value: 0.5 }, N: { min: 50, max: 500, step: 50, value: 200 }, lc: { min: 0.05, max: 0.5, step: 0.05, value: 0.2 }, mur: 1000, area: 0.0004 };
const STEPS = [
  { name: 'The coil\'s push', mode: 'explore', section: 1,
    text: 'What makes one coil\'s field stronger than another\'s? Every turn\'s field adds, so the push depends on the current and on how many turns carry it. That push is the [[magnetomotive force]], MMF.\n\nThe rule to remember: `F = NI`, turns times current, in ampere-turns, At. It is a push on flux, not a force in newtons.',
    state: { view: 'solenoid', N: 200, I: 0.5, lc: 0.2, core: false, controls: ['N', 'I'], readouts: ['mmf'], rule: 'mmf' },
    foot: 'MMF plays the part a supply voltage plays in a circuit: it drives flux round, as volts drive current.' },

  { name: 'A coil\'s MMF', mode: 'quiz', section: 1,
    task: 'Say a coil has 300 turns carrying 0.4 A. What is its MMF?',
    state: { view: 'solenoid', N: 300, I: 0.4, lc: 0.2, core: false, ask: 'mmf', controls: [], readouts: ['mmf'], rule: 'mmf' },
    answer: { value: 120, unit: 'At', decimals: 0, slips: [
      { value: 750, why: 'That divides the turns by the current. The push grows with both, so multiply: `F = N × I`.' },
      { value: 300.4, why: 'That adds them. The push grows with both in proportion, so multiply: `F = N × I`.' }] },
    hint: 'Multiply the turns by the current: `F = N × I`.',
    why: '1. Write the rule: `F = NI`.\n2. Put in the numbers: F = 300 × 0.4.\n3. Multiply: **F = 120 At**.',
    foot: 'Ampere-turns: the current times the number of turns that carry it.' },

  { name: 'Field strength', mode: 'explore', section: 2,
    text: 'Does 100 At make the same field in a short coil as in a long one? No. The push is shared along the flux\'s path, as the volts across a long resistor are shared along it. The push per metre of path is the [[field strength]], H.\n\nThe rule to remember: `H = NI ÷ l`, turns times current over the path length `l`, in A/m. Stretch the coil and watch H fall.',
    state: { view: 'solenoid', N: 200, I: 0.5, lc: 0.2, core: false, controls: ['lc', 'I'], readouts: ['mmf', 'H'], rule: 'H' },
    foot: 'For a long coil, the flux\'s path is just the coil\'s length: how far the flux travels through it.' },

  { name: 'Twice the turns, twice the length', mode: 'quiz', section: 2,
    task: 'The turns double to 400 and the coil stretches to twice the length, 0.4 m, on the same 0.5 A. What happens to H?',
    state: { view: 'solenoid', N: 400, I: 0.5, lc: 0.4, core: false, ask: 'H', controls: [], readouts: ['mmf', 'H'], rule: 'H' },
    options: [
      { label: 'It stays at 500 A/m', right: true, why: 'Twice the push shared over twice the path: H = 200 ÷ 0.4 = 500 A/m, as before.' },
      { label: 'It doubles, to 1000 A/m', why: 'That counts the extra turns but not the extra length. The push doubles, but it is shared over twice the path, so H stays the same.' },
      { label: 'It halves, to 250 A/m', why: 'That counts the extra length but not the extra turns. Twice the turns make twice the push, 200 At, so H = 200 ÷ 0.4 = 500 A/m.' },
      { label: 'It goes up 4 times, to 2000 A/m', why: 'That multiplies by the length. H is the push per metre, so a longer path shares it thinner: divide by the length `l`.' }],
    why: '1. Find the push: F = 400 × 0.5 = 200 At.\n2. Share it: H = 200 ÷ 0.4 = **500 A/m**, as before.',
    foot: 'Leave the length in centimetres and H comes out 100 times too small.' },

  { name: 'Permeability', mode: 'explore', section: 3,
    text: 'Why does the same coil make a far stronger field with iron inside? Flux density depends on the core too: on its [[permeability]], how good a path it is for flux.\n\nThe rule to remember: `B = μ0 μr H`, flux density equals μ0 times μr times field strength. μ0 is the permeability of empty space, about 1.257 × 10⁻⁶ henries per metre. μr says how many times better the core is; air\'s is about 1. Put the iron in.',
    read: 'Why does the same coil make a far stronger field with iron inside? Flux density depends on the core too: on its permeability, how good a path it is for flux. The rule to remember: B = μ0 μr H, flux density equals μ0 times μr times field strength. μ0 is the permeability of empty space, about 1.257 × 10⁻⁶ henries per metre. μr says how many times better the core is; air\'s is about 1. With iron of μr 1000, an example, carrying the flux all the way round, H stays at 500 A/m and B jumps a thousandfold, from 628 µT to 628 mT.',
    state: { view: 'solenoid', N: 200, I: 0.5, lc: 0.2, core: false, controls: ['core'], readouts: ['mmf', 'H', 'Bc'], rule: 'B' },
    foot: 'The picture treats its iron as a closed core, like a relay\'s: a straight rod, its flux coming back through air, gains far less.' },

  { name: 'Iron against air', mode: 'quiz', section: 3,
    task: 'This iron-cored coil has 20 At along 0.2 m. An air-cored coil as long has 200 At. Which has the bigger B?',
    state: { view: 'solenoid', N: 200, I: 0.1, lc: 0.2, core: true, ask: 'Bc', controls: [], readouts: ['Bc'], rule: 'B' },
    options: [
      { label: 'The iron one, about 100 times', right: true, why: 'The air coil\'s H is 10 times bigger, but the iron multiplies B by 1000. 1000 ÷ 10 = 100.' },
      { label: 'The iron one, about 1000 times', why: 'That forgets the push. The iron coil has a tenth of the H, so its μr of 1000 gives it 1000 ÷ 10 = 100 times the B, not 1000.' },
      { label: 'The air one, about 10 times', why: 'Its H is 10 times bigger, but `B = μ0μrH`. Air\'s μr is about 1 and the iron\'s is 1000, which far outweighs the extra push.' },
      { label: 'Neither: B depends only on H', why: 'B depends on the core as well: `B = μ0μrH`. Iron is a far better path for flux than air, so the same H makes far more B in it.' }],
    why: 'H is 100 A/m in the iron coil and 1000 A/m in the air one. `B = μ0μrH`, so it is μ0 × 1000 × 100 against μ0 × 1 × 1000: the iron\'s B is **about 100 times bigger**.',
    foot: 'Air still carries flux, about as well as empty space: its μr is about 1, not 0.' },

  { name: 'Iron, step by step', mode: 'explore', section: 4,
    text: 'Take 200 turns, 0.2 m long, carrying 0.5 A. Find B in air, then with iron of, say, μr 1000.\n1. Find the push: F = 200 × 0.5 = 100 At.\n2. Share it: H = 100 ÷ 0.2 = 500 A/m.\n3. In air: B = 1.257 × 10⁻⁶ × 1 × 500 ≈ 0.63 mT.\n4. With iron: B = 0.63 mT × 1000 = **0.63 T**.',
    state: { view: 'solenoid', N: 200, I: 0.5, lc: 0.2, core: false, controls: ['core'], readouts: ['mmf', 'H', 'Bc'], rule: 'B' },
    foot: 'That 1000 times holds when iron carries the flux all the way round, as in a relay\'s closed core.' },

  { name: 'Now you: B in iron', mode: 'quiz', section: 4,
    task: 'Say a coil of 400 turns, 0.4 m long, carries 0.6 A on an iron core of μr 1000. What is B?',
    state: { view: 'solenoid', N: 400, I: 0.6, lc: 0.4, core: true, ask: 'Bc', controls: [], readouts: ['mmf', 'H', 'Bc'], rule: 'B' },
    answer: { value: 0.75, unit: 'T', decimals: 2, slips: [
      { value: 0.000754, why: 'That is B in air, 0.75 mT. The iron multiplies it by its μr of 1000.' },
      { value: 0.30, why: 'That uses the push as H. Share it along the coil first: H = 240 ÷ 0.4 = 600 A/m.' },
      { value: 600000, why: 'That leaves out μ0. 1000 × 600 is not a flux density in tesla: multiply by 1.257 × 10⁻⁶ as well.' }] },
    hint: 'Find the push, share it along the coil, then multiply: `F = NI`, `H = F ÷ l`, `B = μ0μrH`.',
    why: '1. Find the push: F = 400 × 0.6 = 240 At.\n2. Share it: H = 240 ÷ 0.4 = 600 A/m.\n3. Multiply: B = 1.257 × 10⁻⁶ × 1000 × 600 ≈ **0.75 T**.',
    foot: 'μ0 is also written 4π × 10⁻⁷ H/m, the same 1.257 × 10⁻⁶ to four figures.' },

  { name: 'Where iron stops helping', mode: 'explore', section: 5,
    text: 'Does iron keep multiplying for ever? No. Turn the current up, or shorten the coil, with the iron in.\n\nPast about 1.6 T, an example limit, the iron [[saturates]]: B stops rising in step with H. The red warning says `B = μ0 μr H` no longer holds, and the readout stops at 1.6 T.',
    still: { I: 1.5 },
    state: { view: 'solenoid', N: 200, I: 0.5, lc: 0.2, core: true, controls: ['I', 'lc'], readouts: ['H', 'Bc'], rule: 'B' },
    foot: 'Real iron bends over gradually; the picture stops it at one example point, 1.6 T.' },

  { name: 'Pushed past the limit', mode: 'quiz', section: 5,
    task: 'With the iron in, this coil\'s H is 3000 A/m, and the rule gives about 3.8 T. What does the iron really give?',
    state: { view: 'solenoid', N: 300, I: 1, lc: 0.1, core: true, ask: 'Bc', controls: [], readouts: ['Bc'], rule: 'B' },
    options: [
      { label: 'Far less: the iron has saturated', right: true, why: 'Past saturation B stops rising in step with H. The picture holds it at its example limit of 1.6 T.' },
      { label: 'About 3.8 T, as the rule says', why: 'The rule holds only below saturation, where one μr will do. As iron fills with flux its μr falls, so B rises far less than the rule says.' },
      { label: 'Even more: full iron multiplies harder', why: 'It is the other way round. As iron fills with flux, more ampere-turns add less and less B, not more.' },
      { label: 'Nothing: saturated iron blocks flux', why: 'Saturated iron still carries its flux. It just stops adding much more as the push rises, so B levels off rather than falling away.' }],
    why: 'The rule gives 3.8 T, but the iron saturates first. Past that point more push adds little B: here it stops at the example limit of 1.6 T.',
    foot: 'The same coil in air would give only about 3.8 mT.' },

  { name: 'Why relays are wound on iron', mode: 'synthesise', section: 6,
    text: 'Put it together. Turns times current make the push. The length shares it out as H. The core turns H into flux density B, and B times the coil\'s area is the flux.\n\nSo a small current on iron makes a strong flux. That is why relay coils are wound on iron. The field stores energy, which the spark at switch-off will draw on.',
    state: { view: 'solenoid', N: 200, I: 0.5, lc: 0.2, core: true, controls: ['I', 'core'], readouts: ['Bc', 'phic'] },
    still: false,
    foot: 'The picture is a teaching model: its iron acts as a closed core and keeps a fixed μr up to a sudden limit.' },

  { name: 'A rewound coil', mode: 'quiz', section: 6,
    task: 'Say a 24 V DC coil of 200 turns draws 0.4 A. Rewound with 400 turns of the same wire, what happens to its MMF?',
    state: { view: 'solenoid', N: 200, I: 0.4, lc: 0.2, core: false, ask: 'mmf', controls: [], readouts: ['mmf'], rule: 'mmf', triangle: 'VIR', cover: 'I' },
    options: [
      { label: 'It stays about the same', right: true, why: 'Twice the wire is twice the resistance, so the current halves to 0.2 A. 400 × 0.2 = 80 At, the same as 200 × 0.4.' },
      { label: 'It doubles', why: 'That keeps the current at 0.4 A. On a fixed 24 V, twice the wire is twice the resistance, so the current halves and NI stays the same.' },
      { label: 'It halves', why: 'The current does halve, but the turns double. Turns times current: 400 × 0.2 = 80 At, the same as before.' },
      { label: 'It goes up 4 times', why: 'That doubles the current as well as the turns. More wire means more resistance, so on the same 24 V the current falls, not rises.' }],
    why: 'Twice the wire is twice the resistance. Cover I on the VIR triangle: `I = V ÷ R`, so I halves to 0.2 A. F = 400 × 0.2 = **80 At**, as before.',
    foot: 'The same wire: each turn adds about the same resistance.' },
];

// Keep each number on its line with its unit: the kit does it for amps, volts and the like, not for T, Wb, N, At or m.
STEPS.forEach(function (d) {
  var nb = function (s) { return s.replace(/(\d) (?=(?:mm²|mm|m²|m|[mµ]?(?:T|Wb|N|At))(?![A-Za-z]))/g, '$1\u00a0'); };
  ['text', 'task', 'why', 'hint', 'foot'].forEach(function (k) { if (typeof d[k] === 'string') d[k] = nb(d[k]); });
  (d.options || []).forEach(function (o) { o.label = nb(String(o.label)); if (o.why) o.why = nb(o.why); });
});
