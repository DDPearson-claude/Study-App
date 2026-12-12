// canvas: logic
// Lesson i5: Combinational circuits. The two-out-of-three vote as gates (no memory), the half adder, the full
// adder, the 4-bit ripple adder (7 + 3, then 7 − 3 in two's complement), the 2-to-4 decoder, the multiplexer and
// the demultiplexer. The start-stop rung that fails the "combinational" test is said in words only.
// cardTap: for the still guide only, taps the drawing's own switches (by their labels) so a still shows where
// the step ends up.
function cardTap(labels) {
  labels.forEach(function (lab) {
    var h = Array.prototype.find.call(document.querySelectorAll('#scene .hit'), function (e) { return (e.getAttribute('aria-label') || '').indexOf(lab) === 0; });
    if (h) h.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true }));
  });
}
const VOTE = ['011', '101', '110', '111'];
const STEPS = [
  { name: 'Same inputs, same outputs', mode: 'explore', section: 1,
    text: 'Here is a quick test. Look only at the inputs as they are now. Can you always say what every output is? Then it is a [[combinational circuit]]: it has no memory.\n\nThe two-out-of-three vote passes. Flip the sensors: the same inputs always give the same T. Your start-stop rung fails. With no button pressed, the motor may be running or stopped. It depends which button you pressed last.',
    read: 'Here is a quick test. Look only at the inputs as they are now. Can you always say what every output is? Then it is a [[combinational circuit]]: it has no memory.\n\nThe two-out-of-three vote passes: the same inputs always give the same T. Your start-stop rung fails. With no button pressed, the motor may be running or stopped. It depends which button you pressed last.',
    state: { scene: 'kmap', ones: VOTE, out: 'T', show: ['table', 'gates'], in: '011' },
    foot: 'Every input here is a clean 0 or 1, and the gates switch at once.' },

  { name: 'No memory needed', mode: 'quiz', section: 1,
    task: 'The sensors now read A = 1, B = 0 and C = 1. Can you say what T is, without knowing what came before?',
    options: [
      { label: 'Yes: T is 1', right: true, why: 'A and C both call for a trip, and any two are enough. The inputs now fix T.' },
      { label: 'Yes: T is 0', why: 'That treats the vote as needing all three sensors. It needs any two, and A and C both call. So T is 1.' },
      { label: 'No: it depends which sensor called first', why: 'Order only matters to a circuit with memory. The vote has none, so only the inputs now count.' },
      { label: 'No: it depends what T was before', why: 'That is true of your start-stop rung, which has memory. The vote has none: its inputs now fix T.' },
    ],
    why: 'The vote has no memory, so the inputs now fix T. A and C both call, and any two trip. So **T = 1**.',
    state: { scene: 'kmap', ones: VOTE, out: 'T', show: ['gates'], in: '101', ask: 'out' },
    foot: 'The vote is T = AB + BC + AC: three AND gates and an OR gate.' },

  { name: 'Adding two bits', mode: 'explore', section: 2,
    text: 'What is 1 + 1 in binary? It is 2, written 10. So you write 0 and carry 1, just as 5 + 5 makes 10.\n\nTap A and B through all four patterns. The sums read 0, 1, 1, 0: that is XOR. The carries read 0, 0, 0, 1: that is AND. Together they make a [[half adder]].',
    read: 'What is 1 + 1 in binary? It is 2, written 10. So you write 0 and carry 1, just as 5 + 5 makes 10.\n\nDown the table, the sums read 0, 1, 1, 0: that is XOR. The carries read 0, 0, 0, 1: that is AND. Together they make a [[half adder]].',
    still: function () { cardTap(['Switch B,', 'Switch A,', 'Switch B,']); },
    state: { scene: 'half', in: '00', fill: 'visit' },
    foot: 'Binary 10 is one 2 and no 1s, just as ordinary 10 is one ten and no units.' },

  { name: 'Adding three bits', mode: 'explore', section: 3,
    text: 'What if a carry comes in from the column before? Then three bits add: A, B and the carry in, Cin. They add to 0, 1, 2 or 3, which is 00, 01, 10 or 11.\n\nThe right-hand bit is the sum, S. The left-hand bit is the carry out, Cout. A [[full adder]] does this with two half adders. The first adds A and B. The second adds Cin to that sum. Either one can make a carry, so an OR gate passes it on.',
    state: { scene: 'full', in: '100', halves: true, fill: 'visit' },
    foot: 'Cout is 1 when two or three inputs are 1: the two-out-of-three vote again.' },

  { name: 'A carry comes in', mode: 'quiz', section: 3,
    task: 'A is 1, B is 0, and a carry comes in. What are Cout and S?',
    options: [
      { label: 'Cout 1, S 0', right: true, why: '1 + 0 + 1 = 2, which is 10 in binary. So the sum bit is 0 and the carry out is 1.' },
      { label: 'Cout 0, S 1', why: 'That adds only A and B: 1 + 0 = 1. The carry in counts too, so the total is 2.' },
      { label: 'Cout 1, S 1', why: 'That is a total of 3, which needs all three bits at 1. Here B is 0, so the total is 2.' },
      { label: 'Cout 0, S 0', why: 'That is a total of 0. Two of the three bits are 1 here, so the total is 2.' },
    ],
    why: '1. Add the three bits: 1 + 0 + 1 = 2.\n2. Write 2 in binary: 10.\n3. The left bit is Cout, the right bit S: **Cout 1, S 0**.',
    state: { scene: 'full', in: '101', halves: true, ask: 'out' },
    foot: 'Three bits add to 3 at most, so two output bits are always enough.' },

  { name: 'A carry ripples left', mode: 'explore', section: 4,
    text: 'Four full adders add two 4-bit numbers, one column each. The 1s column is on the right. Each Cout feeds the Cin of the column to its left, so the carry ripples left.\n\nHere 0111 + 0011 is 7 + 3 = 10. Each column that adds to 2 or more passes a carry. Tap a bit so a column adds to 1, and the ripple stops there.',
    read: 'Four full adders add two 4-bit numbers, one column each. The 1s column is on the right. Each Cout feeds the Cin of the column to its left, so the carry ripples left.\n\nHere 0111 + 0011 is 7 + 3 = 10. Each column that adds to 2 or more passes a carry. Where a column adds to 1 or less, the ripple stops.',
    state: { scene: 'adder', a: '0111', b: '0011', totals: true },
    foot: 'Four bits hold 0 to 15. A carry out of the 8s column means the answer needs a fifth bit.' },

  { name: 'Now you: count the carries', mode: 'quiz', section: 4,
    task: 'Now you: add 0011 and 0101. How many columns pass a carry to the left?',
    answer: { value: 3, decimals: 0, slips: [
      { value: 1, why: 'Only the 1s column holds two 1s of its own. But a carry in plus one bit also makes 2. Check the 2s and 4s columns with their carries.' },
      { value: 2, why: 'Check the 4s column: 0 + 1 and the carry in make 2. So it passes a carry too.' },
      { value: 4, why: 'The 8s column adds 0 + 0 + 1 = 1. That is less than 2, so it passes no carry.' },
    ] },
    hint: 'Work from the right. A column passes a carry when it adds to 2 or more, counting its carry in.',
    why: '1. 1s: 1 + 1 = 2. Sum 0, carry 1.\n2. 2s: 1 + 0 + 1 = 2. Sum 0, carry 1.\n3. 4s: 0 + 1 + 1 = 2. Sum 0, carry 1.\n4. 8s: 0 + 0 + 1 = 1. Sum 1, no carry.\nSo **3** columns carry, and the sum is 1000: 8.',
    state: { scene: 'adder', a: '0011', b: '0101', ask: 'sum' },
    foot: '3 + 5: example numbers, small enough to check by hand.' },

  { name: 'Taking away by adding', mode: 'explore', section: 4,
    text: 'The same adder can take away. To work out 7 − 3, it adds −3.\n1. Make −3 in two\'s complement: flip 0011 to 1100, then add 1. That gives 1101.\n2. Add 0111 + 1101 as before: 10100.\n3. Drop the fifth bit, the carry out of the 8s column: 0100.\nSo 7 − 3 = **4**.',
    state: { scene: 'adder', a: '0111', b: '1101', signed: true, fifth: 'drop', taps: false },
    foot: 'Here the 8s column counts as −8, so 1101 is −8 + 4 + 1 = −3.' },

  { name: 'A code in, one line out', mode: 'explore', section: 5,
    text: 'How do you turn a binary number into one live wire out of four? Use a [[decoder]]. Code switches A and B make a number. Only the output with that number lights: code 10 is 2, so output 2.\n\nOutput 2 is the AND term AB̄, on only when A is 1 and B is 0. An encoder does the reverse: one input on, its number out.',
    state: { scene: 'decoder', in: '10' },
    foot: 'Decoders pick out memory addresses and light 7-segment displays.' },

  { name: 'A selector made of gates', mode: 'explore', section: 6,
    text: 'How do you send one of four signals down one wire? On a panel, you turn a selector switch. A [[multiplexer]] is a selector switch made of gates.\n\nThe select bits, S1 and S0, make a number. That number picks the input: select 10 is 2, so D2 gets through. Switch the view to Gates. A decoder turns on one AND gate, and an OR joins all four.',
    read: 'How do you send one of four signals down one wire? On a panel, you turn a selector switch. A [[multiplexer]] is a selector switch made of gates.\n\nThe select bits, S1 and S0, make a number. That number picks the input: select 10 is 2, so D2 gets through.',
    state: { scene: 'mux', in: '011010', controls: ['view'] },
    foot: 'This one passes only 0s and 1s. A panel selector switch passes any voltage up to its rating.' },

  { name: 'One in, four out', mode: 'synthesise', section: 6,
    text: 'A demultiplexer does the opposite. It sends one input, D, to whichever output the select bits pick.\n\nInside is the decoder from before. It turns on one AND gate. An AND passes its data only while its other input is 1, so only the chosen output copies D. Tap D, S1 and S0 to steer it.',
    read: 'A demultiplexer does the opposite. It sends one input, D, to whichever output the select bits pick.\n\nInside is the decoder from before. It turns on one AND gate. An AND passes its data only while its other input is 1, so only the chosen output copies D.',
    state: { scene: 'demux', in: '110' },
    foot: 'Each extra select bit doubles the choices: 1 bit picks from 2, 2 bits from 4, 3 bits from 8.' },

  { name: 'Which input?', mode: 'quiz', section: 6,
    task: 'The select bits are 01. Which data input reaches Y?',
    options: [
      { label: 'D1', right: true, why: 'S1 is the 2s bit and S0 the 1s bit. So 01 is 1, and D1 gets through.' },
      { label: 'D2', why: 'That reads the bits the wrong way round. S1 is the 2s bit, and here it is 0. So 01 is 1, not 2.' },
      { label: 'D0', why: 'That reads only S1, which is 0. Both select bits make the number, and 01 is 1.' },
      { label: 'All four at once', why: 'The decoder turns on one AND gate only. The other three pass nothing, whatever their data.' },
    ],
    why: '1. S1 is the 2s bit, S0 the 1s bit.\n2. Select 01 is 0 + 1 = 1.\n3. The decoder turns on AND gate 1 only.\nSo **D1** reaches Y.',
    state: { scene: 'mux', view: 'gates', in: '111101', ask: 'pick' },
    foot: 'All four data inputs are 1 here, so Y alone cannot tell you which one got through.' },
];
