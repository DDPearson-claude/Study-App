// canvas: clock
// Lesson i7: Registers, counters and processors. The panel works a register loading 1011 (= 11), a shift register
// moving 1000 to 0100, 0010, 0001, the count for pulses 1 to 4, a 50 Hz clock halved to 3.125 Hz, 2, 3 and 4 address
// wires, and a fetch that moves PC from 0101 to 0110. So the card's own questions use other cases: 1011 shifted
// with 0 in (0101), the count after 0111 (1000), a 60 Hz clock as an example (3.75 Hz), and PC counting on from
// 1011 (1100). The memory scene's wire choice stops at 4 wires, all worked on the panel, so it has no question.
// A step's still (the read-through's picture) presses a button under the drawing as Dan would.
function stillPress(label, times) {
  var b = [].slice.call(document.querySelectorAll('.kc-controls button')).filter(function (e) { return e.textContent === label; })[0];
  for (var i = 0; b && i < times; i++) b.click();
}
const STEPS = [
  { name: 'Four bits on one clock', mode: 'explore', section: 1,
    text: 'How do you store a whole number, not just one bit? Put four D flip-flops side by side on one clock. That row is a [[register]].\n\nTap the switches, then press Clock. At the rising edge, every flip-flop copies its own input. The whole number loads at once, and stays until the next edge.',
    read: 'How do you store a whole number, not just one bit? Put four D flip-flops side by side on one clock. That row is a [[register]].\n\nAt the rising edge, every flip-flop copies its own input. The whole number loads at once, and stays until the next edge.',
    state: { scene: 'register', d: '1011', q: '0000', controls: ['clock'] },
    still: function () { stillPress('Clock', 1); },
    foot: 'The lamps are worth 8, 4, 2 and 1, so 1011 is 8 + 2 + 1 = 11.' },

  { name: 'A shift register', mode: 'explore', section: 1,
    text: 'Now wire each output into the next flip-flop\'s input. That is a shift register. At each rising edge, every bit moves one place to the right.\n\nPress Clock and watch the 1 move along. The first flip-flop takes its new bit from the switch marked in.',
    read: 'Now wire each output into the next flip-flop\'s input. That is a shift register. At each rising edge, every bit moves one place to the right. The first flip-flop takes its new bit from the switch marked in.',
    state: { scene: 'register', shift: true, q: '1000', controls: ['clock'] },
    foot: 'One clock wire feeds all four, so every bit moves at the same edge.' },

  { name: 'Shift it on', mode: 'quiz', section: 1,
    task: 'The shift register holds 1011, and the switch marked in is 0. What does it hold after one edge?',
    state: { scene: 'register', shift: true, q: '1011', ask: 'q' },
    options: [
      { label: '0101', right: true, why: 'Right. Every bit moves one place to the right. The 0 from in fills the left-hand place.' },
      { label: '0110', why: 'That moves the bits to the left. Here each output feeds the flip-flop on its right. So the bits move right, and you get 0101.' },
      { label: '1101', why: 'That brings the right-hand 1 round to the front. Nothing feeds it back. The new left-hand bit comes from in, which is 0.' },
    ],
    why: 'At each edge, every bit moves one place right.\n1. Start: 1011.\n2. Shift right, dropping the last 1: 101.\n3. Add the 0 from in on the left: **0101**.',
    foot: 'Each flip-flop copies the output on its left, all at the same edge.' },

  { name: 'Flip-flops that count', mode: 'explore', section: 2,
    text: 'How can flip-flops count pulses? Hold J and K at 1, so each one toggles. These act on the falling edge, 1 to 0. The circle at C1 marks it.\n\nThe clock feeds the first. Each output is the next one\'s clock. So each one toggles when the one before it falls. Press Clock to send a pulse.',
    read: 'How can flip-flops count pulses? Hold J and K at 1, so each one toggles. These act on the falling edge, 1 to 0. The circle at C1 marks it.\n\nThe clock feeds the first. Each output is the next one\'s clock. So each one toggles when the one before it falls.',
    state: { scene: 'counter', count: 2, controls: ['clock'] },
    foot: 'Drawn right to left, so Q0 sits on the right, where you read the smallest bit.' },

  { name: 'Seven, then?', mode: 'quiz', section: 2,
    task: 'The count is 0111, which is 7. What is it after the next pulse?',
    state: { scene: 'counter', count: 7, ask: 'count' },
    options: [
      { label: '1000', right: true, why: 'Right. Each fall clocks the next flip-flop. Q0, Q1 and Q2 all fall, and Q3 rises: 7 + 1 = 8.' },
      { label: '0110', why: 'That flips only the first flip-flop. But Q0 falls from 1 to 0, and that fall clocks Q1. The change runs along the row, so you get 1000.' },
      { label: '1111', why: 'That raises Q3 but keeps Q0, Q1 and Q2 at 1. The pulse toggles Q0 first, so it falls to 0. Each fall clocks the next, so Q1 and Q2 fall too, and only Q3 rises.' },
    ],
    why: 'Each flip-flop toggles when the one before it falls.\n1. Q0 falls: 0110.\n2. So Q1 falls: 0100.\n3. So Q2 falls: 0000.\n4. So Q3 rises: **1000**, which is 8.',
    foot: 'Each fall from 1 to 0 is a carry into the next column, as in your adder.' },

  { name: 'Each stage halves', mode: 'explore', section: 3,
    text: 'What frequency comes out of each stage? A toggling flip-flop goes up and down once for every two pulses fed in. So its output has half the frequency fed into it. Each stage halves it again.\n\nThe rule: n stages divide the clock by 2ⁿ, read as 2 to the power n. Four stages give 16 counts, 0 to 15. Press Clock and compare the lines.',
    read: 'What frequency comes out of each stage? A toggling flip-flop goes up and down once for every two pulses fed in. So its output has half the frequency fed into it. Each stage halves it again.\n\nThe rule: n stages divide the clock by 2ⁿ, read as 2 to the power n. Four stages give 16 counts, 0 to 15.',
    state: { scene: 'counter', count: 12, hz: 50, controls: ['clock'] },
    foot: 'A 50 Hz clock, as an example: 50 ÷ 16 = 3.125 Hz at the last stage.' },

  { name: 'Now you: a 60 Hz clock', mode: 'quiz', section: 3,
    task: 'Now a 60 Hz clock drives the same four stages. What frequency comes out of Q3, the last stage?',
    state: { scene: 'counter', count: 12, hz: 60, ask: 'freq' },
    answer: { value: 3.75, unit: 'Hz', decimals: 2, slips: [
      { value: 30, why: 'That halves once for the whole counter. Each stage halves again. So four stages halve it four times.' },
      { value: 15, why: 'That divides by 4, the number of stages. Four stages divide by 2⁴, which is 16, not 4.' },
      { value: 7.5, why: 'That is Q2, after three halvings. Q3 is one more stage, so halve once more.' },
    ] },
    hint: 'Halve 60 once for each of the four stages.',
    why: 'Each stage halves the frequency.\n1. Q0: 60 ÷ 2 = 30 Hz.\n2. Q1: 30 ÷ 2 = 15 Hz.\n3. Q2: 15 ÷ 2 = 7.5 Hz.\n4. Q3: 7.5 ÷ 2 = **3.75 Hz**, which is 60 ÷ 16.',
    foot: 'The 60 Hz clock is an example value.' },

  { name: 'Stop at nine', mode: 'explore', section: 3,
    text: 'What if you want one decimal digit, 0 to 9? Ten is 1010. It is the first count with Q3 and Q1 both at 1. So an AND gate on Q3 and Q1 first gives 1 at ten. It drives every flip-flop\'s clear input, R.\n\nClear inputs act at once, without waiting for an edge. So 1010 shows only as a brief spike, and the count goes 1001, then 0000. Press Clock twice to see it.',
    read: 'What if you want one decimal digit, 0 to 9? Ten is 1010. It is the first count with Q3 and Q1 both at 1. So an AND gate on Q3 and Q1 first gives 1 at ten. It drives every flip-flop\'s clear input, R.\n\nClear inputs act at once, without waiting for an edge. So 1010 shows only as a brief spike, and the count goes 1001, then 0000.',
    state: { scene: 'counter', count: 8, mod: 10, controls: ['clock'] },
    still: function () { stillPress('Clock', 2); },
    foot: 'A counter with 10 counts is called mod-10. On a 50 Hz clock it starts again 50 ÷ 10 = 5 times a second.' },

  { name: 'Places with addresses', mode: 'explore', section: 4,
    text: 'Where does a processor keep lots of numbers? In memory: numbered places, each reached by its address. The address [[bus]] is a set of wires that carries it, one bit on each.\n\nTap an address wire to light another place. Each extra wire doubles the places, as each extra binary column does. With the power off, RAM loses its contents, and ROM keeps them.',
    read: 'Where does a processor keep lots of numbers? In memory: numbered places, each reached by its address. The address [[bus]] is a set of wires that carries it, one bit on each.\n\nEach extra wire doubles the places, as each extra binary column does. With the power off, RAM loses its contents, and ROM keeps them.',
    state: { scene: 'memory', wires: 2, mem: 'both', addr: '10', controls: ['wires', 'power'] },
    foot: 'In a basic ROM, the bits are built in, as transistors that are there or not.' },

  { name: 'One fetch', mode: 'explore', section: 5,
    text: 'What does a processor do? It fetches an instruction from memory and carries it out. Then it fetches the next. The program counter, PC, holds the next address. The [[ALU]] does the sums.\n\nPress Step to walk one fetch. Pick a part to light it and the parts wired to it.',
    read: 'What does a processor do? It fetches an instruction from memory and carries it out. Then it fetches the next. The program counter, PC, holds the next address. The [[ALU]] does the sums.\n\nThe address goes out on the address bus, one way. The instruction comes back on the data bus, which runs both ways.',
    state: { scene: 'cpu', controls: ['step', 'part'] },
    still: function () { stillPress('Step', 2); },
    foot: 'Only the parts named here are drawn. A real processor has more.' },

  { name: 'From switches to a processor', mode: 'synthesise', section: 6,
    text: 'How do on-off switches become all this? One step at a time. Switches make gates. Gates make adders, and gates in a loop make flip-flops. Flip-flops make registers and counters. A clock says when they change.\n\nPress Add a stage to build it up.',
    read: 'How do on-off switches become all this? One step at a time. Switches make gates. Gates make adders, and gates in a loop make flip-flops. Flip-flops make registers and counters. A clock says when they change.',
    state: { scene: 'build', upto: 1, controls: ['next'] },
    still: function () { stillPress('Add a stage', 4); },
    foot: 'Each part is built mostly from the parts before it. The clock is the main extra.' },

  { name: 'Last one: count on', mode: 'quiz', section: 5,
    task: 'PC holds 1011, and the ALU has just acted. What does PC hold when the fetch ends?',
    state: { scene: 'cpu', pc: '1011', stage: 3, ask: 'pc' },
    options: [
      { label: '1100', right: true, why: 'Right. PC goes up by 1. 1011 is 11, and 11 + 1 = 12, which is 1100.' },
      { label: '1011', why: 'That leaves PC where it was. After each instruction, PC normally goes up by 1. That way it points at the next one.' },
      { label: '1010', why: 'That flips only the last bit and forgets the carry. The last bit falls from 1 to 0, so it carries into the next column, as in the counter.' },
    ],
    why: 'PC goes up by 1, carrying as the counter does.\n1. The right-hand 1 falls and carries: 1010.\n2. The next 1 falls and carries: 1000.\n3. The 0 rises to 1: **1100**, which is 12.',
    foot: 'The program counter is a register that counts: flip-flops in a row.' },
];
