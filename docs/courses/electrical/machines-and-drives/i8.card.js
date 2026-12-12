// canvas: heat
// Lesson i8, Protection, duty and thermal limits, on the hot-spot canvas: an example model of one motor with class F
// insulation and a class B rise, hot spot = air + 80 × (load ÷ 100%)² + 10 (°C, at its balance temperature on S1).
// The panel works 40 + 80 + 10 = 130 °C (25 °C spare) and its now-you 50 °C air (140 °C, 15 °C spare); it works the
// direct-on-line heating ratio 6² = 36 and its now-you the star-delta ratio 36 ÷ 3 = 12. The card's own questions use
// other figures: 45 °C air (135 °C, 20 °C spare); S3 at 120% load (about 68 °C, within class B); one star-delta start
// (8 ÷ 3, about 2.7 K); one maker's insulation-resistance rule at 45 °C (6 MΩ corrected to 12 MΩ); and 110% load with
// two direct-on-line starts (147 + 16, about 163 °C). Start heat does not fade within a step (the canvas cools over
// 30 minutes); "Let it cool" stands for a long rest. Insulation resistance, vibration and the winding sensors have no
// picture, so they are words or typed questions only.
// Fixes after review: the 10 K is the hot-spot allowance and the 130 to 155 °C band is named the margin on step 2;
// step 7 says why star-delta heats a third as much (star: the volts get √3, heat goes with current squared); the
// canvas hides the starts' total on the last question until he answers; Watch the trend shows S2's cooling.
function cardPress(labels) {
  labels.forEach(function (t) {
    var b = Array.prototype.find.call(document.querySelectorAll('.kc-controls button'), function (e) { return e.textContent === t && e.offsetParent !== null; });
    if (b) b.click();
  });
}
const STEPS = [
  { name: 'Heat is the real limit', mode: 'explore', section: 1,
    text: 'Why can\'t a motor carry its peak torque all day? Heat. More load means more current, and copper heat goes with current squared: `P = I²R`.\n\nSlide the load. The winding warms, then levels off at its [[balance temperature]]. There, heat escapes as fast as it is made. That heat slowly wears out the insulation.',
    read: 'Why can\'t a motor carry its peak torque all day? Heat. More load means more current, and copper heat goes with current squared: `P = I²R`.\n\nThe winding warms, then levels off at its [[balance temperature]]. There, heat escapes as fast as it is made. More load levels off higher. That heat slowly wears out the insulation.',
    still: { load: 110 },
    state: { load: 100, air: 40, controls: ['load'], readouts: ['rise'] },
    foot: 'A rise of 1\u00a0K is a rise of 1\u00a0°C. Insulation life roughly halves for every 8 to 10\u00a0°C more.' },

  { name: 'Class F with a class B rise', mode: 'explore', section: 2,
    text: 'How close to its limit does a motor run? The usual choice is class F insulation, rated 155\u00a0°C. It runs with a class B rise: 80\u00a0K above 40\u00a0°C air. Add 10\u00a0K for the [[hot spot]], the hottest point inside.\nThe rule: `hot spot = air + rise + 10`.\n1. Hot spot = 40 + 80 + 10 = **130\u00a0°C**.\n2. Spare = 155 − 130 = **25\u00a0°C**. This band, from 130 to 155\u00a0°C, is the [[margin]].',
    state: { load: 100, air: 40, working: true, controls: [], readouts: ['spare'] },
    foot: 'The line under the plot is an example model: in it, the rise grows with the load squared.' },

  { name: 'Now you: a hot engine room', mode: 'quiz', section: 2,
    task: 'Now you: the same motor runs at full load in a 45\u00a0°C engine room. How many degrees are left below 155\u00a0°C?',
    state: { load: 100, air: 45, working: true, ask: 'spare', controls: [], readouts: ['spare'] },
    answer: { value: 20, unit: '°C', decimals: 0, slips: [
      { value: 25, why: 'That is the spare in 40\u00a0°C air. Here the air is 5\u00a0°C hotter. Each degree of hotter air takes a degree off the spare.' },
      { value: 135, why: 'That is the hot spot itself. The question asks what is left below the limit: 155 − 135.' },
      { value: 30, why: 'That leaves out the 10\u00a0K for the hot spot. The hot spot is 45 + 80 + 10 = 135\u00a0°C.' },
      { value: 110, why: 'That takes only the air from 155\u00a0°C. The winding also rises 80\u00a0K, and the hot spot adds 10\u00a0K.' }] },
    hint: 'Find the hot spot first: 45 + 80 + 10. Then take it from 155\u00a0°C.',
    why: '1. Hot spot = 45 + 80 + 10 = 135\u00a0°C.\n2. Spare = 155 − 135 = **20\u00a0°C**.\nEach degree of hotter air takes a degree off the spare.',
    foot: '45\u00a0°C is an example value. In this model, the rise stays the same in hotter air.' },

  { name: 'Duty: how long it runs', mode: 'explore', section: 3,
    text: 'Does a motor that runs for minutes need the same rating as one that runs all day? No. The winding takes time to warm up. Each [[duty type]] says how it runs:\nS1: a steady load, long enough to level off.\nS2: one short run, then a rest to cool.\nS3: short runs and rests, over and over.\nPick each one. S2 and S3 peak lower.',
    read: 'Does a motor that runs for minutes need the same rating as one that runs all day? No. The winding takes time to warm up. Each [[duty type]] says how it runs:\nS1: a steady load, long enough to level off.\nS2: one short run, then a rest to cool.\nS3: short runs and rests, over and over.\nS2 and S3 peak lower.',
    still: { duty: 'S3' },
    state: { load: 100, air: 40, duty: 'S1', compare: true, controls: ['duty'], readouts: ['spare'] },
    foot: 'The run times are examples: S2 runs 20 minutes, S3 runs 2 minutes in every 10.' },

  { name: 'Predict: S3 at 120%', mode: 'quiz', section: 3,
    task: 'On S3, 2 minutes in every 10, the motor carries 120% load in 40\u00a0°C air. Which zone does its hot spot reach?',
    state: { load: 120, air: 40, duty: 'S3', compare: true, ask: 'zone', controls: [] },
    options: [
      { label: 'Within class B', right: true, why: 'Right. It runs only a fifth of the time, and it cools between runs. So it peaks near 68\u00a0°C.' },
      { label: 'Into the margin', why: 'S3 does peak lower, but far lower than that. Each 2-minute run warms it only a little. Then it cools for 8 minutes, so it never gets near 130\u00a0°C.' },
      { label: 'Over the class F limit', why: 'That is S1, running all the time: 40 + 80 × 1.2² + 10 = 165\u00a0°C. On S3 it cools between runs. So it peaks far lower.' }],
    why: 'On S1, 120% load would reach 165\u00a0°C. On S3 it runs 2 minutes in every 10, and cools between runs. So it peaks near 68\u00a0°C, **within class B**.',
    foot: 'The figures come from the example model. A real motor\'s maker rates it for its duty.' },

  { name: 'Starts heat fastest', mode: 'explore', section: 4,
    text: 'Why do repeated starts overheat a winding? A direct-on-line (DOL) start draws about 6 times full-load current. Heat goes with current squared.\n1. Heating ratio = (current ratio)².\n2. Heating ratio = 6² = 6 × 6 = **36**.\nPress DOL start: each 5 s start adds about 8\u00a0K. Press it again. The heat stacks, as it has no time to escape.',
    read: 'Why do repeated starts overheat a winding? A direct-on-line (DOL) start draws about 6 times full-load current. Heat goes with current squared.\n1. Heating ratio = (current ratio)².\n2. Heating ratio = 6² = 6 × 6 = **36**.\nEach 5 s start adds about 8\u00a0K. Two in a row add 16\u00a0K: the heat stacks, as it has no time to escape.',
    still: function () { cardPress(['DOL start', 'DOL start']); },
    state: { load: 100, air: 40, plot: false, starter: 'dol', controls: ['start'], readouts: ['Iline', 'heat'] },
    foot: 'The starting current and the 5 s are example values. The 8\u00a0K comes from the example model. Let it cool clears the starts.' },

  { name: 'Now you: one star-delta start', mode: 'quiz', section: 4,
    task: 'Now you: the same motor starts star-delta, for 5 s. How much does one start add to the hot spot?',
    state: { load: 100, air: 40, plot: false, starter: 'stardelta', starts: 1, ask: 'jump', controls: ['start'], readouts: ['Iline', 'heat'] },
    answer: { value: 2.7, unit: 'K', decimals: 1, slips: [
      { value: 8, why: 'That is a direct-on-line start. In star, each winding\'s current is 1 ÷ √3 of its DOL current. So it heats a third as much: 8 ÷ 3.' },
      { value: 0.9, why: 'That squares the line current: 2² = 4. But heat follows each winding\'s own current. In star that is 1 ÷ √3 of its DOL current, so the heat is a third of 8\u00a0K.' },
      { value: 24, why: 'That is three direct-on-line starts, 3 × 8\u00a0K. Star-delta goes the other way. Each winding gets less current, so it heats a third as much.' },
      { value: 12, why: 'That is how many times faster than full load it heats. The question asks for the heat one start adds, in K.' }] },
    hint: 'Star: the volts get √3. So each winding\'s current is 1 ÷ √3 of its DOL current. Square that for the heat, then take that share of 8\u00a0K.',
    why: '1. In delta, each winding gets the full line voltage. In star, it gets the line voltage ÷ √3.\n2. So its current is 1 ÷ √3 of its DOL current.\n3. Heat goes with current squared: (1 ÷ √3)² = 1 ÷ 3.\n4. So each start adds a third of 8\u00a0K: 8 ÷ 3 = about **2.7\u00a0K**.',
    foot: 'The 5 s start is an example value. The model keeps it the same for both starters.' },

  { name: 'Protection: current or heat?', mode: 'explore', section: 5,
    text: 'How does protection know the winding is too hot? A [[thermal overload relay]] judges the heat from the current alone.\n\nSlide the air up. The current stays at full load, so the relay sees nothing wrong. Yet the hot spot climbs into the margin. Blocked vents do the same. So some motors carry temperature sensors in the winding itself.',
    read: 'How does protection know the winding is too hot? A [[thermal overload relay]] judges the heat from the current alone.\n\nIn hotter air, the current stays at full load, so the relay sees nothing wrong. Yet the hot spot climbs into the margin. Blocked vents do the same. So some motors carry temperature sensors in the winding itself.',
    still: { air: 60 },
    state: { load: 100, air: 40, controls: ['air'], readouts: ['spare'] },
    foot: 'Set the relay to the full-load current for the voltage it runs on. With star-delta and the relay in the winding circuit, use full-load current ÷ √3, as the maker says.' },

  { name: 'Watch the trend', mode: 'explore', section: 6,
    text: 'How do you spot trouble before it trips? Log three things, and watch the trend.\nTemperature: hotter than usual at the same load needs a look.\nVibration: about half of motor faults are mechanical.\nInsulation resistance: a warmer winding reads lower. On the plot, the winding stays warm long after it stops. So correct each reading to one temperature. A steady fall is a warning.',
    state: { load: 100, air: 40, duty: 'S2', controls: [] },
    foot: 'Before an insulation test, isolate and prove dead. Disconnect any drive or soft starter: the test voltage can damage it.' },

  { name: 'Now you: correct the reading', mode: 'quiz', section: 6,
    task: 'One maker\'s rule: the reading halves for each 20\u00a0°C warmer, and you correct it to 25\u00a0°C. Other makers and standards differ. A winding at 45\u00a0°C reads 6 MΩ. What is it at 25\u00a0°C?',
    state: { load: 100, air: 40, duty: 'S2', ask: 'rise', controls: [] },
    answer: { value: 12, unit: 'MΩ', decimals: 0, slips: [
      { value: 3, why: 'That halves it. A warm winding reads low, so at 25\u00a0°C it reads higher. Double it for each 20\u00a0°C step.' },
      { value: 6, why: 'That is the raw reading at 45\u00a0°C. It is 20\u00a0°C above 25\u00a0°C: one step. So double it once.' },
      { value: 24, why: 'That doubles it twice. 45 − 25 = 20\u00a0°C is one 20\u00a0°C step. So double it once.' }] },
    hint: 'Find how far above 25\u00a0°C it is: 45 − 25. Double once for each 20\u00a0°C.',
    why: '1. Find the gap: 45 − 25 = 20\u00a0°C.\n2. Count the steps: 20 ÷ 20 = 1.\n3. Double once: 6 × 2 = **12 MΩ**.\nThat clears this maker\'s 10 MΩ check. Use your own motor\'s rule.',
    foot: '45\u00a0°C and 6 MΩ are example values. The plot shows a winding cooling after it stops, so note its temperature when you test.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. Load, air and duty all set the hot spot, and every start adds to it. Slide the load and pick a duty.\n\nOn S1, the hot spot reaches 155\u00a0°C near 115% load. On S2 and S3, even 130% stays well below 155\u00a0°C. Heat in the winding is what limits a motor.',
    read: 'Put it together. Load, air and duty all set the hot spot, and every start adds to it.\n\nOn S1, the hot spot reaches 155\u00a0°C near 115% load. On S2 and S3, even 130% stays well below 155\u00a0°C. Heat in the winding is what limits a motor.',
    still: { load: 115 },
    state: { load: 100, air: 40, duty: 'S1', compare: true, controls: ['load', 'duty'], readouts: ['spare'] },
    foot: 'These curves come from the example model of one motor. Use your own motor\'s data.' },

  { name: 'Reset and restart', mode: 'quiz', section: 6,
    task: 'A motor has run for hours at 110% load in 40\u00a0°C air. It trips, and someone restarts it DOL twice, straight away. Which zone does the hot spot reach?',
    state: { load: 110, air: 40, duty: 'S1', plot: false, starter: 'dol', starts: 2, ask: 'zone', controls: [] },
    options: [
      { label: 'Over the class F limit', right: true, why: 'Right. 110% load alone gives about 147\u00a0°C. Two starts add about 8\u00a0K each, so it reaches about 163\u00a0°C.' },
      { label: 'Into the margin', why: 'That is 110% load alone: about 147\u00a0°C. Each start adds about 8\u00a0K on top, before the last has gone. Two take it to about 163\u00a0°C.' },
      { label: 'Within class B', why: 'A trip does not cool the winding at once. It is still near its running heat, about 147\u00a0°C. Two starts add about 16\u00a0K on top.' }],
    why: '1. Running heat: 40 + 80 × 1.1² + 10 = about 147\u00a0°C.\n2. Add two starts: 147 + 2 × 8 = 163\u00a0°C.\n3. That is **over the class F limit**.',
    foot: '110% load and the two starts are example values.' },
];
