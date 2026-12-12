// canvas: field
// Lesson i3, Force on a conductor: two pole pieces and a conductor in the gap, seen end-on (the catapult field) or from
// above (the length l in the field). The current runs 0 to 10 A (opening on 4 A), B 0.05 to 1 T (opening on 0.5 T) and
// l 0.05 to 0.5 m (opening on 0.2 m). The conductor's own field is drawn far stronger than it is, so the bend shows.
const LESSON = { I: { min: 0, max: 10, step: 0.5, value: 4 }, B: { min: 0.05, max: 1, step: 0.05, value: 0.5 }, lw: { min: 0.05, max: 0.5, step: 0.05, value: 0.2 } };
const STEPS = [
  { name: 'The motor effect', mode: 'explore', section: 1,
    text: 'What happens when a wire carrying current sits in a magnet\'s field? It is pushed: the [[motor effect]].\n\nIts own rings add to the field on one side, so the lines bunch, and partly cancel it on the other, so they thin. The bunched side pushes harder, so the wire moves towards the thin side. Reverse the current: the push turns round.',
    still: { dir: 'in' },
    state: { view: 'force', look: 'end', I: 4, B: 0.5, dir: 'out', north: 'left', controls: ['I', 'dir'] },
    foot: 'The wire\'s own field is drawn far stronger than it is beside a real magnet, so the bend shows.' },

  { name: 'Which way is it pushed?', mode: 'quiz', section: 1,
    task: 'Now north is on the right; the current still comes out of the page. Which way is the wire pushed?',
    state: { view: 'force', look: 'end', I: 4, B: 0.5, dir: 'out', north: 'right', ask: 'fdir', controls: [] },
    options: [
      { label: 'Down the page', right: true, why: 'The lines bunch above the wire and thin below it. The bunched side pushes harder, so the wire goes down.' },
      { label: 'Up the page', why: 'That pushes it into the bunched side. The push runs from where the lines crowd to where they thin, and here they crowd above the wire.' },
      { label: 'Right, towards the north pole', why: 'The push is not a pull towards either pole. It acts at right angles to the field, and this field runs across the page, so the push is up or down.' },
      { label: 'Left, towards the south pole', why: 'A pole does not pull the wire in. The push is at right angles to the field, which runs across the page here, so it acts up or down.' }],
    why: 'The field now runs right to left. The wire\'s rings add to it above the wire and cancel it below, so the lines bunch above and the wire is pushed down.',
    foot: 'The bent lines act like a catapult\'s band round a stone: they drive the wire out of the bunched side.' },

  { name: 'Fleming\'s left-hand rule', mode: 'explore', section: 2,
    text: 'Which way does the wire go? Hold your left hand with the thumb and first two fingers at right angles. First finger along the field, north to south. Second finger along the current, + to −. Your thumb shows the force. That is [[Fleming\'s left-hand rule]].\n\nFirst finger Field, seCond finger Current, thuMb Motion.',
    still: { dir: 'in' },
    state: { view: 'force', look: 'end', I: 4, B: 0.5, dir: 'out', north: 'left', fleming: true, controls: ['dir'] },
    foot: 'Left hand for motors. Thumb, first finger and second finger also spell F, B, I, the letters of the force rule.' },

  { name: 'A new way round', mode: 'quiz', section: 2,
    task: 'Now the current goes into the page, and north is on the right. Which way is the force?',
    state: { view: 'force', look: 'end', I: 4, B: 0.5, dir: 'in', north: 'right', fleming: true, ask: 'fdir', controls: [] },
    options: [
      { label: 'Up the page', right: true, why: 'First finger left along the field, second finger into the page: your thumb points up.' },
      { label: 'Down the page', why: 'That is what you get with only one of them turned round. Here both the current and the field are reversed from the start, and two reversals cancel, so the force points up.' },
      { label: 'Left, along the field', why: 'The force is never along the field. It is at right angles to both the field and the current, so here it is up or down.' },
      { label: 'Into the page, with the current', why: 'The force is at right angles to the current too, so it cannot point along it. Your thumb sits at right angles to both fingers.' }],
    why: 'First finger left along the field, second finger into the page: your left thumb points up. Two reversals cancel, and the bunched lines below the wire agree.',
    foot: 'The second finger takes conventional current, + to −.' },

  { name: 'How big is the push?', mode: 'explore', section: 3,
    text: 'How big is the push? More field, more current or more wire in the field each push harder, each in proportion.\n\nThe rule to remember: `F = BIl`. Force equals flux density times current times length, in newtons. The length `l` counts only the wire inside the field. Take the current from 4 A to 8 A: the force doubles.',
    still: { I: 8 },
    state: { view: 'force', look: 'plan', I: 4, B: 0.5, lw: 0.2, controls: ['I', 'lw'], readouts: ['F'], rule: 'force' },
    foot: '1 T, 1 A and 1 m give 1 N. It is a rule, not a triangle: four letters will not fit three corners.' },

  { name: 'Twice the current, half the length', mode: 'quiz', section: 3,
    task: 'The current doubles to 8 A, but only half as much wire, 0.1 m, lies in the field. What happens to the force?',
    state: { view: 'force', look: 'plan', I: 8, B: 0.5, lw: 0.1, ask: 'F', controls: [], readouts: ['F'], rule: 'force' },
    options: [
      { label: 'It stays at 0.4 N', right: true, why: 'Twice the current on half the length: F = 0.5 × 8 × 0.1 = 0.4 N, as before.' },
      { label: 'It doubles, to 0.8 N', why: 'That counts the extra current but not the shorter length. Only the wire inside the field is pushed, and half the length halves the force again.' },
      { label: 'It halves, to 0.2 N', why: 'That counts the shorter length but not the extra current. Twice the current doubles the push back: 0.5 × 8 × 0.1 = 0.4 N.' },
      { label: 'It goes up 4 times, to 1.6 N', why: 'Only the current went up. The length went down by the same factor, so the two changes cancel.' }],
    why: '1. Write the rule: `F = BIl`.\n2. Put in the numbers: F = 0.5 × 8 × 0.1.\n3. Multiply: **F = 0.4 N**, the same as before.',
    foot: 'The wire is drawn at right angles to the field, where the force is greatest.' },

  { name: 'A force sum', mode: 'explore', section: 4,
    text: 'Say a conductor crosses a 0.5 T field at 90°, with 0.2 m of it inside the field, carrying 4 A. Find the force. You don\'t need any area: B already says how strong the field is.\n1. Check the units: B = 0.5 T, current `I` = 4 A, length `l` = 0.2 m.\n2. Put them in: `F = BIl` = 0.5 × 4 × 0.2.\n3. Multiply the first pair: F = 2 × 0.2.\n4. Finish: **F = 0.4 N**.',
    state: { view: 'force', look: 'plan', I: 4, B: 0.5, lw: 0.2, controls: [], readouts: ['F'], rule: 'force' },
    foot: 'The readout writes 0.4 N as 400 mN.' },

  { name: 'Now you: the force', mode: 'quiz', section: 4,
    task: 'Say 0.3 m of a conductor lies across a 0.6 T field at 90°, carrying 5 A. What is the force on it?',
    state: { view: 'force', look: 'plan', I: 5, B: 0.6, lw: 0.3, ask: 'F', controls: [], readouts: ['F'], rule: 'force' },
    answer: { value: 0.9, unit: 'N', decimals: 2, slips: [
      { value: 3, why: 'That is B times the current, without the length. Only the wire inside the field is pushed, so multiply by the length `l` too: `F = B × I × l`.' },
      { value: 0.18, why: 'That is B times the length, without the current. The push grows with the current, so multiply by `I` too: `F = B × I × l`.' },
      { value: 1.5, why: 'That is the current times the length, without the field. The push grows with B, so multiply by 0.6 too: `F = B × I × l`.' }] },
    hint: 'Multiply all three: `F = B × I × l`.',
    why: '1. Put them in: `F = BIl` = 0.6 × 5 × 0.3.\n2. Multiply the first pair: F = 3 × 0.3.\n3. Finish: **F = 0.9 N**.',
    foot: 'Field in tesla, current in amps and length in metres give the force in newtons.' },

  { name: 'From one wire to a motor', mode: 'explore', section: 5,
    text: 'Why does this push matter? It turns electrical energy into work, and motors are the prime example. A motor puts many conductors in the field, and their pushes add.\n\nBend a conductor into a loop and its two sides carry the current opposite ways. Flip the current: that is the loop\'s other side, pushed the other way. So the loop turns.',
    still: { dir: 'in' },
    state: { view: 'force', look: 'end', I: 4, B: 0.5, lw: 0.2, dir: 'out', north: 'left', controls: ['dir'] },
    foot: 'Field lines are a drawing, not real bands: the push lasts only while the current flows.' },

  { name: 'Put together', mode: 'synthesise', section: 5,
    text: 'Put it together. Fleming\'s left hand gives the way: field on the first finger, current on the second, force on the thumb.\n\n`F = BIl` gives the size. Double the field, the current or the length and the force doubles. At 0 A there is none. Reverse the current or the field and the force turns round.',
    state: { view: 'force', look: 'plan', I: 4, B: 0.5, lw: 0.2, fleming: true, controls: ['I', 'B'], readouts: ['F'], rule: 'force' },
    foot: 'Line and return conductors push each other apart; in a short circuit that is one reason busbars are clamped down.' },

  { name: 'The loop\'s two sides', mode: 'quiz', section: 5,
    task: 'This side of a motor\'s loop carries current out of the page; the other side, back in. What do the pushes do?',
    state: { view: 'force', look: 'end', I: 4, B: 0.5, lw: 0.2, dir: 'out', north: 'right', ask: 'fdir', controls: [] },
    options: [
      { label: 'This side down, the other up', right: true, why: 'First finger left, second finger out of the page: your thumb points down. The other side\'s current runs the other way, so it is pushed up.' },
      { label: 'This side up, the other down', why: 'The sides do go opposite ways, but this way round is wrong. Field to the left and current towards you: your left thumb points down for this side. Check you used your left hand.' },
      { label: 'Both sides down', why: 'The two sides carry the current opposite ways, so their pushes point opposite ways. One goes down and the other up, which turns the loop.' },
      { label: 'They cancel out', why: 'They do point opposite ways, but they push on opposite sides of the loop. One side goes down and the other up, so together they turn it.' }],
    why: 'The lines bunch above this side, so it is pushed down, as your left thumb says. The other side\'s current runs back in, so it goes up, and the loop turns.',
    foot: 'The picture shows this side only; the other side sits in the same field, its current going back in.' },
];

// Keep each number on its line with its unit: the kit does it for amps, volts and the like, not for T, Wb, N, At or m.
STEPS.forEach(function (d) {
  var nb = function (s) { return s.replace(/(\d) (?=(?:mm²|mm|m²|m|[mµ]?(?:T|Wb|N|At))(?![A-Za-z]))/g, '$1 '); };
  ['text', 'task', 'why', 'hint', 'foot'].forEach(function (k) { if (typeof d[k] === 'string') d[k] = nb(d[k]); });
  (d.options || []).forEach(function (o) { o.label = nb(String(o.label)); if (o.why) o.why = nb(o.why); });
});
