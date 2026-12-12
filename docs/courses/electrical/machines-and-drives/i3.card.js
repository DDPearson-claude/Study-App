// canvas: stator
// Lesson i3, Starting induction motors: the stator's torque view with the pump's load line (low at standstill, rising
// with speed), the standstill meter (60 A direct for a 10 A motor, example values) and the starters. The canvas reads
// the starting torque in multiples of full-load torque (2.0 direct), so a share of the direct-on-line torque is
// always said with what it shows here (65% tap: 42% of the direct torque, about 0.85 times full-load torque).
// The panel works half voltage (a quarter of the torque), star-delta's third, the 65% tap, a third of the voltage
// (a ninth of the torque) and the pump's 60, 20, 25 and 30 A (now you: the 80% tap, 38 A). So the card asks 70% of
// full voltage (49%), where a star start stops on the pump, the 50% tap (15 A), a 40% soft start (0.32 times
// full-load torque) and a star start on a load that needs full-load torque from standstill (it will not start).
// Each starter is held at its starting setting: the soft starter's ramp and the change to delta are not drawn.
const LESSON = { amps: 10 };
const STEPS = [
  { name: 'Direct on line', mode: 'explore', section: 1,
    text: 'What happens when you switch a motor straight on? Direct on line, it gets full voltage at standstill. It acts like a transformer with a shorted secondary. So it draws a big rush: here 60 A, 6 times its full-load current.\n\nThat rush drops volts in the supply cables. So the voltage dips for other kit on the same lines. In return, the motor gets its full starting torque, 2 times full-load torque here.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'dol', meter: true, controls: ['starter'] },
    foot: 'The 60 A is an example. Most motors draw 5 to 7 times full-load current to start.' },

  { name: 'Lower the voltage', mode: 'explore', section: 2,
    text: 'How do you cut the rush? Lower the voltage on the motor while it starts. At standstill the motor is a fixed impedance, so its current follows its voltage.\n\nThe torque falls faster. The voltage sets both the field and the rotor current. Torque is field times current, as in `F = BIl`. So `torque share = voltage share × voltage share`.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'soft', vs: 50, meter: true, controls: ['vs'] },
    foot: 'The slider sets a soft starter\'s voltage, as a share of full voltage.' },

  { name: '70% of full voltage', mode: 'quiz', section: 2,
    task: 'The motor now gets 70% of full voltage. What share of the direct-on-line starting torque is left?',
    options: [
      { label: '49%', right: true, why: 'Right. 0.7 × 0.7 = 0.49, about half. The current falls only to 70%.' },
      { label: '70%', why: 'That is the current\'s share. The torque falls with the voltage squared, so it falls faster: 0.7 × 0.7.' },
      { label: '9%', why: 'That squares the 30% you took off. Square what is left instead: 0.7 × 0.7 = 0.49.' },
    ],
    why: 'Square the voltage share: 0.7 × 0.7 = **0.49**, about half. Direct, this motor starts with 2 times full-load torque. Here that is 0.49 × 2 = 0.98 times.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'soft', vs: 70, meter: true, ask: 'Tst', controls: [] },
    foot: '70% of full voltage is an example setting.' },

  { name: 'Star-delta: a third', mode: 'explore', section: 3,
    text: 'A star-delta starter starts the motor in star, then switches it to delta to run. The shortcut to remember: **star-delta cuts both the starting current and the starting torque to a third**.\n\nHere the meter drops from 60 A to 20 A. The starting torque drops from 2 to 0.67 times full-load torque.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'stardelta', meter: true, controls: ['starter'] },
    foot: 'In practice the torque in star can fall below a third, to about a quarter.' },

  { name: 'Why a third', mode: 'explore', section: 3,
    text: 'Why a third? Follow the voltage through the star.\n1. Each winding gets the line voltage ÷ √3: voltage share = 1 ÷ √3.\n2. Its current follows: winding current share = 1 ÷ √3.\n3. In delta, a line carries √3 times a winding\'s current. In star, it carries just one winding\'s. So star loses that √3 too: line current share = (1 ÷ √3) × (1 ÷ √3).\n4. Multiply, as √3 × √3 = 3: line current share = **1 ÷ 3**.\nThe torque share is the voltage share squared: 1 ÷ 3 too.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'stardelta', meter: true, controls: [] },
    foot: '1 ÷ √3 is about 0.58. So each winding gets about 58% of the line voltage.' },

  { name: 'Left in star', mode: 'quiz', section: 3,
    task: 'Started in star, the pump\'s motor speeds up. If it stayed in star, where would it stop speeding up?',
    options: [
      { label: 'Short of full speed, where its curve meets the pump\'s line', right: true, why: 'Right. It speeds up only while its torque is above the pump\'s. In star, its curve meets the pump\'s line short of full speed.' },
      { label: 'At full speed, 1440 rpm, as direct on line', why: 'Direct on line, the curve meets the pump\'s line at 1440 rpm. In star the whole curve sits at a third of the height. So it meets the line sooner, at a lower speed.' },
      { label: 'Nowhere, as it will not start in star', why: 'It does start. The pump needs little torque at standstill, well under the 0.67 times full load that star gives. So the motor gets going.' },
    ],
    why: 'It speeds up while its curve is above the pump\'s line. In star, the two meet **short of full speed**, at about 1256 rpm. Then the starter switches to delta, and the motor runs on up.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'stardelta', meter: true, readouts: ['N'], ask: 'N', controls: [] },
    foot: 'The change to delta is not drawn. Expect a current peak when it switches.' },

  { name: 'Autotransformer starter', mode: 'explore', section: 4,
    text: 'What if a transformer lowers the voltage? An [[autotransformer starter]] feeds the motor from a tap while it starts. The motor\'s current falls with its voltage. The transformer then steps the line current down by the same share again. A transformer trades volts for amps. So line current and torque both fall to the tap squared.\n1. Take the 65% tap: share = 0.65 × 0.65.\n2. Multiply: share = **0.42**.\nSo 60 A falls to 25 A. The torque is 42% of direct on line: about 0.85 times full-load torque here.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'auto', tap: '65', meter: true, controls: ['tap'] },
    foot: 'The usual taps give 50%, 65% or 80% of full voltage.' },

  { name: 'Now you: the 50% tap', mode: 'quiz', section: 4,
    task: 'Started direct, the pump motor draws 60 A. On the 50% tap, what line current does it draw at standstill?',
    answer: { value: 15, unit: 'A', decimals: 0, slips: [
      { value: 30, why: 'That is the motor\'s own current at half voltage. The transformer steps the line current down by 0.5 again: 30 × 0.5.' },
      { value: 20, why: 'That is star-delta\'s third. On a tap, the line current falls to the tap squared: 0.5 × 0.5.' },
      { value: 25, why: 'That is the 65% tap\'s figure. This is the 50% tap, so the share is 0.5 × 0.5.' },
      { value: 7.5, why: 'That halves the 60 A three times. The tap cuts the motor\'s current once, and the line current once more.' }] },
    hint: 'Line current share = tap × tap. Then take that share of the 60 A.',
    why: '1. Square the tap: line current share = 0.5 × 0.5 = 0.25.\n2. Take that share of the direct current: line current = 60 × 0.25.\n3. Multiply: line current = **15 A**.\nThe torque falls to a quarter too: 0.5 times full-load torque here.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'auto', tap: '50', meter: true, ask: 'start', controls: [] },
    foot: 'The same example: 60 A direct, for a 10 A motor.' },

  { name: 'Soft starter', mode: 'explore', section: 5,
    text: 'A [[soft starter]] uses thyristors, electronic switches, to let through more and more of the voltage. It ramps the motor up from a set starting voltage to full voltage.\n\nIt has no transformer, so the line current is the motor\'s own. The same two rules apply. Current share = voltage share. Torque share = voltage share × voltage share.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'soft', vs: 50, meter: true, controls: ['vs'] },
    foot: 'A real soft starter ramps up to full voltage. The sketch holds one setting.' },

  { name: 'Now you: a 40% start', mode: 'quiz', section: 5,
    task: 'The soft starter starts the motor at 40% of full voltage. What starting torque is left, as a multiple of full-load torque?',
    answer: { value: 0.32, unit: '', decimals: 2, slips: [
      { value: 0.16, why: 'That is the share of the direct-on-line torque. Direct, this motor starts with 2 times full-load torque: 0.16 × 2.' },
      { value: 0.8, why: 'That cuts the torque in step with the voltage. Torque falls with the voltage squared: 0.4 × 0.4 first.' },
      { value: 0.4, why: 'That is the voltage share. Square it for the torque share, then take that share of the direct torque.' }] },
    hint: 'Torque share = voltage share × voltage share. Direct, the motor starts with 2 times full-load torque.',
    why: '1. Square the voltage share: torque share = 0.4 × 0.4 = 0.16.\n2. Take that share of the direct torque: starting torque = 0.16 × 2.\n3. Multiply: starting torque = **0.32 times full-load torque**.\nThe current falls only to 40%: 24 A.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'soft', vs: 40, meter: true, ask: 'Tst', controls: [] },
    foot: '40% of full voltage is an example setting.' },

  { name: 'Choosing a starter', mode: 'synthesise', section: 6,
    text: 'Put it together. Each starter trades a lower starting current for a lower starting torque. The meter and the curve change together.\n\nThe motor speeds up while its curve stays above the pump\'s line. So the torque left must still get the load moving. Turn the soft starter right down, and the pump will not start.',
    read: 'Put it together. Each starter trades a lower starting current for a lower starting torque. The meter and the curve change together.\n\nThe motor speeds up while its curve stays above the pump\'s line. So the torque left must still get the load moving. With the soft starter turned right down, the pump will not start.',
    state: { view: 'torque', loadline: 'pump', run: 'start', starter: 'stardelta', meter: true, readouts: ['N'], controls: ['starter', 'tap', 'vs'] },
    foot: 'Each starter is held at its starting setting. The switch to full voltage is not drawn.' },

  { name: 'A load that needs full torque', mode: 'quiz', section: 6,
    task: 'This load needs full-load torque, even at standstill. The motor starts in star. What happens?',
    options: [
      { label: 'It will not start', right: true, why: 'Right. In star the motor makes only 0.67 times full-load torque at standstill. The load needs 1, so the rotor never moves.' },
      { label: 'It starts, then stops short of full speed', why: 'That happens when the curve starts above the load\'s line and meets it later. Here the curve starts below the line, so it never starts.' },
      { label: 'It starts normally, on a third of the current', why: 'Star does cut the current to a third. But it cuts the torque to a third too. 0.67 times full load cannot move a load that needs 1.' },
    ],
    why: 'In star, the starting torque is a third of 2: about 0.67 times full-load torque. The load needs 1. The star curve stays below the load\'s line, so the motor **will not start**.',
    state: { view: 'torque', loadline: 'flat', load: 1, run: 'start', starter: 'stardelta', meter: true, ask: 'stall', controls: [] },
    foot: 'Star-delta suits loads that need very little torque to start.' },
];
