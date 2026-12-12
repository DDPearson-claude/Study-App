// canvas: coil
// Lesson i1: AC from a turning coil. The canvas defaults: an example coil peaking at 10 V, turning once a second.
const STEPS = [
  { name: 'Which way it faces', mode: 'explore', section: 1,
    text: 'How much of the field passes through the coil? It depends which way it faces. Face-on, square across the field lines, it catches the most: a flux share of 1. Edge-on, the lines all slip past: 0. Past edge-on, they pass through from the other side.\n\nDrag the ringed wire round and watch the flux trace.',
    read: 'How much of the field passes through the coil? It depends which way it faces. Face-on, square across the field lines, it catches the most: a flux share of 1. Edge-on, the lines all slip past: 0. Past edge-on, they pass through from the other side, and the flux trace dips below zero.',
    state: { deg: 0, traces: 'flux', angle: true, readouts: ['share'], controls: ['drag', 'play'] },
    foot: 'A coil turning between two magnet poles is the simplest model of a generator.' },

  { name: 'How fast it changes', mode: 'explore', section: 1,
    text: 'Now let it turn. The flux falls to nothing, builds the other way, and comes back, over and over. The magnet\'s field stays put: only the coil\'s angle to it changes.\n\nThe amber line is the trace\'s slope: how fast the flux is changing. It lies flat face-on and is steepest edge-on.',
    state: { spin: true, traces: 'flux', slope: true, controls: ['play', 'drag'] },
    foot: 'Any field, even magnetism left in the iron, makes a voltage when the shaft turns: treat a turning machine as live.' },

  { name: 'Where is the EMF biggest?', mode: 'quiz', section: 1,
    task: 'A changing flux through a coil induces an EMF. So where in its turn is this coil\'s EMF biggest?',
    options: [
      { label: 'Edge-on: the flux changes fastest', right: true, why: 'The EMF follows how fast the flux changes, and edge-on the flux trace is at its steepest.' },
      { label: 'Face-on: the most flux passes', why: 'That follows the amount of flux, not its change. Face-on, the flux is at its most, but for that instant it is neither rising nor falling. No change, so no EMF.' },
      { label: 'At 45°, halfway to edge-on', why: 'At 45° the flux is changing, but not yet as fast as it will. The flux trace keeps getting steeper all the way to edge-on, so the EMF keeps growing until there.' },
      { label: 'The same all the way round', why: 'The magnet\'s field is steady, but the flux through the coil is not: it changes as the coil turns, faster at some angles than others. So the EMF rises and falls.' },
    ],
    why: 'The faster the flux changes, the bigger the EMF. Edge-on, the flux is zero but changing fastest, so the EMF peaks there.',
    state: { deg: 60, traces: 'both', trace: 'full', ask: 'emf', controls: [] },
    foot: 'The flux trace is drawn for two whole turns, so you can see where it is steep and where it is flat.' },

  { name: 'The EMF follows the change', mode: 'explore', section: 2,
    text: 'Why edge-on? A changing flux induces an EMF, and the faster the change, the bigger the EMF. Face-on, the flux is at its most, but for an instant it is not changing: no EMF. Edge-on, it is zero but changing fastest: the EMF peaks.\n\nThe rule: the EMF follows how fast the flux changes, not how much there is.',
    state: { deg: 90, traces: 'both', slope: true, controls: ['drag', 'play'] },
    foot: 'Like a crank\'s piston: it stops for an instant at the top of its stroke, and moves fastest halfway along.' },

  { name: 'Past edge-on', mode: 'quiz', section: 2,
    task: 'From face-on to edge-on, the lamp\'s current flows one way. What does it do past edge-on?',
    options: [
      { label: 'Same way, getting smaller', right: true, why: 'The flux keeps changing the same way, so the push keeps its direction. It eases off as the coil nears face-on.' },
      { label: 'Turns round at edge-on', why: 'That follows the flux, not its change. Edge-on, the flux passes through zero, but it keeps falling the same way, from the most one way to the most the other. So the push keeps its direction until face-on.' },
      { label: 'Stops until face-on again', why: 'The flux is still changing here, so there is still a push. Only exactly face-on, for an instant, does the change stop.' },
      { label: 'Same way, getting bigger', why: 'The push is biggest edge-on, where the flux changes fastest. Past edge-on, the change slows as the coil nears face-on, so the current shrinks.' },
    ],
    why: 'Past edge-on the flux keeps changing the same way. So the push keeps its direction, shrinking as the change slows near face-on.',
    state: { deg: 120, traces: 'both', lamp: true, ask: 'dir', controls: [] },
    foot: 'The coil and its leads have no resistance here, so all of the EMF appears across the lamp.' },

  { name: 'The push turns round', mode: 'explore', section: 3,
    text: 'What actually alternates? From face-on to the next face-on, the flux changes all one way, so the push keeps one direction. At face-on the change turns round. So the push reverses, and the lamp\'s current with it.\n\nA current that keeps reversing like this is [[alternating current]], or AC. The field stays put.',
    state: { spin: true, traces: 'emf', lamp: true, controls: ['play', 'drag'] },
    foot: 'Fleming\'s right-hand rule agrees: each wire crosses the field one way for half a turn, then the other way.' },

  { name: 'One turn, one cycle', mode: 'explore', section: 4,
    text: 'What shape does the EMF make? One turn draws one whole wave, a [[cycle]]: up to a peak, down through zero, to a peak the other way, and back.\n\nIt is a [[sine wave]]. Only each wire\'s motion straight across the field makes EMF, and that share of its speed is sin θ, where θ is its angle from face-on.',
    state: { spin: true, traces: 'emf', period: 'cycle', controls: ['play'] },
    foot: 'Real generators make a wave close to a sine, not exactly one.' },

  { name: 'Three quarters round', mode: 'quiz', section: 4,
    task: 'The coil has turned three quarters of a turn, to 270°. What is its EMF now?',
    options: [
      { label: 'Its peak, the other way', right: true, why: 'It is edge-on again, so the EMF is at a peak. It passed face-on at 180°, so the push runs the other way.' },
      { label: 'Its peak, the same way as at 90°', why: 'That misses the turn round at 180°. Each time the coil passes face-on, the push reverses. So this half of the turn pushes the other way: the same size, a minus value.' },
      { label: 'Half its peak, on its way back', why: 'Half the peak comes 30° past face-on, at 210° on this half turn. At 270° the coil is edge-on, where the flux changes fastest, so the EMF is a whole peak.' },
      { label: 'Zero, as the cycle is done', why: 'The cycle ends at 360°, back at face-on. At 270° a quarter turn is still to go, and edge-on the EMF is at its biggest.' },
    ],
    why: '270° is edge-on again, so the flux is changing fastest and the EMF is at a peak. The coil passed face-on at 180°, so the push has reversed: it is the peak the other way.',
    state: { deg: 270, traces: 'emf', ask: 'emf', controls: [] },
    foot: 'The same example coil: it peaks at 10 V.' },

  { name: 'The rule in one line', mode: 'explore', section: 5,
    text: 'How do you find the EMF at any angle? Use `v = Vmax × sin θ`. Read it as: the EMF now equals its peak times the sine of θ, the angle from face-on in degrees.\n\nThis coil peaks at 10 V. At 30°:\n1. Put in the numbers: v = 10 × sin 30°.\n2. Find the sine: v = 10 × 0.5.\n3. Multiply: v = **5 V**.',
    state: { deg: 30, angle: true, traces: 'emf', controls: [] },
    foot: 'Set the calculator to degrees: in radians, sin 30 gives −0.988.' },

  { name: 'Now you: 45°', mode: 'quiz', section: 6,
    task: 'The same coil, peaking at 10 V, is now 45° past face-on. What is its EMF?',
    answer: { value: 7.07, unit: 'V', decimals: 2, accept: [7.1], slips: [
      { value: 5, why: 'That takes 45° as half of 90°, so half the peak. But a sine is not a straight line: it climbs fast near face-on and levels off near edge-on. sin 45° is 0.707, so v = 10 × 0.707.' },
      { value: 8.51, why: 'That has the calculator in radians: sin 45 then gives 0.851. Set it to degrees, and sin 45° is 0.707.' },
      { value: 10, why: 'That is the peak, which comes edge-on at 90°. At 45° the coil is only halfway there.' },
      { value: 0.707, why: 'That is sin 45° on its own. Multiply by the peak: v = 10 × 0.707.' },
    ] },
    hint: 'Use v = Vmax × sin θ: v = 10 × sin 45°, with the calculator in degrees.',
    why: '1. Put in the numbers: v = 10 × sin 45°.\n2. Find the sine: v = 10 × 0.707.\n3. Multiply: v = **7.07 V**.\nHalfway to edge-on, it is already over two thirds of its peak.',
    state: { deg: 45, angle: true, traces: 'emf', ask: 'v', controls: [] },
    foot: 'An example coil: 10 V at its peak, one turn a second.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'As the coil turns, the flux through it swings from most, to none, to most the other way. The EMF follows how fast it changes: zero face-on, a peak edge-on, reversing every half turn.\n\nOne turn draws one cycle of a sine wave: `v = Vmax × sin θ`.',
    state: { spin: true, traces: 'both', slope: true, lamp: true, now: false, controls: ['play', 'drag'] },
    foot: 'The 230 V at your socket is AC, a wave like this one.' },

  { name: 'Nearly round again', mode: 'quiz', section: 6,
    task: 'Now the coil is at 300°, 60° short of face-on. What is its EMF?',
    answer: { value: -8.66, unit: 'V', decimals: 2, accept: [-8.7], slips: [
      { value: 8.66, why: 'That has the right size but the wrong way. Past 180° the coil has passed face-on, so the push runs the other way: sin 300° is −0.866, not 0.866.' },
      { value: -5, why: 'That counts the angle from edge-on: 300° is 30° past edge-on, and sin 30° is 0.5. The rule counts θ from face-on: θ = 300°, and sin 300° = −0.866.' },
      { value: 0, why: 'Zero comes exactly face-on, at 360°. 60° short of it, the flux is still changing fast, so there is still a big push.' },
      { value: -10, why: 'That is the peak the other way, which comes edge-on at 270°. 30° further on, the EMF has eased back a little.' },
    ] },
    hint: 'Use v = Vmax × sin θ with θ = 300°, calculator in degrees. Past 180° the push runs the other way, so expect a minus.',
    why: '1. Put in the numbers: v = 10 × sin 300°.\n2. Find the sine: v = 10 × −0.866.\n3. Multiply: v = **−8.66 V**.\nThe same size as at 60°, pushing the other way.',
    state: { deg: 300, angle: true, traces: 'emf', ask: 'v', controls: [] },
    foot: 'Most of the world\'s electrical power is made and used as sine-wave AC.' },
];
