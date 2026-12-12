// canvas: reducer
// Lesson i4, Superposition. The lesson's network: a 28 V charger behind 0.5 Ω, a 5 Ω load and a 24 V battery behind
// 1 Ω (top rail 25 V, load 5 A; the charger's share 3.5 A, the battery's 1.5 A). The card's own questions use the
// charger at 30 V (the top of its slider), so the panel's 28 V and 24 V working never gives them away: the charger's
// share of the top rail 60 ÷ 3.2 = 18.75 V, of the load 3.75 A; 18.75 − 16.5 = 2.25 A into the battery; the load
// takes 3.75 + 1.5 = 5.25 A and 5.25 × 5.25 × 5 = 137.8 W (the shares' powers add to only 81.6 W).
// No switch is drawn by each source: killing is the Sources choice under the drawing.
const LESSON = { E1: { min: 24, max: 30, step: 0.5, value: 28, label: 'Charger EMF' }, names: ['charger', 'battery'] };
const STEPS = [
  { name: 'Two sources, one load', mode: 'explore', section: 1,
    text: 'Remember the 28 V charger and the 24 V battery feeding the 5 Ω load? The load takes 5 A. How much of that comes from each source?\n\nTurn the charger up and down. The load\'s arrow grows and shrinks. Below about 26.4 V, the battery\'s arrow turns round: it starts to feed the load.',
    read: 'Remember the 28 V charger and the 24 V battery feeding the 5 Ω load? The load takes 5 A. How much of that comes from each source?\n\nAs the charger goes up and down, the load\'s arrow grows and shrinks. Below about 26.4 V, the battery\'s arrow turns round: it starts to feed the load.',
    state: { E1: 28, on: 'both', amps: true, sums: true, controls: ['E1'] },
    foot: 'The resistances are example values, far bigger than real leads, to keep the sums easy.' },

  { name: 'Predict: the charger at 26 V', mode: 'quiz', section: 1,
    task: 'Now the charger is turned down to 26 V. What happens to the battery\'s share: the load current it makes on its own?',
    options: [
      { label: 'It stays the same', right: true, why: 'Right. The battery\'s share is worked with the charger switched off. The charger\'s EMF is not in that sum, so it cannot move.' },
      { label: 'It gets smaller', why: 'That treats the battery as weaker when the charger drops. But the battery\'s share is worked with the charger switched off. Nothing in that sum has changed.' },
      { label: 'It gets bigger', why: 'That treats the battery as making up for the weaker charger. The current through the battery does change. But its share is what it makes alone, with the charger off, so it stays put.' },
      { label: 'It drops to zero', why: 'That treats the charger as taking the whole load. But the battery still pushes. On its own it still gives the load 1.5 A.' },
    ],
    why: 'The battery\'s share is worked with the charger off, so the charger is not in that sum. So **it stays the same, 1.5 A**. Only the charger\'s share changes.',
    state: { E1: 26, on: 'both', panel: 'bar', ask: 'share2' },
    foot: 'Each share is worked with the other source switched off, on paper.' },

  { name: 'The rule: add the shares', mode: 'explore', section: 1,
    text: 'That is [[superposition]]. It works in a linear circuit: double the volts, double the amps, as in a resistor. The rule: each current is the sum of what each source makes alone. At 28 V, 3.5 A from the charger plus 1.5 A from the battery makes **5 A**.\n\nTurn the charger. Only its share grows.',
    read: 'That is [[superposition]]. It works in a linear circuit: double the volts, double the amps, as in a resistor. The rule: each current is the sum of what each source makes alone. At 28 V, 3.5 A from the charger plus 1.5 A from the battery makes **5 A**.\n\nAs the charger goes up, only its share grows.',
    state: { E1: 28, on: 'both', amps: [2], sums: true, panel: 'bar', controls: ['E1'] },
    foot: 'A resistor keeps its current in proportion to its voltage: that is Ohm\'s law.' },

  { name: 'A wire or a gap', mode: 'explore', section: 2,
    text: 'How do you switch a source off on paper, and change nothing else? Set it to zero, but keep any resistance it has. That is called [[killing]] it.\n\nKill both. A voltage source at 0 V keeps 0 V across it, whatever current flows. That is just a plain wire. A current source at 0 A lets nothing through: a gap.',
    read: 'How do you switch a source off on paper, and change nothing else? Set it to zero, but keep any resistance it has. That is called [[killing]] it.\n\nKilled, a voltage source at 0 V keeps 0 V across it, whatever current flows. That is just a plain wire. A current source at 0 A lets nothing through: a gap.',
    still: { on: 'none' },
    state: { view: 'kinds', on: 'both', controls: ['on'] },
    foot: 'Killing is done on paper only. Never short a real battery or supply: the fault current can be huge.' },

  { name: 'Kill the battery', mode: 'quiz', section: 2,
    task: 'To find the charger\'s share, the ? in the bar, you kill the battery. What is left in the battery\'s branch?',
    options: [
      { label: 'Its 1 Ω, joined to the bottom rail', right: true, why: 'Right. Only the 24 V EMF goes, as a plain wire. The 1 Ω stays, so current can still flow through it.' },
      { label: 'A gap, so the branch carries nothing', why: 'That kills it like a current source. A voltage source at 0 V holds no voltage, whatever current flows. That is a wire, so current still flows through the 1 Ω.' },
      { label: 'Nothing: the whole branch comes out', why: 'That takes out the battery\'s own 1 Ω too. Only the EMF is switched off. The 1 Ω still joins the top rail to the bottom rail.' },
      { label: 'A plain wire with no resistance', why: 'That takes out the 1 Ω along with the EMF. Only the EMF becomes a wire. A plain wire would join the rails, and the load would get nothing.' },
    ],
    why: 'Killing switches off only the push. The 24 V EMF becomes a plain wire. So **the 1 Ω stays, joined straight to the bottom rail**. Current can still flow through it.',
    state: { E1: 28, on: 'both', panel: 'bar', ask: 'share1' },
    foot: 'The battery\'s 1 Ω stands for its own resistance and its leads.' },

  { name: 'Each source alone', mode: 'explore', section: 3,
    text: 'With one source left, the quick way from nodal analysis takes one line. The killed battery\'s 1 S stays in the bracket. Its EMF adds nothing on the right.\n1. Balance the top rail: (2 + 1 + 0.2) × VA = 2 × 28.\n2. Divide: VA = 56 ÷ 3.2 = 17.5 V.\n3. Cover I for the load: 0.2 × 17.5 = **3.5 A**.\nThe battery alone: (2 + 1 + 0.2) × VA = 1 × 24, so VA = 7.5 V and **1.5 A**.',
    state: { E1: 28, on: 'only1', amps: [2], sums: true, quick: true, panel: 'bar', triangle: 'VIR', cover: 'I', controls: ['on'] },
    foot: 'G is 1 ÷ R: the charger\'s 2 S, the battery\'s 1 S and the load\'s 0.2 S.' },

  { name: 'Now you: the charger at 30 V', mode: 'quiz', section: 3,
    task: 'Now the charger is at 30 V, with the battery killed. What is the charger\'s share of the load current?',
    answer: { value: 3.75, unit: 'A', decimals: 2, slips: [
      { value: 18.75, why: 'That is the charger\'s share of the top rail, in volts. The load takes G × V of it: 0.2 × 18.75.' },
      { value: 3.5, why: 'That is the share at 28 V. The share grows with the charger\'s EMF. Work it again with 2 × 30 on the right.' },
      { value: 5.45, why: 'That leaves out the killed battery\'s 1 S. Its EMF is gone, but its 1 Ω still joins the top rail to 0 V. Keep it on the left: (2 + 1 + 0.2).' },
      { value: 12, why: 'That skips the divide. First find the top rail: V = 60 ÷ 3.2 = 18.75 V. Then take 0.2 of it.' },
    ] },
    hint: 'Balance the top rail: (2 + 1 + 0.2) × V = 2 × 30. Then the load\'s share is 0.2 × V.',
    why: '1. Balance the top rail: (2 + 1 + 0.2) × V = 2 × 30.\n2. Divide: V = 60 ÷ 3.2 = 18.75 V.\n3. Find the load\'s share: 0.2 × 18.75 = **3.75 A**.\nCheck: 2 V more than 28 V gives 0.25 A more than 3.5 A.',
    state: { E1: 30, on: 'only1', amps: [2], panel: 'bar', ask: 'share1' },
    foot: 'The charger at 30 V is an example setting, the top of its slider.' },

  { name: 'Shares with directions', mode: 'explore', section: 4,
    text: 'Shares can point opposite ways. Then you subtract. Switch the sources and watch the battery\'s own branch.\n1. The charger alone puts 17.5 V across the battery\'s 1 Ω: 17.5 A down into it.\n2. The battery alone leaves 24 − 7.5 = 16.5 V across its 1 Ω: 16.5 A up out of it.\n3. Add with signs: 17.5 − 16.5 = **1 A** in.\nSo the battery charges at 1 A, the difference of two big shares.',
    read: 'Shares can point opposite ways. Then you subtract. Take the battery\'s own branch.\n1. The charger alone puts 17.5 V across the battery\'s 1 Ω: 17.5 A down into it.\n2. The battery alone leaves 24 − 7.5 = 16.5 V across its 1 Ω: 16.5 A up out of it.\n3. Add with signs: 17.5 − 16.5 = **1 A** in.\nSo the battery charges at 1 A, the difference of two big shares.',
    still: { on: 'both' },
    state: { E1: 28, on: 'only1', amps: true, sums: true, controls: ['on'] },
    foot: 'Draw each share\'s arrow before you add. A share against your arrow counts as minus.' },

  { name: 'Now you: into the battery', mode: 'quiz', section: 4,
    task: 'Both sources are on, with the charger at 30 V. The charger alone now pushes 18.75 A down into the battery. The battery alone still pushes 16.5 A up. What current flows into the battery?',
    answer: { value: 2.25, unit: 'A', decimals: 2, slips: [
      { value: 35.25, why: 'That adds the shares as if they pointed the same way. One flows down and the other up. So subtract: 18.75 − 16.5.' },
      { value: 1, why: 'That is the answer at 28 V. At 30 V the charger\'s share in this branch is bigger: 18.75 A, not 17.5 A.' },
      { value: 5.25, why: 'That is the load\'s current at 30 V. The question asks about the battery\'s own branch.' },
    ] },
    hint: 'Add with signs: the charger\'s 18.75 A down, take away the battery\'s 16.5 A up.',
    why: '1. The charger\'s share: 18.75 A down into the battery.\n2. The battery\'s share: 16.5 A up out of it.\n3. Add with signs: 18.75 − 16.5 = **2.25 A** into the battery.\nSo it charges faster than at 28 V.',
    state: { E1: 30, on: 'both', amps: [3], ask: 'I3' },
    foot: 'The battery\'s 16.5 A share does not depend on the charger at all.' },

  { name: 'DC shares\' powers do not add', mode: 'explore', section: 5,
    text: 'Can you add the shares\' powers too? Not with DC shares like these. Power goes with the current squared.\n1. The charger\'s share alone: 3.5 × 3.5 × 5 = 61.25 W.\n2. The battery\'s share alone: 1.5 × 1.5 × 5 = 11.25 W.\n3. Added, that is only 72.5 W.\nThe real load power is 5 × 5 × 5 = **125 W**. So add the currents first, then find the power.',
    read: 'Can you add the shares\' powers too? Not with DC shares like these. Power goes with the current squared.\n1. The charger\'s share alone: 3.5 × 3.5 × 5 = 61.25 W.\n2. The battery\'s share alone: 1.5 × 1.5 × 5 = 11.25 W.\n3. Added, that is only 72.5 W.\nThe real load power is 5 × 5 × 5 = **125 W**. So add the currents first, then find the power.',
    state: { E1: 28, on: 'both', amps: [2], sums: true, readouts: ['Pshare1', 'Pshare2', 'Pload'] },
    foot: 'The parts must be linear too. With a filament lamp, whose resistance rises as it heats, the shares do not add.' },

  { name: 'When to choose it', mode: 'synthesise', section: 6,
    text: 'Put it together. The plot shows the load current against the charger\'s EMF. The battery\'s share is a flat 1.5 A band. The charger\'s share grows in proportion: 3.5 A ÷ 28 V = 0.125 A for each volt. So the total is a straight line.\n\nFor the whole answer, nodal analysis is quicker: one line. Use superposition when one source\'s share is what you want.',
    state: { E1: 28, on: 'both', amps: [2], sums: true, panel: 'shares', controls: ['E1'] },
    foot: 'Superposition also suits sources of different kinds, such as a DC source and an AC one.' },

  { name: 'Last one: the power at 30 V', mode: 'quiz', section: 6,
    task: 'At 30 V, the charger\'s share of the load is 3.75 A and the battery\'s is 1.5 A. What power does the 5 Ω load take?',
    answer: { value: 137.8, unit: 'W', decimals: 1, slips: [
      { value: 81.6, why: 'That adds the shares\' powers. With DC shares that falls short, because power goes with the current squared. Add the currents first: 3.75 + 1.5 = 5.25 A.' },
      { value: 26.25, why: 'That is the load\'s voltage, 5.25 × 5, in volts. Power is I × I × R: multiply by the current once more.' },
      { value: 27.6, why: 'That is the current squared, 5.25 × 5.25. Multiply by the load\'s 5 Ω too.' },
      { value: 125, why: 'That is the power at 28 V. At 30 V the load takes 5.25 A, so work it again.' },
    ] },
    hint: 'Add the shares first: 3.75 + 1.5 = 5.25 A. Then P = I × I × R.',
    why: '1. Add the shares: 3.75 + 1.5 = 5.25 A.\n2. Square the total: 5.25 × 5.25 = 27.56.\n3. Multiply by the load: 27.56 × 5 = **137.8 W**.\nThe shares\' powers added would give only 81.6 W.',
    state: { E1: 30, on: 'both', amps: [2], sums: true, panel: 'bar', readouts: ['P'], ask: 'P' },
    foot: 'Work out any power last, from the total current.' },
];
