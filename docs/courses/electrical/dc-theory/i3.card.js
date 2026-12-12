// canvas: ladder
// Lesson i3: Units, prefixes and powers of ten. The prefix ladder, G at the top to p at the bottom.
const STEPS = [
  { name: 'Units built from units', mode: 'explore', section: 1,
    text: 'What is an ohm, really? It is just a volt for each amp. The circuit units tie together like that: an amp is a coulomb each second, and a volt is a joule for each coulomb.\n\nEach unit on its own, with nothing in front, is the **plain unit**. It sits on the rung with no prefix.',
    state: { value: 1, unit: 'Ω', from: '', controls: ['unit'] },
    foot: 'Coulombs, amps, volts, ohms, siemens, joules and watts are all SI units.' },

  { name: 'Each rung is × 1000', mode: 'explore', section: 2,
    text: 'Why write 4.7 kΩ, and not the long way with all its zeros? The k in front is a [[prefix]]: a letter that stands for a multiple or a fraction of the unit.\n\nThe rule to remember: **each rung is × 1000**. So 1 kΩ is 1000 Ω, and 1 A is 1000 mA. Take the value down a rung and watch its number grow 1000 times.',
    read: 'Why write 4.7 kΩ, and not the long way with all its zeros? The k in front is a [[prefix]]: a letter that stands for a multiple or a fraction of the unit.\n\nThe rule to remember: **each rung is × 1000**. So 1 kΩ is 1000 Ω, and 1 A is 1000 mA.',
    state: { value: 1000, unit: 'Ω', from: 'k', to: '', controls: ['to'] },
    foot: 'Kilowatts on a heater, megohms on an insulation test, milliamps on an RCD.' },

  { name: 'Microfarads to nanofarads', mode: 'quiz', section: 2,
    task: 'Write 1 µF in nanofarads.',
    state: { value: 1e-6, unit: 'F', from: 'µ', to: 'n', ask: 'n' },
    options: [
      { label: '1,000 nF', right: true, why: 'Right. Down one rung is × 1000: smaller pieces, so more of them.' },
      { label: '0.001 nF', why: 'That goes the wrong way. A nanofarad is smaller than a microfarad, so it takes more of them, not fewer. Down a rung multiplies by 1000.' },
      { label: '10 nF', why: 'That moves the point one place. Each rung is three places: × 1000, not × 10.' },
      { label: '1,000,000 nF', why: 'That counts two rungs. µ and n sit next to each other, one rung apart, so it is × 1000 just once.' },
    ],
    why: 'µ to n is one rung down. Down a rung is × 1000: 1 µF = 1 × 1000 = 1000 nF.' },

  { name: 'Count the rungs, shift the point', mode: 'explore', section: 3,
    text: 'Down a rung, the number grows 1000 times: smaller pieces, so more of them. Up a rung, it shrinks 1000 times. Each rung shifts the point three places.\n\nTake a 30 mA RCD:\n1. Count the rungs: mA up to A is one.\n2. Up means divide: I = 30 ÷ 1000.\n3. Shift the point three places left: I = **0.03 A**.',
    state: { value: 0.03, unit: 'A', from: 'm', to: '', controls: ['to'] },
    foot: '30 mA is an example RCD rating.' },

  { name: 'Now you: 4.7 kΩ', mode: 'quiz', section: 3,
    task: 'Write 4.7 kΩ in ohms.',
    state: { value: 4700, unit: 'Ω', from: 'k', to: '', ask: 'n' },
    answer: { value: 4700, unit: 'Ω', decimals: 0, slips: [
      { value: 0.0047, why: 'That goes the wrong way. An ohm is smaller than a kilohm, so it takes more of them. Down a rung multiplies by 1000.' },
      { value: 47, why: 'That shifts the point one place. One rung is three places, so 4.7 becomes 4700.' },
      { value: 4.7, why: 'That is the number on the kilo rung. In plain ohms, one rung down, it is 1000 times bigger.' },
    ] },
    hint: 'kΩ down to Ω is one rung, so multiply by 1000.',
    why: '1. Count the rungs: kΩ down to Ω is one.\n2. Down means multiply: R = 4.7 × 1000.\n3. Shift the point three places right: R = 4700 Ω.' },

  { name: 'Powers of ten', mode: 'explore', section: 4,
    text: 'How do you write 0.000 000 47 F without counting zeros? Use a power of ten. Read 10⁻⁷ as "ten to the minus seven". The rule: × 10ⁿ shifts the point n places right, and × 10⁻ⁿ shifts it n places left.\n\nA front number between 1 and 10, times a power of ten, is [[scientific notation]]: **4.7 × 10⁻⁷ F**. Slide the value and both forms change together.',
    read: 'How do you write 0.000 000 47 F without counting zeros? Use a power of ten. Read 10⁻⁷ as "ten to the minus seven". The rule: × 10ⁿ shifts the point n places right, and × 10⁻ⁿ shifts it n places left.\n\nA front number between 1 and 10, times a power of ten, is [[scientific notation]]: **4.7 × 10⁻⁷ F**.',
    state: { value: 4.7e-7, unit: 'F', from: '', readouts: ['sci'], controls: ['value'] },
    foot: '0.000 000 47 F is an example value.' },

  { name: 'Engineering notation', mode: 'quiz', section: 4,
    task: 'Its cousin, [[engineering notation]], keeps the power to a multiple of three, so it always matches a rung. Write 4.7 × 10⁻⁷ F in nanofarads.',
    state: { value: 4.7e-7, unit: 'F', from: '', to: 'n', ask: 'n' },
    answer: { value: 470, unit: 'nF', decimals: 0, slips: [
      { value: 4.7, why: 'That reads 10⁻⁷ as if it were nano. Nano is 10⁻⁹, two powers further down, so the front number grows 100 times: 470.' },
      { value: 0.47, why: 'That stops a rung short: 0.47 is the number on the micro rung. Nano is one more rung down, so × 1000 again.' },
      { value: 47, why: 'That shifts the point one place too few. Going from 10⁻⁷ to 10⁻⁹ takes two places, so 4.7 becomes 470.' },
    ] },
    hint: 'Make the power −9. 10⁻⁷ is 100 times 10⁻⁹, so the front number grows 100 times.',
    why: '1. Make the power a multiple of three: 10⁻⁷ = 100 × 10⁻⁹.\n2. Rewrite it: 4.7 × 10⁻⁷ F = 4.7 × 100 × 10⁻⁹ F = 470 × 10⁻⁹ F.\n3. Read the rung: 10⁻⁹ is n, so it is 470 nF.' },

  { name: 'Multiplying powers', mode: 'explore', section: 5,
    text: 'What if a sum mixes powers? The rule: to multiply, times the fronts and **add the powers**. To divide, divide the fronts and take the powers away.\n\nTake 2.2 MΩ down two rungs:\n1. Each rung is × 10³: R = 2.2 × 10³ × 10³ Ω.\n2. Add the powers: R = 2.2 × 10³⁺³ = 2.2 × 10⁶ Ω.\n3. Shift the point six places right: R = **2,200,000 Ω**.',
    state: { value: 2.2e6, unit: 'Ω', from: 'M', to: '', readouts: ['sci'], controls: ['to'] },
    foot: 'Divide the same way: 1 ÷ (1.6 × 10⁻¹⁹) = 0.625 × 10¹⁹, about 6.25 × 10¹⁸ electrons in a coulomb.' },

  { name: 'Plain units in, prefix out', mode: 'explore', section: 6,
    text: 'How do prefixes go into a formula? Turn every value into its plain unit first. Take the conductance of a 2 kΩ coil:\n1. Turn kΩ into Ω: R = 2 × 1000 = 2000 Ω.\n2. Use the rule: G = 1 ÷ R = 1 ÷ 2000 = 0.0005 S.\n3. Give it a prefix, one rung down: G = **0.5 mS**.',
    state: { value: 2000, unit: 'Ω', from: 'k', to: '', controls: ['to'] },
    foot: 'Skip the first step and 1 ÷ 2 gives 0.5 S: a thousand times too big.' },

  { name: 'Any value, any rung', mode: 'synthesise', section: 6,
    text: 'Put it together. Every prefix stands for a power of ten, and each rung is × 1000: down a rung multiplies the number by 1000, and up a rung divides it.\n\nSet any value, then take it up or down the ladder.',
    read: 'Put it together. Every prefix stands for a power of ten, and each rung is × 1000: down a rung multiplies the number by 1000, and up a rung divides it.',
    state: { value: 4700, unit: 'Ω', from: 'k', controls: ['to', 'value'] },
    foot: 'A kettle sum mixes kilowatts and small resistances: the ladder keeps the zeros straight.' },

  { name: 'Small m, capital M', mode: 'quiz', section: 6,
    task: 'Plain units first. Write 5 mΩ in ohms.',
    state: { value: 0.005, unit: 'Ω', from: 'm', to: '', ask: 'n' },
    options: [
      { label: '0.005 Ω', right: true, why: 'Right. Small m is milli, a thousandth: up one rung, ÷ 1000.' },
      { label: '5,000,000 Ω', why: 'That reads the small m as a capital M. M is mega, a million; m is milli, a thousandth. Five million ohms would be 5 MΩ.' },
      { label: '5,000 Ω', why: 'That goes the wrong way. An ohm is bigger than a milliohm, so it takes fewer of them. Up a rung divides by 1000.' },
      { label: '0.5 Ω', why: 'That shifts the point one place. One rung is three places, so 5 becomes 0.005.' },
    ],
    why: 'm is milli, 10⁻³. mΩ up to Ω is one rung, so divide by 1000: 5 ÷ 1000 = 0.005 Ω.' },
];
