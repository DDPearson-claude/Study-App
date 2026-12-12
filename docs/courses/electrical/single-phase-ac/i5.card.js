// canvas: sweep
// Lesson i5: Resonance. A 0.1 H coil, a 100 µF capacitor and a 10 Ω resistor in series on 230 V (all example values),
// so fr = 50.3 Hz. The frequency slider runs from 25 Hz to 65 Hz in 1 Hz steps, opening on 50 Hz; it also stops on
// 50.3 Hz and on 60 Hz. The ohms graph runs to 70 Ω. One step puts the same coil and capacitor in parallel.
// (The range stops at 65 Hz and the ohms graph at 70 Ω: the lesson's pictures were checked on them.)
const LESSON = { L: 0.1, C: 100, R: 10, ohms: 70, f: { min: 25, max: 65, step: 1, value: 50 } };
const STEPS = [
  { name: 'Up and down', mode: 'explore', section: 1,
    text: 'What happens when a coil and a capacitor share one series loop? The same current flows through both, so the current is the flat arrow. The coil\'s voltage leads the current by 90°, so it points straight up. The capacitor\'s lags by 90°, so it points straight down.\n\nSo they point opposite ways, and the smaller one cancels part of the bigger. Slide the frequency and watch which arrow is longer.',
    read: 'What happens when a coil and a capacitor share one series loop? The same current flows through both, so the current is the flat arrow. The coil\'s voltage leads the current by 90°, so it points straight up. The capacitor\'s lags by 90°, so it points straight down.\n\nSo they point opposite ways, and the smaller one cancels part of the bigger.',
    state: { view: 'series', f: 40, controls: ['f'], readouts: ['XL', 'XC'] },
    foot: 'Example parts: 0.1 H, 100 µF and 10 Ω on 230 V. Red marks a voltage bigger than the supply.' },

  { name: 'Their ohms cancel too', mode: 'explore', section: 1,
    text: 'Their ohms cancel the same way. The net reactance is the coil\'s minus the capacitor\'s: `X = XL − XC`.\n\nThat net X is the upright of the impedance triangle, with R flat. So `Z = √(R² + X²)`. The curve marked Z dips where the XL and XC lines meet.',
    state: { view: 'series', f: 40, controls: ['f'], readouts: ['XL', 'XC', 'Z'] },
    foot: 'R stays 10 Ω at every frequency. Only XL and XC move.' },

  { name: 'Predict: where XL meets XC', mode: 'quiz', section: 2,
    task: 'At this frequency, XL equals XC. What is the circuit\'s impedance, Z?',
    state: { view: 'reactance', f: 50.33, phasor: false, ask: 'Z', readouts: ['XL', 'XC'] },
    options: [
      { label: 'Just the resistor\'s 10 Ω', right: true, why: 'Right. XL and XC cancel, so the net X is zero. Only R is left, so Z = 10 Ω.' },
      { label: 'Nothing at all, 0 Ω', why: 'The coil and the capacitor cancel each other, but the resistor is still there. Its 10 Ω does not change with frequency. So Z can only fall to R.' },
      { label: 'R, XL and XC added', why: 'That adds the reactances as if they pushed the same way. The coil\'s voltage points up and the capacitor\'s points down. So their ohms take away, and here they cancel.' },
      { label: 'The coil\'s XL alone', why: 'That forgets the capacitor. In series, its ohms take away from the coil\'s. Here they are equal, so the net X is zero and only R is left.' },
    ],
    why: '1. XL equals XC, so X = XL − XC = 0.\n2. Put it in: Z = √(R² + 0²).\n3. So Z = R = **10 Ω**, the resistor alone.',
    foot: 'Only XL and XC are drawn here, so you work Z out yourself.' },

  { name: 'The resonant frequency', mode: 'explore', section: 2,
    text: 'The frequency where XL equals XC is the [[resonant frequency]], fr. You find it by setting the two reactance rules equal. The rule to remember: `fr = 1 ÷ (2π√(LC))`.\n\nRead it as: multiply L by C, and take the square root. Times that by 2π, then divide 1 by the answer. R is not in the rule, so the resistor does not move fr.',
    state: { view: 'series', f: 50.33, cross: true, controls: [], readouts: ['XL', 'XC'] },
    foot: 'L is in henries and C in farads. Some books write fr as f₀.' },

  { name: 'Z falls to R, the current peaks', mode: 'explore', section: 3,
    text: 'What happens at fr? The reactances cancel, so Z = R. Cover I: the current is 230 ÷ 10 = **23 A**. That is the biggest current at any frequency.\n\nMove away from fr either way, and Z grows, so the current falls. Below fr, XC is bigger and the circuit acts like a capacitor. Above fr, it acts like a coil.',
    state: { view: 'series', f: 50.33, cross: true, controls: ['f'], rule: 'VIZ', cover: 'I', readouts: ['Z', 'I'] },
    foot: 'At fr the current is in step with the supply, as if only the resistor were there.' },

  { name: 'Worked: where it resonates', mode: 'explore', section: 4,
    text: 'Where does this circuit resonate? `fr = 1 ÷ (2π√(LC))`\n1. Change C to farads: 100 µF = 0.0001 F.\n2. Multiply L by C: fr = 1 ÷ (2π√0.00001).\n3. Take the square root: fr = 1 ÷ (2π × 0.003162).\n4. Multiply by 2π: fr = 1 ÷ 0.01987.\n5. Divide: fr = **50.3 Hz**.',
    state: { view: 'series', f: 50.33, cross: true, controls: [], readouts: ['Z', 'I'] },
    foot: 'So it resonates just above the 50 Hz UK mains frequency.' },

  { name: 'Now you: on 60 Hz', mode: 'quiz', section: 4,
    task: 'Many ships run at 60 Hz. What current does this circuit draw from 230 V there?',
    state: { view: 'series', f: 60, phasor: false, ask: 'I', rule: 'VIZ', cover: 'I', readouts: ['XL', 'XC'] },
    answer: { value: 15.3, unit: 'A', decimals: 1, slips: [
      { value: 23, why: 'That is the current at resonance, 50.3 Hz. At 60 Hz, XL and XC no longer cancel. Some net reactance comes back, so Z grows and the current falls.' },
      { value: 3.54, why: 'That adds XL and XC. In series they point opposite ways, so take one from the other: X = 37.7 − 26.5 = 11.2 Ω.' },
      { value: 20.5, why: 'That leaves out R. Z = √(R² + X²) = √(10² + 11.2²) = 15 Ω. Then I = 230 ÷ 15.' },
      { value: 20.6, why: 'That leaves out R. Z = √(R² + X²) = √(10² + 11.2²) = 15 Ω. Then I = 230 ÷ 15.' },
      { value: 10.8, why: 'That adds R and X as plain numbers. They sit at right angles, so use Pythagoras: Z = √(10² + 11.2²) = 15 Ω.' },
      { value: 10.9, why: 'That adds R and X as plain numbers. They sit at right angles, so use Pythagoras: Z = √(10² + 11.2²) = 15 Ω.' },
    ] },
    hint: 'Find XL and XC at 60 Hz. Then X = XL − XC, Z = √(R² + X²) and I = V ÷ Z.',
    why: '1. Find XL: 2π × 60 × 0.1 = 37.7 Ω.\n2. Find XC: 1 ÷ (2π × 60 × 0.0001) = 26.5 Ω.\n3. Take one from the other: X = 37.7 − 26.5 = 11.2 Ω.\n4. Find Z: Z = √(10² + 11.2²) = √(100 + 125.4) = 15 Ω.\n5. Cover I: I = 230 ÷ 15 = **15.3 A**.',
    foot: 'The same parts on the same 230 V. Only the frequency changed.' },

  { name: 'Q: more volts than the supply', mode: 'explore', section: 5,
    text: 'At fr, the full 23 A flows through the coil, and its XL is 31.6 Ω. Cover V: `V = I × X`.\n1. Put in the numbers: VL = 23 × 31.6.\n2. Multiply: VL = **727 V**, over three times the supply.\nThe capacitor has 727 V too, pointing down. The two cancel, so the resistor takes the whole 230 V. So the current is just V ÷ R.\n\nThe [[Q factor]] is the coil\'s volts divided by the supply\'s: 727 ÷ 230 = 3.16. 727 is 23 × 31.6, and 230 is 23 × 10. The 23 cancels, so Q is also XL ÷ R.',
    state: { view: 'series', f: 50.33, cross: true, controls: [], rule: 'VIX', cover: 'V', readouts: ['Q', 'I'] },
    foot: 'Safety: at series resonance the coil and the capacitor each get Q times the supply, here 727 V. Both must be rated for it.' },

  { name: 'Now you: the coil on 60 Hz', mode: 'quiz', section: 5,
    task: 'Back on 60 Hz, 15.3 A flows and the coil\'s XL is 37.7 Ω. What voltage is across the coil?',
    state: { view: 'series', f: 60, ask: 'VL', rule: 'VIX', cover: 'V', readouts: ['XL', 'I'] },
    answer: { value: 577, unit: 'V', decimals: 0, accept: [578], slips: [
      { value: 230, why: 'That is the supply. The coil can have more than the supply across it, even off resonance. Its voltage is I × XL.' },
      { value: 727, why: 'That is the coil\'s voltage at resonance, with 23 A. On 60 Hz only 15.3 A flows, so use that.' },
      { value: 153, why: 'That is the resistor\'s voltage, I × R. The coil\'s is I × XL, with XL = 37.7 Ω.' },
      { value: 0.406, why: 'That divides I by X. Cover V on the triangle: I and X sit side by side, so multiply.' },
    ] },
    hint: 'Cover V on the triangle: V = I × X, with I = 15.3 A and X = 37.7 Ω.',
    why: '1. Cover V: V = I × X.\n2. Put in the numbers: VL = 15.3 × 37.7.\n3. Multiply: VL = **577 V**, two and a half times the supply.\nThe drawing shows 578 V, worked without rounding.',
    foot: 'The same parts on the same 230 V supply, now on 60 Hz.' },

  { name: 'The width of the peak', mode: 'synthesise', section: 6,
    text: 'How wide is the peak? The [[bandwidth]] is the band of frequencies where the current stays above 0.707 of its peak. It is fr ÷ Q: 50.3 ÷ 3.16 = **15.9 Hz**.\n\nA high Q gives a sharp, narrow peak. Slide through fr and watch the current rise and fall.',
    read: 'How wide is the peak? The [[bandwidth]] is the band of frequencies where the current stays above 0.707 of its peak. It is fr ÷ Q: 50.3 ÷ 3.16 = **15.9 Hz**.\n\nA high Q gives a sharp, narrow peak.',
    state: { view: 'series', f: 50.33, band: true, cross: true, controls: ['f'], readouts: ['XL', 'XC', 'Z', 'I'] },
    foot: 'The dashed line marks 0.707 of the 23 A peak, about 16.3 A.' },

  { name: 'Parallel: the opposite', mode: 'explore', section: 6,
    text: 'Now put the coil and the capacitor in parallel. They share the same voltage. At fr their reactances are equal, so their currents are equal too. By CIVIL, the capacitor\'s current points up and the coil\'s points down. So the supply only carries the difference.\n\nThe supply current is at its lowest, so the impedance is at its highest. Yet each part carries a large current, back and forth between them.',
    state: { view: 'parallel', f: 50.33, cross: true, controls: ['f'], readouts: ['Z', 'I'] },
    foot: 'Ideal parts. A real coil\'s wire resistance moves parallel resonance a little lower.' },

  { name: 'What if R were bigger?', mode: 'quiz', section: 6,
    task: 'Say the 10 Ω resistor became 20 Ω. What happens to the current peak?',
    state: { view: 'series', f: 50.33, band: true, cross: true, ask: 'Q', rule: 'VIZ', cover: 'I', readouts: ['Q', 'I'] },
    options: [
      { label: 'The same fr, lower and wider', right: true, why: 'Right. R is not in the rule for fr, so the peak stays at 50.3 Hz. More R means less current at fr and a lower Q, so a wider peak.' },
      { label: 'The same fr, taller and narrower', why: 'That has R the wrong way round. At fr the current is V ÷ R, so more R means less current. And Q = XL ÷ R falls, so the peak gets wider.' },
      { label: 'A lower fr, the same height', why: 'R is not in fr = 1 ÷ (2π√(LC)), so it cannot move the peak. Only L and C set where it sits. R sets how tall and how wide it is.' },
      { label: 'A higher fr, lower and wider', why: 'Lower and wider is right. But R is not in the rule for fr, so the peak stays at 50.3 Hz. Only L and C move it.' },
    ],
    why: 'R is not in the rule for fr, so the peak stays at 50.3 Hz. At fr, Z = R. Cover I: I = 230 ÷ 20 = 11.5 A. Q = XL ÷ R halves to 1.58, so the bandwidth doubles. So **the same fr, lower and wider**.',
    foot: '20 Ω is an example value. The picture stays at 10 Ω.' },
];
