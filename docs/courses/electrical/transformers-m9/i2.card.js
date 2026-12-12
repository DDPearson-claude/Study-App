// canvas: core
// Lesson i2, The ideal transformer: the core with a 500-turn primary on 230 V (AC at 50 or 60 Hz, or DC) and a 100-turn
// secondary with a voltmeter, the flux trace under it (all example values, the canvas's defaults: no LESSON needed).
// The panel works 2.07 mWb at 50 Hz, 46 V on the secondary and 115 A on DC, so the card asks the volts per turn from
// the secondary's side, the peak flux at 60 Hz, and what more primary turns do; the DC question asks only the
// secondary (its trace hidden, so "no change, so no EMF" does not answer it).
const STEPS = [
  { name: 'Two coils, one flux', mode: 'explore', section: 1,
    text: 'How can two coils that never touch pass power across? Wind a second coil on the same core. The [[primary]] is the coil fed from the supply. The [[secondary]] feeds the load.\n\nThe AC on the primary makes a flux that rises, falls and reverses. The iron carries it through both coils. A changing flux induces a voltage, so the secondary reads volts too. Try 60 Hz: the flux swings faster.',
    read: 'How can two coils that never touch pass power across? Wind a second coil on the same core. The [[primary]] is the coil fed from the supply. The [[secondary]] feeds the load.\n\nThe AC on the primary makes a flux that rises, falls and reverses. The iron carries it through both coils. A changing flux induces a voltage, so the secondary reads volts too.',
    state: { view: 'ideal', supply: 'ac', f: 50, trace: false, controls: ['f'] },
    foot: 'The flux is drawn slowed down. Really it goes through 50 or 60 cycles a second.' },

  { name: 'Now on DC', mode: 'quiz', section: 1,
    task: 'The supply switches to 230 V DC. What does the secondary\'s voltmeter read now?',
    state: { view: 'ideal', supply: 'dc', f: 50, trace: false, ask: 'V2', controls: ['supply'] },
    options: [
      { label: '0 V, nothing at all', right: true, why: 'Right. DC makes a steady flux. A steady flux induces nothing, so the secondary gets no voltage.' },
      { label: '46 V, the same as on AC', why: 'That needs the flux to keep changing. On DC the current is steady, so the flux settles at one value. A steady flux induces nothing.' },
      { label: '230 V, the supply\'s volts', why: 'The two coils never touch, so no current crosses between them. Only a changing flux carries a voltage across. On DC the flux is steady.' },
      { label: '46 V, but as steady DC', why: 'That pictures DC passing through as DC. But a voltage is induced only while the flux changes. Once the flux settles, the secondary reads 0 V.' }],
    why: 'On DC the primary\'s current is steady, so the flux holds one value. A steady flux induces nothing. So the secondary reads **0 V**.',
    foot: 'The red ammeter warns of a huge current on DC. More on that at the end.' },

  { name: 'The same volts in every turn', mode: 'explore', section: 2,
    text: 'Why does a coil with more turns give more volts? The same flux passes through every turn of both coils. So every turn gets the same EMF, whichever coil it is on.\n\nA coil\'s turns add up, like cells in series. So its EMF is the volts in one turn, times its turns. Double the turns and you double the volts.',
    state: { view: 'ideal', supply: 'ac', f: 50, controls: [] },
    foot: 'Example values: 230 V AC at 50 Hz, a 500-turn primary and a 100-turn secondary.' },

  { name: 'Volts in one turn', mode: 'quiz', section: 2,
    task: 'The 100-turn secondary reads 46 V. How many volts does each turn of the 500-turn primary get?',
    state: { view: 'ideal', supply: 'ac', f: 50, turn: true, ask: 'turn', controls: [] },
    answer: { value: 0.46, unit: 'V', decimals: 2, slips: [
      { value: 0.092, why: 'That shares the secondary\'s 46 V over the primary\'s 500 turns. Each coil\'s volts belong to its own turns. Find one secondary turn first: 46 ÷ 100.' },
      { value: 46, why: 'That is the whole secondary, all 100 turns. One turn gets a hundredth of it.' },
      { value: 2.17, why: 'That puts the turns over the volts: 100 ÷ 46. Volts per turn is the volts divided by the turns.' }] },
    hint: 'Every turn on the core gets the same volts. Find the volts in one secondary turn first.',
    why: '1. Find one secondary turn: 46 ÷ 100 = 0.46 V.\n2. Every turn shares the same flux, so every turn gets the same.\n3. So each primary turn gets **0.46 V** too.\nCheck: 0.46 × 500 = 230 V, the supply.',
    foot: 'Like identical cells in series, each turn adds the same volts.' },

  { name: 'The EMF equation', mode: 'explore', section: 3,
    text: 'What sets the volts in each turn? The volts come from how fast the flux changes. So a bigger flux swing gives more volts. A higher frequency swings it faster, which gives more volts too.\n\nThe rule: `E = 4.44 × f × N × Φmax`. Read it as EMF equals 4.44, times frequency, times turns, times peak flux. Four things multiply, so there is no triangle. For the flux: `Φmax = E ÷ (4.44 × f × N)`.',
    state: { view: 'ideal', supply: 'ac', f: 50, controls: [] },
    foot: 'E is the rms EMF in volts, Φmax the peak flux in webers. The 4.44 holds for a sine wave only.' },

  { name: 'The supply sets the flux', mode: 'explore', section: 4,
    text: 'What decides how big the flux gets? The primary\'s changing flux makes a back-EMF. It pushes against the supply.\n\nPicture an [[ideal transformer]]: no resistance, no losses, no leaked flux. Its core has no reluctance. Remember `MMF = Φ × S`: with S at zero, it takes no current to make the flux.\n\nGo round the primary circuit with Kirchhoff\'s voltage law. With no resistance there is no volt drop. So the back-EMF must equal the supply. The back-EMF comes from the flux\'s swing. So the flux swings just enough to match the supply.',
    state: { view: 'ideal', supply: 'ac', f: 50, controls: [] },
    foot: 'So with no load, the ideal primary draws 0 A. None can be built, but it makes the sums easy.' },

  { name: 'Work out the peak flux', mode: 'explore', section: 5,
    text: 'A 500-turn primary sits on 230 V at 50 Hz. What peak flux does it set up?\n1. Match the back-EMF to the supply: E = 230 V.\n2. Put the numbers in: Φmax = 230 ÷ (4.44 × 50 × 500).\n3. Multiply the bottom: Φmax = 230 ÷ 111,000.\n4. Divide: Φmax ≈ 0.002 07 Wb, which is **2.07 mWb**.',
    state: { view: 'ideal', supply: 'ac', f: 50, controls: [] },
    foot: 'The size of the core does not come into it: only the volts, the frequency and the turns.' },

  { name: 'Now you: 60 Hz', mode: 'quiz', section: 5,
    task: 'Same 230 V and 500 turns, but the supply now runs at 60 Hz. What is the peak flux, in mWb?',
    state: { view: 'ideal', supply: 'ac', f: 60, ask: 'phimax', controls: [] },
    answer: { value: 1.73, unit: 'mWb', decimals: 2, accept: [1.7, 1.75], slips: [
      { value: 2.07, why: 'That is the flux at 50 Hz. The frequency has changed, so put 60 in the bottom: 4.44 × 60 × 500.' },
      { value: 2.48, why: 'That scales the wrong way, 2.07 × 1.2. A faster swing needs less flux for the same volts.' },
      { value: 8.63, why: 'That uses the secondary\'s 100 turns. The 230 V sits across the primary, so use its 500 turns.' }] },
    hint: 'At the same volts, a higher frequency needs less flux. Divide the 50 Hz flux by 60 ÷ 50 = 1.2.',
    why: 'Quick way: 60 Hz is 1.2 times 50 Hz. The volts stay at 230 V, so the flux is 1.2 times smaller.\n1. Scale the 50 Hz flux: Φmax = 2.07 ÷ 1.2.\n2. Divide: Φmax ≈ **1.73 mWb**.\nThe rule gives the same: Φmax = 230 ÷ (4.44 × 60 × 500) ≈ 0.001 73 Wb.',
    foot: 'Give the flux in milliwebers: 1 mWb is 0.001 Wb.' },

  { name: 'DC burns the winding', mode: 'explore', section: 6,
    text: 'What happens on 230 V DC? The flux holds steady, so the primary loses its back-EMF too. Only the copper\'s resistance is left to hold the current.\n\nSay that is 2 Ω. Cover I on the VIR triangle: I = 230 ÷ 2 = **115 A**. The winding overheats and can burn out. Switch back to AC: the back-EMF holds the current down again.',
    read: 'What happens on 230 V DC? The flux holds steady, so the primary loses its back-EMF too. Only the copper\'s resistance is left to hold the current.\n\nSay that is 2 Ω. Cover I on the VIR triangle: I = 230 ÷ 2 = **115 A**. The winding overheats and can burn out. On AC, the back-EMF holds the current down.',
    state: { view: 'ideal', supply: 'dc', f: 50, controls: ['supply'] },
    foot: 'Safe way first: feed a transformer only from AC, at the voltage and frequency on its plate.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. Switch between AC and DC, and between 50 and 60 Hz.\n\nOn AC every turn gets 0.46 V, at either frequency. The supply sets the volts, so the flux changes to suit: it is smaller at 60 Hz. On DC the flux stands still. The secondary reads 0 V, and the primary overheats.',
    read: 'Put it together. On AC every turn gets 0.46 V, at 50 Hz or 60 Hz. The supply sets the volts, so the flux changes to suit: it is smaller at 60 Hz. On DC the flux stands still. The secondary reads 0 V, and the primary overheats.',
    state: { view: 'ideal', supply: 'ac', f: 50, turn: true, controls: ['supply', 'f'] },
    foot: 'A real transformer has some winding resistance, core loss and leaked flux.' },

  { name: 'More primary turns', mode: 'quiz', section: 6,
    task: 'Say you wound the primary with more turns, on the same 230 V, 50 Hz supply. What happens to the peak flux?',
    state: { view: 'ideal', supply: 'ac', f: 50, ask: 'phimax', controls: [] },
    options: [
      { label: 'It falls: each turn needs fewer volts', right: true, why: 'Right. The 230 V is shared over more turns. Each turn needs fewer volts, so a smaller flux will do.' },
      { label: 'It rises: more turns give more push', why: 'That is how a DC coil\'s MMF works, with its current fixed. Here the supply fixes the volts. More turns share the same volts, so each needs less flux.' },
      { label: 'It stays the same: the core sets it', why: 'The core\'s size does not come into it. In `Φmax = E ÷ (4.44 × f × N)`, a bigger N on the bottom gives a smaller flux.' },
      { label: 'It stops swinging, as on DC', why: 'The supply is still AC, so the flux still swings. More turns only make each swing smaller. The flux stands still only on DC.' }],
    why: 'In `Φmax = E ÷ (4.44 × f × N)`, E stays 230 V and f stays 50 Hz. N grows, and it sits on the bottom. So the peak flux **falls**.',
    foot: 'The supply stays at 230 V and 50 Hz. Only the primary\'s turns change.' },
];
