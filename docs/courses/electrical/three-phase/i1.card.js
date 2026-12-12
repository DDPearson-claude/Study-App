// canvas: threephase
// Lesson i1: Three phases from one machine. The turning star stands for the generator: three arrows 120° apart,
// each the current into one of three identical heaters, 10 A peak and 10 Ω each (example values). The neutral is
// its trace on the waves, the arrows laid head to tail, and its arrow and value on the load band. No readouts: every
// value's home is the canvas (the load band's values, the pens, the power band's total).
const LESSON = { Ipk: 10, Rt: 10 };
const STEPS = [
  { name: 'Three coils, three waves', mode: 'explore', section: 1,
    text: 'What if three coils sat round one turning magnet? Each coil would give its own sine wave. Each coil feeds a heater. Each arrow here is one heater\'s current: L1, L2 and L3. A heater\'s current keeps in step with its coil\'s voltage.\n\nThe arrows turn together, once each cycle. Each tip\'s height draws its wave on the right. Pause it, then drag L1\'s tip round.',
    read: 'What if three coils sat round one turning magnet? Each coil would give its own sine wave. Each coil feeds a heater. Each arrow here is one heater\'s current: L1, L2 and L3. A heater\'s current keeps in step with its coil\'s voltage.\n\nThe arrows turn together, once each cycle. Each tip\'s height draws its wave on the right.',
    state: { view: 'turn', spin: true, controls: ['play', 'ang', 'drag'] },
    foot: 'Each wave is a line\'s current into a heater, 10 A at its peak: an example value.' },

  { name: 'A third of a cycle apart', mode: 'explore', section: 1,
    text: 'Why are the waves spread out? The magnet reaches each coil a third of a turn after the last. So each wave peaks a third of a cycle, 120°, after the one before.\n\nEach coil and its wave is a [[phase]]. Here a phase means one of the three supplies. It does not mean an angle.',
    state: { view: 'turn', deg: 90, controls: ['ang'] },
    foot: 'All three waves have the same size and the same frequency.' },

  { name: 'The order of the peaks', mode: 'explore', section: 2,
    text: 'In what order do the peaks come? L1 first, then L2, then L3. That order is the [[phase sequence]]. A three-phase motor turns the way the sequence goes.\n\nSwitch on Swap L2 and L3. The order turns round, so the motor would turn the other way.',
    read: 'In what order do the peaks come? L1 first, then L2, then L3. That order is the [[phase sequence]]. A three-phase motor turns the way the sequence goes.\n\nSwap L2 and L3, and the order turns round. So the motor turns the other way.',
    state: { view: 'turn', seq: true, controls: ['swap', 'play'] },
    foot: 'There are only two orders: L1, L2, L3, or the reverse.' },

  { name: 'A motor runs backwards', mode: 'quiz', section: 2,
    task: 'A newly fitted pump motor runs backwards. Which change makes it turn the right way?',
    options: [
      { label: 'Swap the L1 and L2 leads', right: true, why: 'Any two lines will do. The peaks now reach it L2, L1, L3. Starting from L1, that reads L1, L3, L2: the reverse order.' },
      { label: 'Move each lead one terminal along', why: 'The motor then sees L2, L3, L1. That is the same order, just starting from L2. So it still runs backwards.' },
      { label: 'Swap L1 and L2, then L2 and L3', why: 'Each swap reverses the order. The second swap turns it back again. So the motor still runs backwards.' },
    ],
    why: 'Swap any two lines and the order reverses, so the motor reverses. The picture shows the reversed order: L1, L3, L2.',
    state: { view: 'turn', seq: true, swap: true, ask: 'seq', controls: [] },
    foot: 'Isolate, lock off and prove dead before you touch a motor\'s leads.' },

  { name: 'One return wire', mode: 'explore', section: 3,
    text: 'Three separate supplies would need six wires, a line and a return each. Join the three returns into one wire, the [[neutral]]. It carries the three line currents added together.\n\nWatch the arrows on the load. Each line\'s current grows, shrinks and reverses. The neutral\'s trace, N, stays flat at 0 A.',
    read: 'Three separate supplies would need six wires, a line and a return each. Join the three returns into one wire, the [[neutral]]. It carries the three line currents added together.\n\nEach line\'s current grows, shrinks and reverses. The neutral\'s trace, N, stays flat at 0 A.',
    state: { view: 'turn', spin: true, ntrace: true, load: true, controls: ['play'] },
    foot: 'Three identical heaters, 10 Ω each: an example value.' },

  { name: 'Head to tail', mode: 'explore', section: 3,
    text: 'Why zero? Give each phase the same load, a [[balanced]] load. Equal voltages into equal heaters give equal currents, 120° apart. Lay their arrows head to tail. Three turns of 120° make 360°, so the path closes.\n\nThe rule: balanced currents add to **zero at every instant**. Turn the slider: the triangle never opens.',
    read: 'Why zero? Give each phase the same load, a [[balanced]] load. Equal voltages into equal heaters give equal currents, 120° apart. Lay their arrows head to tail. Three turns of 120° make 360°, so the path closes.\n\nThe rule: balanced currents add to **zero at every instant**. As the arrows turn, the triangle never opens.',
    state: { view: 'turn', tail: true, ntrace: true, deg: 0, controls: ['ang'] },
    foot: 'Balanced means the same load on each phase: here, three equal heaters.' },

  { name: 'The moment L1 peaks', mode: 'explore', section: 4,
    text: 'Say each line peaks at 10 A. Check the moment L1 peaks. Each current is its arrow\'s height. For a 10 A arrow, that is 10 A × the sine of its angle from flat.\n1. Write the sum: i1 + i2 + i3.\n2. Put in L1, straight up: 10 + i2 + i3.\n3. L2 is 120° behind L1, so 30° below flat. Its height is 10 × sin 30° = 5 A, downwards: 10 − 5 + i3.\n4. L3 is the same: 10 − 5 − 5.\n5. Add: **0 A** in the neutral.',
    state: { view: 'turn', deg: 90, ntrace: true, load: true, controls: [] },
    foot: '10 A goes out on L1, and 5 A comes back on each of L2 and L3.' },

  { name: 'Now you: L2\'s current', mode: 'quiz', section: 4,
    task: 'At another moment, L1 and L3 each carry 5 A out to their heaters. How much current comes back along L2?',
    answer: { value: 10, unit: 'A', decimals: 0, accept: [-10], slips: [
      { value: 5, why: 'That is what L1 or L3 carries. L2 must carry back both of theirs at once: 5 + 5.' },
      { value: 0, why: 'That is the neutral\'s current. The neutral carries nothing, so L2 carries back all that L1 and L3 send out.' },
      { value: 15, why: 'That adds all three as plain numbers. The three currents add to zero, so L2 just balances the other two.' },
    ] },
    hint: 'The three currents add to zero. So 5 + i2 + 5 = 0.',
    why: '1. The three add to zero: i1 + i2 + i3 = 0.\n2. Put in L1 and L3: 5 + i2 + 5 = 0.\n3. So i2 = −10 A: **10 A** comes back along L2.\nL2 is at the bottom of its wave.',
    state: { view: 'turn', deg: 30, ntrace: true, load: true, ask: 'i2', controls: [] },
    foot: 'The same three equal heaters: a balanced load.' },

  { name: 'A thin neutral, or none', mode: 'explore', section: 5,
    text: 'If the neutral carries nothing, what can you save? A wire with no current need not be big. So it can be thinner, where the wiring rules allow.\n\nOr it can go. Many ships run their main three-phase supply at 440 V on three wires. Each line\'s current just comes back along the other two.',
    state: { view: 'turn', spin: true, load: true, neutral: 'none', controls: ['play'] },
    foot: 'Three wires instead of six: half the copper of three separate single-phase circuits.' },

  { name: 'Three heaters together', mode: 'quiz', section: 5,
    text: 'A heater\'s power is `p = i²R`. On its own, it falls to zero twice each cycle.',
    task: 'The three heaters pulse a third of a cycle apart. What does their total power do?',
    options: [
      { label: 'It holds steady', right: true, why: 'As one heater\'s power falls, the other two rise. Added at any instant, they give the same total.' },
      { label: 'It falls to zero twice each cycle', why: 'That is one heater on its own. The three never dip together. When one is at zero, the other two are well up.' },
      { label: 'It pulses up to three times as high', why: 'That stacks the three peaks as if they came together. They come a third of a cycle apart, so they never stack up.' },
    ],
    why: 'When one heater dips, the other two make up the difference. So the total is a flat line.',
    state: { view: 'turn', deg: 60, power: true, ask: 'p', controls: [] },
    foot: 'Three 10 Ω heaters, each peaking at 10 A: example values.' },

  { name: 'Power that never dips', mode: 'synthesise', section: 6,
    text: 'Now watch all three heaters together. Their humps rise and fall in turn. The total stays flat at 1500 W. The neutral\'s trace, N, stays at zero.\n\nAt the moment L1 peaks, its heater gives 10² × 10 = 1000 W. The other two give 5² × 10 = 250 W each. 1000 + 250 + 250 = **1500 W**.',
    state: { view: 'turn', spin: true, power: true, ntrace: true, controls: ['play'] },
    foot: 'Real loads seldom match exactly, so a real neutral usually carries some current.' },

  { name: 'One phase alone', mode: 'quiz', section: 6,
    task: 'Now only L1\'s heater is on. L1 peaks at 10 A. What does the neutral carry at that moment?',
    options: [
      { label: '10 A', right: true, why: 'With one heater on, nothing cancels its current. It all comes back on the neutral.' },
      { label: '0 A', why: 'That holds only for a balanced load. Here L2 and L3 carry nothing, so nothing cancels L1\'s current.' },
      { label: '5 A', why: 'That is what L2 and L3 each carry back on a balanced load. Here they are off, so the neutral carries it all.' },
      { label: '30 A', why: 'That adds three 10 A peaks. But only L1 is on, and peaks never come together anyway.' },
    ],
    why: 'The neutral carries the three currents added: 10 + 0 + 0 = 10 A. One phase alone sends all its current back that way.',
    state: { view: 'turn', only: 'L1', deg: 90, ntrace: true, power: true, ask: 'iN', controls: [] },
    foot: 'One 10 Ω heater on L1. L2 and L3 carry no load.' },
];
