// canvas: ladder
// Lesson i7: PLCs. The rung is Motor_Run = Stop AND (Start OR Motor_Run). A press reaches the table only at the read
// stage, and the contactor changes only at the write stage. The E-stop is drawn hard-wired outside the PLC: one
// contact in the contactor coil's wire, one in series with Stop, so the PLC lets go and a reset never restarts the
// motor. The timer counts only while the scan runs (run: true); the CTU counter is words only. The panel works the
// start-stop scans with a "now you" of Start held and Stop pressed, a 3 s drop on the 5 s timer, and 12 mA (5 bar)
// with a "now you" of 16 mA (7.5 bar). So the card asks Start pressed again while running, a stop at 2 s and a
// restart at 6 s (Motor_2 at 11 s), and 8 mA (2.5 bar) taken at the read stage, all named as example values.
// Fixes after review (12 Dec): step 4 says why Stop is drawn open (true while its bit is 1) and why it is wired
// normally closed (a broken wire stops the motor); "rung", "bit", "true" and "preset" explained before use; step 5
// no longer gives away step 6; the E-stop "never relies on the PLC's program" and interlocks are named; step 11
// recalls the live zero and says the program turns the current into a reading; step 12 shows the wire's 16 mA now.
const STEPS = [
  { name: 'One scan', mode: 'explore', section: 1,
    text: 'What does a PLC do, moment to moment? A PLC, a programmable logic controller, repeats one cycle, called a [[scan]]. It reads the inputs, runs the program, then writes the outputs.\n\nPress Start, then step through a scan. Start\'s 1 or 0 in the table changes only at the read stage. The contactor changes only at the write stage.',
    read: 'What does a PLC do, moment to moment? A PLC, a programmable logic controller, repeats one cycle, called a [[scan]]. It reads the inputs, runs the program, then writes the outputs.\n\nA button\'s 1 or 0 in the table changes only at the read stage. The contactor changes only at the write stage.',
    state: { controls: ['start', 'stop', 'next'] },
    foot: 'The scan is slowed to one stage a press. A real PLC repeats it many times a second.' },

  { name: 'Pressed after the read', mode: 'quiz', section: 1,
    task: 'Start is pressed just after the read stage. Now the PLC solves the rung. What does Motor_Run become?',
    state: { start: true, bits: { Start: 0, Stop: 1, Motor_Run: 0 }, stage: 'read', ask: 'Motor_Run', controls: ['start', 'stop', 'next'] },
    options: [
      { label: '0: the table still holds Start = 0', right: true, why: 'Right. The press missed this read. The rung is solved from the table, so Start counts as 0 until the next read.' },
      { label: '1: Start is held, so the path is complete', why: 'The button is held, and its wire is live. But the rung never looks at the wire. It uses the copy taken at the read stage, where Start is still 0.' },
      { label: '1, but the contactor waits for the write', why: 'The contactor does wait for the write stage. But Motor_Run stays 0 on this scan. The rung uses the table\'s Start bit, still 0, until the next read.' },
    ],
    why: 'The rung is solved from the table, not the wires. The press came after the read, so the table still holds Start = 0. So Motor_Run stays **0** on this scan.',
    foot: 'Each scan also runs the PLC\'s own checks and communications. The strip leaves them out.' },

  { name: 'Reading a rung', mode: 'explore', section: 2,
    text: 'How do you read a PLC program? It is often drawn as [[ladder logic]]: two rails, with rungs across. A contact drawn open, like these, is true when its bit is 1. Contacts in series make AND: every one must be true. Contacts in parallel make OR: one true branch is enough.\n\nThe coil turns on when a path of true contacts reaches it. Press Start and step through to see it.',
    read: 'How do you read a PLC program? It is often drawn as [[ladder logic]]: two rails, with rungs across. A contact drawn open, like these, is true when its bit is 1. Contacts in series make AND: every one must be true. Contacts in parallel make OR: one true branch is enough.\n\nThe coil turns on when a path of true contacts reaches it.',
    state: { controls: ['start', 'stop', 'next'] },
    foot: 'A PLC contact is a bit in memory, a 1 or a 0. It is not metal, so you cannot test it with a meter.' },

  { name: 'The seal-in', mode: 'explore', section: 3,
    text: 'How does a PLC keep a motor running after you let go of start? Just as your holding circuit does. A Motor_Run contact sits across Start, in place of the contactor\'s auxiliary contact. That is the [[seal-in]]. Release Start, and the coil\'s own bit holds it on.\n\nWhy is Stop drawn open, when the button is normally closed? The button holds its input at 1 until someone presses it. An open contact is true while its bit is 1. So Stop lets the rung through until someone presses it.',
    read: 'How does a PLC keep a motor running after you let go of start? Just as your holding circuit does. A Motor_Run contact sits across Start, in place of the contactor\'s auxiliary contact. That is the [[seal-in]]. Release Start, and the coil\'s own bit holds it on.\n\nWhy is Stop drawn open, when the button is normally closed? The button holds its input at 1 until someone presses it. An open contact is true while its bit is 1. So Stop lets the rung through until someone presses it.',
    state: { start: true, bits: { Start: 1, Stop: 1, Motor_Run: 1 }, out: 1, controls: ['start', 'stop', 'next'] },
    foot: 'A broken stop wire also reads 0, just like a press. So the motor stops. That is why stop buttons are wired normally closed.' },

  { name: 'The E-stop', mode: 'explore', section: 3,
    text: 'An emergency stop never relies on the PLC\'s program. Here it is hard-wired, outside the PLC, so it works even if the PLC fails. One contact breaks the contactor\'s coil wire, so the motor stops at once. A second contact opens the Stop input, so the PLC lets go too.\n\nPress the E-stop, then reset it. Watch what the motor does.',
    read: 'An emergency stop never relies on the PLC\'s program. Here it is hard-wired, outside the PLC, so it works even if the PLC fails. One contact breaks the contactor\'s coil wire, so the motor stops at once. A second contact opens the Stop input, so the PLC lets go too.\n\nWhen the E-stop is pressed, the motor stops at once, whatever the PLC does.',
    state: { estop: true, bits: { Start: 0, Stop: 1, Motor_Run: 1 }, out: 1, run: true, controls: ['estop', 'start', 'run'] },
    foot: 'Safety interlocks follow the same rule. Never rely on the program alone to make a machine safe.' },

  { name: 'After the E-stop', mode: 'quiz', section: 3,
    task: 'The E-stop stopped the motor. Now it has been reset, and the PLC has scanned again. Is the motor running?',
    state: { estop: true, bits: { Start: 0, Stop: 1, Motor_Run: 0 }, out: 0, ask: 'Motor_Run', controls: ['estop', 'start', 'next'] },
    options: [
      { label: 'No: the PLC let go, so it waits for Start', right: true, why: 'Right. While the E-stop was pressed, Stop read 0 and Motor_Run dropped. Resetting it does not start the machine again.' },
      { label: 'Yes: the coil wire is whole again', why: 'The hard-wired contact has closed again. But the PLC\'s output is now off. While the E-stop was pressed, Stop read 0 and the rung let go. So nothing feeds the coil.' },
      { label: 'Yes: the seal-in still holds the coil on', why: 'The seal-in holds only while Stop reads 1. The E-stop opened the Stop input too, so Stop read 0. Motor_Run dropped, and the seal-in opened with it.' },
    ],
    why: 'While the E-stop was pressed, its second contact made Stop read 0. So the rung let go, and Motor_Run dropped to 0. After the reset, nobody has pressed Start. So the motor stays **off**. Resetting an E-stop must never start a machine again.',
    foot: 'The E-stop sits outside the PLC, so it works even if the PLC fails.' },

  { name: 'Worked: scan by scan', mode: 'explore', section: 4,
    text: 'What does the rung do on each scan? Write it as logic: `Motor_Run = Stop AND (Start OR Motor_Run)`.\n1. At rest: 1 AND (0 OR 0) = 0.\n2. Start pressed: 1 AND (1 OR 0) = 1.\n3. Start released: 1 AND (0 OR 1) = 1.\n4. Stop pressed: 0 AND (0 OR 1) = 0.\n5. Stop released: 1 AND (0 OR 0) = 0.',
    state: { controls: ['start', 'stop', 'next'] },
    foot: 'In words: the motor runs when Stop is healthy, and Start is pressed or the motor is already running.' },

  { name: 'Now you: Start again', mode: 'quiz', section: 4,
    task: 'The motor is running. Someone presses Start again. What does Motor_Run become on the next scan?',
    state: { start: true, bits: { Start: 1, Stop: 1, Motor_Run: 1 }, out: 1, stage: 'read', ask: 'Motor_Run', controls: ['start', 'stop', 'next'] },
    options: [
      { label: '1: the motor keeps running', right: true, why: 'Right. 1 AND (1 OR 1) = 1. OR needs just one true branch, and here both are true.' },
      { label: '0: a second press of Start stops it', why: 'That treats Start as a switch that flips on each press. A rung has no memory of presses. With Stop at 1 and a branch true, the coil stays on.' },
      { label: '0: two true branches cancel out', why: 'Parallel contacts make OR: one true branch is enough. Two true branches still make a complete path, so the coil stays on.' },
    ],
    why: '1. Put in the bits: Motor_Run = 1 AND (1 OR 1).\n2. Work the bracket: Motor_Run = 1 AND 1.\n3. Motor_Run = **1**: the motor keeps running.',
    foot: 'Only Stop can drop the coil here, because it is in series with everything.' },

  { name: 'The on-delay timer', mode: 'explore', section: 5,
    text: 'How does a PLC wait? With a timer block on a rung. An on-delay timer, TON, starts timing when its rung goes true. Its output turns on after a set time, called the preset: 5 s here. It does the job of the timer relay in a star-delta starter. If the rung goes false first, the timer resets and keeps none of the time.\n\nStart the motor, and Motor_2 starts 5 s later.',
    read: 'How does a PLC wait? With a timer block on a rung. An on-delay timer, TON, starts timing when its rung goes true. Its output turns on after a set time, called the preset: 5 s here. It does the job of the timer relay in a star-delta starter. If the rung goes false first, the timer resets and keeps none of the time.\n\nSo once the motor starts, Motor_2 starts 5 s later.',
    state: { rungs: 3, run: true, controls: ['start', 'stop', 'run'] },
    foot: 'A counter, CTU, adds one each time its rung goes from false to true, not on every scan.' },

  { name: 'Stopped, then started', mode: 'quiz', section: 5,
    task: 'The motor starts at 0 s. It is stopped at 2 s, then started again at 6 s. When does Motor_2 start?',
    state: { rungs: 3, bits: { Start: 0, Stop: 1, Motor_Run: 1 }, out: 1, timer: 2, ask: 'Motor_2', controls: [] },
    answer: { value: 11, unit: 's', decimals: 0, slips: [
      { value: 9, why: 'That keeps the first 2 s: 6 + 3. When the rung drops, the timer resets. It times the whole 5 s again from 6 s.' },
      { value: 5, why: 'That counts from the first start. The stop at 2 s reset the timer. So it starts timing again at 6 s.' },
      { value: 3, why: 'That is the time left from the first run, 5 − 2. The timer keeps none of it. It needs its whole 5 s from 6 s.' },
      { value: 7, why: 'That counts from the stop at 2 s. While the rung is false, the timer does not count. It starts again at 6 s.' },
    ] },
    hint: 'When the rung drops at 2 s, the timer resets. When does it start timing again, and for how long?',
    why: '1. The rung drops at 2 s, so the timer resets to 0.\n2. It starts timing again at 6 s.\n3. It needs its whole preset: 6 + 5 = **11 s**.',
    foot: 'The picture shows the timer at 2 s, just before the stop. The times are examples.' },

  { name: 'The measurement comes in', mode: 'synthesise', section: 6,
    text: 'How does a measurement reach the PLC? Often on a 4–20 mA loop. 4 mA, the [[live zero]], is the bottom of the range. 20 mA is the top: a 16 mA span. Each scan reads the current with the other inputs. Then the program turns it into a reading. For a range that starts at 0: `reading = (I − 4 mA) × range ÷ 16 mA`.\n\nSlide the current, and the working follows.',
    read: 'How does a measurement reach the PLC? Often on a 4–20 mA loop. 4 mA, the [[live zero]], is the bottom of the range. 20 mA is the top: a 16 mA span. Each scan reads the current with the other inputs. Then the program turns it into a reading. For a range that starts at 0: `reading = (I − 4 mA) × range ÷ 16 mA`.',
    state: { analog: true, mA: 12, table: false, controls: ['mA'] },
    foot: 'The transmitter is an example: 0 to 10 bar for 4 to 20 mA.' },

  { name: 'Last one: a change mid-scan', mode: 'quiz', section: 6,
    task: 'The read stage takes 8 mA from the same transmitter. Just after, the pressure rises and the current goes to 16 mA. What reading does the program use on this scan?',
    state: { analog: true, mA: 8, live: 16, table: false, stage: 'read', ask: 'bar', controls: [] },
    answer: { value: 2.5, unit: 'bar', decimals: 1, slips: [
      { value: 7.5, why: 'That uses the new 16 mA. The program works from the snapshot taken at the read stage, 8 mA. The 16 mA shows up on the next scan.' },
      { value: 5, why: 'That leaves in the live zero: 8 × 10 ÷ 16 = 5. Take off the 4 mA first: (8 − 4) × 10 ÷ 16.' },
      { value: 4, why: 'That is 8 − 4, the current above the live zero, in mA. Scale it to bar: × 10 ÷ 16.' },
    ] },
    hint: 'Use the current the read stage took. Then reading = (I − 4) × 10 ÷ 16.',
    why: '1. The program uses the snapshot from the read stage: 8 mA.\n2. Take off the live zero: reading = (8 − 4) × 10 ÷ 16 = 4 × 10 ÷ 16.\n3. Multiply: reading = 40 ÷ 16.\n4. Divide: reading = **2.5 bar**. Check: 4 mA is a quarter of the span, so it is a quarter of the range.',
    foot: 'The transmitter is the same example: 0 to 10 bar for 4 to 20 mA.' },
];
