// canvas: acnet
// Lesson i7, the same methods on AC. The lesson's own network (the canvas defaults): a 24 V, 50 Hz supply feeding
// 30 Ω along the top and a capacitor of −j40 Ω down to the return, A and B across the capacitor; the load slider
// runs 0 to 100 Ω, opening on 22.8 Ω. Zth is found by product over sum first, on the 'zth' stage (the supply drawn as
// a link), with Vth ÷ IN on the short stage as the check (NOTES-FOR-CARDS). The questions ask what the panel beside them does not work out: the impedance's size
// (section 1), the resistor's voltage (section 3), a coil load of 28.8 + j14.4 Ω and the 60 Hz question (section 6).
const STEPS = [
  { name: 'The DC methods still work', mode: 'explore', section: 1,
    text: 'Do Kirchhoff\'s laws still hold when the current keeps reversing? Yes, at every instant. So mesh, nodal, superposition and Thevenin all work on AC. The new part is the sums: every number has an angle as well as a size.\n\nTap Equivalent to see where this lesson ends up. Then drag the load and watch the current arrow.',
    read: 'Do Kirchhoff\'s laws still hold when the current keeps reversing? Yes, at every instant. So mesh, nodal, superposition and Thevenin all work on AC. The new part is the sums: every number has an angle as well as a size.\n\nThis is where the lesson ends up. The network becomes one source behind one impedance, with a load across A and B.',
    state: { stage: 'network', controls: ['stage', 'RL'], stages: ['network', 'equiv'], work: 0 },
    still: { stage: 'equiv' },
    foot: 'The 24 V, 50 Hz supply, 30 Ω and capacitor are example values, picked to keep the sums tidy.' },

  { name: 'How long is the arrow?', mode: 'quiz', section: 1,
    task: 'Phasors add tip to tail, and series impedances do too. The resistor\'s arrow is 30 Ω across. The capacitor\'s is 40 Ω straight down. How long is the whole arrow, the impedance\'s size?',
    answer: { value: 50, unit: 'Ω', decimals: 0, slips: [
      { value: 70, why: 'That adds the sizes as plain numbers. The two arrows are at right angles, so they add tip to tail. The whole arrow is the slope of a right-angled triangle.' },
      { value: 10, why: 'That takes 30 from 40. The arrows are at right angles, not in one line. So use Pythagoras: √(30² + 40²).' },
      { value: 2500, why: 'That is 30² + 40², before the square root. Take the root to get back to ohms.' },
    ] },
    hint: 'The two arrows are at right angles. Use Pythagoras: √(30² + 40²).',
    why: '1. The arrows are at right angles, so use Pythagoras: Z = √(30² + 40²).\n2. Square them: Z = √(900 + 1600).\n3. Add: Z = √2500.\n4. Take the root: Z = **50 Ω**. It is a 3-4-5 triangle, ten times over.',
    state: { stage: 'Z', ask: 'Zmag', work: 0 },
    foot: 'A capacitor\'s reactance is drawn pointing down. A coil\'s points up.' },

  { name: 'Two ways to write one arrow', mode: 'explore', section: 2,
    text: 'How do you write an arrow as a number? There are two ways.\n\n[[Rectangular form]] says how far across and how far down: 30 − j40 Ω. Read it as "30 ohms across, 40 ohms down". The j marks the upright part, and minus means down.\n\n[[Polar form]] gives the length and the angle: 50∠−53.13° Ω. Read the ∠ as "at an angle of". Pythagoras gives the size, and TOA the angle.',
    state: { stage: 'Z' },
    foot: 'Set the calculator to degrees before you use tan⁻¹.' },

  { name: 'Which form for which sum', mode: 'explore', section: 3,
    text: 'Which form suits which sum? The rule to remember: **add in rectangular, multiply and divide in polar**. To multiply, multiply the sizes and add the angles. To divide, divide the sizes and take away the angles.\n\n1. Cover I on the VIR triangle, with Z in R\'s place: I = 24∠0° ÷ 50∠−53.13°.\n2. Divide the sizes, take away the angles: I = (24 ÷ 50)∠(0° − (−53.13°)).\n3. So the current is I = **0.48∠53.13° A**. It leads, as CIVIL says.',
    state: { stage: 'V', currentOnly: true, work: 1 },
    foot: 'A coil\'s impedance angle is positive, so its current lags. A capacitor\'s is negative, so its current leads.' },

  { name: 'Now you: multiply', mode: 'quiz', section: 3,
    task: 'A and B are open, so this current, 0.48∠53.13° A, flows through the 30 Ω resistor. What is the size of the resistor\'s voltage?',
    answer: { value: 14.4, unit: 'V', decimals: 1, slips: [
      { value: 62.5, why: 'That divides 30 by 0.48. Cover V on the VIR triangle: I and R sit side by side, so multiply.' },
      { value: 0.016, why: 'That divides 0.48 by 30. Cover V on the VIR triangle: I and R sit side by side, so multiply them.' },
      { value: 24, why: 'That is the whole supply. The resistor gets only its share: the current times its own 30 Ω.' },
      { value: 19.2, why: 'That is the capacitor\'s voltage, the other arrow. The resistor\'s voltage is the current times the resistor\'s 30 Ω.' },
    ] },
    hint: 'Cover V on the VIR triangle: V = I × R. Multiply the sizes.',
    why: '1. Cover V on the VIR triangle: V = I × R.\n2. Put in the phasors: V = 0.48∠53.13° × 30∠0°.\n3. Multiply the sizes, add the angles: V = (0.48 × 30)∠(53.13° + 0°).\n4. So the resistor\'s voltage is **14.4∠53.13° V**, in step with the current.',
    state: { stage: 'V', ask: 'VR', work: 1 },
    foot: 'A resistor has no reactance, so its angle is 0°.' },

  { name: 'Sketch it, then find Vth', mode: 'explore', section: 4,
    text: 'What voltage sits across A and B with nothing connected? That is Vth, the Thevenin voltage. Sketch it first. CIVIL: in a C, I leads V. So the capacitor\'s voltage is 90° behind the current. Expect under 24 V, behind the supply.\n1. Divide for the current: I = 0.48∠53.13° A.\n2. Multiply by the capacitor: Vth = 0.48∠53.13° × 40∠−90°.\n3. Multiply the sizes, add the angles: Vth = (0.48 × 40)∠(53.13° − 90°).\n4. So Vth = **19.2∠−36.87° V**, behind the supply.',
    state: { stage: 'V' },
    foot: 'Meters read 14.4 V and 19.2 V here. They are out of step, so they do not add to 24 V.' },

  { name: 'Zth by product over sum', mode: 'explore', section: 5,
    text: 'What impedance would a load see between A and B? That is Zth, read "Z Thevenin". To find it, swap the supply for a plain link. Then the 30 Ω and the capacitor sit side by side, so use product over sum.\n1. Write the rule: Zth = (30∠0° × 40∠−90°) ÷ (30 − j40).\n2. Multiply the top in polar: Zth = 1200∠−90° ÷ (30 − j40).\n3. The bottom is the slope you found: Zth = 1200∠−90° ÷ 50∠−53.13°.\n4. Divide the sizes, take away the angles: Zth = **24∠−36.87° Ω**.',
    state: { stage: 'zth' },
    foot: 'Swapping a voltage source for a link is called killing it. A current source becomes an open gap.' },

  { name: 'Check it: short A to B', mode: 'explore', section: 5,
    text: 'Check it another way. Short A to B with a link. That bypasses the capacitor, so only the 30 Ω holds the current back.\n1. Short-circuit current: IN = 24 ÷ 30 = 0.8∠0° A. This is the Norton current.\n2. Cover R on the VIR triangle, with Z in R\'s place: Zth = Vth ÷ IN.\n3. Zth = 19.2∠−36.87° ÷ 0.8∠0° = **24∠−36.87° Ω**. The same.\n\nIn rectangular, ready to add a load, it is **19.2 − j14.4 Ω**.',
    state: { stage: 'short' },
    foot: 'Back to rectangular by CAH and SOH: 24 × cos 36.87° = 19.2 and 24 × sin 36.87° = 14.4.' },

  { name: 'Connect a load', mode: 'explore', section: 6,
    text: 'Now the network is one source behind one impedance: Vth behind Zth. Each load takes one addition and one division. Say the load is 22.8 Ω.\n1. Add in rectangular: Z = 19.2 − j14.4 + 22.8 = 42 − j14.4 Ω.\n2. Turn it to polar: Z = 44.4∠−18.92° Ω.\n3. Divide: I = 19.2∠−36.87° ÷ 44.4∠−18.92° = **0.432∠−17.95° A**.\n\nDrag the load resistance up. The current shrinks, and its arrow swings round towards Vth. More load resistance makes Zth\'s 14.4 Ω of reactance matter less.',
    read: 'Now the network is one source behind one impedance: Vth behind Zth. Each load takes one addition and one division. Say the load is 22.8 Ω.\n1. Add in rectangular: Z = 19.2 − j14.4 + 22.8 = 42 − j14.4 Ω.\n2. Turn it to polar: Z = 44.4∠−18.92° Ω.\n3. Divide: I = 19.2∠−36.87° ÷ 44.4∠−18.92° = **0.432∠−17.95° A**.\n\nMore load resistance makes the current shrink and swing round towards Vth. Zth\'s 14.4 Ω of reactance then matters less.',
    state: { stage: 'equiv', RL: 22.8, controls: ['RL'] },
    still: { RL: 22.8 },
    foot: 'At 0 Ω the load is a short, and the current is IN again: 0.8 A.' },

  { name: 'Now you: a coil load', mode: 'quiz', section: 6,
    task: 'Swap the load for a coil of 28.8 + j14.4 Ω. What size of current flows now?',
    answer: { value: 0.4, unit: 'A', decimals: 2, slips: [
      { value: 0.5, why: 'That divides the supply\'s 24 V by 48 Ω. The load sees the equivalent\'s own voltage, Vth, which is 19.2 V.' },
      { value: 0.38, why: 'That leaves out the coil\'s j14.4. Add both parts of the load: its +j14.4 cancels Zth\'s −j14.4.' },
      { value: 0.34, why: 'That adds the sizes, 24 Ω and 32.2 Ω, as plain numbers. Impedances add in rectangular: across parts, then upright parts.' },
    ] },
    hint: 'Add in rectangular first: 19.2 − j14.4 + 28.8 + j14.4. Then divide Vth by it.',
    why: '1. Add in rectangular: Z = 19.2 − j14.4 + 28.8 + j14.4.\n2. The j parts cancel: Z = 48∠0° Ω.\n3. Divide: I = 19.2∠−36.87° ÷ 48∠0°.\n4. Divide the sizes, take away the angles: I = **0.4∠−36.87° A**, in step with Vth.',
    state: { stage: 'equiv', RL: 28.8, loadX: 14.4, ask: 'I' },
    foot: 'The coil\'s 28.8 Ω and 14.4 Ω are example values.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. Tap through the stages in order. Impedance: the parts as one arrow. Open: find Vth. Zth: product over sum. Short: check it. Equivalent: add a load and drag it.\n\nEvery arrow comes from two moves: add in rectangular, multiply and divide in polar.',
    read: 'Put it together. The parts become one arrow. Open A and B for Vth. Take the supply out for Zth, and short A and B to check it. Then add a load to the equivalent.\n\nEvery arrow comes from two moves: add in rectangular, multiply and divide in polar.',
    state: { stage: 'network', RL: 22.8, controls: ['stage', 'RL'] },
    still: { stage: 'equiv' },
    foot: 'Real phasors turn at the supply frequency. The diagram freezes them at one instant.' },

  { name: 'On 60 Hz?', mode: 'quiz', section: 6,
    task: 'Say the same parts run on 60 Hz, as on many ships. Does this Thevenin equivalent still hold?',
    options: [
      { label: 'No: the capacitor\'s reactance changes', right: true, why: 'Right. Reactance changes with frequency, so the −j40 Ω changes. Vth and Zth both change with it.' },
      { label: 'Yes: the resistor\'s 30 Ω has not changed', why: 'The resistor is the same, but the capacitor is not. Its reactance depends on the frequency. So the slope, Vth and Zth all change.' },
      { label: 'Yes, but scale the current by 60 ÷ 50', why: 'Nothing scales that simply. The capacitor\'s reactance changes, and that changes the size and the angle of every arrow. Work it out again.' },
      { label: 'Partly: Vth changes, but Zth stays put', why: 'Zth is built from the capacitor too: the 30 Ω and the capacitor side by side. When its reactance changes, Zth changes as well.' },
    ],
    why: 'An AC answer holds at one frequency only. A new frequency changes every reactance, so Vth and Zth change too.',
    state: { stage: 'equiv', RL: 22.8, ask: 'equiv' },
    foot: 'The UK grid runs at 50 Hz. Many ships run at 60 Hz.' },
];
