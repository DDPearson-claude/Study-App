// canvas: induction
// Lesson i5, Inductance and stored energy. The switch bench is set to the lesson's worked example: a 2 H contactor coil
// on 24 V with 48 Ω of its own, so it settles at 0.5 A and holds 0.25 J. The resistance steps by 8 Ω from 24 Ω (1 A)
// to 120 Ω (0.2 A), so 80 Ω gives 0.3 A. The trace runs 400 ms, long enough for a 4 H coil to settle.
const LESSON = {
  L: { min: 0.5, max: 4, step: 0.5, value: 2 },
  R: { min: 24, max: 120, step: 8, value: 48 },
  E: 24, tmax: 0.4,
};
const STEPS = [
  { name: 'Switch on a coil', mode: 'explore', section: 1,
    text: 'What happens inside a coil when you switch its own current on? The rising current makes a rising flux through its own turns. That induces a [[back-EMF]] that pushes against the rise, so the current climbs gradually. Once it is steady, the back-EMF is gone.',
    state: { view: 'switch', sw: 'closed', L: 2, R: 48, controls: ['sw'] },
    foot: 'The 400 ms trace is played slowly, so you can watch the current climb.' },

  { name: 'A bigger coil', mode: 'quiz', section: 1,
    task: 'That 2 H coil settled at 0.5 A, 24 V across its 48 Ω. Now a 4 H coil with the same 48 Ω: what current does it settle at?',
    options: [
      { label: '0.5 A, the same', right: true, why: 'Once the current is steady, nothing changes, so there is no back-EMF. Only the 48 Ω limits it.' },
      { label: '0.25 A, half as much', why: 'That treats inductance like extra resistance. A coil only pushes back while its current changes. Once the current is steady, only the 48 Ω limits it.' },
      { label: '1 A, twice as much', why: 'That has the bigger coil adding current of its own. A coil makes no push while its current is steady, so Ohm\'s law gives 24 ÷ 48 as before.' },
      { label: '0 A, none at all', why: 'A coil opposes a change, not the current itself. Its back-EMF dies away as the current settles, so a steady current flows, limited only by the resistance.' },
    ],
    why: 'A steady current makes no back-EMF, so only resistance limits it. Cover I in the VIR triangle: V over R, so I = 24 ÷ 48 = **0.5 A**.',
    state: { view: 'switch', sw: 'closed', L: 4, R: 48, ask: 'I0', controls: ['sw'] },
    foot: 'The coil\'s own resistance, R, is drawn inside it, in series with its inductance, L.' },

  { name: 'Inductance', mode: 'explore', section: 2,
    text: 'Why does a relay coil push back far harder than a straight cable? Its [[inductance]], L, in henries, sets how hard it opposes a change in its current. Turn L up: the current climbs more slowly. Many turns give a large L: each amp makes more flux, and every turn feels the change.',
    read: 'Why does a relay coil push back far harder than a straight cable? Its [[inductance]], L, in henries, sets how hard it opposes a change in its current. The larger L is, the more slowly the current climbs. Many turns give a large L: each amp makes more flux, and every turn feels the change.',
    state: { view: 'switch', sw: 'closed', L: 2, R: 48, controls: ['sw', 'L'] },
    foot: 'Iron is a far better path for flux than air, so each amp makes far more flux.' },

  { name: 'Energy in the field', mode: 'explore', section: 3,
    text: 'Where does the supply\'s effort go while the current builds? It pushes the current against the back-EMF, and that work is stored in the coil\'s magnetic field.\n\nThe rule: `E = ½ × L × I²`, half the inductance times the current squared, in joules.',
    state: { view: 'switch', sw: 'closed', L: 2, R: 48, controls: ['L'], readouts: ['energy'], rule: 'energy' },
    foot: 'The half is there because the current builds up from zero.' },

  { name: 'Half the current', mode: 'quiz', section: 3,
    task: 'Now a 2 H coil with 96 Ω, so only half the current flows: 0.25 A. How does the energy in its field compare with the 0.5 A coil\'s?',
    options: [
      { label: 'A quarter as much', right: true, why: 'The current is squared, so half the current gives ½ × ½, a quarter of the energy.' },
      { label: 'Half as much', why: 'That has the energy keep step with the current. In ½LI² the current is squared, so halving it leaves a quarter of the energy.' },
      { label: 'The same as before', why: 'That looks only at L, which has not changed. The energy depends on the current too, and the current has halved.' },
      { label: 'Twice as much', why: 'That follows the resistance, which doubled. Twice the resistance lets only half the current flow, and the energy goes with the current squared.' },
    ],
    why: 'In `E = ½ × L × I²`, L stays the same and I halves, so E falls to ½ × ½, **a quarter**: from 0.25 J to 0.0625 J.',
    state: { view: 'switch', sw: 'closed', L: 2, R: 96, ask: 'energy', readouts: ['energy'], controls: [], rule: 'energy' },
    foot: 'The supply stays at 24 V: only the coil\'s resistance changes.' },

  { name: 'Worked: a contactor coil', mode: 'explore', section: 4,
    text: 'Say a DC contactor coil of 2 H carries 0.5 A.\n1. Put in what you know: E = ½ × 2 × 0.5².\n2. Square the current first: E = ½ × 2 × 0.25.\n3. Halve the inductance: E = 1 × 0.25.\n4. Multiply: **E = 0.25 J**.',
    state: { view: 'switch', sw: 'closed', L: 2, R: 48, controls: ['sw'], readouts: ['energy'], rule: 'energy' },
    foot: '0.25 J is 250 mJ: each rung down the prefix ladder is × 1000.' },

  { name: 'Now you: 0.3 A', mode: 'quiz', section: 4,
    task: 'Now a 2 H coil with 80 Ω on the same 24 V, so 0.3 A flows. How much energy does its field hold?',
    answer: { value: 0.09, unit: 'J', decimals: 2, slips: [
      { value: 0.3, why: 'That leaves the current unsquared. Square it first: 0.3² = 0.09.' },
      { value: 0.18, why: 'That leaves out the half. E = ½ × L × I², so halve the 2 H.' },
      { value: 0.6, why: 'That is L × I, with no half and no square. The rule is ½ × L × I².' },
      { value: 0.25, why: 'That is the 0.5 A coil\'s energy. This one carries 0.3 A.' },
    ] },
    hint: 'E = ½ × L × I² = ½ × 2 × 0.3². Square the current first.',
    why: '1. Put in what you know: E = ½ × 2 × 0.3².\n2. Square the current: E = ½ × 2 × 0.09.\n3. Halve the inductance: E = 1 × 0.09.\n4. Multiply: **E = 0.09 J**, which is 90 mJ.',
    state: { view: 'switch', sw: 'closed', L: 2, R: 80, ask: 'energy', readouts: ['energy'], controls: [], rule: 'energy' },
    foot: 'Only the current is squared, never the inductance or the half.' },

  { name: 'Switch it off', mode: 'explore', section: 5,
    text: 'What happens when you open the switch? The current is made to fall to zero, very fast. The back-EMF is `e = L × ΔI ÷ Δt`, the inductance times how fast the current changes, so it leaps. It turns round, pushing the current on, and can spark across the contacts.',
    state: { view: 'switch', sw: 'open', L: 2, R: 48, controls: ['sw'] },
    foot: 'A small 24 V relay has been measured putting 140 V across its opening contacts.' },

  { name: 'The kickback', mode: 'quiz', section: 5,
    task: 'Say the switch stops a 2 H coil\'s 0.3 A in 2 ms. What is the average back-EMF?',
    answer: { value: 300, unit: 'V', decimals: 0, slips: [
      { value: 0.3, why: 'That leaves the time in milliseconds. Put it in seconds first: 2 ms = 0.002 s.' },
      { value: 0.0012, why: 'That multiplies by the time. The rule divides by it: the quicker the change, the bigger the kick.' },
      { value: 0.09, why: 'That is the energy in its field, ½LI², in joules. The back-EMF is L × ΔI ÷ Δt, in volts.' },
    ] },
    hint: 'e = L × ΔI ÷ Δt, with the time in seconds: 2 ms = 0.002 s.',
    why: '1. Put the time in seconds: e = 2 × 0.3 ÷ 0.002.\n2. Multiply the top: e = 0.6 ÷ 0.002.\n3. Divide: **e = 300 V**, on average, from a 24 V supply.',
    state: { view: 'switch', sw: 'open', L: 2, R: 80, ask: 'kick', controls: ['sw'] },
    foot: 'A henry is a volt-second per amp: 1 H gives 1 V while its current changes by 1 A each second.' },

  { name: 'A diode across the coil', mode: 'explore', section: 6,
    text: 'How do you stop the spike? Give the current somewhere to go. A [[flyback diode]] across the coil blocks the supply while the coil is on. At switch-off the coil\'s voltage turns round, the diode conducts, and the current dies away round the coil and diode.',
    state: { view: 'switch', sw: 'open', diode: true, L: 2, R: 48, controls: ['sw', 'diode'] },
    foot: 'The diode can cut what the switch sees to roughly 1 V over the supply, but the relay lets go later.' },

  { name: 'Put together', mode: 'synthesise', section: 6,
    text: 'The field holds `E = ½ × L × I²`, and that energy must go somewhere when the current stops. With no diode, it can escape as a spark across the contacts. With the diode, it turns to heat in the coil and diode. A bigger L holds more.',
    state: { view: 'switch', sw: 'open', diode: false, L: 2, R: 48, controls: ['sw', 'diode', 'L'], readouts: ['energy'] },
    foot: 'Never hold a coil\'s terminals while its current is switched off.' },

  { name: 'Where the energy goes', mode: 'quiz', section: 6,
    task: 'A 2 H coil with 120 Ω on 24 V carries 0.2 A, with a diode across it. Open the switch: how much energy turns to heat as its current dies away?',
    answer: { value: 0.04, unit: 'J', decimals: 2, slips: [
      { value: 0.2, why: 'That leaves the current unsquared. Square it first: 0.2² = 0.04.' },
      { value: 0.08, why: 'That leaves out the half. Halve the inductance: ½ × 2 = 1.' },
      { value: 0.4, why: 'That is L × I, with no half and no square. The rule is ½ × L × I².' },
      { value: 0, why: 'The diode does not make the energy vanish. It gives the current a path, and all the energy the field held turns to heat as the current dies away.' },
    ] },
    hint: 'All the energy the field held turns to heat: E = ½ × L × I².',
    why: 'All the energy the field held turns to heat in the coil and diode.\n1. Put in what you know: E = ½ × 2 × 0.2².\n2. Square the current: E = ½ × 2 × 0.04.\n3. Halve the inductance: E = 1 × 0.04.\n4. Multiply: **E = 0.04 J**, which is 40 mJ.',
    state: { view: 'switch', sw: 'open', diode: true, L: 2, R: 120, ask: 'energy', readouts: ['energy'], controls: ['sw', 'diode'], rule: 'energy' },
    foot: 'Without the diode, the same energy could go into a spark at the contacts.' },
];
