// canvas: triangle
// Lesson i4: Parallel circuits on AC. A 23 Ω heater, an ideal coil of 46 Ω reactance and an ideal capacitor of 57.5 Ω
// in parallel on 230 V, 50 Hz: 10 A, 5 A and 4 A (example values, as the lesson says). Two "now you" steps swap in
// other parts (a 23 Ω coil; a 115 Ω coil; a 46 Ω heater), each named as an example.
const LESSON = { V: 230, RP: 23, XL: 46, XC: 57.5 };
const STEPS = [
  { name: 'Every branch gets 230 V', mode: 'explore', section: 1,
    text: 'What do the branches of a parallel circuit share? The voltage. Each branch is across the same two points, so each gets the full 230 V. It is the one thing every branch shares. So draw V first, lying flat, and measure each current from it.\n\nSo work each branch on its own. Cover I: I = V ÷ R, so the 23 Ω heater draws **10 A**. Switch in the coil too: it gets the same 230 V.',
    read: 'What do the branches of a parallel circuit share? The voltage. Each branch is across the same two points, so each gets the full 230 V. It is the one thing every branch shares. So draw V first, lying flat, and measure each current from it.\n\nSo work each branch on its own. Cover I: I = V ÷ R, so the 23 Ω heater draws **10 A**. A coil beside it gets the same 230 V.',
    state: { circuit: 'parallel', on: ['R'], controls: ['coil'], readouts: [], rule: 'VIR', cover: 'I', triangle: false },
    foot: 'For a coil, put its reactance X in R\'s place: 230 ÷ 46 = 5 A.' },

  { name: 'Each current points its own way', mode: 'explore', section: 2,
    text: 'Which way does each branch\'s current point? The heater\'s is in step with V, so IR lies flat. A coil\'s current lags by 90°. The arrows turn anticlockwise, so lagging means below V: IL points straight down. A capacitor\'s leads by 90°, so IC points straight up. That\'s CIVIL.\n\nSwitch each branch in and out, and watch its arrow.',
    read: 'Which way does each branch\'s current point? The heater\'s is in step with V, so IR lies flat. A coil\'s current lags by 90°. The arrows turn anticlockwise, so lagging means below V: IL points straight down. A capacitor\'s leads by 90°, so IC points straight up. That\'s CIVIL.',
    state: { circuit: 'parallel', on: ['R', 'L'], controls: ['heater', 'coil', 'cap'], readouts: [], triangle: false },
    foot: 'A real coil\'s wire has resistance, so its current lags by less than 90°.' },

  { name: 'What does the supply carry?', mode: 'quiz', section: 2,
    task: 'The heater draws 10 A and the coil 5 A. What does the supply cable carry?',
    state: { circuit: 'parallel', on: ['R', 'L'], ask: 'I', controls: [], readouts: ['sum'], triangle: false },
    options: [
      { label: 'Between 10 A and 15 A', right: true, why: 'Right. The two currents peak at different moments, so they don\'t add plainly. The supply carries 11.2 A.' },
      { label: 'Exactly 15 A', why: 'That adds the readings as plain numbers, as on DC. But the coil\'s current peaks a quarter cycle after the heater\'s. The peaks never arrive together, so the total is less: 11.2 A.' },
      { label: 'Exactly 10 A', why: 'That ignores the coil, as if its current went nowhere. The coil\'s current flows in the supply cable too. It adds to the heater\'s at right angles, giving 11.2 A.' },
      { label: 'Exactly 5 A', why: 'That takes the coil\'s current from the heater\'s, as if they pointed opposite ways. They don\'t: IR lies flat and IL points down. Only a coil and a capacitor cancel like that.' },
    ],
    why: 'The currents peak at different moments, so they add as arrows, tip to tail. The slope is longer than the 10 A side, but shorter than 10 + 5 = 15 A. It works out at **11.2 A**.',
    foot: 'The 23 Ω heater and the 46 Ω coil are example values.' },

  { name: 'Why the readings don\'t add up', mode: 'explore', section: 3,
    text: 'Why is the supply less than 15 A? The heater\'s current peaks with the voltage. The coil\'s peaks a quarter cycle later. So the two peaks never arrive together, and the supply\'s peak is smaller than both added.\n\nThe rule to remember: the supply current is the **arrow sum** of the branch currents.',
    state: { circuit: 'parallel', on: ['R', 'L'], controls: [], readouts: ['sum'] },
    foot: 'Current into a junction still equals current out, at every instant. It\'s the peaks that don\'t line up.' },

  { name: 'The current triangle', mode: 'explore', section: 4,
    text: 'Lay the arrows tip to tail. IR is the flat side. IL and IC share the upright, pointing opposite ways, so the upright is IL − IC. The supply current, I, is the slope.\n\nPythagoras gives the rule: `I = √(IR² + (IL − IC)²)`. Read it as: the supply current is the root of the flat side squared plus the upright squared. For the angle φ, use TOA: cover T, so tan φ = upright ÷ IR.',
    state: { circuit: 'parallel', on: ['R', 'L', 'C'], controls: [], readouts: ['phi'], rule: 'TOA', cover: 'T' },
    foot: 'With no capacitor, the upright is just IL. With no coil, it is just IC.' },

  { name: 'Worked: a heater and a coil', mode: 'explore', section: 5,
    text: 'Say the 23 Ω heater and the 46 Ω coil are on 230 V.\n1. Find the heater\'s current: IR = 230 ÷ 23 = 10 A.\n2. Find the coil\'s: IL = 230 ÷ 46 = 5 A.\n3. Put both in: I = √(10² + 5²).\n4. Square each one: I = √(100 + 25).\n5. Add: I = √125.\n6. Take the root: I = **11.2 A**, not 15 A.\n7. Find the angle: tan φ = 5 ÷ 10 = 0.5, so φ = 26.6°, lagging.',
    state: { circuit: 'parallel', on: ['R', 'L'], controls: [], readouts: ['phi'], rule: 'TOA', cover: 'T' },
    foot: 'You don\'t need the impedance for this. The currents do all the work.' },

  { name: 'Now you: a 23 Ω coil', mode: 'quiz', section: 5,
    task: 'Now a 23 Ω heater sits in parallel with a coil of 23 Ω reactance, on 230 V. What current does the supply carry?',
    state: { circuit: 'parallel', on: ['R', 'L'], XL: 23, ask: 'I', controls: [], readouts: ['sum', 'phi'], rule: 'VIX', cover: 'I' },
    answer: { value: 14.1, unit: 'A', decimals: 1, accept: [14], slips: [
      { value: 20, why: 'That adds the two currents plainly, 10 + 10. They peak a quarter cycle apart, so add them as arrows: √(10² + 10²).' },
      { value: 0, why: 'That takes one from the other, as if they pointed opposite ways. The heater\'s current lies flat and the coil\'s points down. Only a coil and a capacitor cancel.' },
      { value: 200, why: 'That is the current squared: 100 + 100. Take the square root to get the current.' },
    ] },
    hint: 'Find each branch current with I = V ÷ R or I = V ÷ X. Then use I = √(IR² + IL²).',
    why: '1. Find the heater\'s current: IR = 230 ÷ 23 = 10 A.\n2. Find the coil\'s: IL = 230 ÷ 23 = 10 A.\n3. Put both in: I = √(10² + 10²).\n4. Square each one: I = √(100 + 100).\n5. Add: I = √200.\n6. Take the root: I = **14.1 A**.\n7. Find the angle: tan φ = 10 ÷ 10 = 1, so φ = 45°, lagging.',
    foot: 'The 23 Ω coil is an example value.' },

  { name: 'Add a capacitor', mode: 'explore', section: 6,
    text: 'How can the supply carry less than one branch? Leave the heater off for now. The coil draws 5 A, pointing down. A 57.5 Ω capacitor draws 230 ÷ 57.5 = 4 A, pointing up. They cancel, so the supply carries just 5 − 4 = 1 A. That is less than either branch.\n\nNow switch the heater in. The supply is √(10² + 1²), **about 10 A**, down from 11.2 A.',
    read: 'How can the supply carry less than one branch? Leave the heater off for now. The coil draws 5 A, pointing down. A 57.5 Ω capacitor draws 230 ÷ 57.5 = 4 A, pointing up. They cancel, so the supply carries just 5 − 4 = 1 A. That is less than either branch.\n\nWith the heater in, the supply is √(10² + 1²), **about 10 A**, down from 11.2 A.',
    state: { circuit: 'parallel', on: ['L', 'C'], controls: ['heater', 'coil', 'cap'], readouts: ['sum'], rule: 'VIX', cover: 'I' },
    foot: 'These sums treat the coil as ideal. A real coil\'s wire has resistance too.' },

  { name: 'Coil and capacitor alone', mode: 'quiz', section: 6,
    task: 'Now only a smaller coil and the 57.5 Ω capacitor are switched in. They draw 2 A and 4 A. What does the supply carry?',
    state: { circuit: 'parallel', on: ['L', 'C'], XL: 115, ask: 'I', controls: [], readouts: ['sum'] },
    options: [
      { label: '2 A', right: true, why: 'Right. The two currents point opposite ways, so take one from the other: 4 − 2 = 2 A.' },
      { label: '6 A', why: 'That adds them as plain numbers. But the coil\'s current points down and the capacitor\'s points up. They are half a cycle apart, so they cancel: 4 − 2 = 2 A.' },
      { label: '4.5 A', why: 'That uses Pythagoras, as if they sat at right angles. They don\'t: one points straight down, the other straight up. So subtract: 4 − 2 = 2 A.' },
    ],
    why: 'The coil\'s 2 A points down and the capacitor\'s 4 A points up. They cancel, so the supply carries 4 − 2 = **2 A**. The capacitor\'s is bigger, so the supply leads.',
    foot: 'This coil is 115 Ω, an example value: 230 ÷ 115 = 2 A.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. Switch any branch in or out. The heater sets the flat side. The coil and the capacitor share the upright, and they cancel each other. The supply current is always the slope.\n\nSo the supply is never more than the plain sum. And it\'s never less than the heater\'s current.',
    read: 'Put it together. The heater sets the flat side. The coil and the capacitor share the upright, and they cancel each other. The supply current is always the slope.\n\nSo the supply is never more than the plain sum. And it\'s never less than the heater\'s current.',
    state: { circuit: 'parallel', on: ['R', 'L', 'C'], controls: ['heater', 'coil', 'cap'], readouts: ['sum', 'phi'] },
    foot: 'Branch readings that don\'t add up are normal here. They don\'t mean a faulty meter.' },

  { name: 'Last one: all three', mode: 'quiz', section: 6,
    task: 'Now switch in a 46 Ω heater as well. The branches draw 5 A, 2 A and 4 A. What does the supply carry?',
    state: { circuit: 'parallel', on: ['R', 'L', 'C'], RP: 46, XL: 115, ask: 'I', controls: [], readouts: ['sum', 'phi'] },
    answer: { value: 5.39, unit: 'A', decimals: 2, accept: [5.4], slips: [
      { value: 11, why: 'That adds all three as plain numbers. They peak at different moments, so add them as arrows. First take IL from IC for the upright.' },
      { value: 7.81, why: 'That adds the coil\'s and the capacitor\'s currents, 2 + 4. They point opposite ways, so take one from the other: the upright is 4 − 2 = 2 A.' },
      { value: 7, why: 'That adds the heater\'s 5 A and the upright\'s 2 A plainly. They sit at right angles, so use Pythagoras: √(5² + 2²).' },
      { value: 29, why: 'That is the current squared: 25 + 4. Take the square root to get the current.' },
    ] },
    hint: 'Take the smaller of IL and IC from the larger for the upright. Then use I = √(IR² + upright²).',
    why: '1. Find the upright: 4 − 2 = 2 A, leading.\n2. Put it in: I = √(5² + 2²).\n3. Square each one: I = √(25 + 4).\n4. Add: I = √29.\n5. Take the root: I = **5.39 A**, leading.',
    foot: 'The 46 Ω heater is an example value: 230 ÷ 46 = 5 A.' },
];
