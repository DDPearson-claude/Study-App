// canvas: stator
// Lesson i1, The rotating field: the stator's field view. Three coils 120° apart, each fed from its own phase, an
// example peak current of 10 A (the canvas's default Ipk), each coil's thin arrow and the thick arrow, the three added.
// The panel works the fields as L1 peaks (1.5 units) and Ns for four poles (1500 and 1800 rpm; now you: six poles,
// 1000 and 1200 rpm). So the card asks the field half a cycle on (direction) and a quarter of a cycle on (size),
// eight poles on 60 Hz (900 rpm), and two leads swapped on a two-pole 60 Hz motor (anticlockwise, 3600 rpm).
// The field view's rotor always turns clockwise, so no step shows the rotor with the leads swapped.
const STEPS = [
  { name: 'One coil alone', mode: 'explore', section: 1,
    text: 'What does one coil do on AC? Here only coil L1 is fed. Its arrow shows its field.\n\nThe field grows, shrinks, then flips to point the other way. But it always stays on one line. So one coil\'s field only pulses. It never turns.',
    state: { view: 'field', feed: 'L1', controls: ['play', 'ang'] },
    foot: 'Drawn slowed right down. On 50 Hz the current goes through 50 cycles every second.' },

  { name: 'Three coils, one field', mode: 'explore', section: 2,
    text: 'Now all three coils are fed, each from its own phase. Each thin arrow is one coil\'s field. The thick arrow is the three added together.\n\nThe thick arrow keeps the same length, and it turns. It points along each coil as that coil\'s current peaks. This is the [[rotating field]].',
    read: 'Now all three coils are fed, each from its own phase. Each thin arrow is one coil\'s field. The thick arrow is the three added together.\n\nThe thick arrow keeps the same length, and it turns. It points along each coil as that coil\'s current peaks. This is the [[rotating field]].',
    state: { view: 'field', controls: ['play', 'ang'] },
    foot: 'The three coils sit 120° apart round the stator, the fixed outer frame.' },

  { name: 'Half a cycle on', mode: 'quiz', section: 2,
    task: 'As L1 peaked, the thick arrow pointed up along coil L1. Half a cycle later, which way does it point?',
    options: [
      { label: 'Straight down, away from coil L1', right: true, why: 'Right. The field turns once each cycle: along L1, L2, L3, then back to L1. So half a cycle on, it has turned half a turn.' },
      { label: 'Straight up, along coil L1', why: 'That was half a cycle ago, as L1 peaked. The field does not stay with one coil. It turns on, following the peaks round.' },
      { label: 'Along coil L2', why: 'It pointed along coil L2 a third of a cycle after L1\'s peak. Half a cycle is further on. By now it has turned past coil L2.' },
      { label: 'Nowhere, as the fields cancel', why: 'They do not cancel. L1 is at its most negative, and L2 and L3 are both positive. Their three fields add up along one line.' },
    ],
    why: 'The field turns once each cycle. So half a cycle after L1\'s peak, it has turned half a turn. It points **straight down**, away from coil L1.',
    state: { view: 'field', deg: 180, spin: false, ask: 'dir', controls: [] },
    foot: 'Each current peaks at 10 A, an example value.' },

  { name: 'Add the arrows as L1 peaks', mode: 'explore', section: 3,
    text: 'Does the field really keep its size? Check the moment L1 peaks at 10 A. Call L1\'s field then 1 unit. L2 and L3 read −5 A, so their fields are half a unit, reversed. Each reversed arrow sits 60° from coil L1. Their sideways parts cancel. Only the part along coil L1 adds: the arrow × cos 60°.\n1. Start with coil L1: field = 1.\n2. Add the parts from L2 and L3: field = 1 + 0.5 × cos 60° + 0.5 × cos 60°.\n3. Put in cos 60° = 0.5: field = 1 + 0.25 + 0.25.\n4. Add: field = **1.5 units**, along coil L1.',
    state: { view: 'field', deg: 0, spin: false, units: true, controls: ['ang'] },
    foot: 'One unit is one coil\'s field at its 10 A peak.' },

  { name: 'A quarter of a cycle on', mode: 'quiz', section: 3,
    task: 'A quarter of a cycle on, L1 reads 0 A. How long is the thick arrow now?',
    options: [
      { label: '1.5 units', right: true, why: 'Right. Each arrow is 30° off the line between them. So each adds 0.87 × cos 30°, about 0.75, along that line. 0.75 + 0.75 = 1.5, the same as before.' },
      { label: '1.74 units', why: 'That adds the two arrows as if they pointed the same way. They sit 60° apart, so only part of each one adds. Each adds 0.87 × cos 30°, about 0.75.' },
      { label: '0.87 units', why: 'That is just one coil\'s arrow. Coils L2 and L3 both carry current now, so both arrows add. Only coil L1 is off.' },
    ],
    why: 'The arrows of L2 and L3 sit 60° apart, each 30° off the line between them. So each adds 0.87 × cos 30°, about 0.75. 0.75 + 0.75 = **1.5 units**, the same size as before.',
    state: { view: 'field', deg: 90, spin: false, units: true, ask: 'size', controls: [] },
    foot: 'The same example: each current peaks at 10 A.' },

  { name: 'More poles, slower field', mode: 'explore', section: 4,
    text: 'How fast does the field go round? With two [[poles]], one north and one south, it turns once each cycle. On 50 Hz that is 50 turns a second, or 3000 rpm.\n\nWith four poles, two sets of coils each fill half the stator. One cycle moves the field across one set: only half a turn. More poles, slower field. The field\'s speed is the [[synchronous speed]], Ns.',
    state: { view: 'field', poles: 4, readouts: ['Ns'], controls: ['poles', 'hz'] },
    foot: 'With more poles, one arrow stands for the whole ring of norths and souths.' },

  { name: 'The rule for Ns', mode: 'explore', section: 4,
    text: 'The rule to remember: `Ns = 120 × f ÷ P`. Read it as: the synchronous speed is 120, times the frequency, divided by the poles.\n\nNs is in rpm. f is the supply frequency in hertz. P is the number of poles. The 120 is 60 seconds in a minute, times 2. The 2 is there because P counts single poles, but each cycle moves the field on a whole pair.',
    state: { view: 'field', poles: 2, hz: 50, readouts: ['Ns'], controls: ['poles', 'hz'] },
    foot: 'Put in the number of poles, not pairs of poles. A four-pole motor has P = 4.' },

  { name: 'A four-pole pump motor', mode: 'explore', section: 5,
    text: 'A four-pole pump motor runs on 50 Hz. How fast does its field turn?\n1. Write the rule: Ns = 120 × f ÷ P.\n2. Put in the numbers: Ns = 120 × 50 ÷ 4.\n3. Multiply the top: Ns = 6000 ÷ 4.\n4. Divide: Ns = **1500 rpm**.\nOn 60 Hz, the same steps give 7200 ÷ 4 = 1800 rpm.',
    state: { view: 'field', poles: 4, hz: 50, readouts: ['Ns'], controls: ['hz'] },
    foot: 'The UK supply runs at 50 Hz. Many ships run theirs at 60 Hz.' },

  { name: 'Now you: eight poles on 60 Hz', mode: 'quiz', section: 5,
    task: 'An eight-pole motor runs on 60 Hz, as on many ships. What is its synchronous speed, in rpm?',
    answer: { value: 900, unit: 'rpm', decimals: 0, slips: [
      { value: 1800, why: 'That puts in 4, the pairs of poles. The rule takes the number of poles, so P = 8.' },
      { value: 750, why: 'That is the speed on 50 Hz. This motor is on 60 Hz, so put in f = 60.' },
      { value: 450, why: 'That uses 60 in place of the 120. The rule\'s 120 is 60 seconds, times 2.' },
      { value: 7200, why: 'That is only the top, 120 × 60. Now divide it by the 8 poles.' }] },
    hint: 'Use Ns = 120 × f ÷ P. Multiply the top first, then divide by the poles.',
    why: '1. Write the rule: Ns = 120 × f ÷ P.\n2. Put in the numbers: Ns = 120 × 60 ÷ 8.\n3. Multiply the top: Ns = 7200 ÷ 8.\n4. Divide: Ns = **900 rpm**.',
    state: { view: 'field', poles: 8, hz: 60, readouts: ['Ns'], ask: 'Ns', controls: [] },
    foot: 'Eight poles is an example. More poles, slower field.' },

  { name: 'Swap two leads', mode: 'explore', section: 6,
    text: 'You know that swapping two leads reverses a motor. Now you can see why. Swap leads L2 and L3, and those two coils trade currents.\n\nThe peaks now go L1, then L3, then L2: the reverse order. So the field turns the other way. Its speed stays the same, because f and P have not changed.',
    read: 'You know that swapping two leads reverses a motor. Now you can see why. With leads L2 and L3 swapped, those two coils trade currents.\n\nThe peaks now go L1, then L3, then L2: the reverse order. So the field turns the other way. Its speed stays the same, because f and P have not changed.',
    state: { view: 'field', swap: true, controls: ['swap', 'play'] },
    foot: 'Safe way first: isolate, lock off and prove dead before you touch a motor\'s leads.' },

  { name: 'The rotor follows', mode: 'synthesise', section: 6,
    text: 'Put it together. Inside the stator sits the rotor, the part that turns. The field drags it round, a little slower than itself.\n\nSet more poles: the field slows, and the rotor slows with it. Set 60 Hz, and the readout shows a faster field. With two leads swapped, the field turns the other way, and the rotor follows.',
    read: 'Put it together. Inside the stator sits the rotor, the part that turns. The field drags it round, a little slower than itself.\n\nSet more poles: the field slows, and the rotor slows with it. Set 60 Hz, and the readout shows a faster field. With two leads swapped, the field turns the other way, and the rotor follows.',
    state: { view: 'field', rotor: true, arrows: 'sum', readouts: ['Ns'], controls: ['poles', 'hz'] },
    foot: 'Why the rotor runs a little slower than the field is the next lesson.' },

  { name: 'Leads swapped on 60 Hz', mode: 'quiz', section: 6,
    task: 'A two-pole motor on 60 Hz has its field turning clockwise. You swap leads L2 and L3. What does its field do now?',
    options: [
      { label: 'Anticlockwise, at 3600 rpm', right: true, why: 'Right. The swap reverses the order of the peaks, so the field reverses. Its speed is still 120 × 60 ÷ 2 = 3600 rpm.' },
      { label: 'Clockwise, at 3600 rpm', why: 'The speed is right, but the swap reverses the order of the peaks. So the field turns the other way, anticlockwise.' },
      { label: 'Anticlockwise, at 1800 rpm', why: 'That uses 60 in place of the 120. The rule is Ns = 120 × f ÷ P, so 120 × 60 ÷ 2 = 3600 rpm.' },
      { label: 'Anticlockwise, at 3000 rpm', why: 'That is the two-pole speed on 50 Hz. This motor is on 60 Hz, so it turns a fifth faster.' },
    ],
    why: 'Swapping two leads reverses the order of the peaks, so it turns **anticlockwise**. Only f and P set its speed: Ns = 120 × 60 ÷ 2 = **3600 rpm**.',
    state: { view: 'field', poles: 2, hz: 60, swap: true, spin: false, deg: 0, ask: 'turn', controls: [] },
    foot: 'Safe way first: isolate, lock off and prove dead before you swap any leads.' },
];
