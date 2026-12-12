// canvas: network
// Lesson i1: Series circuits and the voltage divider. One loop: a battery, R1 and R2 on the top wire (a third
// resistor on one question, a load R3 across R2 on the loaded-divider step), the supply 0 to 24 V in 1 V steps
// (opening on 12 V), the resistors 1 to 20 Ω (opening on 2 Ω and 4 Ω), and on the cells step a battery of the
// canvas's 2 V cells (named as an example value on the card).
const LESSON = {
  V: { min: 0, max: 24, step: 1, value: 12 },
  R1: { min: 1, max: 20, step: 1, value: 2 },
  R2: { min: 1, max: 20, step: 1, value: 4 },
  R3: { min: 1, max: 20, step: 1, value: 4 },
  cells: { max: 6, value: 3 },
};
const STEPS = [
  { name: 'One path, one current', mode: 'explore', section: 1,
    text: 'Wire two resistors one after the other across a battery. Which one carries more current? Neither. There is only one path, so every charge through R1 goes on through R2. Parts joined like this are in [[series]].\n\nTurn the supply up. The arrows grow together, the same on every wire.',
    read: 'Wire two resistors one after the other across a battery. Which one carries more current? Neither. There is only one path, so every charge through R1 goes on through R2. Parts joined like this are in [[series]]. The current arrows are the same length on every wire.',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, meter: 'A', amps: true, controls: ['V'] },
    foot: 'Charge is not used up: what flows into one end of a resistor flows out of the other.' },

  { name: 'R2 turned up', mode: 'quiz', section: 1,
    task: 'Say R2 is turned up from 4 Ω to 10 Ω. What happens to the current through R1?',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 10, meter: 'A', amps: true, ask: 'I', controls: [] },
    options: [
      { label: 'It falls, the same as through R2', right: true, why: 'One path, one current. More resistance anywhere in the loop means less current all the way round.' },
      { label: 'It stays the same, as R1 has not changed', why: 'That treats R1 as if it had the battery to itself. Every charge through R1 must also get through R2, so a bigger R2 holds back the flow through both.' },
      { label: 'It rises, as R2 now lets less through', why: 'That pictures the two resistors sharing out the current, so what R2 holds back is left for R1. In series nothing is shared or left over: one current flows through both, and a bigger R2 cuts it in both.' }],
    why: 'One path, so one current. A bigger R2 holds back the flow all the way round, so less flows through R1 and R2 alike. The ammeter falls from 2 A to 1 A.',
    foot: 'The ammeter is drawn ideal: it adds no resistance to the loop.' },

  { name: 'Resistances add up', mode: 'explore', section: 2,
    text: 'So how much current flows? Each charge meets both resistances in turn, so they simply add. The rule: `RT = R1 + R2 + …`, the total is the first plus the second, and so on.\n1. Add them: RT = 2 + 4 = 6 Ω.\n2. Cover I: I = V ÷ RT = 12 ÷ 6.\n3. Divide: I = **2 A**.',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, meter: 'A', amps: true, triangle: 'VIR', cover: 'I', controls: ['reduce'] },
    still: { reduce: 2 },
    foot: 'Drawn as one resistor, a single 6 Ω takes the same 2 A from 12 V.' },

  { name: 'Now you: a third resistor', mode: 'quiz', section: 2,
    task: 'Now you. A third resistor, R3 = 2 Ω, goes into the same loop on 12 V. What does the ammeter read now?',
    state: { net: 'series', n: 3, V: 12, R1: 2, R2: 4, R3: 2, meter: 'A', amps: true, triangle: 'VIR', cover: 'I', ask: 'I', controls: [] },
    answer: { value: 1.5, unit: 'A', decimals: 1, slips: [
      { value: 2, why: 'That is 12 ÷ 6, the current before R3 went in. R3 adds to the total: RT = 2 + 4 + 2 = 8 Ω.' },
      { value: 6, why: 'That is 12 ÷ 2, as if R3 were the only resistor. The current has to get through all three, so use the total, 8 Ω.' },
      { value: 96, why: 'That multiplies. Cover I in the triangle: V sits over R, so divide, I = 12 ÷ 8.' }] },
    hint: 'Add all three for RT, then cover I: I = V ÷ RT.',
    why: '1. Add all three: RT = 2 + 4 + 2 = 8 Ω.\n2. Cover I: I = V ÷ RT = 12 ÷ 8.\n3. Divide: I = **1.5 A**. More resistance in the loop, less current.',
    foot: 'A series total is always more than its largest resistor.' },

  { name: 'The supply is shared', mode: 'explore', section: 3,
    text: 'Where does the 12 V go? Neither resistor gets all of it: they share it. The same current flows through both, so by `V = IR` each share is that current times its own resistance.\n\nTurn R2 up. Its share grows, R1\'s shrinks, and the two always add up to 12 V.',
    read: 'Where does the 12 V go? Neither resistor gets all of it: they share it. The same current flows through both, so by `V = IR` each share is that current times its own resistance. The bigger resistor takes the bigger share, and the two always add up to 12 V.',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, drops: true, nodes: true, amps: true, triangle: 'VIR', cover: 'V', controls: ['R2'] },
    still: { R2: 10 },
    foot: 'The wires are drawn perfect, so each wire sits at one voltage all along.' },

  { name: 'Across R2', mode: 'quiz', section: 3,
    task: 'Now R1 is 3 Ω, R2 is 9 Ω, and 1 A flows. What does the voltmeter across R2 read?',
    state: { net: 'series', n: 2, V: 12, R1: 3, R2: 9, meter: 'AV', across: 'R2', triangle: 'VIR', cover: 'V', ask: 'Vm', controls: [] },
    options: [
      { label: '9 V', right: true, why: 'Cover V: 1 A × 9 Ω = 9 V. R1 takes the other 3 V.' },
      { label: '12 V', why: 'That is the whole supply. R2 shares it with R1, so it gets only its own share: the current times its own resistance.' },
      { label: '3 V', why: 'That is R1\'s share, 1 A × 3 Ω. The voltmeter is across R2, the bigger resistor, so it reads the bigger share.' }],
    why: '1. Cover V: I and R side by side, so V = I × R.\n2. Put in R2: V2 = 1 × 9.\n3. Multiply: V2 = **9 V**. R1 takes 1 × 3 = 3 V, and 9 + 3 = 12 V.',
    foot: 'This voltmeter is drawn ideal: it takes no current.' },

  { name: 'A quarter of the resistance', mode: 'explore', section: 4,
    text: 'Can you find a share without the current? Each resistor takes the same fraction of the supply as it has of the resistance.\n1. Add them: RT = 6 + 2 = 8 Ω.\n2. Find R2\'s fraction: 2 of 8 is a quarter.\n3. Take a quarter of 24 V: V2 = **6 V**.\nAs a rule, the [[voltage divider]]: `V2 = V × R2 ÷ RT`, the supply times R2 over the total.',
    state: { net: 'series', n: 2, V: 24, R1: 6, R2: 2, meter: 'V', across: 'R2', nodes: true, controls: ['across'] },
    foot: 'Equal resistors share equally: two take half each, three a third each.' },

  { name: 'Now you: a divider', mode: 'quiz', section: 4,
    task: 'Now you. 20 V feeds R1 = 12 Ω and R2 = 4 Ω in series. What does the voltmeter across R2 read?',
    state: { net: 'series', n: 2, V: 20, R1: 12, R2: 4, meter: 'V', across: 'R2', ask: 'Vm', controls: [] },
    answer: { value: 5, unit: 'V', decimals: 0, slips: [
      { value: 15, why: 'That is R1\'s share. R2 is the smaller resistor, a quarter of the total, so it takes the smaller share.' },
      { value: 20, why: 'That is the whole supply. R2 shares it with R1 and takes only its own fraction.' },
      { value: 6.67, why: 'That divides by R1 alone. R2\'s fraction is of the total: 4 out of 12 + 4 = 16 Ω.' }] },
    hint: 'Add the two for RT. What fraction of RT is R2? Take that fraction of 20 V.',
    why: '1. Add them: RT = 12 + 4 = 16 Ω.\n2. Find R2\'s fraction: 4 of 16 is a quarter.\n3. Take a quarter of 20 V: V2 = **5 V**.\nBy the rule: V2 = 20 × 4 ÷ 16 = 5 V.',
    foot: 'Kilohms work too, as long as every value is in kilohms: the units cancel.' },

  { name: 'A load pulls it down', mode: 'explore', section: 5,
    text: 'What if you connect a load across R2 to use its voltage? Here R3 is the load. Its current also comes through R1. More current through R1 means a bigger share across it, so less is left for R2: it drops from 8 V to 6 V.\n\nTurn R3 up. The less current the load draws, the nearer R2 gets to 8 V.',
    read: 'What if you connect a load across R2 to use its voltage? Here R3 is the load. Its current also comes through R1. More current through R1 means a bigger share across it, so less is left for R2: it drops from 8 V to 6 V. The less current the load draws, the nearer R2 gets to 8 V.',
    state: { net: 'mixed', V: 12, R1: 2, R2: 4, R3: 4, meter: 'V', across: 'R2', nodes: true, drops: true, controls: ['R3'] },
    foot: 'Your voltmeter is a load too, usually a very light one.' },

  { name: 'Cells in series add', mode: 'explore', section: 6,
    text: 'How do you get more voltage than one cell gives? Join cells in series, the + of one to the − of the next. Their EMFs add, just as resistances do. Turn one round and it takes away instead.\n\nSay each cell here is 2 V. Add cells: the supply grows, and each share grows in step.',
    read: 'How do you get more voltage than one cell gives? Join cells in series, the + of one to the − of the next. Their EMFs add, just as resistances do. Turn one round and it takes away instead. Say each cell here is 2 V: three give 6 V, and the shares are 2 V and 4 V.',
    state: { net: 'series', n: 2, cells: 3, R1: 2, R2: 4, drops: true, controls: ['cells'] },
    foot: 'Cells differ: two 1.5 V cells in series give about 3 V.' },

  { name: 'Put together', mode: 'synthesise', section: 6,
    text: 'Put it together. One current flows through every part, set by the resistances added up. Each part takes a share of the supply in proportion to its resistance, and the shares add up to the supply.\n\nTurn R2 up and move the probes. The ammeter falls, R2\'s share grows, R1\'s shrinks.',
    read: 'Put it together. One current flows through every part, set by the resistances added up. Each part takes a share of the supply in proportion to its resistance, and the shares add up to the supply. The bigger R2, the smaller the current, the bigger R2\'s share and the smaller R1\'s.',
    state: { net: 'series', n: 2, V: 12, R1: 2, R2: 4, meter: 'AV', across: 'R2', nodes: true, amps: true, controls: ['R2', 'across'] },
    still: { R2: 10 },
    foot: 'Any resistance in series with a load takes a share, and the load gets only what is left.' },

  { name: 'A long cable run', mode: 'quiz', section: 6,
    task: 'Say a 24 V supply feeds a 10 Ω load, R2, along a cable whose two cores add up to 2 Ω, R1. What voltage reaches the load?',
    state: { net: 'series', n: 2, V: 24, R1: 2, R2: 10, meter: 'V', across: 'R2', ask: 'Vm', controls: [] },
    options: [
      { label: '20 V', right: true, why: 'The cable is a sixth of the 12 Ω total, so it takes a sixth of 24 V: 4 V. The load gets the rest.' },
      { label: '24 V', why: 'That treats the cable as perfect. Its 2 Ω is in series with the load, so it takes its own share of the supply, and the load gets only what is left.' },
      { label: '4 V', why: 'That is the cable\'s share, a sixth of 24 V. The load is five sixths of the total, so it takes the other 20 V.' }],
    why: '1. Add them: RT = 2 + 10 = 12 Ω.\n2. Find the cable\'s fraction: 2 of 12 is a sixth.\n3. Take a sixth of 24 V: 4 V.\n4. The load gets the rest: 24 − 4 = **20 V**.',
    foot: 'Volt drop: the cable is a resistance in series with the load.' },
];
