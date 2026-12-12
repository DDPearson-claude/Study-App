// canvas: cable
// Lesson i6, Ageing and degradation. The swa view with the life bar (the insulation's life as a share of its
// life at the limit, halving for each halving step over it) for parts 1 to 3; the swa view with its layers
// named for parts 4 and 5 (sunlight, water and water trees are words only); the ir chart of five yearly
// readings for part 6. The halving step is a spread (8 to 10 °C, maybe 5 below 115 °C), never one figure;
// doubling a reading for each 10 °C is one maker's rule of thumb, said so wherever the chart shows it.
// Each question's case is one no earlier step shows with its readout: 100 °C with a 10 °C step (asked
// before the air slider), 100 °C with a 5 °C step, the warm readings corrected, PVC at 85 °C.
const LESSON = { I: { value: 100 } };
const STEPS = [
  { name: 'Why insulation wears out', mode: 'explore', section: 1,
    text: 'Why does insulation wear out at all? Plastic insulation is made of long chains of molecules. Heat drives slow chemical reactions that break them down. That slow damage is [[thermal ageing]].\n\nThe hotter it runs, the faster it ages. Drag the current past 100 A and watch the life bar.',
    read: 'Why does insulation wear out at all? Plastic insulation is made of long chains of molecules. Heat drives slow chemical reactions that break them down. That slow damage is [[thermal ageing]].\n\nThe hotter it runs, the faster it ages. Past 100 A the conductor passes 90\u00a0°C, and the life bar falls.',
    state: { view: 'swa', life: true, I: 100, Ta: 30, way: 'alone', halve: 10, controls: ['I'], readouts: ['T', 'L'] },
    foot: 'The life is a share of its life at the limit: 0.5 is half. Below the limit the number climbs past 1.' },

  { name: 'Ten degrees over', mode: 'quiz', section: 1,
    task: 'Guess first. In 40\u00a0°C air, the same 100 A runs the conductor at 100\u00a0°C, 10 degrees over its limit. Roughly what share of its life is left?',
    options: [
      { label: 'About half', right: true, why: 'Right. Its life roughly halves for every 8 to 10 degrees over. Here, 10 degrees is about one step.' },
      { label: 'About nine tenths', why: 'That treats ageing as a straight line: a little more heat, a little less life. It speeds up far faster. A rough rule says each 8 to 10 degrees over halves the life.' },
      { label: 'None: it fails at once', why: 'Going over the limit does not make it fail straight away. It ages faster, so its life shrinks. 8 to 10 degrees over roughly halves it.' },
    ],
    why: '1. How far over: 100 − 90 = 10 degrees.\n2. Life halves for each 8 to 10 degrees over.\nSo about one step: **about half** is left.',
    state: { view: 'swa', life: true, I: 100, Ta: 40, way: 'alone', halve: 10, ask: 'L', controls: [], readouts: ['L'] },
    foot: 'Like most chemistry, ageing speeds up as the temperature rises.' },

  { name: 'The halving rule', mode: 'explore', section: 2,
    text: 'How much faster does it age when it is hotter? Each 8 to 10\u00a0°C rise roughly doubles its ageing speed. Twice the speed means half the life. The rule: life roughly halves for every 8 to 10\u00a0°C of extra heat. Call that gap one step.\n\nOne step over the limit halves the life. Two steps make it a quarter, three an eighth. Raise the air 10\u00a0°C at a time and watch the bar. Then try the 8\u00a0°C and 5\u00a0°C steps.',
    read: 'How much faster does it age when it is hotter? Each 8 to 10\u00a0°C rise roughly doubles its ageing speed. Twice the speed means half the life. The rule: life roughly halves for every 8 to 10\u00a0°C of extra heat. Call that gap one step.\n\nOne step over the limit halves the life. Two steps make it a quarter, three an eighth. Each 10\u00a0°C warmer air takes it one more 10\u00a0°C step over.',
    state: { view: 'swa', life: true, I: 100, Ta: 30, way: 'alone', halve: 10, controls: ['Ta', 'halve'], readouts: ['T', 'L'] },
    foot: 'The step is rough: often 10\u00a0°C, nearer 7\u00a0°C for many materials, maybe 5\u00a0°C below 115\u00a0°C.' },

  { name: 'Worked: run hot', mode: 'explore', section: 3,
    text: 'Remember the 50\u00a0°C plant room? There the cable could carry about 82 A. Load it to 100 A anyway. On the picture, that puts it 60 degrees above the air: 50 + 60 = 110\u00a0°C. With a 10-degree step:\n1. Find how far over: 110 − 90 = 20 degrees.\n2. Count the steps: 20 ÷ 10 = 2.\n3. Halve for each: life = 1 × 0.5 × 0.5.\n4. Multiply: life = **0.25**, a quarter.',
    state: { view: 'swa', life: true, I: 100, Ta: 50, way: 'alone', halve: 10, controls: ['halve'], readouts: ['T', 'L'] },
    foot: 'A smaller step is worse: with 8 degrees, 20 degrees over is 2.5 steps.' },

  { name: 'Now you: a 5-degree step', mode: 'quiz', section: 3,
    task: 'The cable runs at 100\u00a0°C, in 40\u00a0°C air. Below 115\u00a0°C the step may be nearer 5 degrees. Using a 5-degree step, what share of its life is left?',
    answer: { value: 0.25, decimals: 2, slips: [
      { value: 0.5, why: 'That uses a 10-degree step. With a 5-degree step, 10 degrees over is two steps: 0.5 × 0.5 = 0.25.' },
      { value: 2, why: 'That is the number of steps. Halve the life once for each step: 1 × 0.5 × 0.5 = 0.25.' },
      { value: 0.125, why: 'That is three steps. It runs 100 − 90 = 10 degrees over, and 10 ÷ 5 = 2 steps.' },
      { value: 0.42, why: 'That is the 8-degree step. Use 5 degrees: 10 ÷ 5 = 2 steps, so a quarter.' },
    ] },
    hint: 'Find how far over 90\u00a0°C it runs, then divide by 5. Halve the life once for each step.',
    why: '1. Find how far over: 100 − 90 = 10 degrees.\n2. Count the steps: 10 ÷ 5 = 2.\n3. Halve for each: life = 1 × 0.5 × 0.5.\n4. Multiply: life = **0.25**, a quarter.\nWith a 10-degree step, the same 100\u00a0°C left half.',
    state: { view: 'swa', life: true, I: 100, Ta: 40, way: 'alone', halve: 5, ask: 'L', controls: [], readouts: ['L'] },
    foot: 'The step is only rough. Use the rule to compare, never to promise a number of years.' },

  { name: 'Heat cycles, sunlight, water', mode: 'explore', section: 4,
    text: 'What else wears a cable out? Heat cycles: XLPE swells a lot as it warms and shrinks as it cools. So its joints are squeezed and released every cycle. That may open tiny gaps that age the joint faster.\n\nSunlight: its UV breaks the bonds in a plastic sheath. The sheath can crack and let water in. Water lowers how well the cable insulates, and can end in breakdown.',
    state: { view: 'swa', layer: 'sheath', I: 100, Ta: 30, way: 'alone', arrows: false, controls: [], readouts: [] },
    foot: 'Black sheaths resist UV better than lighter colours.' },

  { name: 'Water trees', mode: 'explore', section: 5,
    text: 'What is a water tree? It is tiny branching damage that grows inside insulation such as XLPE. Under the electric field, the plastic slowly changes so it takes in water. The damage spreads in branches, like a tree.\n\nIt needs water: with none in the cable, it cannot grow. The longer the tree, the weaker the insulation. They matter most in higher-voltage cables that sit in water, like the subsea cables you test.',
    state: { view: 'swa', layer: 'insulation', I: 100, Ta: 30, way: 'alone', arrows: false, controls: [], readouts: [] },
    foot: 'Tree-retardant XLPE, from the late 1990s, is changed chemically to resist them.' },

  { name: 'Keep every reading', mode: 'explore', section: 6,
    text: 'How do you spot ageing before it causes a failure? Keep your insulation resistance readings, and watch the trend. These five, as read, jump up and down.\n\nA warm day makes a healthy cable read low. Warm insulation lets a little more current leak through. One maker\'s rule of thumb: a reading halves for every 10\u00a0°C above 20\u00a0°C. So 1000 MΩ at 30\u00a0°C is 2000 MΩ at 20\u00a0°C.',
    state: { view: 'ir', corr: false, controls: [] },
    foot: 'Example readings from five yearly tests. Keep this rule apart from the ageing rule.' },

  { name: 'Correct the warm ones', mode: 'quiz', section: 6,
    task: 'Years 2 and 4 were tested at 30\u00a0°C. Using the same rule, what do their 950 MΩ and 600 MΩ read at 20\u00a0°C?',
    options: [
      { label: '1900 and 1200 MΩ', right: true, why: 'Right. Each was taken 10\u00a0°C warm, so double it.' },
      { label: '475 and 300 MΩ', why: 'That halves them. A warm reading reads low, so correcting it to 20\u00a0°C raises it: double it.' },
      { label: '950 and 600 MΩ', why: 'That leaves them as read. Readings taken at different temperatures cannot be compared as they are. Correct each one to 20\u00a0°C first.' },
      { label: '1950 and 1600 MΩ', why: 'That adds 1000 MΩ to each. The rule doubles a reading for each 10\u00a0°C: 950 × 2 and 600 × 2.' },
    ],
    why: '1. Each was taken 10\u00a0°C warm: double it.\n2. 950 × 2 = **1900 MΩ**, and 600 × 2 = **1200 MΩ**.',
    state: { view: 'ir', raw: true, corr: true, ask: 'corr', controls: [] },
    foot: 'Doubling for each 10\u00a0°C is one maker\'s rule of thumb, not exact for every cable.' },

  { name: 'The trend shows', mode: 'synthesise', section: 6,
    text: 'Heat and water age insulation slowly, and your readings show it. Switch the correction off and on. As read, the readings jump about. Corrected, they drift down for three years, then fall steeply.\n\nThat fall is the warning, even while each reading still passes. Test more often and look for the cause, such as water getting in.',
    read: 'Heat and water age insulation slowly, and your readings show it. As read, the readings jump about. Corrected, they drift down for three years, then fall steeply.\n\nThat fall is the warning, even while each reading still passes. Test more often and look for the cause, such as water getting in.',
    state: { view: 'ir', raw: true, corr: true, controls: ['corr'] },
    foot: 'Doubling for each 10\u00a0°C is one maker\'s rule of thumb, not exact for every cable.' },

  { name: 'A PVC cable run hot', mode: 'quiz', section: 3,
    task: 'A PVC cable, made for 70\u00a0°C, runs at 85\u00a0°C. With a 5-degree step, what share of life is left?',
    options: [
      { label: 'An eighth', right: true, why: 'Right. 85 − 70 = 15 degrees over, which is three 5-degree steps. Half of a half of a half is an eighth, 0.125. The readout rounds it to 0.13.' },
      { label: 'A third', why: 'That divides by the three steps. Each step halves the life instead: 0.5 × 0.5 × 0.5, an eighth.' },
      { label: 'Half', why: 'That counts 15 degrees as one step. With a 5-degree step, 15 degrees is three steps.' },
      { label: 'All of it', why: 'That uses XLPE\'s 90\u00a0°C limit. This is PVC, made for 70\u00a0°C, so 85\u00a0°C is 15 degrees over.' },
    ],
    why: '1. Count the steps over: (85 − 70) ÷ 5 = 3.\n2. Halve three times: 0.5 × 0.5 × 0.5.\n3. Multiply: life = 0.125, **an eighth**.',
    state: { view: 'swa', ins: 'pvc', life: true, I: 100, Ta: 45, way: 'alone', halve: 5, ask: 'L', controls: [], readouts: ['L'] },
    foot: '85\u00a0°C and the 5-degree step are example values.' },
];
