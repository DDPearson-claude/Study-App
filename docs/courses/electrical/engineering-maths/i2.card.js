// canvas: mesh
// Lesson i2: Matrices for networks. The panel works the network with a 1 Ω link: the three mesh equations, the grid
// (6, −3, −2 / −3, 6, −1 / −2, −1, 6), the calculator's answers (7, 4 and 3 A), the 2 by 2 of two supplies sharing a
// load (det 32, I_A = 4 A), the small dets 35, −20 and 15 (det 120), Cramer's 840, 480 and 360, the link's 1 A and the
// volts check (17, 9 and 8 V); its "now you" is a 2 Ω link (det 155, about 0.77 A). So the card's questions use a 5 Ω
// link, named as an example: mesh 2's equation 0 = −3I₁ + 10I₂ − 5I₃; the small det left by −3, −40 (with 75 and 35,
// det 260); I₁ = 1800 ÷ 260 = 6.92 A; I₃ = 840 ÷ 260 = 3.23 A; I₂ = 3.69 A, so about 0.46 A in the link, B to C.
const LESSON = { link: { min: 1, max: 5, step: 1, value: 1 } };
const STEPS = [
  { name: 'Three meshes, three equations', mode: 'explore', section: 1,
    text: 'How much current flows in the link, and which way? Give each mesh a clockwise current. Then use the loop rule round each one. The rule: EMF = your current × all your mesh\'s ohms, minus each neighbour\'s current × the ohms you share.\n\nMesh 1 has 1 + 2 + 3 = 6 Ω. It shares 3 Ω with mesh 2 and 2 Ω with mesh 3. So `24 = 6I₁ − 3I₂ − 2I₃`.\n\nSlide the link. Meshes 2 and 3 both run through it, so both their equations change.',
    read: 'How much current flows in the link, and which way? Give each mesh a clockwise current. Then use the loop rule round each one. The rule: EMF = your current × all your mesh\'s ohms, minus each neighbour\'s current × the ohms you share.\n\nMesh 1 has 1 + 2 + 3 = 6 Ω. It shares 3 Ω with mesh 2 and 2 Ω with mesh 3. So `24 = 6I₁ − 3I₂ − 2I₃`.\n\nMeshes 2 and 3 both run through the link. So when the link changes, both their equations change.',
    state: { right: 'eqs', mesh: 1, Rlink: 1, controls: ['Rlink'] },
    foot: 'Example values, chosen to keep the sums tidy: a 24 V DC supply with 1 Ω inside it.' },

  { name: 'Mesh 2 with a 5 Ω link', mode: 'quiz', section: 1,
    task: 'Now the link is 5 Ω. What is mesh 2\'s equation?',
    state: { right: 'none', mesh: 2, Rlink: 5, ask: 'eq2', controls: [] },
    options: [
      { label: '0 = −3I₁ + 10I₂ − 5I₃', right: true, why: 'Its whole ohms are 3 + 5 + 2 = 10. It shares 3 Ω with mesh 1 and the 5 Ω link with mesh 3.' },
      { label: '0 = 3I₁ + 10I₂ + 5I₃', why: 'That gives the shared ohms a plus. Both mesh currents run clockwise, so in a shared part they run opposite ways. Each neighbour\'s current is taken away.' },
      { label: '0 = −3I₁ + 6I₂ − 5I₃', why: 'That keeps mesh 2\'s old total, from the 1 Ω link. Its whole ohms are load B, the link and load C: 3 + 5 + 2 = 10 Ω.' },
      { label: '0 = −3I₁ + 10I₂ − 1I₃', why: 'That changes the total but not the shared part. Meshes 2 and 3 share the link, which is now 5 Ω. So I₃\'s place takes −5.' },
    ],
    why: '1. Add its whole ohms: 3 + 5 + 2 = 10 Ω.\n2. Take away the shared 3 Ω and 5 Ω.\n3. No supply, so 0 on the left: **0 = −3I₁ + 10I₂ − 5I₃**.',
    foot: 'The 5 Ω link is an example value, at the top of the slider.' },

  { name: 'Write it as a grid', mode: 'explore', section: 2,
    text: 'What if you wrote down only the numbers? Keep I₁, I₂ and I₃ in the same order in every equation. Then you can leave the letters out. A grid of numbers like this is a [[matrix]].\n\nThe diagonal holds each mesh\'s whole ohms. Every other place holds minus the ohms two meshes share. Slide the link: four places change together.',
    read: 'What if you wrote down only the numbers? Keep I₁, I₂ and I₃ in the same order in every equation. Then you can leave the letters out. A grid of numbers like this is a [[matrix]].\n\nThe diagonal holds each mesh\'s whole ohms. Every other place holds minus the ohms two meshes share. When the link changes, four places change together.',
    state: { right: 'grid', diag: true, Rlink: 1, controls: ['Rlink'] },
    foot: 'So the grid mirrors across its diagonal. If yours does not, look for a slip.' },

  { name: 'Let the calculator solve it', mode: 'explore', section: 3,
    text: 'What is the simplest way to solve the grid? Let your calculator do it.\n1. Put it in EQN mode, with 3 unknowns.\n2. Key in row 1: 6, −3, −2, then 24.\n3. Key in rows 2 and 3 the same way.\n4. Read the answers: I₁ = 7 A, I₂ = 4 A and I₃ = 3 A.\nSo the real skill is writing the grid correctly.',
    state: { right: 'grid', Rlink: 1, values: true },
    foot: 'On a Casio fx-570MS or fx-991MS, EQN mode takes up to three unknowns. Other calculators differ, so check yours.' },

  { name: 'One number from a grid', mode: 'explore', section: 4,
    text: 'Can a whole grid boil down to one number? Yes, if it is square, with as many rows as columns. That number is its [[determinant]], written det. You need it to check the calculator by hand, with Cramer\'s rule.\n\nFor a 2 by 2: top-left × bottom-right, minus top-right × bottom-left. Remember the two supplies sharing a load? Its grid was 6, −4 over −4, 8. So det = 6 × 8 − (−4) × (−4) = 48 − 16 = **32**.',
    state: { view: 'two' },
    foot: 'Any two-mesh network gives a 2 by 2 grid like this one.' },

  { name: 'Now you: a small det', mode: 'quiz', section: 4,
    text: 'A 3 by 3 takes more working. Take each top-row number in turn. Cross out its row and column. Then find the det of the 2 by 2 left.',
    task: 'With the 5 Ω link, what small det does the top-middle −3 leave?',
    state: { Rlink: 5, minor: 2, ask: 'minor' },
    answer: { value: -40, decimals: 0, slips: [
      { value: -20, why: 'That works (−5) × (−2) as −10. Two minuses make a plus, so (−5) × (−2) = 10. Then −30 − 10 = −40.' },
      { value: 40, why: 'That takes the products the wrong way round. Start with top-left × bottom-right: (−3) × 10 = −30. Then take away (−5) × (−2) = 10.' },
      { value: 20, why: 'That works (−3) × 10 as +30. A minus times a plus is a minus: −30. Then −30 − 10 = −40.' },
    ] },
    hint: 'Top-left × bottom-right, minus top-right × bottom-left: (−3) × 10 − (−5) × (−2).',
    why: '1. Cross out row 1 and column 2: −3, −5 over −2, 10 are left.\n2. Multiply each diagonal: (−3) × 10 = −30, and (−5) × (−2) = 10.\n3. Take the second away: −30 − 10 = **−40**.',
    foot: 'The 5 Ω link is an example value.' },

  { name: 'Add them with the signs', mode: 'explore', section: 4,
    text: 'Now multiply each small det by its top-row number. Then add them, with the signs plus, minus, plus. With the 5 Ω link the small dets are 75, −40 and 35.\n1. Write it: det = 6 × 75 − (−3) × (−40) + (−2) × 35.\n2. Multiply out: det = 450 − 120 − 70.\n3. Add up: det = **260**.',
    state: { Rlink: 5, expand: true },
    foot: 'A det of 0 means there is no single answer. If you get one, recheck the grid.' },

  { name: 'Cramer\'s rule', mode: 'explore', section: 5,
    text: 'How do you get one current from dets? Swap that current\'s column for the EMF column. Then divide.\nThe rule: current = det with its column swapped ÷ det of the grid. That is [[Cramer\'s rule]].\n1. Swap column 1 for 24, 0, 0.\n2. Expand along the top row. The other two small grids each keep a column of zeros, so they come to 0. So det = 24 × 75 = 1800.\n3. Divide: I₁ = 1800 ÷ 260 = **6.92 A**.',
    state: { Rlink: 5, cramer: 1 },
    foot: 'With the 1 Ω link I₁ was 7 A. So the bigger link barely changes the supply\'s current.' },

  { name: 'Now you: I₃ by Cramer', mode: 'quiz', section: 5,
    task: 'Now you. Swap column 3 for the EMFs, 24, 0 and 0. What is I₃, in amps?',
    state: { Rlink: 5, cramer: 3, ask: 'D3' },
    answer: { value: 3.23, unit: 'A', decimals: 2, slips: [
      { value: 0.31, why: 'That divides the wrong way: 260 ÷ 840. The swapped det goes on top: 840 ÷ 260.' },
      { value: -3.23, why: 'The third term takes a plus: the signs go plus, minus, plus. So the swapped det is +840.' },
      { value: -0.46, why: 'That works 10 × (−2) as +20. It is −20, so the small det is 15 − (−20) = 35. Then 24 × 35 = 840.' },
      { value: 6.92, why: 'That uses the small det for column 1, 75. Here the 24 sits top-right. It leaves −3, 10 over −2, −5, whose det is 35.' },
    ] },
    hint: 'Only the 24 counts. It leaves −3, 10 over −2, −5. Find that small det, multiply by 24, then divide by 260.',
    why: '1. Expand along the top row. Only the 24 counts: it leaves −3, 10 over −2, −5.\n2. Find that small det: (−3) × (−5) − 10 × (−2) = 15 + 20 = 35.\n3. Multiply: det = 24 × 35 = 840.\n4. Divide: I₃ = 840 ÷ 260 = **3.23 A**.',
    foot: 'Your calculator\'s EQN mode gives the same I₃ from the same grid.' },

  { name: 'Read the answers and check', mode: 'synthesise', section: 6,
    text: 'Which way does the link\'s current flow? Go back to the 1 Ω link. Along the link, I₂ runs from B to C and I₃ runs back. So it carries the difference: I₂ − I₃ = 4 − 3 = 1 A, from B to C.\n\nCheck it with volts. The terminals sit at 24 − 7 × 1 = 17 V. Load B gets 17 − 4 × 2 = 9 V. Load C gets 17 − 3 × 3 = 8 V. So 1 V drives 1 A through the 1 Ω link. It agrees.',
    state: { right: 'grid', Rlink: 1, values: true, amps: true, nodes: true },
    foot: 'Every route between the same two points must give the same voltage.' },

  { name: 'Last one: the 5 Ω link', mode: 'quiz', section: 6,
    task: 'At 5 Ω, I₂ = 3.69 A and I₃ = 3.23 A. What current flows in the link, and which way?',
    state: { right: 'grid', Rlink: 5, amps: 'link', ask: 'Ilink' },
    options: [
      { label: '0.46 A, from load B to load C', right: true, why: 'The link carries the difference, 3.69 − 3.23 = 0.46 A. I₂ is the bigger one, and it runs from B to C.' },
      { label: '0.46 A, from load C to load B', why: 'The size is right, but not the way. Along the link, I₂ runs from B to C and I₃ runs back. I₂ is bigger, so the difference flows from B to C.' },
      { label: '6.92 A, from load B to load C', why: 'That adds I₂ and I₃. In this network that happens to equal the supply\'s current. In the shared link the two mesh currents run opposite ways. So take one from the other: 3.69 − 3.23.' },
      { label: '3.69 A, from load B to load C', why: 'That is I₂ alone. The link is shared with mesh 3, whose current runs the other way through it. So the link carries I₂ − I₃.' },
    ],
    why: '1. The link is shared, so it carries I₂ − I₃.\n2. Take I₃ away: 3.69 − 3.23 = **0.46 A**.\n3. I₂ is bigger, so it flows **from B to C**.',
    foot: 'The 5 Ω link is an example value, at the top of the slider.' },
];
