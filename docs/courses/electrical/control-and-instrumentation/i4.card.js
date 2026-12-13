// canvas: tuner
// Lesson i4, How a loop responds to a step, on the tuner's 'step' view: gain only (Ki = Kd = 0), the setpoint jumping
// from 0 to 1,500 rpm, three equal 1.1 s lags, a 20 s time axis. Figures from the example model: K = 2 settles at
// 1,000 rpm (10% at 0.76 s, 90% at 2.25 s, rise about 1.5 s, peak 1,300 rpm, 30% over, settled from about 8 s);
// K = 4 settles at 1,200 rpm, 54% over; K = 8 swings steadily, about every 4.0 s.
// The panel works K = 2, its now-you K = 5 (1,250 rpm), K = 4 and the margin at K = 2 (8 ÷ 2 = 4). The card's own
// questions use other example values: K = 1 (10% at 0.90 s, 90% at 2.96 s, rise about 2.1 s), K = 1.5
// (1,500 × 1.5 ÷ 2.5 = 900 rpm, 600 rpm of error), K = 3 (peak 1,610 rpm, final 1,125 rpm, 43% over) and the
// margin at K = 4 (8 ÷ 4 = 2).
const LESSON = { Kp: { min: 0.5, max: 8, value: 2, label: 'Gain K' } };
const STEPS = [
  { name: 'Predict: where it settles', mode: 'quiz', section: 1,
    task: 'Here a speed loop\'s setpoint jumps from 0 to 1,500 rpm. The controller just multiplies the error by its gain, K = 2. Where will the speed settle?',
    options: [
      { label: 'Below 1,500 rpm', right: true, why: 'Right. Gain alone needs some error left to keep pushing. So it settles short of the setpoint.' },
      { label: 'On 1,500 rpm', why: 'At 1,500 rpm the error would be zero. Then K × 0 = 0, so the demand would drop to zero. So it must settle short, with some error left.' },
      { label: 'Above 1,500 rpm', why: 'Above the setpoint the error turns negative. Then the controller pulls the demand down. The speed can swing past on the way, but it cannot rest there.' },
    ],
    why: 'A gain-only loop needs some error left to keep pushing. That is G ÷ (1 + GH) at work. In the example model it settles at **1,000 rpm**, 500 rpm short.',
    state: { view: 'step', Kp: 2, strip: 'gain K', marks: ['final', 'error'], ask: 'curve', controls: ['play'] },
    foot: 'The same teaching model, with the gain as the controller\'s only setting.' },

  { name: 'Jump the setpoint', mode: 'explore', section: 1,
    text: 'How do you tell how well a loop works? Jump its setpoint in one go, and watch. Here it jumps from 0 to 1,500 rpm.\n\nThe speed cannot jump with it. The motor takes time to speed up. So it climbs, swings past where it ends up, then settles 500 rpm short.',
    state: { view: 'step', Kp: 2, Ki: 0, Kd: 0, strip: 'gain K', controls: ['play'] },
    foot: 'The drive and motor are a teaching model: three equal lags of 1.1 s each.' },

  { name: 'Four numbers on the curve', mode: 'explore', section: 2,
    text: 'What do you read off the curve?\nRise time: from 10% to 90% of the final value.\nOvershoot: how far it first goes past the final value, in %.\nSettling time: when it gets inside 5% of the final value, and stays.\nThe [[steady-state error]]: the setpoint minus the final value.\nSlide K and watch the marks move.',
    read: 'What do you read off the curve?\nRise time: from 10% to 90% of the final value.\nOvershoot: how far it first goes past the final value, in %.\nSettling time: when it gets inside 5% of the final value, and stays.\nThe [[steady-state error]]: the setpoint minus the final value.',
    state: { view: 'step', Kp: 2, marks: ['rise', 'overshoot', 'settle', 'error'], controls: ['Kp'] },
    foot: 'Settling is sometimes taken as 2% or 1% instead of 5%.' },

  { name: 'Which time is this?', mode: 'quiz', section: 2,
    task: 'The two dots and the bracket mark one of the four numbers. Which one?',
    options: [
      { label: 'Rise time', right: true, why: 'Right. The dots sit at 10% and 90% of the final value. The time between them is the rise time.' },
      { label: 'Settling time', why: 'Settling time runs until the curve stays inside the 5% band. This bracket ends long before that, while the speed is still climbing.' },
      { label: 'Time to the peak', why: 'The peak is the top of the first swing, later on. These dots sit on the climb, at 10% and 90% of the final value.' },
      { label: 'Time to the setpoint', why: 'This curve never reaches 1,500 rpm. Its marks are measured against the final value, 1,000 rpm.' },
    ],
    why: 'The dots sit at 100 rpm and 900 rpm: 10% and 90% of the 1,000 rpm final value. The time between them is the **rise time**.',
    state: { view: 'step', Kp: 2, marks: ['rise'], ask: 'what' },
    foot: 'Rise time tells you how quickly a loop responds.' },

  { name: 'Read the curve at K = 2', mode: 'explore', section: 3,
    text: 'Read three of the four numbers off the example model.\n1. Rise: 2.25 − 0.76 = about **1.5 s**.\n2. Overshoot: (1,300 − 1,000) ÷ 1,000 × 100 = **30%**.\n3. Band: 5% of 1,000 is 50, so 950 to 1,050 rpm.\n4. Settling: inside the band for good from about **8 s**.\nIt swings 30% past its final value. Yet it never reaches the setpoint.',
    state: { view: 'step', Kp: 2, marks: ['final', 'rise', 'overshoot', 'band', 'settle'], controls: [] },
    foot: 'These figures come from the example model, not a real drive.' },

  { name: 'Now you: the rise at K = 1', mode: 'quiz', section: 3,
    task: 'Now you: K is 1, as an example. Read the two times under the dots. What is the rise time?',
    answer: { value: 2.1, unit: 's', decimals: 1, slips: [
      { value: 2.96, why: 'That is the time to 90% on its own. The rise starts at the 10% mark, not at the jump. Take 0.90 s off it.' },
      { value: 3.86, why: 'That adds the two times. The rise time is the gap between them, so subtract.' },
      { value: 0.9, why: 'That is the time to 10%, where the rise starts. Read the 90% time too, and take one from the other.' },
      { value: 1.5, why: 'That is the rise time at K = 2. Less gain gives a slower rise, so read the new times.' },
    ] },
    hint: 'Rise time = the time at 90% − the time at 10%.',
    why: '1. Read the times: 0.90 s at 10%, and 2.96 s at 90%.\n2. Subtract: 2.96 − 0.90 = 2.06 s.\n3. So the rise time is about **2.1 s**. Less gain, slower rise.',
    state: { view: 'step', Kp: 1, marks: ['rise'], ask: 'rise' },
    foot: 'K = 1 is an example value. Its times come from the example model.' },

  { name: 'Why some error stays', mode: 'explore', section: 4,
    text: 'Why does 500 rpm of error stay? The controller sends K × error to the drive as its demand. A steady demand gives an equal steady speed. So holding 1,000 rpm needs 500 rpm of error: 2 × 500 = 1,000.\nThe rule:\n`final value = setpoint × K ÷ (1 + K)`\nRead it as the setpoint times K, over one plus K.\nHere: 1,500 × 2 ÷ 3 = **1,000 rpm**.\nSo the error is just `setpoint ÷ (1 + K)`: 1,500 ÷ 3 = 500 rpm.',
    state: { view: 'step', Kp: 2, strip: 'gain K', marks: ['final', 'error'], controls: ['Kp'] },
    foot: 'This is G ÷ (1 + GH), with G = K and H = 1.' },

  { name: 'Now you: K = 1.5', mode: 'quiz', section: 4,
    task: 'Now you: K is 1.5, as an example. How much error stays?',
    answer: { value: 600, unit: 'rpm', decimals: 0, slips: [
      { value: 900, why: 'That is the final value. The error is the setpoint minus it: 1,500 − 900.' },
      { value: 0, why: 'That forgets the 1 in 1 + K, so 1.5 ÷ 1.5 = 1. The bottom line is 1 + 1.5 = 2.5. So the speed settles at 900 rpm, short of 1,500.' },
      { value: 2250, why: 'That is 1,500 × 1.5. The error is just the setpoint ÷ (1 + K): 1,500 ÷ 2.5.' },
      { value: 500, why: 'That is the error at K = 2. Less gain leaves more error, so work it again with 1.5.' },
    ] },
    hint: 'Error = setpoint ÷ (1 + K).',
    why: '1. Add 1: 1 + K = 1 + 1.5 = 2.5.\n2. Divide the setpoint: 1,500 ÷ 2.5 = **600 rpm**.\n3. Check: the speed is 1,500 − 600 = 900 rpm, and 1.5 × 600 = 900.',
    state: { view: 'step', Kp: 1.5, marks: ['final', 'error'], ask: 'error' },
    foot: 'K = 1.5 is an example value. The slider runs from 0.5 to 8.' },

  { name: 'More gain: faster, but it swings', mode: 'explore', section: 5,
    text: 'What does turning up the gain do? Slide K, and compare with the dashed K = 2 curve. The speed rises faster and ends nearer 1,500 rpm. But it swings further, and takes longer to settle.\n\nAt K = 4 it settles at 1,200 rpm, after a **54%** overshoot.',
    read: 'What does turning up the gain do? Compare K = 4 with the dashed K = 2 curve. The speed rises faster and ends nearer 1,500 rpm. But it swings further, and takes longer to settle.\n\nAt K = 4 it settles at 1,200 rpm, after a **54%** overshoot.',
    state: { view: 'step', Kp: 4, ghost: { Kp: 2, label: 'K = 2' }, marks: ['final', 'overshoot'], controls: ['Kp'] },
    foot: 'At K = 4 the example model takes about 16 s to settle.' },

  { name: 'Now you: overshoot at K = 3', mode: 'quiz', section: 5,
    task: 'K is 3 now, as an example. Read the peak and the final value. What is the overshoot?',
    answer: { value: 43, unit: '%', decimals: 0, slips: [
      { value: 485, why: 'That is the swing in rpm: 1,610 − 1,125. Overshoot is a percentage of the final value. Divide by 1,125, then times 100.' },
      { value: 7, why: 'That measures from the setpoint, 1,500 rpm. Overshoot is measured from the final value, 1,125 rpm.' },
      { value: 143, why: 'That is the whole peak as a percentage of the final value. Take the final value off the peak first.' },
      { value: 32, why: 'That divides by 1,500, the setpoint. Divide by the final value, 1,125 rpm.' },
      { value: 30, why: 'That is the overshoot at K = 2. More gain swings further, so read the new peak.' },
    ] },
    hint: 'Overshoot = (peak − final) ÷ final × 100.',
    why: '1. Subtract: 1,610 − 1,125 = 485 rpm.\n2. Divide by the final value: 485 ÷ 1,125 = 0.43.\n3. Times 100: overshoot = **43%**, more than the 30% at K = 2.',
    state: { view: 'step', Kp: 3, marks: ['final', 'peak', 'overshoot'], ask: 'overshoot' },
    foot: 'K = 3 is an example value. Its figures come from the example model.' },

  { name: 'The edge, and the gain margin', mode: 'synthesise', section: 6,
    text: 'At K = 8 the swings never die away. Each correction comes back half a swing late, so it pushes the way the speed is already going. The three lags also shrink each swing 8 times. K = 8 makes it 8 times bigger again, so each swing comes back as big as it left. Above 8, the swings grow.\n\nThe [[gain margin]] is how much more gain would make a loop unstable. At K = 2 it is 8 ÷ 2 = **4 times**.',
    state: { view: 'step', Kp: 8, ghost: { Kp: 2, label: 'K = 2' }, marks: ['period', 'settle'], controls: ['Kp'] },
    foot: 'The phase margin is the same idea for lag: how much more lag would tip it over.' },

  { name: 'Last one: the margin at K = 4', mode: 'quiz', section: 6,
    task: 'This loop goes unstable at K = 8. Say it runs at K = 4. What is its gain margin?',
    options: [
      { label: '2 times', right: true, why: 'Right. 8 ÷ 4 = 2. Doubling the gain would put it on the edge.' },
      { label: '4 times', why: 'That is the margin at K = 2. At K = 4 the loop is already halfway to the edge. So only 8 ÷ 4 = 2 times more is left.' },
      { label: '32 times', why: 'That multiplies 8 by 4. The margin asks how many times more gain is left. So divide the edge by the gain now.' },
      { label: '0.5 times', why: 'That divides the wrong way, 4 ÷ 8. A margin under 1 would mean the loop is already past the edge, with swings that grow.' },
    ],
    why: '1. Find the edge: K = 8.\n2. Divide by the gain now: 8 ÷ 4 = **2 times**.\nSo the gain could double before the swings stop dying away.',
    state: { view: 'step', Kp: 4, ghost: { Kp: 8, label: 'K = 8' }, marks: ['overshoot'], ask: 'curve' },
    foot: 'Real loops add limits, noise and changing loads, so their curves are less tidy.' },
];
