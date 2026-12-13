// canvas: switching
// Lesson i5, differential equations for switching transients. The lesson's circuits (the canvas defaults): 10 kΩ feeding
// 100 µF from 12 V, so τ = RC = 1 s; the same capacitor emptying; a 2 H contactor coil with 48 Ω on 24 V (τ about 42 ms,
// heading for 0.5 A); and the filter, 24 V DC, 10 mH and 100 µF, with a resistance slider from 1 Ω to 60 Ω. The simplest
// reading first: τ for one store, ζ = α ÷ ω0 for two. The questions ask what the panel beside them does not work out:
// the slope at 1 s (part 1), the voltage after 2 s (part 2), the emptying voltage after 0.5 s (part 3), the roots at
// 60 Ω (part 5) and the ringing frequency at 10 Ω (part 6). No slider that could show a question's answer comes before
// it: the resistance slider first appears on the worked example, after the 60 Ω question, and the 10 Ω question asks in
// hertz, which the canvas never shows. Readouts that would show the next question's figure are off on the steps before it.
const STEPS = [
  { name: 'The circuit\'s own rule', mode: 'explore', section: 1,
    text: 'What rule does a charging capacitor follow? The gap still left to 12 V sits across the resistor. So the gap sets the current that fills the capacitor. A big gap means a fast climb.\n\nThe rule: `dv/dt = (V − v) ÷ τ`. Read dv/dt as "how fast v climbs". V is the 12 V supply, v the capacitor\'s voltage, and τ the time constant, RC. Slide the dot. The straight line through it is the tangent, the curve\'s slope there. Kept up for one τ, that slope climbs the whole gap. So the tangent always meets 12 V one τ later. An equation about a value\'s own rate of change is a [[differential equation]].',
    read: 'What rule does a charging capacitor follow? The gap still left to 12 V sits across the resistor. So the gap sets the current that fills the capacitor. A big gap means a fast climb.\n\nThe rule: `dv/dt = (V − v) ÷ τ`. Read dv/dt as "how fast v climbs". V is the 12 V supply, v the capacitor\'s voltage, and τ the time constant, RC. The straight line through the dot is the tangent, the curve\'s slope there. Kept up for one τ, that slope climbs the whole gap. So the tangent always meets 12 V one τ later. An equation about a value\'s own rate of change is a [[differential equation]].',
    state: { view: 'first', sw: 'charge', t: 0, controls: ['t'], readouts: ['gap', 'slope'] },
    still: { tc: 0.6 },
    foot: 'Example values: 10 kΩ feeding 100 µF from 12 V, so τ = RC = 1 s.' },

  { name: 'How fast at 1 s?', mode: 'quiz', section: 1,
    task: 'At 1 s the voltage is 7.6 V, and τ is 1 s. How fast is it climbing there?',
    options: [
      { label: '4.4 V per second', right: true, why: 'Right. The gap still left is 12 − 7.6 = 4.4 V. Divided by τ, 1 s, that is 4.4 V per second.' },
      { label: '7.6 V per second', why: 'That uses the voltage it has already reached. The climb is set by the gap still left, not by how far it has come. The gap is 12 − 7.6 = 4.4 V, so 4.4 V per second.' },
      { label: '12 V per second', why: 'That is the slope at the very start, when the gap was the whole 12 V. By 1 s the gap has shrunk to 4.4 V. So the climb has slowed to 4.4 V per second.' },
      { label: '2.4 V per second', why: 'That shares 12 V evenly over the 5 s on the graph. But the climb is not steady: it follows the gap. At 1 s the gap is 4.4 V, so 4.4 V per second.' },
    ],
    why: '1. Find the gap: 12 − 7.6 = 4.4 V.\n2. Divide by τ: 4.4 ÷ 1 = **4.4 V per second**.',
    state: { view: 'first', sw: 'charge', t: 1, tangent: false, ask: 'slope', controls: [], readouts: ['v', 'gap', 'slope'] },
    foot: 'Ideal parts: the capacitor leaks nothing, and the supply holds 12 V whatever current flows.' },

  { name: 'Its answer: a dying exponential', mode: 'explore', section: 2,
    text: 'What curve climbs at a rate set by the gap? As v rises, the gap shrinks, so the climb slows. The gap shrinks just as fast as v climbs. So the gap shrinks in step with its own size. A curve that does that is a dying exponential. The dashed curve is the gap itself, dying away.\n\nThe rule to remember:\n`v = V × (1 − e^(−t/τ))`\nRead it as: v equals V times one minus e to the minus t over τ. e is a fixed number, about 2.718. The e^(−t/τ) part is the gap, as a share of V. After one τ, v has gone 63.2% of the way.',
    state: { view: 'first', sw: 'charge', t: 1.5, marks: true, gapcurve: true, controls: ['t'], readouts: [] },
    foot: 'On paper it never quite arrives. After five τ the gap is under 1%, and a meter will usually read it as settled.' },

  { name: 'Now you: after 2 s', mode: 'quiz', section: 2,
    task: 'Use the rule. What is the capacitor\'s voltage 2 s after switch-on?',
    answer: { value: 10.4, unit: 'V', decimals: 1, slips: [
      { value: 7.6, why: 'That is the voltage after one τ, 1 s. Here t is 2 s, so put e^(−2) into the rule.' },
      { value: 1.6, why: 'That is the gap still left: 12 × e^(−2). The voltage is 12 V minus that gap, so 12 × (1 − 0.135).' },
      { value: 15.2, why: 'That doubles the 7.6 V from 1 s. The climb slows as the gap shrinks, so it cannot double. And it can never pass 12 V.' },
    ] },
    hint: 'Put t = 2 s and τ = 1 s into v = 12 × (1 − e^(−t/τ)). e^(−2) is about 0.135.',
    why: '1. Write the rule: v = 12 × (1 − e^(−t/τ)).\n2. Put in t = 2 s and τ = 1 s: v = 12 × (1 − e^(−2)).\n3. Find e^(−2): v = 12 × (1 − 0.135).\n4. Take it from 1: v = 12 × 0.865.\n5. Multiply: v = **10.4 V**.',
    state: { view: 'first', sw: 'charge', t: 2, ask: 'v', controls: [], readouts: ['v'] },
    foot: 'Work out −t ÷ τ first, then use your calculator\'s eˣ key.' },

  { name: 'Emptying', mode: 'explore', section: 3,
    text: 'What if the full capacitor empties through the resistor? It heads for 0 V. Now the gap is v itself, so the fall slows as v falls.\n\nThe rule: `v = V0 × e^(−t/τ)`. Read V0 as "V nought", the voltage it started from. After one τ it has lost 63.2%, so 36.8% is left.',
    state: { view: 'first', sw: 'discharge', t: 2, marks: true, controls: ['t'], readouts: [] },
    foot: 'A bleeder empties a capacitor like this. Wait five τ, then prove it dead with a meter: a bleeder can fail.' },

  { name: 'Now you: emptying', mode: 'quiz', section: 3,
    task: 'The capacitor starts at 12 V and empties through the 10 kΩ. What is its voltage after 0.5 s?',
    answer: { value: 7.3, unit: 'V', decimals: 1, slips: [
      { value: 4.7, why: 'That is the charging curve at 0.5 s, 12 × (1 − e^(−0.5)). Emptying keeps only the dying part: v = 12 × e^(−0.5).' },
      { value: 6, why: 'That keeps the starting slope, 12 V per second, for the whole 0.5 s. But the fall slows as v drops. So it loses less, and 7.3 V is left.' },
      { value: 4.4, why: 'That is what is left after one τ, 1 s. Here t is only 0.5 s, so put e^(−0.5) into the rule.' },
    ] },
    hint: 'Put t = 0.5 s and τ = 1 s into v = 12 × e^(−t/τ). e^(−0.5) is about 0.607.',
    why: '1. Write the rule: v = V0 × e^(−t/τ).\n2. Put in the numbers: v = 12 × e^(−0.5 ÷ 1).\n3. Find e^(−0.5): v = 12 × 0.607.\n4. Multiply: v = **7.3 V**.',
    state: { view: 'first', sw: 'discharge', t: 0.5, marks: true, ask: 'v', controls: [], readouts: ['v'] },
    foot: 'Keep t and τ in the same unit: both seconds, or both milliseconds.' },

  { name: 'A coil follows the same rule', mode: 'explore', section: 3,
    text: 'What does a coil\'s current do at switch-on? The coil\'s voltage sets how fast its current climbs. That voltage is what the resistor leaves of the supply. It shrinks as the current grows. So the current climbs at a rate set by the gap to V ÷ R, its final value.\n\nSame equation, same curve:\n`i = (V ÷ R) × (1 − e^(−t/τ))`\nFor a coil, `τ = L ÷ R`. A bigger L slows the rise. A bigger R speeds it up. Slide the dot: the tangent still meets the end one τ later.',
    read: 'What does a coil\'s current do at switch-on? The coil\'s voltage sets how fast its current climbs. That voltage is what the resistor leaves of the supply. It shrinks as the current grows. So the current climbs at a rate set by the gap to V ÷ R, its final value.\n\nSame equation, same curve:\n`i = (V ÷ R) × (1 − e^(−t/τ))`\nFor a coil, `τ = L ÷ R`. A bigger L slows the rise. A bigger R speeds it up. The tangent still meets the end one τ later.',
    state: { view: 'first', sw: 'coil', t: 20, marks: true, controls: ['t'], readouts: ['v'] },
    foot: 'Example values: a 2 H contactor coil with 48 Ω, on 24 V DC.' },

  { name: 'Two stores: a second-order equation', mode: 'explore', section: 4,
    text: 'What changes when a coil joins the capacitor? The coil\'s voltage follows how fast the current changes. The current follows how fast v changes. So a rate of change of a rate of change appears, d²v/dt², read "d two v by d t squared":\n`V = LC × d²v/dt² + RC × dv/dt + v`\nOnce settled, v = V. So the gap left over obeys this with 0 for V.\n1. Try a gap shaped like `e^(st)`, where s is a number to find.\n2. Each rate of change multiplies it by s. Divide out e^(st), never zero: `LC × s² + RC × s + 1 = 0`. Its two roots are the dots on the plane.',
    state: { view: 'rlc', R: 2, controls: [], readouts: [] },
    foot: 'Example values: 24 V DC, a 10 mH choke, 100 µF and 2 Ω. Each curve starts from rest.' },

  { name: 'The roots decide the swing', mode: 'explore', section: 5,
    text: 'Where do the three ways to settle come from: swing, creep, or the fastest settle with no swing? The roots:\n`s = −α ± √(α² − ω0²)`\nHere α, read "alpha", is `R ÷ 2L`. ω0, read "omega nought", is `1 ÷ √(LC)`.\n\nAt 2 Ω, α is below ω0, so α² − ω0² is a minus number. Its root is a j number. A j in the power of e makes a sine, so it swings. When α equals ω0, the roots meet. Above that, they are plain negative numbers, and it creeps. So the [[damping ratio]], `ζ = α ÷ ω0`, read "zeta", decides the shape.',
    state: { view: 'rlc', R: 2, controls: [], readouts: ['zeta', 'alpha', 'w0'] },
    foot: 'The plane is drawn to a rough scale, so all the roots fit.' },

  { name: 'Where are the roots at 60 Ω?', mode: 'quiz', section: 5,
    task: 'At 60 Ω, α = 3000 per second and ω0 = 1000 rad/s. Where do the roots sit?',
    options: [
      { label: '−172 and −5828', right: true, why: 'Right. α² − ω0² = 8,000,000, whose root is 2828. So s = −3000 ± 2828: two plain negative numbers, and it creeps.' },
      { label: '−1000 and −5000', why: 'That takes the root of each part on its own: 3000 − 1000 = 2000. A root does not split like that. √(9,000,000 − 1,000,000) = √8,000,000 = 2828, so s = −3000 ± 2828.' },
      { label: '−1000, twice', why: 'That is the critical case, where α equals ω0 and nothing is left under the root. Here α is 3000, three times ω0. So the roots split apart: −3000 ± 2828.' },
    ],
    why: '1. Take away the squares: α² − ω0² = 9,000,000 − 1,000,000 = 8,000,000.\n2. Take the root: √8,000,000 = 2828.\n3. Put it in: s = −3000 ± 2828 = **−172 and −5828**.\nTwo plain negative roots, so it creeps.',
    state: { view: 'rlc', R: 60, ask: 'roots', controls: [], readouts: [] },
    foot: 'Here α = R ÷ 2L = 60 ÷ 0.02. ω0 depends only on L and C, so it is unchanged.' },

  { name: 'Worked: the filter that rings', mode: 'synthesise', section: 6,
    text: 'Does the filter ring at 2 Ω, and how fast? L is 0.01 H and C is 0.0001 F.\n1. Find α = R ÷ 2L = 2 ÷ 0.02 = 100 per second.\n2. Find ω0 = 1 ÷ √(LC) = 1 ÷ √(0.01 × 0.0001) = 1000 rad/s.\n3. Find ζ = α ÷ ω0 = 100 ÷ 1000 = 0.1. Below 1, so it swings.\n4. Find the swing speed, the j part of the roots: √(1,000,000 − 10,000) = **995 rad/s**.\nThe dashed envelope dies away as e^(−αt). Drag R and watch the roots meet, then split.',
    read: 'Does the filter ring at 2 Ω, and how fast? L is 0.01 H and C is 0.0001 F.\n1. Find α = R ÷ 2L = 2 ÷ 0.02 = 100 per second.\n2. Find ω0 = 1 ÷ √(LC) = 1 ÷ √(0.01 × 0.0001) = 1000 rad/s.\n3. Find ζ = α ÷ ω0 = 100 ÷ 1000 = 0.1. Below 1, so it swings.\n4. Find the swing speed, the j part of the roots: √(1,000,000 − 10,000) = **995 rad/s**.\nThe dashed envelope dies away as e^(−αt). As R rises, the roots meet, then split.',
    state: { view: 'rlc', R: 2, envelope: true, controls: ['R'], readouts: ['zeta', 'alpha', 'w0', 'wd'] },
    foot: 'It rings at 995 ÷ 2π, about 158 Hz. That is just under f0, about 159 Hz, its ring with no resistance.' },

  { name: 'Now you: 10 Ω', mode: 'quiz', section: 6,
    task: 'The same filter now has 10 Ω. About what frequency does it ring at, in hertz?',
    answer: { value: 138, unit: 'Hz', decimals: 0, slips: [
      { value: 159, why: 'That is f0, how fast it would ring with no resistance. Resistance slows the swing. Work out √(ω0² − α²) first.' },
      { value: 866, why: 'That is the swing speed in rad/s. Divide by 2π, about 6.28, to turn it into hertz.' },
      { value: 158, why: 'That is the ringing at 2 Ω. At 10 Ω, α is 500, so the swing is slower.' },
      { value: 80, why: 'That divides α by 2π. α sets how fast the swing dies, not how fast it swings. Use √(ω0² − α²).' },
    ] },
    hint: 'Find α = R ÷ 2L. Then the swing speed √(ω0² − α²). Then divide by 2π.',
    why: '1. Find α: α = 10 ÷ 0.02 = 500 per second.\n2. Find the swing speed: √(1,000,000 − 250,000) = √750,000 = 866 rad/s.\n3. Divide by 2π: 866 ÷ 6.28 = **138 Hz**, about.\nζ = 500 ÷ 1000 = 0.5, so it still swings, well under f0.',
    state: { view: 'rlc', R: 10, ask: 'wd', plane: false, controls: [], readouts: ['wd'] },
    foot: '10 Ω is an example value. ω0 stays 1000 rad/s, as L and C have not changed.' },
];
