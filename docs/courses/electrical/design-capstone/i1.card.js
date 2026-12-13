// canvas: wizard
// Lesson i1: From brief to load schedule. The workshop's load schedule on 400 V three-phase: lighting 2 kW, heaters
// 6 kW, hand tools on the sockets 8 kW, the compressor's 11 kW plate turned into 11 ÷ 0.88 = 12.5 kW. The sockets'
// share slider moves the maximum demand bar and the current; the connected load bar never moves. Card questions use
// other numbers than the explanation beside them (share 0.75 for the demand, share 0 for the current).
// After review: step 1 leaves the compressor's input blank and the bars unvalued (noinput), so the plate question on
// step 2 is a real prediction; no free share slider comes before the 0.75 question.
const LESSON = { view: 'schedule' };
const STEPS = [
  { name: 'One row a load', mode: 'explore', section: 1,
    text: 'Before you choose a supply, what do you need to know? Every load, and how each one runs. One row for each load makes a [[load schedule]].\n\nAdd every row at full power and you get the [[connected load]], the pale bar. Drag the sockets\' share, the part of them running at once. Their row adds less, but the pale bar never moves. It counts every load at full power, all the time. The compressor\'s row is blank for now.',
    read: 'Before you choose a supply, what do you need to know? Every load, and how each one runs. One row for each load makes a [[load schedule]].\n\nAdd every row at full power and you get the [[connected load]], the pale bar. It counts every load at full power, all the time. The compressor\'s row is blank for now.',
    state: { share: 0.25, parts: ['share'], noinput: true, controls: ['share'] },
    foot: 'Example loads for a small workshop on a 400 V three-phase supply.' },

  { name: 'The compressor\'s row', mode: 'quiz', section: 1,
    task: 'The compressor\'s plate says 11 kW. What power should its row list?',
    options: [
      { label: 'More than 11 kW', right: true, why: 'Right. The plate gives the power at the shaft. The motor loses some on the way, so it takes more from the supply.' },
      { label: 'Exactly 11 kW', why: 'That is the plate figure, the power at the shaft. The motor loses some power as heat and friction inside. So the supply must give more than 11 kW.' },
      { label: 'Less than 11 kW', why: 'That takes 88% of the plate figure, 11 × 0.88. But 11 kW is what comes out at the shaft. The losses come on top, so the supply gives more.' },
    ],
    why: 'The plate gives the shaft\'s output, 11 kW. Some power is lost as heat and friction inside the motor. So the supply must give more than 11 kW.',
    state: { share: 0.25, parts: ['share'], ask: 'P1' },
    foot: 'Example figures: an 11 kW compressor whose motor is 88% efficient.' },

  { name: 'The plate is the output', mode: 'explore', section: 2,
    text: 'A motor\'s plate gives the power at its shaft. On the way, the motor loses some power. It goes as heat in the windings and core, and as friction. So the motor takes more from the supply.\n\nHere the compressor is listed at its plate figure. Its row is too low, and so is every total.',
    state: { share: 0.25, plate: true, parts: ['share'], focus: 'comp' },
    foot: 'Listing a motor at its plate kW is a common mistake.' },

  { name: 'Power in from power out', mode: 'explore', section: 2,
    text: 'The rule to remember: power in = power out ÷ efficiency. Written short, it is `P1 = P2 ÷ η`. P1 is the power from the supply, and P2 the power at the shaft. η, said "eta", is the efficiency as a decimal.\n1. Put in the plate: P1 = 11 ÷ 0.88.\n2. Divide: P1 = **12.5 kW**.\nList 12.5 kW, the power the supply gives.',
    state: { share: 0.25, parts: ['share'], focus: 'comp' },
    foot: 'Supply and cable sizing use the input power, never the plate\'s kW.' },

  { name: 'Not everything runs at once', mode: 'explore', section: 3,
    text: 'Does every load run at the same moment? Rarely. The heaters may be on while most tools sit on the bench. [[Diversity]] is the allowance for that.\n\nThe rule to remember: multiply each load by its share running at once, then add them up. That total is the [[maximum demand]], the dark bar. Lower the sockets\' share and the dark bar shrinks.',
    state: { share: 0.25, parts: ['share', 'md'] },
    foot: 'A share runs from 0 to 1. A share of 1 means the whole group runs together.' },

  { name: 'Now you: the demand', mode: 'quiz', section: 3,
    task: 'Say three in four hand tools run at once, a share of 0.75. The other three loads keep a share of 1. What is the maximum demand?',
    answer: { value: 26.5, unit: 'kW', decimals: 1, slips: [
      { value: 28.5, why: 'That is the connected load: every row at full power. Multiply the sockets\' 8 kW by their share, 0.75, first.' },
      { value: 6, why: 'That is only the sockets\' row: 8 × 0.75. Add the other three rows to it.' },
      { value: 25, why: 'That lists the compressor at its 11 kW plate figure. Use its input from the supply, 12.5 kW.' },
      { value: 20.5, why: 'That leaves the sockets out, as if their share were 0. At 0.75 they add 8 × 0.75 = 6 kW.' },
    ] },
    hint: 'Multiply each row\'s kW by its share. Then add the four rows.',
    why: '1. Write each row times its share: 2 × 1 + 6 × 1 + 8 × 0.75 + 12.5 × 1.\n2. Multiply: 2 + 6 + 6 + 12.5.\n3. Add: **26.5 kW**.',
    state: { share: 0.75, parts: ['share', 'md'], ask: 'md' },
    foot: 'Lighting, heaters and the compressor can all run together in winter: a share of 1.' },

  { name: 'Your call, with a reason', mode: 'explore', section: 4,
    text: 'Who picks each share? You do, as the designer. It takes a good knowledge of how each load will be used. Published diversity figures are guidance, not a rule.\n\nSo two designers can pick different shares. Write down the reason for each one. Here, only a few tools run at once, so 0.25.',
    state: { share: 0.25, parts: ['share', 'md'], focus: 'sock', controls: ['share'] },
    foot: 'The favoured published figures are about 80 years old: a fair place to start.' },

  { name: 'What the demand sizes', mode: 'explore', section: 5,
    text: 'What does the maximum demand decide? It sizes the supply, the main fuse, the meter tails and the distribution circuits. It changes nothing else.\n\nWhen the compressor runs flat out, its cable carries its full current. The other loads make no difference to that. So its own circuit is still sized for the full 12.5 kW.',
    state: { share: 0.25, parts: ['share', 'md'], own: true, focus: 'comp', controls: ['share'] },
    foot: 'Diversity relaxes nothing else: each cable must suit the current it really carries.' },

  { name: 'Worked: the current per line', mode: 'explore', section: 6,
    text: 'What current does the workshop draw on each line? The rule: `I = P ÷ (√3 × V)`, with the power factor taken as 1. Read it as: current = power ÷ (root 3 × line voltage).\n1. Add each row times its share: P = 2 + 6 + 2 + 12.5 = 22.5 kW, which is 22,500 W.\n2. Put in the numbers: I = 22,500 ÷ (1.73 × 400).\n3. Multiply the bottom: I = 22,500 ÷ 692.\n4. Divide: I = **32.5 A** on each line.',
    state: { share: 0.25, parts: ['share', 'md', 'current'] },
    foot: 'Power factor 1 keeps the sum simple. A real motor works below 1, so it draws more current.' },

  { name: 'Now you: the current', mode: 'quiz', section: 6,
    task: 'Now say no hand tools run at once, a share of 0. The demand falls to 20.5 kW. What current is that on each line?',
    answer: { value: 29.6, unit: 'A', decimals: 1, slips: [
      { value: 51.25, why: 'That divides by 400 alone. A three-phase load divides by √3 × 400, which is about 692.' },
      { value: 17.08, why: 'That divides by 3 × 400. The rule uses root 3, about 1.73, not 3.' },
      { value: 32.5, why: 'That is the current at a share of 0.25. With no tools running the demand is lower, so the current is too.' },
      { value: 0.0296, why: 'That uses 20.5 as if it were watts. Write the power in watts first: 20,500 W.' },
    ] },
    hint: 'I = P ÷ (√3 × V), with P in watts: 20,500 W.',
    why: '1. Write the rule: I = P ÷ (√3 × V).\n2. Put in the numbers: I = 20,500 ÷ (1.73 × 400).\n3. Multiply the bottom: I = 20,500 ÷ 692.\n4. Divide: I = **29.6 A** on each line.',
    state: { share: 0, parts: ['share', 'md', 'current'], ask: 'I' },
    foot: 'The current assumes the load is shared evenly across the three lines.' },

  { name: 'The whole schedule', mode: 'synthesise', section: 6,
    text: 'Here is the whole schedule. Drag the share from 0 to 1. The dark bar and the current rise together. The pale bar never moves.\n\nThe compressor\'s row stays at 12.5 kW, and so does its own circuit. The demand sizes the supply. Each load\'s own circuit suits that load.',
    read: 'Here is the whole schedule. As the sockets\' share goes from 0 to 1, the dark bar and the current rise together. The pale bar never moves.\n\nThe compressor\'s row stays at 12.5 kW, and so does its own circuit. The demand sizes the supply. Each load\'s own circuit suits that load.',
    state: { share: 0.25, parts: ['share', 'md', 'current'], own: true, controls: ['share'] },
    foot: 'At a share of 1 the demand meets the connected load: about 41 A on each line.' },

  { name: 'Listed at the plate', mode: 'quiz', section: 6,
    task: 'A designer lists the compressor at its 11 kW plate figure. What maximum demand does this schedule give?',
    options: [
      { label: '21 kW', right: true, why: 'Right: 2 + 6 + 2 + 11. That is 1.5 kW short of the true 22.5 kW.' },
      { label: '22.5 kW', why: 'That is the true demand, with the compressor at its 12.5 kW input. This schedule lists it at 11 kW, so its total comes out lower.' },
      { label: '27 kW', why: 'That is this schedule\'s connected load, every row at full power. The sockets count at a share of 0.25, so they add only 2 kW.' },
    ],
    why: '1. Multiply each row by its share: 2 + 6 + 2 + 11.\n2. Add: **21 kW**.\nThe supply sees 12.5 kW, so this is 1.5 kW too low.',
    state: { share: 0.25, plate: true, parts: ['share', 'md'], ask: 'md' },
    foot: 'The supply must give a motor\'s input, which is more than its plate kW.' },
];
