// canvas: stator
// A demo lesson that exercises the stator canvas's synchronous view (not one of Dan's lessons).
const STEPS = [
  { name: 'Locked in step', mode: 'explore', section: 1,
    text: 'The rotor has its own field. It turns exactly with the stator\'s.',
    state: { view: 'sync', machine: 'motor', hz: 50, readouts: ['Nr'] }, foot: 'A four-pole synchronous motor on 50 Hz.' },
  { name: 'Get ready to join', mode: 'explore', section: 5,
    text: 'Match the voltage and the frequency. Close the breaker as the peaks line up.',
    state: { view: 'sync', panel: 'waves', n: 1782, If: 80, phase: 40, readouts: ['fm', 'Vm'], controls: ['If', 'n', 'seq', 'breaker'] }, foot: 'A 440 V, 60 Hz busbar, as on many ships.' },
  { name: 'What is wrong?', mode: 'quiz', section: 5,
    task: 'Voltage and frequency match. What still stops a clean close?', state: { view: 'sync', panel: 'waves', n: 1800, If: 100, phase: 0, seq: 'wrong', ask: 'match' },
    options: [{ label: 'The phase sequence', right: true, why: 'Two of its phases are swapped: waiting never fixes it.' }, { label: 'Nothing', why: 'One of the four is not matched.' }],
    why: 'All four must match: voltage, frequency, phase and sequence.' },
  { name: 'The power angle', mode: 'quiz', section: 6,
    task: 'At half the peak power, what is the power angle?', state: { view: 'sync', panel: 'angle', pload: 50, ask: 'delta', readouts: ['delta'] },
    answer: { value: 30, unit: '°', decimals: 0, slips: [{ value: 45, why: 'The curve is a sine, not a straight line.' }] },
    hint: 'sin δ = 0.5.', why: 'sin 30° = 0.5, so δ = 30°.' },
  { name: 'Past the peak', mode: 'synthesise', section: 6,
    text: 'Push the load past the peak and the rotor pulls out of step.',
    state: { view: 'sync', panel: 'angle', pload: 110, readouts: ['delta'] }, foot: 'The curve is a sketch.' },
];
