// canvas: field
// Lesson i1, Magnetic fields and flux: a bar magnet and its compass, a straight wire end-on (0 to 10 A, opening on
// 4 A), a coil, and the flux view (B 0.05 to 1 T opening on 0.5 T, A 0.001 to 0.01 m² opening on 0.004 m²) with the
// ΦBA triangle. The lines are a picture; the numbers are in the readout.
const LESSON = { I: { min: 0, max: 10, step: 0.5, value: 4 }, B: { min: 0.05, max: 1, step: 0.05, value: 0.5 }, A: { min: 0.001, max: 0.01, step: 0.0005, value: 0.004 } };
const STEPS = [
  { name: 'A magnet\'s field', mode: 'explore', section: 1,
    text: 'What fills the space round a magnet? Iron and other magnets feel a push or a pull there. That space is its [[field]].\n\nField lines map it, crowding where it is strongest. Each one is a closed loop: out of the north end and back in at the south. Send the compass round the magnet. Its needle lies along the line where it sits. Its dark end, its north, points the way the field runs.',
    state: { view: 'magnet', north: 'left', compass: true, pos: 90, controls: ['pos'] },
    foot: 'A compass needle\'s north end points towards a south pole, so the Earth\'s far-north magnetic pole is a south pole in magnet terms.' },

  { name: 'Which end is north?', mode: 'quiz', section: 1,
    task: 'The compass above this magnet has its dark end, its north, pointing left. Which end of the magnet is north?',
    state: { view: 'magnet', north: 'right', compass: true, pos: 90, ask: 'pole', controls: [] },
    options: [
      { label: 'The right-hand end', right: true, why: 'The needle points the way the field runs. Above the magnet the field runs from north round to south, so it runs from the right-hand end to the left. The lines leave the right-hand end: north.' },
      { label: 'The left-hand end', why: 'The needle points towards the south end, not the north. It points left, so the left-hand end is south and the right-hand end is north.' },
      { label: 'Neither: the poles are in the middle', why: 'The poles are the ends, where the lines come out and go back in. Through the middle the lines run along inside the magnet, closing their loops.' },
      { label: 'You can\'t tell without the arrows', why: 'The needle is the arrow. Its dark end points the way the field runs, from north round to south.' }],
    why: 'The needle points the way the field runs. Above the magnet it runs from north round to south. The needle points left, so north is the right-hand end.',
    foot: 'Every line is a closed loop: out of one end, round through the air, back in at the other and on through the magnet.' },

  { name: 'A current makes a field', mode: 'explore', section: 2,
    text: 'Does a wire carrying current have a field? Yes: rings, all centred on the wire. Turn the current up and they crowd closer and reach further.\n\nThe dot is the current coming out at you, like an arrow\'s point. A cross is the current going in, like its tail feathers. Now the [[right-hand grip rule]]: grip the wire, thumb along the current. Your fingers curl the way the field goes.',
    state: { view: 'wire', I: 4, dir: 'out', grip: true, controls: ['I', 'dir'] },
    foot: 'A clamp meter round line and neutral together reads only the difference: equal, opposite currents make rings that cancel.' },

  { name: 'The compass above the wire', mode: 'quiz', section: 2,
    task: 'Now the current goes into the page. Which way does the compass above the wire point?',
    state: { view: 'wire', I: 4, dir: 'in', compass: true, ask: 'dir', controls: [] },
    options: [
      { label: 'To the right', right: true, why: 'Thumb into the page, and your right fingers curl clockwise. At the top of a clockwise ring the field runs right.' },
      { label: 'To the left', why: 'That is the way for a current coming out of the page, whose rings run anticlockwise. Point your thumb into the page and your fingers curl the other way, clockwise.' },
      { label: 'Straight away from the wire', why: 'The field does not point out from the wire like spokes. It runs round the wire in rings, so the needle lies along its ring.' },
      { label: 'Straight in at the wire', why: 'A needle lies along the field line where it sits, and these lines are rings round the wire. So it points along the ring, not in towards the middle.' }],
    why: 'Right thumb into the page: your fingers curl clockwise. At the top of a clockwise ring the field runs right, and the needle follows it.',
    foot: 'The grip rule uses conventional current, + to −, and always the right hand.' },

  { name: 'A coil: the solenoid', mode: 'explore', section: 3,
    text: 'Why wind the wire into a coil? Inside, every turn\'s field points the same way, so they add up to one strong, even field. Outside, the lines spread out and the field is weaker.\n\nThis is a [[solenoid]], and its field is shaped like a bar magnet\'s. Curl your right fingers along the current in the turns: your thumb points to north.',
    state: { view: 'solenoid', I: 4, N: 200, lc: 0.2, rev: false, grip: true, controls: ['I', 'rev'] },
    foot: 'The coil in a relay, a contactor or a solenoid valve is one of these.' },

  { name: 'The reversed coil', mode: 'quiz', section: 3,
    task: 'Now the current goes in along the top row and out along the bottom. Which end is north?',
    state: { view: 'solenoid', I: 4, N: 200, lc: 0.2, rev: true, ask: 'pole', controls: [] },
    options: [
      { label: 'The left-hand end', right: true, why: 'The field inside now runs left, so the lines come out of the left-hand end. That end is north.' },
      { label: 'The right-hand end', why: 'That was north before the current was reversed. Reverse the current and the field inside turns round, so the poles swap ends.' },
      { label: 'Both ends, equally', why: 'A coil\'s lines come out of one end and go back in at the other, as a bar magnet\'s do. So one end is north and the other is south.' },
      { label: 'The top row of turns', why: 'The rows are where the current goes into and out of the page. The poles are at the coil\'s ends, where the lines come out and go back in.' }],
    why: 'Grip the top row, thumb into the page. Just under it, inside the coil, the field runs left. The lines come out of the left-hand end: north.',
    foot: 'The coil is drawn with far fewer turns than it stands for.' },

  { name: 'Flux and flux density', mode: 'explore', section: 4,
    text: 'How much field passes through a loop, and how tightly is it packed? [[Flux]], Φ, is the total through an area, in webers, Wb. [[Flux density]], B, is the flux through each square metre, in tesla, T.\n\nThe rule to remember: `Φ = B × A`, flux equals flux density times area. Widen the frame to twice the area. It catches twice the flux, and B stays the same.',
    still: { A: 0.008 },
    state: { view: 'flux', B: 0.5, A: 0.004, triangle: 'ΦBA', controls: ['B', 'A'], readouts: ['phi'] },
    foot: 'One tesla is one weber per square metre.' },

  { name: 'A stronger field', mode: 'quiz', section: 4,
    task: 'The field is turned up to 1 T, twice as dense. The frame stays at 0.004 m². What happens to the flux through it?',
    state: { view: 'flux', B: 1, A: 0.004, triangle: 'ΦBA', ask: 'phi', controls: [], readouts: ['phi'] },
    options: [
      { label: 'It doubles, to 4 mWb', right: true, why: '`Φ = B × A` = 1 × 0.004 = 0.004 Wb, twice the 2 mWb it caught at 0.5 T.' },
      { label: 'It stays the same, 2 mWb', why: 'The frame is the same, but the lines through it are packed twice as tightly. Flux is B times A, so twice the B through the same area is twice the flux.' },
      { label: 'It halves, to 1 mWb', why: 'Packing the lines tighter puts more of them through the frame, not fewer. Flux grows with B: `Φ = B × A`.' },
      { label: 'It goes up 4 times, to 8 mWb', why: 'Only one of the two changed. B doubled and A stayed put, so `Φ = B × A` doubles, no more.' }],
    why: '`Φ = B × A`. B doubled and A stayed the same, so Φ doubles: 1 × 0.004 = 0.004 Wb, which is 4 mWb.',
    foot: 'The field is drawn even: the same B everywhere in the picture.' },

  { name: 'Flux density, step by step', mode: 'explore', section: 5,
    text: 'Say 2 mWb crosses a DC motor\'s field pole, a face 50 mm by 80 mm. Find B.\n1. Find the area: A = 50 × 80 = 4000 mm².\n2. Into m², ÷ 1 000 000: A = 0.004 m².\n3. Into webers, ÷ 1000: Φ = 0.002 Wb.\n4. Cover B: `B = Φ ÷ A` = 0.002 ÷ 0.004.\n5. Divide: **B = 0.5 T**.',
    state: { view: 'flux', B: 0.5, A: 0.004, triangle: 'ΦBA', cover: 'B', controls: [], readouts: ['phi'] },
    foot: 'A square metre holds 1000 × 1000 = 1 000 000 mm², so divide mm² by a million.' },

  { name: 'Now you: find B', mode: 'quiz', section: 5,
    task: 'Say 1.5 mWb crosses a pole face of 0.005 m². What is B?',
    state: { view: 'flux', B: 0.3, A: 0.005, triangle: 'ΦBA', cover: 'B', ask: 'B', controls: [], readouts: [] },
    answer: { value: 0.3, unit: 'T', decimals: 2, slips: [
      { value: 300, why: 'That divides the milliwebers straight in, which gives millitesla: 300 mT. Turn the flux into webers first, 1.5 ÷ 1000 = 0.0015 Wb, and the answer comes out in tesla.' },
      { value: 0.0000075, why: 'That multiplies. Cover B on the triangle: Φ sits over A, so divide, `B = Φ ÷ A`.' },
      { value: 3.33, why: 'That is A ÷ Φ, upside down. Φ sits on top of the triangle, so `B = Φ ÷ A` = 0.0015 ÷ 0.005.' }] },
    hint: 'Turn the flux into webers, then cover B: `B = Φ ÷ A`.',
    why: '1. Into webers, ÷ 1000: Φ = 0.0015 Wb.\n2. Cover B: `B = Φ ÷ A` = 0.0015 ÷ 0.005.\n3. Divide: **B = 0.3 T**.',
    foot: 'mm² ÷ 1 000 000 gives m², and mWb ÷ 1000 gives Wb.' },

  { name: 'Why the packing matters', mode: 'synthesise', section: 6,
    text: 'Put it together. Every line through the coil loops back round outside it. Inside, the lines are packed tight, so B is big. Outside, the same lines spread wide, so B is small.\n\nThat is why B, not the flux, tells you how strong the field is at one place. Turn the current up: more lines, packed tighter.',
    state: { view: 'solenoid', I: 4, N: 200, lc: 0.2, rev: false, grip: false, controls: ['I', 'rev'] },
    foot: 'One weber is also one volt-second: the first clue to where a relay\'s spark gets its voltage.' },

  { name: 'Two pole faces', mode: 'quiz', section: 6,
    task: 'Say two pole faces each carry 0.4 mWb: this one is 0.002 m², the other 0.004 m². Which has the stronger field?',
    state: { view: 'flux', B: 0.2, A: 0.002, triangle: 'ΦBA', cover: 'B', ask: 'B', controls: [], readouts: [] },
    options: [
      { label: 'This one: twice the B', right: true, why: 'Same flux, half the area: B = 0.0004 ÷ 0.002 = 0.2 T here, against 0.1 T on the bigger face.' },
      { label: 'The bigger one: twice the B', why: 'That turns `B = Φ ÷ A` upside down. Spreading the same flux over twice the area packs it half as tightly, so the bigger face has half the B.' },
      { label: 'Neither: the same flux', why: 'The totals match, but how strong a field is depends on how tightly it is packed. The same flux through half the area is twice as dense.' },
      { label: 'The bigger one: more lines', why: 'Both faces carry the same 0.4 mWb, the same number of lines. The bigger face just spreads them out, so its field is weaker.' }],
    why: '`B = Φ ÷ A`: 0.0004 ÷ 0.002 = 0.2 T here, and 0.0004 ÷ 0.004 = 0.1 T on the other. Same flux, half the area: twice the B.',
    foot: 'A real field fills all the space round a magnet; the picture is a flat teaching model.' },
];

// Keep each number on its line with its unit: the kit does it for amps, volts and the like, not for T, Wb, N, At or m.
STEPS.forEach(function (d) {
  var nb = function (s) { return s.replace(/(\d) (?=(?:mm²|mm|m²|m|[mµ]?(?:T|Wb|N|At))(?![A-Za-z]))/g, '$1\u00a0'); };
  ['text', 'task', 'why', 'hint', 'foot'].forEach(function (k) { if (typeof d[k] === 'string') d[k] = nb(d[k]); });
  (d.options || []).forEach(function (o) { o.label = nb(String(o.label)); if (o.why) o.why = nb(o.why); });
});
