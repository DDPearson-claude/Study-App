// canvas: logic
// Lesson i2: Gates from switches. Rungs of contacts with a lamp, the same logic as IEC gates, a NAND inside a chip
// (series transistor switches and a resistor holding the output high), two-way lighting (rung 'twoway': XNOR in the
// usual wiring) and NAND gates wired as other gates (canvas/logic.js). Inputs are tapped on the drawing.
// Card questions use other rows and circuits than the panel's worked examples and its "now you" answers.
// For the still guide: tap the named input switches in turn, so a table that fills as he switches is filled.
function cardTap(names) {
  return names.reduce(function (p, nm) {
    return p.then(function () {
      var r = Array.prototype.find.call(document.querySelectorAll('#scene rect.hit'), function (e) { return (e.getAttribute('aria-label') || '').indexOf('Switch ' + nm + ',') === 0; });
      if (r) r.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
      return new Promise(function (res) { setTimeout(res, 150); });
    });
  }, Promise.resolve());
}
const STEPS = [
  { name: 'Series contacts', mode: 'explore', section: 1,
    text: 'When does the lamp on a rung light? Call a closed contact 1 and an open one 0. Call a lit lamp 1 and a dark one 0.\n\nTap A and B. With the two in series, the lamp lights only when both are closed. That is an AND, one kind of [[logic gate]].',
    read: 'When does the lamp on a rung light? Call a closed contact 1 and an open one 0. Call a lit lamp 1 and a dark one 0. With A and B in series, the lamp lights only when both are closed. That is an AND, one kind of [[logic gate]].',
    state: { scene: 'rung', rung: 'A·B', in: '11', fill: 'visit' },
    still: function () { return cardTap(['B', 'A', 'B', 'A']); },
    foot: 'A rung of contacts with no latch is a logic gate you already wire.' },

  { name: 'Side by side', mode: 'quiz', section: 1,
    task: 'Now A and B are in parallel. A is open and B is closed. What does the lamp do?',
    state: { scene: 'rung', rung: 'A + B', in: '01', ask: 'out' },
    options: [
      { label: 'It lights fully', right: true, why: 'Right. B\'s branch alone joins the supply to the lamp.' },
      { label: 'It stays dark', why: 'That is series thinking, where both contacts must close. In parallel, each contact has its own path. B\'s path is closed, so the 1 reaches the lamp.' },
      { label: 'It lights dimly', why: 'One closed path joins the lamp straight to the supply. So the lamp gets the full voltage. Logic only asks whether a path is made: 1 or 0.' }],
    why: 'In parallel, each contact is its own path to the lamp. B\'s path is closed, so the rung is made and the lamp lights. Either contact closed is enough: that is an OR.',
    foot: 'A lit wire carries a 1, and a grey wire carries a 0.' },

  { name: 'A stop button', mode: 'explore', section: 1,
    text: 'Now take a stop button\'s contact, which is normally closed. Call pressed a 1. Tap A to press it.\n\nPressing opens the contact, so the lamp goes out, a 0. Release it, and the lamp lights, a 1. That is a NOT: it flips 1 to 0 and 0 to 1. The bar over its letter, Ā, means NOT.',
    read: 'Now take a stop button\'s contact, which is normally closed. Call pressed a 1. Pressing opens the contact, so the lamp goes out, a 0. Released, the lamp is lit, a 1. That is a NOT: it flips 1 to 0 and 0 to 1.',
    state: { scene: 'rung', rung: "A'", names: { A: 'stop' }, in: '0' },
    foot: 'A drawing shows each contact in its normal state, with its relay off.' },

  { name: 'One row for every pattern', mode: 'explore', section: 2,
    text: 'How do you write down what a gate does? List every pattern of the inputs, with the output for each. That list is a [[truth table]].\n\nTap A and B through all four rows to fill it in. The AND rule: the output is 0 unless both inputs are 1. Under the rung is the same AND as an IEC gate, marked &.',
    read: 'How do you write down what a gate does? List every pattern of the inputs, with the output for each. That list is a [[truth table]]. The AND rule: the output is 0 unless both inputs are 1. Under the rung is the same AND as an IEC gate, marked &.',
    state: { scene: 'rung', rung: 'A·B', gate: 'and', in: '00', fill: 'visit' },
    still: function () { return cardTap(['A', 'B', 'A', 'A']); },
    foot: 'Each input doubles the rows, just as each bit doubled the patterns.' },

  { name: 'Three in series', mode: 'quiz', section: 2,
    task: 'Now you. Three contacts, A, B and C, are in series. In how many of the table\'s 8 rows does the lamp light?',
    state: { scene: 'rung', rung: 'A·B·C', in: '110', ask: 'out' },
    answer: { value: 1, decimals: 0, slips: [
      { value: 7, why: 'That is the OR rule, where any closed contact lights the lamp. In series, the 1 must pass every contact. Only one row has all three closed.' },
      { value: 3, why: 'That gives one row to each contact. But one closed contact is not enough in series. The lamp needs all three closed at once.' },
      { value: 4, why: 'That is half the rows. In series the lamp needs every contact closed, and only one pattern is 111.' }] },
    hint: 'In series, every contact must be closed. How many rows have A, B and C all at 1?',
    why: 'In series, the 1 reaches the lamp only through every contact. So the output is 0 unless all three inputs are 1. Only one of the 8 rows is 111, so the lamp lights in **1** row.',
    foot: 'Three inputs give 8 rows, from 000 to 111.' },

  { name: 'Inside a chip', mode: 'explore', section: 3,
    text: 'A chip uses transistors as its switches, driven fully on or fully off. Here a resistor from the supply holds the output Y high, a 1.\n\nTwo transistor switches in series can pull Y down to 0 V. Tap A and B. Only both on pulls Y low, a 0. That is the AND table with every output flipped: a [[NAND]], short for NOT AND.',
    read: 'A chip uses transistors as its switches, driven fully on or fully off. Here a resistor from the supply holds the output Y high, a 1. Two transistor switches in series can pull Y down to 0 V. Only both on pulls Y low, a 0. That is the AND table with every output flipped: a [[NAND]], short for NOT AND.',
    state: { scene: 'chip', in: '11' },
    foot: 'The resistor is one way to picture it. Most modern chips use a second set of transistors.' },

  { name: 'Flip the output', mode: 'explore', section: 4,
    text: 'Put a NOT after a gate, and all its outputs flip. A small circle on the output marks the NOT. So NAND is AND then NOT, and NOR is OR then NOT.\n\nXOR gives 1 when either input is 1, but not both. XNOR gives 1 only when they match. Pick a gate and switch through the rows.',
    read: 'Put a NOT after a gate, and all its outputs flip. A small circle on the output marks the NOT. So NAND is AND then NOT, and NOR is OR then NOT. XOR gives 1 when either input is 1, but not both. XNOR gives 1 only when they match.',
    state: { scene: 'gate', gate: 'nand', controls: ['gate'], in: '00', fill: 'visit' },
    still: function () { return cardTap(['A', 'B', 'A', 'A']); },
    foot: 'On an IEC drawing, AND is marked &, OR is ≥1, NOT is 1 and XOR is =1.' },

  { name: 'Two stop buttons', mode: 'quiz', section: 4,
    task: 'Say a rung has two stop buttons in series, A and B, both normally closed. A is pressed and B is not. What does the lamp do?',
    state: { scene: 'rung', rung: "A'·B'", names: { A: 'stop', B: 'stop' }, in: '10', ask: 'out' },
    options: [
      { label: 'It goes dark, as A is open', right: true, why: 'Right. Pressing A opened its contact, and the two are in series.' },
      { label: 'It stays lit, as B is closed', why: 'That is parallel thinking. In series, the 1 must pass both contacts. A opened when you pressed it, so the path is broken.' },
      { label: 'It stays lit, as only A is 1', why: 'That is the NAND rule, which gives 0 only when both inputs are 1. Two normally closed contacts in series make a NOR. A NOR gives 1 only when both inputs are 0.' }],
    why: 'Pressing A opened its contact. The two are in series, so the path is broken. The lamp lights only when neither is pressed: a NOR.',
    foot: 'Pressed is a 1, and pressing opens a normally closed contact.' },

  { name: 'Two-way lighting', mode: 'explore', section: 4,
    text: 'Two-way lighting on a stair is one of these gates. Each switch joins its common to one of two strappers, L1 or L2. Call L1 a 1 and L2 a 0.\n\nTap A and B. The lamp lights only when both pick the same strapper. So in the usual wiring, it follows XNOR.',
    read: 'Two-way lighting on a stair is one of these gates. Each switch joins its common to one of two strappers, L1 or L2. Call L1 a 1 and L2 a 0. The lamp lights only when both pick the same strapper. So in the usual wiring, it follows XNOR.',
    state: { scene: 'rung', rung: 'twoway', in: '11' },
    foot: 'Up or down tells you nothing, as a switch can be fitted either way up.' },

  { name: 'A NOT from a NAND', mode: 'explore', section: 5,
    text: 'Why does NAND matter so much? Given enough of them, NAND gates can copy any other gate.\n\nStart with a NOT: join a NAND\'s two inputs. Tap A. With both inputs the same, 1 gives 0 and 0 gives 1. The last column of the table is the NOT it copies.',
    read: 'Why does NAND matter so much? Given enough of them, NAND gates can copy any other gate. Start with a NOT: join a NAND\'s two inputs. With both inputs the same, 1 gives 0 and 0 gives 1.',
    state: { scene: 'nand', build: 'not', in: '0' },
    foot: 'The gates are drawn perfect: each output changes the moment its inputs do.' },

  { name: 'Every gate from NANDs', mode: 'synthesise', section: 5,
    text: 'Put it together. An AND is a NAND, then that NOT. The second flip undoes the first.\n\nAn OR is three NANDs: flip A, flip B, then NAND the two results. Pick a gate, then tap through every row. Each time, the Y column matches the column of the gate it copies.',
    read: 'Put it together. An AND is a NAND, then that NOT: the second flip undoes the first. An OR is three NANDs: flip A, flip B, then NAND the two results. In every row, Y matches the gate it copies.',
    state: { scene: 'nand', build: 'and', controls: ['build'], in: '11' },
    still: { build: 'or' },
    foot: 'Chips build AND the same way: a NAND, then an inverter.' },

  { name: 'Four NANDs', mode: 'quiz', section: 5,
    task: 'Four NANDs are wired as a NOR, with A = 0 and B = 1. What does the middle NAND give, and what reaches Y?',
    state: { scene: 'nand', build: 'nor', in: '01', ask: 'out' },
    options: [
      { label: 'Middle NAND 1, then Y = 0', right: true, why: 'Right. The first three NANDs make the OR, which gives 1. The fourth flips it to 0.' },
      { label: 'Middle NAND 0, then Y = 1', why: 'That reads the OR part as 0. B is 1, and an OR gives 1 when either input is 1. The fourth NAND then flips that 1 to 0.' },
      { label: 'Middle NAND 1, then Y = 1', why: 'That forgets the fourth NAND. With its inputs joined it is a NOT, so it flips the 1 to 0. A NOR gives 1 only when both inputs are 0.' },
      { label: 'Middle NAND 0, then Y = 0', why: 'That treats the middle NAND as an AND. Its inputs are 1 and 0, and a NAND gives 0 only for 1 and 1. So it gives 1, and the fourth NAND flips that to Y = 0.' }],
    why: '1. Flip A and B: 1 and 0.\n2. NAND them: **1**. That is the OR.\n3. Flip that with the fourth: Y = **0**.',
    foot: 'A real gate\'s output is a voltage, high or low, that sets the next gate\'s input.' },
];
