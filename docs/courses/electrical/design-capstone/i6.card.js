// canvas: wizard
// Lesson i6: The capstone. The workshop from brief to handover: the load schedule (28.5 kW connected, 22.5 kW and
// 32.5 A at a sockets' share of 0.25), the submain (40 A fuse, 10 mm² with 3.7 V of drop, then 16 mm² with 2.3 V for
// about £726 less loss over 40 years), the compressor circuit (21 ≤ 25 ≤ 32.9 A on 4 mm², 3.0 V), fault heat
// (0.87 mm²), the expected Zs (0.35 + 0.0645 + 0.129 = 0.5435 Ω), the fault current by hand and by model (423 A), the
// test plan and the handover pack. The panel works every 16 mm² figure, so the card's own figure question keeps the
// 10 mm² submain: Zs 0.5822 Ω and 395 A. No step before that question shows a 10 mm² Zs or fault current.
// The heater circuit and the spare way are not drawn.
// After review: the reopen question asks on all seven milestones, the Protection card gives Zs as the cold figure
// ("check hot"), and the compressor's chain claims no discrimination pass.
const LESSON = { view: 'milestones', sub: 10 };

const STEPS = [
  { name: 'The brief and the schedule', mode: 'explore', section: 1,
    text: 'Where does a design start? With a written brief that says what the system must do. That is the [[specification]]: the supply, each big load, its kW and its hours.\n\nNext comes the load schedule. Slide the sockets\' share. The maximum demand moves, and so does the current that sizes the submain.',
    read: 'Where does a design start? With a written brief that says what the system must do. That is the [[specification]]: the supply, each big load, its kW and its hours.\n\nNext comes the load schedule. At a sockets\' share of 0.25, the maximum demand is 22.5 kW, or 32.5 A per line. That current sizes the submain.',
    state: { view: 'schedule', share: 0.25, controls: ['share'] },
    foot: 'Example loads for one workshop. The shares are your call, so write each reason beside it.' },

  { name: 'A choice for the years ahead', mode: 'explore', section: 2,
    text: 'The calculation pack gave the submain a 40 A fuse and 10 mm², with a 3.7 V drop. Now count its running cost too.\n\nGoing up to 16 mm² saves about £726 of losses over 40 years. Say the extra cable and glands cost less than that. Then 16 mm² gives the lower total, so you choose it. Pick 16 mm²: the drop falls to 2.3 V.',
    read: 'The calculation pack gave the submain a 40 A fuse and 10 mm², with a 3.7 V drop. Now count its running cost too.\n\nGoing up to 16 mm² saves about £726 of losses over 40 years. Say the extra cable and glands cost less than that. Then 16 mm² gives the lower total, so you choose it. On 16 mm², the drop falls to 2.3 V.',
    state: { view: 'milestones', sub: 10, upto: 2, controls: ['sub'] },
    foot: 'Say 40 years, a typical life for an underground power cable.' },

  { name: 'Predict: what reopens?', mode: 'quiz', section: 2,
    task: 'You switch the submain to 16 mm². Which milestones reopen?',
    state: { view: 'milestones', sub: 16, upto: 7, ask: 'reopen' },
    options: [
      { label: 'From the calculation pack down', right: true,
        why: 'Right. Each milestone takes its numbers from the one before. A new submain changes the drop, Zs, the fault current and the expected readings.' },
      { label: 'Only the calculation pack',
        why: 'The cable is chosen there, but its numbers run on down. A thicker submain has less resistance, so Zs falls and the fault current rises. Protection, the model and the test plan all change.' },
      { label: 'Calculation pack and protection',
        why: 'Those two change, but so does everything after them. The model\'s fault current rises with the lower Zs. The test plan\'s expected readings change too.' },
      { label: 'All seven, specification too',
        why: 'The specification and load schedule come before the submain. Neither depends on its size, so neither reopens.' },
    ],
    why: 'Each milestone takes its numbers from the one before. So **every milestone from the calculation pack down** reopens. The specification and load schedule stay, because neither depends on the submain.',
    foot: 'Change one figure, and rework every milestone after it.' },

  { name: 'The compressor\'s own circuit', mode: 'explore', section: 3,
    text: 'How big must the compressor\'s own circuit be? Diversity does not apply to its own circuit. The cable must carry the full 21 A.\n1. Size the device: Ib 21 A ≤ In 25 A.\n2. Divide by Ca, the factor for air temperature: `It ≥ 25 ÷ 0.94 = 26.6 A`.\n3. Take the cable: 2.5 mm² gives 26 A, just short, so 4 mm².\n4. Check the drop: 3.0 V, plus the submain\'s 2.3 V, is 5.3 V.\nPick the other submain to see the total move.',
    read: 'How big must the compressor\'s own circuit be? Diversity does not apply to its own circuit. The cable must carry the full 21 A.\n1. Size the device: Ib 21 A ≤ In 25 A.\n2. Divide by Ca, the factor for air temperature: `It ≥ 25 ÷ 0.94 = 26.6 A`.\n3. Take the cable: 2.5 mm² gives 26 A, just short, so 4 mm².\n4. Check the drop: 3.0 V, plus the submain\'s 2.3 V, is 5.3 V.',
    state: { view: 'chain', circuit: 'compressor', sub: 16, controls: ['sub'] },
    foot: 'Example cable figures. Use your own tables.' },

  { name: 'Fault heat and discrimination', mode: 'explore', section: 4,
    text: 'Will the cable survive a fault? And will only its own device open?\n1. Check fault heat with `S = √(I²t) ÷ k`. Here I²t is 10,000 A²s and k is 115. S = √10,000 ÷ 115 = 0.87 mm². The 4 mm² protective core passes.\n2. Check discrimination. A compressor fault should open its 25 A device, not the 40 A fuse. Check the pair on the makers\' data.',
    state: { view: 'chain', circuit: 'compressor', sub: 16, focus: 5 },
    foot: 'Below 0.1 s, use the maker\'s I²t figure. The 10,000 A²s here is an example.' },

  { name: 'The expected Zs', mode: 'explore', section: 4,
    text: 'What Zs do you expect at the compressor? A fault current runs through Ze, then both cables, one after the other.\n\nThe rule: `Zs = Ze + (R1 + R2)`, with both cables.\n1. Put in the numbers: Zs = 0.35 + 0.0645 + 0.129.\n2. Add: Zs = **0.5435 Ω**, about 0.54 Ω.\nThat is the cold figure. Before you check it against the device\'s limit, work it hot.',
    state: { view: 'loop', sub: 16 },
    foot: 'Each R1 + R2 is worked at 20 °C, from R = ρ × L ÷ A. Ze is an example.' },

  { name: 'Check it with a model', mode: 'explore', section: 5,
    text: 'Does a model agree with your sums? Cover I in the VIR triangle: V sits over R. Here R is Zs.\n1. Write the rule: I = V ÷ Zs.\n2. Put in the numbers. V is 230 V, line to earth: I = 230 ÷ 0.5435.\n3. Divide: I = **423 A**.\nThe [[netlist]] lists each part and the two nodes it joins. The model gives 423 A too. If they differ, check the netlist before you trust either.',
    state: { view: 'loop', sub: 16, netlist: true },
    foot: 'The model is one loop of resistances. A real loop has some reactance too.' },

  { name: 'Now you: keep 10 mm²', mode: 'quiz', section: 5,
    task: 'Say you had kept the 10 mm² submain. Its R1 + R2 is 0.1032 Ω. What fault current flows at the compressor?',
    state: { view: 'loop', sub: 10, ask: 'Zs' },
    answer: { value: 395, unit: 'A', decimals: 0, accept: [397], slips: [
      { value: 423, why: 'That is the fault current with the 16 mm² submain. The thinner 10 mm² cable has more resistance. So Zs rises and the current falls.' },
      { value: 657, why: 'That divides by Ze alone, 0.35 Ω. The fault current also runs through both cables. Add their R1 + R2 to Ze first.' },
      { value: 0.58, why: 'That is Zs, the loop\'s resistance in ohms. Now cover I in the VIR triangle: I = 230 ÷ Zs.' },
      { value: 990.5, why: 'That leaves out Ze, the part of the loop outside the installation. Add 0.35 Ω to both cables first.' },
    ] },
    hint: 'First add the loop: Zs = Ze + both cables\' R1 + R2. Then cover I in the VIR triangle: I = V ÷ Zs.',
    why: '1. Write the loop: Zs = 0.35 + 0.1032 + 0.129.\n2. Add: Zs = 0.5822 Ω.\n3. Cover I in the VIR triangle: I = 230 ÷ 0.5822.\n4. Divide: I = **395 A**, less than the 423 A on 16 mm².',
    foot: 'One loop of resistances, worked at 20 °C.' },

  { name: 'The test plan', mode: 'explore', section: 6,
    text: 'How will you prove the built workshop matches the design? Write a [[test plan]] before anyone picks up a tester. It lists the tests in order: inspect, dead tests, then live tests.\n\nFor each circuit, it gives the reading the design predicts. For the compressor, expect R1 + R2 near 0.13 Ω and Zs near 0.54 Ω.',
    state: { view: 'tests', circuit: 'compressor', sub: 16 },
    foot: 'A local isolator lets someone lock the compressor off and work on it, with the lights on.' },

  { name: 'Brief to handover', mode: 'synthesise', section: 6,
    text: 'Put it together. Each milestone takes its numbers from the one before. Pick the other submain and watch.\n\nEvery tick from the calculation pack down clears. Then each card rechecks in turn and ticks again. The specification and load schedule stay: neither depends on the submain.',
    read: 'Put it together. Each milestone takes its numbers from the one before.\n\nChange the submain, and every tick from the calculation pack down clears. Then each card rechecks in turn and ticks again. The specification and load schedule stay: neither depends on the submain.',
    state: { view: 'milestones', sub: 16, upto: 7, controls: ['sub'] },
    foot: 'Hand over the certificate, results and circuit chart, with the calculation pack and the model.' },

  { name: 'Last one: what a match proves', mode: 'quiz', section: 6,
    task: 'Hand and model give the same fault current. What does the match prove?',
    state: { view: 'milestones', sub: 16, upto: 7, ask: 'If' },
    options: [
      { label: 'Only that sums and netlist agree', right: true,
        why: 'Right. The model solves only what you typed. A match says your sums and your netlist agree. The built workshop is still proved by its tests.' },
      { label: 'It is safe: no need to test it',
        why: 'A model is only the circuit you typed, worked at 20 °C. It cannot see what was actually built. The built job is proved by testing, in order.' },
      { label: 'The model is right: drop hand sums',
        why: 'A typing slip in the netlist gives a wrong answer that looks just as sure. Your hand sum is what catches it. Keep both, and check one against the other.' },
      { label: 'The cables fitted match the model',
        why: 'The model knows only the cables you typed into it. What was actually installed is proved on site, against the readings in the test plan.' },
    ],
    why: 'The model solves only the netlist you typed. So a match means your sums and netlist agree. It says nothing about what was built. **The tests prove the build.**',
    foot: 'One design, one chain: each milestone feeds the next, and the tests prove the lot.' },
];
