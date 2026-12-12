// canvas: stator
// Lesson i2, Slip and torque: the stator's torque view, the sketch motor (four poles on 400 V 50 Hz, full load at
// 1440 rpm, breakdown torque 2.5 times full-load torque, locked-rotor torque 2 times) with a flat load line.
// The panel works the pump motor (s = 0.04, rotor frequency 2 Hz; now you: 970 rpm on six poles, and 2.5 Hz at 5%
// slip). So the card asks an overload of 2.3 times full-load torque (1275 rpm on the canvas: s = 0.15, 7.5 Hz), what
// twice the load does, a load past the peak, and the rotor frequency at the breakdown point (1105 rpm: 13.2 Hz).
// The I readout is the rotor's current only (the supply's magnetising current is not drawn), and friction is left
// out, so with no load the rotor reaches the field's speed.
const STEPS = [
  { name: 'What turns the rotor', mode: 'explore', section: 1,
    text: 'What makes the rotor turn? It has no wires to the supply. It is a [[squirrel-cage rotor]]: metal bars joined by a ring at each end.\n\nThe turning field cuts the bars and induces a current in them. A dot marks current coming out of the page. A cross marks current going in. Each bar carries current across the field, so it feels a force. That force pushes the rotor round after the field. Add load, and the dots and crosses grow.',
    read: 'What makes the rotor turn? It has no wires to the supply. It is a [[squirrel-cage rotor]]: metal bars joined by a ring at each end.\n\nThe turning field cuts the bars and induces a current in them. A dot marks current coming out of the page. A cross marks current going in. Each bar carries current across the field, so it feels a force. That force pushes the rotor round after the field.',
    state: { view: 'torque', load: 1, controls: ['load'] },
    foot: 'A sketch of a four-pole motor on 50 Hz. Its field turns at 1500 rpm.' },

  { name: 'Why it cannot catch the field', mode: 'explore', section: 2,
    text: 'What if the rotor caught the field? The field would stop cutting the bars. No cutting means no voltage, so no current and no torque. With no torque, the load slows the rotor down again.\n\nSo the rotor settles a little slower than the field. It runs just slow enough to make the torque the load needs. That lag is the [[slip]]. Take the load down to 0. The rotor catches the field, and its current falls to nothing.',
    read: 'What if the rotor caught the field? The field would stop cutting the bars. No cutting means no voltage, so no current and no torque. With no torque, the load slows the rotor down again.\n\nSo the rotor settles a little slower than the field. It runs just slow enough to make the torque the load needs. That lag is the [[slip]]. With no load at all, the rotor catches the field, and its current falls to nothing.',
    state: { view: 'torque', load: 1, readouts: ['N', 'I'], controls: ['load'] },
    foot: 'Friction is left out here. A real motor still needs a little slip with no load.' },

  { name: 'Slip as a number', mode: 'explore', section: 3,
    text: 'How big is the lag? Slip is the speed gap as a share of the field\'s speed. The rule: `s = (Ns − N) ÷ Ns`. Read it as: the speed gap, divided by the field\'s speed. Ns is the field\'s speed and N the rotor\'s, both in rpm.\n1. Put in this motor\'s speeds: s = (1500 − 1440) ÷ 1500.\n2. Find the gap: s = 60 ÷ 1500.\n3. Divide: s = **0.04**, which is 4%.',
    state: { view: 'torque', load: 1, readouts: ['N', 's'], controls: [] },
    foot: 'Full-load slip runs from about 6% in small motors to about 2% in large ones.' },

  { name: 'Now you: a heavy overload', mode: 'quiz', section: 3,
    task: 'The load rises to 2.3 times full-load torque. The rotor slows to 1275 rpm. What is the slip now, as a decimal?',
    answer: { value: 0.15, unit: '', decimals: 3, slips: [
      { value: 0.176, why: 'That divides by the rotor speed, 1275. Slip is a share of the field\'s speed, so divide by Ns = 1500.' },
      { value: 225, why: 'That is the speed gap in rpm. Slip is that gap as a share, so divide it by 1500.' },
      { value: 15, why: 'That is the slip as a percentage. As a decimal, divide it by 100.' },
      { value: 0.85, why: 'That is the rotor\'s speed as a share of the field\'s: 1275 ÷ 1500. Slip is the gap\'s share.' }] },
    hint: 'Use s = (Ns − N) ÷ Ns, with Ns = 1500 rpm. Find the gap first.',
    why: '1. Write the rule: s = (Ns − N) ÷ Ns.\n2. Put in the speeds: s = (1500 − 1275) ÷ 1500.\n3. Find the gap: s = 225 ÷ 1500.\n4. Divide: s = **0.15**, which is 15%.',
    state: { view: 'torque', load: 2.3, readouts: ['N', 's'], ask: 's', controls: [] },
    foot: '2.3 times full-load torque is an example of a heavy overload.' },

  { name: 'The rotor\'s own frequency', mode: 'explore', section: 4,
    text: 'How fast does the rotor current alternate? At standstill, at the supply\'s 50 Hz. Once the rotor turns, the field passes the bars only at the speed gap, Ns − N. That gap is s times Ns. So the bars are cut s times as often.\n\nThe rule: `rotor frequency = s × f`. For this motor at full load:\n1. Put in its slip: rotor frequency = 0.04 × 50.\n2. Multiply: rotor frequency = **2 Hz**.',
    state: { view: 'torque', load: 1, readouts: ['s', 'fr'], controls: ['load'] },
    foot: 'f is the supply frequency, 50 Hz here.' },

  { name: 'Now you: the overload\'s frequency', mode: 'quiz', section: 4,
    task: 'Back at 2.3 times full-load torque, the slip is 0.15. What is the rotor frequency, in hertz?',
    answer: { value: 7.5, unit: 'Hz', decimals: 1, slips: [
      { value: 50, why: 'That is the supply frequency. The rotor current has it only at standstill. Here the rotor turns, so multiply by the slip.' },
      { value: 2, why: 'That is the rotor frequency at full load, with 4% slip. The slip is bigger now, 0.15.' },
      { value: 750, why: 'That multiplies 50 by 15, the slip in per cent. Use the slip as a decimal, 0.15.' },
      { value: 42.5, why: 'That is 50 × 0.85, the rotor\'s speed share. The field cuts the bars at the gap\'s share, the slip.' }] },
    hint: 'Use rotor frequency = s × f, with f = 50 Hz.',
    why: '1. Write the rule: rotor frequency = s × f.\n2. Put in the numbers: rotor frequency = 0.15 × 50.\n3. Multiply: rotor frequency = **7.5 Hz**.',
    state: { view: 'torque', load: 2.3, readouts: ['s', 'fr'], ask: 'fr', controls: [] },
    foot: 'The same example overload, 2.3 times full-load torque.' },

  { name: 'More load, more slip', mode: 'explore', section: 5,
    text: 'What happens when you add load? The load slows the rotor a little, so the slip grows. The field now cuts the bars faster. That induces more current, so more torque.\n\nThe rotor slows until the motor\'s torque matches the load\'s. Raise the load and watch the slip and the rotor current climb together.',
    read: 'What happens when you add load? The load slows the rotor a little, so the slip grows. The field now cuts the bars faster. That induces more current, so more torque.\n\nThe rotor slows until the motor\'s torque matches the load\'s. As the load rises, the slip and the rotor current climb together.',
    state: { view: 'torque', load: 0.5, readouts: ['s', 'I'], controls: ['load'] },
    foot: 'The supply current rises with the rotor current, as in a transformer.' },

  { name: 'Twice the load', mode: 'quiz', section: 5,
    task: 'The load rises from full load to twice full-load torque. Where does the motor run now?',
    options: [
      { label: 'A little slower, with more slip', right: true, why: 'Right. It slows until the extra slip makes twice the torque. On the sketch, that is about 1340 rpm.' },
      { label: 'Much slower, at about half speed', why: 'It runs on the steep part of its curve. A small drop in speed gives a big rise in torque. So it slows only a little.' },
      { label: 'At the same speed, with more current', why: 'The current only rises if the field cuts the bars faster. That needs more slip, so the rotor must slow a little.' },
      { label: 'Nowhere, as it stalls', why: 'It stalls only past the curve\'s peak, 2.5 times full-load torque here. Twice full load is still below that peak.' },
    ],
    why: 'More load, more slip, more torque. The motor slows **a little**, until its torque matches the load\'s.',
    state: { view: 'torque', load: 2, ask: 'point', controls: [] },
    foot: 'The sketch puts full load at 1440 rpm, a slip of 4%.' },

  { name: 'The torque-speed curve', mode: 'explore', section: 6,
    text: 'Read the whole curve, from standstill up. At standstill, the point marked starting, the motor makes its [[locked-rotor torque]], 2 times full load here. As it speeds up, the torque dips a little, then climbs to a peak. That peak is the [[breakdown torque]], 2.5 times here.\n\nPast the peak the torque falls steeply to zero at 1500 rpm. The motor runs on that steep part.',
    state: { view: 'torque', load: 1, marks: true, readouts: ['N', 'T'], controls: ['load'] },
    foot: 'Breakdown torque is typically 2 to 3 times full-load torque.' },

  { name: 'Past the peak', mode: 'quiz', section: 6,
    task: 'The load rises to 2.6 times full-load torque. What happens to the motor?',
    options: [
      { label: 'It stalls and slows to a stop', right: true, why: 'Right. The curve\'s peak is 2.5 times full load. Nowhere does it reach 2.6, so the motor cannot match the load.' },
      { label: 'It runs a little slower, near the peak', why: 'It would need a point where its curve meets the load line. The curve tops out at 2.5, below the line, so there is no such point.' },
      { label: 'It speeds up to make more torque', why: 'Torque comes from slip, so more torque needs more slip, not less. And no speed gives 2.6 times full-load torque here.' },
    ],
    why: 'The breakdown torque, the curve\'s peak, is 2.5 times full load. The load needs 2.6, more than the motor can give at any speed. So it **stalls**. Its current then climbs to about 6 times full load on this sketch.',
    state: { view: 'torque', load: 2.6, marks: true, ask: 'stall', controls: [] },
    foot: 'A stalled motor heats up fast. Switch it off.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. Raise the load from nothing to past the peak.\n\nThe rotor slows, so the slip grows. The field cuts the bars faster, so the rotor frequency rises, and so do the current and the torque. Past the breakdown torque, the motor stalls. Then the slip is 1 and the rotor frequency is the full 50 Hz.',
    read: 'Put it together. As the load rises from nothing to past the peak, the rotor slows, so the slip grows. The field cuts the bars faster, so the rotor frequency rises, and so do the current and the torque.\n\nPast the breakdown torque, the motor stalls. Then the slip is 1 and the rotor frequency is the full 50 Hz.',
    state: { view: 'torque', load: 1, marks: true, tags: true, readouts: ['s', 'fr'], controls: ['load'] },
    foot: 'This is one motor\'s curve, simplified. Real curves change shape from motor to motor.' },

  { name: 'At the breakdown point', mode: 'quiz', section: 6,
    task: 'At its breakdown torque, 2.5 times full load, this motor turns at 1105 rpm. What is the rotor frequency, in hertz?',
    answer: { value: 13.2, unit: 'Hz', decimals: 1, accept: [13], slips: [
      { value: 0.263, why: 'That is the slip. Now multiply it by the 50 Hz supply to get the rotor frequency.' },
      { value: 17.9, why: 'That divides the gap by the rotor speed, 1105. Slip is a share of the field\'s speed, 1500.' },
      { value: 36.8, why: 'That uses the rotor\'s speed share, 1105 ÷ 1500. The rotor frequency uses the slip, the gap\'s share.' },
      { value: 50, why: 'That is the supply frequency. The rotor has it only at standstill, and here it still turns.' }] },
    hint: 'Find the slip first, with s = (Ns − N) ÷ Ns. Then rotor frequency = s × f.',
    why: '1. Find the gap: s = (1500 − 1105) ÷ 1500 = 395 ÷ 1500.\n2. Divide: s = 0.263.\n3. Write the second rule: rotor frequency = s × f.\n4. Put in the numbers: rotor frequency = 0.263 × 50.\n5. Multiply: rotor frequency = **13.2 Hz**.',
    state: { view: 'torque', load: 2.5, marks: true, readouts: ['N', 'fr'], ask: 'fr', controls: [] },
    foot: 'At the peak the motor has nothing to spare. Any more load and it stalls.' },
];
