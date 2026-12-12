// canvas: cable
// Lesson i5, Cable construction and rating, on the swa view: an XLPE steel wire armoured cable, its heat
// arrows and its thermometer. The model is the lesson's: rated 100 A alone in 30 °C air (an example value),
// so the rise above the air is 60 degrees × (I ÷ 100 A)² × how hard the way out is (alone 1, in a bunch 2,
// in thermal insulation 4: example values). Each question's case is one no earlier step shows with its
// readout: 100 A in 20 °C air, a PVC cable at 50 A, 100 A in a bunch, PVC in 45 °C air, 70 A in a bunch in
// 40 °C air. At most two controls and two readouts a step, so each fits a laptop screen.
const STEPS = [
  { name: 'Why so many layers?', mode: 'explore', section: 1,
    text: 'Why does an armoured cable need so many layers? Each layer has its own job. The copper carries the current. The XLPE round each core holds back the voltage. The PVC bedding is a barrier between the insulation and the armour. The steel armour takes the knocks. The PVC sheath keeps out sunlight and water.\n\nAnd the heat must pass through every layer to get out. Drag the current: more current makes thicker heat arrows.',
    read: 'Why does an armoured cable need so many layers? Each layer has its own job. The copper carries the current. The XLPE round each core holds back the voltage. The PVC bedding is a barrier between the insulation and the armour. The steel armour takes the knocks. The PVC sheath keeps out sunlight and water.\n\nAnd the heat must pass through every layer to get out. The arrows carry it, thicker for more current.',
    state: { view: 'swa', I: 50, Ta: 30, way: 'alone', controls: ['I'], readouts: [] },
    foot: 'The armour is earthed, so it may also serve as the protective conductor.' },

  { name: 'Heat in, heat out', mode: 'explore', section: 2,
    text: 'Why does a loaded cable warm up, then stop? At switch-on it is as cool as the air, so almost no heat escapes. So it warms up. The hotter it gets, the faster heat escapes. It goes in step: twice the rise above the air lets out twice the heat.\n\nIt settles where the heat escaping equals the heat made. That is its [[balance temperature]]. Drag the current and watch where it settles.',
    read: 'Why does a loaded cable warm up, then stop? At switch-on it is as cool as the air, so almost no heat escapes. So it warms up. The hotter it gets, the faster heat escapes. It goes in step: twice the rise above the air lets out twice the heat.\n\nIt settles where the heat escaping equals the heat made. That is its [[balance temperature]]. More current settles it hotter.',
    state: { view: 'swa', I: 50, Ta: 30, way: 'alone', controls: ['I'], readouts: ['T'] },
    foot: 'A mug of tea cools fastest while it is hottest, for the same reason.' },

  { name: 'Double the current', mode: 'quiz', section: 2,
    text: 'The copper makes heat: `P = I²R`. Heat escapes in step with the rise above the air. Say that in 20\u00a0°C air, 50 A settles it at 35\u00a0°C, 15 degrees above the air.',
    task: 'Double it to 100 A. Where does it settle?',
    read: 'The copper makes heat: `P = I²R`. Heat escapes in step with the rise above the air. Say that in 20\u00a0°C air, 50 A settles it at 35\u00a0°C, 15 degrees above the air. Double it to 100 A. Where does it settle?',
    options: [
      { label: '50\u00a0°C', why: 'That doubles the rise, from 15 to 30 degrees. But the heat goes with the current squared. Twice the current makes four times the heat, so four times the rise.' },
      { label: '70\u00a0°C', why: 'That doubles the temperature itself. What grows is the rise above the air. It grows four times: 4 × 15 = 60 degrees.' },
      { label: '80\u00a0°C', right: true, why: 'Right. Twice the current makes 2 × 2 = 4 times the heat. Letting it out takes 4 times the rise: 4 × 15 = 60 degrees.' },
    ],
    why: '1. Twice the current, 4 times the heat.\n2. So the rise is 4 × 15 = 60 degrees.\n3. Add the air: 20 + 60 = **80\u00a0°C**.',
    state: { view: 'swa', I: 100, Ta: 20, way: 'alone', ask: 'T', controls: [], readouts: ['T'] },
    foot: 'In P = I²R, P is the heat made each second, in watts.' },

  { name: 'The rating: 90\u00a0°C', mode: 'explore', section: 3,
    text: 'So what sets the rating? The insulation is the part heat damages, so it sets the limit. XLPE may run to 90\u00a0°C, and PVC to 70\u00a0°C. The [[current rating]] is the current that settles the conductor exactly at that limit.\n\nHere, 100 A alone in 30\u00a0°C air sits on the 90\u00a0°C line. Run 10% over, and the heat is 1.1 × 1.1 = 1.21 times: 21% more.',
    state: { view: 'swa', I: 100, Ta: 30, way: 'alone', controls: ['I'], readouts: ['T', 'Iz'] },
    foot: '100 A in 30\u00a0°C air is an example rating, not a real cable\'s.' },

  { name: 'Now you: a PVC cable', mode: 'quiz', section: 3,
    task: 'A PVC cable is also rated 100 A in 30\u00a0°C air. So 100 A takes it to its 70\u00a0°C limit. Where does it settle at 50 A?',
    answer: { value: 40, unit: '°C', decimals: 0, slips: [
      { value: 50, why: 'That halves the rise, from 40 to 20 degrees. The heat goes with the current squared. Half the current makes a quarter of the heat, so a quarter of the rise.' },
      { value: 35, why: 'That halves the whole temperature. Only the rise above the air shrinks. It shrinks to a quarter: 40 ÷ 4 = 10 degrees.' },
      { value: 10, why: 'That is the rise on its own. Add the 30\u00a0°C air: 30 + 10 = 40\u00a0°C.' },
      { value: 45, why: 'That is the XLPE cable\'s figure, with its 60-degree rise. This PVC cable rises only 40 degrees at 100 A, to its 70\u00a0°C limit.' },
      { value: 17.5, why: 'That quarters the whole temperature. Only the rise above the air shrinks to a quarter. The 30\u00a0°C air stays as it is.' },
    ] },
    hint: 'Find the rise at 100 A: 70 − 30 = 40 degrees. Half the current gives a quarter of that rise.',
    why: '1. Find the rise at 100 A: 70 − 30 = 40 degrees.\n2. Half the current makes a quarter of the heat: 40 ÷ 4 = 10 degrees.\n3. Add the air: 30 + 10 = **40\u00a0°C**.',
    state: { view: 'swa', ins: 'pvc', I: 50, Ta: 30, way: 'alone', ask: 'T', controls: [], readouts: ['T'] },
    foot: 'The PVC cable is an example, rated the same as the XLPE one.' },

  { name: 'Hot copper, more volt drop', mode: 'explore', section: 3,
    text: 'Warm copper has more resistance. So a hot cable makes more heat than its cold resistance suggests.\n\nIts volt drop grows too. Cover V on the triangle: `V = I × R`. I and R sit side by side, so multiply. The same current through a bigger R drops more volts.',
    state: { view: 'swa', I: 100, Ta: 30, way: 'alone', triangle: 'VIR', cover: 'V', controls: ['I'], readouts: ['T'] },
    foot: 'In hot copper the atoms shake harder, so the electrons bump into them more.' },

  { name: 'Hot air, a bunch, insulation', mode: 'explore', section: 4,
    text: 'Why does the same cable carry less in a hot room, a bunch or a loft? Hot air leaves fewer degrees to climb. That gap is the [[headroom]]: the limit minus the air. So less heat can escape at the limit, and it must carry less. In a bunch, cables warm each other. Thermal insulation holds the heat in.\n\nPut the cable in insulation. The same 50 A now takes it to 90\u00a0°C.',
    read: 'Why does the same cable carry less in a hot room, a bunch or a loft? Hot air leaves fewer degrees to climb. That gap is the [[headroom]]: the limit minus the air. So less heat can escape at the limit, and it must carry less. In a bunch, cables warm each other. Thermal insulation holds the heat in.\n\nIn insulation, the same 50 A takes it to 90\u00a0°C.',
    state: { view: 'swa', I: 50, Ta: 30, way: 'alone', controls: ['way'], readouts: ['T', 'Iz'] },
    foot: 'In Iz = It × Ca × Cg × Ci, the factors Ca, Cg and Ci allow for these three.' },

  { name: '100 A in a bunch', mode: 'quiz', section: 4,
    task: 'On the picture, a bunch makes the way out twice as hard. Alone in 30\u00a0°C air, 100 A sits 60 degrees above the air. Where does 100 A settle in a bunch?',
    answer: { value: 150, unit: '°C', decimals: 0, slips: [
      { value: 120, why: 'That is the rise on its own. Add the 30\u00a0°C air: 30 + 120 = 150\u00a0°C.' },
      { value: 90, why: 'That is alone in air. In a bunch the way out is twice as hard, so the rise doubles to 120 degrees.' },
      { value: 180, why: 'That doubles the whole temperature. Only the rise doubles: 2 × 60 = 120 degrees. Then add the 30\u00a0°C air.' },
      { value: 270, why: 'That uses four times, the figure for thermal insulation. A bunch is drawn twice as hard: 2 × 60 = 120 degrees.' },
    ] },
    hint: 'Double the 60-degree rise, then add the 30\u00a0°C air.',
    why: '1. A bunch doubles the rise: 2 × 60 = 120 degrees.\n2. Add the air: 30 + 120 = **150\u00a0°C**.\nThat is 60 degrees over XLPE\'s 90\u00a0°C. The same 100 A that was fine alone is far too hot here.',
    state: { view: 'swa', I: 100, Ta: 30, way: 'bunched', ask: 'T', controls: [], readouts: ['T'] },
    foot: 'A real bunch matters more the more cables it holds and the closer they sit.' },

  { name: 'The square-root rule', mode: 'explore', section: 5,
    text: 'How much does a hotter room cut the rating? At the limit, heat escaping goes with the headroom. Heat made goes with the current squared. They are equal at the rating. So the rating goes with the square root of the headroom:\n`new rating = old rating × √(new headroom ÷ old headroom)`.\n1. Headrooms in 50\u00a0°C air: 90 − 50 = 40, and 90 − 30 = 60.\n2. Put them in: new rating = 100 × √(40 ÷ 60).\n3. Divide: new rating = 100 × √0.667.\n4. Take the root: new rating = 100 × 0.816 = **81.6 A**.',
    state: { view: 'swa', I: 100, Ta: 50, way: 'alone', controls: ['Ta'], readouts: ['T', 'Iz'] },
    foot: 'You need only the limit and the two air temperatures, not the cable\'s size.' },

  { name: 'Now you: PVC in 45\u00a0°C air', mode: 'quiz', section: 6,
    task: 'A PVC cable is rated 100 A in 30\u00a0°C air. Its limit is 70\u00a0°C. What can it carry in 45\u00a0°C air?',
    answer: { value: 79.1, unit: 'A', decimals: 1, accept: [79], slips: [
      { value: 62.5, why: 'That skips the square root. The heat made goes with the current squared, so take the root: √0.625 = 0.791.' },
      { value: 81.6, why: 'That is XLPE\'s figure in 50\u00a0°C air, and also what dividing the air temperatures gives. What matters is the degrees left before PVC\'s limit: 70 − 45 = 25 and 70 − 30 = 40.' },
      { value: 86.6, why: 'That uses XLPE\'s 90\u00a0°C limit. This is PVC, made for 70\u00a0°C, so its headrooms are 25 and 40 degrees.' },
      { value: 126.5, why: 'That puts the headrooms upside down. Warmer air leaves less headroom, so the rating must fall.' },
    ] },
    hint: 'Headroom is the limit minus the air: 70 − 45 and 70 − 30. Then take the square root of their ratio.',
    why: '1. Find the headrooms: 70 − 45 = 25, and 70 − 30 = 40.\n2. Put them in: new rating = 100 × √(25 ÷ 40).\n3. Divide: new rating = 100 × √0.625.\n4. Take the root: new rating = 100 × 0.791 = **79.1 A**.',
    state: { view: 'swa', ins: 'pvc', I: 50, Ta: 45, way: 'alone', ask: 'Iz', controls: [], readouts: ['Iz'] },
    foot: 'PVC loses more in hot air than XLPE, because it starts with less headroom.' },

  { name: 'Put together', mode: 'synthesise', section: 6,
    text: 'A cable settles where the heat escaping equals the heat made. Its rating is the current that settles it at the insulation\'s limit. Hot air, bunching and thermal insulation all lower it.\n\nSo the same cable has a different rating in each place. Move the current and the way out, and watch both readouts.',
    read: 'A cable settles where the heat escaping equals the heat made. Its rating is the current that settles it at the insulation\'s limit. Hot air, bunching and thermal insulation all lower it.\n\nSo the same cable has a different rating in each place.',
    state: { view: 'swa', I: 50, Ta: 30, way: 'alone', controls: ['I', 'way'], readouts: ['T', 'Iz'] },
    foot: 'For a real cable, use the correction factors you already use. They allow for the same heat balance.' },

  { name: 'Is 70 A safe here?', mode: 'quiz', section: 6,
    task: 'An XLPE cable is rated 100 A alone in 30\u00a0°C air. Here it carries 70 A in a bunch, in 40\u00a0°C air. Does it stay under 90\u00a0°C?',
    options: [
      { label: 'Yes: it settles near 69\u00a0°C', why: 'That leaves out the bunch. On the picture, a bunch makes the way out twice as hard. So the rise doubles, from 29.4 to 58.8 degrees.' },
      { label: 'Yes: it settles near 89\u00a0°C', why: 'That puts the rise on 30\u00a0°C air. Here the air is 40\u00a0°C, so the 58.8-degree rise takes it to about 99\u00a0°C.' },
      { label: 'No: it settles near 99\u00a0°C', right: true, why: 'Right. The rise is 60 × 0.49 × 2 = 58.8 degrees. On 40\u00a0°C air that is about 99\u00a0°C, over 90\u00a0°C.' },
      { label: 'No: it settles near 124\u00a0°C', why: 'That grows the rise in step with the current. The heat goes with the current squared: 0.7 × 0.7 = 0.49, not 0.7.' },
    ],
    why: '1. Rise alone: 60 × 0.7² = 29.4 degrees.\n2. In a bunch, double it: 58.8 degrees.\n3. Add the air: 40 + 58.8 ≈ **99\u00a0°C**, too hot.',
    state: { view: 'swa', I: 70, Ta: 40, way: 'bunched', ask: 'T', controls: [], readouts: ['T'] },
    foot: 'The worst stretch of a route sets the rating for the whole run.' },
];
