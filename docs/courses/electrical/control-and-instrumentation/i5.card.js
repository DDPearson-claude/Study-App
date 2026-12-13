// canvas: tuner
// Lesson i5, PID control, on the tuner's 'step' view (the setpoint jumping from 0 to 1,500 rpm, three equal 1.1 s
// lags, a 30 s time axis, D unfiltered so the lesson's figures hold) and its 'tank' view (the steady sag).
// Figures from the example model: P alone at Kp 2 settles at 1,000 rpm; Kp 4 at 1,200 rpm, 54% over; PI at Kp 2 and
// Ki 0.6 peaks near 1,880 rpm (25%) and settles in about 9 s; Ki 0.2 never overshoots and takes about 25 s; adding
// Kd 1 s gives about 12% and about 6 s. The tank: 10% more pump speed needed, Kp 50% per metre, so 10 ÷ 50 = 0.2 m.
// The panel works those and its now-you (Kp 100% per metre, 0.1 m). The card's own questions use other example
// values: Kp 5 with P alone (1,500 × 5 ÷ 6 = 1,250 rpm, 250 rpm short), Ki 1 (peak 2,230 rpm, 49% over), the tank
// at Kp 25% per metre (10 ÷ 25 = 0.4 m), and P at Kp 3 with D but no I (1,500 × 3 ÷ 4 = 1,125 rpm).
const LESSON = { tmax: 30, N: 0 };
const STEPS = [
  { name: 'Close the gap', mode: 'explore', section: 1,
    text: 'How does a cruise control hold 70 mph up a long hill? It never sees the hill. It only sees the error: the setpoint minus the speed.\n\nHere a motor\'s speed loop has only P on, and 500 rpm of error stays. Turn up Ki, the setting for I, and watch the gap close.',
    read: 'How does a cruise control hold 70 mph up a long hill? It never sees the hill. It only sees the error: the setpoint minus the speed.\n\nWith only P on, a motor\'s speed loop keeps 500 rpm of error. With Ki turned up, the gap closes.',
    still: { Ki: 0.6 },
    state: { view: 'step', Kp: 2, Ki: 0, Kd: 0, strip: 'PID controller', marks: ['final', 'error'], controls: ['Ki'] },
    foot: 'The drive and motor are the same teaching model: three equal lags of 1.1 s.' },

  { name: 'One error, three questions', mode: 'explore', section: 1,
    text: 'A [[PID controller]] reads that one error in three ways.\nP: how far off is it now?\nI: how much error has built up so far?\nD: how fast is the error changing?\nThe rule is three pushes, added together:\n`output = P + I + D`\n`P = Kp × error now`\n`I = Ki × error added up`\n`D = Kd × how fast it changes`',
    state: { view: 'step', Kp: 2, Ki: 0.6, Kd: 1, strip: 'PID controller', marks: ['final', 'error'], controls: ['play'] },
    foot: 'Kp, Ki and Kd are the three settings you turn. Ki is per second, and Kd in seconds.' },

  { name: 'Predict: more P', mode: 'quiz', section: 1,
    task: 'Back to P alone. Kp goes up from 2 to 5. What happens to the 500 rpm gap?',
    options: [
      { label: 'It shrinks to 250 rpm, and the swings grow', right: true, why: 'Right. 1,500 × 5 ÷ 6 = 1,250 rpm, so 250 rpm stays. More P also swings further.' },
      { label: 'It closes, and the speed sits on 1,500 rpm', why: 'P pushes only while there is error. At 1,500 rpm the error is zero, so P would give no push at all. So some error has to stay.' },
      { label: 'It stays at 500 rpm, and only the swings grow', why: 'More P pushes harder on the same error. So it needs less error to hold the speed, and the gap shrinks. It just never closes.' },
    ],
    why: 'P alone needs some error left to keep pushing. More Kp needs less of it: 1,500 × 5 ÷ 6 = **1,250 rpm**, 250 rpm short. But the speed swings further past.',
    state: { view: 'step', Kp: 5, Ki: 0, Kd: 0, marks: ['final', 'error'], ask: 'curve' },
    foot: 'Kp = 5 is an example value, the top of the slider.' },

  { name: 'P: push on the error now', mode: 'explore', section: 2,
    text: 'P\'s push is Kp times the error now. A big error gives a big push. No error gives no push. So P alone must leave some error, to keep pushing.\n\nSlide Kp. More Kp shrinks the gap, but swings more. At Kp = 4 it settles at 1,200 rpm, after a **54%** overshoot.',
    read: 'P\'s push is Kp times the error now. A big error gives a big push. No error gives no push. So P alone must leave some error, to keep pushing.\n\nMore Kp shrinks the gap, but swings more. At Kp = 4 it settles at 1,200 rpm, after a **54%** overshoot.',
    still: { Kp: 4 },
    state: { view: 'step', Kp: 2, Ki: 0, Kd: 0, marks: ['final', 'error', 'overshoot'], controls: ['Kp'] },
    foot: 'At Kp = 8 this loop becomes unstable. The slider stops at 5.' },

  { name: 'I: add the error up', mode: 'explore', section: 3,
    text: 'I keeps a running total of the error, like a battery meter counting amp-hours. While error is left, the total grows, and so does I\'s push. At zero error the total stops growing and holds its push. That is [[integral action]].\n\nAt Ki = 0.6 the speed settles on **1,500 rpm**. It overshoots by 25% first. By the time the error reaches zero, I\'s push is big. So the speed carries on past.',
    state: { view: 'step', Kp: 2, Ki: 0.6, Kd: 0, ghost: { Kp: 2, label: 'P alone' }, marks: ['final', 'error', 'overshoot'], controls: ['Ki'] },
    foot: 'Ki = 0.2 never overshoots in this model, but takes about 25 s to settle.' },

  { name: 'Now you: more Ki', mode: 'quiz', section: 3,
    task: 'Ki is now 1 per second, as an example. Read the peak. What is the overshoot?',
    answer: { value: 49, unit: '%', decimals: 0, slips: [
      { value: 730, why: 'That is the swing in rpm: 2,230 − 1,500. Overshoot is a percentage. Divide by the final value, 1,500 rpm, then times 100.' },
      { value: 149, why: 'That is the whole peak as a percentage of the final value. Take the final value off the peak first.' },
      { value: 33, why: 'That divides by the peak. Divide by the final value, 1,500 rpm, instead.' },
      { value: 25, why: 'That is the overshoot at Ki = 0.6. More Ki swings further, so read the new peak.' },
    ] },
    hint: 'Overshoot = (peak − final) ÷ final × 100. With I on, the final value is 1,500 rpm.',
    why: '1. Find the final value: with I on, 1,500 rpm.\n2. Subtract: 2,230 − 1,500 = 730 rpm.\n3. Divide and times 100: 730 ÷ 1,500 × 100 = **49%**.\nMore Ki rises sooner, but swings more.',
    state: { view: 'step', Kp: 2, Ki: 1, Kd: 0, marks: ['peak', 'overshoot'], ask: 'overshoot', controls: ['Ki'] },
    foot: 'Ki = 1 per second is an example value. Its figures come from the example model.' },

  { name: 'Worked example: the level that sits high', mode: 'explore', section: 4,
    text: 'A pump empties a tank, and P sets its speed from the level. Extra water flows in, so the pump needs 10% more speed. P only speeds the pump up while the level sits above the setpoint. Kp is 50% per metre: each metre of error adds 50% of full speed. How high does the level sit?\n1. Cover the error: error = push ÷ Kp.\n2. error = 10 ÷ 50 = **0.2 m** high.\nNow switch on Add I. The level comes back.',
    read: 'A pump empties a tank, and P sets its speed from the level. Extra water flows in, so the pump needs 10% more speed. P only speeds the pump up while the level sits above the setpoint. Kp is 50% per metre: each metre of error adds 50% of full speed. How high does the level sit?\n1. Cover the error: error = push ÷ Kp.\n2. error = 10 ÷ 50 = **0.2 m** high.\nWith I added, the level comes back, and I gives the whole 10%.',
    still: { I: true },
    state: { view: 'tank', Kt: 50, inflow: true, I: false, triangle: true, cover: 'error', controls: ['inflow', 'I'] },
    foot: 'These are example values. The tank is a sketch: its depth is not to scale.' },

  { name: 'Now you: Kp = 25', mode: 'quiz', section: 4,
    task: 'Now you: Kp is 25% per metre, as an example. The pump still needs 10% more. With P alone, how high does the level settle?',
    answer: { value: 0.4, unit: 'm', decimals: 1, slips: [
      { value: 2.5, why: 'That divides Kp by the push, 25 ÷ 10. Cover the error on the triangle: the push sits over Kp, so error = 10 ÷ 25.' },
      { value: 250, why: 'That multiplies the push by Kp. Cover the error: the push sits over Kp, so divide.' },
      { value: 0.2, why: 'That is the error at Kp = 50. Half the Kp needs twice the error to give the same push.' },
    ] },
    hint: 'Cover the error on the triangle: error = push ÷ Kp.',
    why: '1. Cover the error: error = push ÷ Kp.\n2. Put in the numbers: error = 10 ÷ 25.\n3. Divide: error = **0.4 m** high.\nHalf the Kp, twice the error.',
    state: { view: 'tank', Kt: 25, inflow: true, I: false, triangle: true, cover: 'error', ask: 'sag', controls: [] },
    foot: 'Kp = 25% per metre is an example value.' },

  { name: 'D: ease off early', mode: 'explore', section: 5,
    text: 'D looks at how fast the error is changing. As the speed races up, the error shrinks fast. So D pulls back, and the controller eases off early. That brakes the approach.\n\nAt Kd = 1 s the overshoot falls from 25% to about **12%**. The speed settles in about 6 s, not 9 s.',
    state: { view: 'step', Kp: 2, Ki: 0.6, Kd: 1, ghost: { Kp: 2, Ki: 0.6, label: 'PI, no D' }, marks: ['overshoot', 'settle'], controls: ['Kd'] },
    foot: 'D works on the measured speed only, so the setpoint\'s jump gives it no kick.' },

  { name: 'Take I away', mode: 'quiz', section: 5,
    task: 'Take I away: Ki = 0, with Kp = 3 and Kd = 1 s. Where does the speed settle?',
    answer: { value: 1125, unit: 'rpm', decimals: 0, slips: [
      { value: 1500, why: 'That is what I does, by adding up the error. D reads only how fast the error changes. A steady error is not changing, so D gives nothing.' },
      { value: 375, why: 'That is the error left: 1,500 − 1,125. The question asks for the speed.' },
      { value: 1000, why: 'That is P alone at Kp = 2. Work it with Kp = 3: 1,500 × 3 ÷ 4.' },
      { value: 4500, why: 'That is 1,500 × 3 on its own. Divide it by 1 + Kp = 4.' },
    ] },
    hint: 'D gives no push once the speed is steady. So use P alone: 1,500 × Kp ÷ (1 + Kp).',
    why: 'D pushes only while the error is changing. Once the speed is steady, D gives nothing. So P alone sets the final value: 1,500 × 3 ÷ 4 = **1,125 rpm**.',
    state: { view: 'step', Kp: 3, Ki: 0, Kd: 1, marks: ['final', 'error'], ask: 'curve', controls: ['Kd'] },
    foot: 'D has a weak spot: too much D makes the output jump about with noise.' },

  { name: 'Each one\'s job', mode: 'synthesise', section: 6,
    text: 'Here is each one in a line.\nP acts on the error now. More P is faster, but swings more.\nI clears the steady sag. More I clears it sooner, but swings more.\nD tames the overshoot.\nTry Ki and Kd against the dashed curve, P alone.',
    read: 'Here is each one in a line.\nP acts on the error now. More P is faster, but swings more.\nI clears the steady sag. More I clears it sooner, but swings more.\nD tames the overshoot.\nThe dashed curve is P alone. The solid one has all three.',
    state: { view: 'step', Kp: 2, Ki: 0.6, Kd: 1, ghost: { Kp: 2, label: 'P alone' }, marks: ['final', 'error', 'overshoot', 'settle'], controls: ['Ki', 'Kd'] },
    foot: 'A real drive adds limits and noise, so its numbers will differ from this picture.' },

  { name: 'Last one: who is still pushing?', mode: 'quiz', section: 6,
    task: 'The speed has settled on 1,500 rpm, with all three on. Which part is still pushing?',
    options: [
      { label: 'I, from its running total', right: true, why: 'Right. The error is zero, so P and D give nothing. I\'s total stopped growing at zero, and it holds the push the drive needs.' },
      { label: 'P, from the error now', why: 'On the setpoint the error is zero. So P\'s push is Kp × 0 = 0. That is why P alone always leaves some error.' },
      { label: 'D, from how fast it changes', why: 'D pushes only while the error is changing. Settled, the error sits still at zero. So D gives nothing.' },
      { label: 'All three, in equal shares', why: 'P and D both read zero once settled: no error, and no change. Only I\'s running total is left, holding the push.' },
    ],
    why: 'Settled, the error is zero and steady. So P gives Kp × 0 = 0, and D gives nothing. I\'s running total holds the whole push.',
    state: { view: 'step', Kp: 2, Ki: 0.6, Kd: 1, marks: ['final', 'error'], ask: 'curve', controls: [] },
    foot: 'Kp = 2, Ki = 0.6 per second and Kd = 1 s, in the example model.' },
];
