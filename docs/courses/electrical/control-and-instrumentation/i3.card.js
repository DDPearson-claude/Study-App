// canvas: tuner
// Lesson i3, Open and closed loops, on the tuner's 'blocks' and 'nest' views (defaults: setpoint 1,000 rpm,
// H = 1, a load that costs 200 rpm with the loop open; the nest 4, 1, 10, 0.5 folding to 0.8, 8 and 1.6).
// The panel works G = 9 (900 rpm, error 100), its now-you G = 19 (950 rpm), G = 100 (990 rpm), G = 50 (980 rpm) and
// the nest. The card's own questions use other example values: G = 3 (speed 750 rpm, so error 250 rpm),
// G = 7 (7 ÷ 8 = 0.875, so 875 rpm) and G = 40 halved to 20 (about 976 rpm to about 952 rpm).
function cardPress(labels) {
  labels.forEach(function (t) {
    var b = Array.prototype.find.call(document.querySelectorAll('.kc-controls button'), function (e) { return e.textContent === t && e.offsetParent !== null; });
    if (b) b.click();
  });
}
const STEPS = [
  { name: 'Open loop: set it and leave it', mode: 'explore', section: 1,
    text: 'How do you set a motor\'s speed? The simplest way is to set the drive and leave it. Nothing measures the speed. That is an [[open loop]].\n\nHalfway along the graph, a load arrives, say a pump working harder. The speed falls from 1,000 to 800 rpm. Nothing notices, so nothing corrects it.',
    state: { view: 'blocks', loop: 'open', G: 9, load: true, controls: ['load'] },
    foot: 'A hill does the same to a car. Hold the throttle still, and it slows on the way up.' },

  { name: 'Predict: close the loop', mode: 'quiz', section: 1,
    task: 'Now the loop is closed. G = 9 pushes the motor harder when the speed falls short. The same load arrives. What happens to the speed?',
    options: [
      { label: 'It drops a little, then holds', right: true, why: 'Right. The sensor sees the drop, so the error grows. G pushes harder and wins most of the speed back.' },
      { label: 'It drops the full 200 rpm', why: 'That is the open loop, where nothing checks the speed. Closed, the sensor sees the drop and the error grows. So G pushes the motor harder and wins most of it back.' },
      { label: 'It does not drop at all', why: 'The loop only acts on an error. So the speed has to drop a little first, to make the error grow. Then G pushes harder, and the speed holds a little lower.' },
    ],
    why: 'Closed, the loop measures, compares and corrects. The load slows the motor, so the error grows. G turns the bigger error into a harder push. The speed falls only from 900 to **880 rpm**.',
    state: { view: 'blocks', loop: 'closed', G: 9, load: true, ask: 'speed', controls: ['loop', 'load'] },
    foot: 'The load is an example. With nothing correcting it, it costs 200 rpm.' },

  { name: 'Measure, compare, correct', mode: 'explore', section: 2,
    text: 'What does the closed loop add? It does three jobs, over and over.\n1. Measure: the sensor reads the speed.\n2. Compare: the circle takes it from the [[setpoint]]. What is left is the error.\n3. Correct: G pushes on the error.\nOpen and close the loop with the load on. Closed, the load costs 20 rpm, not 200.\nIt sits at 900 rpm before the load, not 1,000. This simple loop needs some error left to keep pushing.',
    read: 'What does the closed loop add? It does three jobs, over and over.\n1. Measure: the sensor reads the speed.\n2. Compare: the circle takes it from the [[setpoint]]. What is left is the error.\n3. Correct: G pushes on the error.\nWith the load on, the open loop loses 200 rpm. The closed loop loses only 20 rpm.\nIt sits at 900 rpm before the load, not 1,000. This simple loop needs some error left to keep pushing.',
    state: { view: 'blocks', loop: 'closed', G: 9, load: true, controls: ['loop', 'load'] },
    foot: 'A cruise control does the same three jobs. It measures the speed and works the throttle.' },

  { name: 'Reading the block diagram', mode: 'explore', section: 3,
    text: 'Each arrow carries a signal. Each box multiplies what goes in by its gain. G is the forward path: controller, drive and motor. H is the sensor, carrying the speed back.\nRead the loop in two lines:\n`error = setpoint − H × speed`\n`speed = G × error`\nSlide G and watch every arrow change.',
    read: 'Each arrow carries a signal. Each box multiplies what goes in by its gain. G is the forward path: controller, drive and motor. H is the sensor, carrying the speed back.\nRead the loop in two lines:\n`error = setpoint − H × speed`\n`speed = G × error`\nEach arrow shows its value.',
    state: { view: 'blocks', loop: 'closed', G: 9, controls: ['G'] },
    foot: 'H = 1 here, so the sensor reports the speed exactly.' },

  { name: 'Find the error', mode: 'quiz', section: 3,
    task: 'G is now 3, as an example. The speed settles at 750 rpm, and H is still 1. What is the error?',
    answer: { value: 250, unit: 'rpm', decimals: 0, slips: [
      { value: 750, why: 'That is the speed, which is also the feedback here. The error is what the circle leaves: the setpoint take away the feedback, 1,000 − 750.' },
      { value: 1750, why: 'That adds the feedback to the setpoint. The circle takes it away, so the error is 1,000 − 750.' },
      { value: 2250, why: 'That is G times the speed. The error comes before G. It is the setpoint take away the feedback.' },
      { value: 1000, why: 'That is the setpoint. The circle takes the 750 rpm feedback away from it first.' },
    ] },
    hint: 'Use the first line: error = setpoint − H × speed.',
    why: '1. Find the feedback: H × speed = 1 × 750 = 750 rpm.\n2. Take it from the setpoint: 1,000 − 750 = **250 rpm**.\n3. Check: G × error = 3 × 250 = 750 rpm, the speed.',
    state: { view: 'blocks', loop: 'closed', G: 3, check: true, ask: 'error', controls: ['G'] },
    foot: 'G = 3 is an example value, used only on this step.' },

  { name: 'The closed-loop rule', mode: 'explore', section: 4,
    text: 'Closing the loop gives a new gain: the speed you get for each rpm of setpoint. The rule:\n`closed-loop gain = G ÷ (1 + GH)`\nRead it as G over one plus G times H.\n1. Multiply round the loop: GH = 9 × 1 = 9.\n2. Add 1: 1 + GH = 10.\n3. Divide: 9 ÷ 10 = 0.9.\n4. Scale the setpoint: 0.9 × 1,000 = **900 rpm**.',
    state: { view: 'blocks', loop: 'closed', G: 9, check: true, readouts: ['cl'], controls: ['G'] },
    foot: 'This loop only multiplies the error. So it needs 100 rpm of error left to keep pushing.' },

  { name: 'Now you: G = 7', mode: 'quiz', section: 4,
    task: 'Now you: G is 7, as an example. H is still 1, and the setpoint 1,000 rpm. What speed does it settle at?',
    answer: { value: 875, unit: 'rpm', decimals: 0, slips: [
      { value: 1000, why: 'That forgets the 1 in 1 + GH, so 7 ÷ 7 = 1. The bottom line is 1 + 7 = 8. So the gain is 7 ÷ 8, a little under 1.' },
      { value: 7000, why: 'That is G times the setpoint, as if nothing came back. Closing the loop divides by 1 + GH, so the gain is 7 ÷ 8.' },
      { value: 125, why: 'That is the error left over, 1,000 − 875. The question asks for the speed.' },
      { value: 0.875, why: 'That is the closed-loop gain. Now scale the setpoint by it: 0.875 × 1,000 rpm.' },
    ] },
    hint: 'Work out 7 ÷ (1 + 7 × 1), then multiply by 1,000 rpm.',
    why: '1. Multiply round the loop: GH = 7 × 1 = 7.\n2. Add 1: 1 + GH = 8.\n3. Divide: 7 ÷ 8 = 0.875.\n4. Scale the setpoint: 0.875 × 1,000 = **875 rpm**.',
    state: { view: 'blocks', loop: 'closed', G: 7, check: true, ask: 'speed', controls: ['G'] },
    foot: 'G = 7 is an example value. The slider runs from 1 to 100.' },

  { name: 'Why feedback is worth it', mode: 'synthesise', section: 5,
    text: 'Slide G up, and the speed creeps closer to 1,000 rpm. At G = 100 it is 990 rpm. Add the load, and it costs only about 2 rpm.\n\nSo the speed hardly depends on G or the load. With a big GH, the 1 in 1 + GH hardly counts. So G ÷ (1 + GH) is almost G ÷ GH, which is 1 ÷ H. Only H, the sensor, is left to set the speed.',
    read: 'Turned up to G = 100, the speed creeps closer to 1,000 rpm: 990 rpm. A load would cost it only about 2 rpm.\n\nSo the speed hardly depends on G or the load. With a big GH, the 1 in 1 + GH hardly counts. So G ÷ (1 + GH) is almost G ÷ GH, which is 1 ÷ H. Only H, the sensor, is left to set the speed.',
    still: { G: 100 },
    state: { view: 'blocks', loop: 'closed', G: 9, readouts: ['cl'], controls: ['G', 'load'] },
    foot: 'That is why an op-amp\'s resistors set its gain. They set H.' },

  { name: 'G halves', mode: 'quiz', section: 5,
    task: 'With G = 40, the speed settles near 976 rpm. Say G halves to 20. Where does the speed settle now, to the nearest rpm?',
    answer: { value: 952, unit: 'rpm', decimals: 0, slips: [
      { value: 488, why: 'That halves the speed, as an open loop would. Closed, the error grows a little, and G pushes on it. So the loop wins most of the speed back.' },
      { value: 976, why: 'That says nothing changes. But this loop needs some error left to push. With less G it needs a bit more error, so the speed drops a little.' },
      { value: 1000, why: 'That forgets the 1 in 1 + GH, so 20 ÷ 20 = 1. The bottom line is 1 + 20 = 21.' },
      { value: 48, why: 'That is the error left over, 1,000 − 952. The question asks for the speed.' },
    ] },
    hint: 'Work out 20 ÷ (1 + 20 × 1), then multiply by 1,000 rpm.',
    why: '1. Use the rule: 20 ÷ 21 = 0.952.\n2. Scale the setpoint: 0.952 × 1,000 = about **952 rpm**.\nHalving G cost only about 24 rpm.',
    state: { view: 'blocks', loop: 'closed', G: 20, readouts: ['cl'], ask: 'speed', controls: ['G'] },
    foot: 'G = 40 and G = 20 are example values, used only on this step.' },

  { name: 'Fold a bigger diagram', mode: 'explore', section: 6,
    text: 'What if a diagram has more boxes? Two boxes in a row just multiply. A loop folds into one box of G ÷ (1 + GH). With a loop inside a loop, fold the inner one first.\n\nPress Fold the next part three times. Each fold writes its sum below.',
    read: 'What if a diagram has more boxes? Two boxes in a row just multiply. A loop folds into one box of G ÷ (1 + GH). With a loop inside a loop, fold the inner one first.\n\nFolded part by part, the whole diagram becomes one box of **1.6**.',
    still: function () { cardPress(['Fold the next part', 'Fold the next part', 'Fold the next part']); },
    state: { view: 'nest', fold: 0, controls: ['fold'] },
    foot: 'The gains 4, 1, 10 and 0.5 are example values.' },

  { name: 'Last one: why inside first?', mode: 'quiz', section: 6,
    task: 'Look at the outer loop\'s path from its circle to out. Why can\'t you fold that loop first?',
    options: [
      { label: 'Its G holds a loop, so it is not one number yet', right: true, why: 'Right. The outer G runs from its circle to the output, inner loop and all. The rule needs that G as one number first.' },
      { label: 'Its H is only 0.5, and the rule needs H = 1', why: 'The rule works for any H. Each box multiplies by its own gain, 0.5 included. The op-amp\'s divider used H = 0.1, and the rule held.' },
      { label: 'Any order works: inside first is only a habit', why: 'Order matters here. G ÷ (1 + GH) needs G as one number. The outer loop\'s G holds the inner loop, so fold that first.' },
    ],
    why: 'G ÷ (1 + GH) needs G as one number. The outer loop\'s G runs from its circle to out. It holds the inner loop and the box of 10. So fold the inner loop and multiply the row first.',
    state: { view: 'nest', fold: 0, ask: 'whole', controls: [] },
    foot: 'The same example gains: an inner loop of 4 and 1, a box of 10, an outer H of 0.5.' },
];
