// canvas: network
// Lesson i1, Lines and the per-unit system: the canvas's defaults (an 11 kV line of 4.84 Ω, 1 MVA base, 11 kV and
// 400 V, the 380 kV line's R and L per km at a chosen 50 Hz), plus a fourth transformer, 2 MVA at 6 %, for the card's
// "now you" and last question. The panel works X = 0.24 Ω (part 2), the bases and 756.25 (part 4), the line at
// 0.04 from both sides, 0.09 and 0.0144 Ω (part 5), and the 500 kVA unit at 0.08 with the 250 kVA "now you" at 0.16
// (part 6). So the card asks X against R before part 2, the line seen from 400 V in ohms beside part 4, and the 2 MVA
// unit in per unit and then in ohms beside part 6. No step before them shows those figures: the transformer choice
// first appears after the 2 MVA question, and no step before the last shows that unit in ohms.
const LESSON = { xfs: [{ MVA: 1, pct: 5 }, { MVA: 0.5, pct: 4 }, { MVA: 0.25, pct: 4 }, { MVA: 2, pct: 6 }] };
const STEPS = [
  { name: 'A line in a network', mode: 'explore', section: 1,
    text: 'What does a long line do to the current it carries? Here an 11 kV line feeds a 400 V board through a transformer. The line and the transformer each hold the current back.\n\nFlip the labels to per unit. That writes each value as a fraction of a normal size. The line\'s 4.84 Ω becomes 0.04. The transformer\'s 5 % becomes 0.05. Soon you will see why that helps.',
    read: 'What does a long line do to the current it carries? Here an 11 kV line feeds a 400 V board through a transformer. The line and the transformer each hold the current back.\n\nPer unit writes each value as a fraction of a normal size. In per unit, the line\'s 4.84 Ω becomes 0.04. The transformer\'s 5 % becomes 0.05. Soon you will see why that helps.',
    still: { units: 'pu' },
    state: { units: 'ohm', controls: ['units'] },
    foot: 'Example values: an 11 kV line of 4.84 Ω and a 1 MVA, 5 % transformer.' },

  { name: 'Along and across', mode: 'explore', section: 1,
    text: 'Open up a short stretch of the line. It has four electrical properties. Resistance R and inductance L act along it. They carry the load current, so they cause the voltage drop.\n\nCapacitance C and leakage G act across, from one conductor to the next. C draws a small charging current. G is leakage: a little current that escapes between conductors, or to earth. It wastes power. On an overhead line under about 80 km, C can be left out.',
    state: { view: 'line', values: true },
    foot: 'The four are drawn in one place. On a real line, they are spread along its whole length.' },

  { name: 'Which holds back more?', mode: 'quiz', section: 1,
    task: 'This short line is just R and L in series. Each km has 0.024 Ω of resistance and 0.77 mH of inductance. At 50 Hz, how does its reactance X compare with R?',
    state: { view: 'line', short: true, bars: true, values: true, ask: 'X' },
    options: [
      { label: 'About ten times R', right: true, why: 'Right. At 50 Hz, the inductance gives far more ohms than the resistance does.' },
      { label: 'About the same as R', why: 'That treats L as a small extra beside R. On AC, L gives a reactance, X = 2πfL. At 50 Hz, 0.77 mH gives ten times the ohms of R.' },
      { label: 'About a tenth of R', why: 'That swaps them round. Work X out: 2 × π × 50 × 0.00077 = 0.24 Ω. That is ten times the 0.024 Ω of R.' },
      { label: 'About 10 000 times R', why: 'That puts in 0.77 as henries. But 0.77 mH is 0.00077 H, a thousand times smaller. In henries, X comes out at 0.24 Ω.' }],
    why: 'X = 2πfL = 2 × π × 50 × 0.00077 = 0.24 Ω per km. That is **about ten times** the 0.024 Ω of R.',
    foot: 'Example: one 380 kV overhead line. 50 Hz is a value chosen for the sum.' },

  { name: 'Work out X', mode: 'explore', section: 2,
    text: 'To compare R and L, turn L into ohms. Use `X\u00a0=\u00a02πfL`. Read it as reactance equals two pi, times frequency, times inductance in henries.\n1. Put in the numbers: X = 2 × π × 50 × 0.00077.\n2. Multiply out: **X = 0.24 Ω** per km.\n3. Compare it with R: 0.24 ÷ 0.024 = 10.\nSo the magnetic field does most of the holding back.',
    state: { view: 'line', short: true, bars: true, values: true, work: 'X' },
    foot: '0.77 mH is 0.00077 H. Put L in henries, and X comes out in ohms.' },

  { name: 'Per unit', mode: 'explore', section: 3,
    text: 'Why not just add up the ohms? A transformer changes how big an impedance looks from its other side. It scales it by the voltage ratio squared. A real network has many transformers, so you would rescale at every one.\n\n[[Per unit]] avoids that. It writes each value as a fraction of a base, a normal size you choose. The rule: per\u00a0unit\u00a0=\u00a0actual\u00a0÷\u00a0base. On the triangle, per unit is covered.',
    state: { units: 'pu', controls: ['units'], triangle: 'pu', cover: 'pu' },
    foot: 'You already know one: a 5 % transformer is 5 ÷ 100 = 0.05 per unit.' },

  { name: 'Each level\'s base', mode: 'explore', section: 4,
    text: 'How do you pick the bases? Take one power base, 1 MVA, because a transformer does not change power. Each level takes its own voltage as its base. Then its [[base impedance]] is `Zbase\u00a0=\u00a0kV²\u00a0÷\u00a0MVA`. Read it as base ohms equal kilovolts squared, over MVA.\n1. At 11 kV: 11² ÷ 1 = 121 Ω.\n2. At 400 V: 0.4² ÷ 1 = 0.16 Ω.\n3. Compare them: 121 ÷ 0.16 = 756.25, the ratio squared.',
    state: { units: 'ohm', work: 'bases', ratio: true },
    foot: 'Use the line voltage in kV with the three-phase power in MVA.' },

  { name: 'Seen from 400 V', mode: 'quiz', section: 4,
    task: 'The line is 4.84 Ω at 11 kV. Seen from the 400 V side of the transformer, how many ohms is it?',
    state: { units: 'ohm', seen: true, ratio: true, ask: 'seen' },
    answer: { value: 0.0064, unit: 'Ω', decimals: 4, slips: [
      { value: 0.176, why: 'That divides by the ratio, 27.5. Seen through a transformer, an impedance scales by the ratio squared, 756.25.' },
      { value: 3660.25, why: 'That multiplies by 756.25. From the high side to the low side, an impedance shrinks. So divide instead.' },
      { value: 3660, why: 'That multiplies by 756.25. From the high side to the low side, an impedance shrinks. So divide instead.' },
      { value: 0.04, why: 'That is the line in per unit. The question asks for its ohms, read from the 400 V side.' }] },
    hint: 'Seen through a transformer, an impedance scales by the ratio squared. From 11 kV down to 400 V, it shrinks.',
    why: '1. Take the ratio squared: 27.5² = 756.25.\n2. Shrink the line by it: 4.84 ÷ 756.25.\n3. Seen from 400 V, it is **0.0064 Ω**.',
    foot: 'Seen from the low-voltage side, an impedance looks far smaller.' },

  { name: 'The transformer drops out', mode: 'explore', section: 5,
    text: 'Flip the labels to per unit. From both sides, the line reads 0.04. Its ohms and its base both shrink by 756.25 across the transformer. So you can add values from both sides as they stand.\n1. Convert the line: 4.84 ÷ 121 = 0.04.\n2. Convert the transformer: 5 ÷ 100 = 0.05.\n3. Add them, like Ze and R1 + R2: 0.04 + 0.05 = **0.09 per unit**.',
    read: 'In per unit, the line reads 0.04 from both sides. Its ohms and its base both shrink by 756.25 across the transformer. So you can add values from both sides as they stand.\n1. Convert the line: 4.84 ÷ 121 = 0.04.\n2. Convert the transformer: 5 ÷ 100 = 0.05.\n3. Add them, like Ze and R1 + R2: 0.04 + 0.05 = **0.09 per unit**.',
    still: { units: 'pu' },
    state: { units: 'ohm', seen: true, work: 'convert', triangle: 'pu', cover: 'pu', controls: ['units'] },
    foot: 'In per unit, only the transformer\'s 0.05 impedance stays. Its ratio has gone.' },

  { name: 'Move a nameplate', mode: 'explore', section: 6,
    text: 'What if a nameplate uses another rating? Say a 500 kVA unit is 4 %, and your base is 1 MVA.\n1. Turn the nameplate into per unit: 4 ÷ 100 = 0.04.\n2. Scale by your base over its rating: 0.04 × (1 ÷ 0.5).\n3. Multiply: 0.04 × 2 = **0.08 per unit**.\nA unit half your base counts double. The working on the right checks it through ohms.',
    read: 'What if a nameplate uses another rating? Say a 500 kVA unit is 4 %, and your base is 1 MVA.\n1. Turn the nameplate into per unit: 4 ÷ 100 = 0.04.\n2. Scale by your base over its rating: 0.04 × (1 ÷ 0.5).\n3. Multiply: 0.04 × 2 = **0.08 per unit**.\nA unit half your base counts double. Going through ohms gives the same answer.',
    state: { units: 'pu', xf: 1, work: 'move', triangle: 'pu', cover: 'pu' },
    foot: 'Scaling works when its voltages match your bases. If they differ, go through ohms.' },

  { name: 'Now you: a bigger unit', mode: 'quiz', section: 6,
    task: 'Say a 2 MVA unit of 6 % takes its place. What is it in per unit, on your 1 MVA base?',
    state: { units: 'pu', xf: 3, ask: 'xf' },
    answer: { value: 0.03, unit: '', decimals: 2, slips: [
      { value: 0.06, why: 'That is its nameplate as it stands. Its 2 MVA rating differs from your base, so scale it by 1 ÷ 2.' },
      { value: 0.12, why: 'That scales the wrong way, 0.06 × 2. Your base is half its rating, so the unit counts half.' },
      { value: 6, why: 'That is the per cent. Divide by 100 first: 6 ÷ 100 = 0.06.' }] },
    hint: 'Turn 6 % into per unit first. Then scale it by your base over its rating: 1 ÷ 2.',
    why: '1. Turn the nameplate into per unit: 6 ÷ 100 = 0.06.\n2. Scale by your base over its rating: 0.06 × (1 ÷ 2).\n3. Multiply: 0.06 × 0.5 = **0.03 per unit**.\nA unit twice your base counts half.',
    foot: 'Example values. Per unit rises and falls in step with the base MVA.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. Pick each transformer in turn. The line stays 0.04 per unit, and only the transformer\'s figure changes.\n\nAdd the two. Then cover actual to get back to ohms: per unit × base. With the first unit, 0.09 × 0.16 = **0.0144 Ω** at 400 V.',
    read: 'Put it together. Whichever transformer is in, the line stays 0.04 per unit. Only the transformer\'s figure changes.\n\nAdd the two. Then cover actual to get back to ohms: per unit × base. With the 1 MVA unit, 0.09 × 0.16 = **0.0144 Ω** at 400 V.',
    state: { units: 'pu', xf: 0, controls: ['xf', 'units'], work: 'chain', triangle: 'pu', cover: 'actual' },
    foot: 'These sums take each impedance as one number. A full study adds R and X separately, with j.' },

  { name: 'Back to ohms', mode: 'quiz', section: 6,
    task: 'Seen from the 400 V side, how many ohms is the 2 MVA, 6 % unit?',
    state: { units: 'ohm', xf: 3, ask: 'xf', triangle: 'pu', cover: 'actual', work: 'move' },
    options: [
      { label: '0.0048 Ω', right: true, why: 'Right. On your base it is 0.03 per unit. Cover actual: 0.03 × 0.16 = 0.0048 Ω.' },
      { label: '0.0096 Ω', why: 'That uses 0.06 on your base as it stands: 0.06 × 0.16. The 6 % is on its own 2 MVA rating. Scale it to 0.03 first.' },
      { label: '0.0192 Ω', why: 'That scales the wrong way, to 0.12 per unit. A unit twice your base counts half, so it is 0.03 per unit.' },
      { label: '0.03 Ω', why: 'That is its per-unit figure, read as ohms. To get ohms, multiply it by the 400 V base, 0.16 Ω.' }],
    why: '1. Scale the nameplate: 0.06 × (1 ÷ 2) = 0.03 per unit.\n2. Cover actual: 0.03 × 0.16 = **0.0048 Ω**.',
    foot: 'Use the base of the side you read it from: 0.16 Ω at 400 V.' },
];
