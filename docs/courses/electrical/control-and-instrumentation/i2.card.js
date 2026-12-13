// canvas: sensor
// Lesson i2: Sensors and signal conditioning. The panel works the bridge at 101 Ω (5.025 V, about 25 mV, 2.5 V after
// a gain of 100), the loop at 4 and 20 mA (1 V and 5 V across 250 Ω), 12 mA on a 0 to 100 °C range (50 °C; now you:
// 8 mA on 0 to 10 bar, 2.5 bar) and 12 bits (4,096 steps of about 1.22 mV). So the card's questions use other
// numbers: the bridge at 102 Ω (about 50 mV, about 5 V after the gain of 100); 200 Ω of cable at 25 °C (8 mA,
// unchanged; the cable drops 1.6 V); 16 mA (75 °C); a broken wire at 50 °C (0 mA); 10 bits (1,024 steps of about
// 4.88 mV). The live zero keeps the lesson's contested wording: two effects, and engineers disagree which is the reason.
// Fixes after review (12 Dec): the graph is temperature against current, so rise over run is 100 °C over 16 mA; the
// bits slider stops at 8, so step 11 never shows the 10-bit answer, and step 12 draws 10 bits with the step count
// hidden; the bridge "usually" gives millivolts; why a voltage shrinks in a cable and how the filter cuts hum.
const LESSON = { bits: { min: 2, max: 8, step: 1, value: 2 } };
const STEPS = [
  { name: 'A resistor that feels heat', mode: 'explore', section: 1,
    text: 'How does a controller know the temperature in a pipe? It reads a sensor. Here that is an [[RTD]], bottom left. It is a resistor whose value rises as it warms. The common type, a Pt100, is 100 Ω at 0 °C.\n\nDrag it up to 101 Ω, a few degrees warmer. That is just a 1% change.',
    read: 'How does a controller know the temperature in a pipe? It reads a sensor. Here that is an [[RTD]], bottom left. It is a resistor whose value rises as it warms. The common type, a Pt100, is 100 Ω at 0 °C.\n\nAt 101 Ω, a few degrees warmer, it has changed by just 1%.',
    still: { Rrtd: 101 },
    state: { view: 'bridge', Rrtd: 100, controls: ['Rrtd'] },
    foot: 'A Pt100 changes by less than 0.4 Ω for each °C.' },

  { name: 'The bridge', mode: 'explore', section: 2,
    text: 'How do you see 1 Ω in 100 Ω? Use a [[Wheatstone bridge]], as in fault location. It is two dividers side by side. The meter reads the difference between their middles.\n\nAt 100 Ω each side is two equal resistors. So each middle sits at half of 10 V, 5 V, and the meter reads 0 mV. Raise the RTD. Only its side\'s middle moves, so the meter shows just the change.',
    read: 'How do you see 1 Ω in 100 Ω? Use a [[Wheatstone bridge]], as in fault location. It is two dividers side by side. The meter reads the difference between their middles.\n\nAt 100 Ω each side is two equal resistors. So each middle sits at half of 10 V, 5 V, and the meter reads 0 mV. As the RTD rises, only its side\'s middle moves. So the meter shows just the change.',
    state: { view: 'bridge', Rrtd: 100, controls: ['Rrtd'] },
    foot: 'Example values: a 10 V supply and three fixed 100 Ω arms.' },

  { name: 'Boost the difference', mode: 'quiz', section: 2,
    task: 'The RTD warms to 102 Ω. A differential amplifier boosts the bridge\'s output 100 times. About what does it give?',
    options: [
      { label: 'About 5 V', right: true, why: 'Right. The middles are about 50 mV apart, and 50 mV × 100 is about 5 V.' },
      { label: 'About 505 V', why: 'That boosts the RTD side\'s middle on its own: 5.05 V × 100. Its shared 5 V gets boosted too, far past any supply. The amplifier boosts only the difference.' },
      { label: 'About 50 mV', why: 'That is the bridge\'s output before the amplifier. The amplifier then boosts it 100 times.' },
      { label: 'About 0.5 V', why: 'That boosts 50 mV only 10 times. The gain here is 100, so 50 mV becomes 5,000 mV, which is 5 V.' },
    ],
    why: '1. Take away the middles: 5.050 V − 5.000 V = 0.050 V, about 50 mV.\n2. Boost it 100 times: 0.050 V × 100 = **about 5 V**.',
    state: { view: 'bridge', Rrtd: 102, amp: true, ask: 'Vamp', controls: [] },
    foot: 'A gain of 100, as an example. A bridge usually gives only millivolts, so it needs an amplifier.' },

  { name: 'Send a current', mode: 'explore', section: 3,
    text: 'How do you send that signal down a long cable? A voltage would shrink on the way, because the cable drops some of it. So a transmitter near the sensor sends a current, from 4 to 20 mA. Warm the process and watch it climb.\n\nAt the controller it flows through 250 Ω. Cover V on the VIR triangle: 4 mA × 250 Ω = **1 V**. At 20 mA it is 5 V.',
    read: 'How do you send that signal down a long cable? A voltage would shrink on the way, because the cable drops some of it. So a transmitter near the sensor sends a current, from 4 to 20 mA. It climbs as the process warms.\n\nAt the controller it flows through 250 Ω. Cover V on the VIR triangle: 4 mA × 250 Ω = **1 V**. At 20 mA it is 5 V.',
    state: { view: 'loop', T: 0, Rc: 0, graph: false, power: false, controls: ['T'] },
    foot: 'This loop is perhaps the most common way to send a sensor\'s reading to a PLC.' },

  { name: 'Add some cable', mode: 'quiz', section: 3,
    task: 'At 25 °C this loop carries 8 mA. Now the cable has 200 Ω of resistance. What does the meter read?',
    options: [
      { label: '8 mA, the same', right: true, why: 'Right. The transmitter sets the current. The cable only drops some volts: 8 mA × 200 Ω = 1.6 V.' },
      { label: 'Less than 8 mA', why: 'That treats the cable like a load on a fixed voltage. Here the transmitter sets the current from the temperature. The supply has volts to spare to push it through the cable.' },
      { label: 'More than 8 mA', why: 'That expects the transmitter to push extra to make up for the cable. It works like a valve on the supply, holding 8 mA. With more cable, it just opens a little wider.' },
    ],
    why: 'A series loop carries one current all the way round. The transmitter sets it from the temperature: 8 mA at 25 °C. The cable drops 8 mA × 200 Ω = 1.6 V. The meter still reads **8 mA**.',
    state: { view: 'loop', T: 25, Rc: 200, graph: false, power: false, ask: 'I', controls: ['Rc'] },
    foot: 'The cable is drawn as one resistor, for both wires together.' },

  { name: 'Reading the loop', mode: 'explore', section: 4,
    text: 'What temperature does a reading mean? The graph is a straight line, so use rise over run: 100 °C up, over 16 mA along.\nThe rule, for a range from 0: `reading = (I − 4 mA) × range ÷ 16 mA`. Read it as: take off the 4 mA, then times the range over 16 mA.\n1. Take off the 4 mA: 12 mA − 4 mA = 8 mA.\n2. Find the slope: 100 °C ÷ 16 mA = 6.25 °C per mA.\n3. Multiply: 8 mA × 6.25 °C per mA = **50 °C**.',
    state: { view: 'loop', T: 50, Rc: 0, power: false, controls: ['T'] },
    foot: 'Quick check: 8 mA is half the 16 mA span, so 50 °C is half the range.' },

  { name: 'Now you: read the loop', mode: 'quiz', section: 4,
    task: 'Now you. The loop reads 16 mA. What temperature is the process at?',
    answer: { value: 75, unit: '°C', decimals: 0, slips: [
      { value: 100, why: 'That multiplies all 16 mA by 6.25 °C per mA. Take off the 4 mA first: 16 mA − 4 mA = 12 mA.' },
      { value: 80, why: 'That divides 16 mA by 20 mA. The span is 16 mA, from 4 to 20. So take off the 4 mA, then use 6.25 °C per mA.' },
      { value: 60, why: 'That takes off the 4 mA, then divides by 20 mA. The span is 16 mA, so the slope is 100 °C ÷ 16 mA = 6.25 °C per mA.' },
    ] },
    hint: 'Take off the 4 mA. Then multiply by the slope, 6.25 °C per mA.',
    why: '1. Take off the 4 mA: 16 mA − 4 mA = 12 mA.\n2. Multiply by the slope: 12 mA × 6.25 °C per mA = **75 °C**.\nQuick check: 12 mA is three quarters of the 16 mA span, so 75 °C is three quarters of the range.',
    state: { view: 'loop', T: 75, Rc: 0, power: false, ask: 'T', controls: [] },
    foot: 'A 0 to 100 °C transmitter, as an example.' },

  { name: 'Why start at 4 mA?', mode: 'explore', section: 5,
    text: 'Why does the scale start at 4 mA, not 0 mA? A zero that still carries current is a [[live zero]]. It gives two things. Engineers disagree about which one is the real reason.\n\nThe first: at 0 °C, 4 mA still flows. A two-wire transmitter can run on that. So the same two wires carry its power and its signal.',
    state: { view: 'loop', T: 0, Rc: 0, controls: ['T'] },
    foot: 'It works only if the transmitter needs no more than 4 mA.' },

  { name: 'A broken wire', mode: 'quiz', section: 5,
    task: 'The second thing: say a wire breaks at 50 °C. What does the meter read now?',
    options: [
      { label: '0 mA', right: true, why: 'Right. A break stops all current. Opening a loop to fit a meter is a break too. So first check what the controller does at 0 mA. It may raise an alarm or trip a pump.' },
      { label: '4 mA', why: '4 mA is the bottom of the range, and it flows only round a whole loop. With a wire open there is no path. So no current flows at all.' },
      { label: '12 mA', why: 'The transmitter sets the current only while the loop is whole. With a wire open there is no path for it. So no current flows at all.' },
    ],
    why: 'With one wire open, no current can flow: **0 mA**. A healthy loop reads 4 mA at the bottom of its range, so 0 mA stands out as a fault. Some engineers say this is the real reason for the live zero. Others say power is, and call the fault story a myth. Either way, both effects are real.',
    state: { view: 'loop', T: 50, Rc: 0, broken: true, ask: 'I', controls: ['broken', 'T'] },
    foot: 'A loop is like a bike chain: one current flows all the way round.' },

  { name: 'Cut the hum', mode: 'explore', section: 6,
    text: 'Two jobs are left: clean the signal, then count it. Cables pick up hum from power cables and machinery, 50 Hz here. A low-pass filter lets slow changes through and cuts fast ones down. The capacitor needs time to charge through the 10 kΩ. It keeps up with slow changes, but not with fast wiggles. A temperature changes slowly, so it gets through.\n\nTurn the filter on, and the hum almost disappears.',
    read: 'Two jobs are left: clean the signal, then count it. Cables pick up hum from power cables and machinery, 50 Hz here. A low-pass filter lets slow changes through and cuts fast ones down. The capacitor needs time to charge through the 10 kΩ. It keeps up with slow changes, but not with fast wiggles. A temperature changes slowly, so it gets through.\n\nAfter the filter, the hum has almost disappeared.',
    still: { filter: true },
    state: { view: 'filter', filter: false, controls: ['filter'] },
    foot: 'Example parts, 10 kΩ and 10 µF: cut-off 1 ÷ (2πRC), about 1.6 Hz. The hum\'s size is just for show.' },

  { name: 'Put together: count it', mode: 'synthesise', section: 6,
    text: 'Here is the whole chain at 50 °C. The loop carries 12 mA, and the 250 Ω turns it into 3 V. An ADC, an analogue-to-digital converter, turns that into a count. Its [[resolution]] is its number of bits.\n\nWith 2 bits, anything from 2.5 V to 3.75 V gives the same count, 2. Slide the bits up from 2 to 8. Each extra bit doubles the steps, so they get finer.',
    read: 'Here is the whole chain at 50 °C. The loop carries 12 mA, and the 250 Ω turns it into 3 V. An ADC, an analogue-to-digital converter, turns that into a count. Its [[resolution]] is its number of bits.\n\nWith 2 bits, anything from 2.5 V to 3.75 V gives the same count, 2. Each extra bit doubles the steps, so they get finer.',
    state: { view: 'adc', bits: 2, level: 3, controls: ['bits'] },
    foot: 'A DAC does the reverse, turning a count into a voltage.' },

  { name: 'Now you: step size', mode: 'quiz', section: 6,
    task: 'Now you. With 10 bits over the same 0 to 5 V, how big is each step?',
    answer: { value: 4.88, unit: 'mV', decimals: 2, accept: [4.9], slips: [
      { value: 500, why: 'That divides 5 V by 10, the number of bits. First count the steps: 2 to the power 10 is 1,024.' },
      { value: 250, why: 'That counts 2 × 10 = 20 steps. Each bit doubles the count, so 10 bits give 2¹⁰ = 1,024 steps.' },
      { value: 9.77, why: 'That uses 2⁹ = 512 steps. Ten bits give 2¹⁰ = 1,024 steps, so each step is half that size.' },
      { value: 1.22, why: 'That is the step for 12 bits. Ten bits give fewer steps, 1,024, so each step is bigger.' },
    ] },
    hint: 'Count the steps first: 2 to the power 10. Then share 5 V among them.',
    why: '1. Count the steps: 2¹⁰ = 1,024.\n2. Share out 5 V: 5 V ÷ 1,024 = about 0.00488 V.\n3. Convert: about **4.88 mV** a step.',
    state: { view: 'adc', bits: 10, ask: 'size', controls: [] },
    foot: 'Each extra bit doubles the count, so it halves the step.' },
];
