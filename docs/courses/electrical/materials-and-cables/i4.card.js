// canvas: bh
// Lesson i4, Magnetic materials: a B–H loop for soft steel or a hard magnet material (sketches, no scale on either
// axis; the H slider is a share of the sweep, "40% forward"), the loss view (the soft loop's area an example 100 J/m³,
// a core of 0.01 m³, an example: 1 J each cycle, 50 W at 50 Hz, 60 W at 60 Hz) and a core cut across, solid or in
// two or four insulated sheets (eddy loss about 1/4 and 1/16 of solid; the eddy step opens solid and offers only Solid and Two sheets), with silicon steel and the VIR triangle on
// the silicon step. The card's own example, named as one: a solid core losing 64 W to eddy currents.
// loss = loop area × volume × frequency has four quantities: a rule, never a triangle.
const LESSON = { area: 100, vol: 0.01 };
const STEPS = [
  { name: 'Drive the core', mode: 'explore', section: 1,
    text: 'What happens to a core\'s magnetism when the current goes off? H, along the bottom, is the coil\'s push per metre, in A/m. B, up the side, is how tightly the flux is packed, in tesla.\n\nRaise H from zero. B climbs, then levels off: [[saturation]]. Bring H back to zero. B stays up, because tiny magnetic regions inside, each like a little magnet, stay lined up. That is the [[remanence]].',
    read: 'What happens to a core\'s magnetism when the current goes off? H, along the bottom, is the coil\'s push per metre, in A/m. B, up the side, is how tightly the flux is packed, in tesla.\n\nAs H rises from zero, B climbs, then levels off: saturation. Back at zero H, B stays up, because tiny magnetic regions inside, each like a little magnet, stay lined up. That is the remanence.',
    still: { H: 100 },
    state: { view: 'loop', mat: 'soft', start: 'zero', H: 0, controls: ['H'] },
    foot: 'At saturation the tiny regions are all lined up, so more H adds almost nothing.' },

  { name: 'Close the loop', mode: 'explore', section: 1,
    text: 'How do you clear the remanence? Drive the current the other way. The reverse H that brings B back to zero is the [[coercivity]].\n\nCarry on to saturation the other way, then bring H back up. The path closes into a loop. Sweep a cycle to watch it again.',
    read: 'How do you clear the remanence? Drive the current the other way. The reverse H that brings B back to zero is the coercivity.\n\nCarry on to saturation the other way, then bring H back up. The path closes into a loop.',
    state: { view: 'loop', mat: 'soft', start: 'zero', H: 0, sweep: true, controls: ['sweep'] },
    foot: 'The loop is a sketch with no scale. It shows the pattern, not any real steel\'s numbers.' },

  { name: 'Name the mark', mode: 'quiz', section: 1,
    task: 'The ? marks where the loop crosses the H axis. What is that point called, and what is it measured in?',
    read: 'Take the point where the loop crosses the H axis. What is it called, and what is it measured in?',
    state: { view: 'loop', mat: 'soft', start: 'loop', H: 0, marks: true, ask: 'Hc', controls: [] },
    options: [
      { label: 'Coercivity, in A/m', right: true, why: 'Right. It is a value of H: the reverse push that clears the magnetism. So it is in A/m.' },
      { label: 'Coercivity, in tesla', why: 'The name is right, but not the unit. The point sits on the H axis, so it is a value of H. H is in A/m.' },
      { label: 'Remanence, in tesla', why: 'Remanence is where the loop crosses the B axis: the magnetism left at zero H. This point is on the H axis, where B has come down to zero.' },
      { label: 'Remanence, in A/m', why: 'Remanence sits on the B axis, so it is a flux density, in tesla. This point is on the H axis: the reverse push that brings B to zero.' }],
    why: 'The point is on the H axis, where B has come back to zero. That reverse push is the **coercivity, in A/m**.',
    foot: 'The loop is a sketch, so neither axis has numbers on it.' },

  { name: 'Soft and hard', mode: 'explore', section: 2,
    text: 'Why are some loops narrow and others wide? It depends on the material. A soft material has a low coercivity: a small reverse push flips it. So its loop is narrow.\n\nA hard material needs a very large reverse push to flip it. So it keeps its magnetism, and its loop is wide. Soft and hard here are about magnetism only, not how the metal feels.\n\nSwitch materials, and sweep each one.',
    read: 'Why are some loops narrow and others wide? It depends on the material. A soft material has a low coercivity: a small reverse push flips it. So its loop is narrow.\n\nA hard material needs a very large reverse push to flip it. So it keeps its magnetism, and its loop is wide. Soft and hard here are about magnetism only, not how the metal feels.',
    state: { view: 'loop', mat: 'hard', start: 'zero', H: 0, sweep: true, controls: ['mat', 'sweep'] },
    foot: 'A real hard magnet\'s loop is far wider still than drawn.' },

  { name: 'Which loop for a transformer?', mode: 'quiz', section: 2,
    task: 'On 50 Hz, a transformer core\'s magnetism reverses 100 times a second. Which loop suits it, and why?',
    read: 'On 50 Hz, a transformer core\'s magnetism reverses 100 times a second. Loop A is narrow and loop B is wide. Which suits a transformer core, and why?',
    state: { view: 'loop', both: true, ask: 'which' },
    options: [
      { label: 'A, narrow: it flips easily', right: true, why: 'Right. A transformer core must flip 100 times a second. A narrow loop flips with a small push.' },
      { label: 'B, wide: it holds its magnetism', why: 'Holding its magnetism suits a permanent magnet. A transformer core must flip 100 times a second, so it must let go easily.' },
      { label: 'B, wide: it carries more flux', why: 'The width is not about how much flux it carries. A wide loop needs a big reverse push to flip it. A transformer core must flip easily.' },
      { label: 'A, narrow: it holds its magnetism', why: 'A is right, but not the reason. A narrow loop lets go of its magnetism easily. That is why it can flip 100 times a second.' }],
    why: 'A transformer core must flip easily: **loop A, the narrow, soft one**. Loop B is hard material, for magnets.',
    foot: 'On 50 Hz the magnetism reverses twice each cycle: 100 times a second.' },

  { name: 'The area is heat', mode: 'explore', section: 3,
    text: 'Why does a wide loop waste energy? Swinging the magnetism one way and back takes energy. Not all of it comes back out. The tiny regions resist being swung round, a bit like friction.\n\nThe shaded area is the energy lost as heat each cycle, for each cubic metre of core. A wider loop has more area, so it wastes more. This lost heat is the [[hysteresis loss]]. The rule for it in watts: `loss = loop area × volume × frequency`. Area times volume is the energy each cycle. Times the cycles each second, it is watts.',
    state: { view: 'loop', mat: 'soft', start: 'loop', H: 40, controls: ['mat'] },
    foot: 'An area on this graph is B times H: tesla times A/m works out as J/m³.' },

  { name: 'Heat in a core', mode: 'explore', section: 4,
    text: 'Say a core holds 0.01 m³ of steel, and its loop\'s area is 100 J/m³. How much heat does it make on 50 Hz?\n1. Find the energy each cycle: 100 J/m³ × 0.01 m³ = 1 J.\n2. Count the cycles: 50 Hz is 50 each second.\n3. Multiply: 1 J × 50 each second = **50 W**.\n\nA joule each second is a watt. The load current does not change it.\n\nNow you: run the same core on 60 Hz, as on many ships. Work out the heat, then flip the switch to check.',
    read: 'Say a core holds 0.01 m³ of steel, and its loop\'s area is 100 J/m³. How much heat does it make on 50 Hz?\n1. Find the energy each cycle: 100 J/m³ × 0.01 m³ = 1 J.\n2. Count the cycles: 50 Hz is 50 each second.\n3. Multiply: 1 J × 50 each second = 50 W.\n\nA joule each second is a watt. The load current does not change it.\n\nNow you: run the same core on 60 Hz, as on many ships. Each cycle still loses 1 J, so you should get 1 J × 60 each second = 60 W.',
    state: { view: 'loss', f: 50, controls: ['f'], readouts: ['Ec', 'P'] },
    foot: 'Hysteresis alone makes this heat the whole time the core is switched on.' },

  { name: 'Eddy currents, and thin sheets', mode: 'explore', section: 5,
    text: 'What else heats a core? Steel conducts. The changing flux induces a voltage in it, as in a coil. That drives loops of current round inside: [[eddy currents]], which make heat. Switch from solid to two sheets.\n\nSo cores are built from thin sheets, each insulated by an oxide layer. Each eddy loop must stay inside one sheet, so it is smaller. A smaller loop has less flux through it. So less voltage drives it, and less current flows.\n\nThe rule: eddy loss goes with the square of the sheet thickness. Halve the thickness, and the loss falls to about a quarter.',
    read: 'What else heats a core? Steel conducts. The changing flux induces a voltage in it, as in a coil. That drives loops of current round inside: eddy currents, which make heat. Here the solid core is split into two sheets.\n\nSo cores are built from thin sheets, each insulated by an oxide layer. Each eddy loop must stay inside one sheet, so it is smaller. A smaller loop has less flux through it. So less voltage drives it, and less current flows.\n\nThe rule: eddy loss goes with the square of the sheet thickness. Halve the thickness, and the loss falls to about a quarter.',
    still: { sheets: 2 },
    state: { view: 'eddy', sheets: 1, most: 2, controls: ['sheets'], readouts: ['eddy'] },
    foot: 'The sheets are called laminations. Each is usually a fraction of a millimetre thick.' },

  { name: 'Now you: four sheets', mode: 'quiz', section: 5,
    task: 'Say a solid core loses 64 W to eddy currents. It is rebuilt from four sheets, each a quarter as thick. About how much eddy loss is left?',
    state: { view: 'eddy', sheets: 4, ask: 'eddy', controls: [], readouts: ['eddy'] },
    answer: { value: 4, unit: 'W', decimals: 0, slips: [
      { value: 16, why: 'That scales by the thickness alone: 64 ÷ 4. The loss goes with the thickness squared. A quarter as thick leaves (1/4)², a sixteenth.' },
      { value: 32, why: 'That halves it once. Each sheet is a quarter as thick, and the loss goes with the thickness squared: (1/4)² = 1/16.' }] },
    hint: 'Square the thickness share: (1/4)² = 1/16. Then take that share of 64 W.',
    why: '1. Find the thickness share: each sheet is 1/4 as thick.\n2. Square it: (1/4)² = 1/16.\n3. Scale the loss: 64 W ÷ 16 = **4 W**.',
    foot: '64 W is an example figure for the solid core.' },

  { name: 'Silicon steel', mode: 'explore', section: 6,
    text: 'Why add silicon? Adding 2 to 4% silicon to iron raises its resistivity. The steel resists current more. Think of the VIR triangle: cover I, and `I = V ÷ R`.\n\nThe changing flux sets the voltage round each eddy loop. With more resistance, that voltage drives less current. So the eddy currents, and their heat, get smaller.',
    state: { view: 'eddy', sheets: 2, silicon: true, triangle: 'VIR', cover: 'I', controls: [], readouts: [] },
    foot: 'A typical mains transformer core is soft silicon steel, in thin insulated sheets.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Soft steel flips easily, so its loop is narrow and wastes little heat. A hard material holds its magnetism, so its loop is wide. That suits a permanent magnet.\n\nThin sheets cut the eddy currents, and silicon cuts them further. So a mains transformer core is soft silicon steel, in thin insulated sheets.',
    state: { view: 'loop', both: true },
    foot: 'Both loops are sketches. They show the pattern, not any real steel\'s numbers.' },

  { name: 'Thinner sheets', mode: 'quiz', section: 6,
    task: 'Say a core\'s sheets are made half as thick, of the same steel. What happens to its two losses?',
    state: { view: 'eddy', sheets: 2, ask: 'eddy', controls: [], readouts: ['eddy'] },
    options: [
      { label: 'Eddy loss a quarter; hysteresis the same', right: true, why: 'Right. Thinner sheets shrink the eddy loops. The steel is unchanged, so its loop and its hysteresis loss stay about the same.' },
      { label: 'Both losses about a quarter', why: 'Thinner sheets only break up the eddy-current paths. Hysteresis loss comes from the steel\'s loop. The steel is unchanged, so that loss stays about the same.' },
      { label: 'Eddy loss halves; hysteresis the same', why: 'Hysteresis is right, but eddy loss goes with the thickness squared. Half as thick leaves (1/2)², about a quarter.' },
      { label: 'Hysteresis falls; eddy loss the same', why: 'That swaps them. The sheets break up eddy-current paths, so eddy loss falls. The steel, and so its loop, is unchanged.' }],
    why: 'Eddy loss goes with the thickness squared: (1/2)² = **1/4**. The same steel keeps **the same hysteresis loss**.',
    foot: 'The heat in the copper windings is extra: this is the core alone.' },
];

// Keep each number on its line with its unit (J/m³, m³, W, Hz, A/m), and each × or ÷ with the number after it.
STEPS.forEach(function (d) {
  var nb = function (s) { return s.replace(/(\d) (?=(?:J\/m³|m³|W|Hz|A\/m|J)(?![A-Za-z]))/g, '$1 ').replace(/ ([×÷]) /g, ' $1 '); };
  ['text', 'read', 'task', 'why', 'hint', 'foot'].forEach(function (k) { if (typeof d[k] === 'string') d[k] = nb(d[k]); });
  (d.options || []).forEach(function (o) { o.label = nb(String(o.label)); if (o.why) o.why = nb(o.why); });
});
