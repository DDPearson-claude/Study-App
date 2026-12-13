// canvas: network
// Lesson i2, Network layouts: the canvas's defaults (an 11 kV feeder from P past A, B, C and D; a ring run open at
// C; one board in two halves, each with a 1 MVA, 0.05 per unit transformer from a stiff supply). The radial feeder has
// a breaker at the feeding end of each cable; the open ring has plain switches, with breakers only at P. The panel
// works a fault on B–C (parts 1 and 2), the open ring in words (part 3), 0.025 per unit for the equal pair (part 5)
// and 0.033 for 0.05 with 0.1 (part 6). So the card asks C–D on a closed ring and A–B on an open ring before parts 2
// and 3 teach them, T2 at 0.075 per unit beside part 6, and T2 lost with the bus section closed last. The open ring is
// only ever faulted on A–B or B–C, and never with the cable choice shown. The ring-final analogy stays in words.
const STEPS = [
  { name: 'One route', mode: 'explore', section: 1,
    text: 'What happens beyond a cable that fails? An 11 kV feeder runs from P, the primary substation. It passes four smaller substations: A, B, C and D. Each has one route back, so this is a [[radial network]].\n\nClick a cable to fault it. The breaker feeding it trips. Everything beyond the fault goes dark until the repair.',
    read: 'What happens beyond a cable that fails? An 11 kV feeder runs from P, the primary substation. It passes four smaller substations: A, B, C and D. Each has one route back, so this is a [[radial network]].\n\nWhen a cable fails, the breaker feeding it trips. Everything beyond the fault goes dark until the repair.',
    state: { view: 'feeder', layout: 'radial', sect: 'BC', controls: ['sect'] },
    foot: 'Radial feeders are the simplest and cheapest to build and to protect.' },

  { name: 'Join the far end back', mode: 'quiz', section: 1,
    text: 'Now D is joined back to P, making a ring. Every cable has a breaker at both ends.',
    task: 'Cable C–D fails. Which lamps stay lit?',
    state: { view: 'feeder', layout: 'closed', sect: 'CD', ask: 'lamps' },
    options: [
      { label: 'All four', right: true, why: 'Right. Only the two breakers on C–D open. C is still fed through A and B, and D straight from P.' },
      { label: 'A, B and C', why: 'That pictures power flowing one way only, as on the radial feeder. But D now has a second route, straight from P along D–P. So D stays lit too.' },
      { label: 'Only A and B', why: 'That cuts off both ends of the faulty cable. But only C–D\'s own breakers open. C is still fed through B, and D through D–P.' },
      { label: 'None of them', why: 'That trips the whole ring. But each cable has its own breakers. Only the two on C–D open, so the other cables keep carrying power.' }],
    why: 'Only the two breakers on C–D open. C is fed through A and B, and D straight from P. So **all four stay lit**.',
    foot: 'Each lamp shows whether its substation has supply.' },

  { name: 'Two routes', mode: 'explore', section: 2,
    text: 'With the far end joined back, each substation has two routes to P. That is a [[ring network]]. You know the idea from a ring final: each socket is fed two ways round.\n\nClick any cable. Only the breakers at its two ends open. Every lamp stays lit.',
    read: 'With the far end joined back, each substation has two routes to P. That is a [[ring network]]. You know the idea from a ring final: each socket is fed two ways round.\n\nWhichever cable fails, only the breakers at its two ends open. Every lamp stays lit.',
    state: { view: 'feeder', layout: 'closed', sect: 'BC', controls: ['sect'] },
    foot: 'A ring final has one device at its origin. A ring network has breakers on every cable.' },

  { name: 'A ring run open', mode: 'quiz', section: 2,
    text: 'Many rings run with one switch left open, the [[open point]], here at C. Only P has breakers. The cables have plain switches.',
    task: 'Cable A–B fails. Which lamps go out?',
    state: { view: 'feeder', layout: 'open', sect: 'AB', ask: 'lamps' },
    options: [
      { label: 'A, B and C', right: true, why: 'Right. A–B has no breaker of its own. So the breaker at P feeding that half trips, and the whole half goes dark.' },
      { label: 'Only B and C', why: 'That is what a breaker on A–B would do, as on the radial feeder. Here A–B has only plain switches. So the breaker back at P trips, and A goes dark too.' },
      { label: 'None of them', why: 'That is a ring run closed, with breakers at both ends of each cable. This ring is open at C, so each half has one route. The half with the fault loses supply.' }],
    why: 'Each half works like a radial feeder. The breaker at P feeding that half trips. So **A, B and C** go dark until someone switches.',
    foot: 'The open point is a switch left open at C, on the cable to D.' },

  { name: 'Switch, then restore', mode: 'explore', section: 3,
    text: 'A fault on an open ring trips the breaker feeding its half. That half goes dark.\n\nNow use the switch. The faulty cable is switched out, the breaker at P closes again, and the open point closes. Every substation here gets supply back, without waiting for the repair.',
    read: 'A fault on an open ring trips the breaker feeding its half. That half goes dark.\n\nThen the faulty cable is switched out, the breaker at P closes again, and the open point closes. Every substation here gets supply back, without waiting for the repair.',
    still: { restore: true },
    state: { view: 'feeder', layout: 'open', sect: 'AB', controls: ['restore'] },
    foot: 'So an open ring gives one route at a time, with a second ready to switch in.' },

  { name: 'Many routes', mode: 'explore', section: 4,
    text: 'What if each substation had three or more routes? That is an [[interconnected network]], also called meshed.\n\nClick a cable round the outside. Its breakers open, and the power flows round the others. So supply stays on through more faults. That is why high-voltage transmission networks are interconnected.',
    read: 'What if each substation had three or more routes? That is an [[interconnected network]], also called meshed.\n\nWhen a cable fails, its breakers open, and the power flows round the others. So supply stays on through more faults. That is why high-voltage transmission networks are interconnected.',
    state: { view: 'feeder', layout: 'mesh', sect: 'BC', controls: ['sect'] },
    foot: 'Drawn small here. High-voltage transmission networks are built this way.' },

  { name: 'More routes, more fault current', mode: 'explore', section: 5,
    text: 'So why not mesh everything? You know from testing: lower impedance back to the source means more fault current. Routes in parallel lower that impedance.\n\nHere one board has two halves, each with its own transformer. Close the bus section, and both transformers feed a fault in parallel.\n1. Two equal routes in parallel just halve: Z = 0.05 ÷ 2 = **0.025 per unit**.\n2. Product over sum gives the same, for any pair: Z = (0.05 × 0.05) ÷ (0.05 + 0.05) = 0.0025 ÷ 0.1 = 0.025.\nHalf the impedance gives twice the current.',
    read: 'So why not mesh everything? You know from testing: lower impedance back to the source means more fault current. Routes in parallel lower that impedance.\n\nHere one board has two halves, each with its own transformer. With the bus section closed, both transformers feed a fault in parallel.\n1. Two equal routes in parallel just halve: Z = 0.05 ÷ 2 = **0.025 per unit**.\n2. Product over sum gives the same, for any pair: Z = (0.05 × 0.05) ÷ (0.05 + 0.05) = 0.0025 ÷ 0.1 = 0.025.\nHalf the impedance gives twice the current.',
    state: { view: 'board', bs: 'open', fault: true, work: true, controls: ['bs'] },
    still: { bs: true },
    foot: 'Two 1 MVA, 5 % transformers, fed from a stiff supply that adds no impedance.' },

  { name: 'Closed or open?', mode: 'explore', section: 6,
    text: 'Should the bus section be closed or open? Lose T2 and see.\n\nClosed, T1 carries the whole board, if it can take the load. No one loses supply. Open, each half has only its own transformer. So losing T2 blacks out the right half.',
    read: 'Should the bus section be closed or open? Say T2 fails.\n\nClosed, T1 carries the whole board, if it can take the load. No one loses supply. Open, each half has only its own transformer. So losing T2 blacks out the right half.',
    still: { lost: true, bs: false },
    state: { view: 'board', bs: 'closed', lamps: true, controls: ['bs', 'lost'] },
    foot: 'Each half\'s two lamps show whether that half has supply.' },

  { name: 'Now you: an unequal pair', mode: 'quiz', section: 6,
    task: 'Say T2 is 0.075 per unit instead. The bus section is closed. What impedance does a fault on the left half see?',
    state: { view: 'board', bs: 'closed', fault: true, T2: 0.075, ask: 'Z' },
    answer: { value: 0.03, unit: '', decimals: 3, slips: [
      { value: 0.125, why: 'That adds them, as if in series. The two transformers feed the fault side by side, so use product over sum.' },
      { value: 0.025, why: 'That is the equal pair, 0.05 with 0.05. T2 is now 0.075, so work it again.' },
      { value: 0.05, why: 'That is T1 alone, as with the bus section open. Closed, T2 feeds the fault too.' },
      { value: 0.0625, why: 'That takes the average. Two routes in parallel give less than either one alone.' }] },
    hint: 'Product over sum: multiply the two, then divide by the two added.',
    why: '1. Product over sum: Z = (0.05 × 0.075) ÷ (0.05 + 0.075).\n2. Multiply the top, add the bottom: Z = 0.00375 ÷ 0.125.\n3. Divide: Z = **0.03 per unit**.',
    foot: 'Example value: 0.075 per unit is a 7.5 % transformer on this 1 MVA base.' },

  { name: 'Put it together', mode: 'synthesise', section: 6,
    text: 'Put it together. The same cable, B–C, fails each time. Try each layout.\n\nRadial loses C and D. The open ring loses its faulted half until someone switches. The closed ring and the meshed network keep every lamp lit. Each extra route keeps more lamps lit through a fault. But it also raises the fault current.',
    read: 'Put it together. The same cable, B–C, fails in each layout.\n\nRadial loses C and D. The open ring loses its faulted half until someone switches. The closed ring and the meshed network keep every lamp lit. Each extra route keeps more lamps lit through a fault. But it also raises the fault current.',
    state: { view: 'feeder', layout: 'radial', sect: 'BC', controls: ['layout'] },
    foot: 'When the fault current is too high for the switchgear, opening a route is one fix.' },

  { name: 'A transformer lost', mode: 'quiz', section: 6,
    task: 'Keep that pair, with T2 at 0.075 per unit. Now T2 fails, and the bus section stays closed. What impedance does a fault on the left half see?',
    state: { view: 'board', bs: 'closed', lost: true, fault: true, T2: 0.075, ask: 'Z' },
    options: [
      { label: '0.05 per unit', right: true, why: 'Right. With T2 gone, only T1 feeds the fault. So it sees T1 alone.' },
      { label: '0.03 per unit', why: 'That is both transformers in parallel. But T2 has failed, and its breaker is open. Only one route is left.' },
      { label: '0.125 per unit', why: 'That adds the two, as if in series. And T2 has failed, so it is not in the path at all.' }],
    why: 'T2 has failed, so its breaker is open. Only T1 feeds the fault, so Z = **0.05 per unit**. The fault current falls back to one transformer\'s worth.',
    foot: 'Example values: T1 is 1 MVA at 5 %, fed from a stiff supply.' },
];
