# Module 6: Circuit analysis and theorems (course brief)

Stage 2, Level 3, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 2 (series,
parallel and series-parallel reduction, Kirchhoff's laws on simple loops, internal resistance; topic
resistive-circuits-and-dc-networks-4zbix), Module 3 (RC and RL time constants) and Module 5 (impedance, Z = R + jX, the
phasor diagram). Never re-teach them; use them.

## 1. The overall topic
How to solve any linear network, and how to choose the quickest method for the one in front of you. Systematic
Kirchhoff on multi-loop networks; mesh and nodal analysis (with supermeshes and supernodes); superposition; Thevenin and
Norton equivalents and source transformation; star-delta transformation for bridges; the same methods on AC with
impedances; and second-order (RLC) transients: overdamped, critically damped and underdamped. The thread through the
whole module is method selection (blueprint): few nodes, use nodal; few loops, use mesh; one load that changes, use
Thevenin; several sources, superposition shows each one's share. Verify one circuit three ways, so he trusts that the
methods agree.

## 2. Lessons, in order (eight)
1. **Choosing a method** (i1): the same two-source, two-loop network solved by plain Kirchhoff; counting nodes and
   loops; the decision rule in one line; the power ledger (every watt delivered is used) as a check.
2. **Mesh analysis** (i2): a loop current in each window; KVL round each; shared resistors carry the difference; two
   equations, two unknowns, solved the simplest way (substitution, or the calculator's equation mode, named once); a
   supermesh where a current source sits between two loops.
3. **Nodal analysis** (i3): pick a reference node (earth, 0 V); KCL at each other node with currents written as
   (difference in voltage) ÷ R; conductance G = 1 ÷ R as the shortcut; a supernode round a voltage source.
4. **Superposition** (i4): one source at a time, then add; "killing" a source: an ideal voltage source becomes a short
   (0 V), an ideal current source an open (0 A), and why; works only for linear parts and never for power directly.
5. **Thevenin and Norton** (i5): any linear network seen from two terminals is one source and one resistance; find Vth
   (open-circuit voltage) and Rth (sources killed, resistance looking in); Norton as the same box with a current source;
   source transformation (V = IR on the VIR triangle); the payoff: changing the load without solving again; maximum
   power transfer revisited.
6. **Star-delta transformation** (i6): a bridge that will not reduce by series and parallel; swap a delta for a star (each
   star arm = product of the two delta resistors beside it ÷ the sum of all three: product over sum's cousin) or the
   reverse; balanced bridge as the special case (a Wheatstone bridge).
7. **The same methods on AC** (i7): impedances in place of resistances; one worked AC Thevenin (or mesh) example with j,
   with the complex sums done on the calculator in rectangular and polar form and every step shown; the phasor diagram
   drawn first.
8. **Second-order transients** (i8): an RLC circuit switched onto DC; energy swapping between L and C; the damping ratio
   ζ = (R ÷ 2) × √(C ÷ L) as a rule; ζ < 1 rings (underdamped), ζ = 1 settles fastest without overshoot (critical),
   ζ > 1 creeps (overdamped); the ringing frequency close to the resonance of Module 5. No calculus, no differential
   equations: the behaviour, the one rule and the picture.

## 3. Taught visually, through interaction
Card lessons (K.lessonCard, app/kit/CARD.md), 8 to 12 steps each. Core canvas (blueprint): an interactive network
reducer and source toggle. A multi-loop schematic (two sources, up to five resistors, a bridge) that animates killing
a source (a voltage source shrinks to a wire, a current source opens), highlights the active mesh loops or the node
equations, steps a Thevenin reduction (with a ? on Rth while asked), and swaps a delta for a star. A second canvas for
i8: an RLC step response with a damping slider, from underdamped ringing through critical to overdamped. Explore,
quiz, synthesise: toggle source A and source B to see each one's branch currents add; freeze mid-reduction with a ? on
Rth; overlay the damping slider. Reuse Module 2's network canvas
(docs/courses/electrical/dc-networks/canvas/network.js) for the drawing style, meters, voltage colouring and triangle,
and Module 3's transient canvas (docs/courses/electrical/electromagnetism/canvas/transient.js) for the curves. The
existing Circuit analysis course (docs/courses/electrical/circuit-analysis) has pictures to borrow ideas from (never
copy its words).

## 4. Examples from Dan's work
A battery charger and a battery both feeding a DC load (two sources), a 24 V control circuit, a Wheatstone bridge in a
sensor or a test set (he knows bridges from cable fault location: use it), a long supply cable seen as a Thevenin source,
a contactor coil with suppression, an LC filter that rings. Never claim how a submarine or the Royal Navy does it.
Simultaneous equations by the simplest method that works; no matrices beyond naming that the calculator can solve them.
