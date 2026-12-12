// canvas: logic
// Lesson i4: Karnaugh maps. A 3-input map (A on the rows, BC on the columns), its truth table beside it, loops
// and the expression under it; the two-out-of-three vote with its gates (the short form only, "4 gates"); a
// 4 × 4 map; then a reversing starter's forward coil K (F, H, S, R) as a map and as the rung it gives.
// cardTap: for the still guide only, taps the drawing's own switches and cells (by their labels) so a
// still shows where the step ends up.
function cardTap(labels) {
  labels.forEach(function (lab) {
    var h = Array.prototype.find.call(document.querySelectorAll('#scene .hit'), function (e) { return (e.getAttribute('aria-label') || '').indexOf(lab) === 0; });
    if (h) h.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
  });
}
const STEPS = [
  { name: 'A truth table as a grid', mode: 'explore', section: 1,
    text: 'How do you find the fewest contacts for a rule? Lay its truth table out as a grid, called a [[Karnaugh map]]. Three inputs give 8 rows, so the map has 8 cells.\n\nThe top row is A = 0, the bottom row A = 1. Each column is one pattern of B and C. Tap a cell, and its row lights up in the table.',
    read: 'How do you find the fewest contacts for a rule? Lay its truth table out as a grid, called a [[Karnaugh map]]. Three inputs give 8 rows, so the map has 8 cells.\n\nThe top row is A = 0, the bottom row A = 1. Each column is one pattern of B and C. Cell 011 sits in the top row, under 11.',
    state: { scene: 'kmap', ones: ['011', '111'], mark: '011' },
    foot: 'This map is for a lamp Y that lights when B and C are both 1: an example rule.' },

  { name: 'Why not count in order?', mode: 'explore', section: 2,
    text: 'Why do the columns go 00, 01, 11, 10? Here they are in counting order instead. Now 01 sits next to 10, and B and C both change between them.\n\nThe map needs touching cells to differ in one input only. Then two touching 1s can share one term. So its labels change one input at a time. That order is called [[Gray code]].',
    state: { scene: 'kmap', ones: ['011', '111'], order: 'binary', show: ['map'], mark: '011', taps: false },
    foot: 'Counting order still holds every row. It just puts the wrong cells side by side.' },

  { name: 'Grow a group', mode: 'explore', section: 3,
    text: 'Why can touching 1s share one term? Cell 011 is on its own, so its term keeps all three letters. Tap cell 111 below it. The pair is 1 whether A is 0 or 1, so A drops out: BC.\n\nNow tap 001 and 101 too. The group of four drops B as well, leaving just C.\n\nThe rule: loop touching 1s in groups of 1, 2, 4 or 8, as big as you can.',
    read: 'Why can touching 1s share one term? Cell 011 on its own keeps all three letters: ĀBC. Make cell 111 below it a 1. The pair is 1 whether A is 0 or 1, so A drops out: BC.\n\nMake 001 and 101 1s as well. The group of four drops B too, leaving just C.\n\nThe rule: loop touching 1s in groups of 1, 2, 4 or 8, as big as you can.',
    still: function () { cardTap(['Cell 111', 'Cell 001', 'Cell 101']); },
    state: { scene: 'kmap', ones: ['011'], loops: 'auto', tap: true, mark: '011', controls: ['clear'] },
    foot: 'Groups hold 1, 2, 4 or 8 cells. Each letter dropped doubles the group.' },

  { name: 'Three in a row', mode: 'quiz', section: 3,
    task: 'Three touching 1s sit in the bottom row. What is the best way to loop them?',
    options: [
      { label: 'Two pairs that share the middle cell', right: true, why: 'A cell can sit in two loops. Each pair drops one letter, so Y = AC + AB.' },
      { label: 'One loop round all three cells', why: 'A group must hold 1, 2, 4 or 8 cells. Each letter you drop doubles the group. So three cells can never make one term.' },
      { label: 'One pair and one single cell', why: 'That covers them, but the single cell keeps all three letters. Use the middle cell twice, and both loops can be pairs.' },
      { label: 'Three single cells', why: 'That works, but each single cell keeps all three letters. It is the longest answer. Bigger loops drop letters.' },
    ],
    why: 'Groups hold 1, 2, 4 or 8 cells, so three cannot be one group. Use two pairs that share cell 111. Using a cell twice is fine: OR gives 1 when either or both terms are 1. That gives **Y = AC + AB**.',
    state: { scene: 'kmap', ones: ['101', '111', '110'], loops: 'auto', ask: 'expr', mark: '111' },
    foot: 'Each loop becomes one AND term, so fewer, bigger loops need fewer gates.' },

  { name: 'Keep what stays the same', mode: 'explore', section: 4,
    text: 'How do you read a loop? Drop every input that changes inside it. Keep the ones that stay the same. Write a kept letter plain if it stays 1, or with a bar if it stays 0.\n\nOne loop wraps round the edge: columns 00 and 10 differ only in B. A and C stay 0 there, so it reads ĀC̄.',
    state: { scene: 'kmap', ones: ['000', '010', '011', '111'], loops: ["A'C'", 'BC'], mark: '010' },
    foot: 'Ā, read "A bar", is 1 when A is 0. AB means A AND B, and + means OR.' },

  { name: 'A loop of four', mode: 'quiz', section: 4,
    task: 'This loop of four wraps round the edge. What does its term read?',
    options: [
      { label: 'C̄', right: true, why: 'A and B both change inside the loop. Only C stays the same, at 0.' },
      { label: 'C', why: 'C does stay the same, but it stays at 0. A kept letter that stays 0 needs a bar. Plain C would mean C is 1.' },
      { label: 'B̄C̄', why: 'B changes inside this loop. Column 00 has B at 0, and column 10 has B at 1. An input that changes drops out.' },
      { label: 'ĀC̄', why: 'That reads the top row on its own. This loop takes both rows, so A changes from 0 to 1. Drop A as well.' },
    ],
    why: 'A changes between the rows, and B between columns 00 and 10. Only C stays the same, at 0. So the term is **C̄**.',
    state: { scene: 'kmap', ones: ['000', '010', '100', '110'], loops: 'auto', ask: 'term', mark: '100' },
    foot: 'Picture the map rolled into a tube, so its two ends meet.' },

  { name: 'The vote, worked', mode: 'explore', section: 5,
    text: 'Three sensors, A, B and C, watch one hazard. Any two of them trip the plant, and T is the trip.\n1. Write a term for each row with a 1: T\u00a0=\u00a0ĀBC\u00a0+\u00a0AB̄C\u00a0+\u00a0ABC̄\u00a0+\u00a0ABC.\n2. Loop column 11. A changes, so drop it: T\u00a0=\u00a0BC\u00a0+\u00a0AB̄C\u00a0+\u00a0ABC̄.\n3. Loop 01 and 11 in the bottom row. B changes: T\u00a0=\u00a0BC\u00a0+\u00a0AC\u00a0+\u00a0ABC̄.\n4. Loop 11 and 10 in the bottom row. C changes: **T\u00a0=\u00a0BC\u00a0+\u00a0AC\u00a0+\u00a0AB**.',
    state: { scene: 'kmap', ones: ['011', '101', '110', '111'], loops: ['BC', 'AC', 'AB'], out: 'T', show: ['map', 'gates'], count: true, in: '110' },
    foot: 'One term per row would need eight gates: four 3-input ANDs, three NOTs and an OR.' },

  { name: 'Now you', mode: 'quiz', section: 5,
    task: 'Now you: loop this map with the fewest, biggest groups. What is Y?',
    options: [
      { label: 'Y = C + AB', right: true, why: 'Columns 01 and 11 make a group of four: C. Cell 110 pairs with 111 beside it: AB.' },
      { label: 'Y = ĀC + AC + AB', why: 'Those pairs work, but the four cells in columns 01 and 11 make one group. A bigger group gives a shorter term: just C.' },
      { label: 'Y = C + ABC̄', why: 'That loops cell 110 on its own. It can pair with 111 beside it, even though 111 is already in a loop.' },
      { label: 'Y = B + C', why: 'A loop for B would take in cell 010, which holds a 0. A loop must never hold a 0.' },
    ],
    why: '1. Columns 01 and 11 make a group of four: C.\n2. Cell 110 pairs with 111 beside it: AB.\nSo **Y = C + AB**.',
    state: { scene: 'kmap', ones: ['001', '011', '101', '111', '110'], loops: 'auto', ask: 'expr', mark: '110' },
    foot: 'Loop the biggest groups first: 8, then 4, then 2, then any lone 1.' },

  { name: 'Four inputs', mode: 'explore', section: 6,
    text: 'Four inputs give 16 rows, so the map is 4\u00a0×\u00a04. Rows are AB and columns are CD, both in the order 00, 01, 11, 10.\n\nNow the top and bottom rows touch as well. So the four corners make one group. A and C change, so they drop. B and D stay 0, so it reads B̄D̄. Tap cells to make groups of your own.',
    read: 'Four inputs give 16 rows, so the map is 4\u00a0×\u00a04. Rows are AB and columns are CD, both in the order 00, 01, 11, 10.\n\nNow the top and bottom rows touch as well. So the four corners make one group. A and C change, so they drop. B and D stay 0, so it reads B̄D̄.',
    state: { scene: 'kmap', vars: 'ABCD', ones: [0, 2, 8, 10], loops: 'auto', tap: true, mark: '0000', controls: ['clear'] },
    foot: 'On a 4 × 4 map, a group can hold 1, 2, 4, 8 or 16 cells.' },

  { name: 'A reversing starter', mode: 'quiz', section: 6,
    text: 'Take the forward coil, K, of a reversing starter. F is 1 while forward is pressed. H is 1 while K\'s seal-in contact is closed. S is 1 while stop is not pressed. R is 1 while the reverse contactor is in. K gets power when S is 1, R is 0, and F or H is 1.',
    task: 'Both loops are pairs. How many letters does each loop\'s term keep?',
    read: 'Take the forward coil, K, of a reversing starter. F is 1 while forward is pressed. H is 1 while K\'s seal-in contact is closed. S is 1 while stop is not pressed. R is 1 while the reverse contactor is in. K gets power when S is 1, R is 0, and F or H is 1. Both loops on its map are pairs. How many letters does each loop\'s term keep?',
    answer: { value: 3, decimals: 0, slips: [
      { value: 4, why: 'That keeps every letter, as a lone cell does. A pair drops the one input that changes inside it.' },
      { value: 2, why: 'That is what a group of four keeps. A pair drops just one input, so it keeps three of the four.' },
      { value: 1, why: 'That is what a group of eight keeps. These loops hold two cells each, so each drops only one letter.' },
    ] },
    hint: 'Count the inputs. Then take off one, for the input that changes inside a pair.',
    why: 'A pair drops the one input that changes, so it keeps 4 − 1 = **3** letters.\n1. Rows 01 and 11: F changes, so HSR̄.\n2. Rows 11 and 10: H changes, so FSR̄.',
    state: { scene: 'kmap', vars: 'FHSR', out: 'K', ones: ['0110', '1110', '1010'], loops: 'auto', ask: 'term', mark: '1110' },
    foot: 'The overload is left out only to keep four inputs. A real starter always keeps it, in series with stop.' },

  { name: 'The rung you already wire', mode: 'synthesise', section: 6,
    text: 'Both terms share SR̄. Take it out, just as 3x + 3y = 3(x + y): **K = (F + H)SR̄**. The lamp stands for coil K.\n\nForward and seal-in sit in parallel. They are in series with stop and the reverse contactor\'s NC contact. Your real rung also has the overload, in series with stop. Tap the contacts to try it.',
    read: 'Both terms share SR̄. Take it out, just as 3x + 3y = 3(x + y): **K = (F + H)SR̄**. The lamp stands for coil K.\n\nForward and seal-in sit in parallel. They are in series with stop and the reverse contactor\'s NC contact. Your real rung also has the overload, in series with stop.',
    state: { scene: 'rung', rung: "(F + H)·S·R'", label: true, out: 'K', chips: false, table: false, names: { H: 'seal-in', S: 'stop', R: 'reverse' }, in: { F: 1, H: 0, R: 0, S: 1 } },
    foot: 'The seal-in is K\'s own contact, wired across the forward button. It holds K in after you let go. A later lesson shows how that gives memory.' },

  { name: 'The interlock', mode: 'quiz', section: 6,
    task: 'Forward is pressed, and stop is not. But the reverse contactor is in. Does coil K get power?',
    options: [
      { label: 'No: the reverse NC contact is open', right: true, why: 'R is 1, so the R̄ contact is open. One contactor in stops the other: that is the interlock.' },
      { label: 'Yes: forward is pressed and stop is not', why: 'That forgets the last contact in series, R̄. With the reverse contactor in, that contact is open. So no current reaches the coil.' },
      { label: 'Yes: the seal-in holds the coil in', why: 'The seal-in only closes once K is already in. Here K is out, so H is 0 and adds nothing.' },
      { label: 'No: the seal-in contact is open', why: 'Forward and seal-in sit in parallel, so either one is enough. Forward is pressed, so that branch is closed.' },
    ],
    why: '1. F + H = 1, and S = 1.\n2. R = 1, so R̄ = 0: that NC contact is open.\nSo **no power**. That is the interlock.',
    state: { scene: 'rung', rung: "(F + H)·S·R'", label: true, out: 'K', chips: false, table: false, names: { H: 'seal-in', S: 'stop', R: 'reverse' }, in: { F: 1, H: 0, R: 1, S: 1 }, ask: 'out' },
    foot: 'The map only describes the interlock. It stays a hard-wired contact, often with a mechanical interlock too.' },
];
