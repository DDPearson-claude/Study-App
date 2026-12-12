// canvas: loop
// Lesson i7: Using a multimeter. The live loop, its meter moved from place to place.
const LESSON = { V: { min: 1.5, max: 24, step: 0.5, value: 12 }, R: { min: 1, max: 100, step: 1, value: 24 } };
const STEPS = [
  { name: 'Every coulomb through the meter', mode: 'explore', section: 1,
    text: 'How do you count the charge passing a point? Make every coulomb pass through the meter. In one loop the current is the same all the way round.\n\nSo the ammeter goes **in series**: break the loop and close the gap with the meter. Cover I: I = 12 ÷ 24 = **0.5 A**, which it shows as 500 mA.',
    state: { V: 12, R: 24, meter: 'ammeter', triangle: 'VIR', cover: 'I', controls: ['V'] },
    foot: 'A 12 V battery and a 24 Ω resistor. The meter is drawn perfect for now.' },

  { name: 'The meter\'s own 0.1 Ω', mode: 'quiz', section: 1,
    task: 'A real meter holds the current back a little. Say this one and its leads come to 0.1 Ω, in series with the 24 Ω. What does it read now?',
    state: { V: 12, R: 24, meter: 'ammeter', burden: true, ask: 'I', controls: ['burden'] },
    options: [
      { label: '498 mA', right: true, why: 'Right. The loop is now 24.1 Ω, so a hair less current flows: the 0.5 A, near enough.' },
      { label: '500 mA', why: 'That treats the meter as perfect. Its 0.1 Ω joins the loop, so the loop is 24.1 Ω and a little less current flows. Next to 24 Ω the change is tiny, but it is there.' },
      { label: '480 mA', why: 'That is what a 1 Ω meter would give: 12 ÷ 25. This one is 0.1 Ω, ten times less, so the current drops by under half a percent.' },
      { label: '120 A', why: 'That is 12 ÷ 0.1, the meter on its own across the battery. In series, the 24 Ω resistor holds the current back too.' },
    ],
    why: 'Cover I, with the meter added to the loop: I = 12 ÷ (24 + 0.1) = 12 ÷ 24.1 = 0.498 A, which is 498 mA.',
    foot: '0.1 Ω is an example figure for the meter and its leads.' },

  { name: 'Probes across the part', mode: 'explore', section: 2,
    text: 'How do you read the push across a part? Compare its two sides. A voltmeter goes **in parallel**: one probe each side, with nothing broken.\n\nAny current it takes comes from the circuit, so it needs a very large resistance. Say 10 MΩ: across 12 V it takes I = 12 ÷ 10,000,000 = 0.0000012 A, which is **1.2 µA**. The ammeter still reads 500 mA.',
    state: { V: 12, R: 24, meter: 'both', triangle: 'VIR', cover: 'I', controls: ['V'] },
    foot: 'The voltmeter is drawn ideal: its 1.2 µA is far too small to show.' },

  { name: 'Probes across the battery', mode: 'quiz', section: 3,
    task: 'Now the same meter, still on A, goes across the battery. Say it has a 10 A fuse. What current tries to flow through its 0.1 Ω?',
    state: { V: 12, R: 24, meter: 'ammeter-parallel', ask: 'I', controls: [] },
    answer: { value: 120, unit: 'A', decimals: 0, slips: [
      { value: 1.2, why: 'That multiplies 12 by 0.1. Cover I in the triangle: V sits over R, so divide: 12 ÷ 0.1.' },
      { value: 0.5, why: 'That is the current through the resistor. Across the battery the meter is a path of its own, and only its 0.1 Ω holds the current back.' },
      { value: 10, why: 'That is the fuse\'s rating, not the current. The current is set by V ÷ R, whatever the fuse can take.' },
    ] },
    hint: 'Cover I: I = V ÷ R, with R the meter\'s 0.1 Ω.',
    why: 'Across the battery, little but the meter\'s 0.1 Ω holds the current back.\n1. Cover I: I = 12 ÷ 0.1.\n2. Divide: I = 120 A.\nThat is twelve times the 10 A fuse, so it blows.',
    foot: '0.1 Ω and a 10 A fuse are example figures, not a real meter\'s.' },

  { name: 'Never across a supply', mode: 'explore', section: 3,
    text: 'A meter\'s current input is a low-resistance path. Across the battery, 120 A tries to flow: twelve times the 10 A fuse. The fuse blows to protect the meter.\n\nThe rule: **never put an ammeter across a supply**. The easy way to do it by mistake: leave the lead in the A socket, then probe a supply for volts.',
    state: { V: 12, R: 24, meter: 'ammeter-parallel', controls: ['V'] },
    foot: 'A real supply holds some current back; a small cell may not blow the fuse.' },

  { name: 'Measure it dead', mode: 'explore', section: 4,
    text: 'How does a meter read resistance with nothing driving a current? R is V ÷ I, so it needs a current: it pushes a small one of its own. A live supply would add a push the meter knows nothing about.\n\nThe rule: **measure resistance dead**, and isolate the part. Parts in parallel give its current another way round, so it reads low.',
    state: { V: 12, R: 24, meter: 'ohmmeter', triangle: 'VIR', cover: 'R', controls: ['R'] },
    foot: 'Here the supply is out, so nothing else sits across the resistor. On a job, prove dead and disconnect one end first.' },

  { name: 'The meter changes the circuit', mode: 'explore', section: 5,
    text: 'Can the meter change what it measures? Yes. Its 0.1 Ω joins the loop and holds back the very current it reads. That is called [[loading]].\n\nNext to 24 Ω it barely shows. Turn R down to a few ohms, with the 0.1 Ω on and off, and the gap grows. The rule: an ammeter\'s resistance must be **tiny next to the loop\'s**.',
    read: 'Can the meter change what it measures? Yes. Its 0.1 Ω joins the loop and holds back the very current it reads. That is called [[loading]].\n\nNext to 24 Ω it barely shows. Next to a few ohms the gap grows. The rule: an ammeter\'s resistance must be **tiny next to the loop\'s**.',
    state: { V: 6, R: 24, meter: 'ammeter', burden: true, controls: ['R', 'burden'] },
    foot: 'A voltmeter\'s resistance must be huge next to the part\'s.' },

  { name: 'Now you: a 1 Ω loop', mode: 'quiz', section: 5,
    task: 'A 1.5 V cell and a 1 Ω resistor. Without the meter, 1.5 A flows. With the meter\'s 0.1 Ω in series, what does it read?',
    state: { V: 1.5, R: 1, meter: 'ammeter', burden: true, ask: 'I', controls: ['burden'] },
    answer: { value: 1.36, unit: 'A', decimals: 2, slips: [
      { value: 1.5, why: 'That is the current without the meter. Its 0.1 Ω joins the loop, so the loop is 1.1 Ω and less current flows.' },
      { value: 15, why: 'That is 1.5 ÷ 0.1, the meter on its own. In series, the 1 Ω resistor is in the loop too: add them.' },
      { value: 1.65, why: 'That multiplies 1.5 by 1.1. Cover I in the triangle: V sits over R, so divide.' },
    ] },
    hint: 'Add the meter\'s 0.1 Ω to the loop first: I = 1.5 ÷ (1 + 0.1).',
    why: '1. Add the meter\'s resistance: I = 1.5 ÷ (1 + 0.1) = 1.5 ÷ 1.1.\n2. Divide: I = 1.36 A.\nIt reads 1.36 A, not 1.5 A. In the 24 Ω loop it was out by less than half a percent.',
    foot: 'A 1.5 V cell and a 1 Ω resistor are example values; the meter is the same say 0.1 Ω.' },

  { name: 'Volts across, amps in line, ohms dead', mode: 'synthesise', section: 5,
    text: 'Put it together: **volts across, amps in line, ohms dead**. A reading is honest when the meter barely changes the circuit. Count the ammeter\'s own 0.1 Ω: its reading barely moves.\n\nThat settles the kettle. Its flex and element carry the same current. A voltmeter across each would show the element taking almost all the volts, so P = VI puts almost all the heat there.',
    read: 'Put it together: **volts across, amps in line, ohms dead**. A reading is honest when the meter barely changes the circuit.\n\nThat settles the kettle. Its flex and element carry the same current. A voltmeter across each would show the element taking almost all the volts, so P = VI puts almost all the heat there.',
    state: { V: 12, R: 24, meter: 'both', heat: true, controls: ['burden'] },
    foot: 'Say 0.1 Ω and a 10 A fuse on A: example figures, not a real meter\'s.' },

  { name: 'The lead left in A', mode: 'quiz', section: 3,
    task: 'You probe 24 V for volts with the red lead still in A. Say it is 0.1 Ω there, with a 10 A fuse. What current tries to flow?',
    state: { V: 24, R: 24, meter: 'ammeter-parallel', ask: 'I', controls: [] },
    options: [
      { label: '240 A', right: true, why: 'Right. In the A socket the probes join through the meter\'s 0.1 Ω: 24 ÷ 0.1 = 240 A, 24 times its 10 A fuse.' },
      { label: 'None: it reads 24 V', why: 'The lead decides the path. In the A socket the probes join through the meter\'s current input, a low-resistance path, so it sits across the supply as a near short instead of reading volts.' },
      { label: '120 A', why: 'That is the 12 V battery\'s figure. This supply is 24 V, twice the push through the same 0.1 Ω, so twice the current.' },
      { label: '10 A, the most the fuse allows', why: 'A fuse does not hold the current to its rating. V ÷ R sets the current, and the fuse blows because that is far too much for it.' },
    ],
    why: '1. Cover I, with only the meter\'s 0.1 Ω across the supply: I = 24 ÷ 0.1.\n2. Divide: I = 240 A, 24 times the 10 A fuse, so it blows.',
    foot: 'Put the lead back in V straight after any current reading.' },
];
