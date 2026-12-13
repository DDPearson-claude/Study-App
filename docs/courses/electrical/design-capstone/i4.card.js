// canvas: wizard
// Lesson i4: Commissioning and verification. One socket radial to a metal-clad socket, tested in order: the dead row
// (Inspect, Continuity, Insulation, Polarity), the supply switch with its padlock, the live row (Ze and Zs, RCD,
// Functional, Handover). The panel works Zs = 0.35 + 0.48 = 0.83 Ω and its "now you" is 0.62 Ω, giving 0.97 Ω, so the
// card's own questions use other example readings: R1 + R2 0.55 Ω (Zs 0.90 Ω), and a pack giving Zs 0.76 Ω (R1 + R2 0.41 Ω).
// Dan already does initial verification: the card teaches the order and why, not how to use a meter.
// After review: the predict question sits beside part 2 (part 3 works the same case), and the Zs checks allow for the
// cable warming in use before the device's limit.
const LESSON = { view: 'tests', r12: { min: 0.1, max: 1.5, step: 0.01, value: 0.48 } };

// A still for the read-through: press Next test n times, so the picture shows where the step's words end up.
function pressNext(n) {
  return async function () {
    for (let k = 0; k < n; k++) {
      const b = [...document.querySelectorAll('#card .k-btn')].find((x) => x.offsetParent !== null && /Next test/.test(x.textContent));
      if (!b) break;
      b.click();
      await new Promise((r) => setTimeout(r, 60));
    }
  };
}

const STEPS = [
  { name: 'What commissioning proves', mode: 'explore', section: 1,
    text: 'What has to be true before anyone uses a new circuit? It must be safe to switch on. And it must do the job it was designed for. [[Commissioning]] is the work that proves both.\n\nYou know each test already. What matters here is the order. Press Next test. A result only counts once the tests before it have passed.',
    read: 'What has to be true before anyone uses a new circuit? It must be safe to switch on. And it must do the job it was designed for. [[Commissioning]] is the work that proves both.\n\nYou know each test already. What matters here is the order. A result only counts once the tests before it have passed.',
    state: { view: 'tests', at: 'inspect', r12: 0.48, controls: ['next'] },
    foot: 'One radial circuit to a metal-clad socket, with clean example readings.' },

  { name: 'Dead tests first', mode: 'explore', section: 2,
    text: 'Why test with the power off first? The circuit might be faulty, and testing must be safe even then.\n\nThe rule to remember: look first, test it dead, then switch on. Keep the circuit isolated and locked off for every dead test. The supply goes on only once continuity, insulation and polarity all pass. Live tests are for a competent person with proper kit.',
    state: { view: 'tests', at: 'switch', r12: 0.48, controls: ['next'] },
    foot: 'The padlock is a teaching aid. On a real board, nothing checks your results: you keep the order.' },

  { name: 'Predict: a hidden fault', mode: 'quiz', section: 2,
    task: 'The cpc is broken halfway. Past the break, a nicked line core touches the case. Two test cards are hidden. With the power off, which test finds this fault?',
    state: { view: 'tests', at: 'inspect', r12: 0.48, fault: true, ask: 'order' },
    options: [
      { label: 'Continuity: R1 + R2 reads open', right: true,
        why: 'Right. It reads out along the line and back along the cpc. The break stops it, so it reads open.' },
      { label: 'Insulation: its 500 V finds the nick',
        why: 'That is the trap. The insulation meter needs the cpc as its way back. The cpc is broken between the board and the case. So nothing comes back, and it reads a pass.' },
      { label: 'Neither: only a live test can find it',
        why: 'Continuity finds it dead: the break makes it read open. A live test on an unproved circuit could expose you to this fault.' },
    ],
    why: 'The break makes continuity read **open**, with the power off. Insulation returns through the cpc, so it never reaches the nick. So **continuity comes first**.',
    foot: 'One radial circuit and one fault, drawn simply.' },

  { name: 'Skip it, and switch on', mode: 'explore', section: 3,
    text: 'Say you skip continuity. Insulation reads off the scale, a pass, so nothing warns you. The padlock opens, and the supply goes on.\n\nNow the case is live. No current can flow back through the broken cpc. So the breaker never trips. Press Next test to see the live row.',
    read: 'Say you skip continuity. Insulation reads off the scale, a pass, so nothing warns you. The padlock opens, and the supply goes on.\n\nNow the case is live. No current can flow back through the broken cpc. So the breaker never trips.',
    still: pressNext(1),
    state: { view: 'tests', at: 'switch', r12: 0.48, fault: true, skip: true, controls: ['next'] },
    foot: 'Insulation is tested at 500 V DC, for circuits up to 500 V apart from SELV and PELV.' },

  { name: 'Continuity first', mode: 'explore', section: 3,
    text: 'Now test continuity first. R1 + R2 reads open, so you find the break with the power off. The padlock stays shut. Mend the cpc, and insulation then finds the nick. Press Next test, or switch Test order to compare.\n\nPolarity comes before switch-on too. It proves every switch and breaker is in the line. So off really means off.',
    read: 'Now test continuity first. R1 + R2 reads open, so you find the break with the power off. The padlock stays shut. Mend the cpc, and insulation then finds the nick.\n\nPolarity comes before switch-on too. It proves every switch and breaker is in the line. So off really means off.',
    still: pressNext(3),
    state: { view: 'tests', at: 'continuity', r12: 0.48, fault: true, controls: ['order', 'next'] },
    foot: 'Continuity reads R1 + R2: out along the line and back along the cpc.' },

  { name: 'Zs from dead results', mode: 'explore', section: 4,
    text: 'Must you measure Zs live on every circuit? Often not. You measured your circuit\'s part of the loop dead.\n\nThe rule: `Zs = Ze + (R1 + R2)`. Read it as the outside part plus your line and cpc.\n1. Put in the numbers: Zs = 0.35 + 0.48.\n2. Add: Zs = **0.83 Ω**.\nThen allow for the cable warming in use, and check it against the device\'s limit. Slide R1 + R2.',
    read: 'Must you measure Zs live on every circuit? Often not. You measured your circuit\'s part of the loop dead.\n\nThe rule: `Zs = Ze + (R1 + R2)`. Read it as the outside part plus your line and cpc.\n1. Put in the numbers: Zs = 0.35 + 0.48.\n2. Add: Zs = **0.83 Ω**.\nThen allow for the cable warming in use, and check it against the device\'s limit.',
    state: { view: 'tests', at: 'zs', r12: 0.48, controls: ['r12'] },
    foot: 'Ze, 0.35 Ω here, is an example. It is measured live at the origin.' },

  { name: 'Now you: another reading', mode: 'quiz', section: 4,
    task: 'Ze is still 0.35 Ω. Say R1 + R2 reads 0.55 Ω instead. What is Zs?',
    state: { view: 'tests', at: 'zs', r12: 0.55, ask: 'Zs' },
    answer: { value: 0.9, unit: 'Ω', decimals: 2, slips: [
      { value: 0.2, why: 'That takes Ze away from R1 + R2. The loop is both parts, one after the other, so add them: 0.35 + 0.55.' },
      { value: 0.55, why: 'That is R1 + R2 on its own, your circuit\'s part. The fault current also runs through the supply outside, which is Ze. Add it on: 0.35 + 0.55.' },
      { value: 0.19, why: 'That multiplies the two. The parts of the loop are in series, so their resistances add: 0.35 + 0.55.' },
      { value: 0.83, why: 'That is Zs with R1 + R2 at 0.48 Ω. This reading is 0.55 Ω, so add that to Ze: 0.35 + 0.55.' },
    ] },
    hint: 'Use the rule Zs = Ze + (R1 + R2), with Ze = 0.35 Ω and R1 + R2 = 0.55 Ω.',
    why: '1. Write the rule: Zs = Ze + (R1 + R2).\n2. Put in the numbers: Zs = 0.35 + 0.55.\n3. Add: Zs = **0.90 Ω**.\nThen allow for the cable warming in use, and check it against the device\'s limit.',
    foot: 'Example readings. Real ones vary a little with temperature and test leads.' },

  { name: 'Does it do its job?', mode: 'explore', section: 5,
    text: 'A circuit can pass every reading and still not do its job. A switch may work the wrong light. An interlock may not stop a machine.\n\nSo the last checks work the kit for real. You work every switch, isolator and interlock. You press the RCD and AFDD test buttons. This is [[functional testing]].',
    state: { view: 'tests', at: 'functional', r12: 0.48 },
    foot: 'Only opening a lathe\'s guard, and watching it stop, proves its interlock works.' },

  { name: 'The handover pack', mode: 'synthesise', section: 6,
    text: 'What do you hand over at the end? The proof. Press Next test from Zs to the end. The [[handover pack]] fills as each test passes: results, chart, then certificate.\n\nThe design said what each circuit should read. The tests proved it. The pack keeps that proof for the next person.',
    read: 'What do you hand over at the end? The proof. The [[handover pack]] fills as each test passes: results, chart, then certificate.\n\nThe design said what each circuit should read. The tests proved it. The pack keeps that proof for the next person.',
    still: pressNext(3),
    state: { view: 'tests', at: 'zs', r12: 0.48, controls: ['next'] },
    foot: 'For new work, the certificate goes with the inspection record and the test results.' },

  { name: 'Last one: check the records', mode: 'quiz', section: 6,
    task: 'The pack\'s results give Ze 0.35 Ω and Zs 0.76 Ω for this circuit. What must R1 + R2 have read?',
    state: { view: 'tests', at: 'handover', r12: 0.41, ask: 'R12' },
    answer: { value: 0.41, unit: 'Ω', decimals: 2, slips: [
      { value: 1.11, why: 'That adds Ze to Zs. But Zs already holds Ze. Take Ze away to leave your circuit\'s part: 0.76 − 0.35.' },
      { value: 0.76, why: 'That is Zs, the whole loop. R1 + R2 is only your circuit\'s part of it. Take Ze away: 0.76 − 0.35.' },
      { value: 0.35, why: 'That is Ze, the part outside the installation. R1 + R2 is the rest of the loop: 0.76 − 0.35.' },
      { value: 2.17, why: 'That divides Zs by Ze. The loop is two parts added together, so take Ze away: 0.76 − 0.35.' },
    ] },
    hint: 'Zs = Ze + (R1 + R2). So R1 + R2 is what is left of Zs once Ze is taken away.',
    why: '1. Write the rule: Zs = Ze + (R1 + R2).\n2. Take Ze away: R1 + R2 = Zs − Ze.\n3. Put in the numbers: R1 + R2 = 0.76 − 0.35.\n4. Subtract: R1 + R2 = **0.41 Ω**.',
    foot: 'Example readings. The pack keeps them for whoever works on it next.' },
];
