// canvas: tuner
// Lesson i6: Tuning a loop. The picture's speed loop is the teaching model from i4 (three equal 1.1 s lags), so
// every figure on it comes from that model: the swings hold at Kp 8, peaks 4.0 s apart (Ku = 8, Tu = 4 s);
// Ziegler–Nichols gives Kp 4.8, Ki 2.4 /s, Kd 2.4 s: 52% over, inside 5% from about 8 s; Ki halved, 27%; the soft
// tune (Kp 1, Ki 0.2 /s) never overshoots and takes about 19 s. The panel works Ku 8 / Tu 4 s and a "now you" of
// Ku 5 / Tu 8 s, so the card asks Ku 6 / Tu 10 s (Ki 0.72 /s) and, last, Ku 10 / Tu 6 s halved (Ki 1 /s), both
// named as example values. Kp 2 with Ki 0.2 then 1 /s (49% over) shows too much I. Two sliders at most a step.
const LESSON = { Kp: { max: 10 }, Ki: { max: 3 }, Kd: { max: 3 }, tmax: 25 };
const STEPS = [
  { name: 'Too much, too little', mode: 'explore', section: 1,
    text: 'How can you tell a loop is badly tuned? Change its setpoint, and watch how it responds.\n\nHere only P acts. Turn Kp up: the speed rises faster, but it overshoots further and swings for longer. Turn Kp down: the speed rises slowly.',
    read: 'How can you tell a loop is badly tuned? Change its setpoint, and watch how it responds.\n\nHere only P acts. More Kp makes the speed rise faster, but it overshoots further and swings for longer. Less Kp makes it rise slowly.',
    state: { view: 'step', Kp: 2, Ki: 0, Kd: 0, strip: 'PID controller', marks: ['overshoot'], controls: ['Kp'] },
    foot: 'The drive and motor are a teaching model: three lags in a row, each 1.1 s.' },

  { name: 'Too much I', mode: 'quiz', section: 1,
    task: 'Kp stays at 2, with no D. Ki goes up from 0.2 to 1 per second. What does the speed do?',
    state: { view: 'step', Kp: 2, Ki: 1, Kd: 0, marks: ['overshoot', 'settle'], ghost: { Kp: 2, Ki: 0.2, Kd: 0, label: 'Ki 0.2 /s' }, controls: [], ask: 'curve' },
    options: [
      { label: 'It overshoots and swings before it settles', right: true, why: 'Right. A strong I keeps pushing while the error lasts. That push is still there when the speed arrives, so it carries on past.' },
      { label: 'It creeps up more slowly, with no overshoot', why: 'That is the sign of too little I. More I pushes harder for every second the error lasts. So the speed gets there sooner, then overshoots.' },
      { label: 'Its output jumps about with any noise', why: 'That is the sign of too much D. D reacts to how fast the speed changes, so noise makes it jump. Here D is off.' },
    ],
    why: 'Too much I makes a loop swing. I adds up the error while it lasts. When the speed reaches 1500 rpm, that push is still big. So the speed **overshoots and swings** before it settles.',
    foot: 'These are example settings on the picture\'s teaching model.' },

  { name: 'The swing test', mode: 'explore', section: 2,
    text: 'How do you tune a loop when you know nothing about the plant? Test the loop itself.\n1. Switch off I and D, so only P acts.\n2. Raise Kp a little, make a small setpoint change, and watch.\n3. Stop when the swings stay the same size.\nThat gain is the [[critical gain]], Ku. The time from one peak to the next is the swing\'s period, Tu.',
    state: { view: 'step', Kp: 5, Ki: 0, Kd: 0, marks: ['period'], controls: ['Kp'] },
    foot: 'On some plants a steady swing is dangerous. Agree the test with whoever runs the plant.' },

  { name: 'Past the edge', mode: 'quiz', section: 2,
    task: 'The swings held steady at Kp = 8. Now Kp goes up to 9. What do the swings do?',
    state: { view: 'step', Kp: 9, Ki: 0, Kd: 0, marks: ['settle'], controls: [], ask: 'curve' },
    options: [
      { label: 'They grow bigger with every swing', right: true, why: 'Right. Above the critical gain, each swing comes back bigger than it left.' },
      { label: 'They hold the same size, as at 8', why: 'Steady swings happen only at the critical gain, 8 here. At 9, each correction comes back late and too strong. So each swing is bigger than the last.' },
      { label: 'They die away, as P pushes harder', why: 'More P does push harder. But the push arrives late, through the delays round the loop. Above Ku, each late push makes the next swing bigger.' },
    ],
    why: 'Delays round the loop make each correction come back late. At Ku = 8, each swing comes back as big as it left. Above it, each one comes back **bigger**, so the swings grow. That is why the test stops at the steady swing.',
    foot: 'Ku and Tu come from the picture\'s teaching model. A real plant has its own.' },

  { name: 'Three settings from two readings', mode: 'explore', section: 3,
    text: 'What settings do Ku and Tu give you? The Ziegler–Nichols rule of thumb sets each one as a fixed fraction of Ku or Tu:\n`Kp = 0.6 × Ku`, `Ti = Tu ÷ 2`, `Td = Tu ÷ 8`.\nRead it out. Kp is six tenths of the critical gain. The [[integral time]], Ti, is half the swing\'s period. The [[derivative time]], Td, is an eighth of it.',
    state: { view: 'step', Kp: 8, Ki: 0, Kd: 0, marks: ['period'], controls: [] },
    foot: 'Some controllers ask for I and D as times, Ti and Td, in seconds. A shorter Ti means a stronger I. A longer Td means a stronger D.' },

  { name: 'Worked: the picture\'s loop', mode: 'explore', section: 4,
    text: 'What does the rule give for Ku = 8 and Tu = 4 s?\n1. Find Kp: Kp = 0.6 × 8 = 4.8.\n2. Find Ti: Ti = 4 ÷ 2 = 2 s.\n3. Find Td: Td = 4 ÷ 8 = 0.5 s.\n4. Turn Ti into Ki: Ki = Kp ÷ Ti = 4.8 ÷ 2 = 2.4 per second.\n5. Turn Td into Kd: Kd = Kp × Td = 4.8 × 0.5 = 2.4 s.',
    state: { view: 'step', Kp: 4.8, Ki: 2.4, Kd: 2.4, marks: [], readouts: ['Ti', 'Td'], controls: ['Ki', 'Kd'] },
    foot: 'Lines 4 and 5 are only for a controller that asks for gains, not times.' },

  { name: 'Now you: another loop', mode: 'quiz', section: 4,
    task: 'Another loop swings steadily at Kp = 6, with peaks 10 s apart. These are example values. Its controller asks for gains. What Ki do you set?',
    state: { view: 'step', Kp: 8, Ki: 0, Kd: 0, marks: ['period'], controls: [], ask: 'none' },
    answer: { value: 0.72, unit: '/s', decimals: 2, slips: [
      { value: 1.2, why: 'That divides Ku by Ti: 6 ÷ 5. Ki uses the controller\'s Kp, not the critical gain. Find Kp = 0.6 × 6 = 3.6 first.' },
      { value: 0.36, why: 'That divides by Tu, 10 s. Ki = Kp ÷ Ti, and Ti is half of Tu: 10 ÷ 2 = 5 s.' },
      { value: 18, why: 'That multiplies Kp by Ti. A longer Ti means a weaker I, so divide: Ki = Kp ÷ Ti.' },
    ] },
    hint: 'First find Kp = 0.6 × Ku and Ti = Tu ÷ 2. Then Ki = Kp ÷ Ti.',
    why: '1. Find Kp: Kp = 0.6 × 6 = 3.6.\n2. Find Ti: Ti = 10 ÷ 2 = 5 s.\n3. Turn Ti into Ki: Ki = Kp ÷ Ti = 3.6 ÷ 5.\n4. Divide: Ki = **0.72 per second**.',
    foot: 'The picture still shows its own test: Ku = 8 and Tu = 4 s.' },

  { name: 'The first tune', mode: 'explore', section: 5,
    text: 'What does the rule\'s tune do? Its settings are Kp = 4.8, Ki = 2.4 per second and Kd = 2.4 s. Call it the first tune. The speed rises fast and overshoots by about 52%. It swings below, then above, each swing smaller. It stays within 5% of 1500 rpm from about 8 s.\n\nSome swing is expected from this rule.',
    state: { view: 'step', Kp: 4.8, Ki: 2.4, Kd: 2.4, marks: ['overshoot', 'band', 'settle'], controls: ['play'] },
    foot: 'These figures come from the picture\'s teaching model. A real plant has its own Ku and Tu.' },

  { name: 'A good tune?', mode: 'quiz', section: 5,
    task: 'Is the Ziegler–Nichols tune a good one?',
    state: { view: 'step', Kp: 4.8, Ki: 2.4, Kd: 2.4, marks: ['overshoot'], controls: [], ask: 'none' },
    options: [
      { label: 'Engineers disagree: treat it as a first guess', right: true, why: 'Right. Some call it a useful start, above all for a plant you know little about. Others find it too swingy. Either way, you trim it.' },
      { label: 'Yes: it gives the best settings for any loop', why: 'It is a rule of thumb from one test, not a finished design. Engineers still argue about it. Some say it makes a loop too swingy.' },
      { label: 'No: a tune that overshoots is no use at all', why: 'Some swing is expected from it. Many engineers find it a useful start, above all on a plant you know little about. You trim it from there.' },
    ],
    why: 'Engineers still argue about it. Some call it a useful starting point, above all for a plant you know little about. Others say it is too swingy. It can unsettle a loop, so the measured value wanders more. Either way, it is a **first guess that you trim by hand**.',
    foot: 'After a sudden extra load, the original rules aimed for each swing to be a quarter of the one before.' },

  { name: 'Trim it by hand', mode: 'explore', section: 6,
    text: 'How do you trim it? Change one setting at a time, in small steps. Then make the same setpoint change and compare.\n\nIt overshoots by 52%, so it is too swingy. Weaken I: halve Ki, from 2.4 to 1.2 per second. That doubles Ti, from 2 s to 4 s. The overshoot falls to about 27%.',
    state: { view: 'step', Kp: 4.8, Ki: 2.4, Kd: 2.4, marks: ['overshoot', 'settle'], ghost: { Kp: 4.8, Ki: 2.4, Kd: 2.4, label: 'first tune' }, readouts: ['Ti'], controls: ['Ki', 'Kp'] },
    foot: 'Too swingy: weaken I or P. Too slow: strengthen P or I. A jumpy output: weaken D.' },

  { name: 'Too swingy, too slow', mode: 'synthesise', section: 6,
    text: 'Put it together. The solid curve is the trimmed tune. The dashed one is a soft tune: Kp = 1 and Ki = 0.2 per second, with no D. It never overshoots. But it creeps, and takes about 19 s to get within 5%.\n\nA good tune sits between the two. Lower Kp a little, and compare.',
    read: 'Put it together. The solid curve is the trimmed tune. The dashed one is a soft tune: Kp = 1 and Ki = 0.2 per second, with no D. It never overshoots. But it creeps, and takes about 19 s to get within 5%.\n\nA good tune sits between the two. Trim one setting at a time until it settles the way the job needs.',
    state: { view: 'step', Kp: 4.8, Ki: 1.2, Kd: 2.4, marks: ['overshoot', 'settle'], ghost: { Kp: 1, Ki: 0.2, Kd: 0, label: 'soft tune' }, controls: ['Kp', 'Ki'] },
    foot: 'A real plant has its own Ku and Tu, so its numbers will differ from the picture\'s.' },

  { name: 'Last one: test, tune, trim', mode: 'quiz', section: 6,
    task: 'A loop\'s swing test gives Ku = 10 and Tu = 6 s. These are example values. Its first tune is too swingy, so you halve Ki. What Ki do you set?',
    state: { view: 'step', Kp: 4.8, Ki: 1.2, Kd: 2.4, marks: ['overshoot'], ghost: { Kp: 4.8, Ki: 2.4, Kd: 2.4, label: 'first tune' }, controls: [], ask: 'none' },
    answer: { value: 1, unit: '/s', decimals: 2, slips: [
      { value: 2, why: 'That is the first tune\'s Ki: 6 ÷ 3 = 2. The question halves it, as the trim does: 2 ÷ 2 = 1.' },
      { value: 4, why: 'That doubles Ki. Too swingy means weaken I, so halve it: 2 ÷ 2 = 1 per second.' },
      { value: 1.67, why: 'That uses Ku in place of Kp: 10 ÷ 3 ÷ 2. Find Kp = 0.6 × 10 = 6 first.' },
      { value: 0.5, why: 'That divides Kp by Tu, then halves: 6 ÷ 6 ÷ 2. Ti is half of Tu: 6 ÷ 2 = 3 s.' },
    ] },
    hint: 'Kp = 0.6 × Ku and Ti = Tu ÷ 2. Then Ki = Kp ÷ Ti. Then halve it.',
    why: '1. Find Kp: Kp = 0.6 × 10 = 6.\n2. Find Ti: Ti = 6 ÷ 2 = 3 s.\n3. Turn Ti into Ki: Ki = 6 ÷ 3 = 2 per second.\n4. Halve it: Ki = 2 ÷ 2 = **1 per second**. That is the same as doubling Ti, to 6 s.',
    foot: 'The picture shows the same trim on its own loop: Ki halved from 2.4 to 1.2 per second.' },
];
