// canvas: triangle
// Lesson i3: Impedance in series RL and RC. A 30 Ω heater and an ideal coil (or capacitor) in series on 230 V, 50 Hz;
// the reactance slider runs 0 to 80 Ω in 5 Ω steps and opens on 40 Ω (all example values, as the lesson says).
const LESSON = { V: 230, R: 30, X: { min: 0, max: 80, step: 5, value: 40 } };
const STEPS = [
  { name: 'Readings that don\'t add up', mode: 'explore', section: 1,
    text: 'Why don\'t the meter readings add up? A 30 Ω heater and a coil sit in series on 230 V. Your meter reads 138 V across the heater and 184 V across the coil. Added plainly, that\'s 322 V, far more than the supply.\n\nSlide the coil\'s reactance, X. The plain sum changes. The supply arrow, V, stays 230 V.',
    read: 'Why don\'t the meter readings add up? A 30 Ω heater and a coil sit in series on 230 V. Your meter reads 138 V across the heater and 184 V across the coil. Added plainly, that\'s 322 V, far more than the supply.\n\nAs the coil\'s reactance X changes, the plain sum changes. The supply arrow, V, stays 230 V.',
    state: { X: 40, part: 'L', controls: ['X'], readouts: ['sum'], triangle: false },
    foot: 'The 30 Ω heater and the coil are example values. The coil is ideal, with no resistance of its own.' },

  { name: 'One current, two timings', mode: 'explore', section: 1,
    text: 'In series, the same current flows through both parts. So it is the one to measure from. Draw its arrow, I, flat. The heater\'s voltage is in step with the current, so VR lies flat too. The coil\'s voltage leads the current by 90°, so VL points straight up.\n\nWhen VL peaks, VR is passing zero. They never peak together, so their sizes don\'t add.',
    state: { X: 40, part: 'L', controls: [], readouts: [], triangle: false },
    foot: 'The arrows are frozen at one moment. On 50 Hz they really turn 50 times a second, keeping their shape.' },

  { name: 'Raise the reactance', mode: 'quiz', section: 1,
    task: 'The coil\'s reactance goes up from 40 Ω to 80 Ω. What happens to VR, the heater\'s voltage?',
    state: { X: 80, from: 40, part: 'L', ask: 'VR', controls: [], readouts: ['I'], triangle: false },
    options: [
      { label: 'It falls below 138 V', right: true, why: 'Right. More reactance lets less current through. So the heater drops less voltage, about 81 V.' },
      { label: 'It rises above 138 V', why: 'That treats more reactance as more voltage everywhere. The coil\'s voltage does rise. But less current flows, and the heater\'s voltage is that current times 30 Ω. So VR falls, to about 81 V.' },
      { label: 'It stays at 138 V', why: 'That treats the heater as if it had its own fixed voltage. But its voltage is the current times its 30 Ω. More reactance means less current, so VR falls, to about 81 V.' },
    ],
    why: 'More reactance means more total opposition. So less current flows: 2.69 A, down from 4.6 A. Cover V on the VIR triangle: VR = I × R. So VR = 2.69 × 30, which **falls to about 81 V**.',
    foot: 'Both settings are on the same 230 V supply.' },

  { name: 'Add them tip to tail', mode: 'explore', section: 2,
    text: 'How do you add two voltages that peak at different times? Put their arrows tip to tail. VL starts at VR\'s tip. The supply, V, runs from the start to the last tip: the slope.\n\nThe rule: `V = √(VR² + VL²)`. Read it as: the supply is the square root of the flat side squared plus the upright squared. Here √(138² + 184²) = √52,900 = **230 V**, the supply.',
    state: { X: 40, part: 'L', controls: ['X'], readouts: ['sum'], triangle: false },
    foot: 'This is Pythagoras. The 90° is a quarter of a cycle in time, not a direction in the cable.' },

  { name: 'The impedance triangle', mode: 'explore', section: 3,
    text: 'What is the circuit\'s total opposition? Say a clamp reads 4.6 A. Divide each side of the voltage triangle by it. Volts ÷ amps gives ohms: R = 30 Ω flat, X = 40 Ω up. The slope is Z, the [[impedance]].\n\nThe rule: `Z = √(R² + X²)`. Read it as: Z is the root of R squared plus X squared. Here √(30² + 40²) = **50 Ω**. Cover I on the triangle: I = 230 ÷ 50 = 4.6 A, the clamp\'s reading.',
    state: { X: 40, part: 'L', controls: [], readouts: ['I'], rule: 'VIZ', cover: 'I' },
    foot: 'Like 30 m of cable along a wall and 40 m up a riser: the ends are 50 m apart.' },

  { name: 'Now you: an 80 Ω coil', mode: 'quiz', section: 3,
    task: 'Now the coil\'s reactance is 80 Ω, with the same 30 Ω heater. What is the impedance, Z, in ohms?',
    state: { X: 80, part: 'L', ask: 'Z', phasor: false, controls: [], readouts: [] },
    answer: { value: 85.4, unit: 'Ω', decimals: 1, accept: [85], slips: [
      { value: 110, why: 'That adds R and X as plain numbers, 30 + 80. They sit at right angles, like the voltages. Square each one, add, then take the root.' },
      { value: 74.2, why: 'That takes R² away from X². Z is the slope, the longest side, so add the squares: 30² + 80².' },
      { value: 7300, why: 'That is Z squared: 900 + 6400. Take the square root to get Z itself.' },
    ] },
    hint: 'Use Z = √(R² + X²): square 30 and 80, add them, then take the root.',
    why: '1. Write the rule: Z = √(R² + X²).\n2. Put in the ohms: Z = √(30² + 80²).\n3. Square each one: Z = √(900 + 6400).\n4. Add: Z = √7300.\n5. Take the root: Z = **85.4 Ω**.\nCheck: more than 80 Ω, less than 30 + 80 = 110 Ω.',
    foot: 'The 80 Ω coil is an example value, at the top of the slider.' },

  { name: 'The phase angle: use TOA', mode: 'explore', section: 4,
    text: 'How far does the supply lead the current? That angle is the [[phase angle]], φ. X is opposite φ, so it is O. R is next to φ, so it is A. Cover T: tan φ = X ÷ R.\n1. Put in the ohms: tan φ = 40 ÷ 30.\n2. Divide: tan φ = 1.33.\n3. Turn it into an angle with shift, then tan: φ = **53.1°**.',
    state: { X: 40, part: 'L', controls: [], readouts: ['phi'], rule: 'TOA', cover: 'T' },
    foot: 'Set your calculator to degrees first. In radians, the same keys give 0.927.' },

  { name: 'Now you: the angle at 80 Ω', mode: 'quiz', section: 4,
    task: 'Back to the 80 Ω coil and the 30 Ω heater. What is the phase angle, φ, in degrees?',
    state: { X: 80, part: 'L', ask: 'phi', controls: [], readouts: ['phi'], rule: 'TOA', cover: 'T' },
    answer: { value: 69.4, unit: '°', decimals: 1, accept: [69], slips: [
      { value: 20.6, why: 'That puts tan φ upside down: 30 ÷ 80. The side opposite φ goes on top. That is X, the upright: 80 ÷ 30.' },
      { value: 2.67, why: 'That is tan φ, not the angle. Press shift, then tan, to turn 2.67 into degrees.' },
      { value: 1.21, why: 'That is the angle in radians. Set the calculator to degrees, then press shift and tan again.' },
    ] },
    hint: 'Use tan φ = X ÷ R, then press shift and tan, in degrees.',
    why: '1. Write the rule: tan φ = X ÷ R.\n2. Put in the ohms: tan φ = 80 ÷ 30.\n3. Divide: tan φ = 2.67.\n4. Turn it into an angle with shift, then tan: φ = **69.4°**.\nSo V leads I by 69.4°.',
    foot: 'With a heater and a coil in series, φ is always less than 90°.' },

  { name: 'Slide it all the way', mode: 'synthesise', section: 5,
    text: 'Put it together. Slide X from 0 to 80 Ω. At 0 Ω, Z is just R, 30 Ω, and φ is 0°. As X grows, Z and φ grow too.\n\nDraw the triangle before you calculate. Then check your answer by eye: Z is longer than either side, but shorter than R + X.',
    read: 'Put it together. At 0 Ω, Z is just R, 30 Ω, and φ is 0°. As X grows, Z and φ grow too.\n\nDraw the triangle before you calculate. Then check your answer by eye: Z is longer than either side, but shorter than R + X.',
    state: { X: 20, part: 'L', controls: ['X'], readouts: ['I', 'sum', 'phi'] },
    foot: 'On the phasor diagram the slope is always the 230 V supply. On the impedance triangle it is Z.' },

  { name: 'Swap in a capacitor', mode: 'explore', section: 6,
    text: 'What changes with a capacitor? Its voltage lags the current by 90°: CIVIL. So VC points down, and the triangle flips below the line. Z and φ work out the same, but now V lags I.\n\nYou\'ll see `Z = R + jX`. Read j as "on the upright": +j up for a coil, −j down for a capacitor. So this circuit is 30 − j40 Ω: 30 Ω flat, and 40 Ω pointing down.',
    state: { X: 40, part: 'C', controls: ['part'], readouts: ['phi'] },
    foot: 'You can\'t add a resistance straight to a reactance. They sit on different sides.' },

  { name: 'Last one: read the j', mode: 'quiz', section: 6,
    task: 'A heater and one other part in series have Z = 30 − j60 Ω. What does the supply voltage do?',
    state: { X: 60, part: 'C', ask: 'way', controls: [], readouts: ['phi'], rule: 'TOA', cover: 'T' },
    options: [
      { label: 'It lags the current by 63.4°', right: true, why: 'Right. −j puts the 60 Ω on the upright, pointing down. That is a capacitor, so V lags. And tan φ = 60 ÷ 30 = 2, so φ = 63.4°.' },
      { label: 'It leads the current by 63.4°', why: 'The angle is right, but not the direction. −j means the upright points down, for a capacitor. In a C, I leads V, so V lags I.' },
      { label: 'It lags the current by 26.6°', why: 'That puts tan φ upside down: 30 ÷ 60 = 0.5. The upright X goes on top, over R. So tan φ = 60 ÷ 30 = 2, and φ = 63.4°.' },
    ],
    why: '1. Read the j: −j60 Ω is 60 Ω pointing down, a capacitor. So V lags I: CIVIL.\n2. Find the angle: tan φ = 60 ÷ 30 = 2, so φ = 63.4°.\nSo **V lags I by 63.4°**.',
    foot: 'The 30 Ω and 60 Ω are example values.' },
];
