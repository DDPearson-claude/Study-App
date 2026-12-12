// canvas: loop
// Lesson i1, Charge and current: the live loop with a 12 V 24 W lamp. The supply stops at 12 V, the lamp's
// rating, so the lamp is never run past it (the fact-check's note); at 12 V it draws 24 ÷ 12 = 2 A.
const LESSON = { V: { min: 0, max: 12, step: 0.5, value: 12 } };
const STEPS = [
  { name: 'Full of charge', mode: 'explore', section: 1,
    text: 'What actually moves in a wire? The dots are its [[free electrons]], and the wire is full of them before you switch on.\n\nClose the switch. No new ones come in. Every dot just starts to drift, all round the loop at once.',
    read: 'What actually moves in a wire? The dots are its free electrons, and the wire is full of them before you switch on. Switching on adds no new ones. It sets every one drifting, all round the loop at once.',
    still: { sw: true },
    state: { V: 12, load: 'lamp', meter: 'none', switch: 'open', controls: ['switch'] },
    foot: 'Each electron carries just 1.6 × 10⁻¹⁹ C, so one coulomb is about 6.25 × 10¹⁸ electrons.' },

  { name: 'Count the charge', mode: 'explore', section: 2,
    text: 'How much is flowing? Charge is counted in [[coulombs]], C. Stand at one point and count the coulombs passing it each second. That rate is the [[current]], in amps: one amp is one coulomb a second.\n\nTurn the supply up. The dots drift faster and the counter climbs faster, but the wire holds no more of them. Open the switch and they stop.',
    read: 'How much is flowing? Charge is counted in coulombs, C. Stand at one point and count the coulombs passing it each second. That rate is the current, in amps: one amp is one coulomb a second. A higher supply makes the dots drift faster and the counter climb faster, but the wire holds no more of them. With the switch open they stop.',
    state: { V: 3, load: 'lamp', meter: 'ammeter', counter: true, switch: 'closed', controls: ['V', 'switch'] },
    foot: 'The counter starts again from 0 whenever the current changes.' },

  { name: 'Ten seconds at 2 A', mode: 'quiz', section: 2,
    task: 'The ammeter reads 2 A. How much charge passes the counter in 10 seconds?',
    state: { V: 12, load: 'lamp', meter: 'ammeter', counter: true, time: 10, ask: 'Q', controls: [] },
    answer: { value: 20, unit: 'C', decimals: 0, slips: [
      { value: 2, why: '2 C is what passes in one second. The counter keeps adding 2 C every second, so after 10 s it holds ten lots of 2 C.' },
      { value: 5, why: 'That divides 10 by 2. More current and more time both mean more charge, so the two multiply.' },
      { value: 120, why: 'That multiplies by the supply\'s 12 V as well. The count only needs how much charge passes each second, and for how long.' }] },
    hint: 'Every amp adds one coulomb each second. How many coulombs is 2 A worth after 10 seconds?',
    why: '2 A means 2 C pass every second. In 10 s that is 10 × 2 = 20 C.',
    foot: 'A 12 V 24 W lamp draws 24 ÷ 12 = 2 A at its rating.' },

  { name: 'The rule: Q = It', mode: 'explore', section: 3,
    text: 'The rule to remember: `Q = It`. Charge equals current times time: Q in coulombs, I in amps, t in seconds.\n\nIn its triangle, Q sits on top, with I and t side by side below. Cover the one you want. Side by side means multiply. One over the other means divide.',
    state: { V: 12, load: 'lamp', meter: 'ammeter', counter: true, triangle: 'QIt', controls: ['V'] },
    foot: 'It is just the counter\'s sum: an amp is a coulomb each second, so amps times seconds gives coulombs.' },

  { name: 'Charge a battery', mode: 'explore', section: 4,
    text: 'How much charge does a charger push into a battery at 2 A for 30 minutes?\n1. Turn the time into seconds: `t = 30 × 60 = 1800 s`.\n2. Cover Q: I and t side by side, so `Q = I × t`.\n3. Put in the numbers: `Q = 2 × 1800`.\n4. Multiply: **Q = 3600 C**.',
    state: { V: 12, load: 'lamp', meter: 'ammeter', counter: true, triangle: 'QIt', cover: 'Q', controls: [] },
    foot: '2 A for half an hour is one amp-hour, the Ah on a battery\'s label.' },

  { name: 'Five minutes at 2 A', mode: 'quiz', section: 4,
    task: 'Now you. The lamp draws 2 A for 5 minutes. How much charge passes the counter?',
    state: { V: 12, load: 'lamp', meter: 'ammeter', counter: true, time: 300, ask: 'Q', triangle: 'QIt', cover: 'Q', controls: [] },
    answer: { value: 600, unit: 'C', decimals: 0, slips: [
      { value: 10, why: 'That leaves the time in minutes: 2 × 5 = 10. An amp is a coulomb each second, so turn the time into seconds first: 5 × 60 = 300 s.' },
      { value: 150, why: 'That divides 300 s by 2 A. Cover Q on the triangle: I and t sit side by side, so multiply.' }] },
    hint: 'Turn the minutes into seconds first. Then cover Q: I and t sit side by side, so multiply.',
    why: '1. Turn the time into seconds: `t = 5 × 60 = 300 s`.\n2. Cover Q: I and t side by side, so `Q = I × t`.\n3. Put in the numbers: `Q = 2 × 300`.\n4. Multiply: **Q = 600 C**.',
    foot: 'Minutes × 60 gives seconds; hours × 3600.' },

  { name: 'Two directions', mode: 'explore', section: 5,
    text: 'Which way does current flow? [[Conventional current]] runs the way positive charge would: out of the + terminal, round the loop and back into −.\n\nThe electrons are negative, so they drift the other way, from − round to +. It is one and the same current, so do your working in conventional current.',
    state: { V: 12, load: 'lamp', meter: 'ammeter', flow: 'both', controls: ['V'] },
    foot: 'This is DC, so the dots drift one way; on AC, such as the mains, they swap back and forth.' },

  { name: 'In and out', mode: 'quiz', section: 5,
    task: 'One ammeter sits before the lamp and one after it. How does the one after the lamp compare?',
    state: { V: 12, load: 'lamp', meter: 'ammeters', flow: 'both', ask: 'I', controls: [] },
    options: [
      { label: 'It reads the same', right: true, why: 'Charge cannot pile up in the lamp, so every coulomb that goes in comes out the other side.' },
      { label: 'It reads less: the lamp uses some current up', why: 'The lamp uses energy, not current. Charge cannot pile up inside it, so every coulomb pushed in pushes one out the other side. Both meters count the same coulombs each second.' },
      { label: 'It reads more: the lamp adds to the flow', why: 'Nothing in the lamp makes new charge. The coulombs that come out are the ones that went in, so the count each second is the same on both sides.' }],
    why: 'Round a single loop the current is the same at every point. The lamp takes energy from the charges, not the charges themselves.',
    foot: 'An RCD relies on this: any difference between line and neutral is current that has found another path.' },

  { name: 'Not used up', mode: 'synthesise', section: 6,
    text: 'Put it together. The dots drift round, the counter adds up coulombs by `Q = It`, and both ammeters always agree.\n\nTurn the supply down, or open the switch: both readings change together. What the lamp takes is **energy**: the drifting electrons bump into its metal and pass energy to it.',
    read: 'Put it together. The dots drift round, the counter adds up coulombs by Q = It, and both ammeters always agree, at any supply and with the switch open too. What the lamp takes is energy: the drifting electrons bump into its metal and pass energy to it.',
    state: { V: 12, load: 'lamp', meter: 'ammeters', flow: 'both', counter: true, switch: 'closed', controls: ['V', 'switch'] },
    foot: 'The dots are far fewer than real free electrons, and their speed is chosen to be easy to watch.' },

  { name: 'The far side', mode: 'quiz', section: 6,
    task: 'Both ammeters read 2 A. How much charge passes the counter on the bottom wire in 30 seconds?',
    state: { V: 12, load: 'lamp', meter: 'ammeters', counter: true, time: 30, ask: 'Q', triangle: 'QIt', cover: 'Q', controls: [] },
    options: [
      { label: '60 C', right: true, why: '2 C every second for 30 s, and the bottom wire carries the same 2 A as everywhere else.' },
      { label: 'Less than 60 C: the lamp keeps some charge', why: 'The lamp keeps no charge. Every coulomb that goes in comes out, so the bottom wire carries the same 2 A as the rest of the loop.' },
      { label: '15 C', why: 'That divides 30 by 2. Cover Q on the triangle: I and t sit side by side, so multiply.' },
      { label: '2 C', why: '2 C is what passes in one second. Over 30 seconds, thirty lots of 2 C pass.' }],
    why: 'The current is the same all round the loop, so the bottom wire carries 2 A too. Cover Q: `Q = I × t = 2 × 30 = 60 C`.',
    foot: 'The bottom wire is the return path, back into the battery\'s − terminal.' },
];
