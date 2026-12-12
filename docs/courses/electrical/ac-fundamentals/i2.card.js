// canvas: coil
// Lesson i2: Period, frequency and angular velocity. Mains speeds: 25 to 60 rev/s, opening on 50; an example coil
// peaking at 100 V at 50 rev/s, its field held steady, so the peak goes with the speed (50 V at 25, 120 V at 60).
// The emf axis tops out at that 120 V.
const LESSON = { f: { min: 25, max: 60, step: 5, value: 50 }, Vmax: 100, emax: 120 };
const STEPS = [
  { name: 'One cycle, one period', mode: 'explore', section: 1,
    text: 'How long does one wave take? One turn of the coil makes one cycle. The time for one cycle is the [[period]], T, in seconds.\n\nThe bracket marks one cycle, from one upward zero crossing to the next. It ends at the 20 ms tick, so here T = 20 ms.',
    state: { f: 50, spin: true, traces: 'emf', trace: 'full', period: 'cycle', controls: ['play'] },
    foot: 'An example coil, peaking at 100 V with its field held steady.' },

  { name: 'Cycles in a second', mode: 'quiz', section: 1,
    task: 'Each cycle takes 20 ms. How many cycles fit into one second? That count is the frequency, in hertz.',
    answer: { value: 50, unit: 'Hz', decimals: 0, slips: [
      { value: 20, why: 'That is the period\'s number, the time for one cycle. Count how many 20 ms cycles fit into a whole second, 1000 ms: 1000 ÷ 20.' },
      { value: 0.05, why: 'That is 1 ÷ 20 with the period left in milliseconds. Put it in seconds first: 20 ms is 0.02 s, and 1 ÷ 0.02 = 50.' },
    ] },
    hint: 'A second is 1000 ms. How many 20 ms cycles fit into it?',
    why: '1. A second is 1000 ms.\n2. Count the 20 ms cycles in it: 1000 ÷ 20.\n3. Divide: **50 cycles each second**, so f = 50 Hz.\nIn seconds it is the same sum: 1 ÷ 0.02 = 50.',
    state: { f: 50, traces: 'emf', trace: 'full', period: 'cycle', readouts: ['f'], ask: 'f', controls: [] },
    foot: 'One hertz, 1 Hz, is one cycle each second.' },

  { name: 'The f T triangle', mode: 'explore', section: 2,
    text: 'How do you get one from the other? Period and frequency are one fact from each end: `f = 1 ÷ T`. Put it in a triangle, 1 on top, f and T side by side, and cover the one you want. For 50 Hz mains:\n1. Cover T: T = 1 ÷ f.\n2. Put in the number: T = 1 ÷ 50.\n3. Divide: T = 0.02 s.\n4. Down a rung, × 1000: T = **20 ms**.',
    state: { f: 50, traces: 'emf', trace: 'full', period: true, triangle: true, cover: 'T', now: false, readouts: ['f'], controls: [] },
    foot: 'UK mains runs at 50 Hz: fifty cycles every second at your socket.' },

  { name: 'Now you: 40 Hz', mode: 'quiz', section: 2,
    task: 'The coil turns at 40 rev/s, 40 turns each second, so its wave is 40 Hz. How long does each cycle take?',
    answer: { value: 25, unit: 'ms', decimals: 0, slips: [
      { value: 40, why: 'That is the frequency, the cycles each second. The period is the time for one of them: cover T, so T = 1 ÷ 40.' },
      { value: 0.025, why: 'That is the period in seconds. The answer is in ms: down a rung, × 1000, so 0.025 s is 25 ms.' },
    ] },
    hint: 'Cover T: T = 1 ÷ f = 1 ÷ 40, in seconds. Then × 1000 for ms.',
    why: '1. Cover T: T = 1 ÷ f.\n2. Put in the number: T = 1 ÷ 40.\n3. Divide: T = 0.025 s.\n4. Down a rung, × 1000: T = **25 ms**.',
    state: { f: 40, traces: 'emf', trace: 'full', period: true, triangle: true, cover: 'T', ask: 'T', controls: [] },
    foot: '40 rev/s is an example speed for this coil.' },

  { name: 'Speed sets the frequency', mode: 'explore', section: 3,
    text: 'What sets the frequency? The turning speed. Slide the Speed from 25 to 50 rev/s. Twice the turns each second gives twice the cycles, each half as long: 40 ms becomes 20 ms.\n\nSo a generator\'s frequency follows its speed. To hold the frequency, you hold the speed. In this simple coil the wave grows taller too, as the flux changes faster.',
    read: 'What sets the frequency? The turning speed. From 25 to 50 rev/s, twice the turns each second gives twice the cycles, each half as long: 40 ms becomes 20 ms.\n\nSo a generator\'s frequency follows its speed. To hold the frequency, you hold the speed. In this simple coil the wave grows taller too, as the flux changes faster.',
    state: { f: 25, spin: true, traces: 'emf', trace: 'full', period: true, readouts: ['f'], controls: ['f', 'play'] },
    foot: 'A 4-pole machine makes 50 Hz at 1500 rpm: 25 turns a second, 2 cycles each turn.' },

  { name: 'Angular velocity', mode: 'explore', section: 4,
    text: 'How fast is the coil turning, counted as an angle? A whole turn is 2π radians, about 6.28. The angle turned each second is the [[angular velocity]], ω, said "omega", in rad/s. Each turn is one cycle, so `ω = 2πf`:\n1. Cover ω: ω = 2π × f.\n2. Put in 50 Hz: ω = 2π × 50.\n3. Multiply: ω = **314 rad/s**.',
    state: { f: 50, traces: 'emf', trace: 'full', triangle: 'w', cover: 'ω', readouts: ['f', 'w'], controls: [] },
    foot: 'One radian is the angle whose arc round a circle is as long as its radius.' },

  { name: 'Now you: 30 rev/s', mode: 'quiz', section: 4,
    task: 'The coil slows to 30 rev/s, so f = 30 Hz. What is its angular velocity ω?',
    answer: { value: 188, unit: 'rad/s', decimals: 0, slips: [
      { value: 30, why: 'That is f, the cycles each second. ω counts the same turning as an angle, 2π radians for every cycle: ω = 2π × 30.' },
      { value: 94.2, why: 'That is π × 30, half of it. A whole turn is 2π radians: π is only half a turn.' },
      { value: 10800, why: 'That counts degrees each second, 360 × 30. ω counts radians: 2π for each turn, so ω = 2π × 30.' },
    ] },
    hint: 'Cover ω: ω = 2π × f = 2π × 30.',
    why: '1. Cover ω: ω = 2π × f.\n2. Put in the number: ω = 2π × 30.\n3. Multiply: ω = **188 rad/s**.',
    state: { f: 30, traces: 'emf', trace: 'full', triangle: 'w', cover: 'ω', readouts: ['w'], ask: 'w', controls: [] },
    foot: '2π is one plain constant, about 6.28.' },

  { name: 'The wave in one line', mode: 'explore', section: 5,
    text: 'How do you write the wave with time in it? After t seconds the coil has turned ωt from face-on, so `v = Vmax sin(ωt)`. Read it as: the voltage at time t is its peak times the sine of omega t.\n\nThe easy way to work it: turn the time into degrees, t ÷ T × 360°, and keep the calculator in degrees. Worked as ωt, the angle comes out in radians: 314 × 0.002 = 0.628 rad, the same 36°.',
    state: { f: 50, t: 0.002, traces: 'emf', trace: 'full', work: 'deg', controls: [] },
    foot: 'In degrees mode, sin 0.628 gives 0.011, not 0.588: set radians for sin(ωt).' },

  { name: 'Now you: 2.5 ms', mode: 'quiz', section: 6,
    task: 'The same wave, 100 V peak at 50 Hz. What is v at 2.5 ms?',
    answer: { value: 70.7, unit: 'V', decimals: 1, accept: [71], slips: [
      { value: 50, why: 'That takes 2.5 ms as halfway to the peak, so half the peak. But a sine climbs fast at first and levels off near the top: at 45° it is 0.707 of the peak.' },
      { value: 1.37, why: 'That works sin 0.785 with the calculator in degrees. ωt is in radians: set radians, or turn the time into degrees first.' },
      { value: 12.5, why: 'That is the share of a cycle times the peak, with no sine. Turn the share into an angle first: 0.125 × 360° = 45°.' },
      { value: 100, why: 'That is the peak, which comes at 5 ms, a quarter cycle. At 2.5 ms the coil is only halfway there.' },
    ] },
    hint: 'Turn the time into an angle: 2.5 ÷ 20 of a cycle, times 360°. Then v = 100 × sin θ.',
    why: '1. Find the share of a cycle: 2.5 ÷ 20 = 0.125.\n2. Turn it into degrees: θ = 0.125 × 360° = 45°.\n3. Put it in the rule: v = 100 × sin 45°.\n4. Find the sine: v = 100 × 0.707.\n5. Multiply: v = **70.7 V**.\nIn radians it is the same sum: 314 × 0.0025 = 0.785 rad, and sin 0.785 = 0.707.',
    state: { f: 50, t: 0.0025, traces: 'emf', trace: 'full', work: 'deg', ask: 'v', controls: [] },
    foot: 'At 50 Hz, one cycle takes 20 ms.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'The speed sets the frequency, f. The frequency sets the period, `T = 1 ÷ f`, and the angular velocity, `ω = 2πf`. Then `v = Vmax sin(ωt)` gives the voltage at any moment.\n\nTry both sliders.',
    read: 'The speed sets the frequency, f. The frequency sets the period, `T = 1 ÷ f`, and the angular velocity, `ω = 2πf`. Then `v = Vmax sin(ωt)` gives the voltage at any moment.',
    state: { f: 50, t: 0.004, traces: 'emf', trace: 'full', period: true, work: true, readouts: ['f', 'w'], controls: ['f', 't'] },
    foot: 'The UK grid runs at 50 Hz. Afloat, some ships run at 50 Hz and many at 60 Hz.' },

  { name: 'How far round?', mode: 'quiz', section: 6,
    task: 'The coil turns at 60 rev/s. How far has it turned from face-on after 5 ms, in degrees?',
    answer: { value: 108, unit: '°', decimals: 0, slips: [
      { value: 90, why: 'That is a quarter turn, which 5 ms is at 50 Hz. At 60 rev/s the coil turns faster, so in 5 ms it gets further.' },
      { value: 1.88, why: 'That is ωt in radians: 377 × 0.005 = 1.88 rad. The question wants degrees: count the turns, then × 360°.' },
      { value: 0.3, why: 'That is the share of a turn. Turn it into degrees: × 360°.' },
    ] },
    hint: 'Count the turns first: 60 turns each second, for 0.005 s. Then × 360°.',
    why: '1. Count the turns: 60 × 0.005 = 0.3 of a turn.\n2. Turn it into degrees: 0.3 × 360° = **108°**.\nBy the period it is the same sum: T = 1 ÷ 60 = 16.7 ms, and 5 ÷ 16.7 = 0.3 of a cycle.',
    state: { f: 60, t: 0.005, angle: true, traces: 'emf', trace: 'full', ask: 'angle', controls: [] },
    foot: 'Many ships generate at 60 Hz.' },
];
