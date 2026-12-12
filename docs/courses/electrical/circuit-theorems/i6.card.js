// canvas: reducer
// Lesson i6, Star-delta transformation. The lesson's bridge: 5 Ω from A to C, 10 Ω from A to D, 10 Ω in the middle
// (C to D), 10 Ω from C to B and the bottom-right resistor on its slider (1 to 40 Ω, opening on 2 Ω), on 18 V.
// Its top delta swaps for a star of 2, 2 and 4 Ω; the bridge is 2 + (12 × 6 ÷ 18) = 6 Ω and draws 3 A; C sits at 10 V
// and D at 4 V, so 0.6 A crosses the middle; at 20 Ω it balances. The card's own questions use other example values,
// so the panel's working never gives them away: a delta of 10, 10 and 5 Ω (the arm to A is 100 ÷ 25 = 4 Ω); 8 Ω at
// the bottom right (12 × 12 ÷ 24 + 2 = 8 Ω); 4 Ω and 8 Ω at the bottom (balanced: 9 × 18 ÷ 27 = 6 Ω).
// No animated fold: the Stage choice swaps the drawing at once. The middle ammeter shows only the size of its
// current; the arrow on the middle arm (amps) shows its direction. The reverse rule has no drawing.
const LESSON = { BR: { min: 1, max: 40, step: 1, value: 2, label: 'Bottom-right resistor' } };
const STEPS = [
  { name: 'A bridge that will not shrink', mode: 'explore', section: 1,
    text: 'Can you find this bridge\'s resistance by series and parallel? Two resistors are in series only if the same current flows through both. Here C sits at 10 V and D at 4 V. That 6 V across the middle 10 Ω pushes 0.6 A across.\n\nDrag the bottom-right resistor. The middle current changes. It falls to zero at only one setting.',
    read: 'Can you find this bridge\'s resistance by series and parallel? Two resistors are in series only if the same current flows through both. Here C sits at 10 V and D at 4 V. That 6 V across the middle 10 Ω pushes 0.6 A across.\n\nAs the bottom-right resistor changes, the middle current changes too. It falls to zero at only one setting.',
    state: { view: 'bridge', stage: 'bridge', BR: 2, nodes: true, amps: true, controls: ['BR'] },
    foot: 'You know this shape from cable fault location. The detector sits where the middle resistor is.' },

  { name: 'In series?', mode: 'quiz', section: 1,
    task: 'Are the 5 Ω from A to C and the 10 Ω from C to B in series?',
    options: [
      { label: 'No: current leaves C through the middle', right: true, why: 'Right. At C, 0.6 A turns off through the middle. So the 10 Ω below carries less than the 5 Ω above.' },
      { label: 'Yes: one follows the other down the left', why: 'That is true of the drawing, not the currents. Series needs the same current through both. At C, some current turns off through the middle.' },
      { label: 'Yes: they both meet at the corner C', why: 'Sharing one end is not enough. Series means nothing else joins where they meet. Here the middle resistor joins at C too, and takes some current away.' },
      { label: 'No: the two of them are in parallel', why: 'Parallel needs both ends shared. The 5 Ω runs from A to C, and the 10 Ω from C to B. They share only C, so they are not in parallel either.' },
    ],
    why: 'Series needs the same current through both. At C, 0.6 A turns off through the middle. So the 10 Ω below carries 0.6 A less than the 5 Ω above, and **they are not in series**.',
    state: { view: 'bridge', stage: 'bridge', BR: 2, ask: 'Im' },
    foot: 'The 18 V supply and the resistor values are example values, picked to keep the sums easy.' },

  { name: 'A delta and a star', mode: 'explore', section: 2,
    text: 'Look at the top three resistors. They make a triangle between A, C and D. That is a [[delta]]. Three arms meeting at one centre point make a [[star]], like star and delta windings.\n\nSwitch between Delta and Star. Every delta has a star with the same resistance between each pair of corners. So the supply ammeter reads 3 A either way.',
    read: 'Look at the top three resistors. They make a triangle between A, C and D. That is a [[delta]]. Three arms meeting at one centre point make a [[star]], like star and delta windings.\n\nIn the star, each arm runs from a corner to a new centre point. Every delta has a star with the same resistance between each pair of corners. So the supply ammeter reads 3 A either way.',
    still: { stage: 'star' },
    state: { view: 'bridge', stage: 'delta', BR: 2, stages: ['bridge', 'delta', 'star'], controls: ['stage'] },
    foot: 'Delta is named after the Greek letter Δ. A star is also drawn as a Y.' },

  { name: 'The rule: delta to star', mode: 'explore', section: 3,
    text: 'How big is each arm? The rule: each arm is a product over a sum. Multiply the two delta resistors at its corner. Divide by all three added.\n1. Add all three: 5 + 10 + 10 = 25 Ω.\n2. The arm to A: 5 × 10 ÷ 25 = **2 Ω**.\n3. The arm to C: 5 × 10 ÷ 25 = **2 Ω**.\n4. The arm to D: 10 × 10 ÷ 25 = **4 Ω**.',
    state: { view: 'bridge', stage: 'star', BR: 2, stages: ['delta', 'star'], controls: ['stage'] },
    foot: 'Check: each arm comes out smaller than both delta resistors beside it.' },

  { name: 'Now you: a new delta', mode: 'quiz', section: 3,
    task: 'Take a new delta, as an example. It has 10 Ω from A to C, 15 Ω from A to D and 25 Ω from C to D. What is the star arm to A?',
    answer: { value: 3, unit: 'Ω', decimals: 0, slips: [
      { value: 6, why: 'That divides by the sum of two, 10 + 15. That is the parallel rule. The star rule divides by all three: 50 Ω.' },
      { value: 5, why: 'That uses the 25 Ω, which runs from C to D, away from A. The arm to A uses the two resistors that touch A: 10 Ω and 15 Ω.' },
      { value: 7.5, why: 'That uses the 25 Ω, which runs from C to D, away from A. The arm to A uses the two resistors that touch A: 10 Ω and 15 Ω.' },
      { value: 150, why: 'That is the product alone. Divide it by the sum of all three: 150 ÷ 50.' },
      { value: 50, why: 'That is the sum of all three. It goes underneath. On top goes the product of the two at A.' },
    ] },
    hint: 'Multiply the two delta resistors that touch A. Divide by the sum of all three.',
    why: '1. Add all three: 10 + 15 + 25 = 50 Ω.\n2. Multiply the two at A: 10 × 15 = 150.\n3. Divide: the arm to A = 150 ÷ 50 = **3 Ω**.\nCheck: 3 Ω is smaller than both 10 Ω and 15 Ω beside it.',
    state: { view: 'bridge', TL: 10, TR: 15, M: 25, BR: 2, stage: 'star', meters: false, ask: 'RA' },
    foot: 'The delta of 10, 15 and 25 Ω is an example, used only on this step.' },

  { name: 'The bridge shrinks', mode: 'explore', section: 4,
    text: 'What does the whole bridge measure from A to B? Step it from Star down to One.\n1. Add each path down to B: 2 + 10 = 12 Ω through C, and 4 + 2 = 6 Ω through D.\n2. Product over sum: 12 × 6 ÷ (12 + 6) = 4 Ω.\n3. Add the arm to A: 2 + 4 = **6 Ω**.\nCover I: 18 ÷ 6 = **3 A**, the same as the real bridge draws.',
    read: 'What does the whole bridge measure from A to B? Reduce it one stage at a time.\n1. Add each path down to B: 2 + 10 = 12 Ω through C, and 4 + 2 = 6 Ω through D.\n2. Product over sum: 12 × 6 ÷ (12 + 6) = 4 Ω.\n3. Add the arm to A: 2 + 4 = **6 Ω**.\nCover I: 18 ÷ 6 = **3 A**, the same as the real bridge draws.',
    still: { stage: 'one' },
    state: { view: 'bridge', stage: 'star', BR: 2, stages: ['star', 'sides', 'parallel', 'one'], triangle: 'VIR', cover: 'I', controls: ['stage'] },
    foot: 'The supply ammeter reads 3 A at every stage: the swap changes nothing outside the triangle.' },

  { name: 'Now you: 8 Ω at the bottom right', mode: 'quiz', section: 4,
    task: 'Now the bottom-right resistor is 8 Ω, as an example. The star stays 2, 2 and 4 Ω. What does the whole bridge measure from A to B?',
    answer: { value: 8, unit: 'Ω', decimals: 0, slips: [
      { value: 6, why: 'That is the two sides in parallel, or the old answer. Now add the 2 Ω arm to A on top: 2 + 6.' },
      { value: 12, why: 'That is one side alone: 2 + 10, or 4 + 8. The two sides sit side by side, so combine them: 12 × 12 ÷ 24.' },
      { value: 26, why: 'That adds every resistor in series. The two sides run side by side from the centre point to B. Combine them by product over sum first.' },
      { value: 14, why: 'That adds the arm to A to one side, 2 + 12. The two sides are in parallel, so combine them first: 6 Ω. Then add the 2 Ω.' },
    ] },
    hint: 'Add each side, combine the two sides by product over sum, then add the 2 Ω arm to A.',
    why: '1. Add each path down to B: 2 + 10 = 12 Ω and 4 + 8 = 12 Ω.\n2. Product over sum: 12 × 12 ÷ (12 + 12) = 6 Ω.\n3. Add the arm to A: 2 + 6 = **8 Ω**.',
    state: { view: 'bridge', BR: 8, stage: 'star', meters: false, readouts: ['Req'], ask: 'Req' },
    foot: '8 Ω at the bottom right is an example value, used only on this step.' },

  { name: 'Back again: star to delta', mode: 'explore', section: 5,
    text: 'Can you turn a star back into a delta? Yes. The rule for each delta resistor: add the two arms at its ends. Then add their product divided by the third arm, the one that does not touch it.\n1. A to C: 2 + 2 + (2 × 2) ÷ 4 = **5 Ω**.\n2. C to D: 2 + 4 + (2 × 4) ÷ 2 = **10 Ω**.\nThat is the delta you started with.',
    still: { stage: 'delta' },
    state: { view: 'bridge', stage: 'star', BR: 2, stages: ['delta', 'star'], controls: ['stage'] },
    foot: 'With three equal arms it is simpler: a star becomes a delta of three times the value.' },

  { name: 'Balance the bridge', mode: 'synthesise', section: 6,
    text: 'When does the middle carry nothing? When C and D sit at the same voltage. Drag the bottom-right resistor to 20 Ω. C and D both sit at 12 V, and the middle ammeter reads 0 A.\n\nThe rule: a bridge balances when the products of opposite sides match. Opposite sides share no corner: 5 × 20 = 10 × 10. Past 20 Ω, the middle arrow turns round.',
    read: 'When does the middle carry nothing? When C and D sit at the same voltage. At 20 Ω on the bottom right, C and D both sit at 12 V. The middle ammeter reads 0 A.\n\nThe rule: a bridge balances when the products of opposite sides match. Opposite sides share no corner: 5 × 20 = 10 × 10. Past 20 Ω, the middle current turns round and flows from D to C.',
    still: { BR: 20 },
    state: { view: 'bridge', stage: 'bridge', BR: 2, nodes: true, amps: true, readouts: ['Req'], controls: ['BR'] },
    foot: 'That is the balance you set to locate a cable fault, with the detector reading zero.' },

  { name: 'Last one: check for balance', mode: 'quiz', section: 6,
    task: 'Now the bottom-left is 4 Ω and the bottom-right 8 Ω, as an example. What does the whole bridge measure from A to B?',
    answer: { value: 6, unit: 'Ω', decimals: 0, slips: [
      { value: 27, why: 'That adds both sides in series. The two sides run side by side from A to B. Combine them by product over sum: 9 × 18 ÷ 27.' },
      { value: 9, why: 'That is the left side alone, 5 + 4. The right side, 10 + 8 = 18 Ω, sits beside it. Combine them by product over sum.' },
      { value: 18, why: 'That is the right side alone, 10 + 8. The left side, 5 + 4 = 9 Ω, sits beside it. Combine them by product over sum.' },
      { value: 5, why: 'That is the answer with 2 Ω at the bottom right. Now it is 8 Ω, which balances the bridge.' },
    ] },
    hint: 'Check for balance first: 5 × 8 and 10 × 4. If they match, take the middle out and use series and parallel.',
    why: '1. Check for balance: 5 × 8 = 10 × 4 = 40. So the middle carries nothing.\n2. Take it out. Add each side: 5 + 4 = 9 Ω on the left, 10 + 8 = 18 Ω on the right.\n3. Product over sum: 9 × 18 ÷ 27 = **6 Ω**.\nNo swap needed.',
    state: { view: 'bridge', BL: 4, BR: 8, stage: 'bridge', meters: false, readouts: ['Req'], ask: 'Req' },
    foot: '4 Ω and 8 Ω at the bottom are example values, used only on this step.' },
];
