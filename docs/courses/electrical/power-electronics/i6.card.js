// canvas: converter
// Lesson i6: Inverters, building AC from DC. Drawn on the lesson's 540 V DC supply (a three-phase bridge on 400 V):
// 50 % gives 270 V, 80 % 432 V, 20 % 108 V, 70 % 378 V. The card's own questions use other figures: 75 % (405 V)
// with fixed widths, 90 % at the sine's top (486 V, from a width swing of 80 %) and a 30 Hz pattern. The scope draws
// 12 pulses each 50 Hz cycle, so the 100 times reactance figure is told, not drawn. Each IGBT's diode is left out.
const STEPS = [
  { name: 'Swap the leads', mode: 'explore', section: 1,
    text: 'How could you make AC from a battery by hand? Join a lamp to it, then swap the two leads over. Keep swapping, and you have AC.\n\nAn inverter does the swapping with four switches, set out like an H. This is an [[H-bridge]]. Top left and bottom right send current one way through the motor winding. Top right and bottom left send it back. Swap the pairs and watch the arrow turn round.',
    read: 'How could you make AC from a battery by hand? Join a lamp to it, then swap the two leads over. Keep swapping, and you have AC.\n\nAn inverter does the swapping with four switches, set out like an H. This is an [[H-bridge]]. Top left and bottom right send current one way through the motor winding. Top right and bottom left send it back.',
    state: { topo: 'hbridge', drive: 'manual', pair: 'a', scope: false, controls: ['pair'] },
    still: { pair: 'b' },
    foot: 'In a drive, the switches are usually IGBTs. Unlike a thyristor, an IGBT turns off on command.' },

  { name: 'Predict: both on at once', mode: 'quiz', section: 1,
    task: 'Here is one upright of the H on its own. It is two switches in series across the 540 V supply. The top switch is on. What if the bottom one turned on too?',
    state: { topo: 'leg', pwm: 'fixed', D: 50, at: 5, short: true, scope: false, ask: 'short', controls: [] },
    options: [
      { label: 'Plus is shorted straight to minus', right: true, why: 'Right. Two closed switches join plus to minus with nothing in between. That is a short across the DC supply.' },
      { label: 'The winding gets the full 540 V', why: 'The two closed switches make their own path from plus to minus. Nothing in that path limits the current. So the supply is shorted, and the winding is left out.' },
      { label: 'The output sits halfway, at 270 V', why: 'That treats the switches like two resistors sharing the voltage. A closed switch drops almost nothing. So two closed switches make a short across the supply.' },
    ],
    why: 'A closed switch drops almost nothing. So two closed switches join plus straight to minus: **the DC supply is shorted**.',
    foot: 'Before you touch it, isolate the AC and any battery. The capacitors stay charged, so wait the discharge time marked on the drive. Then prove the DC side dead.' },

  { name: 'Never both on', mode: 'explore', section: 2,
    text: 'So the control never lets both switches in a leg be on. It turns one off, waits a moment, then turns its partner on. That short wait, with both off, is the [[dead time]].\n\nWith the top switch on, the leg\'s output sits at plus. With the bottom one on, it sits at minus. So the output is a string of pulses, each 540 V high.',
    state: { topo: 'leg', pwm: 'fixed', D: 50, gates: true, controls: [] },
    foot: 'Real dead times are far shorter. Watch the switches: for a moment, both are off.' },

  { name: 'Each pulse\'s width sets its average', mode: 'explore', section: 3,
    text: 'Swapping in plain halves gives a square wave. So how can on-off switches make a smooth wave? Start with the duty cycle: the share of each switching cycle the switch is on.\n\nThe rule: `average = D × Vdc`. Read it as "the average equals the duty cycle times the DC voltage". The DC here is 540 V, from a three-phase bridge on 400 V: 1.35 × 400. With the switch on a quarter of the time, the average is 0.25 × 540 = **135 V**.',
    state: { topo: 'leg', pwm: 'fixed', D: 25, gates: true, avgs: true, readouts: ['avg'], controls: ['D'] },
    foot: 'The average is measured from the DC minus. D goes in as a decimal: a quarter is 0.25.' },

  { name: 'Now you: on 75% of the time', mode: 'quiz', section: 3,
    task: 'Now you. Every pulse is on 75% of the time. What is the average, measured from the DC minus?',
    state: { topo: 'leg', pwm: 'fixed', D: 75, gates: true, avgs: true, readouts: ['avg'], ask: 'avg', controls: [] },
    answer: { value: 405, unit: 'V', decimals: 0, slips: [
      { value: 300, why: 'That uses 400 V, the AC supply. The leg switches the DC, which is 540 V. So multiply 0.75 by 540.' },
      { value: 135, why: 'That is the share of time the pulse is off, 0.25 × 540. Use the share it is on, 0.75.' },
      { value: 540, why: 'That is the height of each pulse. The average counts the off time too. So it is 0.75 × 540.' },
      { value: 40500, why: 'That puts in 75 as it stands. D goes in as a decimal, so 75% is 0.75.' },
    ] },
    hint: 'average = D × 540 V, with D = 0.75.',
    why: '1. Write the rule: average = D × Vdc.\n2. Put in the numbers: average = 0.75 × 540 V.\n3. Multiply: average = **405 V**.',
    foot: 'The duty cycle here is an example.' },

  { name: 'Make the widths follow a sine', mode: 'explore', section: 4,
    text: 'Now change the width pulse by pulse. The control compares the sine it wants with a fast triangle. While the sine sits above the triangle, the top switch is on. Near the sine\'s top, it sits above most of each triangle. So the pulse there is wide. Near its bottom, the pulse is narrow. This is [[sinusoidal PWM]].\n\nHow far the widths swing sets the output voltage. Change the swing and watch the line of averages.',
    read: 'Now change the width pulse by pulse. The control compares the sine it wants with a fast triangle. While the sine sits above the triangle, the top switch is on. Near the sine\'s top, it sits above most of each triangle. So the pulse there is wide. Near its bottom, the pulse is narrow. This is [[sinusoidal PWM]].\n\nHow far the widths swing sets the output voltage. The line joining the averages traces a sine.',
    state: { topo: 'leg', pwm: 'sine', m: 60, fo: 50, avgs: true, controls: ['m'] },
    foot: 'The scope draws far fewer, wider pulses than a real drive makes.' },

  { name: 'Which frequency reaches the motor?', mode: 'quiz', section: 4,
    task: 'Say the pulses come 5,000 times a second. The pattern of widths repeats 30 times a second. What frequency does the motor get?',
    state: { topo: 'leg', pwm: 'sine', m: 60, fo: 30, avgs: true, ask: 'fo', controls: ['fo'] },
    options: [
      { label: '30 Hz', right: true, why: 'Right. The pattern of widths makes the sine. It repeats 30 times a second, so the motor gets 30 Hz.' },
      { label: '50 Hz', why: '50 Hz is the mains frequency. The inverter builds its own AC from the DC, so the mains frequency does not reach the motor. Here the pattern repeats 30 times a second.' },
      { label: '5,000 Hz', why: 'That is the pulse rate, the switching frequency. The pulses only carve out the shape. The shape repeats 30 times a second.' },
    ],
    why: 'The pattern repeats 30 times a second, so the motor gets **30 Hz**. The pulse rate only carves out the shape.',
    foot: '5,000 a second is an example. Real drives switch thousands of times a second.' },

  { name: 'Worked: one leg at the top', mode: 'explore', section: 5,
    text: 'Where is one leg\'s average at the top of the sine? Say the pulse there is on 80% of the time.\n1. Write the rule: average = D × 540 V.\n2. Put in D: average = 0.8 × 540 V.\n3. Multiply: average = **432 V**.\n4. The winding\'s other end is joined to the middle, 270 V. So take that off: 432 − 270 = **162 V**.\nAt the bottom it gets 162 V the other way. That swing is the AC the leg makes.',
    state: { topo: 'leg', pwm: 'sine', m: 60, fo: 50, at: 5, avgs: true, rule: 'leg', readouts: ['Dat', 'avg', 'swing'], controls: [] },
    foot: 'The middle is half of 540 V. The duty at the top is an example.' },

  { name: 'Now you: on 90% at the top', mode: 'quiz', section: 5,
    task: 'Now you. The widths swing further, so the top pulse is on 90% of the time. What is its average, measured from the DC minus?',
    state: { topo: 'leg', pwm: 'sine', m: 80, fo: 50, at: 5, avgs: true, rule: 'leg', readouts: ['avg', 'swing'], ask: 'avg', controls: [] },
    answer: { value: 486, unit: 'V', decimals: 0, slips: [
      { value: 216, why: 'That is how far above the middle it sits, 486 − 270. Measured from the DC minus, it is 0.9 × 540.' },
      { value: 360, why: 'That uses 400 V, the AC supply. The leg switches the DC, so use 540 V.' },
      { value: 432, why: 'That is the 80% pulse from before. This one is on 90% of the time, so it is 0.9 × 540.' },
      { value: 54, why: 'That is the share of time it is off, 0.1 × 540. Use the share it is on, 0.9.' },
    ] },
    hint: 'average = D × 540 V, with D = 0.9.',
    why: '1. Write the rule: average = D × 540 V.\n2. Put in D: average = 0.9 × 540 V.\n3. Multiply: average = **486 V**.\nThat is 216 V above the middle.',
    foot: 'The duty here is an example. A bigger swing gives a bigger output voltage.' },

  { name: 'The motor smooths the current', mode: 'explore', section: 6,
    text: 'The voltage at the motor is still pulses at the full DC voltage. So why is its current smooth? The winding is an inductor. Its reactance rises with frequency.\n\nSay the pulses come at 5 kHz, and the sine at 50 Hz. 5,000 ÷ 50 = 100, so the reactance is 100 times bigger for the pulses. So the fast pulses drive only a little current. The slow sine drives most of it.',
    state: { topo: 'hbridge', drive: 'spwm', m: 60, fo: 50, current: true, controls: ['m'] },
    foot: 'At 5 kHz, each 50 Hz cycle would hold 100 pulses.' },

  { name: 'Put it together: three legs', mode: 'synthesise', section: 6,
    text: 'A three-phase inverter has three legs and six switches. Each leg follows its own sine, and the three sines sit 120° apart.\n\nThe width swing sets the voltage. How often the pattern repeats sets the frequency. The winding smooths each leg\'s pulses into a near-sine current. Change both and watch the current follow.',
    read: 'A three-phase inverter has three legs and six switches. Each leg follows its own sine, and the three sines sit 120° apart.\n\nThe width swing sets the voltage. How often the pattern repeats sets the frequency. The winding smooths each leg\'s pulses into a near-sine current.',
    state: { topo: 'leg', three: true, pwm: 'sine', m: 60, fo: 50, current: true, controls: ['m', 'fo'] },
    foot: 'Each real IGBT has a diode beside it. The picture leaves the diodes out.' },

  { name: 'Predict: swap each half-cycle', mode: 'quiz', section: 6,
    task: 'Now the bridge just swaps over once each half-cycle. Each half-cycle, the winding gets one solid block of 540 V. What does the motor current do?',
    state: { topo: 'hbridge', drive: 'square', m: 60, fo: 50, current: true, ask: 'current', controls: [] },
    options: [
      { label: 'Ramps up and down in a zigzag', right: true, why: 'Right. Each half-cycle the winding sees the full 540 V one way. Its current cannot jump, so it ramps, then turns at each swap.' },
      { label: 'Follows a smooth sine', why: 'A sine needs widths that follow a sine. Here each half-cycle is one solid block of voltage. So the current ramps one way, then the other.' },
      { label: 'Jumps between two levels', why: 'That is what the voltage does. The winding is an inductor, so its current cannot jump. It ramps up and down instead.' },
    ],
    why: 'Each half-cycle, the winding sees the full 540 V one way. Its current cannot jump, so it ramps, then turns at each swap: **a zigzag**.',
    foot: 'The winding is drawn as a coil with some resistance.' },
];
