// canvas: damping
// Lesson i8, second-order transients. The lesson's filter (the canvas defaults): a 24 V supply, a 10 mH choke and a
// 100 µF capacitor, so √(C ÷ L) = 0.1 and ζ = R ÷ 20; the resistance slider runs 1 to 60 Ω, opening on 2 Ω, on a
// 40 ms time axis. At 2 Ω (ζ = 0.1) the capacitor peaks at about 41.5 V (the canvas's peak marker, worked from the
// exact response), so the parts must be rated for the swing (NOTES-FOR-CARDS). Critical damping is never called the
// quickest to settle: only the quickest that never passes 24 V. The questions ask what the panel beside them does not
// work out: the energy at a peak (section 1), the curve at 60 Ω (section 3), ζ at 8 Ω and which change damps more
// (section 5).
const STEPS = [
  { name: 'Switch it on', mode: 'explore', section: 1,
    text: 'What happens when a coil and a capacitor share a circuit? Watch the curves draw from the moment the switch closes. The navy line is the capacitor\'s voltage. The teal line is the current.\n\nThe voltage climbs past the dashed 24 V line, then swings back below it. It keeps swinging, a little less each time. This is called [[ringing]]. Press Switch on to see it again.',
    read: 'What happens when a coil and a capacitor share a circuit? The navy line is the capacitor\'s voltage. The teal line is the current.\n\nThe voltage climbs past the dashed 24 V line, then swings back below it. It keeps swinging, a little less each time. This is called [[ringing]].',
    state: { R: 2, controls: ['play'], kind: false, readouts: [] },
    foot: 'The 24 V supply, 10 mH choke, 100 µF capacitor and 2 Ω are example values.' },

  { name: 'Energy passes back and forth', mode: 'explore', section: 1,
    text: 'Why does it go past 24 V? Both parts store energy. When the capacitor reaches 24 V, current is still flowing. A coil keeps its current going, so more charge is pushed in.\n\nThen the capacitor pushes back, and the current reverses. Move the time and watch the two bars. The energy passes back and forth, like a weight bouncing on a spring.',
    read: 'Why does it go past 24 V? Both parts store energy. When the capacitor reaches 24 V, current is still flowing. A coil keeps its current going, so more charge is pushed in.\n\nThen the capacitor pushes back, and the current reverses. The two bars show the energy passing back and forth, like a weight bouncing on a spring.',
    state: { R: 2, cursor: true, t: 1.5, controls: ['t'], kind: false, readouts: [] },
    still: { t: 1.5 },
    foot: 'The bars show the energy in each store, in millijoules: ½Li² in the coil, ½Cv² in the capacitor.' },

  { name: 'At the peak', mode: 'quiz', section: 1,
    task: 'At the first peak, the voltage stops rising for an instant. Where is the stored energy at that moment?',
    options: [
      { label: 'In the capacitor: the coil holds none', right: true, why: 'Right. At the peak no current flows for an instant, so the coil holds nothing.' },
      { label: 'In the coil: the current is biggest there', why: 'The current is biggest between a peak and a dip, not at the peak. At the peak the current has stopped. So the coil holds nothing, and the energy is in the capacitor.' },
      { label: 'Shared equally by the coil and capacitor', why: 'They hold about the same partway up, not at the peak. At the peak the current is zero, so the coil\'s share is zero. It is all in the capacitor.' },
      { label: 'Gone: the resistor turned it into heat', why: 'The resistor takes only a little on each swing. Most of the energy is still there, which is why it swings back. At the peak it sits in the capacitor.' },
    ],
    why: 'At a peak the voltage stops rising, so no current flows for that instant. A coil with no current holds no energy. So it all sits in the capacitor.',
    state: { R: 2, peak: true, kind: false, readouts: [], controls: [], ask: 'peak' },
    foot: 'Ideal parts: the capacitor leaks nothing, and the supply holds 24 V whatever current flows.' },

  { name: 'The resistor takes energy out', mode: 'explore', section: 2,
    text: 'Why does the ringing die away? The current flows through the resistor on every swing. The resistor turns some energy into heat each time. So each swing is smaller than the last.\n\nDrag R up from 2 Ω and compare with the dashed 2 Ω curve. More resistance takes out more energy each swing. The ringing dies away faster.',
    read: 'Why does the ringing die away? The current flows through the resistor on every swing. The resistor turns some energy into heat each time. So each swing is smaller than the last.\n\nHere R is 8 Ω, against the dashed 2 Ω curve. More resistance takes out more energy each swing. The ringing dies away faster.',
    state: { R: 2, ghost: 2, controls: ['R'], kind: false, readouts: [] },
    still: { R: 8 },
    foot: 'R counts the choke\'s own winding and the wiring, not just a resistor.' },

  { name: 'How fast it swings', mode: 'explore', section: 2,
    text: 'How fast does it swing? With no resistance it would swing for ever, at one frequency set by L and C. That is the series resonant frequency: `ω0 = 1 ÷ √(LC)` and `f0 = ω0 ÷ 2π`. Read ω0 as "omega nought".\n\nHere ω0 = 1 ÷ √(0.01 × 0.0001) = 1000 rad/s, so f0 is about 159 Hz. One swing at f0 takes 1 ÷ f0, about 6.28 ms. Here the first two peaks come 6.31 ms apart. Resistance slows the swing a little.',
    state: { R: 2, peak: true, period: true, kind: false, readouts: ['f0'], controls: [] },
    foot: 'ω0 is in radians per second. Dividing by 2π turns it into hertz, cycles a second.' },

  { name: 'Three ways to settle', mode: 'explore', section: 3,
    text: 'So the resistance gives three ways to settle. Drag R and watch the label.\n\n[[Underdamped]]: little resistance, so it shoots past 24 V and rings. [[Critically damped]], at 20 Ω here: just enough resistance to stop the ringing. It is the quickest rise that never passes 24 V. [[Overdamped]]: more than that, so it never rings, but it creeps up slowly.',
    read: 'So the resistance gives three ways to settle. Here R is 20 Ω, against the dashed 2 Ω curve.\n\n[[Underdamped]]: little resistance, so it shoots past 24 V and rings. [[Critically damped]], at 20 Ω here: just enough resistance to stop the ringing. It is the quickest rise that never passes 24 V. [[Overdamped]]: more than that, so it never rings, but it creeps up slowly.',
    state: { R: 20, ghost: 2, controls: ['R'], readouts: [] },
    still: { R: 20 },
    foot: 'On paper the ringing and the creep never quite finish. A real circuit settles to within what a meter can see.' },

  { name: 'Predict: 60 Ω', mode: 'quiz', section: 3,
    task: 'Now R is 60 Ω, three times the 20 Ω that just stops the ringing. Which curve will the capacitor\'s voltage follow?',
    options: [
      { label: 'A slow creep up to 24 V, never passing it', right: true, why: 'Right. 60 Ω is well past the 20 Ω that stops the ringing. So it is overdamped: no ringing, just a slow creep.' },
      { label: 'Ringing, with smaller swings than at 2 Ω', why: 'Ringing needs less resistance than the 20 Ω that stops it. At 60 Ω the resistor takes the energy out before a swing can start. So it creeps.' },
      { label: 'One swing past 24 V, then it settles', why: 'From rest, even 20 Ω rises without passing 24 V. More resistance only slows it down. So it never passes 24 V: it creeps.' },
      { label: 'A jump straight to 24 V, then flat', why: 'The capacitor fills with charge through the resistor and the coil. That takes time, so its voltage cannot jump. With this much resistance it climbs slowly.' },
    ],
    why: '60 Ω is three times the 20 Ω that just stops the ringing. So it is overdamped: no ringing, and a slower creep than at 20 Ω.',
    state: { R: 60, ghost: 20, controls: [], readouts: [], ask: 'curve' },
    foot: 'Each curve starts from rest: the capacitor empty and no current.' },

  { name: 'The rule: the damping ratio', mode: 'explore', section: 4,
    text: 'How much resistance is enough? One number tells you: the [[damping ratio]], ζ, read "zeta". It has no unit.\n\nThe rule to remember: `ζ = (R ÷ 2) × √(C ÷ L)`. Read it as: zeta equals half the resistance, times the square root of C over L. Below 1 it rings. At 1 it is critical. Above 1 it creeps.',
    state: { R: 2, rule: true, controls: ['R'], readouts: ['zeta'] },
    foot: 'ζ compares two speeds: how fast the swings die away, and how fast it would swing with no resistance.' },

  { name: 'Worked: a filter that rings', mode: 'explore', section: 5,
    text: 'Say a 24 V supply feeds a filter: a 10 mH choke and a 100 µF capacitor. The choke\'s winding and the wiring add up to 2 Ω. Does it ring at switch-on?\n1. Write the rule: ζ = (R ÷ 2) × √(C ÷ L).\n2. Put in C = 0.0001 F and L = 0.01 H: ζ = (2 ÷ 2) × √(0.0001 ÷ 0.01).\n3. Halve R, and divide inside the root: ζ = 1 × √0.01.\n4. Take the root: **ζ = 0.1**. That is well below 1, so it rings.\n\nRead the first peak off the graph: about **41.5 V**, far above the 24 V supply.',
    state: { R: 2, rule: true, peak: true, controls: [], readouts: ['zeta'] },
    foot: 'So the parts in a lightly damped filter must be rated for that peak, not just for 24 V.' },

  { name: 'Now you: 8 Ω', mode: 'quiz', section: 5,
    task: 'The same filter now has 8 Ω in the loop. What is ζ?',
    answer: { value: 0.4, unit: '', decimals: 1, slips: [
      { value: 0.8, why: 'That uses all of R: 8 × 0.1. The rule halves R first, so (8 ÷ 2) × 0.1.' },
      { value: 0.04, why: 'That skips the square root: 4 × 0.01. Take the root first: √0.01 = 0.1. Then 4 × 0.1.' },
      { value: 40, why: 'That turns C ÷ L upside down, giving √100 = 10. In ζ, C goes on top: √(0.0001 ÷ 0.01) = 0.1.' },
    ] },
    hint: 'Use ζ = (R ÷ 2) × √(C ÷ L), with C = 0.0001 F and L = 0.01 H.',
    why: '1. Write the rule: ζ = (R ÷ 2) × √(C ÷ L).\n2. Put in the numbers: ζ = (8 ÷ 2) × √(0.0001 ÷ 0.01).\n3. Halve R, and divide inside the root: ζ = 4 × √0.01.\n4. Take the root: ζ = 4 × 0.1 = **0.4**. Below 1, so it still rings.\nShortcut: for this filter √(C ÷ L) is 0.1, so ζ is just R ÷ 20.',
    state: { R: 8, rule: true, controls: [], readouts: ['zeta'], ask: 'zeta' },
    foot: '8 Ω is an example value.' },

  { name: 'Put it together', mode: 'synthesise', section: 5,
    text: 'Put it together. Drag R to change ζ. Move the time to follow the energy.\n\nAt low ζ the energy swaps back and forth many times. From ζ = 1 up, the voltage never passes 24 V.',
    read: 'Put it together. Here R is 10 Ω, so ζ is 0.5. The time line sits 3 ms after switch-on.\n\nAt low ζ the energy swaps back and forth many times. From ζ = 1 up, the voltage never passes 24 V.',
    state: { R: 10, cursor: true, t: 3, controls: ['R', 't'], readouts: ['zeta'] },
    still: { R: 10, t: 3 },
    foot: 'A real choke\'s inductance can change with its current, so a real filter only roughly follows these shapes.' },

  { name: 'Damp it more', mode: 'quiz', section: 5,
    task: 'This filter rings at switch-on. Which one change would damp it more?',
    options: [
      { label: 'Put more resistance in the loop', right: true, why: 'Right. R sits on top in ζ = (R ÷ 2) × √(C ÷ L). More R gives a bigger ζ, so it damps more.' },
      { label: 'Fit a choke with more inductance', why: 'A bigger L damps less. L sits underneath, inside the root, so ζ gets smaller. The coil holds on to its current harder.' },
      { label: 'Fit a capacitor with less capacitance', why: 'A smaller C damps less. C sits on top, inside the root, so ζ gets smaller with it.' },
      { label: 'Raise the supply voltage it runs on', why: 'The supply is not in the rule at all. A bigger supply gives a bigger swing, but ζ stays the same. So it rings just as much.' },
    ],
    why: 'Read the rule ζ = (R ÷ 2) × √(C ÷ L). R is on top, so more R gives a bigger ζ. C is on top inside the root, so a bigger C damps more too. L is underneath, so a bigger L damps less.',
    state: { R: 2, rule: true, controls: [], readouts: ['zeta'], ask: 'zeta' },
    foot: 'In ζ, C is on top. In the critical resistance, 2 × √(L ÷ C), L is on top.' },
];
