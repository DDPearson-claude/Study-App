// canvas: stator
// Lesson i6, Synchronous machines: the sync view. The canvas's machine has four poles (drawn with two), the busbar is
// 440 V at 60 Hz, the field current is a % of what makes 440 V (no amps are given) and the voltage follows it in a
// straight line, a sketch. The panel works 1500 rpm (four poles, 50 Hz), 12 poles for a 600 rpm diesel on 60 Hz and a
// 500 rpm "now you"; so the card asks 1800 rpm on 60 Hz, 61 Hz at 1830 rpm and 8 poles for a 900 rpm diesel. The
// breaker's tolerances are the canvas's, never stated (1803 rpm is named as an example speed that closes cleanly).
// Polish after review (12 Dec): steps 0, 2, 6, 8 and 10. The defaults are the lesson's, so no LESSON is needed.
const STEPS = [
  { name: 'Locked in step', mode: 'explore', section: 1,
    text: 'What if the rotor brought its own magnetism? This rotor has a DC field winding, so it has its own N and S poles. They lock on to the turning field, as magnets pull on magnets. So it needs no slip: it turns at exactly the synchronous speed.\n\nAdd load. The speed holds, and the rotor just falls a little further behind. Past 100% of peak it cannot hold on, and it slips out of step.',
    read: 'What if the rotor brought its own magnetism? This rotor has a DC field winding, so it has its own N and S poles. They lock on to the turning field, as magnets pull on magnets. So it needs no slip: it turns at exactly the synchronous speed.\n\nUnder load the speed holds, and the rotor just falls a little further behind. Past 100% of peak it cannot hold on, and it slips out of step.',
    state: { view: 'sync', machine: 'motor', hz: 50, panel: 'none', pload: 20, controls: ['pload'] },
    foot: 'A four-pole synchronous motor on 50 Hz turns at exactly 1500 rpm. It is drawn with two poles.' },

  { name: 'On 60 Hz, loaded', mode: 'quiz', section: 1,
    task: 'The same four-pole motor now runs on 60 Hz, with load on its shaft. How fast does it turn?',
    state: { view: 'sync', machine: 'motor', hz: 60, panel: 'none', pload: 50, ask: 'Nr', controls: [], readouts: ['Nr'] },
    answer: { value: 1800, unit: 'rpm', decimals: 0, slips: [
      { value: 1728, why: 'That slips 4%, like an induction motor. This rotor has its own field and locks on, so it needs no slip. It turns at exactly 1800 rpm.' },
      { value: 1500, why: 'That is on 50 Hz. On 60 Hz the field turns faster: 120 × 60 ÷ 4 = 1800 rpm.' },
      { value: 3600, why: 'That uses 2 for P, the poles drawn. The motor has four poles: 120 × 60 ÷ 4 = 1800 rpm.' }] },
    hint: 'Use Ns = 120 × f ÷ P. A synchronous rotor needs no slip.',
    why: '1. Write the rule: Ns = 120 × f ÷ P.\n2. Put in the numbers: Ns = 120 × 60 ÷ 4.\n3. Divide: Ns = 7200 ÷ 4 = 1800 rpm.\n4. It needs no slip, so loaded it still turns at **1800 rpm**.',
    foot: '60 Hz is the supply on many ships.' },

  { name: 'Drive it with an engine', mode: 'explore', section: 2,
    text: 'Now drive the rotor with an engine, such as a diesel. Its DC field sweeps past the three stator windings and makes a voltage in each. Each pair of poles that passes makes one cycle. So the frequency is locked to the speed.\n\nThe rule: `f = n × P ÷ 120`. The frequency is the speed in rpm, times the poles, divided by 120. It is the synchronous speed rule, turned round.',
    state: { view: 'sync', machine: 'generator', panel: 'waves', n: 1800, If: 100, phase: 0, controls: [], readouts: ['Nr', 'fm'] },
    foot: 'A four-pole generator, drawn with two poles. The dashed wave is a 440 V, 60 Hz busbar, as on many ships.' },

  { name: 'Speed up the engine', mode: 'quiz', section: 2,
    task: 'The engine speeds up to 1830 rpm. What frequency does the generator make now?',
    state: { view: 'sync', machine: 'generator', panel: 'waves', n: 1830, If: 100, phase: 0, ask: 'fm', controls: [], readouts: ['Nr', 'fm'] },
    answer: { value: 61, unit: 'Hz', decimals: 1, slips: [
      { value: 30.5, why: 'That uses 2 for P, the poles drawn. This generator has four poles: 1830 × 4 ÷ 120 = 61 Hz.' },
      { value: 60, why: 'That is the busbar\'s frequency. The generator is not on the busbar yet, so its frequency follows its own engine speed.' }] },
    hint: 'Use f = n × P ÷ 120, with n = 1830 rpm and P = 4.',
    why: '1. Write the rule: f = n × P ÷ 120.\n2. Put in the numbers: f = 1830 × 4 ÷ 120.\n3. Multiply the top: f = 7320 ÷ 120.\n4. Divide: f = **61 Hz**.',
    foot: 'The engine speed n is in rpm, and P counts every pole, N and S.' },

  { name: 'Poles for a slow diesel', mode: 'explore', section: 3,
    text: 'A slow engine needs more poles to make the full frequency. Say a diesel turns at 600 rpm, and you need 60 Hz. Turn the rule round for the poles:\n1. P = 120 × f ÷ n.\n2. P = 120 × 60 ÷ 600.\n3. P = 7200 ÷ 600.\n4. P = **12 poles**.\nThose poles stick out from the rotor, so they are called [[salient poles]].',
    state: { view: 'sync', machine: 'generator', panel: 'none', hz: 60, pload: 20, controls: [] },
    foot: 'The rotor is drawn with two salient poles. A 12-pole rotor has six N and six S.' },

  { name: 'Now you: a 900 rpm diesel', mode: 'quiz', section: 3,
    task: 'Now you: a diesel turns its generator at 900 rpm, and you need 60 Hz. How many poles must it have?',
    state: { view: 'sync', machine: 'generator', panel: 'none', hz: 60, pload: 20, ask: 'none', controls: [] },
    answer: { value: 8, unit: '', decimals: 0, slips: [
      { value: 450, why: 'That multiplies the speed by the frequency, then divides by 120. Turn the rule round for P instead: P = 120 × f ÷ n.' },
      { value: 4, why: 'That is the pairs of poles. Each pair makes one cycle as it passes. P counts every pole, N and S: 8.' },
      { value: 0.125, why: 'That divides the wrong way round, 900 ÷ 7200. Put 120 × f on top: P = 7200 ÷ 900 = 8.' }] },
    hint: 'Turn the rule round: P = 120 × f ÷ n. Put in f = 60 Hz and n = 900 rpm.',
    why: '1. Turn the rule round: P = 120 × f ÷ n.\n2. Put in the numbers: P = 120 × 60 ÷ 900.\n3. Multiply the top: P = 7200 ÷ 900.\n4. Divide: P = **8 poles**.\nFaster than 600 rpm, so fewer than 12 poles.',
    foot: 'The rotor is drawn with two poles, whatever the real count.' },

  { name: 'The field current sets the voltage', mode: 'explore', section: 4,
    text: 'How do you set a generator\'s voltage? With the DC current in its rotor winding, the [[excitation]]. More field current makes more flux. A stronger field cutting the windings makes more EMF, as `e = Blv` says.\n\nSlide the field current. The machine\'s wave grows, and its frequency stays put.',
    read: 'How do you set a generator\'s voltage? With the DC current in its rotor winding, the excitation. More field current makes more flux. A stronger field cutting the windings makes more EMF, as `e = Blv` says.\n\nMore field current gives a bigger wave, and the frequency stays put.',
    state: { view: 'sync', machine: 'generator', panel: 'waves', n: 1800, If: 80, phase: 0, controls: ['If'], readouts: ['Vm', 'fm'] },
    foot: 'Field current is a % of what makes 440 V. The straight-line rise is a sketch.' },

  { name: 'Too slow', mode: 'quiz', section: 4,
    task: 'The generator is not on the busbar yet. Its voltage is right, but it makes only 59.4 Hz. What do you change?',
    state: { view: 'sync', machine: 'generator', panel: 'waves', n: 1782, If: 100, phase: 0, ask: 'Nr', controls: [], readouts: ['Nr', 'fm'] },
    options: [
      { label: 'Raise the engine speed', right: true, why: 'Right. The speed sets the frequency. 1800 rpm gives 60 Hz.' },
      { label: 'Raise the field current', why: 'The field current sets the voltage, not the frequency. More field would push the voltage past 440 V, and the frequency would stay at 59.4 Hz.' },
      { label: 'Lower the engine speed', why: 'That makes it worse. The poles would pass the windings less often, so the frequency would fall further below 60 Hz.' }],
    why: 'On its own, a generator has two knobs. The speed sets the frequency, and the field current sets the voltage. So **raise the engine speed**, to 1800 rpm for 60 Hz.',
    foot: 'Under load, an automatic voltage regulator trims the field current. It is not drawn.' },

  { name: 'Join the busbar', mode: 'explore', section: 5,
    text: 'Closing the breaker joins the windings straight to the busbar. The windings have little impedance, so any voltage difference drives a huge current. So in [[synchronising]], four things must match first: voltage, frequency, phase sequence and phase.\n\nThe voltage is set to 440 V. Now set the engine a few rpm above 1800, say 1803 rpm. The waves slide slowly into line. Close the breaker as the peaks line up.',
    read: 'Closing the breaker joins the windings straight to the busbar. The windings have little impedance, so any voltage difference drives a huge current. So in synchronising, four things must match first: voltage, frequency, phase sequence and phase.\n\nThe voltage is at 440 V, and the engine a few rpm above 1800, say 1803 rpm. The waves slide slowly into line. The breaker closes cleanly as the peaks line up.',
    state: { view: 'sync', machine: 'generator', panel: 'waves', n: 1782, If: 100, phase: 40, controls: ['n', 'breaker'], readouts: ['Vm', 'fm'] },
    foot: 'Closed out of step, the current peaks like a short circuit.' },

  { name: 'Swapped leads', mode: 'quiz', section: 5,
    task: 'After cable work, two of the generator\'s leads were swapped. One phase\'s waves still line up exactly. Can you close cleanly?',
    state: { view: 'sync', machine: 'generator', panel: 'waves', n: 1800, If: 100, phase: 0, seq: 'wrong', ask: 'match', controls: ['breaker'], readouts: ['Vm', 'fm'] },
    options: [
      { label: 'No: the phase sequence is reversed', right: true, why: 'Right. Swapping any two leads reverses the sequence. Two of the three phases can then never line up.' },
      { label: 'Yes: one phase lines up, so all three do', why: 'Only one phase is drawn. With the sequence reversed, the other two come round in the wrong order. They sit far out of step, so closing causes a surge.' },
      { label: 'Yes, once the waves drift into line', why: 'Waiting never fixes a wrong sequence. The phases come round in the wrong order at every instant. Swap two leads back first.' }],
    why: 'Swapping two leads **reverses the phase sequence**. Then two phases never line up, and closing drives a huge current. Check the sequence after any work on the cables.',
    foot: 'Only one phase\'s wave is drawn. The other two sit a third of a cycle either side.' },

  { name: 'The power angle', mode: 'synthesise', section: 6,
    text: 'Once on the busbar, how does it take load? It cannot speed up: the busbar holds the frequency. The engine pushes harder, and the rotor\'s field creeps ahead of the stator\'s. The angle between the two fields is the [[power angle]], δ.\n\nMore load, a bigger angle, up to a peak near 90°. Past it, the rotor slips a pole and pulls out of step.',
    state: { view: 'sync', machine: 'generator', panel: 'angle', pload: 50, controls: ['pload'], readouts: ['delta'] },
    foot: 'The curve is a sketch that peaks at 90°. With salient poles, the peak comes a little sooner.' },

  { name: 'Run it as a motor', mode: 'quiz', section: 6,
    task: 'Now the machine runs as a motor, with load on its shaft. Where is its rotor\'s field?',
    state: { view: 'sync', machine: 'motor', panel: 'angle', pload: 50, ask: 'delta', controls: [], readouts: ['delta'] },
    options: [
      { label: 'Behind the stator\'s field', right: true, why: 'Right. The load holds the rotor back, so it falls behind. It still turns at exactly the synchronous speed.' },
      { label: 'Ahead of the stator\'s field', why: 'A generator\'s engine pushes its rotor ahead. A motor\'s load holds its rotor back, so it falls behind instead.' },
      { label: 'Slipping round, slower than the field', why: 'This rotor has its own field, so it locks on and needs no slip. It keeps exactly the synchronous speed. Only the angle changes.' }],
    why: 'The load holds the rotor back, so its field **falls behind the stator\'s**. It still turns at exactly the synchronous speed. A generator\'s rotor runs ahead instead.',
    foot: 'Safety: a generator can be live whenever its rotor turns. Treat it as live until it has stopped and is isolated and proved dead.' },
];
