// canvas: network
// Lesson i6: DC fault finding. The series loop R1 = 2 Ω, R2 = 4 Ω, a switch and a joint, with both meters;
// a fault hides in a part until he finds it. The bad joint is 2 Ω.
const LESSON = {
  V: { min: 0, max: 24, step: 0.5, value: 12 },
  R1: { min: 1, max: 48, step: 1, value: 2 },
  R2: { min: 1, max: 48, step: 1, value: 4 },
  Rj: 2,
  across: ['supply', 'R1', 'R2', 'S', 'J'],
};
const STEPS = [
  { name: 'What healthy reads', mode: 'explore', section: 1,
    text: 'How do you know a reading is wrong? Know what right looks like first.\n\nMove the probes along the loop. R1 drops 4 V and R2 drops 8 V, which add up to the 12 V. The closed switch and the joint read **0 V**: next to no resistance, so next to no drop.',
    read: 'How do you know a reading is wrong? Know what right looks like first.\n\nAlong the loop, R1 drops 4 V and R2 drops 8 V, which add up to the 12 V. The closed switch and the joint read **0 V**: next to no resistance, so next to no drop.',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, switch: 'closed', joint: true, meter: 'AV', across: 'R1', nodes: true, controls: ['across'] },
    foot: 'A 12 V supply with 2 Ω and 4 Ω: example values. The switch and joint are drawn with no resistance.' },

  { name: 'A wire breaks', mode: 'quiz', section: 2,
    task: 'Say this is a 24 V control circuit, and R2 breaks open inside. What does the meter read across R2?',
    state: { net: 'series', n: 2, V: 24, R1: 2, R2: 4, switch: 'closed', joint: true, fault: 'open', at: 'R2', meter: 'AV', across: 'R2', ask: 'V2', nodes: true, controls: ['across'] },
    options: [
      { label: '24 V', right: true, why: 'Right. With no current, R1 drops nothing, so the whole supply sits across the gap.' },
      { label: '0 V', why: "No current does flow, but that only means the healthy parts drop nothing. The gap still has the supply's + side on one end and its − side on the other, so it reads the full 24 V." },
      { label: '16 V', why: "That is R2's healthy share, 24 × 4 ÷ 6. Shares only hold while current flows. With R2 open, R1 drops nothing, so all 24 V lands across the gap." },
      { label: '8 V', why: "That is R1's healthy share. With no current R1 drops nothing, so the meter across R2 reads the rest: all 24 V." },
    ],
    why: 'No current flows, so R1 drops nothing: its two ends sit at one voltage. The drops still add up to the supply, so the gap gets 24 − 0 = 24 V.',
    foot: 'A 24 V DC control circuit, as an example.' },

  { name: 'Hunt the open', mode: 'explore', section: 2,
    text: 'The rule: the open is across the part that reads all or most of the supply.\n\nHere the switch shows on, yet nothing works and the ammeter reads 0 A. Probe each part in turn until one reads the full 12 V. Then show the fault.',
    read: 'The rule: the open is across the part that reads all or most of the supply.\n\nHere the switch shows on, yet nothing works and the ammeter reads 0 A. Only the switch reads the full 12 V: its contacts are not making.',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, switch: 'closed', joint: true, fault: 'open', at: 'S', hidden: true, meter: 'AV', across: 'supply', controls: ['across', 'reveal'] },
    still: { across: 'S', reveal: true },
    foot: 'Above extra-low voltage, the volts across an open are a shock hazard.' },

  { name: 'A short across R2', mode: 'explore', section: 3,
    text: 'What if something bridges R2? A short has next to no resistance, so the meter across it reads almost nothing. The loop loses resistance, so the current rises.\n1. Add what is left: RT = 2 + 0 = 2 Ω.\n2. Cover I: I = 12 ÷ 2 = **6 A**, three times the healthy 2 A.',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, fault: 'short', at: 'R2', meter: 'AV', across: 'R2', triangle: 'VIR', cover: 'I', controls: ['across'] },
    foot: 'The supply is drawn holding 12 V. A real battery sags into a short: little but its internal resistance holds the current back.' },

  { name: 'Now you: a short on 24 V', mode: 'quiz', section: 3,
    task: 'Say the loop runs on 24 V, and R2 shorts. What current flows now?',
    state: { net: 'series', n: 2, V: 24, R1: 2, R2: 4, fault: 'short', at: 'R2', amps: true, ask: 'I', triangle: 'VIR', cover: 'I', controls: [] },
    answer: { value: 12, unit: 'A', decimals: 0, slips: [
      { value: 4, why: "That is the healthy current, 24 ÷ 6. The short takes R2 out of the loop, so only R1's 2 Ω holds the current back." },
      { value: 6, why: "That is the 12 V loop's figure. On 24 V, twice the push through the same 2 Ω gives twice the current." },
      { value: 0, why: 'A short does not stop the current: it gives it an easier way round. With less resistance in the loop, more current flows.' },
      { value: 48, why: 'That multiplies 24 by 2. Cover I in the triangle: V sits over R, so divide: 24 ÷ 2.' },
    ] },
    hint: 'Add what is left in the loop, then cover I: I = 24 ÷ (2 + 0).',
    why: '1. Add what is left: RT = 2 + 0 = 2 Ω.\n2. Cover I: I = 24 ÷ 2.\n3. Divide: I = 12 A.\nThat is three times the healthy 4 A.',
    foot: 'A 24 V DC control circuit, as an example. The supply is drawn holding its voltage.' },

  { name: 'A joint that hides', mode: 'explore', section: 4,
    text: "Why would a load run dim when the circuit passed its continuity test? A loose or corroded joint adds resistance in series. A tester's small current can miss it, but on load it takes its share of the supply.\n\nProbe the joint: a sound one reads close to 0 V. Then show the fault.",
    read: "Why would a load run dim when the circuit passed its continuity test? A loose or corroded joint adds resistance in series. A tester's small current can miss it, but on load it takes its share of the supply.\n\nHere the joint reads 3 V, where a sound one reads close to 0 V.",
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, switch: 'closed', joint: true, fault: 'hrj', hidden: true, meter: 'AV', across: 'R2', controls: ['across', 'reveal'] },
    still: { across: 'J', reveal: true },
    foot: 'Say the bad joint is 2 Ω: an example value.' },

  { name: 'Now you: the joint on 24 V', mode: 'quiz', section: 4,
    task: 'Say the loop runs on 24 V, with the joint gone bad at 2 Ω. What does R2 drop now?',
    state: { net: 'series', n: 2, V: 24, R1: 2, R2: 4, joint: true, fault: 'hrj', meter: 'V', across: 'R2', ask: 'V2', triangle: 'VIR', cover: 'I', controls: [] },
    answer: { value: 12, unit: 'V', decimals: 0, slips: [
      { value: 16, why: "That is R2's healthy share, 24 × 4 ÷ 6. The joint adds 2 Ω to the loop, so less current flows and R2 drops less." },
      { value: 6, why: "That is the 12 V loop's figure. On 24 V the current doubles to 3 A, so R2 drops 3 × 4 = 12 V." },
      { value: 24, why: 'That is the whole supply. R1 and the joint take their shares too: the drops add up to 24 V.' },
    ] },
    hint: 'Add the joint in: RT = 2 + 4 + 2 = 8 Ω. Cover I for the current, then V = IR for R2.',
    why: '1. Add the joint in: RT = 2 + 4 + 2 = 8 Ω.\n2. Cover I: I = 24 ÷ 8 = 3 A.\n3. Cover V for R2: V2 = 3 × 4 = 12 V.\nHealthy, R2 would drop 16 V. The joint took 3 × 2 = 6 V of it.',
    foot: 'The bad joint is the example 2 Ω. The supply is drawn holding 24 V.' },

  { name: 'The parallel catch', mode: 'explore', section: 5,
    text: 'One catch. In a parallel group every branch sits across the same two rails, so an open branch reads the same voltage as the one beside it.\n\nProbe each branch: both read 12 V. Only the current gives it away: R2 carries nothing, so the total is R1\'s alone.',
    read: 'One catch. In a parallel group every branch sits across the same two rails, so an open branch reads the same voltage as the one beside it.\n\nBoth branches read 12 V. Only the current gives it away: R2 carries nothing, so the total is R1\'s alone.',
    state: { net: 'parallel', n: 2, V: 12, R1: 2, R2: 4, fault: 'open', at: 'R2', hidden: true, meter: 'AV', across: 'R1', amps: true, controls: ['across', 'reveal'] },
    still: { across: 'R2', reveal: true },
    foot: 'With the group straight across the supply, only its current and the total change.' },

  { name: 'Find it in steps', mode: 'synthesise', section: 5,
    text: 'Where do you start? Prove your meter on a known supply. Then switch on: a drop shows only while current flows.\n1. Read the supply on load.\n2. Predict each healthy reading.\n3. Probe each part in turn, or half the circuit first.\n4. Read the pattern. The full supply: an open. Almost none, with the current up: a short. A clear drop at a joint: high resistance.\n5. Prove the meter again.',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, switch: 'closed', joint: true, fault: 'short', at: 'R1', hidden: true, meter: 'AV', across: 'supply', controls: ['across', 'reveal'] },
    still: { across: 'R1', reveal: true },
    foot: 'Fused leads and guarded probes, even at 24 V. Isolate before you repair, then test again on load.' },

  { name: 'Off, it reads 0 V', mode: 'quiz', section: 5,
    task: 'The circuit is switched off. Across the joint the meter reads 0 V. Is the joint sound?',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, switch: 'open', joint: true, fault: 'hrj', hidden: true, meter: 'AV', across: 'J', ask: 'fault', controls: ['switch', 'across'] },
    options: [
      { label: "Can't tell: switch on and read it on load", right: true, why: 'Right. A drop shows only while current flows. Switched on, a bad joint shows its volts.' },
      { label: 'Yes: it reads 0 V, like a sound joint', why: 'A sound joint reads 0 V while current flows through it. With the circuit off no current flows, so even a bad joint drops nothing.' },
      { label: 'No: 0 V across it means it has shorted', why: 'A short reads almost nothing while the current rises round it. Here no current flows at all, so every part reads 0 V, sound or not.' },
      { label: 'Yes: a bad joint would read the full 12 V', why: 'The full supply marks an open, not a high resistance. A poor joint takes only its share, and only while current flows. Switched off, the 12 V sits across the open switch.' },
    ],
    why: 'A drop needs current. Switched off, I = 0, so every part reads 0 V, sound or not. On, this joint reads 3 V. A faulty meter reads 0 V too: prove it before and after.',
    foot: 'Fused leads and guarded probes, even at 24 V.' },
];
