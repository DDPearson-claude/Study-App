// canvas: phasor
// Lesson i4: Phase, leading and lagging. Two 50 Hz waves of the same height over two cycles (0 to 40 ms). B's
// phase slider runs from −180° to 180° in 9° steps, half a millisecond each at 50 Hz (+ leads, − lags).
const LESSON = { phi: { min: -180, max: 180, step: 9, value: 0 } };
const STEPS = [
  { name: 'Two waves, one a little late', mode: 'explore', section: 1,
    text: 'What happens when two waves of the same frequency don\'t start together? Picture two coils on one shaft, B fixed a little behind A. They turn at the same speed, so B reaches every peak a little late.\n\nThat shift is the [[phase difference]]. Same shape, same frequency, just out of step. Slide B\'s phase and watch.',
    read: 'What happens when two waves of the same frequency don\'t start together? Picture two coils on one shaft, B fixed a little behind A. They turn at the same speed, so B reaches every peak a little late.\n\nThat shift is the [[phase difference]]. Same shape, same frequency, just out of step.',
    state: { b: true, phi: -54, spin: true, controls: ['phi', 'play'] },
    still: { ang: 120 },
    foot: 'Both waves are 50 Hz mains, 325 V peak, drawn the same height, so only their timing differs.' },

  { name: 'Which wave is ahead?', mode: 'explore', section: 2,
    text: 'When two waves are out of step, which one is ahead? Just ask which gets there first. Time runs left to right, so earlier is further left.\n\nThe rule to remember: the wave that peaks first, further left, [[leads]]. The other lags. Here A peaks 3 ms before B, so **A leads and B lags**.',
    state: { b: true, phi: -54, dt: true, controls: ['play'] },
    foot: 'A scope draws time the same way: left is earlier.' },

  { name: 'Which leads?', mode: 'quiz', section: 2,
    task: 'Look at the marked peaks. Which wave leads?',
    state: { b: true, phi: 108, dt: true, controls: [], ask: 'lead' },
    options: [
      { label: 'B leads A', right: true, why: 'Right. B\'s marked peak comes 6 ms before A\'s, further left, so B gets there first.' },
      { label: 'A leads B', why: 'That reads further right as further along, like a runner ahead on a track. On a time axis right means later. A\'s peak comes 6 ms after B\'s, so A lags.' },
      { label: 'Neither: in phase', why: 'In phase means the peaks line up, at the same moments. Here they are 6 ms apart, so the waves are out of step and one of them leads.' },
    ],
    why: 'Earlier is further left. B\'s marked peak comes first, 6 ms before A\'s, so **B leads A** and A lags.',
    foot: 'The marked peaks are one pair of matching points. Upward zero crossings work just as well.' },

  { name: 'From milliseconds to degrees', mode: 'explore', section: 3,
    text: 'Why turn a time gap into an angle? Each wave comes from a turning coil, and with one pair of poles one turn is one cycle: 360°. So any share of a cycle is the same share of 360°.\n\nThe rule: `φ = 360° × Δt ÷ T`. Read it as: the phase difference φ, said "phi", is 360° times the time gap Δt, divided by the period T.',
    state: { b: true, phi: -36, dt: true, work: true, controls: ['phi'] },
    foot: 'At 50 Hz the period is T = 1 ÷ 50 s = 20 ms.' },

  { name: 'Worked: a 4 ms gap', mode: 'explore', section: 4,
    text: 'Say B peaks 4 ms after A, at 50 Hz. Which leads, and by how much?\n1. Write the rule: φ = 360° × Δt ÷ T.\n2. Put in the numbers: φ = 360° × 4 ÷ 20.\n3. Take the share of a cycle: φ = 360° × 0.2.\n4. Multiply: φ = 72°.\n5. A peaks first, so **A leads B by 72°**.\n\nShortcut: at 50 Hz each ms is 360 ÷ 20 = 18°, so 4 ms is 4 × 18 = 72°.',
    state: { b: true, phi: -72, dt: true, work: true, controls: [] },
    foot: 'The heights don\'t matter, only the timing.' },

  { name: 'Now you: 7.5 ms', mode: 'quiz', section: 4,
    task: 'B peaks 7.5 ms after A, at 50 Hz. What is the phase difference, in degrees?',
    state: { b: true, phi: -135, dt: true, work: true, controls: [], ask: 'phi' },
    answer: { value: 135, unit: '°', decimals: 0, slips: [
      { value: 7.5, why: 'That is the time gap in ms, not the angle. Turn it into a share of the 20 ms cycle, then into degrees: 360° × 7.5 ÷ 20.' },
      { value: 0.375, why: 'That is the share of a cycle, 7.5 out of 20. A phase difference is in degrees, so times it by 360°.' },
      { value: 54, why: 'That divides by 50, the frequency. The rule divides by the period, the time one cycle takes: 20 ms at 50 Hz.' },
    ] },
    hint: 'Use φ = 360° × Δt ÷ T, with T = 20 ms at 50 Hz. Or the shortcut: 18° for each ms.',
    why: '1. Write the rule: φ = 360° × Δt ÷ T.\n2. Put in the numbers: φ = 360° × 7.5 ÷ 20.\n3. Take the share of a cycle: φ = 360° × 0.375.\n4. Multiply: φ = **135°**. A peaks first, so A leads B by 135°.\nShortcut: 7.5 × 18 = 135°.',
    foot: 'The 7.5 ms gap is an example value.' },

  { name: 'In phase and antiphase', mode: 'explore', section: 5,
    text: 'What if the gap is nothing, or half a cycle? No gap: the waves are in phase, 0°. Half a cycle, 10 ms at 50 Hz: one\'s peak sits over the other\'s trough, 180°, [[antiphase]]. Neither leads.\n\nSo a phase difference is usually kept to 180° or less. Past half a cycle, measure the short way round, to the nearer peak.',
    state: { b: true, phi: 180, dt: true, controls: ['phi'] },
    foot: 'Slide a wave a whole cycle, 20 ms, and it looks just the same.' },

  { name: 'The short way round', mode: 'quiz', section: 5,
    task: 'B peaks 12 ms after A, at 50 Hz. Which leads, and by how much?',
    state: { b: true, phi: 144, controls: [], ask: 'lead' },
    options: [
      { label: 'B leads A by 144°', right: true, why: 'Right. 12 ms is past half a cycle, so go the short way: B peaks 8 ms before A\'s next peak, and 8 × 18 = 144°.' },
      { label: 'A leads B by 216°', why: 'That measures the long way round: 12 × 18 = 216°, past 180°. A phase difference is usually kept to 180° or less, so measure to the nearer peak: 8 ms the other way, 144°.' },
      { label: 'A leads B by 144°', why: 'The 144° is right, but it is measured to A\'s next peak, and B\'s peak comes 8 ms before it. B gets there first, so B leads.' },
    ],
    why: '1. 12 ms is more than half the 20 ms cycle, so go the short way.\n2. B also peaks 20 − 12 = 8 ms before A\'s next peak.\n3. Turn it into degrees: φ = 8 × 18 = 144°.\n4. B gets there first: **B leads A by 144°**.',
    foot: 'Some ships run at 60 Hz. There a cycle is about 16.7 ms, but half a cycle is still 180°.' },

  { name: 'Slide through every angle', mode: 'synthesise', section: 5,
    text: 'Put it together. Slide B\'s phase from −180° to 180°. The marked peaks show the gap, and the working turns it into degrees.\n\nAbove 0°, B peaks first and leads. Below 0°, it lags. At 0° they are in phase, and at 180° in antiphase.',
    read: 'Put it together. The marked peaks show the gap, and the working turns it into degrees.\n\nAbove 0°, B peaks first and leads. Below 0°, it lags. At 0° they are in phase, and at 180° in antiphase.',
    state: { b: true, phi: 27, dt: true, work: true, controls: ['phi', 'play'] },
    foot: 'Each step of the slider is 9°: half a millisecond at 50 Hz.' },

  { name: 'Back from degrees to time', mode: 'quiz', section: 5,
    task: 'B leads A by 126°, at 50 Hz. How far apart are their peaks, in ms?',
    state: { b: true, phi: 126, dt: true, controls: [], ask: 'dt' },
    answer: { value: 7, unit: 'ms', decimals: 1, slips: [
      { value: 126, why: 'That is the angle. Turn it back into time: at 50 Hz each ms is 18°, so divide by 18.' },
      { value: 0.35, why: 'That is the share of a cycle, 126 out of 360. Times it by the 20 ms period to get the time.' },
      { value: 2268, why: 'That multiplies by 18. Going from degrees back to ms, divide by 18.' },
    ] },
    hint: 'At 50 Hz each ms is 18°, so divide the angle by 18.',
    why: '1. At 50 Hz each ms is 18°: φ = 18 × Δt.\n2. Put in the angle: 126 = 18 × Δt.\n3. Divide by 18: Δt = 126 ÷ 18.\n4. Δt = **7 ms**, with B\'s peak first.',
    foot: 'At 60 Hz the same 126° is a shorter gap: a cycle there is only about 16.7 ms.' },
];
