// canvas: coil
// A demo lesson on the turning coil's defaults (1 rev/s, an example 10 V peak), as lesson i1 would use it (not one of Dan's lessons).
const STEPS = [
  { name: 'Flux through the coil', mode: 'explore', section: 1,
    text: 'The band is the field passing through the coil, its [[flux]].\n\nDrag the ringed wire round.',
    state: { traces: 'flux', deg: 30, controls: ['drag', 'play'], readouts: ['share'], angle: true }, foot: 'An example coil.' },
  { name: 'The emf', mode: 'explore', section: 2,
    text: 'Now it spins. The emf peaks where the flux changes fastest.',
    state: { spin: true, lamp: true, slope: true, controls: ['play', 'drag'] }, foot: 'An example 10 V peak.' },
  { name: 'Faster', mode: 'explore', section: 3,
    text: 'Turn it faster: with the field held, the peak grows and each cycle is shorter.',
    state: { controls: ['f', 'play'], period: true, trace: 'full', readouts: ['f', 'T'], spin: true }, foot: 'An example coil.' },
  { name: 'Where it peaks', mode: 'quiz', section: 2,
    task: 'Where in its turn is the emf biggest?', state: { deg: 90, lamp: true, slope: true, ask: 'emf' },
    options: [{ label: 'Edge-on', right: true, why: 'Edge-on the flux changes fastest.' },
      { label: 'Face-on', why: 'Face-on the flux is at its most, but for that instant not changing.' }],
    why: 'The emf follows how fast the flux changes, fastest edge-on.' },
];
