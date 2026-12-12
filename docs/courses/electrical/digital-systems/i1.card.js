// canvas: bits
// Lesson i1: Numbers in binary. A row of switches with a lamp and a column value over each; under it the total,
// the pattern count, the number to make, hex groups, a BCD display or two's complement (canvas/bits.js).
// Bit patterns and hex digits are picked from options, never typed (the typed field reads 100101 as "100,101").
// Card questions use other numbers than the panel's worked examples and its "now you" answers.
const LESSON = { n: { min: 1, max: 8, value: 3 } };
// For the still guide: press the step's own buttons, by their words, so its picture shows the finished state.
function cardPress(labels) {
  labels.forEach(function (t) {
    var b = Array.prototype.find.call(document.querySelectorAll('.kc-controls button'), function (e) { return e.textContent === t && e.offsetParent !== null; });
    if (b) b.click();
  });
}
const STEPS = [
  { name: 'Each switch doubles it', mode: 'explore', section: 1,
    text: 'How many numbers can a row of on-off switches hold? Each switch holds one [[bit]]: a 0 or a 1.\n\nSlide to add switches. Each new switch can be off or on for every old pattern. So each one you add doubles the count. Tap a switch, and the grid marks the new pattern.',
    read: 'How many numbers can a row of on-off switches hold? Each switch holds one [[bit]]: a 0 or a 1. Each new switch can be off or on for every old pattern. So each one you add doubles the count: three switches make 8 patterns.',
    state: { n: 3, bits: '101', patterns: true, total: false, values: false, controls: ['n'] },
    foot: 'A transistor switch is driven fully on or fully off: high is 1, and low is 0.' },

  { name: 'Each column is worth double', mode: 'explore', section: 2,
    text: 'What is binary 1011 worth? Each column is worth double the one to its right: 8, 4, 2 and 1.\n\nThe rule: add up the columns that hold a 1. So 1011 is 8 + 0 + 2 + 1 = **11**. Tap a switch, and the total jumps by its column value.',
    read: 'What is binary 1011 worth? Each column is worth double the one to its right: 8, 4, 2 and 1. The rule: add up the columns that hold a 1. So 1011 is 8 + 0 + 2 + 1 = **11**.',
    state: { n: 4, bits: '1011' },
    foot: 'An on-off PLC input is a bit too. Each one writes to its own bit in memory.' },

  { name: 'Read one yourself', mode: 'quiz', section: 2,
    task: 'Now you. What is binary 11001 worth?',
    state: { n: 5, bits: '11001', ask: 'total', taps: false },
    answer: { value: 25, decimals: 0, slips: [
      { value: 19, why: 'That reads the columns from the wrong end. The right-hand bit is always worth 1. So the left-hand 1 here is worth 16.' },
      { value: 7, why: 'That drops the two 0s and reads 111. The 0s still hold their places. So the left-hand 1 is worth 16, not 4.' },
      { value: 3, why: 'That counts the 1s. Each 1 is worth its column value, so add 16, 8 and 1.' }] },
    hint: 'Write 16, 8, 4, 2 and 1 over the bits. Then add the columns that hold a 1.',
    why: '1. Put the column values over the bits: 16, 8, 4, 2, 1 over 1, 1, 0, 0, 1.\n2. Keep each value with a 1 under it: 16 + 8 + 0 + 0 + 1.\n3. Add them up: 16 + 8 + 0 + 0 + 1 = **25**.',
    foot: 'The right-hand bit is always worth 1.' },

  { name: 'Take off the biggest column', mode: 'explore', section: 3,
    text: 'How do you write 45 in binary? Go down the columns, biggest first.\n\nThe rule: if a column fits into what is left, write 1 and take it off. If not, write 0. Press Next column to take each step.',
    read: 'How do you write 45 in binary? Go down the columns, biggest first. The rule: if a column fits into what is left, write 1 and take it off. If not, write 0. So 45 is 101101.',
    state: { n: 6, target: 45, walk: true, controls: ['next'] },
    still: function () { cardPress(['Next column', 'Next column', 'Next column', 'Next column', 'Next column', 'Next column']); },
    foot: 'Check by adding the columns that hold a 1: 32 + 8 + 4 + 1 = 45.' },

  { name: 'Write one yourself', mode: 'quiz', section: 3,
    task: 'Now you. Write 37 in binary, using six switches.',
    state: { n: 6, bits: '000000', target: 37, ask: 'bits' },
    options: [
      { label: '100101', right: true, why: 'Right. 32 fits, leaving 5. Then 4 fits, leaving 1, and 1 fits.' },
      { label: '101001', why: 'Those are the right bits in reverse order. The biggest column, 32, sits on the left. Read as written, 101001 is 32 + 8 + 1 = 41.' },
      { label: '110101', why: 'That writes a 1 for 16. After you take off 32, only 5 is left. 16 will not fit into 5, so it gets a 0.' }],
    why: '1. Take off 32: 5 left. Write 1, then 0 for 16 and 0 for 8.\n2. Take off 4: 1 left. Write 1, then 0 for 2.\n3. Take off 1: 0 left. Write 1. Bits: **100101**.',
    foot: 'Six switches hold any whole number from 0 to 63.' },

  { name: 'One hex digit is four bits', mode: 'explore', section: 4,
    text: 'How do you read a long row of bits without losing your place? Split it into fours, from the right.\n\nRead each group on its own, with 8, 4, 2, 1. Four bits hold 0 to 15, so each group becomes one [[hexadecimal]] digit. Hex uses 0 to 9, then A to F for 10 to 15. Here 1101 is 13, which is D, and 0110 is 6: **D6**.',
    state: { bits: '1101 0110', group: 'hex' },
    foot: 'Kit usually groups bits in 8s, 16s or 32s, and each splits evenly into fours.' },

  { name: 'Group one yourself', mode: 'quiz', section: 4,
    task: 'Now you. What is 1010 0111 in hex?',
    state: { bits: '1010 0111', group: 'hex', ask: 'groups', taps: false },
    options: [
      { label: 'A7', right: true, why: 'Right. 1010 is 10, which is A, and 0111 is 7.' },
      { label: '107', why: 'That writes the left group as 10 in ordinary digits. In hex, 10 is one digit, A. Each group of four becomes exactly one hex digit.' },
      { label: '167', why: 'That is the whole number in ordinary counting: 128 + 32 + 4 + 2 + 1. Hex skips that sum. It swaps each group of four for one digit.' },
      { label: '7A', why: 'That swaps the groups round. The left group stays on the left, so its digit, A, comes first.' }],
    why: '1. Split it into fours: 1010 0111.\n2. Read each group with 8, 4, 2, 1: 10 and 7.\n3. Swap 10 for its hex digit, A: **A7**.',
    foot: 'Hex digits run 0 to 9, then A to F for 10 to 15.' },

  { name: 'Four bits for each digit', mode: 'explore', section: 5,
    text: 'How do bits drive the decimal digits on a meter\'s display? One simple code is [[binary-coded decimal]], or BCD. Each digit gets its own four bits.\n\nRead each group with 8, 4, 2, 1. Each group drives one digit: 0101 is 5 and 1001 is 9, so the display shows **59**. Tap a switch. A group worth 10 or more stays blank, as BCD does not use those patterns.',
    read: 'How do bits drive the decimal digits on a meter\'s display? One simple code is [[binary-coded decimal]], or BCD. Each digit gets its own four bits. Read each group with 8, 4, 2, 1. Each group drives one digit: 0101 is 5 and 1001 is 9, so the display shows **59**. The patterns 1010 to 1111 are not used.',
    state: { bits: '0101 1001', group: 'bcd' },
    foot: 'In plain binary, 59 is 111011. So check which code a device uses before you read its bits.' },

  { name: 'Flip every bit, then add 1', mode: 'explore', section: 6,
    text: 'A row of switches has no minus sign. So how does it hold −5? It uses [[two\'s complement]].\n\nThe rule: flip every bit, then add 1. Press Flip every bit, then Add 1. 0101 becomes 1010, then 1011. The left column counts as minus, so 1011 is −8 + 2 + 1 = **−5**.',
    read: 'A row of switches has no minus sign. So how does it hold −5? It uses [[two\'s complement]]. The rule: flip every bit, then add 1. 0101 becomes 1010, then 1011. The left column counts as minus, so 1011 is −8 + 2 + 1 = **−5**.',
    state: { n: 4, bits: '0101', signed: true, controls: ['flip', 'add1'] },
    still: function () { cardPress(['Flip every bit', 'Add 1']); },
    foot: 'A 0 in the left bit means zero or positive. A 1 there means negative.' },

  { name: 'Why it works', mode: 'explore', section: 6,
    text: 'Why use this code? Add +5 and −5 as plain numbers. 0101 + 1011 is 5 + 11 = 16, which is 10000.\n\nThe fifth bit has no switch, so four switches keep 0000. That is 0, just as 5 − 5 should be. So to take away 5, a circuit just adds −5. One adder does both jobs.',
    state: { n: 4, bits: '0101', plus: '1011' },
    foot: 'Half of the 16 patterns start with 1, for −1 to −8. The rest are 0 to +7.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. In eight switches, +5 is 00000101. Flip every bit and add 1: −5 is 11111011. The left column counts as −128, so eight bits run from −128 to +127.\n\nEach group of four still makes one hex digit. Press Flip every bit, then Add 1, and watch the total and the hex go back to +5.',
    read: 'Put it together. In eight switches, +5 is 00000101. Flip every bit and add 1: −5 is 11111011. The left column counts as −128, so eight bits run from −128 to +127. Each group of four still makes one hex digit. Flip every bit, then add 1, and you get +5 back.',
    state: { bits: '11111011', signed: true, group: 'hex', total: true, controls: ['flip', 'add1'] },
    foot: 'Nothing in the bits says which code they use. The circuit that reads them decides.' },

  { name: 'Read a negative', mode: 'quiz', section: 6,
    task: 'Four switches hold 1110, read in two\'s complement. What number is that?',
    state: { n: 4, bits: '1110', signed: true, ask: 'total', taps: false },
    answer: { value: -2, decimals: 0, slips: [
      { value: 14, why: 'That reads 1110 as a plain number. In two\'s complement the left column counts as minus. So it is worth −8, not 8.' },
      { value: -6, why: 'That treats the left bit as a plain minus sign in front of 110. The left column is worth −8, so add the rest to −8.' },
      { value: 2, why: 'That is the size without the sign. A 1 in the left bit means the number is negative.' }] },
    hint: 'Count the left column as −8. Then add the columns that hold a 1.',
    why: '1. Put the column values over the bits: −8, 4, 2, 1 over 1, 1, 1, 0.\n2. Keep each value with a 1 under it: −8 + 4 + 2 + 0.\n3. Add them up: −8 + 4 + 2 + 0 = **−2**.\nCheck: flip 1110 to 0001, then add 1. That gives 0010, which is +2.',
    foot: 'In the same way, eight bits run from −128 to +127.' },
];
