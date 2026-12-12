// canvas: loop
const STEPS = [
  { name: 'The triangle', mode: 'explore', section: 1, text: 'V sits on top. I and R sit side by side.\n\nCover I and you see V over R.', state: { V: 12, R: 6, triangle: 'VIR', cover: 'I', controls: ['V', 'R'] }, foot: 'A 12 V supply and a 6 Ω load.' },
  { name: 'Cover V', mode: 'explore', section: 1, text: 'Cover V and I and R sit side by side: multiply.', state: { V: 12, R: 6, triangle: 'VIR', cover: 'V' }, foot: 'The same loop.' },
  { name: 'Use it', mode: 'quiz', section: 2, task: 'Cover I: what current flows?', answer: { value: 2, unit: 'A', decimals: 2, slips: [{ value: 72, why: 'That multiplies. One over the other means divide.' }] }, hint: 'I = V ÷ R.', why: 'I = 12 ÷ 6 = 2 A.', state: { V: 12, R: 6, triangle: 'VIR', cover: 'I', ask: 'I', controls: [] } },
  { name: 'Charge in 300 s', mode: 'quiz', section: 3, task: '2 A for 300 s: how many coulombs?', answer: { value: 600, unit: 'C', decimals: 0, slips: [{ value: 150, why: 'That divides. Q = I × t.' }] }, hint: 'Q = I × t.', why: 'Q = 2 × 300 = 600 C.', state: { V: 12, R: 6, counter: true, time: 300, ask: 'Q', triangle: 'QIt', cover: 'Q', controls: [] } },
];
