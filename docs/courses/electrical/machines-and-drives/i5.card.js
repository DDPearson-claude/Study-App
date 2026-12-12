// canvas: dc
// Lesson i5, DC machines: the canvas's example motor is the lesson's (220 V, Ra = 1 Ω, 2 A at no load, 20 A at full
// load), so no LESSON is needed. The panel works full load (E = 200 V), the start (220 A, 11 times full load) and a
// 2 A "now you" (218 V), and the speed at full load (200 ÷ 218 = 0.92). So the card asks half load: 11 A and E = 209 V
// (the canvas's model: the current rises with the torque from 2 A to 20 A), then 209 ÷ 218 = 96% of the no-load speed.
// Speeds are % of the shunt motor's no-load speed (no rpm is given). The broken field is shown, not asked: the canvas's warning for it
// only reads right with nothing asked. The 60 : 40 compound split and the tenth of the field left are example values.
// Fixes after review (12 Dec): step 7 gives why E stays near the supply and grows with the field; step 1 keeps
// back-EMF out of its options; step 2 names the 20 A; step 10's foot says what the speed % is of.
const STEPS = [
  { name: 'Pushed round', mode: 'explore', section: 1,
    text: 'What turns a DC motor? The turning part, the [[armature]], carries a coil in the field. By Fleming\'s left hand, each side is pushed: down under N, up under S. So it turns anticlockwise.\n\nThe [[commutator]] and its brushes feed the coil. Watch each side pass between the poles: its dot turns to a cross, or its cross to a dot.',
    read: 'What turns a DC motor? The turning part, the armature, carries a coil in the field. By Fleming\'s left hand, each side is pushed: down under N, up under S. So it turns anticlockwise.\n\nThe commutator and its brushes feed the coil. As each side passes between the poles, its dot turns to a cross, or its cross to a dot.',
    state: { load: 50, controls: ['load'] },
    foot: 'One coil and two segments are drawn. A real armature has many, so its torque is smooth.' },

  { name: 'Why flip the current?', mode: 'quiz', section: 1,
    task: 'Why must the commutator reverse each side\'s current every half turn?',
    state: { load: 50, ask: 'cur', controls: [] },
    options: [
      { label: 'Under the other pole, its push would reverse', right: true, why: 'Right. Under S, the same current would push the side the other way. Reversing it keeps the push one way round.' },
      { label: 'To stop the brushes wearing out', why: 'Reversing the current does not stop wear. If the reversal is late, the brush sparks and wears. The reason to reverse is the push.' },
      { label: 'To stop the coil making a voltage', why: 'Nothing stops the spinning coil making a voltage. You will meet it next, as the back-EMF. The reversal is there to keep the push one way.' },
      { label: 'To swap the field poles over', why: 'The field poles stay put: N on the left, S on the right. Only the coil\'s current reverses. That keeps each side\'s push the same way round.' }],
    why: 'Under N, a side is pushed down. Half a turn later it sits under S. The same current would push it up there, and the coil would turn back. Reversing the current keeps the push **one way round**.',
    foot: 'Larger machines add small extra poles, called interpoles, to cut sparking at the brushes.' },

  { name: 'A voltage that pushes back', mode: 'explore', section: 2,
    text: 'What happens once the armature spins? Its coil sides cut the field, so a voltage is made in them. It pushes against the supply: the [[back-EMF]], E. It grows with the speed.\n\nThe rule: `E = V − Ia × Ra`. The back-EMF is the supply voltage, minus the volts lost in the armature resistance. Ia is the armature current. Say this motor runs on 220 V, with Ra = 1 Ω, and draws 20 A at full load. Then E = 220 − 20 × 1 = 200 V.',
    state: { load: 100, working: true, controls: [] },
    foot: 'Still turning, it makes its own voltage. So isolate and lock off, wait for the shaft to stop, then prove dead.' },

  { name: 'Now you: half load', mode: 'quiz', section: 3,
    task: 'Now you: at half load this motor draws 11 A. Find its back-EMF, E.',
    state: { load: 50, working: true, ask: 'E', controls: [] },
    answer: { value: 209, unit: 'V', decimals: 0, slips: [
      { value: 231, why: 'That adds the drop. The supply has to push past the volts lost in Ra, so take them away: 220 − 11 = 209 V.' },
      { value: 11, why: 'That is the volts lost in Ra, 11 × 1. E is what is left of the supply: 220 − 11 = 209 V.' },
      { value: 200, why: 'That is E at full load, with 20 A. At half load only 11 A flows, so less is lost in Ra: 220 − 11 × 1 = 209 V.' }] },
    hint: 'Use E = V − Ia × Ra, with V = 220 V, Ia = 11 A and Ra = 1 Ω.',
    why: '1. Write the rule: E = V − Ia × Ra.\n2. Put in the numbers: E = 220 − 11 × 1.\n3. Multiply first: E = 220 − 11.\n4. Take away: E = **209 V**.',
    foot: '220 V, 1 Ω and 11 A at half load are example values.' },

  { name: 'Switch on', mode: 'explore', section: 3,
    text: 'Now switch it on from rest. At standstill E = 0, so all 220 V sits across Ra. Cover I on the VIR triangle: one over the other, so divide.\n1. I = V ÷ R.\n2. I = 220 ÷ 1.\n3. I = **220 A**, 11 times the full-load 20 A.\nSo a DC motor starts through an extra resistance. It holds the current down until E builds up.',
    state: { start: true, panel: 'triangle', cover: 'I', working: true, controls: [] },
    foot: 'No starting resistance is drawn. A real DC motor on a fixed supply starts through one.' },

  { name: 'Load it', mode: 'explore', section: 4,
    text: 'What happens when you load the shaft? The motor slows a little, so E falls. More of the 220 V is left across Ra, so more current flows. More current makes more torque, until it matches the load.\n\nSlide the load and watch the sum under the circuit change.',
    read: 'What happens when you load the shaft? The motor slows a little, so E falls. More of the 220 V is left across Ra, so more current flows. More current makes more torque, until it matches the load.\n\nTake the load off and the reverse happens: it speeds up, E rises and the current falls.',
    state: { load: 100, working: true, controls: ['load'] },
    foot: 'So the motor draws just the current its load needs.' },

  { name: 'How much slower?', mode: 'quiz', section: 4,
    task: 'At no load E is 218 V. At half load it is 209 V. With the field steady, how fast does it run at half load, as a % of its no-load speed?',
    state: { load: 50, working: true, ask: 'N', controls: [], readouts: ['N'] },
    answer: { value: 96, unit: '%', decimals: 0, slips: [
      { value: 104, why: 'That divides the wrong way, 218 ÷ 209. Loaded, it runs slower, so the answer is under 100%. Divide 209 by 218.' },
      { value: 92, why: 'That is at full load, with E = 200 V. At half load E is 209 V: 209 ÷ 218 = 0.96.' },
      { value: 9, why: 'That is the fall in E, 218 − 209 = 9 V. The speed goes with E itself: 209 ÷ 218 = 0.96, so 96%.' }] },
    hint: 'With a steady field, the speed follows E. Divide the half-load E by the no-load E.',
    why: '1. With the field steady, the speed follows E.\n2. Divide: 209 ÷ 218 = 0.96.\n3. As a percentage: **96%** of its no-load speed.\nSo it runs about 4% slower.',
    foot: 'Speed is shown as a % of the motor\'s no-load speed.' },

  { name: 'A shunt motor\'s field', mode: 'explore', section: 5,
    text: 'In a [[shunt motor]] the field winding sits across the supply. So the field stays steady, and the speed falls only a little with load.\n\nNow say the field circuit breaks. Ia × Ra is small, so E must stay close to the 220 V. E grows with the field and with the speed. With only a weak field left, the armature must spin far faster to make that E. So the speed climbs, and it can run away.',
    state: { conn: 'shunt', fieldOpen: true, load: 10, controls: [], readouts: ['N'] },
    foot: 'Never open the field of a running shunt motor. The tenth of the field left here is an example value.' },

  { name: 'The series motor', mode: 'explore', section: 6,
    text: 'In a [[series motor]] the field winding carries the armature current. So more current makes a stronger field too. Remember `F = BIl`: the push grows with the field and with the current.\n\nHere they grow together, so the torque goes as the current squared, until the iron saturates. Double the current, and you get four times the torque.',
    state: { conn: 'series', load: 100, controls: [] },
    foot: 'Twice the current, four times the torque: 2 × 2 = 4.' },

  { name: 'Series, unloaded', mode: 'quiz', section: 6,
    task: 'A large series motor loses its load: say a belt snaps. What happens to its speed?',
    state: { conn: 'series', load: 0, panel: 'plot', ask: 'speed', controls: [] },
    options: [
      { label: 'It climbs to a dangerous speed', right: true, why: 'Right. Less current means a weaker field. E must still nearly match the supply, so the armature must spin very fast.' },
      { label: 'It rises a little, like a shunt motor', why: 'A shunt motor\'s field stays steady, so its speed barely moves. A series motor\'s field falls with its current. So its speed climbs far more.' },
      { label: 'It slows down, with less current', why: 'Less current does give less torque. But the load has gone too. With a weak field, the armature must spin very fast to make its back-EMF.' }],
    why: '1. The load goes, so the current falls.\n2. The field carries that current, so it weakens too.\n3. E must still nearly match the 220 V, and E grows with the field and the speed.\n4. So on a weak field, the armature must spin **dangerously fast**.',
    foot: 'The plot\'s speeds are a % of the shunt motor\'s no-load speed.' },

  { name: 'Three connections', mode: 'synthesise', section: 6,
    text: 'Pick each connection and slide the load. The shunt line stays nearly flat. The series line climbs steeply as the load comes off.\n\nA [[compound motor]] has both windings, and sits between. The series winding helps it pull heavy loads. The shunt winding stops it racing if the load comes off.',
    read: 'The shunt line stays nearly flat. The series line climbs steeply as the load comes off.\n\nA compound motor has both windings, and sits between. The series winding helps it pull heavy loads. The shunt winding stops it racing if the load comes off.',
    state: { conn: 'compound', load: 50, panel: 'plot', controls: ['load', 'conn'], readouts: ['N'] },
    foot: 'Speeds are a % of the shunt motor\'s no-load speed. The compound field is split 60 : 40, shunt to series, an example value.' },

  { name: 'A big starting torque', mode: 'quiz', section: 6,
    task: 'A series motor is switched on from rest. Why is its starting torque so big?',
    state: { conn: 'series', start: true, ask: 'Ia', controls: [], readouts: ['Ia'] },
    options: [
      { label: 'A big current flows, and its field grows with it', right: true, why: 'Right. At standstill E = 0, so a big current flows. The field carries it too, so the push is big on both counts.' },
      { label: 'Its field sits across the supply, always full', why: 'That is a shunt motor\'s field. A series motor\'s field carries the armature current. Its strength comes from that big starting current.' },
      { label: 'Its back-EMF is biggest at standstill', why: 'At standstill the back-EMF is zero, as the armature is not yet cutting the field. That is why the current is so big.' }],
    why: '1. At standstill E = 0, so a big current flows: 220 A here.\n2. The field carries that current, so it is strong too.\n3. The push grows with both: a **very high starting torque**.',
    foot: 'Large series motors must never run with no mechanical load.' },
];
