// canvas: device
// Lesson i3, Thyristors, TRIACs and IGBTs: the thyristor view, a lamp fed through the switch from 24 V DC or
// 230 V 50 Hz AC, over the gate and lamp-current scope (the canvas's defaults). There is no Fire button: the
// "Fire at" slider sets the firing point (ms into each half-cycle on AC, the gate signal's start on DC) and "Gate
// off at" its end on DC; the supply switched off at 30 ms is the `cut` key. The "now you" fires at 4 ms (6 ms a
// cycle) and the TRIAC question at 6 ms (8 ms a cycle), never the panel's 5 ms, 2.5 ms or the practice's 7.5 ms;
// no step before them shows the "Current flows, each cycle" readout at a setting he could move.
const STEPS = [
  { name: 'A diode with a gate', mode: 'explore', section: 1,
    text: 'How could you switch a diode on when you choose? Picture a diode with a third lead, called the gate. That is a [[thyristor]]. Like a diode, it passes current one way only. Until its gate gets a signal, it blocks.\n\nSlide Fire at to set when the gate signal starts. The lamp lights at that moment.',
    read: 'How could you switch a diode on when you choose? Picture a diode with a third lead, called the gate. That is a thyristor. Like a diode, it passes current one way only. Until its gate gets a signal, it blocks.\n\nThe lamp lights the moment the gate signal starts.',
    state: { view: 'thyristor', supply: 'dc', dev: 'thyristor', fire: 5, stop: 38, controls: ['fire'] },
    foot: 'A 24 V DC supply feeds the lamp. Datasheets also call a thyristor an SCR.' },

  { name: 'Cut the gate short', mode: 'quiz', section: 1,
    task: 'The gate signal now runs from 5 ms to 12 ms. For how long does the lamp get current, in the 40 ms shown?',
    state: { view: 'thyristor', supply: 'dc', dev: 'thyristor', fire: 5, stop: 12, ask: 'latch', controls: ['stop'] },
    answer: { value: 35, unit: 'ms', decimals: 0, slips: [
      { value: 7, why: 'That is how long the gate signal lasts: 12 − 5. A thyristor needs only a short pulse. Once it has latched, it stays on after the gate signal ends.' },
      { value: 12, why: 'That is when the gate signal ends. Ending the gate signal does not turn a latched thyristor off. The lamp stays lit to the end.' },
      { value: 28, why: 'That counts from 12 ms, when the gate signal ends. The lamp lights at 5 ms, when the gate signal starts.' },
      { value: 40, why: 'That counts from 0 ms. The thyristor blocks until it is fired at 5 ms. So count from 5 ms.' }] },
    hint: 'The lamp lights when the gate signal starts. Ask whether it goes out when the gate signal ends.',
    why: '1. It is fired at 5 ms, so the lamp lights.\n2. Its current passes the [[latching current]], so it holds itself on. The gate signal ending at 12 ms changes nothing.\n3. It stays on to the end: 40 − 5 = **35 ms**.',
    foot: 'The gate signal starts at 5 ms and ends at 12 ms.' },

  { name: 'It latches', mode: 'explore', section: 1,
    text: 'Why does it stay on? Inside, it acts like two transistors. Each one keeps the other switched on. Once started, it holds itself on.\n\nSlide the gate\'s end as early as you like. The lamp stays lit. So the gate cannot turn an ordinary thyristor off.',
    read: 'Why does it stay on? Inside, it acts like two transistors. Each one keeps the other switched on. Once started, it holds itself on.\n\nHowever early the gate signal ends, the lamp stays lit. So the gate cannot turn an ordinary thyristor off.',
    state: { view: 'thyristor', supply: 'dc', dev: 'thyristor', fire: 5, stop: 12, inside: true, controls: ['stop'] },
    foot: 'Remember the bipolar transistor: a small current controls a bigger one.' },

  { name: 'Only the current stops it', mode: 'explore', section: 2,
    text: 'So what does turn it off? Its own current falling. It stays on until the current drops below the [[holding current]], the dashed line.\n\nOn DC, the current never falls by itself. Here the supply is switched off at 30 ms. The current falls to zero, and the lamp goes out.',
    state: { view: 'thyristor', supply: 'dc', dev: 'thyristor', fire: 5, stop: 12, cut: 30, controls: ['stop'] },
    foot: 'Ending the gate signal never makes the circuit dead. Isolate upstream and prove dead.' },

  { name: 'On AC', mode: 'quiz', section: 2,
    task: 'On 230 V AC at 50 Hz, it is fired 5 ms into the positive half. When does it turn off?',
    state: { view: 'thyristor', supply: 'ac', dev: 'thyristor', fire: 5, ask: 'off', controls: [] },
    options: [
      { label: 'Just before the wave\'s zero', right: true, why: 'Right. On AC the current falls every half-cycle. Just before the zero, it drops below the holding current. So the thyristor turns off.' },
      { label: 'When the gate pulse ends', why: 'That is how a transistor behaves. Once a thyristor has latched, its gate has no say. Only its current falling turns it off.' },
      { label: 'At the top of the wave', why: 'At the top, the current is at its largest. That is far above the holding current. It turns off only as the current falls towards zero.' },
      { label: 'Never: it stays latched', why: 'That is true on DC, where the current never falls. On AC the current falls to zero every half-cycle. So it drops out each time.' }],
    why: 'On AC the current falls to zero every half-cycle. Just before each zero, it drops below the holding current. So it turns off **just before the zero**.',
    foot: 'Time is slowed right down. Real 50 Hz has 100 half-cycles a second.' },

  { name: 'Fire later, less power', mode: 'explore', section: 2,
    text: 'It turns off near every zero, so you fire it again each cycle. You choose when. Fire later in each half-cycle, and less of the wave reaches the lamp.\n\nSlide Fire at and watch the bumps of current. In the negative half it blocks, even when the gate is pulsed.',
    read: 'It turns off near every zero, so you fire it again each cycle. You choose when. Fire later in each half-cycle, and less of the wave reaches the lamp.\n\nIn the negative half it blocks, even when the gate is pulsed.',
    still: { fire: 8 },
    state: { view: 'thyristor', supply: 'ac', dev: 'thyristor', fire: 2, controls: ['fire'] },
    foot: 'The faint line is the supply\'s wave. The bold line is the lamp\'s current.' },

  { name: 'One cycle on 50 Hz', mode: 'explore', section: 3,
    text: 'Say you fire it at the top of each positive half. When does the lamp get current?\n1. Find the cycle time: T = 1 ÷ 50 = 0.02 s = 20 ms.\n2. Halve it: each half lasts 10 ms.\n3. The top is halfway in, so it fires at 5 ms.\n4. It turns off just before 10 ms.\n5. Take one from the other: 10 − 5 = 5 ms.\n6. It blocks the negative half, up to 20 ms.\nSo current flows for **5 ms in every 20 ms**.',
    state: { view: 'thyristor', supply: 'ac', dev: 'thyristor', fire: 5, controls: [], readouts: ['T', 'on'] },
    foot: 'It fires again at the next top, 25 ms.' },

  { name: 'Now you: fire at 4 ms', mode: 'quiz', section: 3,
    task: 'Now it fires 4 ms into each positive half. How long does current flow in each 20 ms cycle?',
    state: { view: 'thyristor', supply: 'ac', dev: 'thyristor', fire: 4, ask: 'on', controls: ['fire'], readouts: ['on'] },
    answer: { value: 6, unit: 'ms', decimals: 1, slips: [
      { value: 4, why: 'That is when it fires, not how long it conducts. It then carries on until just before the zero, at 10 ms.' },
      { value: 16, why: 'That runs from 4 ms to the end of the cycle, at 20 ms. It turns off just before the zero at 10 ms. Then it blocks the negative half.' },
      { value: 12, why: 'That counts both halves. A thyristor passes the positive half only. It blocks the negative half, even when fired.' }] },
    hint: 'Each half lasts 10 ms. It conducts from when it fires to the end of the positive half.',
    why: '1. Each half-cycle lasts 10 ms.\n2. It fires at 4 ms and turns off just before 10 ms.\n3. Take one from the other: 10 − 4 = **6 ms** in every 20 ms.',
    foot: 'The lamp keeps one resistance, so its current follows the wave.' },

  { name: 'The TRIAC: both halves', mode: 'explore', section: 4,
    text: 'What if you want both halves of the AC? A [[TRIAC]] acts like two thyristors back to back, sharing one gate. One of the two always faces forward. So it can fire in either half.\n\nIt latches too. So it stays on until its current falls near the next zero. Slide Fire at: both bumps shrink together.',
    read: 'What if you want both halves of the AC? A TRIAC acts like two thyristors back to back, sharing one gate. One of the two always faces forward. So it can fire in either half.\n\nIt latches too. So it stays on until its current falls near the next zero. Fired later, both bumps shrink together.',
    still: { fire: 7 },
    state: { view: 'thyristor', supply: 'ac', dev: 'triac', fire: 3, controls: ['fire'] },
    foot: 'A light dimmer is usually a TRIAC. It is never a means of isolation.' },

  { name: 'A TRIAC dimmer', mode: 'quiz', section: 4,
    task: 'A TRIAC dimmer fires 6 ms into each half. How long does the lamp get current in each 20 ms cycle?',
    state: { view: 'thyristor', supply: 'ac', dev: 'triac', fire: 6, ask: 'on', controls: ['fire'], readouts: ['on'] },
    answer: { value: 8, unit: 'ms', decimals: 1, slips: [
      { value: 4, why: 'That is one half only. A TRIAC fires in both halves. So double it: 2 × 4.' },
      { value: 6, why: 'That is the firing time, not how long it conducts. In each half it runs from 6 ms to the zero at 10 ms.' },
      { value: 12, why: 'That doubles the firing time: 2 × 6. In each half it conducts from when it fires to the zero: 10 − 6 = 4 ms.' },
      { value: 14, why: 'That runs from when it fires to the end of the cycle. It turns off near each zero, then fires again in the next half.' }] },
    hint: 'In each half it conducts from when it fires to the zero at 10 ms. A TRIAC does this in both halves.',
    why: '1. Each half lasts 10 ms.\n2. In each half it conducts from 6 ms to 10 ms: 10 − 6 = 4 ms.\n3. It does this in both halves: 2 × 4 = **8 ms** in every 20 ms.',
    foot: 'Fired later, the lamp gets less of each half, so it looks dimmer.' },

  { name: 'The IGBT: off on command', mode: 'synthesise', section: 5,
    text: 'What if you need to switch off at any moment? A thyristor cannot. An [[IGBT]] can. It is a transistor built for big currents, and its gate keeps control. Gate on, it conducts. Gate off, it stops.\n\nSlide the gate\'s end. Then pick the thyristor and slide it again. The thyristor stays on.',
    read: 'What if you need to switch off at any moment? A thyristor cannot. An IGBT can. It is a transistor built for big currents, and its gate keeps control. Gate on, it conducts. Gate off, it stops.\n\nGiven the same gate signal, a thyristor stays on after it ends.',
    state: { view: 'thyristor', supply: 'dc', dev: 'igbt', fire: 5, stop: 20, controls: ['stop', 'dev'] },
    foot: 'Drives use IGBTs. A drive\'s capacitors can stay charged after isolation, so prove them dead.' },

  { name: 'Same gate, two switches', mode: 'quiz', section: 5,
    task: 'On DC, an IGBT and a thyristor get the same gate signal, from 5 ms to 15 ms. Which lamp is still lit at 25 ms?',
    state: { view: 'thyristor', supply: 'dc', dev: 'igbt', fire: 5, stop: 15, ask: 'off', controls: ['dev'] },
    options: [
      { label: 'Only the thyristor\'s', right: true, why: 'Right. The thyristor latched, so it stays on. The IGBT stopped when its gate signal ended, at 15 ms.' },
      { label: 'Only the IGBT\'s', why: 'That swaps the two. The IGBT obeys its gate, so it stopped at 15 ms. The thyristor latched and stays on.' },
      { label: 'Both lamps', why: 'That treats the IGBT as latching too. In normal use it does not latch. Its gate keeps control, so it stops when the gate signal ends.' },
      { label: 'Neither lamp', why: 'That treats the thyristor as obeying its gate. Once latched, it holds itself on. On DC its current never falls, so it stays on.' }],
    why: 'The thyristor latched, so it stays on. The IGBT obeys its gate, so it stopped at 15 ms. So **only the thyristor\'s lamp** is lit.',
    foot: 'Expect a diode across each IGBT, often in the same module.' },
];
