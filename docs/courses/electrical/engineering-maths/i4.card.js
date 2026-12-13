// canvas: slope
// Lesson i4: Integration, the area under a curve. The battery gives a steady 5 A for 4 hours (20 Ah); the falling
// current is a sketch with no numbers. The sine has peak 1 against its angle in radians: area 1 − cos θ, 1 at 90° and
// 2 at 180°; half-cycle average 2 ÷ π = 0.637; sin² averages ½, so the RMS is 0.707. The 1 kW heater on 230 V swings
// 0 to 2 kW and averages 1 kW, 20 J in a 20 ms cycle (E = Pt). The 1000 µF capacitor on a steady 12 mA holds 0.072 J
// after 1 s; the question stops it at 1.5 s (18 V, 0.216 W, 0.162 J), an example worked from the lesson's rules.
const STEPS = [
  { name: 'Charge is an area', mode: 'explore', section: 1,
    text: 'How much charge has a battery given out? Say it gives a steady 5 A for 4 hours. On a graph of current against time, that is a rectangle. Current times time is charge, so its area is the charge.\n1. Cover Q in the Q = It triangle: Q = I × t.\n2. Put in the numbers: Q = 5 A × 4 h.\n3. Multiply: Q = **20 amp-hours**.',
    state: { view: 'area', curve: 'battery', end: 4, controls: ['end'], readouts: ['area', 'width'] },
    foot: '5 A for 4 hours is an example value. Amps times hours gives amp-hours.' },

  { name: 'Strips for a curve', mode: 'explore', section: 1,
    text: 'Now say the current falls as the battery runs down. Slice the shape into thin strips. Each is nearly a rectangle, height times width. Add them up.\n\nSlide Strips up. The thinner they are, the closer the sum gets to the exact area. That exact area is the [[integral]], written `Q = ∫ i dt`. Read it as: charge is the sum of current times each thin slice of time. The ∫ is a tall S, for sum.',
    read: 'Now say the current falls as the battery runs down. Slice the shape into thin strips. Each is nearly a rectangle, height times width. Add them up.\n\nThe thinner they are, the closer the sum gets to the exact area. That exact area is the [[integral]], written `Q = ∫ i dt`. Read it as: charge is the sum of current times each thin slice of time. The ∫ is a tall S, for sum.',
    state: { view: 'area', curve: 'falling', strips: true, end: 4, n: 6, controls: ['n'], readouts: [] },
    still: { n: 24 },
    foot: 'The falling current is a sketch, not a real battery\'s curve. On the job, a meter does the adding.' },

  { name: 'The area under one hump', mode: 'quiz', section: 1,
    task: 'Here is one hump of a sine of peak 1. What is the area under it?',
    state: { view: 'area', curve: 'sine', end: 180, bounds: true, ask: 'area', controls: [], readouts: ['area'] },
    options: [
      { label: '2', right: true, why: 'It bulges past the triangle, so it is more than 1.57. It leaves gaps in the box, so it is less than 3.14. Only 2 sits between.' },
      { label: '1.57', why: 'That is the triangle inside the hump. The hump\'s sides bulge out past the triangle\'s straight sides. So the hump holds more than 1.57.' },
      { label: '3.14', why: 'That is the box round the hump, π wide and 1 tall. The hump leaves gaps in the box\'s top corners. So it holds less than 3.14.' },
      { label: '1', why: 'That is the hump\'s height, its peak, not its area. Even the triangle inside the hump holds 1.57. So the hump holds more than 1.' },
    ],
    why: '1. It bulges past the triangle: over 1.57.\n2. It leaves gaps in the box: under 3.14.\n3. Of the choices, only **2** sits between.\nThe next step shows it is exactly 2.',
    foot: 'The angle runs in radians: half a cycle is π, about 3.14.' },

  { name: 'The rule: 1 − cos θ', mode: 'explore', section: 2,
    text: 'How do you get an exact area without strips? Each new strip adds its height times its width. So the area so far grows at a rate set by the curve\'s height. So finding an area is slope-finding, run backwards.\n\nThe rule: up to angle θ, read "theta", the area under a sine of peak 1 is `1 − cos θ`. Why: the slope of 1 − cos θ is sin θ.\n1. At 90°: area = 1 − cos 90° = 1 − 0 = **1**.\n2. At 180°: area = 1 − cos 180° = 1 − (−1) = **2**.',
    state: { view: 'area', curve: 'sine', end: 90, controls: ['end'], readouts: ['area', 'width'] },
    foot: 'The width must be in radians, as in ω = 2πf. 90° is 1.57 rad, and 180° is 3.14 rad.' },

  { name: 'The steady level', mode: 'quiz', section: 2,
    task: 'One hump has area 2 and width π, about 3.14. What steady level covers the same area over the same width?',
    state: { view: 'area', curve: 'sine', end: 180, avg: true, ask: 'avg', controls: [], readouts: ['area', 'width', 'avg'] },
    answer: { value: 0.637, decimals: 3, accept: [0.64, 0.6366], slips: [
      { value: 0.707, why: 'That is the RMS, the heating value. Here you want the plain average. That is the area ÷ the width, 2 ÷ 3.14.' },
      { value: 6.28, why: 'That multiplies the area by the width. A rectangle\'s height is its area divided by its width: 2 ÷ 3.14.' },
      { value: 1.57, why: 'That divides the width by the area, 3.14 ÷ 2. The height is the other way up: area ÷ width, 2 ÷ 3.14.' },
      { value: 0.5, why: 'That is the average of the triangle inside the hump. The hump bulges out past the triangle, so its level sits higher: 2 ÷ 3.14.' },
    ] },
    hint: 'A rectangle\'s height is its area ÷ its width.',
    why: '1. A rectangle\'s height is its area ÷ its width.\n2. Put in the hump\'s area and width: height = 2 ÷ 3.14.\n3. Divide: height = **0.637**, about two thirds of the peak.',
    foot: 'The sine\'s peak is 1, so the level comes out as a share of the peak.' },

  { name: 'The average of half a sine', mode: 'explore', section: 3,
    text: 'That steady level is the average. The rule: average = area ÷ width. A hump of peak Vpk, read "V peak", is Vpk times taller. So its area is 2 × Vpk, and its average is 2 × Vpk ÷ π = **0.637 × Vpk**.\n\nSlide on past 180°. The second hump is current flowing back, so it counts as minus. Over a whole cycle, the average is zero.',
    read: 'That steady level is the average. The rule: average = area ÷ width. A hump of peak Vpk, read "V peak", is Vpk times taller. So its area is 2 × Vpk, and its average is 2 × Vpk ÷ π = **0.637 × Vpk**.\n\nPast 180°, the second hump is current flowing back, so it counts as minus. Over a whole cycle, the average is zero.',
    state: { view: 'area', curve: 'sine', end: 180, avg: true, controls: ['end'], readouts: ['area', 'width', 'avg'] },
    foot: 'Mains peaks at 325 V, so a bridge rectifier\'s unsmoothed DC averages 0.637 × 325 = 207 V. Pure sine only.' },

  { name: 'The average of sin²', mode: 'quiz', section: 3,
    task: 'Heat goes with the voltage squared, so square the wave. What is the average of sin² over a whole cycle?',
    state: { view: 'area', curve: 'sin2', cos2: true, fill: true, avg: true, end: 360, ask: 'avg', controls: [], readouts: ['avg'] },
    options: [
      { label: '½', right: true, why: 'sin² and cos² cover the same area, and together they fill the box 1 high. So each fills half, and its average is ½.' },
      { label: '0.637', why: 'That is the average of one hump of the sine itself. Squaring a number between 0 and 1 makes it smaller. So the squared wave sits lower, and averages less: ½.' },
      { label: '0.707', why: 'That is the RMS, the root of this average. RMS takes the square root of the average of sin². Here you want the average itself, before the root.' },
    ],
    why: '1. Pythagoras on a phasor of length 1: sin² + cos² = 1. Together they fill a box 1 high.\n2. cos² is sin² shifted, so they cover the same area.\n3. So sin² fills half: its average is **½**.',
    foot: 'The sine\'s peak is 1, so its square peaks at 1 too.' },

  { name: 'The RMS: 0.707', mode: 'explore', section: 4,
    text: 'What steady DC heats a heater just as much? Heat goes with the voltage squared. So square the wave, take the average, then take the root to get back to volts. That is the [[RMS]], root mean square.\n1. Square and average: average of v² = Vpk² × ½.\n2. Take the root: Vrms = Vpk × √½.\n3. Put in √½, about 0.707: Vrms = **0.707 × Vpk**.',
    state: { view: 'area', curve: 'sin2', cos2: true, avg: true, end: 360, controls: ['end'], readouts: ['avg', 'rms'] },
    foot: 'For mains: 0.707 × 325 = 230 V, the figure the supply is named by.' },

  { name: 'Energy is the area under power', mode: 'explore', section: 5,
    text: 'How much energy has a load used? Power is energy per second, so energy is the area under a power graph.\n\nTake a 1 kW heater on 230 V mains. Its power is v² ÷ R, so it goes with the voltage squared. At 230 V it takes 1 kW. Its peak voltage is √2 × 230, so v² there is twice 230². So the power peaks at twice 1 kW: 2 kW. It swings from 0 to 2 kW twice a cycle, shaped like sin². So its average is half the peak: **1 kW**.',
    state: { view: 'area', curve: 'power', end: 20, avg: true, controls: ['end'], readouts: ['width', 'avg'] },
    foot: 'The heater\'s resistance is taken as fixed. A real element\'s resistance rises as it warms.' },

  { name: 'Energy in one cycle', mode: 'quiz', section: 5,
    task: 'The heater averages 1 kW, and one cycle takes 20 ms. How much energy does it use in one cycle?',
    state: { view: 'area', curve: 'power', end: 20, avg: true, ask: 'area', controls: [], readouts: ['area', 'width', 'avg'] },
    answer: { value: 20, unit: 'J', decimals: 0, slips: [
      { value: 20000, why: 'That uses 20 ms as 20 s. A millisecond is a thousandth of a second, so 20 ms is 0.02 s. Then 1000 W × 0.02 s = 20 J.' },
      { value: 40, why: 'That uses the 2 kW peak. The power touches 2 kW only for an instant. The area matches a rectangle at the 1 kW average.' },
      { value: 0.02, why: 'That is in kilojoules: 1 kW × 0.02 s = 0.02 kJ. In joules, it is 1000 W × 0.02 s = 20 J.' },
      { value: 50, why: 'That divides the power by the time. Energy is power times time: cover E in the triangle, and P and t sit side by side.' },
    ] },
    hint: 'Cover E in the E = Pt triangle: E = 1000 W × 0.02 s.',
    why: 'The area under the curve equals the 1 kW rectangle.\n1. Cover E in the E = Pt triangle: E = P × t.\n2. Put in the numbers: E = 1000 W × 0.02 s.\n3. Multiply: E = **20 J**.',
    foot: 'A 1 kW heater on 230 V, 50 Hz mains.' },

  { name: 'Filling a capacitor', mode: 'synthesise', section: 6,
    text: 'The energy stored in a capacitor is the area under its power curve too. A charger feeds 1000 µF a steady 12 mA for 1 s.\n1. Find the charge, Q = I × t: Q = 0.012 A × 1 s = 0.012 C.\n2. Find the voltage, V = Q ÷ C: V = 0.012 ÷ 0.001 = 12 V.\n3. Find the power, P = V × I: P = 12 V × 0.012 A = 0.144 W.\n4. The voltage climbs steadily, so the power climbs in a straight line. Take the triangle\'s area: E = ½ × 1 s × 0.144 W = **0.072 J**.',
    state: { view: 'area', curve: 'capP', end: 1, controls: [], readouts: ['Vc', 'P', 'area'] },
    foot: 'It matches the rule you know: ½CV² = ½ × 0.001 × 144 = 0.072 J. The values are examples.' },

  { name: 'Now you: stop at 1.5 s', mode: 'quiz', section: 6,
    task: 'Now you: the same charger stops at 1.5 s instead. How much energy does the capacitor hold?',
    state: { view: 'area', curve: 'capP', end: 1.5, ask: 'area', controls: [], readouts: ['Vc', 'P', 'area'] },
    answer: { value: 0.162, unit: 'J', decimals: 3, slips: [
      { value: 0.108, why: 'That scales 0.072 J by 1.5. But the power climbs as well as the time. So the energy grows faster than the time does.' },
      { value: 0.324, why: 'That is the power times the time, 0.216 × 1.5. The power climbs from 0, so the shape is a triangle. Take half of it.' },
      { value: 0.216, why: 'That is the power at 1.5 s, in watts. Energy is the area under the power graph. The triangle\'s area is ½ × 1.5 × 0.216.' },
      { value: 0.288, why: 'That is the energy at 2 s. Here the charger stops at 1.5 s, so the voltage only reaches 18 V. Work the triangle for 1.5 s.' },
    ] },
    hint: 'Find the voltage at 1.5 s first: Q = 0.012 × 1.5, then V = Q ÷ 0.001.',
    why: '1. Find the charge: Q = 0.012 × 1.5 = 0.018 C.\n2. Find the voltage: V = 0.018 ÷ 0.001 = 18 V.\n3. Find the power: P = 18 × 0.012 = 0.216 W.\n4. Take the area: E = ½ × 1.5 × 0.216 = **0.162 J**.\nCheck: ½CV² = ½ × 0.001 × 18² = 0.162 J.',
    foot: '1000 µF, 12 mA and 1.5 s are example values. The charger holds its current perfectly steady.' },
];
