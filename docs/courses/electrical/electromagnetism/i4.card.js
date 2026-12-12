// canvas: induction
// Lesson i4, Electromagnetic induction. The magnet bench is set to the lesson's worked example: the flux is 3 mWb with
// the magnet fully in, and the fast push takes 0.1 s (2 m/s over the 0.2 m travel), so 200 turns give 6 V on average;
// the slow push takes 0.4 s (1.5 V). The turns reach 200 so the meter reads ±10 V. The rod reaches 10 m/s for the
// lesson's 1 V wire (0.5 T, 0.2 m).
const LESSON = {
  N: { min: 50, max: 200, step: 50, value: 200 },
  v: { min: 1, max: 10, step: 1, value: 10 },
  phimax: 0.003, speeds: [0.5, 2],
};
const STEPS = [
  { name: 'A magnet and a coil', mode: 'explore', section: 1,
    text: 'Can you make a voltage with no battery? The magnet just went into the coil, and the meter kicked. Parked inside, it reads zero, though the flux through the coil is at its biggest. Only a changing flux makes a voltage: that is [[electromagnetic induction]].',
    state: { view: 'magnet', N: 200, x: 0.2, speed: 'slow', play: 'in', lenz: false, controls: ['x'], readouts: ['phi'] },
    foot: 'Fully in, the flux is 3 mWb, an example value. Its rise is drawn as a smooth sketch.' },

  { name: 'Pull it out', mode: 'quiz', section: 1,
    task: 'Pushing the magnet in swung the needle right. Which way does it swing as you pull the magnet out?',
    options: [
      { label: 'To the left', right: true, why: 'Pulling it out makes the flux through the coil fall instead of rise. The EMF follows the change, so it turns round.' },
      { label: 'To the right again', why: 'That treats the voltage as coming from the magnet itself. It comes from the change in flux. Pulling out makes the flux fall, so the change, and the EMF, turn round.' },
      { label: 'It stays at zero', why: 'That would be true if the magnet stayed put. Moving it out changes the flux through the coil as much as moving it in did, so the meter kicks again.' },
    ],
    why: 'Going in, the flux through the coil rises. Coming out, it falls. The EMF follows how the flux changes, so the needle swings **to the left**.',
    state: { view: 'magnet', N: 200, x: 0.2, speed: 'slow', lenz: false, ask: 'meter', controls: ['push'] },
    foot: 'A centre-zero meter swings either way from the middle, so it shows which way the EMF points.' },

  { name: 'Faster, bigger', mode: 'explore', section: 2,
    text: 'What makes the kick bigger? Push in slow, then fast. The fast push makes the same flux change in a quarter of the time, so its average EMF is four times as big.\n\nThe rule: `e = N × ΔΦ ÷ Δt`, the turns times the flux change, over the time it took.',
    read: 'What makes the kick bigger? The fast push makes the same flux change in a quarter of the time, so its average EMF is four times as big.\n\nThe rule: `e = N × ΔΦ ÷ Δt`, the turns times the flux change, over the time it took.',
    state: { view: 'magnet', N: 200, x: 0, speed: 'slow', play: 'in', lenz: false, controls: ['push', 'speed'], readouts: ['avg', 'dt'], rule: 'faraday' },
    foot: 'A weber is a volt-second, so webers per second are volts.' },

  { name: 'Half the turns', mode: 'quiz', section: 2,
    task: 'The fast push into 200 turns gives an average of 6 V. Wind the coil down to 100 turns and push just as fast. What is the average EMF now?',
    options: [
      { label: '3 V, half as much', right: true, why: 'The changing flux passes through every turn, and each turn adds its share. Half the turns, half the EMF.' },
      { label: '6 V, the same', why: 'That treats the EMF as set by the magnet alone. The changing flux makes an EMF in every turn, and the turns add like cells in series. Fewer turns, fewer shares.' },
      { label: '12 V, twice as much', why: 'That has fewer turns making more. Each turn adds its own share, so taking turns away takes volts away, like taking cells out of a series string.' },
      { label: '1.5 V, a quarter', why: 'A quarter would come from a push that takes four times as long. Only the turns changed, and the EMF keeps step with them.' },
    ],
    why: 'In `e = N × ΔΦ ÷ Δt` the flux change and the time stay the same, and N halves, so e halves: 100 × 0.003 ÷ 0.1 = **3 V**.',
    state: { view: 'magnet', N: 100, x: 0, speed: 'fast', lenz: false, ask: 'avg', readouts: ['avg'], controls: ['push'], rule: 'faraday' },
    foot: 'The magnet, its speed and the flux change are as before: only the turns change.' },

  { name: 'Worked: 200 turns', mode: 'explore', section: 3,
    text: 'Say the fast push raises the flux through 200 turns from 0 to 3 mWb in 0.1 s.\n1. Put in what you know: e = 200 × 3 mWb ÷ 0.1 s.\n2. Put the flux in webers: e = 200 × 0.003 ÷ 0.1.\n3. Find how fast the flux changes: e = 200 × 0.03.\n4. Multiply by the turns: **e = 6 V**.',
    state: { view: 'magnet', N: 200, x: 0, speed: 'fast', play: 'in', lenz: false, controls: ['push'], readouts: ['avg', 'dt'], rule: 'faraday' },
    foot: '3 mWb is 0.003 Wb: up one rung of the prefix ladder, ÷ 1000.' },

  { name: 'Now you: 150 turns', mode: 'quiz', section: 3,
    task: 'Now the coil has 150 turns, and the same fast push raises the flux from 0 to 3 mWb in 0.1 s. What is the average EMF?',
    answer: { value: 4.5, unit: 'V', decimals: 1, slips: [
      { value: 6, why: 'That is the EMF from 200 turns. This coil has 150, so it makes three quarters as much.' },
      { value: 4500, why: 'That leaves the flux in milliwebers. Put it in webers first: 3 mWb is 0.003 Wb.' },
      { value: 0.03, why: 'That is how fast the flux changes, the EMF of one turn. Multiply by the 150 turns.' },
      { value: 0.045, why: 'That multiplies by the time. The rule divides by it: a quicker change gives more volts.' },
    ] },
    hint: 'e = N × ΔΦ ÷ Δt = 150 × 0.003 ÷ 0.1, in volts.',
    why: '1. Put in what you know: e = 150 × 0.003 ÷ 0.1.\n2. Find how fast the flux changes: e = 150 × 0.03.\n3. Multiply by the turns: **e = 4.5 V**.',
    state: { view: 'magnet', N: 150, x: 0, speed: 'fast', lenz: false, ask: 'avg', readouts: ['avg'], controls: [], rule: 'faraday' },
    foot: 'The rule gives the average over the push: the EMF rises and falls during the move.' },

  { name: 'The coil pushes back', mode: 'explore', section: 4,
    text: 'Which way does the induced current flow? Always the way that opposes the change that made it: [[Lenz\'s law]]. Push a north pole in, and the coil\'s near end becomes a north pole. Like poles repel. Swap the magnet\'s pole: the coil still pushes back.',
    read: 'Which way does the induced current flow? Always the way that opposes the change that made it: [[Lenz\'s law]]. Push a north pole in, and the coil\'s near end becomes a north pole. Like poles repel, so the coil pushes back.',
    state: { view: 'magnet', N: 200, x: 0.1, moving: 'in', speed: 'fast', pole: 'N', trace: false, controls: ['pole'] },
    foot: 'Either way you work harder, and that work becomes the electrical energy.' },

  { name: 'A south pole leaves', mode: 'quiz', section: 4,
    task: 'Now the magnet\'s south pole is pulled out of the coil. What pole appears at the coil\'s near end?',
    options: [
      { label: 'North', right: true, why: 'Unlike poles attract, so the coil pulls the leaving magnet back. It opposes the change.' },
      { label: 'South', why: 'That is the pole for a south pole coming in, to push it back. Going out, the flux falls instead, so the current turns round, and so does the coil\'s pole.' },
      { label: 'No pole at all', why: 'A leaving magnet changes the flux as much as an arriving one. A current flows while the flux changes, so the coil has a pole until the magnet stops.' },
    ],
    why: 'Lenz: the coil opposes the change. The south pole is leaving, so the coil pulls it back with a **north** pole, as unlike poles attract.',
    state: { view: 'magnet', N: 200, x: 0.1, moving: 'out', speed: 'fast', pole: 'S', trace: false, ask: 'lenz', controls: ['pole'] },
    foot: 'A coil with its ends left open makes no current, so no pole and no push back.' },

  { name: 'A rod on rails', mode: 'explore', section: 5,
    text: 'What if the wire moves and the magnet stays put? A rod sliding on rails sweeps an area each second: its length times its speed. Flux is B times area, so it sweeps B × l × v webers a second, and that is its EMF: `e = Blv`. Here 0.5 × 0.2 × 10 = **1 V**.',
    state: { view: 'rod', v: 10, B: 0.5, l: 0.2, controls: ['v', 'B'], rule: 'blv' },
    foot: 'Moving a conductor through a steady field is how a generator works.' },

  { name: 'The rod\'s EMF', mode: 'quiz', section: 5,
    task: 'Now 0.3 m of rod lies between the rails, in the same 0.5 T field, sliding at 6 m/s. What does the voltmeter read?',
    answer: { value: 0.9, unit: 'V', decimals: 1, slips: [
      { value: 3, why: 'That is B × v, leaving out the length. The rod sweeps its length times its speed each second, so multiply by 0.3 m too.' },
      { value: 1.8, why: 'That is l × v, the area swept each second. Multiply by B, 0.5 T, to turn that area into flux.' },
      { value: 0.15, why: 'That is B × l, leaving out the speed. A faster rod sweeps more flux each second, so multiply by 6 m/s too.' },
      { value: 90, why: 'That has the length in centimetres. Put it in metres: 0.3 m.' },
    ] },
    hint: 'e = B × l × v, with l in metres and v in m/s.',
    why: '1. Put in what you know: e = 0.5 × 0.3 × 6.\n2. Multiply the first two: e = 0.15 × 6.\n3. Multiply again: **e = 0.9 V**, which is 900 mV.',
    state: { view: 'rod', v: 6, B: 0.5, l: 0.3, ask: 'e', controls: [], rule: 'blv' },
    foot: 'Only the length inside the field counts, and only its speed across the field.' },

  { name: 'Right hand for a generator', mode: 'synthesise', section: 6,
    text: 'Which way does the current flow? Use your right hand for a generator. Point your first finger along the field and your thumb along the motion. Your second finger gives the current: up the rod.\n\nFirst finger, Field. seCond finger, Current. thuMb, Motion.',
    state: { view: 'rod', v: 10, B: 0.5, l: 0.2, fleming: true, controls: ['v', 'B'], rule: 'blv' },
    foot: 'Left hand for a motor\'s push, right hand for a generator\'s current.' },

  { name: 'The push back', mode: 'quiz', section: 6,
    task: 'The rod\'s current sits in the field, so the field pushes the rod. Which way?',
    options: [
      { label: 'Against its motion, to the left', right: true, why: 'The push opposes the motion that makes the current, as Lenz\'s law says.' },
      { label: 'With its motion, to the right', why: 'That push would speed the rod up, making more current and more push: energy from nothing. The induced current always opposes the change that made it.' },
      { label: 'Up the rod, along the current', why: 'That is the current\'s own direction, from your right hand. The force on a current in a field is across it. Your left hand puts it along the rails.' },
      { label: 'No push: the rod is no magnet', why: 'A current across a field feels a force, the motor effect of F = BIl. The rod\'s own current runs across the field, so it is pushed.' },
    ],
    why: 'Current up, field into the page: your left hand gives a force **to the left, against the motion**. The work you do pushing against it becomes the electricity.',
    state: { view: 'rod', v: 10, B: 0.5, l: 0.2, lenz: true, ask: 'push', controls: [] },
    foot: 'Left hand for the push on a current, right hand for the current a motion makes.' },
];
