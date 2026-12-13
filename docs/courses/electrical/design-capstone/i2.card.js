// canvas: wizard
// Lesson i2: One calculation pack. The submain from the main board to the workshop board, Ib 32.5 A (the workshop's
// maximum demand), as one design chain: device, cable (Ca 0.94 and Ci 1 fixed, Cg on a slider), voltage drop (6 V
// budget), fault heat (300 A for 0.4 s, k 115) and a discrimination sketch. Every cable figure is an example. Card
// questions use other numbers than the explanation beside them (Cg 0.6, a 40 m run, an 80 m run).
// After review: the table figure is written `It` (never the pronoun), and the length slider comes after the 40 m question.
const LESSON = { view: 'chain', len: { min: 10, step: 20 } }; // 10, 30, 50 ... m: the slider never lands on a later question's 40 m or 80 m
const STEPS = [
  { name: 'One circuit, one chain', mode: 'explore', section: 1,
    text: 'You know every one of these checks already. Why does one cable need so many? Each one guards against a different harm. Here they are as six boxes, in the order you do them. Each box takes its input from the one before.\n\nDrag the run longer. When the cable jumps a size, every box after it is checked again.',
    read: 'You know every one of these checks already. Why does one cable need so many? Each one guards against a different harm. Here they are as six boxes, in the order you do them. Each box takes its input from the one before.\n\nWhen the cable jumps a size, every box after it is checked again.',
    state: { view: 'chain', len: 30, cg: 0.8, controls: ['len'] },
    foot: 'The submain carries the workshop\'s 32.5 A maximum demand. Every cable figure here is an example: use your own tables.' },

  { name: 'Device and cable: the rule', mode: 'explore', section: 2,
    text: 'The rule to remember: `Ib ≤ In ≤ Iz`. Read it as: Ib, the design current, is no more than In, the device rating. In is no more than Iz, what the cable can carry as installed.\n\nIn sits above Ib, so the device does not trip in normal use. In stays at or below Iz, so the device guards the cable.',
    state: { view: 'chain', len: 30, cg: 0.8, upto: 3 },
    foot: 'A fuse here: the next standard size above 32.5 A is 40 A. The cable figures are examples.' },

  { name: 'Worked: pick the cable', mode: 'explore', section: 2,
    text: 'Iz is the cable\'s table figure, `It`, times three rating factors. Ca allows for air temperature, Cg for grouping and Ci for thermal insulation. So the table figure must reach `In ÷ (Ca × Cg × Ci)`.\n1. Divide by the factors: `It ≥ 40 ÷ (0.94 × 0.8 × 1)`.\n2. Multiply the bottom: `It ≥ 40 ÷ 0.752`.\n3. Divide: `It ≥ 53.2 A`.\n4. Take the smallest cable that reaches it: 10 mm², 57 A.\n5. Work Iz: 57 × 0.752 = **42.9 A**. So 32.5 ≤ 40 ≤ 42.9, and it passes.',
    state: { view: 'chain', len: 30, cg: 0.8, upto: 3, focus: 3 },
    foot: 'Example cable ratings, for one cable type installed one way: use your own tables.' },

  { name: 'Now you: a lower Cg', mode: 'quiz', section: 2,
    task: 'Say the grouping factor Cg falls to 0.6. What table figure, `It`, must the cable now reach?',
    answer: { value: 70.9, unit: 'A', decimals: 1, slips: [
      { value: 53.2, why: 'That is the figure at Cg 0.8. A smaller Cg means the cable may carry less as installed. So the figure needed goes up.' },
      { value: 22.56, why: 'That multiplies 40 by the factors. Divide instead: the table figure must be bigger than In, to make up for the factors.' },
      { value: 66.67, why: 'That divides by Cg alone. Divide by all three factors: 0.94 × 0.6 × 1 = 0.564.' },
      { value: 42.55, why: 'That divides by Ca alone. Cg counts too: 0.94 × 0.6 × 1 = 0.564.' },
      { value: 57.62, why: 'That starts from Ib, 32.5 A. Start from In, the 40 A fuse: the cable must suit the device that guards it.' },
    ] },
    hint: '`It ≥ In ÷ (Ca × Cg × Ci)`. Multiply the three factors first.',
    why: '1. Write the rule: `It ≥ 40 ÷ (0.94 × 0.6 × 1)`.\n2. Multiply the bottom: `It ≥ 40 ÷ 0.564`.\n3. Divide: the table figure must reach **70.9 A**.\nSo 10 mm² at 57 A falls short, and the chain takes 16 mm² at 76 A.',
    state: { view: 'chain', len: 30, cg: 0.6, upto: 3, ask: 'need' },
    foot: 'Example cable ratings, for one cable type installed one way: use your own tables.' },

  { name: 'Cg moves the cable', mode: 'explore', section: 2,
    text: 'A smaller Cg means the cable may carry less as installed. So the table figure needed rises.\n\nDrag Cg down from 0.8. Below about 0.75, the 10 mm² cable\'s 57 A falls short. The chain jumps to 16 mm², and Iz is worked again.',
    read: 'A smaller Cg means the cable may carry less as installed. So the table figure needed rises.\n\nAs Cg falls below about 0.75, the 10 mm² cable\'s 57 A falls short. The chain jumps to 16 mm², and Iz is worked again.',
    state: { view: 'chain', len: 30, cg: 0.8, upto: 3, focus: 3, controls: ['cg'] },
    foot: 'Ca 0.94, Ci 1 and the cable ratings are example figures: use your own tables.' },

  { name: 'Voltage drop', mode: 'explore', section: 3,
    text: 'Can a cable carry the current and still be too small? Yes, on a long run. Every metre drops a little voltage.\n\nThe rule: `drop = mV/A/m × Ib × length ÷ 1000`. The mV/A/m is the drop in millivolts for 1 A over 1 m. Dividing by 1000 turns millivolts into volts.',
    state: { view: 'chain', len: 30, cg: 0.8, upto: 4, focus: 4 },
    foot: 'The 6 V budget is a choice: 1.5% of 400 V kept for the submain. Example mV/A/m figures: use your own tables.' },

  { name: 'Now you: a 40 m run', mode: 'quiz', section: 3,
    task: 'The run is 40 m, still on 10 mm² at 3.8 mV/A/m. What is the voltage drop?',
    answer: { value: 4.9, unit: 'V', decimals: 1, slips: [
      { value: 3.7, why: 'That is the drop at 30 m. The drop grows with the length, so 40 m drops more.' },
      { value: 6.08, why: 'That uses 40 A, the fuse rating. The drop comes from the current really flowing: Ib, 32.5 A.' },
      { value: 4940, why: 'That leaves out the ÷ 1000. The table figure is in millivolts, so divide by 1000 to get volts.' },
    ] },
    hint: 'drop = mV/A/m × Ib × length ÷ 1000.',
    why: '1. Write the rule: drop = 3.8 × 32.5 × 40 ÷ 1000.\n2. Multiply the top: drop = 4,940 ÷ 1000.\n3. Divide: drop = **4.9 V**, inside the 6 V budget.',
    state: { view: 'chain', len: 40, cg: 0.8, cable: 10, upto: 4, ask: 'vd' },
    foot: 'The 6 V budget is a choice: 1.5% of 400 V kept for the submain. Example mV/A/m figures: use your own tables.' },

  { name: 'Length moves the cable', mode: 'explore', section: 3,
    text: 'Drag the run longer. The drop grows in step with the length. Near 49 m the 10 mm² drop goes over the 6 V budget. So the cable jumps to 16 mm², and every box after it is checked again.',
    read: 'As the run gets longer, the drop grows in step with the length. Near 49 m the 10 mm² drop goes over the 6 V budget. So the cable jumps to 16 mm², and every box after it is checked again.',
    state: { view: 'chain', len: 30, cg: 0.8, upto: 4, focus: 4, controls: ['len'] },
    foot: 'Example cables and mV/A/m figures: use your own tables.' },

  { name: 'Fault heat', mode: 'explore', section: 4,
    text: 'Will the protective core survive a fault until the fuse opens? The rule: `S = √(I²t) ÷ k`. Read it as: the square root of I squared times t, divided by k. S is the smallest safe size in mm². I is the fault current and t the clearing time. k is a factor for the core\'s metal and the temperatures it starts and ends at.\n1. Work the top: √(300 × 300 × 0.4) = 190.\n2. Divide by k: 190 ÷ 115 = 1.65 mm².\n3. Round up to a standard size: **2.5 mm²**.\nThe 10 mm² core is bigger, so it passes.',
    state: { view: 'chain', len: 30, cg: 0.8, focus: 5 },
    foot: '300 A for 0.4 s and the cable figures are examples. k = 115 is usual for copper in PVC: check your tables.' },

  { name: 'Discrimination', mode: 'explore', section: 5,
    text: 'Say a fault hits one final circuit in the workshop. Which device should open? Only that circuit\'s own. The 40 A fuse feeding the whole board does not blow. That is [[discrimination]].\n\nIn the sketch, the fuse\'s curve sits above and to the right. It needs more current, or more time, before it opens.',
    state: { view: 'chain', len: 30, cg: 0.8, focus: 6 },
    foot: 'A sketch, not makers\' curves: check theirs up to the biggest fault current. Cable figures are examples.' },

  { name: 'The pack, and a change', mode: 'synthesise', section: 6,
    text: 'Each box holds a number and its reason. Written in chain order, that is the [[calculation pack]].\n\nNow change a link. Drag the run or Cg until the cable jumps. Every box after it lights up in turn, checked again with the new cable. A new cable has a new resistance. So the fault current changes, and boxes 5 and 6 must be redone.',
    read: 'Each box holds a number and its reason. Written in chain order, that is the [[calculation pack]].\n\nNow change a link. When the cable jumps, every box after it is checked again with the new cable. A new cable has a new resistance. So the fault current changes, and boxes 5 and 6 must be redone.',
    state: { view: 'chain', len: 30, cg: 0.8, controls: ['len', 'cg'] },
    foot: 'Cable and fault figures are examples. Here the fault pair stays fixed. A real redesign reworks it.' },

  { name: 'An 80 m run', mode: 'quiz', section: 6,
    task: 'The run grows to 80 m. The example drops are 3.8, 2.4 and 1.5 mV/A/m. Which cable does the chain pick?',
    options: [
      { label: '25 mm²', right: true, why: 'Right. 16 mm² carries the current but drops 6.2 V, over the 6 V budget. 25 mm² drops 3.9 V.' },
      { label: '16 mm²', why: '16 mm² carries the current, but length counts too. 2.4 × 32.5 × 80 ÷ 1000 = 6.2 V, over the 6 V budget. So the chain goes up again.' },
      { label: '10 mm²', why: 'That checks the current alone: its 57 A reaches the 53.2 A needed. But it drops 3.8 × 32.5 × 80 ÷ 1000 = 9.9 V, far over 6 V.' },
    ],
    why: '1. All three cables reach the 53.2 A table figure needed.\n2. Work the drops at 80 m: 10 mm² 9.9 V, 16 mm² 6.2 V, 25 mm² 3.9 V.\n3. Only **25 mm²** stays inside 6 V.',
    state: { view: 'chain', len: 80, cg: 0.8, ask: 'cable' },
    foot: 'Example cable figures: use your own tables.' },
];
