// canvas: stator
// Lesson i4, Variable frequency drives: the torque view with a drive (vf). The sketch motor is the canvas's: four poles,
// 400 V 50 Hz, 8 V per hertz up to 50 Hz, 400 V held above it (the slider runs 2.5 to 60 Hz), full-load torque at
// 60 rpm of slip. The panel works 40 Hz (320 V, 1200 rpm), its "now you" is 25 Hz (200 V, 750 rpm), the slip example is
// 1440 and 1140 rpm, and the fan's power at 40 Hz is 0.8³ = 0.51. So the card asks 10 Hz (Ns 300 rpm), 30 Hz (240 V),
// 25 Hz at full-load torque on a flat load line (690 rpm) and 20 Hz (160 V, 600 rpm). The fan-power readout comes from
// the fan's actual speeds: 0.53 at 40 Hz, as the fan turns at 1163 ÷ 1440 = 0.81 of its 50 Hz speed, so the words say
// "about half" and give both speeds. Fixes after review (12 Dec): the why on steps 2, 6 and 9, the fan's speeds on step 10.
// The frequency is shown on the slider only; the canvas's defaults are the lesson's, so no LESSON is needed.
const STEPS = [
  { name: 'Turn the frequency', mode: 'explore', section: 1,
    text: 'How do you slow an induction motor? Change the frequency you feed it. The field follows the frequency, and the rotor follows the field.\n\nA [[variable frequency drive]] makes the new frequency. Inside, it turns the mains into DC, stored in capacitors on its DC bus. Then it switches that DC back into AC at the frequency you set. Slide the frequency down and watch the curve and the speeds move.',
    read: 'How do you slow an induction motor? Change the frequency you feed it. The field follows the frequency, and the rotor follows the field.\n\nA variable frequency drive makes the new frequency. Inside, it turns the mains into DC, stored in capacitors on its DC bus. Then it switches that DC back into AC at the frequency you set. Turn the frequency down, and the curve and both speeds come down with it.',
    state: { view: 'torque', vf: true, f: 50, loadline: 'fan', controls: ['f'], readouts: ['Ns', 'N'] },
    foot: 'Safety: the DC bus capacitors can stay charged at a dangerous voltage after isolation. Wait the time marked on the drive, then prove the DC bus dead with an approved tester.' },

  { name: 'Predict: 10 Hz', mode: 'quiz', section: 1,
    task: 'The drive is set to 10 Hz. The motor has four poles. What is the synchronous speed, Ns?',
    state: { view: 'torque', vf: true, f: 10, loadline: 'fan', ask: 'curve', controls: ['f'], readouts: ['Ns'] },
    answer: { value: 300, unit: 'rpm', decimals: 0, slips: [
      { value: 600, why: 'That uses 2 for P. P is the number of poles, and this motor has four. So 1200 ÷ 4 = 300 rpm.' },
      { value: 4800, why: 'That multiplies by the poles. More poles make the field turn slower, so divide by P: 1200 ÷ 4 = 300 rpm.' },
      { value: 1500, why: 'That is the speed on 50 Hz. The field follows the frequency, so on 10 Hz it turns five times slower.' }] },
    hint: 'Use Ns = 120 × f ÷ P, with f = 10 Hz and P = 4.',
    why: '1. Write the rule: Ns = 120 × f ÷ P.\n2. Put in the numbers: Ns = 120 × 10 ÷ 4.\n3. Multiply the top: Ns = 1200 ÷ 4.\n4. Divide: Ns = **300 rpm**.\nA fifth of 50 Hz gives a fifth of 1500 rpm.',
    foot: 'A sketch of a four-pole, 400 V, 50 Hz motor driving a fan.' },

  { name: 'Hold the volts', mode: 'explore', section: 2,
    text: 'Why must the volts follow the frequency? Remember from transformers: a winding\'s volts grow with its flux and its frequency. So its flux follows volts ÷ frequency. Here the drive holds 400 V at every frequency.\n\nTurn the frequency down and the flux climbs past rated. The iron is nearly full already, so it saturates. Then the motor draws far more current and overheats.',
    state: { view: 'torque', vf: true, volts: 'fixed', f: 25, loadline: 'fan', controls: ['f'], readouts: ['V', 'flux'] },
    foot: 'The flux readout is a share of rated flux: 1.00 is the flux at 8 V per hertz.' },

  { name: 'Volts that follow', mode: 'quiz', section: 2,
    task: 'Now the drive gives 8 V for each hertz. At 25 Hz, what happens to the flux?',
    state: { view: 'torque', vf: true, f: 25, loadline: 'fan', ask: 'curve', controls: [], readouts: ['V', 'flux'] },
    options: [
      { label: 'It stays at rated', right: true, why: 'Right. Half the frequency gets half the volts. So V ÷ f stays the same, and so does the flux.' },
      { label: 'It doubles, as with fixed volts', why: 'That was with 400 V held. Now the volts halve along with the frequency. So V ÷ f does not change, and nor does the flux.' },
      { label: 'It halves, with the frequency', why: 'The flux follows V ÷ f, not the frequency alone. The volts halve too, so the two cancel out. The flux holds.' }],
    why: '1. At 50 Hz: V ÷ f = 400 ÷ 50 = 8 V per hertz.\n2. At 25 Hz: V ÷ f = 200 ÷ 25 = 8 V per hertz.\n3. The same V ÷ f, so the **flux stays at rated**.',
    foot: '8 V per hertz comes from the motor\'s rating: 400 V on 50 Hz.' },

  { name: 'A slower fan, worked', mode: 'explore', section: 3,
    text: 'Say you set the fan\'s drive to 40 Hz. Find the volts and the field\'s speed. Keeping V ÷ f constant just means scaling by the frequency ratio.\n1. Find the ratio: 40 ÷ 50 = 0.8.\n2. Scale the volts: V = 0.8 × 400 = **320 V**.\n3. Scale the field\'s speed: Ns = 0.8 × 1500 = **1200 rpm**.',
    state: { view: 'torque', vf: true, f: 40, ghost: true, loadline: 'fan', controls: [], readouts: ['V', 'Ns'] },
    foot: 'Real drives work the same way. A 460 V, 60 Hz drive typically gives 230 V at 30 Hz.' },

  { name: 'Now you: 30 Hz', mode: 'quiz', section: 3,
    task: 'Now you: the fan\'s drive is set to 30 Hz. What volts does the drive give?',
    state: { view: 'torque', vf: true, f: 30, ghost: true, loadline: 'fan', ask: 'V', controls: [], readouts: ['V', 'Ns'] },
    answer: { value: 240, unit: 'V', decimals: 0, slips: [
      { value: 400, why: 'That leaves the volts alone. At 30 Hz the flux would then climb past rated. Scale the volts by the ratio: 0.6 × 400 = 240 V.' },
      { value: 380, why: 'That takes 20 V off, one for each hertz. The drive gives 8 V for each hertz. So scale instead: 0.6 × 400 = 240 V.' },
      { value: 667, why: 'That scales the wrong way, 400 ÷ 0.6. Less frequency needs fewer volts, so multiply: 0.6 × 400 = 240 V.' }] },
    hint: 'Find the ratio 30 ÷ 50, then scale the 400 V by it.',
    why: '1. Find the ratio: 30 ÷ 50 = 0.6.\n2. Scale the volts: V = 0.6 × 400.\n3. Multiply: V = **240 V**.\nCheck: 30 Hz at 8 V per hertz is 240 V too. The field turns at 0.6 × 1500 = 900 rpm.',
    foot: 'One ratio scales both the volts and the field\'s speed.' },

  { name: 'The curve slides', mode: 'explore', section: 4,
    text: 'What happens to the torque-speed curve? It keeps its shape and slides to the new field speed. The dashed curve is 50 Hz.\n\nWhy the same shape? The bars\' current depends on how fast the field sweeps past them. That sweep speed is the slip in rpm. So the same torque needs the same slip in rpm. Here, full-load torque needs 60 rpm of slip: 1440 rpm on 50 Hz, 1140 rpm on 40 Hz.',
    state: { view: 'torque', vf: true, f: 40, ghost: true, loadline: 'flat', load: 1, controls: [], readouts: ['Ns', 'N'] },
    foot: 'The flat line is a load that needs full-load torque at every speed, an example.' },

  { name: 'Now you: 25 Hz', mode: 'quiz', section: 4,
    task: 'The same full-load torque, with the drive at 25 Hz. How fast does the rotor turn?',
    state: { view: 'torque', vf: true, f: 25, ghost: true, loadline: 'flat', load: 1, ask: 'curve', controls: [], readouts: ['Ns', 'N'] },
    answer: { value: 690, unit: 'rpm', decimals: 0, slips: [
      { value: 750, why: 'That is the field\'s speed. The rotor must slip behind it to make torque. Take off the 60 rpm of slip: 750 − 60 = 690 rpm.' },
      { value: 720, why: 'That halves 1440 rpm, so it halves the slip too. The same torque needs the same slip in rpm, 60 rpm, at any frequency. So 750 − 60 = 690 rpm.' }] },
    hint: 'Find the field\'s speed at 25 Hz first. Then take off the same 60 rpm of slip.',
    why: '1. Find the field\'s speed: Ns = 120 × 25 ÷ 4 = 750 rpm.\n2. Take off the slip: N = 750 − 60.\n3. Subtract: N = **690 rpm**.\nThe curve has slid left, and the slip in rpm is the same.',
    foot: 'The 60 rpm of slip at full-load torque belongs to this sketch motor, an example.' },

  { name: 'Above 50 Hz', mode: 'explore', section: 4,
    text: 'What happens above 50 Hz? The drive cannot give more than the motor\'s 400 V. So the volts per hertz fall, and the flux falls with them.\n\nThe curve still slides right, but its peak drops. This is [[field weakening]]. So V ÷ f stays constant only up to rated frequency.',
    state: { view: 'torque', vf: true, f: 60, ghost: true, loadline: 'fan', controls: ['f'], readouts: ['V', 'flux'] },
    foot: 'Below 50 Hz, rated torque is on offer at any speed. Above it, the torque on offer falls as the speed rises.' },

  { name: 'A gentle start', mode: 'explore', section: 5,
    text: 'Why does a drive start a motor so gently? Rotor frequency = s × f, and a still rotor has s = 1. Direct on line, the field sweeps the still bars at the full 50 Hz. So a huge current flows, about six times full-load current.\n\nSay the drive starts at 2.5 Hz. The still rotor sees just 2.5 Hz, about what it sees running normally. So the current stays near full load, with strong torque. Slide to 50 Hz to compare.',
    read: 'Why does a drive start a motor so gently? Rotor frequency = s × f, and a still rotor has s = 1. Direct on line, the field sweeps the still bars at the full 50 Hz. So a huge current flows, about six times full-load current.\n\nSay the drive starts at 2.5 Hz. The still rotor sees just 2.5 Hz, about what it sees running normally. So the current stays near full load, with strong torque.',
    state: { view: 'torque', vf: true, lock: true, f: 2.5, loadline: 'none', controls: ['f'], readouts: ['fr', 'I'] },
    foot: 'A soft starter cuts only the volts, so it cuts the starting torque too.' },

  { name: 'Saving energy', mode: 'synthesise', section: 6,
    text: 'Where does a drive save the most? On fans and centrifugal pumps. Their power goes roughly with the speed cubed: new power = full power × (speed ratio)³.\n\nThe fan turns at 1440 rpm on 50 Hz. At 40 Hz it turns at 1163 rpm, about 0.8 of that. 0.8 × 0.8 × 0.8 = 0.51, so it needs about half the power. The readout says 0.53, as 1163 ÷ 1440 is 0.81. The slower fan needs less torque, so the motor slips a little less.',
    state: { view: 'torque', vf: true, f: 40, ghost: true, loadline: 'fan', controls: ['f'], readouts: ['N', 'P'] },
    foot: 'The catch: the motor\'s own cooling fan slows down too, so the motor can run hotter.' },

  { name: 'Put it together', mode: 'quiz', section: 6,
    task: 'The fan\'s drive is set to 20 Hz. Which is right?',
    state: { view: 'torque', vf: true, f: 20, ghost: true, loadline: 'fan', ask: 'curve', controls: [], readouts: ['V', 'Ns'] },
    options: [
      { label: '160 V, 600 rpm, rated torque', right: true, why: 'Right. Everything scales by 20 ÷ 50 = 0.4. Below 50 Hz the flux holds, so rated torque is on offer.' },
      { label: '400 V, 600 rpm, rated torque', why: 'Held at 400 V, the flux would climb to two and a half times rated. The iron would saturate and the motor overheat. The volts must fall with the frequency.' },
      { label: '160 V, 600 rpm, less torque', why: 'The torque on offer falls only above rated frequency, where the volts run out. At 20 Hz, V ÷ f holds, so the flux holds too.' }],
    why: '1. Scale the volts by 20 ÷ 50 = 0.4: V = 0.4 × 400 = 160 V.\n2. Scale the field\'s speed: Ns = 0.4 × 1500 = 600 rpm.\n3. Below 50 Hz the flux holds, so **rated torque is on offer**.',
    foot: 'Running slow on a heavy load for a long time? Check the motor\'s cooling with its maker.' },
];
