// canvas: clock
// Lesson i6: Flip-flops and clocks. The panel works S pressed on a reset latch (part 3), a D flip-flop with
// D = 1, 1 and 0 at three edges (part 5: Q goes 0, 1, 1, 0), a pulse between two edges (its "now you": Q stays 0)
// and J = K = 1 for three edges (part 6). So the card's own questions use other cases: Stop pressed on a set
// latch, D rising just before edge 3, D = 1, 0, 1 and 0 at four edges, and a JK that toggles, toggles, sets, holds.
// Signals change only between edges (slots 0, 4, 8 ... or 1, 3 ...), never on an edge, so each reading is clear.
// A step's still (the read-through's picture) taps the drawing as Dan would, and waits for the gates to settle.
function stillWait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function stillTap(label) {
  var h = [].slice.call(document.querySelectorAll('#scene .hit')).filter(function (e) { return (e.getAttribute('aria-label') || '').indexOf(label) === 0; })[0];
  if (h) h.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
}
async function stillSet(label) { stillTap(label); await stillWait(1600); stillTap(label); await stillWait(800); }
const STEPS = [
  { name: 'One button, one light', mode: 'explore', section: 1,
    text: 'How can one button turn a light on, then off? Tap the button a few times. Odd pushes turn the light on. Even pushes turn it off.\n\nEvery push is the same press. A plain gate gives the same answer to the same inputs. So this circuit must remember whether the light is on now.',
    read: 'How can one button turn a light on, then off? Odd pushes turn the light on. Even pushes turn it off.\n\nEvery push is the same press. A plain gate gives the same answer to the same inputs. So this circuit must remember whether the light is on now.',
    state: { scene: 'push', pushes: 1, controls: ['push'] },
    foot: 'A circuit with gates and a memory is called sequential.' },

  { name: 'Your start-stop rung', mode: 'explore', section: 2,
    text: 'Why does a contactor stay in when you let go of Start? Its own contact K, in parallel with Start, keeps the coil fed. That loop is a memory, called a [[latch]].\n\nThe gates on the right do the same. S is Start: it sets Q to 1, coil in. R is Stop: it resets Q to 0. The rule: S sets, R resets, neither holds. Tap Start in the drawing, then tap it again to let go.',
    read: 'Why does a contactor stay in when you let go of Start? Its own contact K, in parallel with Start, keeps the coil fed. That loop is a memory, called a [[latch]].\n\nThe gates on the right do the same. S is Start: it sets Q to 1, coil in. R is Stop: it resets Q to 0. The rule: S sets, R resets, neither holds.',
    state: { scene: 'latch' },
    still: function () { return stillSet('Start button'); },
    foot: 'The rung is drawn as logic only: no contact bounce or pull-in time.' },

  { name: 'Two NOR gates', mode: 'explore', section: 3,
    text: 'How can gates hold a bit? A NOR gate gives 1 only when both its inputs are 0. Each gate\'s output feeds back into the other gate.\n\nTap S and watch. Not-Q drops to 0 first, then Q rises to 1. Tap S again to let go. Q = 1 still feeds the bottom gate, so not-Q stays at 0. Then the top gate still sees two 0s, so Q stays at 1.',
    read: 'How can gates hold a bit? A NOR gate gives 1 only when both its inputs are 0. Each gate\'s output feeds back into the other gate.\n\nWhen S is pressed, not-Q drops to 0 first, then Q rises to 1. Let go of S. Q = 1 still feeds the bottom gate, so not-Q stays at 0. Then the top gate still sees two 0s, so Q stays at 1. That loop is your seal-in.',
    state: { scene: 'latch', show: ['latch'] },
    still: function () { return stillSet('S, the Start button'); },
    foot: 'Slowed down so you can see the order. Real gates react far faster.' },

  { name: 'Now press Stop', mode: 'quiz', section: 3,
    task: 'The latch is set: Q = 1. Now Stop is pressed, so R = 1 and S = 0. What are Q and not-Q?',
    state: { scene: 'latch', show: ['latch'], in: '01', q: 1, ask: 'Q' },
    options: [
      { label: 'Q = 0, not-Q = 1', right: true, why: 'Right. R resets the latch. Q falls to 0, and not-Q, its opposite, rises to 1.' },
      { label: 'Q = 1, not-Q = 0', why: 'That is the latch holding. It holds only while S and R are both 0. Here R is 1, so it resets.' },
      { label: 'Q = 0, not-Q = 0', why: 'Both outputs fall to 0 only when S and R are both 1. Here only R is 1. Once Q falls, the bottom gate sees two 0s, so not-Q rises to 1.' },
    ],
    why: 'R resets the latch, one gate at a time.\n1. R = 1 makes the top gate give 0: Q = 0, not-Q = 0.\n2. The bottom gate now sees two 0s, so it gives 1: **Q = 0, not-Q = 1**.',
    foot: 'A NOR gate gives 1 only when both its inputs are 0.' },

  { name: 'Both pressed', mode: 'explore', section: 3,
    text: 'What if S and R are both pressed? Each gate has a 1 in, so each gives 0. Q and not-Q should be opposites, so this input is not allowed.\n\nYour rung has no not-Q. Stop is a normally closed contact in series with the coil. Pressing it breaks the coil\'s feed, whatever Start does. So on the rung, Stop just wins.',
    state: { scene: 'latch', in: '11' },
    foot: 'A plain latch has no clock: it acts the moment S or R changes.' },

  { name: 'A D latch', mode: 'explore', section: 4,
    text: 'This latch has a data input, D, and an enable, E. It is a D latch. While E is 1, Q copies every change on D. While E is 0, Q holds. Look at the last E pulse: Q copies D\'s quick blip too.\n\nPress Clock to step on. Tap D to change it.',
    read: 'This latch has a data input, D, and an enable, E. It is a D latch. While E is 1, Q copies every change on D. While E is 0, Q holds. Look at the last E pulse: Q copies D\'s quick blip too.',
    state: { scene: 'timing', ff: 'latch', D: '0011 0100 1010', slots: 12, controls: ['clock'] },
    foot: 'Here a clock drives E, so E is 1 for half of each cycle.' },

  { name: 'Only at the edge', mode: 'explore', section: 4,
    text: 'A clock steps 0, 1, 0, 1 at a steady rate. Its step up from 0 to 1 is a [[rising edge]]. A [[flip-flop]] is a latch that acts only at that edge. So Q changes at most once a cycle, at a moment you know.\n\nD rose between edges, but Q waited for edge 2. Tap D, then press Clock. Q changes only at a rising edge.',
    read: 'A clock steps 0, 1, 0, 1 at a steady rate. Its step up from 0 to 1 is a [[rising edge]]. A [[flip-flop]] is a latch that acts only at that edge. So Q changes at most once a cycle, at a moment you know.\n\nD rose between edges, but Q waited for edge 2. Q changes only at a rising edge.',
    state: { scene: 'timing', D: '0001 11', slots: 6, controls: ['clock'] },
    foot: 'The clock is stepped by hand here. A real clock runs by itself at a steady rate.' },

  { name: 'Just in time', mode: 'quiz', section: 4,
    task: 'D has been 0 almost all along. It rises just before edge 3. What is Q just after edge 3?',
    state: { scene: 'timing', D: '0000 0000 0111', slots: 10, ask: 'Q' },
    options: [
      { label: '1, because D is 1 at the edge', right: true, why: 'Right. The flip-flop reads D only at the rising edge. D got there in time, so Q takes the 1.' },
      { label: '0, because D was mostly 0', why: 'That looks at D over the whole cycle. The flip-flop doesn\'t. It reads D once, at the rising edge, and there D is 1.' },
      { label: '0, until the clock falls again', why: 'That uses the wrong edge. This flip-flop acts on the rising edge, the step from 0 up to 1. So Q goes to 1 at edge 3.' },
    ],
    why: 'At each rising edge, Q takes the value of D.\n1. Find edge 3 on the clock line.\n2. Read D straight below it: D = 1.\n3. So Q = **1**, just after edge 3.',
    foot: 'Real flip-flops need D steady for a moment before the edge. Here D rises in good time.' },

  { name: 'The worked example', mode: 'explore', section: 5,
    text: 'The rule: at each rising edge, Q takes D. Between edges, D can\'t change Q. Here Q starts at 0.\n1. Edge 1: D = 1. Q so far: 0, 1.\n2. D dips to 0 between edges 1 and 2, so Q holds. Q so far: 0, 1.\n3. Edge 2: D = 1. Q so far: 0, 1, 1.\n4. Edge 3: D = 0. Q so far: **0, 1, 1, 0**.',
    state: { scene: 'timing', D: '0110 0110 0000', slots: 12, taps: false },
    foot: 'Every line here switches at once. Real signals take a moment to rise and fall.' },

  { name: 'Now you: four edges', mode: 'quiz', section: 5,
    task: 'Q starts at 0. Read the diagram edge by edge. What is Q just after edge 4? Type 0 or 1.',
    state: { scene: 'timing', D: '0111 0000 1111 0000', slots: 14, ask: 'Q' },
    answer: { value: 0, decimals: 0, slips: [
      { value: 1, why: 'That keeps Q where edge 3 left it. But at edge 4 the flip-flop reads D again. D fell back to 0 before edge 4, so Q goes to 0.' },
    ] },
    hint: 'Find edge 4 on the clock line. Read D straight below it. Q takes that value.',
    why: 'At each rising edge, Q takes D.\n1. Edge 1: D = 1. Q so far: 0, 1.\n2. Edge 2: D = 0. Q so far: 0, 1, 0.\n3. Edge 3: D = 1. Q so far: 0, 1, 0, 1.\n4. Edge 4: D = 0. Q so far: 0, 1, 0, 1, **0**.',
    foot: 'A PLC reads its inputs much like this: once, at the start of each scan.' },

  { name: 'JK: set, reset, toggle', mode: 'synthesise', section: 6,
    text: 'What if you want set and reset, with every input allowed? Use a JK flip-flop. J works like S, and K like R, at each rising edge.\n\nWith both at 1, Q flips over at each edge. That is a toggle, like your push-button light. The rule: J sets, K resets, neither holds, both toggle. Tap J or K, then press Clock.',
    read: 'What if you want set and reset, with every input allowed? Use a JK flip-flop. J works like S, and K like R, at each rising edge.\n\nWith both at 1, Q flips over at each edge. That is a toggle, like your push-button light. The rule: J sets, K resets, neither holds, both toggle.',
    state: { scene: 'timing', ff: 'jk', J: '1', K: '1', slots: 12, controls: ['clock'] },
    foot: 'A JK flip-flop is an SR latch that acts at the clock edge, changed so every input is allowed.' },

  { name: 'Last one: four edges', mode: 'quiz', section: 6,
    task: 'Q starts at 0. J and K change as drawn. What is Q just after edge 4?',
    state: { scene: 'timing', ff: 'jk', J: '1111 1111 1111 0000', K: '1111 1111 0000 0000', slots: 14, ask: 'Q' },
    options: [
      { label: '1, because J and K are 0, so Q holds', right: true, why: 'Right. At edge 4, J and K are both 0, so Q holds. Edge 3 set it to 1, so it stays at 1.' },
      { label: '0, because Q flips at every edge', why: 'Q flips only when J and K are both 1. At edge 4 both are 0, so Q holds. It keeps the 1 that edge 3 set.' },
      { label: '0, because Q takes J, like D', why: 'That treats J like D. A JK flip-flop looks at both inputs. J = 0 and K = 0 means hold, so Q stays at 1.' },
    ],
    why: 'J sets, K resets, neither holds, both toggle.\n1. Edge 1: both 1, toggle. Q: 0, 1.\n2. Edge 2: both 1, toggle. Q: 0, 1, 0.\n3. Edge 3: J alone, set. Q: 0, 1, 0, 1.\n4. Edge 4: both 0, hold. Q: 0, 1, 0, 1, **1**.',
    foot: 'Some flip-flops act on the falling edge, 1 to 0. Check which edge yours uses.' },
];
