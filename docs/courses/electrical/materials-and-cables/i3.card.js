// canvas: cable
// Lesson i3, Insulating materials. The core view (one XLPE core: field = voltage ÷ thickness against XLPE's
// ideal 20 to 40 kV/mm band) for parts 1 and 2, the heat view (the conductor's thermometer with PVC 70 °C,
// XLPE and EPR 90 °C and classes B, F and H) for parts 3 to 6. Mineral insulation is not drawn: it stays in
// the words. The card's own example values: 24 kV across 1.5 mm, 30 kV across 1.2 mm, 1.5 mm's breakdown
// voltage, a 140 °C winding, and 40 kV across 0.8 mm at 80 °C.
const STEPS = [
  { name: 'Volts on each millimetre', mode: 'explore', section: 1,
    text: 'How much voltage can insulation hold before it gives way? What matters is the voltage on each millimetre. This is the [[electric field]], in kV per mm.\n\nThe rule: `field = voltage ÷ thickness`. So 10 kV across 1 mm is 10 kV/mm. Raise the voltage and watch the field grow.',
    read: 'How much voltage can insulation hold before it gives way? What matters is the voltage on each millimetre. This is the [[electric field]], in kV per mm.\n\nThe rule: `field = voltage ÷ thickness`. So 10 kV across 1 mm is 10 kV/mm. More voltage on the same ring makes a stronger field.',
    state: { view: 'core', V: 10, t: 1, controls: ['V'], readouts: ['E'] },
    foot: 'The field is drawn even across the ring. In a real round cable it is strongest next to the copper.' },

  { name: 'What field?', mode: 'quiz', section: 1,
    task: 'Say a core has 24 kV across 1.5 mm of XLPE. What is the field?',
    answer: { value: 16, unit: 'kV/mm', decimals: 0, slips: [
      { value: 36, why: 'That multiplies the voltage by the thickness. The field is the voltage shared out over each millimetre, so divide: 24 ÷ 1.5 = 16 kV/mm.' },
      { value: 0.0625, why: 'That divides the thickness by the voltage. Put the voltage on top: 24 kV ÷ 1.5 mm = 16 kV/mm.' },
      { value: 24, why: 'That is the whole voltage. The field is the voltage on each millimetre, so share it over the 1.5 mm.' },
      { value: 16000, why: 'That is in volts per mm. The box asks for kV per mm, and 16 000 V/mm is 16 kV/mm.' },
    ] },
    hint: 'Field = voltage ÷ thickness. Divide the 24 kV by the 1.5 mm.',
    why: '1. Write the rule: field = voltage ÷ thickness.\n2. Put in the numbers: field = 24 kV ÷ 1.5 mm.\n3. Divide: field = **16 kV/mm**.',
    state: { view: 'core', V: 24, t: 1.5, ask: 'E', controls: [], readouts: ['E'] },
    foot: 'Kilovolts divided by millimetres gives kV per mm straight away.' },

  { name: 'When insulation gives way', mode: 'explore', section: 1,
    text: 'What makes insulation give way? Raise the field high enough, and even an insulator starts to conduct. One way to picture it: the field pulls so hard that some electrons break free. This is [[breakdown]].\n\nThe highest field it can take is its [[dielectric strength]]. For XLPE that is 20 to 40 kV/mm, at best. Inside that band it may give way. At 1 mm, push the voltage past 40 kV and watch the ring.',
    read: 'What makes insulation give way? Raise the field high enough, and even an insulator starts to conduct. One way to picture it: the field pulls so hard that some electrons break free. This is [[breakdown]].\n\nThe highest field it can take is its [[dielectric strength]]. For XLPE that is 20 to 40 kV/mm, at best. Inside that band it may give way. Past 40 kV/mm a spark crosses the ring.',
    state: { view: 'core', V: 10, t: 1, controls: ['V', 't'], readouts: ['E'] },
    foot: '20 to 40 kV/mm is XLPE\'s best case. Real strength changes with heat, voids and defects.' },

  { name: 'Does it hold?', mode: 'quiz', section: 1,
    task: 'Say 30 kV sits across 1.2 mm of XLPE. What happens?',
    options: [
      { label: 'It holds', why: 'That treats only 40 kV/mm as the danger line. The field is 30 ÷ 1.2 = 25 kV/mm. That is already inside XLPE\'s band, so it may give way.' },
      { label: 'It may break down', right: true, why: 'Right. 30 ÷ 1.2 = 25 kV/mm, inside XLPE\'s band of 20 to 40 kV/mm.' },
      { label: 'It breaks down', why: 'That treats 20 kV/mm as a sure failure. XLPE\'s strength lies somewhere from 20 to 40 kV/mm. At 25 kV/mm it may hold, or it may give way.' },
    ],
    why: '1. Field = 30 kV ÷ 1.2 mm = 25 kV/mm.\n2. 25 is inside the 20 to 40 band.\nSo it **may break down**.',
    state: { view: 'core', V: 30, t: 1.2, ask: 'verdict', controls: [], readouts: [] },
    foot: '30 kV and 1.2 mm are example values.' },

  { name: 'What 1 mm can hold', mode: 'explore', section: 2,
    text: 'How much can 1 mm of XLPE hold? Each millimetre holds its share of the voltage. So `breakdown voltage = strength × thickness`. Say the core is on 230 V mains:\n1. Use the band\'s low end: 20 kV/mm × 1 mm = **20 kV**.\n2. Find the mains peak: 230 V × √2 ≈ 325 V.\n3. Compare them: 20 000 V ÷ 325 V ≈ **62** times.\nSo even the low end is about 60 times the mains peak.',
    state: { view: 'core', V: 20, t: 1, controls: ['V'], readouts: ['E', 'Vb'] },
    foot: 'Insulation on AC meets the peak, so the sum uses 325 V, not 230 V.' },

  { name: 'Now you: 1.5 mm', mode: 'quiz', section: 2,
    task: 'Using XLPE\'s 20 to 40 kV/mm, what breakdown voltage does 1.5 mm give?',
    options: [
      { label: '30 to 60 kV', right: true, why: 'Right: 20 × 1.5 = 30 kV, and 40 × 1.5 = 60 kV.' },
      { label: '13 to 27 kV', why: 'That divides the strength by the thickness. A thicker layer holds more, so multiply: 20 × 1.5 = 30 kV.' },
      { label: '20 to 40 kV', why: 'That is what 1 mm holds. Each extra millimetre holds its own share. So 1.5 mm holds one and a half times as much.' },
      { label: '21.5 to 41.5 kV', why: 'That adds the thickness to the strength. The rule multiplies them: strength × thickness.' },
    ],
    why: '1. Low end: 20 × 1.5 = 30 kV.\n2. High end: 40 × 1.5 = 60 kV.\nSo 1.5 mm holds **30 to 60 kV**, at best.',
    state: { view: 'core', V: 10, t: 1.5, ask: 'Vb', controls: [], readouts: ['Vb'] },
    foot: 'kV per mm times mm leaves kV, a voltage.' },

  { name: 'Hot plastic: PVC and XLPE', mode: 'explore', section: 3,
    text: 'What happens to a plastic when it gets hot? In PVC, the long chain molecules slide past each other when warm. So it softens. In XLPE, the chains are tied together, so once made it will not melt. That is what cross-linked means, the X in XLPE.\n\nSo PVC may run to 70\u00a0°C, and XLPE to 90\u00a0°C. Drag the temperature past each mark.',
    read: 'What happens to a plastic when it gets hot? In PVC, the long chain molecules slide past each other when warm. So it softens. In XLPE, the chains are tied together, so once made it will not melt. That is what cross-linked means, the X in XLPE.\n\nSo PVC may run to 70\u00a0°C, and XLPE to 90\u00a0°C. Past a mark, that material is over its limit.',
    state: { view: 'heat', temp: 70, controls: ['temp'] },
    foot: 'This is the hottest the conductor inside should run. The insulation, not the copper, sets it.' },

  { name: 'Rubber and powder', mode: 'explore', section: 4,
    text: 'What about EPR and mineral insulation? EPR is a rubber, which some prefer for subsea cables. Like XLPE, it may run to 90\u00a0°C.\n\nMineral insulated cable has solid copper cores in magnesium oxide powder, inside a copper sheath. Nothing in it is plastic or rubber. So for a short time, as in a fire, it can take over 1000\u00a0°C.',
    state: { view: 'heat', temp: 90, controls: ['temp'] },
    foot: 'Mineral insulation has no mark here: how hot its sheath may get sets its rating.' },

  { name: 'Motor windings: thermal classes', mode: 'explore', section: 5,
    text: 'How hot may a motor\'s windings run? Their insulation is sorted into [[thermal classes]]. Class B is 130\u00a0°C, F is 155\u00a0°C and H is 180\u00a0°C.\n\nRun the insulation at its class temperature, non-stop. After 20,000 hours, its breakdown voltage is still half what it was when new. So heat slowly wears insulation down. A common choice is a class F motor run only as hot as class B allows. That leaves 155 − 130 = 25 degrees spare.',
    state: { view: 'heat', temp: 130, controls: ['temp'] },
    foot: 'In a motor or transformer, the class covers the whole insulation system, mainly the windings.' },

  { name: 'A hot winding', mode: 'quiz', section: 5,
    task: 'A motor\'s windings run at 140\u00a0°C. Which thermal classes is that over?',
    options: [
      { label: 'Class B only', right: true, why: 'Right. 140\u00a0°C passes class B\'s 130\u00a0°C and stays under F\'s 155\u00a0°C.' },
      { label: 'Classes B and F', why: 'Class F allows 155\u00a0°C, so 140\u00a0°C is 15 degrees under it. Only class B, at 130\u00a0°C, is passed.' },
      { label: 'Classes F and H', why: 'Those are the classes that can take 140\u00a0°C. The question asks which it is over. Only class B, at 130\u00a0°C, is below 140\u00a0°C.' },
      { label: 'Class H only', why: 'Class H is the highest, at 180\u00a0°C, so 140\u00a0°C is far under it. The lowest class, B, is the one passed.' },
    ],
    why: '1. B is 130\u00a0°C, so 140\u00a0°C is 10 degrees over.\n2. F is 155\u00a0°C and H 180\u00a0°C, both above it.\nSo it is over **class B only**.',
    state: { view: 'heat', temp: 140, ask: 'over', controls: [] },
    foot: '140\u00a0°C is an example value for the windings.' },

  { name: 'Both limits at 85\u00a0°C', mode: 'synthesise', section: 6,
    text: 'Every insulation has two limits: the kilovolts each millimetre can hold, and how hot it can run. Say a conductor must run at 85\u00a0°C. PVC\'s limit is 70\u00a0°C, so PVC would be 15 degrees over. XLPE and EPR allow 90\u00a0°C, so they have 5 degrees spare.\n\nFor mineral insulated cable, check how hot the sheath may run instead. For the voltage, work out the field. Then compare it with the strength.',
    state: { view: 'heat', temp: 85, controls: ['temp'] },
    foot: 'These sums never replace a cable\'s rated voltage, the maker\'s data or BS 7671.' },

  { name: 'Which limit?', mode: 'quiz', section: 6,
    task: '40 kV sits across 0.8 mm of XLPE, running at 80\u00a0°C. Which limit does it break?',
    options: [
      { label: 'Only the voltage limit', right: true, why: 'Right. 40 ÷ 0.8 = 50 kV/mm, past XLPE\'s 40 kV/mm. And 80\u00a0°C is under its 90\u00a0°C.' },
      { label: 'Only the heat limit', why: '80\u00a0°C is under XLPE\'s 90\u00a0°C, so the heat is fine. It is PVC that stops at 70\u00a0°C. The voltage is the problem: 40 ÷ 0.8 = 50 kV/mm.' },
      { label: 'Both limits', why: 'The heat is fine: 80\u00a0°C is 10 degrees under XLPE\'s 90\u00a0°C. Only the field is too high, at 50 kV/mm.' },
      { label: 'Neither limit', why: 'That compares 40 kV with 40 kV/mm, which are different things. Divide first: 40 kV ÷ 0.8 mm = 50 kV/mm. That is past the top of the band.' },
    ],
    why: '1. Field: 40 ÷ 0.8 = 50 kV/mm, over 40.\n2. Heat: 80\u00a0°C is under XLPE\'s 90\u00a0°C.\nSo it breaks **only the voltage limit**.',
    state: { view: 'core', V: 40, t: 0.8, ask: 'verdict', controls: [], readouts: [] },
    foot: '40 kV, 0.8 mm and 80\u00a0°C are example values.' },
];
