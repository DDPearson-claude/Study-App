// canvas: clock
// Lesson i6: Three-phase transformers and vector groups. The clock shows L1 only. 230 V from line to neutral is the
// lesson's example voltage for the gap between two transformers' LV supplies (119 V at 30° apart, 230 V at 60°).
const LESSON = { Vln: 230 };
const STEPS = [
  { name: 'Read the letters', mode: 'explore', section: 1,
    text: 'How do you know how a transformer\'s windings are joined? Read its code, its [[vector group]]. A capital letter is the high-voltage side, HV. A small letter is the low-voltage side, LV. D means delta, Y means star, and n means a neutral comes out.\n\nPick Delta, L1–L2. Watch the capital letter change to D.',
    read: 'How do you know how a transformer\'s windings are joined? Read its code, its [[vector group]]. A capital letter is the high-voltage side, HV. A small letter is the low-voltage side, LV. D means delta, Y means star, and n means a neutral comes out.\n\nJoin the HV side in delta, and the capital letter becomes D.',
    state: { code: 'Yyn0', shift: false, controls: ['hv'] },
    still: { hv: 'D+' },
    foot: 'Only D, Y and n are drawn here. Other letters exist, such as z for a zigzag winding.' },

  { name: 'Name the windings', mode: 'quiz', section: 1,
    task: 'Which code matches these windings? Check how each side is joined, and look for an n.',
    state: { code: 'Yd11', shift: false, wedge: false, ask: 'code', controls: [] },
    options: [
      { label: 'Yd11', right: true, why: 'Right. The HV windings on top meet at a star point, so Y. The LV windings run end to end, so d, with no n.' },
      { label: 'Dy11', why: 'That swaps the two sides. The capital letter is the HV side, drawn on top. Its windings meet at a star point, so it is Y, not D.' },
      { label: 'Dyn11', why: 'That swaps the sides and adds a neutral. The HV side on top is in star, so its letter is Y. The LV side is in delta, and a delta has no star point, so no n.' },
    ],
    why: '1. The HV windings on top meet at a star point: **Y**.\n2. The LV windings run end to end, with no n: **d**.\n3. The LV arrow points at 11: **Yd11**.',
    foot: 'A delta has no star point, so a delta side never has an n.' },

  { name: 'Why delta turns the LV side', mode: 'explore', section: 2,
    text: 'Pick Delta, L1–L2 for the HV side. The LV arrow swings from 12 to 11. Why?\n\nThe arrow at 12 is L1\'s HV voltage to neutral. The two windings on one leg share one flux, so they keep in step. In delta, each HV winding sits across two lines. So it carries a line voltage: the dashed arrow. You know from star that a line voltage sits 30° from a line-to-neutral voltage. The LV side is still in star, so its winding carries its line-to-neutral voltage. That keeps in step with the dashed arrow, so the LV arrow turns 30° too.',
    read: 'Join the HV side in delta, across L1 and L2. The LV arrow swings from 12 to 11. Why?\n\nThe arrow at 12 is L1\'s HV voltage to neutral. The two windings on one leg share one flux, so they keep in step. In delta, each HV winding sits across two lines. So it carries a line voltage: the dashed arrow. You know from star that a line voltage sits 30° from a line-to-neutral voltage. The LV side is still in star, so its winding carries its line-to-neutral voltage. That keeps in step with the dashed arrow, so the LV arrow turns 30° too.',
    state: { code: 'Yyn0', winding: true, shift: false, controls: ['hv'] },
    still: { hv: 'D+' },
    foot: 'Rejoined in delta, a real HV winding gets √3 times the voltage it had in star. Here the LV arrow keeps its length, to show only the turn.' },

  { name: 'The clock face', mode: 'explore', section: 3,
    text: 'How big is the shift? Read it off a clock. L1\'s HV voltage to neutral is the arrow at 12. A delta side has no neutral, so take the voltage a star point there would give. The [[clock number]] in the code is the hour where L1\'s LV arrow points.\n\nEach hour is 360° ÷ 12 = 30°. The rule: `shift = clock number × 30°`. Clockwise from 12 means behind. Yy0 gives 0 × 30° = **0°**.',
    state: { code: 'Yy0', controls: [] },
    foot: 'Phasor arrows turn anticlockwise. So an arrow clockwise of another gets to each point later: it lags.' },

  { name: 'Dyn11 by the rule', mode: 'quiz', section: 3,
    task: 'This transformer is Dyn11. By the rule, how many degrees does its LV side lag the HV side?',
    state: { code: 'Dyn11', wedge: false, ask: 'shift', controls: [] },
    answer: { value: 330, unit: '°', decimals: 0, slips: [
      { value: 11, why: 'That reads the hour as degrees. The 11 is an hour on the clock, and each hour is 30°. So multiply: 11 × 30°.' },
      { value: 30, why: 'That is the short way round, and it runs ahead, not behind. The rule counts clockwise from 12, and clockwise means behind. So multiply: 11 × 30°.' },
      { value: 0, why: 'That is Yy0\'s shift. Here the LV arrow points at 11, so the clock number is 11, not 0.' },
    ] },
    hint: 'Use the rule: shift = clock number × 30°. The clock number is 11.',
    why: '1. Write the rule: shift = clock number × 30°.\n2. Put in the number: shift = 11 × 30°.\n3. Multiply: shift = **330°**, behind.',
    foot: 'Dyn11 is the most common group. It is widely used in power networks.' },

  { name: 'Dyn11 the short way', mode: 'explore', section: 4,
    text: 'Is there a shorter way to say 330° behind?\n1. Read the letters: D is HV in delta. yn is LV in star, with a neutral.\n2. Find the hour: 11.\n3. Count back to 12: 12 − 11 = 1 hour.\n4. Turn it into degrees: 1 × 30° = **30° ahead**.\nA full turn is 360°. 330° behind is 30° short of a full turn, so it lands on 30° ahead.',
    state: { code: 'Dyn11', controls: [] },
    foot: 'For any hour past 6, counting back to 12 is the shorter way.' },

  { name: 'Now you: Dyn1', mode: 'quiz', section: 4,
    task: 'Now you: this one is Dyn1. How far is its LV side from the HV side, and which way?',
    state: { code: 'Dyn1', ask: 'shift', controls: [] },
    options: [
      { label: '30° behind', right: true, why: 'Right. The hour is 1, so 1 × 30° = 30°. The arrow sits clockwise of 12, so it lags.' },
      { label: '30° ahead', why: 'That treats Dyn1 like Dyn11. Counting back to 12 is only for hours past 6. At 1 o\'clock the arrow sits clockwise of 12, and clockwise means behind.' },
      { label: '330° behind', why: 'That is Dyn11\'s shift, 11 × 30°. Here the clock number is 1. So the rule gives 1 × 30° = 30°.' },
      { label: '1° behind', why: 'That reads the hour as degrees. The 1 is an hour on the clock, and each hour is 30°.' },
    ],
    why: '1. Use the rule: shift = 1 × 30° = 30°.\n2. The arrow sits clockwise of 12, so the LV side is **30° behind**.',
    foot: 'Dyn1 and Dyn11 share their letters. Only the clock number tells them apart.' },

  { name: 'Two on one busbar', mode: 'explore', section: 5,
    text: 'When can two transformers share one load? Both HV sides join one supply. Both LV sides join one busbar. So the two LV windings and the busbar make a closed loop.\n\nIf the two LV voltages differ, the difference drives a [[circulating current]] round that loop. It flows even with no load. Here both are Dyn11. Their LV arrows sit together, so nothing drives a current round the loop.',
    state: { pair: true, code: 'Dyn11', code2: 'Dyn11', controls: [] },
    foot: 'One line in the diagram stands for all three. The clock shows L1 only.' },

  { name: 'A mismatch, worked', mode: 'explore', section: 6,
    text: 'Now T2 is a Yy0 with the same ratio. Say each gives 230 V from line to neutral. Their arrows sit 30° apart. The two arrows and the red gap make a triangle.\nCut it down the middle into two right-angled halves. In each half, a 230 V arrow is the long side, H. Half the gap sits opposite the 15° angle, so it is O.\n1. Cover O in SOH: half the gap = sin 15° × 230.\n2. Half the gap = 0.259 × 230 = 59.6 V.\n3. Double it: gap = 2 × 59.6 = **119 V**.',
    state: { pair: true, code: 'Dyn11', code2: 'Yy0', controls: [] },
    foot: 'That 119 V drives the circulating current. Only the two transformers\' windings hold it back.' },

  { name: 'Now you: beside a Dyn1', mode: 'quiz', section: 6,
    task: 'Now you: T2 is a Dyn1 with the same ratio. Each gives 230 V from line to neutral. Their arrows sit 60° apart. What voltage is the gap?',
    state: { pair: true, code: 'Dyn11', code2: 'Dyn1', ask: 'gap', controls: [] },
    answer: { value: 230, unit: 'V', decimals: 0, slips: [
      { value: 119, why: 'That is the gap for arrows 30° apart. These sit 60° apart, so half the angle is 30°. Use sin 30°, which is 0.5.' },
      { value: 115, why: 'That is half the gap: sin 30° × 230. The triangle was split in two, so double it.' },
      { value: 0, why: 'That trusts the matching letters. Both are Dyn, but one arrow sits at 11 and the other at 1. So there is a gap.' },
      { value: 460, why: 'That adds the two 230 V arrows, as if they pointed opposite ways. They sit 60° apart. Halve the angle and use SOH.' },
    ] },
    hint: 'Half the angle is 30°. Half the gap = sin 30° × 230. Then double it.',
    why: '1. Halve the angle: 60° ÷ 2 = 30°.\n2. Half the gap = sin 30° × 230 = 0.5 × 230 = 115 V.\n3. Double it: gap = 2 × 115 = **230 V**.\nA full 230 V drives current round the loop.\nShortcut: two 230 V arrows 60° apart make a triangle with three 60° angles. So all three sides are 230 V.',
    foot: 'Both have the same ratio and size, so only the clock numbers differ.' },

  { name: 'Before you parallel', mode: 'synthesise', section: 6,
    text: 'Pick T2\'s code and watch the gap. The same clock number gives no gap and no circulating current. A different one gives a large current, with only the windings to hold it back. A Yd11 points at 11 too, so it shows no gap. The safe rule is still the same vector group.\n\nBefore you parallel two transformers, check:\n1. the same voltage ratio;\n2. the same vector group, with the same clock number;\n3. the same phase sequence, and matched impedance;\n4. the larger rating under 3 times the smaller.',
    read: 'The same clock number gives no gap and no circulating current. A different one gives a large current, with only the windings to hold it back. A Yd11 points at 11 too, so it shows no gap. The safe rule is still the same vector group.\n\nBefore you parallel two transformers, check:\n1. the same voltage ratio;\n2. the same vector group, with the same clock number;\n3. the same phase sequence, and matched impedance;\n4. the larger rating under 3 times the smaller.',
    state: { pair: true, code: 'Dyn11', code2: 'Dyn11', controls: ['code2'] },
    still: { code2: 'Yy0' },
    foot: 'The vector group is on each transformer\'s rating plate.' },

  { name: 'Which can share the busbar?', mode: 'quiz', section: 6,
    task: 'T1 is a Dyn11. Which second transformer can share its LV busbar?',
    // The question is about a second transformer, which is not drawn: nothing on the canvas is hidden.
    state: { code: 'Dyn11', ask: 'none', controls: [] },
    options: [
      { label: 'A Dyn11 with the same ratio', right: true, why: 'Right. Same ratio, same letters, same clock number. Their LV arrows sit together, so no current circulates.' },
      { label: 'A Dyn1 with the same ratio', why: 'The letters match, but the clock numbers do not. Its LV arrow sits at 1, 60° from T1\'s at 11. That leaves 230 V to drive current round the loop.' },
      { label: 'A Yy0 with the same ratio', why: 'Its LV arrow sits at 12, 30° from T1\'s at 11. That gap is 119 V. Only the windings hold back the current it drives.' },
      { label: 'A Dyn11 with another ratio', why: 'The clock numbers match, so the arrows point the same way. But another ratio gives another LV voltage. The difference still drives a circulating current.' },
    ],
    why: 'The ratio and the clock number must both match. Only **a Dyn11 with the same ratio** does.',
    foot: 'It would also need the same phase sequence and matched impedance.' },
];
