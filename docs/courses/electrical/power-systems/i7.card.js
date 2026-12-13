// canvas: earthing
// Lesson i7, earthing systems and what the first fault does. The canvas defaults are the lesson's example values:
// a 440 V three-phase supply (254 V from each line to earth), a 0.5 Ω TN loop (508 A), a 50 Ω TT loop through the
// ground (about 5 A), and a 0.5 Ω second-fault loop in IT (440 ÷ 0.5 = 880 A) against a 63 A type C breaker that
// trips at once above 10 × 63 = 630 A. The panel's worked example is the 880 A loop; its now-you is 0.4 Ω (1100 A).
// The card's own typed question uses a 0.55 Ω loop (440 ÷ 0.55 = 800 A). Every value is an example: nothing here
// shows how any ship or boat is wired.
// Attempt 4, fixes after review: step 2 predicts before part 2 (section 1) with the current shown as ?; step 5 shows
// the second fault it asks about (section 3; part 4 has no step of its own); meters off while a second-fault current
// flows (steps 5 to 8); the VIR triangle drawn on steps 6 and 7; the unsourced resistive-fault sentence dropped.
const STEPS = [
  { name: 'Where does it go?', mode: 'explore', section: 1,
    text: 'Where does earth fault current go to get back to the source? You know three systems from BS 7671. In TN-S and TN-C-S it runs back along metal. So it is large, 508 A here, and the breaker disconnects it.\n\nSwitch to TT. Now it runs back through the soil. It is small, about 5 A. That is too little to trip the breaker, so an RCD disconnects it.',
    read: 'Where does earth fault current go to get back to the source? You know three systems from BS 7671. In TN-S and TN-C-S it runs back along metal. So it is large, 508 A here, and the breaker disconnects it.\n\nIn TT it runs back through the soil. It is small, about 5 A. That is too little to trip the breaker, so an RCD disconnects it.',
    state: { sys: 'TN-S', fault: true, controls: ['sys', 'fault'] },
    foot: 'Example values: 440 V, so 254 V from each line to earth; a 0.5 Ω loop in TN; 50 Ω through the soil in TT.' },

  { name: 'Predict: no link to earth', mode: 'quiz', section: 1,
    task: 'Now the star point has no link to earth: an [[IT system]], I for isolated. How does the L1 fault current get back?',
    options: [
      { label: 'Back through stray capacitance', right: true, why: 'There is no metal path back. So it leaks through the tiny capacitance between the healthy lines and earth.' },
      { label: 'Along a protective conductor', why: 'IT has no conductor from the frames back to the star point. The frames are earthed, but the source is not. So there is no metal way back.' },
      { label: 'Through the soil to the source', why: 'That is TT. Here the star point is not tied to earth. So the soil gives no way back to the source.' },
      { label: 'No current flows at all', why: 'A little does flow. The healthy lines are linked to earth by their stray capacitance. So a small leak flows round.' },
    ],
    why: 'No metal leads back to the star point. But AC can pass through a capacitor. So a small current leaks back through the stray capacitance of L2 and L3.',
    state: { sys: 'IT', fault: true, meters: false, ask: 'path' },
    foot: 'Each line and the earthed metal near it act like a small capacitor.' },

  { name: 'The voltages shift', mode: 'explore', section: 2,
    text: 'So nothing trips, and the supply runs on. But the voltages shift. L1 now sits at earth, 0 V. L2 and L3 are each 440 V from L1. So they now sit 440 V from earth, not 254 V.\n\nTheir insulation must stand that. Switch the fault off and on to compare.',
    read: 'So nothing trips, and the supply runs on. But the voltages shift. L1 now sits at earth, 0 V. L2 and L3 are each 440 V from L1. So they now sit 440 V from earth, not 254 V.\n\nTheir insulation must stand that.',
    state: { sys: 'IT', fault: true, insul: true, controls: ['fault'] },
    foot: '440 V is √3 times 254 V: 254 × 1.732 = 440 V.' },

  { name: 'The insulation monitor', mode: 'explore', section: 3,
    text: 'If nothing trips, how would you know? An [[insulation monitoring device]], or IMD, tells you. It checks the insulation to earth all the time. When that falls below a set value, the IMD raises the alarm.\n\nThe alarm is a call to act. Find the fault and clear it straight away.',
    state: { sys: 'IT', fault: true, controls: ['fault'] },
    foot: 'BS 7671 lets an IT system run on after a first fault if a monitor with an alarm is fitted.' },

  { name: 'A second fault', mode: 'quiz', section: 3,
    task: 'The L1 fault is still there. Now L2 faults to earth at frame 2. What happens?',
    options: [
      { label: 'A big current flows, and it trips', right: true, why: 'Both faults touch the same metalwork. So L2 and L1 are joined through metal: a short circuit between two lines.' },
      { label: 'A small leak flows, and it alarms', why: 'The first fault already joins L1 to the metalwork. The second joins L2 to it too. So L2 and L1 are joined through metal, and a big current flows.' },
      { label: 'Nothing flows: both sit at earth', why: 'That is true only for a second fault on L1 itself. L2 now sits 440 V from earth. Joining it to earth joins it to L1, so current flows.' },
    ],
    why: 'The L1 fault joins L1 to the metalwork. The L2 fault joins L2 to it too. So current flows from L2, along the metalwork, to the L1 fault, and back up L1. The line voltage drives it, so a big current flows and the breaker trips.',
    state: { sys: 'IT', fault: true, second: true, meters: false, ask: 'trip', controls: ['second'] },
    foot: 'Both faults are solid, with no resistance of their own.' },

  { name: 'Worked example: 880 A', mode: 'explore', section: 5,
    text: 'How big is the current? Use the VIR triangle and cover I. V sits over R, so divide.\n1. The loop runs L2 to L1, so V = 440 V, the line voltage.\n2. Say the loop R = 0.5 Ω. I = V ÷ R = 440 ÷ 0.5.\n3. I = **880 A**.\nA 63 A type C breaker trips at once above 10 × 63 = 630 A. 880 A is more, so it trips at once.',
    state: { sys: 'IT', fault: true, second: true, meters: false, tri: true, controls: ['second'] },
    foot: 'The 0.5 Ω loop and the 63 A type C breaker are example values.' },

  { name: 'Now you: a 0.55 Ω loop', mode: 'quiz', section: 5,
    task: 'Now you: the second-fault loop is 0.55 Ω. What current flows round it?',
    answer: { value: 800, unit: 'A', decimals: 0, slips: [
      { value: 462, why: 'That uses 254 V, one line to earth. The loop runs from L2 to L1, so the line voltage drives it: 440 V.' },
      { value: 242, why: 'That multiplies 440 by 0.55. Cover I on the triangle: V sits over R, so divide.' },
      { value: 880, why: 'That is the 0.5 Ω loop. This loop is longer, 0.55 Ω, so a little less current flows.' },
    ] },
    hint: 'Cover I on the VIR triangle: I = V ÷ R, with V the 440 V line voltage.',
    why: '1. Cover I: `I = V ÷ R`.\n2. Put in the numbers: I = 440 ÷ 0.55.\n3. I = **800 A**.\nThat is over 630 A, so the breaker still trips at once.',
    state: { sys: 'IT', fault: true, second: true, Z2: 0.55, meters: false, tri: true, ask: 'I' },
    foot: '0.55 Ω is an example loop.' },

  { name: 'A longer loop', mode: 'explore', section: 5,
    text: 'What sets the size of the current? With solid faults, only the cables and the metalwork hold it back. A longer loop passes less current.\n\nSlide the loop. Above about 0.7 Ω, the current falls under 630 A. Then this breaker no longer trips at once. Its slower overload part must clear the fault, which takes longer. So keep the loop short, as you do with Zs.',
    read: 'What sets the size of the current? With solid faults, only the cables and the metalwork hold it back. A longer loop passes less current.\n\nAbove about 0.7 Ω, the current falls under 630 A. Then this breaker no longer trips at once. Its slower overload part must clear the fault, which takes longer. So keep the loop short, as you do with Zs.',
    still: { Z2: 1 },
    state: { sys: 'IT', fault: true, second: true, meters: false, controls: ['Z2'] },
    foot: '440 ÷ 630 = 0.7 Ω, the longest loop that still trips this breaker at once.' },

  { name: 'Insulated or earthed?', mode: 'synthesise', section: 6,
    text: 'Many ship power systems are insulated. Others are earthed through a high resistance, which also keeps a first fault small. Which is better? Marine engineers have argued over it.\n\nAn insulated system keeps the supply on at a first fault. But the healthy lines sit at 440 V to earth until it is cleared. An earthed one clears the fault quickly, but that circuit loses its supply. Switch between IT and TN-S to compare.',
    read: 'Many ship power systems are insulated. Others are earthed through a high resistance, which also keeps a first fault small. Which is better? Marine engineers have argued over it.\n\nAn insulated system keeps the supply on at a first fault. But the healthy lines sit at 440 V to earth until it is cleared. An earthed one clears the fault quickly, but that circuit loses its supply.',
    state: { sys: 'IT', fault: true, meters: true, controls: ['sys'] },
    foot: 'Where feeders stay on through an earth fault, classification rules for ships can ask for line-voltage insulation.' },

  { name: 'Last one: left for a week', mode: 'quiz', section: 6,
    task: 'A first fault has put L1 to earth on this 440 V IT supply. Nobody clears it for a week. Which is true?',
    options: [
      { label: 'L2 and L3 sit at 440 V to earth', right: true, why: 'L1 sits at earth, so the healthy lines sit a full line voltage from earth. Their insulation takes that all week.' },
      { label: 'Every line sits at 254 V to earth', why: 'That was before the fault. L1 is now at earth, 0 V. L2 and L3 are 440 V from L1, so they sit 440 V from earth.' },
      { label: 'The breaker has tripped', why: 'A first fault in IT passes only a small leak. Nothing trips, and the supply runs on. The IMD alarms instead.' },
      { label: 'A second fault on L1 would trip', why: 'Both faults would sit at earth, so no current flows between them. Only a fault on another line makes a short circuit.' },
    ],
    why: 'L1 sits at earth, so L2 and L3 sit at **440 V** to earth all week. A fault on either now makes a short circuit to L1. That is why the alarm means act now.',
    state: { sys: 'IT', fault: true, ask: 'V' },
    foot: 'A 440 V IT supply, as an example, with a solid fault.' },
];
