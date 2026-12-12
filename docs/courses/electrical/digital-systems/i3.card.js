// canvas: logic
// Lesson i3: Boolean algebra. Rungs of contacts written as expressions, then two circuits fed by the same switches
// (scene 'pair': before above, after below, a table with = in every row where they agree). A bar over a group cannot
// be a rung, so the De Morgan steps use the gate circuits (canvas/logic.js). Inputs are tapped on the drawing.
// Card questions use other expressions than the panel's worked examples and its "now you" answers.
const STEPS = [
  { name: 'Logic in one line', mode: 'explore', section: 1,
    text: 'How do you write a rung in one line? Use [[Boolean algebra]], algebra with only 0 and 1. Give each input a letter.\n\nSeries is AND, written as a dot. Parallel is OR, written as a plus. A normally closed contact gets a bar: C̄, read "C bar". So this rung is `Y = A·B + C̄`. Tap a switch to test it.',
    read: 'How do you write a rung in one line? Use [[Boolean algebra]], algebra with only 0 and 1. Give each input a letter. Series is AND, written as a dot. Parallel is OR, written as a plus. A normally closed contact gets a bar: C̄, read "C bar". So this rung is `Y = A·B + C̄`.',
    state: { scene: 'rung', rung: "A·B + C'", label: true, in: '110' },
    foot: 'With only 0 and 1, AND works like multiplying: 1 × 1 = 1, and anything × 0 = 0.' },

  { name: 'Which line?', mode: 'quiz', section: 1,
    task: 'Which line writes this rung?',
    state: { scene: 'rung', rung: "A + B·C'", in: '010', ask: 'out' },
    options: [
      { label: 'Y = A + B·C̄', right: true, why: 'Right. A sits alone on one branch, and B and C̄ are in series on the other.' },
      { label: 'Y = A·B·C̄', why: 'That puts all three in series. But A has a branch of its own, in parallel with the other two. Parallel is a plus.' },
      { label: 'Y = A + B + C̄', why: 'That puts all three in parallel. But B and C̄ share one branch, one after the other. Series is a dot, so that branch is B·C̄.' },
      { label: 'Y = A·B + C̄', why: 'That pairs A with B. Follow the branches: A is alone on the top one. B and C̄ are in series on the bottom one.' }],
    why: 'Read it branch by branch. The top branch is A alone. The bottom branch is B in series with the normally closed C, so B·C̄. The branches are in parallel, so join them with a plus: `Y = A + B·C̄`.',
    foot: 'OR is like adding, with one change: 1 + 1 = 1. Two closed paths are no more closed than one.' },

  { name: 'A rule you can wire', mode: 'explore', section: 2,
    text: 'Read 1 as a link that is always made. Read 0 as a gap that is never made. Each basic rule is then a rung you could wire.\n\nOn top, a normally open and a normally closed contact of relay A are in parallel. Tap A. One of them is always closed. So `A + Ā = 1`, the plain link below.',
    read: 'Read 1 as a link that is always made. Read 0 as a gap that is never made. Each basic rule is then a rung you could wire. A normally open and a normally closed contact of relay A, in parallel, always have one closed. So `A + Ā = 1`, a plain link.',
    state: { scene: 'pair', top: "A + A'", bottom: '1', in: '0' },
    foot: 'These rules describe a relay at rest, not the moment it changes over.' },

  { name: 'Two rules at once', mode: 'quiz', section: 2,
    task: 'Which shorter rung does the same job as `Y = (B + B̄)·C`?',
    state: { scene: 'pair', top: "(B + B')·C", bottom: 'C', in: '10', ask: 'bottom' },
    options: [
      { label: 'Y = C', right: true, why: 'Right. B + B̄ = 1, and 1·C = C.' },
      { label: 'Y = 1', why: 'B + B̄ is 1, but that 1 is in series with C. A link in series with C is just C. The lamp still waits for C.' },
      { label: 'Y = 0', why: 'That reads B + B̄ as B·B̄, which is 0. Here they are in parallel, so one of them is always closed. That pair is a link, not a gap.' },
      { label: 'Y = B·C', why: 'That keeps B and drops B̄. But the pair B + B̄ is made whatever B does. So B drops out, and only C is left.' }],
    why: '1. Use B + B̄ = 1: Y = 1·C.\n2. Use 1·C = C: **Y = C**.\nThe lamp follows C, whatever B does.',
    foot: 'In every rule, A can stand for any letter, or a whole group.' },

  { name: 'Rules ordinary algebra lacks', mode: 'explore', section: 3,
    text: 'Some rules have no match in ordinary algebra. One is `A + A·B = A`. Read it: A, or A and B, is just A.\n\nWhen A is closed, the rung is made through A alone. When A is open, the B branch is open too. Tap B: it never makes a difference.',
    read: 'Some rules have no match in ordinary algebra. One is `A + A·B = A`. Read it: A, or A and B, is just A. When A is closed, the rung is made through A alone. When A is open, the B branch is open too. So B never makes a difference.',
    state: { scene: 'pair', top: 'A + A·B', bottom: 'A', count: true, in: '01' },
    foot: 'Counting contacts is a rough measure of size, not of cost.' },

  { name: 'Spot the rule', mode: 'quiz', section: 3,
    task: 'Which shorter rung does the same job as `Y = C + B·C`?',
    state: { scene: 'pair', top: 'C + B·C', bottom: 'C', in: '10', ask: 'bottom' },
    options: [
      { label: 'Y = C', right: true, why: 'Right. This is A + A·B = A, with C in the place of A.' },
      { label: 'Y = B + C', why: 'That drops C from the second branch. But that branch needs B and C both closed. With B closed and C open, B + C lights the lamp, and this rung does not.' },
      { label: 'Y = B·C', why: 'That keeps the branch and drops the single contact. But C alone makes the rung, even with B open. So C stays, and the B·C branch goes.' },
      { label: 'Y = B', why: 'B can never make the rung alone, as its branch also needs C. With C open, nothing conducts, whatever B does.' }],
    why: 'This is `A + A·B = A`, with C in the place of A. When C is closed, the rung is made through C alone. When C is open, the B·C branch is open too. So **Y = C**.',
    foot: 'Check any answer with the truth table: every row must match.' },

  { name: 'Six contacts to one', mode: 'explore', section: 4,
    text: 'Say an old rung has six contacts: `Y = AB + AB̄ + AC`. Can fewer do the same job?\n1. Take out the common A, as you would factorise 3x + 3y: Y = A(B + B̄ + C).\n2. Use B + B̄ = 1: Y = A(1 + C).\n3. Use 1 + C = 1, as a link in parallel always conducts: Y = A·1.\n4. Use A·1 = A: Y = **A**.\n\nOn a real machine, first ask why each contact is there. A safety circuit may double a contact, so one welded contact cannot defeat it.',
    state: { scene: 'pair', top: "AB + AB' + AC", bottom: 'A', count: true, lines: ["Y = A(B + B' + C)", 'Y = A(1 + C)', 'Y = A·1', 'Y = A'], in: '110' },
    foot: 'With A closed, the B or the B̄ branch is always made. With A open, none is.' },

  { name: 'Shorten one yourself', mode: 'quiz', section: 4,
    task: 'Now you. Which shorter rung does the same job as `Y = AC + ĀC + BC`?',
    state: { scene: 'pair', top: "AC + A'C + BC", bottom: 'C', count: true, in: '101', ask: 'bottom' },
    options: [
      { label: 'Y = C', right: true, why: 'Right. One contact of C does the work of six.' },
      { label: 'Y = A', why: 'A is not in every term: the third term is BC. C is the letter every term shares, so take out C.' },
      { label: 'Y = 1', why: 'A + Ā is 1, but that 1 sits inside the bracket, in series with C. So Y = C(1 + B), which is just C.' },
      { label: 'Y = B + C', why: 'That keeps the BC term. But once A + Ā gives 1, 1 + B is still 1. So B drops out, and only C is left.' }],
    why: '1. Take out C: Y = C(A + Ā + B).\n2. Use A + Ā = 1: Y = C(1 + B).\n3. Use 1 + B = 1: Y = C·1.\n4. Use C·1 = C: **Y = C**.',
    foot: 'Write the bracket again in full at every step, so no bar gets lost.' },

  { name: 'A tempting mistake', mode: 'explore', section: 5,
    text: 'How do you take a bar off a whole group? On paper, NOT(A·B) is written as one long bar over A·B. It is tempting to just put a short bar on each letter.\n\nTry A = 1 and B = 0. NOT(1·0) = NOT(0) = 1. But the guess, Ā·B̄, is 0·1 = 0. The red ≠ marks each row where they disagree.',
    read: 'How do you take a bar off a whole group? On paper, NOT(A·B) is written as one long bar over A·B. It is tempting to just put a short bar on each letter. Try A = 1 and B = 0. NOT(1·0) = NOT(0) = 1. But the guess, Ā·B̄, is 0·1 = 0. They disagree.',
    state: { scene: 'pair', top: 'gate:nand', bottom: 'gate:and~', names: ['before', 'guess'], in: '10' },
    foot: 'A small circle on a line means that line is flipped.' },

  { name: 'Break the bar, change the sign', mode: 'explore', section: 5,
    text: 'The rule to remember: break the bar, change the sign. Break the long bar into a short bar over each letter. Then the dot under the break becomes a plus.\n\nSo `NOT(A·B) = Ā + B̄`, and `NOT(A + B) = Ā·B̄`. These are [[De Morgan\'s theorems]]. Switch A and B: now every row agrees.',
    read: 'The rule to remember: break the bar, change the sign. Break the long bar into a short bar over each letter. Then the dot under the break becomes a plus. So `NOT(A·B) = Ā + B̄`, and `NOT(A + B) = Ā·B̄`. These are [[De Morgan\'s theorems]].',
    state: { scene: 'pair', top: 'gate:nand', bottom: 'gate:or~', in: '10' },
    foot: 'Two normally closed contacts in parallel make a NAND. Each is a bar, and the parallel is the plus.' },

  { name: 'Why three NANDs make an OR', mode: 'synthesise', section: 6,
    text: 'Put it together. Three NANDs flip A, flip B, then NAND the two. Why is that an OR?\n1. Write the circuit: Y = NOT(Ā·B̄).\n2. Break the bar, change the sign: Y = NOT(Ā) + NOT(B̄).\n3. Cancel each double bar: Y = **A + B**.\nSwitch A and B: the two agree in every row.',
    read: 'Put it together. Three NANDs flip A, flip B, then NAND the two. Why is that an OR?\n1. Write the circuit: Y = NOT(Ā·B̄).\n2. Break the bar, change the sign: Y = NOT(Ā) + NOT(B̄).\n3. Cancel each double bar: Y = **A + B**.',
    state: { scene: 'pair', top: 'nand-or', bottom: 'gate:or', count: true, lines: ["Y = NOT(A'·B')", "Y = NOT(A') + NOT(B')", 'Y = A + B'], in: '00' },
    foot: 'Flipping twice gets you back, so a double bar cancels.' },

  { name: 'Every row?', mode: 'quiz', section: 6,
    task: 'This rung wires `Y = NOT(A·B) + A`, with its bar already broken. In how many of its four rows does the lamp light?',
    state: { scene: 'rung', rung: "A' + B' + A", label: 'Y = NOT(A·B) + A', in: '11', ask: 'out' },
    answer: { value: 4, decimals: 0, slips: [
      { value: 3, why: 'That is NOT(A·B) alone, a NAND. It is 0 only when A and B are both 1. But the A branch is closed on that row, so the lamp lights there too.' },
      { value: 2, why: 'That is A alone. The NOT(A·B) part adds the rows where A is 0. Between them, every row is made.' }] },
    hint: 'Break the bar first: Y = Ā + B̄ + A. What does A + Ā give?',
    why: '1. Break the bar, change the sign: Y = Ā + B̄ + A.\n2. Use A + Ā = 1: Y = 1 + B̄.\n3. Use 1 + B̄ = 1: Y = 1.\nSo the lamp lights in all **4** rows.',
    foot: 'A rung cannot hold a bar over a group, so De Morgan comes first.' },
];
