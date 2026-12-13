// canvas: protection
// Lesson i6, grading relays so the nearest trips first. The chain: a transformer feeds the 440 V board through
// the incomer, worked by relay B (set at 500 A); feeder 1's breaker, worked by relay A (set at 300 A), feeds a DB
// with two final circuits on MCBs. A fault just past the feeder breaker draws 3000 A; further out, 1000 A.
// The panel's worked example: A at TMS 0.1 trips in 0.3 s; B needs 0.7 s, 0.7 ÷ 3.84 = 0.18, so TMS 0.2: 0.77 s,
// a gap of 0.47 s; its now-you is A at TMS 0.2 (B then needs 0.3). The card's own questions use other values:
// A at TMS 0.15 (0.15 × 3 = 0.45 s); B read off the chart at 2000 A (about 1 s); A at TMS 0.05 (B needs
// 0.55 ÷ 3.84 = 0.14, so 0.15); and A turned up to 0.15 with B left at 0.2 (A 0.15 × 3 = 0.45 s, a gap of 0.32 s:
// the rule and the chart agree, and the panel's now-you, A at 0.2, does not answer it).
// Fixes after review (12 Dec): the Fault on buttons now set each point's current (canvas); step 7 says why the margin
// is needed (until A's breaker opens, the current still flows through B, so B keeps timing); steps 5 and 6 leave out
// the margin's verdict (verdict: false), as the margin is explained on step 7.
const LESSON = {
  source: 'xf',
  relays: { A: { pickup: 300, tms: 0.1 }, B: { pickup: 500, tms: 0.2 } },
  faults: { near: 3000, far: 1000 },
  why: ['Too close. A\'s breaker is still', 'opening when B\'s wait ends.', 'So both breakers could trip.'],
};
const STEPS = [
  { name: 'Only the nearest opens', mode: 'explore', section: 1,
    text: 'A fault on one final circuit. What should switch off? Just its MCB, so the other lamps stay lit.\n\nRelay A works the feeder breaker. Relay B works the incomer, above the board. Press Feeder to put the fault on the feeder cable. Both relays start to wait. A finishes first, so only the feeder breaker opens. The current stops, so B never finishes.',
    read: 'A fault on one final circuit. What should switch off? Just its MCB, so the other lamps stay lit.\n\nRelay A works the feeder breaker. Relay B works the incomer, above the board. With a fault on the feeder cable, both relays start to wait. A finishes first, so only the feeder breaker opens. The current stops, so B never finishes.',
    still: { fault: 'near' },
    state: { fault: 'final', controls: ['fault'] },
    foot: 'An incomer, one feeder and a board of MCBs: an example layout.' },

  { name: 'Bigger current, shorter wait', mode: 'explore', section: 2,
    text: 'How long does a relay wait? It depends on M, the [[multiple of setting]]. M = the fault current ÷ the relay\'s setting. Relay A is set at 300 A, so 3000 A gives M = 10.\n\nSlide M. The bigger M is, the shorter the wait. At M = 10, this curve waits 3 s.',
    read: 'How long does a relay wait? It depends on M, the [[multiple of setting]]. M = the fault current ÷ the relay\'s setting. Relay A is set at 300 A, so 3000 A gives M = 10.\n\nThe bigger M is, the shorter the wait. At M = 10, this curve waits 3 s.',
    state: { layout: 'none', tcc: 'M', mark10: true, controls: ['M'] },
    foot: 'The standard inverse curve at TMS 1, the most common kind. The 300 A setting is an example.' },

  { name: 'TMS sets the wait', mode: 'explore', section: 2,
    text: 'How do you make a relay wait less? Turn down its [[time multiplier setting]], or TMS. The rule: `time = TMS × time at TMS 1`.\n1. Relay A sees M = 10, so 3 s at TMS 1.\n2. Set TMS 0.1: time = 0.1 × 3.\n3. time = **0.3 s**.\nSlide the TMS. Every time on the curve is multiplied by it, so the whole curve moves.',
    read: 'How do you make a relay wait less? Turn down its [[time multiplier setting]], or TMS. The rule: `time = TMS × time at TMS 1`.\n1. Relay A sees M = 10, so 3 s at TMS 1.\n2. Set TMS 0.1: time = 0.1 × 3.\n3. time = **0.3 s**.\nEvery time on the curve is multiplied by the TMS, so the whole curve moves.',
    state: { layout: 'none', tcc: 'M', M: 10, tms: { A: 0.1 }, controls: ['tA'] },
    foot: 'The curve\'s own rule, in IEC 60255, is time = TMS × 0.14 ÷ (M^0.02 − 1). You rarely work it by hand.' },

  { name: 'Now you: TMS 0.15', mode: 'quiz', section: 2,
    task: 'Now you: relay A\'s TMS goes up to 0.15. It still sees 10 times its setting. How long does it wait?',
    answer: { value: 0.45, unit: 's', decimals: 2, slips: [
      { value: 3, why: 'That is the time at TMS 1. Multiply it by the TMS: 0.15 × 3.' },
      { value: 0.3, why: 'That is the time at TMS 0.1. The TMS is now 0.15, so A waits longer.' },
      { value: 20, why: 'That divides 3 by 0.15. The TMS multiplies the time: 0.15 × 3.' },
    ] },
    hint: 'Use time = TMS × time at TMS 1. At 10 times its setting, TMS 1 gives 3 s.',
    why: '1. At M = 10, TMS 1 gives 3 s.\n2. time = TMS × time at TMS 1 = 0.15 × 3.\n3. time = **0.45 s**.',
    state: { layout: 'none', tcc: 'M', M: 10, tms: { A: 0.15 }, ask: 'tM' },
    foot: 'TMS 0.15 is an example setting.' },

  { name: 'Both curves on one chart', mode: 'explore', section: 3,
    text: 'How do you compare two relays? Draw both curves on one chart, current across and time up. On these [[log-log axes]], each main grid line is ten times the last.\n\nThe red line is the fault current, 3000 A. Where it crosses a curve is that relay\'s trip time. Slide B\'s TMS. Its curve slides up and down, and keeps its shape.',
    read: 'How do you compare two relays? Draw both curves on one chart, current across and time up. On these [[log-log axes]], each main grid line is ten times the last.\n\nThe red line is the fault current, 3000 A. Where it crosses a curve is that relay\'s trip time. A relay\'s TMS slides its curve up and down, and the curve keeps its shape.',
    state: { fault: 'near', half: true, verdict: false, controls: ['tB'] },
    foot: 'On a log axis, halfway from 100 A to 1000 A is about 316 A, not 550 A.' },

  { name: 'Read B\'s time', mode: 'quiz', section: 3,
    task: 'Say the fault draws 2000 A. Follow the red line up to B\'s curve. About how long does B wait?',
    options: [
      { label: 'About 1 s', right: true, why: 'B\'s dot sits on the grid line marked 1. So B waits about 1 s.' },
      { label: 'About 0.1 s', why: 'That is one main grid line too low. B\'s dot sits on the line marked 1. Each line is ten times the one below it.' },
      { label: 'About 0.5 s', why: 'On a log axis, halfway from 0.1 to 1 is about 0.32, not 0.5. And B\'s dot is not between those lines. It sits on the line marked 1.' },
      { label: 'About 10 s', why: 'That is the top line of the chart. B\'s dot sits one main grid line lower, on the line marked 1.' },
    ],
    why: 'Follow the red line up to B\'s curve. The dot sits on the grid line marked 1, so B waits about **1 s**. A\'s dot sits lower, so A trips first.',
    state: { fault: 'near', I: 2000, verdict: false, ask: 'tB' },
    foot: '2000 A is an example fault current.' },

  { name: 'The grading margin', mode: 'explore', section: 4,
    text: 'How much later must B trip? At least the [[grading margin]], 0.4 s here. The rule: `B\'s time ≥ A\'s time + margin`. Why that much? After relay A finishes, its breaker takes a moment to open. Until then, the current still flows through B, so B keeps timing. B\'s timer can also run on a moment after the current stops. And relays have small errors.\n\nSlide B\'s TMS down to 0.1. The gap falls under 0.4 s, so B could trip too.',
    read: 'How much later must B trip? At least the [[grading margin]], 0.4 s here. The rule: `B\'s time ≥ A\'s time + margin`. Why that much? After relay A finishes, its breaker takes a moment to open. Until then, the current still flows through B, so B keeps timing. B\'s timer can also run on a moment after the current stops. And relays have small errors.\n\nWith B\'s TMS down at 0.1, the gap is only 0.08 s. That is under 0.4 s, so B could trip too.',
    still: { tB: 0.1 },
    state: { fault: 'near', tms: { A: 0.1, B: 0.2 }, controls: ['tB'] },
    foot: 'Between inverse-time relays, 0.3 to 0.4 s is a common margin.' },

  { name: 'Check at the biggest fault', mode: 'explore', section: 5,
    text: 'At which current do you check the gap? Both curves fall as the current rises, and the gap closes up. So grade at the biggest fault both relays see. That is a fault just past the feeder breaker, here 3000 A.\n\nSlide the fault current down, as for a fault further out. The gap grows.',
    read: 'At which current do you check the gap? Both curves fall as the current rises, and the gap closes up. So grade at the biggest fault both relays see. That is a fault just past the feeder breaker, here 3000 A.\n\nFurther out, the current is smaller. At 1000 A the gap grows to about 1.4 s.',
    still: { I: 1000 },
    state: { fault: 'near', controls: ['I'] },
    foot: 'Further out, the cable\'s impedance cuts the fault current, as with Zs.' },

  { name: 'Worked example: set B\'s TMS', mode: 'explore', section: 6,
    text: 'Set B to trip 0.4 s after A, at 3000 A.\n1. A\'s time: 0.1 × 3 = 0.3 s.\n2. Add the margin: B needs 0.3 + 0.4 = 0.7 s.\n3. B sees 3000 ÷ 500 = 6 times its setting. Its TMS 1 curve, or a table, gives 3.84 s.\n4. Turn the rule round: TMS = time needed ÷ time at TMS 1 = 0.7 ÷ 3.84 = 0.18.\n5. Round up, to keep the gap: TMS = **0.2**.\n6. Check: 0.2 × 3.84 = 0.77 s. The gap is 0.47 s.',
    state: { fault: 'near', tms: { A: 0.1, B: 0.2 }, controls: ['tB'] },
    foot: 'Say the relay sets its TMS in steps of 0.05. The 500 A setting and the 3000 A fault are examples.' },

  { name: 'Now you: A at TMS 0.05', mode: 'quiz', section: 6,
    task: 'Now you: relay A drops to TMS 0.05. The fault is still 3000 A, with a 0.4 s margin. Which TMS step does B need?',
    answer: { value: 0.15, unit: '', decimals: 2, slips: [
      { value: 0.14, why: 'That is 0.55 ÷ 3.84, before rounding. The relay sets in steps of 0.05. Round up to 0.15, to keep the gap.' },
      { value: 0.1, why: 'That rounds down. B would trip in 0.38 s, only 0.23 s after A. Round up, to 0.15.' },
      { value: 0.2, why: 'That is B\'s TMS when A is at 0.1. A now trips sooner, in 0.15 s, so B needs less.' },
      { value: 0.04, why: 'That is A\'s 0.15 s ÷ 3.84. B must wait A\'s time plus the 0.4 s margin: 0.55 s.' },
    ] },
    hint: 'B needs A\'s time plus 0.4 s. Then TMS = that time ÷ 3.84, rounded up to a step of 0.05.',
    why: '1. A\'s time: 0.05 × 3 = 0.15 s.\n2. B needs 0.15 + 0.4 = 0.55 s.\n3. TMS = 0.55 ÷ 3.84 = 0.14.\n4. Round up to the next step: TMS = **0.15**.\n5. Check: 0.15 × 3.84 = 0.58 s, a gap of 0.43 s.\nSet B\'s TMS to 0.15 to check it.',
    state: { fault: 'near', tms: { A: 0.05, B: 0.05 }, ask: 'tms', controls: ['tB'] },
    foot: 'B starts at TMS 0.05, like A. It sets in steps of 0.05.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'With A at TMS 0.1 and B at 0.2, they grade at 3000 A. Slide the fault current down from 3000 A. The gap only grows.\n\nNow try B at 0.15. At 3000 A the gap falls under the margin. That is why you round up.',
    read: 'With A at TMS 0.1 and B at 0.2, they grade at 3000 A. At smaller currents the gap only grows.\n\nWith B at 0.15, the gap at 3000 A falls to 0.28 s, under the margin. That is why you round up.',
    still: { tB: 0.15 },
    state: { fault: 'near', tms: { A: 0.1, B: 0.2 }, controls: ['I', 'tB'] },
    foot: 'A real study checks every device in the chain, for faults at many points.' },

  { name: 'Last one: A changed alone', mode: 'quiz', section: 6,
    task: 'B is graded at TMS 0.2, with A at 0.1. A is turned up to 0.15, and B left alone. What happens at 3000 A?',
    options: [
      { label: 'The gap shrinks: B could trip too', right: true, why: 'A now waits 0.15 × 3 = 0.45 s, closer behind B\'s 0.77 s. The gap is 0.32 s, under the 0.4 s margin.' },
      { label: 'Nothing: B was already set right', why: 'B was set for A at TMS 0.1. Raising A moves its curve up, towards B. So the gap shrinks, and B must be set again.' },
      { label: 'B now trips before A', why: 'A, at 0.45 s, still beats B at 0.77 s. So the feeder breaker still opens first. But the gap is too small to be sure B waits.' },
      { label: 'The gap grows: they grade better', why: 'Relay A now waits longer. Its curve moves up towards B\'s. So the space between them shrinks.' },
    ],
    why: 'A now trips in 0.45 s, B in 0.77 s. The gap is only **0.32 s**, under the 0.4 s margin. Change one relay, and reset the one above. Set A\'s TMS to 0.15 to see it.',
    state: { fault: 'near', tms: { A: 0.1, B: 0.2 }, ask: 'gap', controls: ['tA'] },
    foot: 'Both relays use the standard inverse curve, with a 0.4 s margin.' },
];
