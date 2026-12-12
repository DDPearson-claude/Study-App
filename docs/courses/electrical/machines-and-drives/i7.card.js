// canvas: single
// Lesson i7, Single-phase motors, on the single-phase canvas (a 2-pole motor on 230 V, 50 Hz: Ns = 3000 rpm, full
// speed 2880 rpm, the centrifugal switch at 2160 rpm; the start current 30° ahead split-phase, 90° capacitor-start;
// the ring's delay 40°, an example). "Forward" is always the anticlockwise field, so after a clockwise push the two
// slip readouts swap. The panel works 2880 rpm (0.04 and 1.96) and its now-you a 4-pole motor at 1425 rpm (0.05 and
// 1.95); the card's own question uses 1200 rpm on this motor (0.6 and 1.4). Each prediction is asked on the step
// before the part that answers it, so the panel beside a question never holds its answer.
// The steps with a start winding open switched off, so he presses Switch on and sees the whole run-up: the tip's
// oval or circle, the rotor starting, and the switch opening near 2160 rpm.
// Fixes after review: the canvas slows the run-up while the start winding is in (the circle shows about 5 s, the
// oval about 8 s), so step 8 and step 7's answer show the circle; each Start winding pick on step 10 restarts from
// rest; the failed-capacitor question hides the plot's curves; a readout answer holds the rotor 2 s.
function cardPress(labels) {
  labels.forEach(function (t) {
    var b = Array.prototype.find.call(document.querySelectorAll('.kc-controls button'), function (e) { return e.textContent === t && e.offsetParent !== null; });
    if (b) b.click();
  });
}
const STEPS = [
  { name: 'One winding: a field on one line', mode: 'explore', section: 1,
    text: 'What does one winding do on AC? Its field grows, shrinks and flips, but stays on one line. Watch the arrow: it just swings up and down.\n\nA field that never sweeps round gives the rotor no push. So the rotor sits still, though current flows and the winding heats up.',
    read: 'What does one winding do on AC? Its field grows, shrinks and flips, but stays on one line. The arrow just swings up and down.\n\nA field that never sweeps round gives the rotor no push. So the rotor sits still, though current flows and the winding heats up.',
    state: { start: 'off', panel: 'wiring', controls: ['power'], readouts: ['N'] },
    foot: 'A small 2-pole motor on 230 V, 50 Hz. A turning field in it would turn at 120 × 50 ÷ 2 = 3000\u00a0rpm.' },

  { name: 'Predict: two fields in one', mode: 'quiz', section: 1,
    task: 'Picture the swinging field as two fields, turning opposite ways at the same speed. Added tip to tail, they make the swing. How big must the two be?',
    state: { start: 'off', two: true, panel: 'plot', ask: 'sizes', controls: [] },
    options: [
      { label: 'The same size', right: true, why: 'Right. Their sideways parts always cancel, and their up-and-down parts add. So the sum swings on one line.' },
      { label: 'The anticlockwise one bigger', why: 'Then the anticlockwise field would win. The sum would turn anticlockwise, and its tip would trace an oval. A swing on one line needs two equal fields.' },
      { label: 'The clockwise one bigger', why: 'Then the clockwise field would win. The sum would turn clockwise, and its tip would trace an oval. A swing on one line needs two equal fields.' }
],
    why: 'Their sideways parts always cancel, and their up-and-down parts add. So the sum swings on one line. They are **the same size**.',
    foot: 'Forward means the anticlockwise field. Backward means the clockwise one.' },

  { name: 'Equal pulls cancel, until you push', mode: 'explore', section: 2,
    text: 'Each turning field pulls the rotor its own way. At standstill both pass it equally fast, so each slip is 1. The pulls cancel: the total curve is zero at 0\u00a0rpm.\n\nPush the rotor either way, and it speeds up that way. Forward always means the anticlockwise field. So after a clockwise push, the backward slip is the small one.',
    read: 'Each turning field pulls the rotor its own way. At standstill both pass it equally fast, so each slip is 1. The pulls cancel: the total curve is zero at 0\u00a0rpm.\n\nPushed either way, the rotor speeds up that way. Forward always means the anticlockwise field. So after a clockwise push, the backward slip is the small one.',
    still: function () { cardPress(['Push anticlockwise']); },
    state: { start: 'off', two: true, panel: 'plot', controls: ['push'], readouts: ['sf', 'sb'] },
    foot: 'Time is slowed 100 times, so one supply cycle takes 2 seconds.' },

  { name: 'The two slips at full speed', mode: 'explore', section: 3,
    text: 'How hard does each field pull once it runs? Use the slip rule, `s = (Ns − N) ÷ Ns`. It says how fast a field slides past the rotor, as a share of its own speed. Ns is the fields\' speed, 3000\u00a0rpm. N is the rotor\'s, 2880\u00a0rpm.\n1. Forward: s = (3000 − 2880) ÷ 3000 = **0.04**.\n2. Backward turns the other way, so the speeds add: s = (3000 + 2880) ÷ 3000.\n3. s = 5880 ÷ 3000 = **1.96**.\nRemember the torque-slip curve: it peaks at a small slip, then falls away. So a field pulls hard at 0.04, and weakly near 2. On the plot at 2880\u00a0rpm, forward is high and backward is low. So the forward field wins.',
    state: { start: 'off', N: 2880, two: true, panel: 'plot', controls: [], readouts: ['sf', 'sb'] },
    foot: '2880\u00a0rpm is this motor\'s full speed, an example value.' },

  { name: 'Now you: part way up', mode: 'quiz', section: 3,
    task: 'Now you: part way through its run-up, the rotor turns anticlockwise at 1200\u00a0rpm. What is its slip to the backward field?',
    state: { start: 'off', N: 1200, two: true, panel: 'plot', ask: 'sb', controls: [], readouts: ['sf', 'sb'] },
    answer: { value: 1.4, unit: '', decimals: 1, slips: [
      { value: 0.6, why: 'That is the forward slip, (3000 − 1200) ÷ 3000. The backward field turns the other way, so the speeds add: 3000 + 1200.' },
      { value: 0.4, why: 'That is 1200 ÷ 3000, the rotor\'s speed alone. The backward field passes the rotor at 3000 + 1200\u00a0rpm. Divide that by 3000.' },
      { value: 4200, why: 'That is how fast the backward field passes the rotor, in rpm. Slip is a share of the field\'s own speed. So divide by 3000\u00a0rpm.' },
      { value: 1, why: 'That is the slip at standstill. Now the rotor turns against the backward field, so it passes faster: 3000 + 1200\u00a0rpm.' }] },
    hint: 'The speeds add: s = (3000 + 1200) ÷ 3000.',
    why: '1. Add the speeds: the backward field passes at 3000 + 1200 = 4200\u00a0rpm.\n2. Divide by Ns: s = 4200 ÷ 3000 = **1.4**.\nWatch the readout: as the rotor speeds up, this slip climbs towards 1.96.',
    foot: '1200\u00a0rpm is an example value. Ns is still 3000\u00a0rpm.' },

  { name: 'Split-phase: a second winding', mode: 'explore', section: 4,
    text: 'How do you make the field turn from one supply? Add a [[start winding]], its poles halfway between the main poles. Both windings share one supply. The main winding\'s current lags its voltage a lot. The start winding\'s finer wire has more resistance, so its current lags less. It peaks about 30° ahead of the main current.\n\nPress Switch on. The tip traces an oval, and the rotor starts. Near 2160\u00a0rpm, a [[centrifugal switch]] cuts the start winding out.',
    read: 'How do you make the field turn from one supply? Add a [[start winding]], its poles halfway between the main poles. Both windings share one supply. The main winding\'s current lags its voltage a lot. The start winding\'s finer wire has more resistance, so its current lags less. It peaks about 30° ahead of the main current.\n\nSwitched on, the tip traces an oval, and the rotor starts. Near 2160\u00a0rpm, a [[centrifugal switch]] cuts the start winding out.',
    still: function () { cardPress(['Switch on']); },
    state: { start: 'split', on: false, panel: 'wiring', controls: ['power'], readouts: ['N'] },
    foot: 'On this 2-pole motor, halfway is at right angles. The switch opens at about 75% of full speed: 0.75 × 2880 = 2160\u00a0rpm.' },

  { name: 'Predict: add a capacitor', mode: 'quiz', section: 4,
    task: 'Now a capacitor joins the start winding. It pulls the start current about 90° ahead of the main current: a quarter of a cycle. What does the tip trace now?',
    state: { start: 'cap', panel: 'wiring', ask: 'shape', controls: [] },
    options: [
      { label: 'A circle', right: true, why: 'Right. Two fields at right angles, peaking a quarter-cycle apart, add to an arrow of steady length. So it turns evenly. Watch the tip trace it as the rotor starts.' },
      { label: 'A narrower oval', why: 'More lead opens the oval wider, not narrower. With no lead the tip swings on a line. At 30° it traces an oval, and at 90° the oval opens into a circle.' },
      { label: 'A straight line', why: 'A line comes from one winding alone, or from two currents that peak together. These two peak a quarter-cycle apart. So the arrow turns.' }],
    why: 'With no lead, the tip swings on a line. At 30°, it traces an oval. At 90°, two equal fields at right angles add to an arrow of steady length. So the tip traces **a circle**.',
    foot: 'The two fields are drawn equal. Real windings differ a little, so a real tip traces a slight oval.' },

  { name: 'Capacitor-start: a field that turns evenly', mode: 'explore', section: 5,
    text: 'Why does a capacitor help? A capacitor\'s current leads its voltage. In series with the start winding, it pulls the start current about 90° ahead of the main current.\n\nPress Switch on. The tip traces a circle: a field that turns evenly. So the starting torque is high, typically 200 to 400% of full-load torque.',
    read: 'Why does a capacitor help? A capacitor\'s current leads its voltage. In series with the start winding, it pulls the start current about 90° ahead of the main current.\n\nSwitched on, the tip traces a circle: a field that turns evenly. So the starting torque is high, typically 200 to 400% of full-load torque.',
    still: function () { cardPress(['Switch on']); },
    state: { start: 'cap', on: false, panel: 'wiring', controls: ['power'], readouts: ['N'] },
    foot: 'At speed, the centrifugal switch cuts out the start winding and its capacitor together.' },

  { name: 'A failed start capacitor', mode: 'quiz', section: 5,
    task: 'A capacitor-start motor\'s capacitor fails, so no current flows in its start winding. What does the rotor do at switch-on?',
    state: { start: 'off', panel: 'plot', ask: 'start', controls: [] },
    options: [
      { label: 'It sits still, though current flows', right: true, why: 'Right. Only the main winding works now. Its field just swings on one line, so there is no starting torque.' },
      { label: 'It starts slowly, like split-phase', why: 'A split-phase motor still has current in its start winding. Here none flows there at all. The main winding alone cannot start the rotor.' },
      { label: 'It starts as normal', why: 'The start winding is what makes the field turn at standstill. With no current in it, the field only swings on one line. So nothing pulls the rotor round.' }],
    why: 'Only the main winding works, so its field swings on one line. The two pulls cancel, and the rotor **sits still** while the winding heats. Suspect the start parts.',
    foot: 'Isolate before you test. Never spin a live motor\'s shaft by hand to test it.' },

  { name: 'Put it together', mode: 'synthesise', section: 5,
    text: 'Put it together. With the start winding off, the two curves are mirror images. The total curve is zero at 0\u00a0rpm, so the rotor sits still.\n\nNow pick each start winding in turn. Each pick starts the motor from rest. The forward curve grows past the backward one. The total lifts above zero at 0\u00a0rpm, and the rotor runs up. At 2160\u00a0rpm the switch opens, and the curves match again.',
    read: 'Put it together. With the start winding off, the two curves are mirror images. The total curve is zero at 0\u00a0rpm, so the rotor sits still.\n\nWith a start winding, the forward curve grows past the backward one. The total lifts above zero at 0\u00a0rpm, and the rotor runs up. At 2160\u00a0rpm the switch opens, and the curves match again.',
    still: { start: 'cap' },
    state: { start: 'off', panel: 'plot', controls: ['start'], readouts: ['N'] },
    foot: 'The curves are a sketch of the shape only, with no values.' },

  { name: 'Shaded pole: a copper ring', mode: 'explore', section: 6,
    text: 'Can one winding start a motor by itself? Yes, with a [[shading ring]]: a solid copper loop round a small part of each pole. The changing field induces a current in the ring. By Lenz\'s law, that current opposes the change. That slows the field\'s rise in the ringed part. So it peaks later, and the peak moves across the pole.',
    state: { view: 'shaded', controls: ['play'] },
    foot: 'The 40° delay drawn is an example value.' },

  { name: 'Which way does it start?', mode: 'quiz', section: 6,
    task: 'Switched on from rest, which way does this shaded-pole motor\'s rotor start to turn?',
    state: { view: 'shaded', ask: 'peak', controls: [] },
    options: [
      { label: 'From the plain part towards the ring', right: true, why: 'Right. The plain part peaks first, then the ringed part. So the field\'s peak sweeps towards the ring, and the rotor follows it.' },
      { label: 'From the ring towards the plain part', why: 'That runs against the field. The ringed part peaks later, so the peak moves from the plain part to the ring. The rotor follows the peak.' },
      { label: 'Neither way: it needs a push first', why: 'That is a plain single winding, whose field only swings. The ring adds a small turning field, even at standstill. So it starts by itself.' }],
    why: 'The plain part peaks first and the ringed part later. So the peak moves **towards the ring**. The rotor follows a turning field, so it starts that way. Its low starting torque suits loads that are easy to start.',
    foot: 'Shaded-pole starting torque is typically 25 to 75% of full-load torque.' },
];
