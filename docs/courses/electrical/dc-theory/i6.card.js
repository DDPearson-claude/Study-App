// canvas: energy
// i6, Energy, the bill and efficiency. The kettle runs for minutes and the heaters for hours, so the clock
// steps in 3 minutes (0.05 h) up to the 4 hours of the longest example; the power runs 0.1 to 6 kW (the kettle
// opens on 3 kW, and doubles to 6 kW); the efficiency control spans 10% to 95%, opening on the pump motor's 85%.
const LESSON = {
  P: { min: 100, max: 6000, step: 100, value: 3000 },
  t: { min: 0, max: 4, step: 0.05, value: 0.05 },
  price: { min: 10, max: 60, step: 1, value: 25 },
  eta: { min: 10, max: 95, step: 1, value: 85 },
};
const STEPS = [
  { name: 'How fast, and for how long', mode: 'explore', section: 1,
    text: 'How much energy has a kettle used? Just ask two things: how fast, and for how long.\n\nSay it is a 3 kW kettle. Change its power or its time, then run the clock. The meter counts the energy in kWh, the unit on a bill, and the box below counts it in joules.',
    read: 'How much energy has a kettle used? Just ask two things: how fast, and for how long. Say it is a 3 kW kettle: in 3 minutes the joules pile up to 540 kJ.',
    state: { name: 'kettle', P: 3000, t: 0.05, readouts: ['J'], controls: ['P', 't'] },
    foot: 'The clock is sped up and the power held steady. A real kettle switches itself off when it boils.' },

  { name: 'Twice as long', mode: 'quiz', section: 1,
    task: 'The 3 kW kettle took 540 kJ in 3 minutes. Now it runs for 6 minutes. What happens to the energy?',
    state: { name: 'kettle', P: 3000, t: 0.1, readouts: ['J'], ask: 'E', run: false, controls: ['t'] },
    options: [
      { label: 'It stays at 540 kJ', why: 'That is true of the power, not the energy. The kettle still takes 3 kW, the same joules each second. Energy is the total, and 6 minutes holds twice as many seconds, so twice as many joules pile up.' },
      { label: 'It doubles', right: true, why: 'Each second adds the same 3000 J, and 6 minutes has twice as many seconds. So 540 kJ becomes 1,080 kJ, which shows as 1.08 MJ.' },
      { label: 'It goes up four times', why: 'Four times is what a resistor\'s heat does when its current doubles, because the current is squared. Nothing is squared here. Each second adds the same joules, so twice the seconds just gives twice the total.' },
    ],
    why: 'Each second the 3 kW kettle adds 3000 J. Twice the time is twice the seconds, so twice the joules: 1,080 kJ, or 1.08 MJ.',
    foot: 'The kettle\'s power is held steady while it runs.' },

  { name: 'Power times time', mode: 'explore', section: 1,
    text: 'A watt is one joule every second, so energy is power times time: `E = P × t`. It is a triangle: E on top, P and t side by side.\nThe kettle: E = 3 kW × 3 min.\n1. Go down a rung, × 1000: E = 3000 W × 3 min.\n2. Turn minutes into seconds: E = 3000 W × 180 s.\n3. Multiply: **E = 540,000 J, or 540 kJ.**',
    state: { name: 'kettle', P: 3000, t: 0.05, readouts: ['J'], controls: ['P', 't'] },
    foot: 'Read it as: energy in joules is power in watts times time in seconds.' },

  { name: 'The kilowatt-hour', mode: 'explore', section: 2,
    text: 'A joule is tiny: the kettle\'s 3 minutes took 540,000 of them. So the bill counts a bigger lump, the [[kilowatt-hour]], 1 kW kept up for 1 hour: kWh = kW × hours, the same triangle.\n1. Turn minutes into hours, ÷ 60: E = 3 kW × 0.05 h.\n2. Multiply: **E = 0.15 kWh.**\n3. Check it in joules: 0.15 × 3.6 = 0.54 MJ, the 540 kJ from before.',
    state: { name: 'kettle', P: 3000, t: 0.05, readouts: ['J'], controls: ['P', 't'] },
    foot: 'One kWh is 1000 W × 3600 s = 3,600,000 J, or 3.6 MJ. A kW is how fast. A kWh is how much.' },

  { name: 'Half an hour', mode: 'quiz', section: 2,
    task: 'Say a 2 kW heater runs for 30 minutes. What does the meter add, in kWh?',
    state: { name: 'heater', P: 2000, t: 0.5, ask: 'E', run: false, controls: ['P'] },
    answer: { value: 1, unit: 'kWh', decimals: 2, slips: [
      { value: 60, why: 'That treats 30 minutes as 30 hours. The meter counts in hours, so turn the minutes into hours first: 30 ÷ 60 = 0.5 h.' },
      { value: 0.6, why: 'That reads 30 minutes as 0.3 h. An hour has 60 minutes, not 100, so 30 minutes is half an hour: 0.5 h.' },
      { value: 1000, why: 'That is watt-hours: 2000 W × 0.5 h = 1000 Wh. Go up a rung for kilowatt-hours: divide by 1000.' },
    ] },
    hint: 'kWh = kW × hours. Turn the 30 minutes into hours first.',
    why: '1. Turn minutes into hours, ÷ 60: E = 2 kW × 0.5 h.\n2. Multiply: E = 1 kWh.',
    foot: 'A real heater\'s thermostat switches it on and off. Here it runs steadily.' },

  { name: 'Pricing the energy', mode: 'explore', section: 3,
    text: 'What does it cost to run? Find the kWh, then times by the price of one kWh: `cost = kWh × price per kWh`.\nSay a 3 kW immersion heater runs 2 hours at 25p: cost = 3 × 2 × 25p.\n1. Find the energy: cost = 6 kWh × 25p.\n2. Multiply: cost = 150p.\n3. Turn pence into pounds, ÷ 100: **cost = £1.50.**',
    state: { name: 'immersion heater', P: 3000, t: 2, price: 25, bill: true, controls: ['P', 't', 'price'] },
    foot: 'You need no volts or amps, just the kW and the hours. The cost prices the energy alone.' },

  { name: 'Your turn: the bill', mode: 'quiz', section: 3,
    task: 'Say a 2 kW heater runs for 4 hours, at 25p per kWh. What does it cost, in pounds?',
    state: { name: 'heater', P: 2000, t: 4, price: 25, bill: true, ask: 'E', run: false, controls: ['P', 't', 'price'] },
    answer: { value: 2, unit: '£', decimals: 2, slips: [
      { value: 200, why: 'That is right in pence: 200p. The question wants pounds, so divide by 100: £2.00.' },
      { value: 8, why: 'That is the energy, 8 kWh, not the cost. Times it by the price of one kWh, 25p, to price it.' },
      { value: 2000, why: 'That uses watts, so it prices 8000 watt-hours. The price is per kilowatt-hour: 2000 W is 2 kW, so the energy is 8 kWh.' },
    ] },
    hint: 'Find the energy first, kW × hours. Then times by 25p, and divide by 100 for pounds.',
    why: '1. Find the energy: cost = 8 kWh × 25p.\n2. Times by the price: cost = 200p.\n3. Turn pence into pounds: cost = £2.00.',
    foot: '25p per kWh is a practice price, not a real tariff.' },

  { name: 'Where the power goes', mode: 'explore', section: 4,
    text: 'Of the energy you put in, how much does the job you wanted? That share is the [[efficiency]], η, the Greek letter eta. The rest is wasted, usually as heat.\n\nThe rule: `η = useful out ÷ in`, times 100 for a percentage. It works in joules or in watts, as both are counted over the same time. Change η and watch the split.',
    read: 'Of the energy you put in, how much does the job you wanted? That share is the [[efficiency]], η, the Greek letter eta. The rest is wasted, usually as heat. The rule: η = useful out ÷ in, times 100 for a percentage. It works in joules or in watts, as both are counted over the same time.',
    state: { view: 'efficiency', load: 'motor', name: 'pump motor', P: 2000, eta: 60, controls: ['P', 'eta'] },
    foot: 'A filament bulb is far worse: given 200 J, it turns only 28 J into light. 28 ÷ 200 = 14%, and the other 172 J is wasted, mostly as heat.' },

  { name: 'How efficient', mode: 'quiz', section: 4,
    task: 'Say a pump motor takes 2000 W and gives 1700 W at its shaft. What is its efficiency, in %?',
    state: { view: 'efficiency', load: 'motor', name: 'pump motor', P: 2000, eta: 85, ask: 'eta', controls: ['P', 'eta'] },
    answer: { value: 85, unit: '%', decimals: 0, slips: [
      { value: 118, why: 'That divides the wrong way up: 2000 ÷ 1700. Power in is the bigger one, so in ÷ out comes out over 100%. Put the useful power out on top.' },
      { value: 15, why: 'That is the share wasted as heat, 300 W of the 2000 W. Efficiency is the useful share: the 1700 W at the shaft.' },
      { value: 0.85, why: 'That is the efficiency as a decimal. Times by 100 for a percentage.' },
    ] },
    hint: 'Useful power out ÷ power in, then times by 100.',
    why: '1. Divide useful out by power in: η = 1700 ÷ 2000 = 0.85.\n2. Times by 100: η = 85%.',
    foot: 'The picture draws all the waste as heat. A little can leave as sound or vibration instead.' },

  { name: 'Working back to the power in', mode: 'explore', section: 5,
    text: 'A motor\'s plate gives its useful power out. For the power in, use a triangle: useful out on top, η and power in side by side. Cover power in: `power in = useful out ÷ η`.\nThe pump: power in = 1.7 kW ÷ 85%.\n1. Make 85% a decimal: power in = 1.7 ÷ 0.85.\n2. Divide: **power in = 2 kW.**\n3. Find the waste: 2 − 1.7 = 0.3 kW.',
    state: { view: 'efficiency', load: 'motor', name: 'pump motor', P: 2000, eta: 85, controls: ['P', 'eta'] },
    foot: 'Dividing by a decimal under 1 makes a number bigger, as the power in should be.' },

  { name: 'What the meter counts', mode: 'synthesise', section: 5,
    text: 'Now put the pump motor on the meter. The meter sits before the motor, so it counts the 2 kW going in, not the 1.7 kW at the shaft. The 0.3 kW of heat is on the bill too.\n\nRun the clock: each hour adds 2 kWh.',
    read: 'The meter sits before the motor, so it counts the 2 kW going in, not the 1.7 kW at the shaft. The 0.3 kW of heat is on the bill too. Each hour adds 2 kWh.',
    state: { load: 'motor', name: 'pump motor', P: 2000, t: 1, price: 25, bill: true, controls: ['t', 'price'] },
    foot: 'A real motor\'s power changes with what it drives. Here it is held steady.' },

  { name: 'Pricing the pump', mode: 'quiz', section: 5,
    task: 'The pump motor takes 2 kW and gives 1.7 kW at its shaft. Say it runs for 2 hours, at 25p per kWh. What does it cost, in pounds?',
    state: { load: 'motor', name: 'pump motor', P: 2000, t: 2, price: 25, bill: true, ask: 'E', run: false, controls: ['t', 'price'] },
    answer: { value: 1, unit: '£', decimals: 2, slips: [
      { value: 0.85, why: 'That prices the 1.7 kW at the shaft. The meter counts the energy going in, 2 kW, heat and all.' },
      { value: 100, why: 'That is right in pence: 100p. The question wants pounds, so divide by 100: £1.00.' },
      { value: 4, why: 'That is the energy, 4 kWh, not the cost. Times it by 25p to price it.' },
      { value: 0.15, why: 'That prices only the 0.3 kW wasted as heat. The meter counts all 2 kW going in, the useful part too.' },
    ] },
    hint: 'Price what goes in: kW in × hours × price per kWh, then divide by 100 for pounds.',
    why: '1. Take the power going in: cost = 2 kW × 2 h × 25p.\n2. Find the energy: cost = 4 kWh × 25p.\n3. Times by the price: cost = 100p.\n4. Turn pence into pounds: cost = £1.00.',
    foot: 'The 2 hours are an example, and 25p per kWh is a practice price, not a real tariff.' },
];
