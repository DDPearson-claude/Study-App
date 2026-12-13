// canvas: reliability
// Lesson i5, Designing for reliability. Three views of the reliability canvas: 'mtbf' (40 supplies running day and
// night; failures a year = units × 8,760 ÷ MTBF), 'paths' (one path or N + 1, a Fail choice, a shared switch) and
// 'loss' (the workshop submain's three 30 m cores at 25 A; R = ρ × L ÷ A, P = 3 × I² × R, 40 years at 2,000 h and 25p
// a kWh). Both rules are worked as numbered steps, never as triangles. The panel works 40 supplies (1.75 a year), its
// "now you" is 80 supplies at 200,000 h (3.5), and it works the loss at 25 A (96.75 W) and the £726 saving. So the
// card's own questions use other cases: 80 supplies at 250,000 h (2.8 a year), the shared switch, 20 A on a quieter day
// (3 × 20² × 0.0516 = 61.9 W) and an example extra cost of £900 against the £726 saving. Maintainability (part 4) is
// not drawn: its words sit beside the paths view, with path B carrying the load while path A is put right. The
// current slider runs 20 A to 32.5 A, the workshop's peak: below about 20 A the cost bar's label meets the 10 mm² line.
// Fixes after review: step 1 says what the 40 supplies are; "N + 1" is written with non-breaking spaces so it never
// splits; step 8 names the 30 m and 10 mm²; step 10 (and the canvas's energy line) shows the ÷ 1,000 from Wh to kWh.
const LESSON = { view: 'mtbf', units: 40, mtbf: { min: 50000, max: 500000, step: 10000, value: 200000 }, I: { min: 20, max: 32.5, step: 2.5, value: 25 } };
const STEPS = [
  { name: 'Will it keep running?', mode: 'explore', section: 1,
    text: 'Will a board keep a workshop running all year? Nobody can promise that. You can only say how likely it is: its [[reliability]].\n\nData sheets do not give that chance. They give an [[MTBF]]: the mean time between failures. Say a building has 40 power supplies, running day and night. The bar adds up their running hours for a year. Each tick is one failure to expect. Slide the MTBF.',
    read: 'Will a board keep a workshop running all year? Nobody can promise that. You can only say how likely it is: its [[reliability]].\n\nData sheets do not give that chance. They give an [[MTBF]]: the mean time between failures. Say a building has 40 power supplies, running day and night. The bar adds up their running hours for a year. Each tick is one failure to expect. A longer MTBF means fewer ticks.',
    state: { view: 'mtbf', units: 40, mtbf: 200000, controls: ['mtbf'] },
    foot: 'The rule holds in the middle of a part\'s life, while failures come at a steady rate.' },

  { name: 'Failures in a year', mode: 'explore', section: 2,
    text: 'So how many of the 40 supplies fail in a year? The rule: failures = total running hours ÷ MTBF.\n1. Find the hours in a year: 24 × 365 = 8,760 h.\n2. Add up all 40: 40 × 8,760 = 350,400 h.\n3. Divide by the MTBF: failures = 350,400 ÷ 200,000.\n4. So failures = **1.75 a year**.\nSo keep a spare on the shelf.',
    state: { view: 'mtbf', units: 40, mtbf: 200000 },
    foot: '200,000 h is 22.8 years. That is an average over many units, not how long one lasts.' },

  { name: 'Now you: 80 supplies', mode: 'quiz', section: 2,
    task: 'Now 80 supplies run day and night. Their MTBF is 250,000 h, about 28.5 years. How many failures should you expect each year?',
    answer: { value: 2.8, unit: '', decimals: 1, slips: [
      { value: 0, why: 'That reads 28.5 years as how long each supply lasts. MTBF is an average over many units, not a lifetime. Eighty supplies add up their hours fast, so some fail every year.' },
      { value: 1.4, why: 'That counts 40 supplies, not 80. Add up all 80: 80 × 8,760 = 700,800 hours a year.' },
      { value: 3.5, why: 'That uses an MTBF of 200,000 h. These supplies are better, so divide by 250,000.' },
      { value: 0.36, why: 'That divides the wrong way round: MTBF ÷ hours. The rule is total running hours ÷ MTBF.' },
      { value: 28.5, why: 'That is the MTBF in years, 250,000 ÷ 8,760. The question asks for failures a year: total running hours ÷ MTBF.' },
    ] },
    hint: 'Add up the hours first: 80 × 8,760. Then divide by the MTBF, 250,000.',
    why: '1. Add up the hours: 80 × 8,760 = 700,800 h.\n2. Divide by the MTBF: failures = 700,800 ÷ 250,000.\n3. So failures = **2.8 a year**.\nSo even with 28.5 years on the data sheet, expect about three failures a year.',
    state: { view: 'mtbf', units: 80, mtbf: 250000, ask: 'hours' },
    foot: 'Reading an MTBF in years as a service life is a common mistake.' },

  { name: 'A second path', mode: 'explore', section: 3,
    text: 'What keeps a load running when a part fails? With one path, any one failure stops it. Add a second path, and one covers for the other. That is [[redundancy]].\n\nFail either path. The other carries the load. The load needs 1 path and has 2. N is the number of paths it needs, so this is N\u00a0+\u00a01.',
    read: 'What keeps a load running when a part fails? With one path, any one failure stops it. Add a second path, and one covers for the other. That is [[redundancy]].\n\nIf either path fails, the other carries the load. The load needs 1 path and has 2. N is the number of paths it needs, so this is N\u00a0+\u00a01.',
    still: { fail: 'A' },
    state: { view: 'paths', paths: 2, fail: 'none', controls: ['fail'] },
    foot: 'Remember the duty and standby pumps? One does the job, and the other covers a failure.' },

  { name: 'A shared switch', mode: 'quiz', section: 3,
    task: 'Now both paths run through one shared switch before they split. That switch fails. Does the load stay on?',
    options: [
      { label: 'No: both paths need that switch', right: true, why: 'Right. Both paths start at that one switch. When it fails, neither path gets supply, so the load goes off.' },
      { label: 'Yes: path B takes over the load', why: 'Path B would take over if only path A failed. But path B starts at the same switch as path A. When the switch fails, path B has no supply either.' },
      { label: 'Partly: only path A goes off', why: 'The switch sits before the two paths split, so it feeds both of them. When it fails, path A and path B both lose supply.' },
    ],
    why: '1. Both paths start at the shared switch.\n2. When it fails, neither path gets any supply.\n3. So **the load goes off**. A part whose failure stops everything is a [[single point of failure]].',
    state: { view: 'paths', paths: 2, shared: true, fail: 'shared', ask: 'load' },
    foot: 'An N\u00a0+\u00a01 check can show up a single point of failure like this one.' },

  { name: 'Easy to put right', mode: 'explore', section: 4,
    text: 'When something does fail, how fast can you fix it? That is [[maintainability]]. You decide much of it when you design.\n\nLeave room to reach the kit. Fit an isolator for each part you might work on. Add clear labels, and choose spares you can get. Here, path B keeps the load on while you fix path A.',
    state: { view: 'paths', paths: 2, fail: 'A' },
    foot: 'A local isolator beside the workshop\'s compressor lets you lock it off right there. The lights and sockets stay on.' },

  { name: 'Lost watts', mode: 'explore', section: 5,
    text: 'Why fit a cable bigger than the sums ask for? Every cable wastes some energy as heat, every hour it carries current. Here the workshop submain\'s three line cores each carry 25 A.\n\nPick a bigger size. The glow fades and the cost bar shrinks. Double the area, and the resistance halves.',
    read: 'Why fit a cable bigger than the sums ask for? Every cable wastes some energy as heat, every hour it carries current. Here the workshop submain\'s three line cores each carry 25 A.\n\nA bigger size glows less, and its cost bar is shorter. Double the area, and the resistance halves.',
    still: { size: 16 },
    state: { view: 'loss', size: 10, I: 25, controls: ['size'] },
    foot: '25 A is the current in each line on a typical day, below the 32.5 A peak.' },

  { name: 'Work out the loss', mode: 'explore', section: 5,
    text: 'Each core loses power as heat: its current squared times its resistance, I²R. With the three lines balanced, the neutral carries almost nothing. So only the three line cores lose power: `P = 3 × I² × R`.\n1. One core is 30 m of 10 mm² copper: R = ρ × L ÷ A = 0.0172 × 30 ÷ 10 = 0.0516 Ω.\n2. Put it in: P = 3 × 25² × 0.0516.\n3. Square the current: P = 3 × 625 × 0.0516.\n4. Multiply: P = **96.75 W**.',
    state: { view: 'loss', size: 10, I: 25 },
    foot: 'ρ is copper\'s resistivity, 0.0172 Ω·mm²/m at 20 °C. A loaded cable runs warmer, so it loses a little more.' },

  { name: 'Now you: a quieter day', mode: 'quiz', section: 5,
    task: 'On a quieter day, each line carries 20 A. What do the three 10 mm² cores lose?',
    answer: { value: 61.9, unit: 'W', decimals: 1, slips: [
      { value: 96.75, why: 'That is the loss at 25 A. Put 20 A in the rule: P = 3 × 20² × 0.0516.' },
      { value: 20.64, why: 'That is one core: 20² × 0.0516. Three cores carry current, so multiply by 3.' },
      { value: 3.1, why: 'That leaves the current unsquared: 3 × 20 × 0.0516. The loss goes with the current squared: 20² = 400.' },
      { value: 77.4, why: 'That scales 96.75 W by 20 ÷ 25. The loss goes with the square of the current, so it falls faster than the current.' },
    ] },
    hint: 'One core is still 0.0516 Ω. So P = 3 × 20² × 0.0516.',
    why: '1. One core is still 0.0516 Ω.\n2. Put it in: P = 3 × 20² × 0.0516.\n3. Square the current: P = 3 × 400 × 0.0516.\n4. Multiply: P = **61.9 W**.',
    state: { view: 'loss', size: 10, I: 20, ask: 'P' },
    foot: 'A real workshop\'s current rises and falls, and the loss follows its square.' },

  { name: 'What the bigger cable saves', mode: 'explore', section: 6,
    text: 'Is the bigger cable worth the extra copper? Price its loss over its life: 2,000 hours a year for 40 years, at 25p a kWh.\n1. At 10 mm²: 96.75 W × 2,000 h × 40 ÷ 1,000 = 7,740 kWh. The ÷ 1,000 turns watt-hours into kWh. At £0.25 a kWh, that is £1,935.\n2. At 16 mm², the loss is 60.47 W. The same sum gives £1,209.\n3. Take one from the other: £1,935 − £1,209 = **£726** saved.',
    state: { view: 'loss', size: 16, I: 25 },
    foot: '40 years is typical for an underground power cable. 2,000 hours and 25p are example values.' },

  { name: 'The lowest total', mode: 'synthesise', section: 6,
    text: 'Put it together. Drag the current: the loss grows with its square. Pick each size and watch the cost bar.\n\nThe rule: choose the size with the lowest total. That is the cost to buy and fit it, plus the cost of its losses over its life.',
    read: 'Put it together. The loss grows with the square of the current. A bigger size makes the cost bar shorter.\n\nThe rule: choose the size with the lowest total. That is the cost to buy and fit it, plus the cost of its losses over its life.',
    still: { size: 16 },
    state: { view: 'loss', size: 16, I: 25, controls: ['I', 'size'] },
    foot: 'A bigger size also needs bigger glands, trays and enclosures. Count those in its cost.' },

  { name: 'Last one: is it worth it?', mode: 'quiz', section: 6,
    task: 'Going up to 16 mm² costs £900 more to buy and fit, with its bigger glands and trays. Over 40 years, is it worth it?',
    options: [
      { label: 'No: it costs £174 more than it saves', right: true, why: 'Right. It saves £726 in losses but costs £900 more. So its total is £174 higher, and 10 mm² wins here.' },
      { label: 'Yes: a bigger cable always pays', why: 'A bigger cable pays only when its losses save more than it costs extra. Here it saves £726 but costs £900 more. So the smaller cable wins this time.' },
      { label: 'Yes: it saves £1,209 in losses', why: 'That is what the 16 mm² loss itself costs over 40 years. The saving is the difference: £1,935 − £1,209 = £726. That is less than the £900 extra.' },
    ],
    why: '1. The saving: £1,935 − £1,209 = £726 over 40 years.\n2. The extra cost: £900.\n3. £900 − £726 = £174, so **it costs £174 more overall**. The size with the lowest total wins: here, 10 mm².',
    state: { view: 'loss', size: 16, I: 25, ask: 'save' },
    foot: 'The £900 extra cost is an example figure.' },
];
