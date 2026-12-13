// canvas: protection
// Lesson i4, Switchgear and arcs, on the protection canvas: the 'board' layout (G1 and G2, 20 MVA each, every breaker
// rated 50 kA, on a 440 V board, as the practice's example) and the 'arc' panel (one breaker opened up, 50 Hz).
// The generators alone feed the board (the lesson gives no transformer fault level), so the 11 kV worked example
// stays in the panel's words. The panel works 250 MVA at 11 kV (13.1 kA) and its now-you, 30 MVA at 440 V (39.4 kA).
// The card's own questions use other figures: a hot gap at the 30 ms zero (out at 40 ms), and two 20 MVA sets in
// parallel (20 + 20 = 40 MVA, 40 ÷ 0.762 = 52.5 kA, over the 50 kA tags). Fault levels add is taught first; product
// over sum is shown once, in a footnote. DC breaking is kept in words.
// Fixes after review (12 Dec): the 20 MVA is each set's fault level at the board, never its size; the DC footnote says
// why (no current zero, so its arc is harder to put out); steps 1 and 6 open with the fault already on, so no still
// presses a fault button; the read-through's stills press Open, which the canvas draws finished at once.
const LESSON = {
  kV: 0.44, f: 50,
  sources: [{ id: 'G1', MVA: 20, cap: 50 }, { id: 'G2', MVA: 20, cap: 50 }],
  feeders: [50, 50],
};
// For the still guide only: press Open, and wait until the arc is out and the trace done (with no motion, at once).
function openStill() {
  return function () {
    var btn = Array.prototype.find.call(document.querySelectorAll('button'), function (b) { return b.offsetParent !== null && b.textContent.trim() === 'Open'; });
    if (btn) btn.click();
    return new Promise(function (done) {
      var t0 = Date.now();
      (function wait() {
        var out = Array.prototype.some.call(document.querySelectorAll('#scene text'), function (x) { return x.textContent === 'arc out'; });
        if ((out && Date.now() - t0 > 600) || Date.now() - t0 > 15000) done(); else setTimeout(wait, 200);
      })();
    });
  };
}
const STEPS = [
  { name: 'Open the breaker', mode: 'explore', section: 1,
    text: 'What happens when a breaker opens on a fault? You have seen the spark when a plug is pulled out under load. This is the same, far bigger.\n\nA fault is on the board. Press Open. The contacts part, but the current carries on through an [[arc]].',
    read: 'What happens when a breaker opens on a fault? You have seen the spark when a plug is pulled out under load. This is the same, far bigger.\n\nA fault is on the board, and the breaker opens. The contacts part, but the current carries on through an [[arc]].',
    still: openStill(),
    state: { layout: 'board', panel: 'arc', sources: ['G1', 'G2'], medium: 'air', fault: 'board', controls: ['fault', 'open'] },
    foot: 'A low-voltage main switchboard\'s incomer is often an air circuit breaker, or ACB.' },

  { name: 'Why the current flows on', mode: 'explore', section: 1,
    text: 'Just after the contacts part, the gap is tiny. The voltage across it makes a very strong electric field. The field tears electrons off the gas atoms. Gas with free electrons conducts.\n\nThe generators and cables have inductance. Like any coil, they fight a sudden change in current. So the current flows on, through the arc.',
    state: { layout: 'none', panel: 'arc', medium: 'air', t: 26 },
    foot: 'In a high-voltage breaker, the arc\'s core can reach 20 000 K to 25 000 K, about 20 000 °C and more.' },

  { name: 'A zero every 10 ms', mode: 'explore', section: 2,
    text: 'When can a breaker stop the arc? AC flows one way, then the other. So it passes through zero twice a cycle. At 50 Hz a cycle takes 20 ms, so a [[current zero]] comes every 10 ms.\n\nPress Open. At a zero, no current heats the arc. The gap cools, and the arc goes out. If the gap is still hot, the arc runs on to the next zero.',
    read: 'When can a breaker stop the arc? AC flows one way, then the other. So it passes through zero twice a cycle. At 50 Hz a cycle takes 20 ms, so a [[current zero]] comes every 10 ms.\n\nAt a zero, no current heats the arc. The gap cools, and the arc goes out. If the gap is still hot, the arc runs on to the next zero.',
    still: openStill(),
    state: { layout: 'none', panel: 'arc', medium: 'air', zeros: true, controls: ['open'] },
    foot: 'Many ships run at 60 Hz. There a zero comes every 8.3 ms.' },

  { name: 'Still hot', mode: 'quiz', section: 2,
    task: 'The contacts part at 21.5 ms. This time the gap is still hot at the first zero after that. When does the arc go out?',
    answer: { value: 40, unit: 'ms', decimals: 0, slips: [
      { value: 30, why: 'That is the first zero after the contacts part. Here the gap is still hot there, so it still conducts. The current flows on to the next zero.' },
      { value: 31.5, why: 'That adds 10 ms to the moment the contacts part. But the arc can only go out at a current zero. The zeros fall at 10, 20, 30 and 40 ms.' },
      { value: 21.5, why: 'That is when the contacts part. The current does not stop there. It flows on through the arc, to a current zero.' },
    ] },
    hint: 'The zeros fall every 10 ms: 10, 20, 30, 40 ms. Find the first one after 21.5 ms. The gap is still hot there.',
    why: '1. Find the first zero after 21.5 ms: 30 ms.\n2. The gap is still hot there, so it still conducts.\n3. The current flows on to the next zero, 10 ms later: **40 ms**.\nSo a breaker\'s real job is to cool the gap fast.',
    state: { layout: 'none', panel: 'arc', medium: 'air', opened: true, hot: true, ask: 'zero' },
    foot: 'DC never passes through zero, so its arc is harder to put out. On DC, read the breaker\'s DC rating.' },

  { name: 'Air, vacuum or SF6', mode: 'explore', section: 3,
    text: 'How does a breaker cool the gap? It depends on what fills it. Pick each one, and press Open.\n\nIn air, a magnetic field drives the arc up into an [[arc chute]]. The chute stretches and cools it. In a vacuum, the arc burns in metal vapour, which stops at a zero. SF6 gas insulates very well, so the gap soon insulates again.',
    read: 'How does a breaker cool the gap? It depends on what fills it.\n\nIn air, a magnetic field drives the arc up into an [[arc chute]]. The chute stretches and cools it. In a vacuum, the arc burns in metal vapour, which stops at a zero. SF6 gas insulates very well, so the gap soon insulates again.',
    still: openStill(),
    state: { layout: 'none', panel: 'arc', medium: 'air', controls: ['medium', 'open'] },
    foot: 'SF6 is man-made, and its leaks are a worry for the environment.' },

  { name: 'Breaking capacity', mode: 'explore', section: 4,
    text: 'How big a fault can a breaker clear? Its [[breaking capacity]] is the biggest prospective current it can break. Each tag shows one, in kA.\n\nThe rule: breaking capacity must be at least the fault current there. You use it already when you pick a 6 kA MCB.',
    state: { layout: 'board', panel: 'none', sources: ['G1', 'G2'], fault: 'board', controls: ['fault'] },
    foot: 'Prospective current is the PFC you measure at a board: the current through a perfect short.' },

  { name: 'Worked example: one set', mode: 'explore', section: 5,
    text: 'G1 gives the board a fault level of 20 MVA. Can its 50 kA breakers clear a fault?\n1. Write the rule: `I = S ÷ (√3 × VL)`.\n2. Put in MVA and kV: I = 20 ÷ (1.732 × 0.44).\n3. Multiply out the bottom: I = 20 ÷ 0.762.\n4. Divide: I = **26.2 kA**.\nThat is under 50 kA, so they can.',
    state: { layout: 'board', panel: 'none', sources: ['G1', 'G2'], fault: 'board', work: true },
    foot: 'The shortcut: MVA ÷ (√3 × kV) gives kA. At 440 V, each MVA is about 1.31 kA.' },

  { name: 'Now you: two sets', mode: 'quiz', section: 5,
    task: 'Now G2, an identical set, runs in parallel. It also gives the board 20 MVA of fault level. Fault levels from sources on one board add. What fault current can flow at the board?',
    answer: { value: 52.5, unit: 'kA', decimals: 1, slips: [
      { value: 26.2, why: 'That is one set alone. Both sets feed the fault, so their fault levels add: 20 + 20 = 40 MVA. Work the current from 40 MVA.' },
      { value: 40, why: 'That is the fault level in MVA, not the current. Turn it into kA: I = 40 ÷ (1.732 × 0.44).' },
      { value: 90.9, why: 'That leaves out the √3, or uses the voltage to neutral. Divide by √3 times the voltage between lines: 1.732 × 0.44 = 0.762.' },
      { value: 0.0525, why: 'That puts the voltage in volts. Put MVA with kV, so 0.44 kV. Then the answer comes out in kA.' },
    ] },
    hint: 'Add the fault levels first: S = 20 + 20 = 40 MVA. Then I = S ÷ (√3 × VL).',
    why: '1. Add the fault levels: S = 20 + 20 = 40 MVA.\n2. Put it in the rule: I = 40 ÷ (1.732 × 0.44).\n3. Multiply out the bottom: I = 40 ÷ 0.762.\n4. Divide: I = **52.5 kA**.',
    state: { layout: 'board', panel: 'none', sources: ['G1', 'G2'], G2: true, fault: 'board', work: true, ask: 'kA' },
    foot: 'Adding is close when the sets make up most of the impedance to the fault.' },

  { name: 'Two sets in parallel', mode: 'synthesise', section: 5,
    text: 'Click G2\'s switch to take it in and out. Both sets feed a fault, so the fault levels add: 40 MVA gives 52.5 kA. The 50 kA tags turn red. Those breakers cannot clear it, and could fail badly.\n\nSo do the check with the most sources that can run together.',
    read: 'With G2 in parallel, both sets feed a fault, so the fault levels add: 40 MVA gives 52.5 kA. The 50 kA tags turn red. Those breakers cannot clear it, and could fail badly.\n\nSo do the check with the most sources that can run together.',
    state: { layout: 'board', panel: 'none', sources: ['G1', 'G2'], G2: true, fault: 'board', work: true, controls: ['G2'] },
    foot: 'Product over sum gives the same: two equal sets halve the impedance, Z × Z ÷ (Z + Z) = Z ÷ 2.' },

  { name: 'Last one: the new breakers', mode: 'quiz', section: 5,
    task: 'Both sets can run together, so the 50 kA breakers must go. What must the new ones have?',
    options: [
      { label: 'A breaking capacity of at least 52.5 kA', right: true, why: 'Right. The breaking capacity must cover the fault current with both sets running: 52.5 kA.' },
      { label: 'A rated current of at least 52.5 kA', why: 'Rated current is what a breaker carries all day. Breaking capacity is the biggest fault it can clear. A 32 A MCB may be rated to break 6 kA.' },
      { label: 'A breaking capacity of at least 26.2 kA', why: 'That is one set alone. Both sets can run in parallel, so check with both. Their fault levels add to 40 MVA, which is 52.5 kA.' },
      { label: 'A breaking capacity of at least 40 kA', why: '40 is the fault level in MVA, not a current. Turn it into kA first: 40 ÷ (1.732 × 0.44) = 52.5 kA.' },
    ],
    why: 'Check with both sets running: 40 MVA, which is **52.5 kA**. The breaking capacity must be at least that.',
    state: { layout: 'board', panel: 'none', sources: ['G1', 'G2'], G2: true, fault: 'board', ask: 'fit' },
    foot: 'Read the breaking capacity off the rating plate, at your system\'s voltage.' },
];
