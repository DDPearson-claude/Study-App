// canvas: loop
// Lesson i5, Electrical power. The supply reaches 230 V so the loop can be the 3 kW kettle's element: 230 × 230 ÷ 3000
// = 17.63 Ω (P = V²/R), hence the resistance in 0.01 Ω steps. Imax is set so the heat bar is full at 96 W (230 × Imax).
const LESSON = { V: { min: 0, max: 230, step: 0.5, value: 12 }, R: { min: 1, max: 48, step: 0.01, value: 6 }, Imax: 96 / 230 };
const STEPS = [
  { name: 'A kettle puzzle', mode: 'explore', section: 1,
    text: 'A kettle\'s flex and its element carry the same current. Yet the flex stays cool while the element boils the water: hold that puzzle.\n\nThe heat meter shows the element\'s [[power]], the energy it turns into heat each second. Turn the supply down and watch the watts fall: the bar is off its scale until you turn it right down.',
    read: 'A kettle\'s flex and its element carry the same current. Yet the flex stays cool while the element boils the water: hold that puzzle.\n\nThe heat meter shows the element\'s [[power]], the energy it turns into heat each second: 3 kW, which is 3000 joules every second.',
    state: { V: 230, R: 17.63, heat: true, meter: 'none', controls: ['V'] },
    foot: 'The cell stands in for the 230 V supply. Power is how fast, energy how much: 3 kW is 3000 joules every second.' },

  { name: 'Predict the watts', mode: 'quiz', section: 2,
    task: 'The meters read 12 V and 2 A. A volt is a joule per coulomb, and an amp is a coulomb per second. How many watts of heat does the resistor make?',
    options: [
      { label: '24 W', right: true, why: 'Right. Each coulomb gives up 12 J, and 2 coulombs pass each second: 24 J a second.' },
      { label: '6 W', why: 'That is 12 ÷ 2, volts over amps. It gives the resistance in ohms, not the power. Joules per coulomb times coulombs per second means multiply.' },
      { label: '12 W', why: 'That is just the volts. Each coulomb does give up 12 J, but 2 coulombs pass every second. So twice that many joules are passed on each second.' },
    ],
    why: 'Each coulomb gives up 12 J crossing the resistor, and 2 coulombs cross each second. So 12 × 2 = 24 J each second, which is 24 W.',
    state: { V: 12, R: 6, heat: true, meter: 'both', ask: 'P', controls: ['V'] },
    foot: 'A watt is one joule per second.' },

  { name: 'The rule: P = VI', mode: 'explore', section: 2,
    text: 'Joules per coulomb times coulombs per second gives joules per second. So `P = VI`: power equals voltage times current.\n\nUse the triangle: P on top, V and I side by side. Cover P to multiply, or cover I for `I = P ÷ V`.',
    state: { V: 12, R: 6, heat: true, meter: 'both', triangle: 'PVI', controls: ['V', 'R'] },
    foot: 'P in watts, V in volts, I in amps.' },

  { name: 'Worked: a 3 kW kettle', mode: 'explore', section: 3,
    text: 'A 3 kW kettle on 230 V. What current does it draw?\n1. Down a rung, times 1000: P = 3000 W.\n2. Cover I: I = P ÷ V.\n3. Put in the numbers: I = 3000 ÷ 230.\n4. Divide: **I = 13.04 A**, about 13 A.',
    state: { V: 230, R: 17.63, heat: true, meter: 'ammeter', triangle: 'PVI', cover: 'I', controls: [] },
    foot: 'Mains is AC, but for a plain heating element P = VI works the same at its rated 230 V.' },

  { name: 'Now you: the lamp', mode: 'quiz', section: 3,
    task: 'The 12 V lamp from Ohm\'s law draws 2 A at full brightness. What is its power?',
    answer: { value: 24, unit: 'W', decimals: 0, slips: [
      { value: 6, why: 'That is 12 ÷ 2, volts over amps: the lamp\'s resistance when lit, in ohms. Power multiplies: cover P, and V and I sit side by side.' },
      { value: 14, why: 'That adds the volts and the amps. Power is volts times amps: cover P, and V and I sit side by side, so multiply.' },
    ] },
    hint: 'Cover P in the triangle: V and I side by side, so P = 12 × 2.',
    why: 'Cover P: V and I side by side, so multiply. P = 12 × 2 = **24 W**, the 24 W on its rating.',
    state: { V: 12, load: 'lamp', meter: 'both', ask: 'P', triangle: 'PVI', cover: 'P', controls: [] },
    foot: 'The same 12 V filament lamp as in Ohm\'s law, lit at its full 12 V.' },

  { name: 'Where the power goes', mode: 'explore', section: 4,
    text: 'What happens to the energy in a resistor? The drifting charges bump into its atoms and pass their energy on, so all of its power becomes heat.\n\nThat is why the resistor glows. Turn the supply up: the more watts on the heat meter, the brighter it glows.',
    state: { V: 12, R: 6, heat: true, meter: 'both', controls: ['V'] },
    foot: 'The glow shows the heat made each second, not how hot the part gets.' },

  { name: 'Double the supply', mode: 'quiz', section: 4,
    task: 'The supply doubles from 12 V to 24 V across the same 6 Ω. It made 24 W before. What does the heat meter read now?',
    options: [
      { label: '96 W', right: true, why: 'Right. The current doubles too, to 4 A, so P = 24 × 4 = 96 W: four times as much.' },
      { label: '48 W', why: 'That doubles the volts but keeps the current at 2 A. On the same resistor, twice the push drives twice the current. Both double, so the power goes up four times.' },
      { label: '24 W', why: 'That treats the power as fixed by the resistor. The resistor fixes how hard it pushes back, not the watts. More push drives more current, and each coulomb gives up more energy.' },
    ],
    why: 'I = V ÷ R = 24 ÷ 6 = 4 A, twice the 2 A. Both V and I doubled, so P = 24 × 4 = 96 W, four times the 24 W.',
    state: { V: 24, R: 6, heat: true, meter: 'none', ask: 'P', triangle: 'PVI', cover: 'P', controls: ['V', 'R'] },
    foot: 'The resistor is drawn holding its 6 Ω as it warms; a real one drifts a little.' },

  { name: 'Two more forms', mode: 'explore', section: 4,
    text: 'Two more rules to remember, for a resistor: `P = I²R`, current squared times resistance, and `P = V²/R`, voltage squared over resistance. Each is just P = VI with V = IR swapped in.\n\nThey are not triangles: a squared term cannot sit alone in a corner. On the loop now: P = I²R = 4 × 4 × 6 = **96 W**, as on the meter.',
    state: { V: 24, R: 6, heat: true, meter: 'both', controls: ['V', 'R'] },
    foot: 'P = V²/R agrees: 24 × 24 ÷ 6 = 96 W. The heat bar is full here; past it the reading climbs on.' },

  { name: 'Back to the puzzle', mode: 'quiz', section: 5,
    task: 'Back to the kettle. Its flex and its element carry the same 13 A. So why does the element boil the water while the flex stays cool?',
    options: [
      { label: 'The element has far more resistance, so more of the push is spent crossing it', right: true, why: 'Right. Each coulomb gives up more energy crossing a bigger resistance. Same current, so the heat goes with the resistance: P = I²R.' },
      { label: 'The element uses up most of the current', why: 'That treats the current as getting used up on the way round. The same current flows through every part of one loop, out along one core and back along the other. Every charge comes back round; only its energy is handed on.' },
      { label: 'Same heat, but the flex spreads it out', why: 'Same current, yes, but not the same heat. Each coulomb gives up more energy crossing a bigger resistance, because more of the voltage is spent there: V = IR. The flex does spread its heat out, but it makes far less to begin with.' },
    ],
    why: 'The current is the same all round one loop. With P = I²R, the same I means the heat goes with R, and the element\'s 17.6 Ω is far bigger than the flex\'s.',
    state: { V: 230, R: 17.63, heat: true, meter: 'ammeter', ask: 'P', controls: [] },
    foot: 'The element\'s 17.6 Ω is 230 × 230 ÷ 3000, from P = V²/R.' },

  { name: 'The flex, worked', mode: 'explore', section: 5,
    text: 'Say the flex\'s two cores add up to 0.05 Ω.\n1. Take the current: I = 13.04 A.\n2. Square it: I² = 13.04 × 13.04 = 170.\n3. Times the resistance: P = I²R = 170 × 0.05 = **8.5 W**.\nThat is spread along the flex, against about 3000 W packed into the element.',
    state: { V: 230, R: 17.63, heat: true, meter: 'ammeter', controls: [] },
    foot: 'The loop draws its wires perfect, so the flex\'s own 0.05 Ω is not on it.' },

  { name: 'Which form, what stays fixed', mode: 'synthesise', section: 6,
    text: '`P = VI` works for any part, but `P = I²R` and `P = V²/R` lean on V = IR, so keep them for resistors.\n\nThen watch what stays fixed. In one loop it is the current, so the part with more resistance makes more heat. Across a fixed supply it is the voltage: turn R up and less current flows, so the heat falls. One rule, two cases.',
    read: '`P = VI` works for any part, but `P = I²R` and `P = V²/R` lean on V = IR, so keep them for resistors.\n\nThen watch what stays fixed. In one loop it is the current, so the part with more resistance makes more heat. Across a fixed supply it is the voltage: turn R up and less current flows, so the heat falls. One rule, two cases.',
    state: { V: 12, R: 6, heat: true, meter: 'both', controls: ['V', 'R'] },
    foot: 'A lamp or a diode? Use P = VI, with the readings taken as it runs.' },

  { name: 'Less resistance, more heat?', mode: 'quiz', section: 6,
    task: 'The supply stays at 12 V. You turn the resistance down from 6 Ω to 3 Ω. It made 24 W before. What does the heat meter read now?',
    options: [
      { label: '48 W', right: true, why: 'Right. Half the resistance on the same 12 V lets twice the current through, 4 A, so P = 12 × 4 = 48 W.' },
      { label: '12 W', why: 'That halves the heat along with the resistance. But on a fixed supply, less resistance lets more current through: 12 ÷ 3 = 4 A. More current at the same voltage means more heat, not less.' },
      { label: '24 W', why: 'That keeps the heat the same. The voltage stays put, but the current doubles to 4 A, so the power doubles too.' },
      { label: '96 W', why: 'That is four times, what doubling the current through the same resistor gives. Here the voltage stayed put and only the current doubled. P = V²/R = 12 × 12 ÷ 3 = 48 W.' },
    ],
    why: 'I = 12 ÷ 3 = 4 A, so P = VI = 12 × 4 = 48 W. P = V²/R agrees: 12 × 12 ÷ 3 = 48 W.',
    state: { V: 12, R: 3, heat: true, meter: 'none', ask: 'P', triangle: 'PVI', cover: 'P', controls: ['V', 'R'] },
    foot: 'The cell is drawn perfect: it holds its voltage whatever current it gives.' },
];
