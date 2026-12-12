// canvas: phasor
// Lesson i3: Peak, average and RMS. The lesson's example wave peaks at 100 V (50 Hz on the time axis), and the
// heater test has two identical 10 Ω heaters: 500 W each on the wave, so R = 70.7² ÷ 500 = 10 Ω.
const LESSON = { peak: 100, heater: 500, dc: { min: 0, max: 120, step: 0.1, value: 50 } };
const STEPS = [
  { name: 'Which number is its size?', mode: 'explore', section: 1,
    text: 'The voltage at your socket never sits still, so which number is its size? The [[peak]] is the highest the wave reaches, either way. Peak-to-peak runs from the lowest point to the highest: twice the peak.\n\nThis wave peaks at **100 V**, so its peak-to-peak is **200 V**.',
    state: { spin: true, levels: ['peak', 'pp'], controls: ['play'] },
    still: { ang: 120 },
    foot: 'The 100 V peak and the 50 Hz are example values, picked to keep the sums easy.' },

  { name: 'The average, over half a cycle', mode: 'explore', section: 2,
    text: 'What is the wave\'s average? Over a whole cycle it is zero: the backward half cancels the forward half. So take it over half a cycle, the shaded hump.\n\nThe rule: `Vav = 0.637 × Vmax`. The average is 0.637 times the peak: 0.637 × 100 = **63.7 V**.',
    state: { levels: ['peak', 'avg'], controls: ['drag', 'play'] },
    foot: 'The 0.637 holds for a sine wave only. Other shapes have other averages.' },

  { name: 'Two identical heaters', mode: 'explore', section: 3,
    text: 'What steady DC heats a heater just as much as the wave? Test it with two identical 10 Ω heaters: the left one on the wave, the right one on a steady DC level, here 50 V.\n\nHeat goes with the voltage squared, `P = V² ÷ R`. So 50 V gives 50² ÷ 10 = **250 W**, half the AC heater\'s 500 W.',
    state: { heaters: true, dc: 50, levels: ['peak', 'avg'], controls: [] },
    foot: 'The bars fill straight to the average heat. A real element takes time to warm up.' },

  { name: 'DC at the average', mode: 'quiz', section: 3,
    task: 'Now the DC sits at the wave\'s average, 63.7 V. What heat does the DC heater give?',
    state: { heaters: true, dc: 63.7, levels: ['peak', 'avg'], controls: [], ask: 'heat' },
    answer: { value: 406, unit: 'W', decimals: 0, accept: [405], slips: [
      { value: 637, why: 'That multiplies 63.7 by the 10 Ω. Heat on a fixed resistance goes with the voltage squared: square 63.7 first, then divide by 10.' },
      { value: 6.37, why: 'That is 63.7 ÷ 10, the current in amps, not the heat. Heat is P = V² ÷ R, so square the voltage before you divide.' },
      { value: 4058, why: 'That is 63.7 squared, with the 10 Ω left out. P = V² ÷ R, so divide 4058 by 10.' },
      { value: 500, why: 'That is the AC heater\'s heat. Work the DC one out from its own voltage: 63.7² ÷ 10. The average falls short.' },
    ] },
    hint: 'Use P = V² ÷ R: square 63.7, then divide by the 10 Ω.',
    why: '1. Write the rule: P = V² ÷ R.\n2. Put in the numbers: P = 63.7² ÷ 10.\n3. Square: P = 4058 ÷ 10.\n4. Divide: P = **406 W**. That is short of the AC heater\'s 500 W, so the average is too low.',
    foot: 'Both heaters are 10 Ω, an example value.' },

  { name: 'Slide until the bars match', mode: 'explore', section: 3,
    text: 'So where do the bars match? Slide the DC level up until they do. They match near **70.7 V**, above the average.\n\nThat is the wave\'s [[RMS]] value: the steady DC that heats the same. The rule: `Vrms = 0.707 × Vmax`. Here, 0.707 × 100 = **70.7 V**.',
    read: 'So where do the bars match? They match near **70.7 V**, above the average.\n\nThat is the wave\'s [[RMS]] value: the steady DC that heats the same. The rule: `Vrms = 0.707 × Vmax`. Here, 0.707 × 100 = **70.7 V**.',
    state: { heaters: true, dc: 63.7, levels: ['peak', 'avg'], controls: ['dc'] },
    still: { dc: 100 / Math.SQRT2 },
    foot: 'Heat goes with the square, so the tall middle of each hump heats far more than its share.' },

  { name: 'Root, mean, square', mode: 'explore', section: 4,
    text: 'Why 0.707? The name is the recipe, read backwards: square every point, take the mean, then the root. For a sine, the mean of the squares is half the peak squared.\n1. Square the peak: 100² = 10 000.\n2. Halve it for the mean: 10 000 ÷ 2 = 5000.\n3. Take the root: √5000 = 70.7 V.\n4. Divide by the peak: 70.7 ÷ 100 = **0.707**.',
    state: { heaters: true, dc: 100 / Math.SQRT2, levels: ['peak', 'rms'], controls: [] },
    foot: '5000 ÷ 10 Ω = 500 W: the mean square over R is the AC heater\'s heat.' },

  { name: 'DC at the peak', mode: 'quiz', section: 4,
    task: 'Now the DC sits at the wave\'s peak, 100 V. How does the DC heater\'s heat compare with the AC heater\'s?',
    state: { heaters: true, dc: 100, levels: ['peak', 'rms'], controls: [], ask: 'heat' },
    options: [
      { label: 'Twice as much', right: true, why: 'Right. 100² ÷ 10 = 1000 W, against the AC heater\'s 500 W. The wave only touches its peak for a moment.' },
      { label: 'The same', why: 'That takes the peak as the wave\'s heating value. The wave touches 100 V only for a moment and spends most of each cycle lower. The DC that matches it is the RMS, 70.7 V.' },
      { label: '1.41 times as much', why: 'That compares the voltages: 100 V is 1.41 times the 70.7 V RMS. But heat goes with the voltage squared, so the heat is 1.41² = 2 times as much.' },
    ],
    why: '1. DC heat: P = 100² ÷ 10 = 1000 W.\n2. AC heat: 500 W, as DC at the RMS.\n3. Compare: 1000 ÷ 500 = **2**, twice as much.',
    foot: 'Each heater is 10 Ω, an example value.' },

  { name: 'Mains: 230 V is the RMS', mode: 'explore', section: 5,
    text: 'So what does the 230 V at your socket measure? It is the RMS: the steady DC that heats the same. The wave swings past it, to its peak.\n\nUse the triangle: peak on top, √2 and RMS side by side. √2 is about 1.414. Cover peak, and side by side means multiply.\n1. Cover peak: peak = √2 × RMS.\n2. Put in the RMS: peak = 1.414 × 230.\n3. Multiply: peak = **325 V**, each way.',
    state: { triangle: 'peak', cover: 'peak', levels: ['peak', 'rms'], controls: ['play'] },
    foot: 'The wave beside checks the rule: 1.414 × 70.7 = 100 V. The frequency plays no part, 50 Hz or 60 Hz.' },

  { name: 'Now you: a 440 V supply', mode: 'quiz', section: 5,
    task: 'Take a 440 V supply, an example value. A supply\'s voltage is its RMS. What is its peak?',
    state: { triangle: 'peak', cover: 'peak', controls: [], ask: 'none' },
    answer: { value: 622, unit: 'V', decimals: 0, slips: [
      { value: 311, why: 'That is 440 × 0.707, which goes down. The peak is bigger than the RMS: cover peak, and √2 and RMS sit side by side, so multiply.' },
      { value: 880, why: 'That doubles 440. The peak is √2 times the RMS, about 1.414 times, not 2 times. Doubling a peak gives the peak-to-peak.' },
      { value: 280, why: 'That is 0.637 × 440, the average rule. That rule starts from a peak, and 440 V is an RMS. Use the triangle: peak = √2 × RMS.' },
    ] },
    hint: 'Cover peak: √2 and RMS sit side by side, so peak = 1.414 × 440.',
    why: '1. Cover peak: peak = √2 × RMS.\n2. Put in the number: peak = 1.414 × 440.\n3. Multiply: peak = **622 V**, each way.',
    foot: 'The wave beside is still the 100 V example. The triangle works for any sine wave.' },

  { name: 'All four on one wave', mode: 'synthesise', section: 6,
    text: 'Two ratios sum up a wave\'s shape. The [[form factor]] is RMS ÷ average: 70.7 ÷ 63.7 = **1.11**. The [[crest factor]] is peak ÷ RMS: 100 ÷ 70.7 = **1.41**, the √2 from the triangle.\n\nA meter that is not true RMS uses them as shortcuts, and they hold for a pure sine wave only.',
    state: { levels: ['peak', 'pp', 'avg', 'rms'], readouts: ['ff', 'cf'], controls: ['play'] },
    foot: 'On other wave shapes the ratios change, so a meter that is not true RMS can read well off.' },

  { name: 'A capacitor on mains', mode: 'quiz', section: 6,
    task: 'A capacitor rated 300 V DC goes straight across 230 V mains. Is its rating high enough?',
    // The question is about mains, which is not drawn: nothing on the canvas is hidden.
    state: { levels: ['peak', 'avg', 'rms'], controls: [], ask: 'none' },
    options: [
      { label: 'No: mains peaks at 325 V', right: true, why: 'Right. Insulation has to stand the peak, not just the RMS, and 230 V mains swings to about 325 V each way.' },
      { label: 'Yes: 230 V is below 300 V', why: 'That compares the rating with the RMS. 230 V is the heating value, but the wave swings past it to its peak, 1.414 × 230 = 325 V, above the 300 V rating. The insulation has to stand that.' },
      { label: 'Yes: the 207 V average is lower', why: 'That compares the rating with the average. The average is lower still, but the wave reaches its peak, about 325 V, every cycle. The insulation has to stand the peak.' },
    ],
    why: '1. Mains is 230 V RMS.\n2. Its peak: 1.414 × 230 = 325 V.\n3. 325 V is above the 300 V rating, so **no**. Across mains, use a capacitor made and rated for AC mains.',
    foot: '300 V DC is an example rating.' },
];
