// canvas: protection
// Lesson i5, Protection and discrimination, on the protection canvas's 'chain' layout: G1 and G2 onto a 440 V board
// (a general example) through the incomer, worked by relay B (2000/1 CT, set at 1 A); feeder 1 through its breaker,
// worked by relay A (400/1 CT, set at 1 A); both at time multiplier 1, as the lesson's worked example. Feeder 2 is a
// plain breaker. The panel works 8000 A (20 and 4 times setting) and its now-you, 4000 A (10 and 2 times). The card's
// own questions use other figures, named as examples: 6000 A near the feeder breaker (15 A and 3 A), 1500 A further
// down (B gets 0.75 A and never starts), the earth-fault feeder at the practice's 11 kV figures (60 A leaking: 0.15 A,
// 1.5 times), and crossed settings (B at 0.1: at 6000 A B waits 0.63 s, A 2.52 s, so the incomer trips first and the
// whole board loses supply). The time axis runs 0.1 s to 100 s so the TMS 1 curves fit. Steps that would show two
// finite trip times with no question open plot relay A's curve alone or use the multiples chart, so the chart never
// shows the next lesson's grading margin.
// Fixes after review (12 Dec): the earth-fault question asks at its own leak, 80 A (0.2 A, 2 times), so step 9's
// picture (the practice's 60 A) no longer answers it; the crossed-settings why works both waits (B: 6.3 s × 0.1 =
// 0.63 s; A: 2.52 s); step 4's footnote says the time multiplier multiplies every wait; no source is narrated; the
// stills that set a fault are gone (the steps open with it), so the read-through keeps each step's read words.
const LESSON = {
  kV: 0.44, source: 'gens',
  relays: { A: { ct: 400, set: 1, tms: 1 }, B: { ct: 2000, set: 1, tms: 1 } },
  faults: { near: 6000, far: 1500 },
  axes: { I: [100, 10000], t: [0.1, 100] },
};
const STEPS = [
  { name: 'A fault on feeder 1', mode: 'explore', section: 1,
    text: 'Which breaker should open for a fault on feeder 1? The fault current flows from the generators, through the incomer, then through feeder 1\'s breaker. Only feeder 1\'s breaker needs to open. Then only feeder 1 loses supply.\n\nThe rule: only the device nearest the fault should trip. You know it as discrimination. Click the other fault points too.',
    read: 'Which breaker should open for a fault on feeder 1? The fault current flows from the generators, through the incomer, then through feeder 1\'s breaker. Only feeder 1\'s breaker needs to open. Then only feeder 1 loses supply.\n\nThe rule: only the device nearest the fault should trip. You know it as discrimination.',
    state: { fault: 'near', plot: ['A'], controls: ['fault'] },
    foot: 'The chart is relay A\'s time-current curve, like an MCB\'s in BS 7671. The fault currents are example values.' },

  { name: 'How a relay sees the current', mode: 'explore', section: 2,
    text: 'How does a big breaker know there is a fault? A separate box, a protection relay, trips it. The relay reads a small copy of the current from a current transformer, or CT. Each relay here is set at 1 A. Above its setting, it starts a wait.\n\nSay the fault draws 6000 A. Relay A, on feeder 1, has a 400/1 CT: 6000 ÷ 400 = 15 A. Relay B, on the incomer, has a 2000/1 CT: 6000 ÷ 2000 = 3 A. Both are over 1 A, so both start their wait.',
    state: { fault: 'near', ratios: true, relays: 'values', plot: ['A'] },
    foot: 'Never open a CT\'s secondary while its line is live. Short it first, with its test links.' },

  { name: 'What does relay B do?', mode: 'quiz', section: 2,
    task: 'Both relays start their wait. Relay A finishes first and opens feeder 1\'s breaker. What does relay B do?',
    options: [
      { label: 'Nothing: the current stops before its wait ends', right: true, why: 'Right. Feeder 1\'s breaker opens and the fault current stops. So B\'s wait never runs out, and it does nothing.' },
      { label: 'It trips the incomer when its wait runs out', why: 'A relay trips only if the current is still there when its wait runs out. Feeder 1\'s breaker has already stopped it. So B has nothing to trip on.' },
      { label: 'It never starts, as it cannot see the fault', why: 'The same 6000 A flows through the incomer. Its CT gives relay B 3 A, over its 1 A setting. So B does start its wait.' },
      { label: 'It trips at once, as the biggest breaker', why: 'Size does not decide it. Each relay waits, and the nearest finishes first. B sits nearer the source, so it waits longer.' },
    ],
    why: 'A finishes first and opens feeder 1\'s breaker. The current stops, so **B never finishes**. Only feeder 1 loses supply.',
    state: { fault: 'near', ratios: true, relays: 'values', plot: ['A'], ask: 'first' },
    foot: 'The bars under A and B show each relay\'s wait as it runs.' },

  { name: 'The IDMT curve', mode: 'explore', section: 3,
    text: 'How long does a relay wait? The rule: the bigger the current, the shorter the wait. That is the I in [[IDMT]], inverse definite minimum time. Why inverse? A small overload can safely run a while. A big fault does damage fast, so it must go fast.\n\nThe relay works on the multiple of setting: its current ÷ its setting. Slide the multiple. At ten times setting, it trips in 3 s.',
    read: 'How long does a relay wait? The rule: the bigger the current, the shorter the wait. That is the I in [[IDMT]], inverse definite minimum time. Why inverse? A small overload can safely run a while. A big fault does damage fast, so it must go fast.\n\nThe relay works on the multiple of setting: its current ÷ its setting. At ten times setting, it trips in 3 s.',
    state: { layout: 'none', panel: 'tcc', tcc: 'M', relay: 'A', mark10: true, M: 3, controls: ['M'] },
    foot: 'The standard inverse curve, with the time multiplier, TMS, at 1. The TMS multiplies every wait: at 0.1, each wait is a tenth.' },

  { name: 'Twenty times', mode: 'quiz', section: 3,
    task: 'Relay A now sees 20 times its setting. How long does it wait?',
    options: [
      { label: 'Under 3 s: a bigger multiple trips sooner', right: true, why: 'Right. 20 times is past the 3 s point at 10 times, so the wait is shorter.' },
      { label: 'Over 3 s: a bigger multiple takes longer', why: 'That reads the curve the wrong way round. It is inverse: more current, less wait. A big fault does damage fast, so it must go fast.' },
      { label: 'Exactly 1.5 s: twice the multiple, half the wait', why: 'The wait does shrink, but not in step with the multiple. The curve flattens as the current grows. So doubling the multiple cuts the wait by much less than half.' },
      { label: 'Exactly 3 s: the wait is set and fixed', why: 'A fixed wait would not depend on the current. An IDMT relay\'s wait does. Past 10 times setting, it is shorter than 3 s.' },
    ],
    why: 'The curve is inverse: the bigger the multiple, the shorter the wait. 20 times is past the 3 s point at 10 times. So it waits **under 3 s**.',
    state: { layout: 'none', panel: 'tcc', tcc: 'M', relay: 'A', mark10: true, M: 20, ask: 'tM' },
    foot: 'The standard inverse curve, with the time multiplier at 1.' },

  { name: 'A floor', mode: 'explore', section: 3,
    text: 'The curve also levels off for very big currents. That is the definite minimum time: a floor the wait never drops below. Slide the multiple right, and the wait stops falling.',
    read: 'The curve also levels off for very big currents. That is the definite minimum time: a floor the wait never drops below.',
    still: { M: 50 },
    state: { layout: 'none', panel: 'tcc', tcc: 'M', relay: 'A', mark10: true, floor: true, M: 12, controls: ['M'] },
    foot: 'The floor is drawn as a shape only, with no figure of its own.' },

  { name: 'Worked example: which trips first?', mode: 'explore', section: 4,
    text: 'Say a fault on feeder 1 draws 8000 A. Which breaker opens first?\n1. Find A\'s current: 8000 ÷ 400 = 20 A, so 20 times setting.\n2. Find B\'s: 8000 ÷ 2000 = 4 A, so 4 times.\n3. Compare with the 3 s point at 10 times. A waits under 3 s, B over.\nSo feeder 1\'s breaker opens first. Slide to 4 to see B\'s wait.',
    read: 'Say a fault on feeder 1 draws 8000 A. Which breaker opens first?\n1. Find A\'s current: 8000 ÷ 400 = 20 A, so 20 times setting.\n2. Find B\'s: 8000 ÷ 2000 = 4 A, so 4 times.\n3. Compare with the 3 s point at 10 times. A waits under 3 s, B over.\nSo feeder 1\'s breaker opens first.',
    state: { fault: 'near', I: 8000, ratios: true, relays: 'values', tcc: 'M', relay: 'A', mark10: true, M: 20, controls: ['M'] },
    foot: 'Both relays are set at 1 A, with the time multiplier at 1, so one curve serves both.' },

  { name: 'Further down the feeder', mode: 'quiz', section: 4,
    task: 'A fault further down feeder 1 draws 1500 A. Which breaker opens?',
    options: [
      { label: 'Feeder 1\'s: relay B never starts', right: true, why: 'Right. Relay B gets 1500 ÷ 2000 = 0.75 A, under its 1 A setting. So only relay A starts its wait.' },
      { label: 'The incomer\'s: small faults trip it', why: 'Relay B gets 1500 ÷ 2000 = 0.75 A. That is under its 1 A setting, so it never starts its wait. Only relay A starts.' },
      { label: 'Neither: 1500 A is too small', why: 'Relay A gets 1500 ÷ 400 = 3.75 A, over its 1 A setting. So it starts its wait and trips. A smaller fault just takes longer.' },
      { label: 'Both, at the same moment', why: 'Both breakers carry 1500 A, but their relays get different copies. Relay A gets 3.75 A and starts. Relay B gets 0.75 A, under its setting, so it never starts.' },
    ],
    why: '1. Relay A gets 1500 ÷ 400 = 3.75 A, over its 1 A setting.\n2. Relay B gets 1500 ÷ 2000 = 0.75 A, under it, so it never starts.\nSo **feeder 1\'s breaker** opens.',
    state: { fault: 'far', ratios: true, ask: 'first' },
    foot: '1500 A is an example value.' },

  { name: 'An earth leak', mode: 'explore', section: 5,
    text: 'What if a fault leaks to earth through a high resistance? Its current can be less than full load. The relays so far, the phase relays, are set above full load, so they may never start.\n\nAn earth-fault relay adds up the three line currents. On three wires, what goes out on one line comes back on the others. So load current sums to zero. Leaking current comes back through the earth, so the sum is no longer zero. It works like an RCD.',
    state: { layout: 'none', panel: 'ef', controls: ['leak'] },
    foot: 'An 11 kV three-wire feeder: 300 A full load and three 400/1 CTs, as an example.' },

  { name: 'Now you: the earth-fault relay', mode: 'quiz', section: 5,
    task: '80 A leaks to earth. The CTs are 400/1, and the earth-fault relay is set at 0.1 A. What multiple of its setting does it see?',
    answer: { value: 2, unit: '', decimals: 1, slips: [
      { value: 0.2, why: 'That is the relay\'s current in amps. Now divide it by the 0.1 A setting.' },
      { value: 800, why: 'That divides the line\'s 80 A by the setting. The relay only gets the CT\'s copy: 80 ÷ 400 = 0.2 A. Divide that by 0.1.' },
      { value: 0.95, why: 'That is the phase relay\'s current, 380 ÷ 400. The earth-fault relay sees only the 80 A that leaks: 80 ÷ 400 = 0.2 A.' },
      { value: 0.02, why: 'That multiplies by the setting. Divide by it instead: 0.2 ÷ 0.1.' },
    ] },
    hint: 'First its current: 80 ÷ 400. Then divide by its 0.1 A setting.',
    why: '1. Find the relay\'s current: 80 ÷ 400 = 0.2 A.\n2. Find its multiple: 0.2 ÷ 0.1 = **2 times** setting.\nSo it starts its wait, then trips. The phase relays get at most 380 ÷ 400 = 0.95 A, under 1 A.',
    state: { layout: 'none', panel: 'ef', leakA: 80, ask: 'ef' },
    foot: '80 A leaking through a high resistance is an example value.' },

  { name: 'A zone of its own', mode: 'synthesise', section: 6,
    text: 'Can a relay trip with no added wait? Yes, if it only sees faults in its own [[zone]]. A CT on each side of G1 measures the current in and the current out. A relay compares the two.\n\nFor a fault inside G1, they differ, so [[differential protection]] opens G1\'s breaker at once. Outside, in equals out, so it does nothing. Click each fault point to try it.',
    read: 'Can a relay trip with no added wait? Yes, if it only sees faults in its own [[zone]]. A CT on each side of G1 measures the current in and the current out. A relay compares the two.\n\nFor a fault inside G1, they differ, so [[differential protection]] opens G1\'s breaker at once. Outside, in equals out, so it does nothing.',
    state: { diff: true, fault: 'gen', plot: ['A'], controls: ['fault'] },
    foot: 'Current in must equal current out, by Kirchhoff\'s current law.' },

  { name: 'Last one: crossed settings', mode: 'quiz', section: 4,
    task: 'B\'s time multiplier is now 0.1. A 6000 A fault hits feeder 1. Which breaker opens first?',
    options: [
      { label: 'The incomer: the board loses supply', right: true, why: 'Right. B now waits 0.63 s and A 2.52 s. So B\'s wait runs out first, and the incomer opens.' },
      { label: 'Feeder 1\'s: the nearest always wins', why: 'Only when the settings are right. With B\'s time multiplier so low, its wait at 6000 A is the shorter. The nearest breaker wins only if its wait is the shortest.' },
      { label: 'Both, at the same moment', why: 'The two waits are not the same. The first relay to finish opens its breaker, and the current stops. Then the other never finishes.' },
    ],
    why: '1. B gets 6000 ÷ 2000 = 3 A, 3 times setting: 6.3 s at TMS 1.\n2. At TMS 0.1: 6.3 × 0.1 = 0.63 s.\n3. A gets 15 times setting. It waits 2.52 s.\nB is quicker: **the incomer trips first**.',
    state: { fault: 'near', tms: { A: 1, B: 0.1 }, ask: 'first' },
    foot: 'A time multiplier of 0.1 on relay B is an example of a wrong setting.' },
];
