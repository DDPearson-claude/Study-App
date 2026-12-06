# Circuit analysis: the course brief

Written 6 Dec 2026 for Dan, answering the course brief in tools/course/RUNBOOK.md section 0. It is
the second course in the Electrical shelf's Electrical principles folder: "Kirchhoff's laws, mesh and
nodal analysis, Thevenin and Norton, superposition and transients: solving any network, DC or AC."
AC circuits comes before it (built). Electronics and power electronics and Transformers and magnetism
come after it on the shelf and are already built. Digital circuits is being built alongside it, and
Electrical materials comes last. You chose this course on 5 Dec and approved the build, so I have
taken the decisions for you and listed them below. Change any you like. Sources and quotes are in
`research-notes.md` beside this file (152 quotes from 70 pages, cut by script from the 43 saved tool
results and checked with `tools/eval/sources.mjs`, `failed: 0`). Section numbers below point there.

## The short version
**Eight lessons**
1. Kirchhoff, systematically (built first)
2. Mesh analysis: loop currents as a matrix
3. Nodal analysis: node voltages and conductance
4. Thevenin and Norton: any network seen from two terminals
5. Superposition and maximum power
6. AC networks with complex numbers
7. Unbalanced three-phase loads
8. Switching transients: the first instant and after

**The main pictures** (one per lesson, each moved with your finger, each showing the cause):
- **The power ledger (lesson 1).** A charger and a battery feed a load on a DC bus. Every branch has
  a current arrow you can tap to flip. Flip one and its number changes sign, and nothing else
  changes. Trace a loop with your finger and the rises and drops tally to zero. Below, a ledger of
  each part's power: what the sources give always equals what the parts take. Drag the charger's
  voltage down and the battery swaps from charging to feeding the load.
- **Loop currents (lesson 2).** A ladder network fed from both ends, with a circulating ring in
  each window. Tap a window and its row of the grid fills in from the drawing. Tap a ring to turn it
  round: its answer changes sign, but every wire's current, the sum of the rings through it, stays
  put.
- **Find the node voltage (lesson 3).** Each node is a post whose height is its voltage. Drag a
  post and every branch shows the current its two ends push through it. A badge at the node sums
  the currents in and out. It glows red until they balance, and the height where it reads zero is
  the answer.
- **The box and its line (lesson 4).** A sealed box with two terminals and a load dial from open to
  short. Every setting drops a dot on a volts-against-amps graph, and the dots make a straight line.
  Swap the inside for one source and one resistor and the line does not move. Its slope is the
  internal resistance: a battery's line is nearly flat, a weaker supply's droops.
- **The power rectangle (lesson 5).** Lesson 4's line, with the load as a dot you slide along it.
  The rectangle under the dot is the load's power, and the strip above it is the power lost inside
  the source. The rectangle is biggest halfway, where half the power is wasted. A second card turns
  the sources on one at a time: the load currents add, the powers do not.
- **Kirchhoff with arrows (lesson 6).** A supply, a cable and a motor with a capacitor across it,
  beside a live phasor drawing. At the node the branch currents add tip to tail. Round the loop the
  voltages close. The three ammeter numbers do not add up, but the arrows do. A switch folds
  everything the motor sees into one source and one impedance.
- **The floating star point (lesson 7).** The supply's voltage triangle, with the load's star point
  as a dot inside it. Drag the three loads. With the neutral in, the dot is pinned at the centre and
  the neutral current arrow grows. Take the neutral out and the dot slides away. The lightest load's
  voltage climbs into the red.
- **The first instant (lesson 8).** A coil or a capacitor with a switch you flip. At the switching
  instant the coil's current, or the capacitor's voltage, carries straight across while everything
  else jumps. Markers show the start, the end and the time constant. Open a coil's switch with a
  resistor across it and slide that resistor up: the coil's voltage spikes into the kilovolts.

### Decisions taken for you (say if you want any changed)
- **Eight lessons, one per part of your scope, in your order.** Your order is the benchmarks'
  order: the laws, the node and mesh methods, then superposition and Thevenin and Norton (MIT 6.002,
  Khan Academy, Kuphaldt, Bird, notes 1.2, 1.3, 2.1, 2.2). AC networks and first-order transients
  come after the DC methods in every one of them (notes 1.2, 1.3, 8). Lessons 7 and 8 have the
  thinnest benchmark support, because they are Level 5 and university material, but they have the
  most use at sea, so they stay (notes 8). If you want seven, superposition folds into lesson 4 and
  lesson 5 becomes maximum power alone (notes 8). If you want nine, lesson 7 splits into "star"
  and "delta and power".
- **Lesson 1 is built first, then the rest without a pause.** You approved the build, so the others
  follow without waiting. Try lesson 1 on your phone as soon as it lands. If something is wrong, the
  rest will be changed before they are built.
- **Steps lessons, with a little more explaining ("Partly", RUNBOOK section 0, item 3).** About 12
  screens each, SHOW then DO, ending on two or three mixed puzzles. SHOW screens may carry a short
  paragraph, at most about 90 words (your 21 Oct note on Motors lesson 1). Every lesson carries
  `format: 'steps'`. Every lesson has one picture you move, and it asks you to predict before you
  play (section 3).
- **A recall opener in every lesson, from the course it builds on.** Lesson 1: Linear systems lesson
  5, what a wrongly guessed current direction gives. Lesson 2: Matrices lesson 5, the current in the
  shared resistor of its two-loop circuit (1 A). Lesson 3: Insulated systems lesson 6, which pole of
  a DC bus sits nearer earth. Lesson 4: Batteries lesson 8, 12.6 V ÷ 6.95 mΩ (1813 A). Lesson 5:
  Calculus fundamentals lesson 6, the slope at a top. Lesson 6: Complex numbers lesson 8, 230∠0° ÷
  10∠36.87°. Lesson 7: AC circuits lesson 10, the neutral current of a balanced star. Lesson 8:
  Differential equations lesson 3, the time constant of 0.5 H and 10 Ω. A right answer says "Still
  there" and carries on.
- **The maths you have does the solving. This course writes the equations.** Linear systems built
  two-loop Kirchhoff with branch currents. Matrices built the two-loop mesh by the inverse (lesson
  5), the three-loop mesh by elimination (lesson 7), determinants, and the grid's mirror pattern.
  So nothing here eliminates by hand. Each picture has a solver that shows the grid and the answer,
  and the lesson's work is setting up the grid, checking it and reading the answer. The determinant
  is used once more, as the check that there is one answer. Pearson's Level 5 unit pairs
  "Determinants, mesh analysis and nodal analysis" (SECONDARY copy, notes 3.1), and your Matrices
  course covers the first.
- **The branch-current method is not taught again.** Kuphaldt teaches it first (notes 2.1), but
  your Linear systems lesson 5 already did it. Lesson 1 is the system: label every node and branch,
  mark every assumed direction and sign before writing anything, count unknowns against independent
  equations, solve, then check (notes 4.1).
- **One sign rule, kept all course.** Khan gives two equal forms of the voltage law: "The sum of
  voltages around a loop is zero" and "The sum of voltage rises equals the sum of voltage drops"
  (notes 4.1). The course uses the first and keeps it. A resistor's drop is taken in the direction
  of its assumed current. A part whose current goes in at its + end is taking power, and one whose
  current comes out of its + end is giving it. That power rule is the usual textbook convention, but
  no saved page states it, so it is a gap for the research stage (gaps).
- **The power check is my own check, said so.** Total power given equals total power taken. It
  follows from the voltage law times the current, and it marks your answer for you. The notes
  propose it themselves and found no source wording (notes 4.1). OpenStax's wording for it was seen
  but not captured (UNCONFIRMED, notes 2.3).
- **One network runs through four lessons.** Lesson 1's charger, battery and load on a DC bus comes
  back in lesson 3 (one node equation in place of three branch equations), lesson 4 (the load sees
  26 V behind 0.05 Ω) and lesson 5 (each source's share of the load current). So you meet the same
  answer four ways and see each method earn its place. The values are example figures, computed for
  this brief (lessons table).
- **Mesh goes past Matrices in three ways.** Writing the grid straight off the drawing (each loop's
  total resistance down the diagonal, minus each shared resistance off it). Seeing that a mesh
  current's direction is a choice, which the review lists as a misconception (ASEE, notes 4.1). And
  one screen on a current source in a mesh, which fixes that mesh's current and so removes an
  unknown (my reading; Matrices noted that a current source "lost all symmetry", and the research
  stage must cite the method, gaps).
- **Nodal comes with Millman's rule.** One node joined to several sources through resistances is the
  commonest DC switchboard shape, and nodal gives its voltage in one line: each source's voltage
  times its conductance, added, divided by all the conductances. Kuphaldt names it as a theorem of
  its own (notes 2.1). Here it is derived on screen as one-node nodal (computed), and it returns in
  lesson 7 as the floating star point.
- **Choose by counting.** "To choose between the two methods, count the number of meshes in the
  circuit and compare that to the number of nodes" (Khan, notes 1.3), and "It is usually best to
  choose the method that generates fewer simultaneous equations" (Khan, notes 4.1). Lesson 3 ends
  with two circuits where you choose first, then solve.
- **Thevenin by test means two readings, never a dead short on a battery.** The test route is the
  open-circuit voltage and one loaded reading, as the MIT note does on an industrial supply (200 V
  open, 133 V on 10 Ω, SECONDARY copy, notes 4.2). A battery's short-circuit current is worked out,
  never measured, and the picture draws that end of its line dashed red. Batteries lesson 8 already
  showed why (notes 4.2: "A short-circuit test on a real battery is a hazard").
- **"Stiff" is my word, said once and explained.** No saved source uses it (notes 9). It is said
  once, as "a stiff supply, meaning a low internal resistance, holds its voltage as the load
  changes". After that the course says internal resistance, as the sources do (notes 4.2).
- **Maximum power is taught with why supplies stay away from it.** At the matched load, half the
  power is lost inside the source. "efficiency at maximum load power is only 50%" (Fiore,
  SECONDARY, notes 4.3). "The goal of high efficiency is more important for AC power distribution,
  which dictates a relatively low generator impedance compared to the load impedance" (Kuphaldt via
  LibreTexts, SECONDARY, notes 4.3). One screen tells the history: around 1880, Edison or Upton saw
  that "maximum efficiency was not the same as maximum power transfer" (Wikipedia, SECONDARY, notes
  4.3). It is labelled as history, not as a rule. As built (6 Dec), the history line sits in the Why of
  screen 11, beside the power-or-efficiency question, not on a screen of its own. The AC form, the conjugate match, gets one screen
  in lesson 6, because the older Level 5 unit names "maximum power transfer conditions for resistive
  and complex circuits" (notes 3.1).
- **Admittance is taught inline in lesson 6.** It is conductance's AC form, Y = 1 ÷ Z = G + jB, and
  it makes AC nodal analysis read like DC. The notes give this as their reading, with no quote (notes
  4.4, 9). Your AC circuits brief left "susceptance and admittance" out on purpose, so they are new
  here. Kuphaldt's warning about "all the reciprocations (1/Z)" (notes 4.4) is why the picture's
  solver does the division.
- **Three-phase: ashore with a neutral, ships generally without one.** Lesson 7 uses 400/230 V
  four-wire for the star with a neutral, which is your trade. It uses a 440 V three-wire supply for
  the star with no neutral, because "Most ships have a 3-phase A.C., 3-wire, 440V insulated-neutral
  system" (marine training text, SECONDARY, notes 7), and EMSA says that is "the system allowed for
  ships" in its shore-supply case (notes 7). The screen says "ships generally" and never names a
  boat. The US limit of 5 percent line current unbalance (Doerry, notes 7) appears once, as an
  example of a limit. It is labelled as a US standard, not a UK or submarine one.
- **The floating star point is worked by Millman's rule, and tied to Insulated systems.** Insulated
  systems lesson 2 showed the supply's star point shifting when a phase touched earth. Here the
  load's star point shifts because the loads are unequal: the same picture with a different cause.
  The lesson says so in one line and does not re-teach earth faults.
- **Transients are a method, not a differential equation.** Differential equations built the
  answer: a steady state plus a transient that dies, with τ = L ÷ R or RC (lessons 2 and 3). This
  lesson adds the three things you need to use it on any circuit. Find the starting value, because a
  capacitor's voltage and a coil's current cannot jump (Utah, notes 6.4). Find the final value, with
  the capacitor as an open circuit and the coil as a short (Kuphaldt, notes 4.6). And find τ from
  the resistance the capacitor or coil sees, which is "the equivalent Thevenin equivalent resistance
  seen by the capacitor" (Houston, notes 4.6). That last one ties lesson 8 back to lesson 4.
- **The inductive kick is sized, not just named.** Electronics lesson 4 gave you the freewheel diode
  and the reason for it. Here the size is worked out: at the instant the switch opens, the coil's
  current carries on into whatever path it has, so its voltage is that current times the path's
  resistance (computed from the continuity rule). 0.5 A into 100 Ω is 50 V. Into 10 kΩ it is
  5 kV (example values, computed). That is the arc at the contacts (Louisville, notes 4.6).
- **Examples are public, general equipment.** Battery chargers and lead-acid batteries, cables as
  resistances, DC buses, parallel cables, motor windings as R in series with L, contactor coils, and
  three-phase heaters and lighting loads (notes 4.7, 7). Nothing here says how the Royal Navy or any
  boat does it. No naval source was used, and the SMQ books on your Drive were not read (notes 4.7).
- **Numbers are cited, computed on screen, or labelled as examples.** The cited figures are the MIT
  note's 200 V and 133 V supply, UMass's 0.05 Ω car battery, the EnerSys block from Batteries, and
  the 440 V ship supply. Every circuit in the lessons table is an example, computed by script for
  this brief and to be recomputed on screen from the rule shown.
- **Colour as before.** Ink for circuits, arrows, traces and controls. A second trace in a pair is
  dashed ink. Amber for key terms, teal for small labels (V, I, G, Y, node names, units, "line",
  "phase"). Red only for mistakes and warnings: a node badge out of balance, a battery's short-circuit
  end, a load over its voltage, the inductive spike. Green only for finished. The power ledger's
  "given" and "taken" sides are ink at two strengths, because taking power is not a mistake.
- **Your intake answers** (`intake.json`): to understand circuit analysis and how to work with it;
  on the job and in everyday life; hands-on, with the why explained in full.
- **Left for later courses, with a one-line look ahead where it fits:**
  - **Logic gates and digital electronics** (Digital circuits, built alongside). Nothing digital is
    taught here. Lesson 8 says in one line that a logic signal's clean edges are slowed by the same
    RC time constant, and leaves the rest there. That line is my reading and needs a source at build
    time, or it is cut (gaps).
  - **Laplace transforms for transients.** Bird teaches "Transients and Laplace transforms" (notes
    2.2), and the older Level 5 unit solves R-L-C transients that way (notes 3.1). No course on the
    shelf owns it yet. Lesson 8 names it in one line as where college takes transients next.
  - **Second-order (RLC) transients.** Differential equations lesson 6 built overdamped, critical and
    ringing. Lesson 8 stays first-order and points back in one line.
  - **Fault-current studies and protection** (Design and verification, Generators and paralleling,
    Batteries). Lesson 4 shows that a short-circuit current is the open-circuit voltage over the
    Thevenin resistance, and stops there.
- **Left out, not deferred:** dependent sources and amplifier models; the Wheatstone bridge as a
  measuring circuit (you turned down Instrumentation and control on 3 Nov); Millman beyond one node;
  delta-star transformations (Bird chapter 37, notes 2.2), named once in lesson 7; symmetrical
  components, named once in lesson 7 (Matrices already named them); two-port networks; frequency
  response and filters; harmonics; process instrumentation, control loops and PLCs.

## 1. The overall topic
Circuit analysis "is the process of finding all the currents and voltages in a network of connected
components" (Khan, notes 1.3). Series and parallel rules solve many circuits, but not all. "The main
problem is the existence of multiple unknown quantities" (Kuphaldt, notes 2.1). Kirchhoff's two laws
solve any circuit, and the series and parallel rules are "special cases of Kirchhoff's rules"
(OpenStax, notes 2.3). The skill is doing it with system: label everything, mark every direction and
sign before writing, count the equations, solve, check. Mesh analysis gives each window of the
network a circulating current and writes one voltage equation per window. Nodal analysis gives each
junction a voltage and writes one current equation per junction, with conductances. Either one turns
a network into a grid that your Matrices tools solve, and counting tells you which is shorter.

Then the theorems, which make big networks small. Seen from two terminals, any linear network acts
like one source and one resistance (Thevenin), or one current source and one resistance (Norton).
You can find them by calculation, or by test with two readings, and the resistance says how stiff a
supply is. With several sources you can take them one at a time and add the results (superposition),
for currents and voltages but never for power. A load matched to the source's resistance takes the
most power, at 50 percent efficiency, which is why power systems keep their source resistance low and
run far from it. Everything carries over to AC once each part is an impedance and every quantity a
complex number. That includes unbalanced three-phase loads, where a star with no neutral lets the
star point float and some loads see too much voltage. Last, the moment of switching: what a capacitor
or a coil holds carries across the switch, everything else jumps, and the circuit settles with a time
constant set by the resistance the part sees. Open a coil's circuit and its current forces a voltage
spike.

**It builds on:**
- **Your trade:** Ohm's law, series and parallel, DC power, voltage drop in a cable as a resistance
  in series with the supply, prospective fault current, and three-phase as 400/230 V (BS 7671 design
  and verification, notes 3.4). Cable fault location from your subsea cable testing.
- **Linear systems:** Kirchhoff's two laws, branch currents, two loops, and a guessed direction that
  comes out negative (lesson 5); three unknowns (lesson 6).
- **Matrices:** the two-loop mesh solved by the inverse, [V] = [R][I], with a shared resistor
  carrying I₁ − I₂ (lesson 5); 3 by 3 determinants (lesson 6); elimination and the three-loop mesh,
  the mirror pattern, and mesh only for flat circuits (lesson 7).
- **Complex numbers:** Z = R + jX (lesson 7); V = IZ, series and parallel impedances, and a
  capacitor across a coil cutting the supply current (lesson 8).
- **AC circuits:** rms, X_L and X_C, impedance from meter readings (lessons 2 to 6); real, reactive
  and apparent power (lesson 8); balanced star and delta, √3, and the neutral current growing when a
  load is unbalanced, with no sums (lesson 10).
- **Differential equations:** decay and τ (lesson 2); steady state plus a dying transient, 63 percent
  per time constant (lesson 3); second-order circuits (lessons 5 and 6).
- **Calculus fundamentals:** a top where the slope is zero (lesson 6).
- **Batteries:** internal resistance, strings, and the short-circuit current as open-circuit voltage
  over internal resistance (lessons 3 and 8). **Electronics:** the DC link (lesson 3) and the
  freewheel diode (lesson 4). **Insulated systems:** the shifting voltage triangle (lesson 2) and the
  DC potential divider (lesson 6). **Transformers and Generators:** a supply's internal impedance
  under load.

**Not taught again:** Kirchhoff's two laws as statements; the branch-current method; elimination,
the inverse and determinants; complex arithmetic, impedance and Ohm's law with j; reactance, power
and power factor; balanced star and delta and √3; τ, the exponential and the 63 percent rule; the
freewheel diode; BS 7671 voltage drop and fault-current sums. Each is used with a one-line reminder,
and only what is new is taught.

**Taught inline, because you have not met them:** labelling a network and counting its equations;
the power sign of a part; mesh currents written by inspection, with a current source; node
voltages, the reference node and the conductance grid; Millman's rule; Thevenin and Norton and
swapping one for the other; source suppression and superposition; maximum power transfer;
admittance and susceptance; unbalanced star with and without a neutral, the star point's shift, and
unbalanced delta; the continuity rules, initial and final values, and τ from the Thevenin resistance.

**Edges.** In: linear networks of resistors, independent voltage and current sources, and in AC,
inductors and capacitors at one sine frequency; DC and AC mesh and nodal; Thevenin, Norton,
superposition and maximum power transfer, DC and AC; unbalanced three-phase star (with and without a
neutral) and delta; first-order RC and RL switching. Out: dependent sources; non-linear parts
(superposition "cannot be applied", Khan, notes 1.3); second-order transients and Laplace; harmonics;
two-ports; anything digital (Digital circuits).

## 2. The lessons, in the order they build
The order is your scope's, and the benchmarks': laws, then nodes and meshes, then the theorems (Khan,
MIT 6.002, Kuphaldt, Bird, notes 1.2, 1.3, 2.1, 2.2). Then the same methods in complex form, as the
Level 5 unit asks, then unbalanced three-phase, then transients (Pearson HN, notes 3.1). Every circuit
value below is an example figure, computed by script for this brief, unless a source is named.

| # | Lesson | What it teaches |
|---|---|---|
| 1 | Kirchhoff, systematically | Recall: what a wrongly guessed direction gives (Linear systems lesson 5: a minus sign). Circuit analysis "is the process of finding all the currents and voltages in a network" (Khan, notes 1.3). "Kirchhoff's rules can be used to analyze any circuit, simple or complex. The simpler series and parallel connection rules are special cases" (OpenStax, notes 2.3). New is the method. Label every node and branch. Mark every assumed current and every polarity before writing, and "base all your resistor polarities and subsequent calculations on the directions of currents initially assumed" (Kuphaldt, notes 4.1). One sign rule: "The sum of voltages around a loop is zero" (Khan, notes 4.1). Count: "If there are as many independent equations as unknowns, then the problem can be solved" (OpenStax, notes 2.3). A network with n nodes gives n − 1 current equations, and the rest come from loops (computed counting; gaps). Solve with Matrices' tools. A minus answer is no harm: "A negative current and resistance simply mean the current flows opposite to the direction of our initial guess" (Kuphaldt, notes 2.1). Then check: the power given equals the power taken (my check, notes 4.1). The power sign: current in at a part's + end means it takes power. So a battery on charge takes power, though it is a source. The worked network: a charger of 27 V behind 0.1 Ω and a 24 V battery modelled as 25 V behind 0.1 Ω feed a 2.5 Ω load. A real battery is "an ideal battery in series with a resistor" (UMass, notes 4.2). The bus sits at 25.49 V. The charger gives 15.10 A, the battery takes 4.90 A on charge, and the load takes 10.20 A. The charger's source gives 407.6 W. The battery stores 122.5 W, and the three resistances take 22.8, 2.4 and 259.9 W. 122.5 + 285.1 = 407.6 (all computed, example values). Drop the charger to 25 V and the battery's current reverses: one change moves every current (local reasoning, notes 6.1). The Level 4 distinction asks for "power analysis" (Pearson 4019, SECONDARY, notes 3.1). |
| 2 | Mesh analysis: loop currents as a matrix | Recall: Matrices lesson 5's 6I₁ − 2I₂ = 12 and −2I₁ + 6I₂ = 4. What flows in the shared resistor? 1 A. Mesh and node methods are "general-purpose step-by-step recipes to solve a circuit" (Khan, notes 1.3), and mesh "is usually able to solve a circuit with fewer unknown variables and fewer simultaneous equations" than branch currents (Kuphaldt, notes 2.1). One ring of current per window. A wire's current is the sum of the rings through it: "Superposition is a fancy word for add" (Khan, notes 4.1). Write the grid by inspection: each window's total resistance down the diagonal, minus each shared resistance off it, and each window's source rises on the right (Matrices' mirror pattern, used, not re-taught). All rings clockwise by habit, but the direction is a choice. "Direction of mesh currents matter in mesh analysis" is a listed misconception (ASEE review, notes 4.1). Worked: a ladder fed from both ends, 24 V on the left and 12 V on the right, with 1 Ω, 2 Ω shared, 2 Ω, 2 Ω shared and 4 Ω. The grid is [3 −2 0; −2 6 −2; 0 −2 6] with right side (24, 0, −12). Its determinant is 72, so there is one answer (Matrices lesson 6). The rings come out 10 A, 3 A and −1 A. The shared resistors carry 7 A and 4 A. Power check: 240 + 12 = 252 W given, and 100 + 98 + 18 + 32 + 4 = 252 W taken (all computed, example values). Turn ring 3 round and it reads +1 A, and no wire changes. A current source in a window fixes that ring, one fewer unknown (my reading, gaps). Mesh only for flat circuits (Matrices lesson 7). Level 5 asks for "mesh analysis and nodal analysis (and their comparison)" (Pearson 5019, SECONDARY, notes 3.1). |
| 3 | Nodal analysis: node voltages and conductance | Recall: on a DC bus with a leak to earth, which pole sits nearer earth (Insulated systems lesson 6: the one with the lower resistance to earth)? "The node voltage method of DC network analysis solves for unknown voltages at circuit nodes in terms of a system of Kirchhoff's current law (KCL) equations" (Kuphaldt, notes 2.1). Pick one node as the reference, 0 V. Every other node gets a voltage. A branch's current is its conductance times the difference of its two ends. "resistor values in ohms are replaced by equivalent conductances (G = 1/R) with units of siemens (S)" (Kuphaldt, notes 2.1). The voltage law is never written, because "the KVL equations are written implicitly on the schematic" (Khan, notes 4.1). The grid: each node's total conductance down the diagonal, minus each shared conductance off it, and source currents on the right. Lesson 1's network becomes one equation: (27 × 10 + 25 × 10) ÷ (10 + 10 + 0.4) = 25.49 V (computed). That one-node form is Millman's rule (Kuphaldt names it, notes 2.1; derived on screen). Lesson 2's ladder has three windows but only two nodes besides the reference, which sit at 14 V and 8 V (computed). Two equations beat three. "Count the number of meshes in the circuit and compare that to the number of nodes" (Khan, notes 1.3). Parallel cables share current by conductance: "multiple cables are connected in parallel" for currents one cable cannot carry (Doerry, notes 7). A 30 m and a 50 m run of the same cable split 5 to 3, 62.5 and 37.5 percent (computed, example values). A voltage source from a node to the reference fixes that node. A current that is the same "in all the branches of a parallel circuit" is a measured misconception (prevalence study 2026, notes 6.2). |
| 4 | Thevenin and Norton: any network seen from two terminals | Recall: 12.6 V ÷ 6.95 mΩ (Batteries lesson 8: 1813 A). "Thevenin's theorem states that any linear circuit, no matter how complex, can be simplified to an equivalent circuit consisting of a single voltage source with a series resistance" (Kuphaldt, notes 2.1). It is the same only at its terminals: "one would not be able to tell the circuits apart by making measurements at the output terminals" (UMass, notes 4.2). By calculation: "Remove the load resistor and replace it with an open circuit" and find the voltage there (Kuphaldt, notes 4.2). Then find the resistance with the sources off: "All voltage sources are replaced with short circuits, and all current sources are replaced with open circuits" (Kuphaldt, notes 2.1). Lesson 1's network seen from the load is 26 V behind 0.05 Ω, so its short-circuit current is 520 A (computed, never tested). Norton: "a single current source in parallel with a single resistor" (Kuphaldt, notes 2.1), with the current found by a short across the terminals (Kuphaldt, notes 2.1). Swap one for the other with I = V ÷ R. By test: an industrial supply read "an open-circuit voltage of 200 v, but when 10 Ω resistor is connected, the voltage drops to 133v" (MIT 2.004, SECONDARY, notes 4.2). So 13.3 A flows, 67 V is lost inside, and the resistance is 5.04 Ω. Its Norton current is 39.7 A (computed). Stiffness: a car battery has "a small, but non-negligible internal resistance of ~ 0.05Ω" (UMass, notes 4.2), so 100 A costs only 5 V (computed). It is not a fixed number: it depends on "the temperature, the age, and the state of charge" (NUREG, notes 4.2). A charger's cable is part of the resistance: "the batteries will receive a lower voltage" (Victron, notes 7). 14.4 V through 10 mΩ at 50 A gives 13.9 V (computed, example values). "Converting the power system circuit to its Thevenin equivalent can greatly simplify this analysis" (Kuphaldt, notes 2.1). |
| 5 | Superposition and maximum power | Recall: the slope at the top of a curve (Calculus fundamentals lesson 6: zero). "Any linear circuit with more than one power source can be analyzed by summing the currents and voltages from each individual power source" (Kuphaldt, notes 2.1). Take one source at a time. "To suppress a voltage source, replace it with a short circuit" (Khan, notes 1.3), and a current source with an open circuit (Kuphaldt, notes 2.1). The source's own resistance stays. "If you see a circuit containing multiple voltage sources ... as a first step think superposition" (MIT lecturer, notes 1.2). It needs linearity: non-linear circuits "don't have this property" (Khan, notes 1.3). Lesson 1's network: the charger alone puts 5.29 A through the load and the battery alone 4.90 A, which add to the true 10.20 A. Their powers, 70.1 W and 60.1 W, add to 130.1 W, not the true 259.9 W (computed). The squares do not add (notes 4.3). Maximum power: "the maximum amount of power will be dissipated by a load resistance when that load resistance is equal to the Thevenin / Norton resistance" (Kuphaldt, notes 2.1). Found with Calculus lesson 6's top (computed). The load then gets "a load voltage and a load current that are half of their maximums" (Fiore, SECONDARY, notes 4.3), and "efficiency at maximum load power is only 50%" (Fiore, SECONDARY, notes 4.3). On lesson 4's 200 V, 5.04 Ω supply: 5.04 Ω takes 1985 W at 50 percent, 10 Ω takes 1769 W at 66.5 percent, and 50 Ω takes 660 W at 90.8 percent (computed). So power systems keep "a relatively low generator impedance compared to the load impedance" (Kuphaldt via LibreTexts, SECONDARY, notes 4.3). History: Edison or Upton saw that "maximum efficiency was not the same as maximum power transfer" (Wikipedia, SECONDARY, notes 4.3). Level 4 lists "Maximum power transfer theorem" (Pearson 4019, SECONDARY, notes 3.1). |
| 6 | AC networks with complex numbers | Recall: 230∠0° ÷ 10∠36.87° (Complex numbers lesson 8: 23∠−36.87° A). "Ohm's Law, Kirchhoff's Laws, and even the network theorems learned in DC still hold true for AC when voltage, current, and impedance are all expressed with complex numbers" (Kuphaldt, notes 4.4). "The first step in the analysis is to convert all resistor, inductor, and capacitor component values into impedances (Z), based on the frequency of the power source" (Kuphaldt, notes 4.4). Then "there is nothing really new going on here besides the use of complex numbers" (Kuphaldt, notes 4.4). Admittance inline: Y = 1 ÷ Z = G + jB, conductance and susceptance, in siemens, nodal's AC form (my reading, notes 4.4). A motor of 8 + j6 Ω has Y = 0.08 − j0.06 S (computed). The worked series-parallel circuit: 230 V through a cable of 0.5 + j0.2 Ω to a motor of 8 + j6 Ω, with a −j25 Ω capacitor across it. The supply takes 18.17∠−14.37° A. The motor sees 220.3 V and takes 22.03 A, and the capacitor takes 8.81 A. 22.0 + 8.8 is not 18.2, but the arrows close (all computed, example values). Without the capacitor the motor sees 218.6 V on 21.86 A (computed), so correction also cuts the cable's drop. Thevenin in complex form: the motor sees 231.8∠−1.16° V behind 0.51 + j0.19 Ω (computed). Mesh and nodal with complex grids go to the solver, because parallel work "with all the reciprocations (1/Z)" is "no easy task" (Kuphaldt, notes 4.4). The conjugate match, one screen: "the reactive portions must be of the same magnitude but of opposite sign" (Fiore, SECONDARY, notes 4.3). Power does not carry over unchanged (AC circuits lesson 8). Level 5 asks for "Norton and Thevenin's theorems, superposition" in AC form (Pearson 5019, SECONDARY, notes 3.1). |
| 7 | Unbalanced three-phase loads | Recall: a balanced star's neutral current (AC circuits lesson 10: zero). "An unbalanced system is caused by two possible situations" (unequal sources, or "load impedances are unequal"), and "Unbalanced three-phase systems are solved by direct application of mesh and nodal analysis" (university notes, notes 4.5). Case 1, star with a neutral: "supply neutral N and load neutral N' will be at the same potential" (eeeguide, SECONDARY, notes 4.5), so each phase is solved alone. The neutral carries the phasor sum, "not zero as in a balanced system" (notes 4.5). Heaters of 10, 20 and 40 Ω on 400/230 V take 23, 11.5 and 5.75 A. The neutral carries 15.2 A, and the power is 5290 + 2645 + 1322.5 = 9257.5 W (computed, example values). "The total power is not simply three times the power in one phase but the sum of the powers in the three phases" (notes 4.5). Case 2, no neutral: a broken neutral "would result in an unbalanced three-wire star-load" (lbrce, SECONDARY, notes 4.5). The star point floats to where Millman's rule puts it, the complex form of lesson 3. The same loads then sit 86.9 V off centre and see 150.6, 260.8 and 301.1 V, and the lightest load gets the most (computed). On a 440 V three-wire supply the same loads see 166, 288 and 333 V (computed). Ships generally run "3-wire, 440V insulated-neutral" (SECONDARY, notes 7), with single-phase loads at 220 V (SECONDARY, notes 7). Case 3, delta: "the voltage across the load phase is fixed" (eeeguide, SECONDARY, notes 4.5), and each line current is "the phasor difference of the corresponding phase currents" (eeeguide, SECONDARY). 22, 44 and 22 Ω on 440 V take 20, 10 and 20 A a phase, 34.6, 26.5 and 26.5 A a line, 22 kW (computed). One public limit: unbalance "not exceeding 5 percent" (US standard, Doerry, notes 7). Level 5's "Complex notation applied to three-phase, unbalanced loads, unconnected neutral point" (Pearson 5019, SECONDARY, notes 3.1). |
| 8 | Switching transients: the first instant and after | Recall: 0.5 H and 10 Ω (Differential equations lesson 3: τ = 0.05 s). Differential equations gave the shape, final value plus a transient that dies. This lesson finds the three numbers on any circuit. Start: "Capacitor voltage cannot change instantaneously" (Utah, notes 6.4), and a coil's current cannot either: "When a switch opens, inductor current must remain continuous" (ElectroDesignForge, SECONDARY, notes 4.6). "Do not mix these two concepts up. Capacitor current and inductor voltage can both change instantly" (Utah, notes 6.4). End: "The final value for this quantity is whatever that quantity will be after an infinite amount of time" (Kuphaldt, notes 4.6), found by "analyzing a capacitive circuit as though the capacitor was an open-circuit, and an inductive circuit as though the inductor was a short-circuit" (Kuphaldt, notes 4.6). Time constant: τ = RC or L ÷ R (notes 4.6), where R "should be interpreted as the equivalent Thevenin equivalent resistance seen by the capacitor" (Houston, notes 4.6). RC worked: 12 V through 6 kΩ, with 3 kΩ and 100 µF in parallel below. The capacitor sees 4 V behind 2 kΩ, so τ = 0.2 s, and it reaches 2.53 V after one τ (computed, example values). Using 6 kΩ gives 0.6 s, the slip. RL worked: a 24 V contactor coil of 48 Ω and 1.2 H takes 0.5 A, τ = 25 ms (example values, computed). The kick: "a high voltage will be developed across the switch contacts causing an arc" (Louisville, notes 4.6). With 100 Ω across the coil it starts at 50 V and dies with τ = 8.1 ms. With 10 kΩ it starts at 5 kV (computed). "Without a freewheel path, it may damage a transistor, switch, or insulation" (ElectroDesignForge, SECONDARY, notes 4.6); the diode is Electronics lesson 4's. Level 5 asks you to "calculate circuit responses to a step input in practical situations" (older Pearson unit, notes 3.1). Last screens: a mixed set from the whole course, choosing the method first. |

## 3. Can it be taught mostly visually, through interaction?
**Partly** (RUNBOOK section 0, item 3). Every lesson is a steps lesson of about 12 screens, SHOW then
DO, ending on two or three mixed puzzles. SHOW screens can carry a short paragraph where the idea
needs words, at most about 90 words: why a direction is a choice, why nodal skips the voltage law,
why a whole network acts like one source, why powers do not add, why the star point floats, why a
coil's current cannot stop. Each lesson has one main picture you move with your finger, chosen
because it shows the cause, not just the answer. Every step has a `still` or `read` for the
read-through and your Book.

The research supports four choices for all eight (notes 6.5).
- **One worked example, then faded problems.** For novices, "Examples only or example-problem
  pairs were more effective than problems only" (notes 6.5). But in a circuit-analysis program,
  "high prior knowledge" learners did best with problem-example pairs (notes 6.5). You know the laws
  and the solving, so each method is shown once worked, and the next puzzles leave steps for you.
- **Say each step back.** Worked examples work when learners "actively process" them, "commonly
  achieved by self-explanation" (ASU, SECONDARY, notes 6.5). Self-explanation and comparing two
  worked examples improved synthesis problems (notes 6.5). So each lesson has a "why this step?"
  screen and one screen comparing two methods on the same circuit.
- **Guide the playing.** In a circuits study, "pure procedural guidance" was not enough, and "more
  guidance for the discovery process" was (Jaakkola, notes 6.5). So every picture sets a question
  before you play ("where will the dot go?") and says what the solver hides.
- **Predict, then explain.** Turning "predict" questions into "explain" questions draws out more
  reasoning (PRPER 2024, notes 6.5). Each lesson has one screen showing an outcome and asking why.

- **Lesson 1, the power ledger.** A charger and a battery, each drawn as an ideal source with its
  own series resistance, feed a load on a DC bus. Every branch has a current arrow with its reading.
  Tap an arrow to flip the guessed direction: the reading changes sign and nothing else moves. Drag
  a finger round any loop and a tally adds each rise and drop as you pass it, landing on zero. A
  badge on each node sums the currents in and out. Below, the ledger: one bar a part, power given
  on one side and power taken on the other, always level. Drag the charger's voltage down from 27 V
  to 24 V. The battery's arrow reverses, its bar crosses from "taking" to "giving", and the ledger
  stays level. A counter shows unknowns against independent equations. *Why:* Kirchhoff's rules
  work on "any circuit" (OpenStax, notes 2.3). The flip shows Kuphaldt's "simply mean the current
  flows opposite" (notes 2.1) without a word. The battery swapping sides answers the most persistent
  belief in DC circuits, "that the battery is a constant source of current" (McDermott and Shaffer,
  notes 6.1; Engelhardt and Beichner, notes 6.1), and "local reasoning", a difficulty "in
  recognizing that a change in one part of a circuit affects global variables" (notes 6.1). The loop
  tally and the node badges catch the sign errors engineering students make, "inconsistent signs
  for currents entering and leaving" and "not including all currents at a node" (Queen's, notes
  6.3). The ledger is the power check (my check, notes 4.1).
- **Lesson 2, loop currents.** The ladder fed from both ends, with a ring of current drawn in each
  of its three windows. Tap a window: its resistors light up, and its row of the grid fills in
  beside the drawing, the window's total down the diagonal, the shared resistors off it. Tap a ring
  to turn it round: its row and column signs flip and its answer changes sign. Every wire's current,
  drawn as the sum of the rings through it, stays the same. Drag any resistor and the solver
  updates, with the shared resistor's current shown as the difference of its two rings. A switch
  puts a current source in one window, and that ring's row becomes "I₃ = 2 A". *Why:* "Superposition
  is a fancy word for add" (Khan, notes 4.1). A wire's current is the rings added, and seeing them
  add is what makes the off-diagonal minus signs make sense. Turning a ring answers the listed
  misconception "Direction of mesh currents matter in mesh analysis" (ASEE, notes 4.1). The window
  filling its own row is Matrices' mirror pattern read off a real circuit. Writing it by inspection
  is the skill the Queen's study found shaky (notes 6.3).
- **Lesson 3, find the node voltage.** The network drawn with each node as a post whose height is
  its voltage, and the reference node as the floor. Each branch is drawn between two posts. It
  shows its current as an arrow sized by its conductance times the height difference. Drag a post up
  or down. Its badge sums every current in and out, red while it is not zero. The height where the
  badge reads zero is the node's voltage, and that is all nodal analysis does. "Solve" settles every
  post at once. A counter in the corner shows windows against nodes for the circuit on screen, and a
  second card puts two circuits side by side to choose the shorter method. *Why:* the node method
  "solves for unknown voltages at circuit nodes in terms of a system of Kirchhoff's current law
  (KCL) equations" (Kuphaldt, notes 2.1), and the badge is that law at one node. Heights make
  "the KVL equations are written implicitly" (Khan, notes 4.1) visible: going round any loop of
  posts you come back to the same height. The badge counts every current with one sign, which
  catches the Queen's errors (notes 6.3), and dragging to balance is guided discovery, not a recipe
  (Jaakkola, notes 6.5). The counter is Khan's choosing rule (notes 1.3).
- **Lesson 4, the box and its line.** A sealed box with two terminals, a voltmeter, an ammeter and
  a load dial from open circuit to short. Each dial setting drops a dot on a graph of terminal
  volts against current. The dots fall on a straight line from the open-circuit voltage to the
  short-circuit current. Lift the lid: inside is lesson 1's network, or the ladder. A switch swaps
  the inside for one source and one resistor, and the line does not move. A second switch swaps it
  for one current source and one resistor across it (Norton), and the line still does not move. The
  slope is the internal resistance. "By test" mode: take an open-circuit reading and one loaded
  reading, as the MIT note did, and the line is drawn through the two. Preset boxes compare a
  battery (0.05 Ω, nearly flat) with the 5 Ω supply (drooping). A battery's short-circuit end is
  dashed red and labelled "worked out, never tested". *Why:* the theorem is about what you can
  measure: "one would not be able to tell the circuits apart by making measurements at the output
  terminals" (UMass, notes 4.2). The straight line is that sentence made visible, and its two ends
  are the two tests. Watching the voltage sag as the current grows answers the belief that "the
  current in an electric circuit is determined by the battery, not by the total resistance"
  (prevalence study 2026, notes 6.2), and its cousin, the constant-current battery (notes 6.1).
- **Lesson 5, the power rectangle.** Lesson 4's line, with the operating point as a dot you slide
  along it. Under the dot, the rectangle of terminal volts times current is shaded: its area is the
  load's power. The strip above it, up to the open-circuit voltage, is the power lost inside the
  source. Together they make the source's whole output. Readouts give load power and efficiency
  (terminal volts over open-circuit volts). Slide and the rectangle swells, peaks at the middle (half
  the voltage, half the current, 50 percent) and shrinks again. Slide toward the open-circuit end,
  where supplies run: less power than the peak, far less waste. A second card is lesson 1's network
  with a switch on each source. Turn one off and a short takes its place, its resistance kept. The
  load-current bars from each source stack to the true total, and the power bars stack short of it.
  *Why:* at the matched load "a load voltage and a load current that are half of their maximums"
  (Fiore, SECONDARY, notes 4.3) is the middle of the line, and the largest rectangle under a straight
  line sits there. That is Calculus lesson 6's top, seen without a derivative. The waste strip shows
  "only half of all generated power goes to the load" (Fiore, SECONDARY, notes 4.3). The superposition card
  follows Khan's rule, "replace it with a short circuit" (notes 1.3). The bars falling short show
  the notes' reading that the squares do not add (notes 4.3). No study measured that slip (notes
  6.5), so it is a prediction screen, not a cited mistake.
- **Lesson 6, Kirchhoff with arrows.** The supply, the cable, the motor and the capacitor, with three
  ammeters and three voltmeters, beside a live phasor drawing. At the motor's node the motor current
  and the capacitor current are drawn tip to tail, and they land on the supply current. Round the
  loop the cable's drop and the motor's voltage are drawn tip to tail, and they land on the supply
  voltage. The meter numbers are shown added as plain numbers and crossed through. Drag the
  capacitor's size: its current arrow grows, the supply current swings toward the voltage and
  shrinks, and the motor's voltage rises. Each part shows its Z and its Y. A switch folds the supply,
  cable and capacitor into one source and one impedance as the motor sees them. *Why:* the whole
  lesson rests on Kuphaldt's "still hold true for AC when ... expressed with complex numbers" (notes
  4.4), and the closing arrows are that sentence. Adding meter readings as plain numbers is Ohm's law
  and Kirchhoff "misapplied" (ASEE review: "Misapplication of Kirchoff's circuit laws", "blind
  reliance of Ohm's Law", notes 6.1). The folding switch is lesson 4 again, now with arrows.
- **Lesson 7, the floating star point.** The supply's three phase voltages, drawn as the familiar
  triangle with its centre marked. The load's star point is a dot, and each load's voltage is a line
  from the dot to its corner. Three sliders set the three loads. A neutral switch. Neutral in: the
  dot is pinned to the centre, each phase reads 230 V, and a neutral current arrow, the sum of the
  three phase currents, grows as you unbalance them. Neutral out: the dot slides toward the
  heaviest load, and the three load lines become unequal. The lightest load's line turns red when it
  passes its rated voltage. Per-phase power bars sum to the total, with "3 × one phase" shown beside
  it and crossed through. A second card is the delta: each load across one side of the triangle,
  the line currents drawn as differences of phase-current arrows. *Why:* the floating point is what
  "unbalanced three-wire star-load" means (lbrce, SECONDARY, notes 4.5), and the pinned point is
  "at the same potential" (eeeguide, SECONDARY, notes 4.5). Dragging one load and watching all three
  voltages move is the local-reasoning trap (notes 6.1), which the notes name as the hard part here
  (notes 6.5). The power bars show "not simply three times the power in one phase" (notes 4.5). The
  simulation study's advice, guide the exploring and say what the simulator hides (Jaakkola, notes
  6.5), is why each slider screen opens with a prediction.
- **Lesson 8, the first instant.** An RL or an RC circuit (a switch between them) with a switch you
  flip. Traces against time show the stored quantity (coil current or capacitor voltage) and the
  others (coil voltage or capacitor current, a resistor's voltage). At the switching instant a
  freeze line holds the picture. The stored quantity carries straight across, drawn in solid ink,
  while the others jump. Markers show the starting value, the final value and one τ. The resistance
  the coil or capacitor sees is highlighted on the circuit, its Thevenin resistance from lesson 4.
  Mode two: open a coil's switch with a resistor across the coil, and slide that resistor from 10 Ω
  to 10 kΩ. The coil's first-instant voltage is its old current times that resistance, and it climbs
  into kilovolts in red at the contacts while the decay gets faster. *Why:* the two continuity rules
  are the lesson, and "Do not mix these two concepts up" (Utah, notes 6.4) is easiest to keep when
  you see which trace carries across. The highlighted resistance is "the equivalent Thevenin
  equivalent resistance seen by the capacitor" (Houston, notes 4.6). The spike is Louisville's arc
  "across the switch contacts" (notes 4.6). The notes advise asking for the starting value before
  any formula (notes 6.5), so every DO screen starts at the freeze line.

## 4. What else
- **Benchmark (notes 1, 2, 8).**
  - **Brilliant's Circuits:** "31 Concepts 394 Exercises" (notes 1.1). It "assumes no prior
    knowledge", and its unit called Circuit Analysis stops at combining resistance (notes 1.1). It
    never reaches Kirchhoff as a method, mesh, nodal or any theorem, so it shows only what you have
    finished. Where it sits in Brilliant's path is UNCONFIRMED (notes 1.1).
  - **MIT 6.002:** "KVL, KCL example, nodal analysis", then "Linearity, superposition, Thevenin's
    equivalences", with "Capacitors, first order circuits" and "Impedance methods" much later (notes
    1.2). The node method as the course's "workhorse" was seen in a transcript, but not captured
    (UNCONFIRMED, notes 1.2), so it is not claimed.
  - **Khan Academy:** KCL, KVL, the laws applied, node voltage, mesh current, loop current, number
    of equations, linearity, superposition, then natural response and AC analysis (notes 1.3).
  - **Kuphaldt (All About Circuits):** branch current, mesh, the unbalanced bridge, node voltage,
    then "Superposition Theorem * Thevenin's Theorem * Norton's Theorem * Millman's Theorem *
    Maximum Power Transfer Theorem * Δ-Y and Y-Δ Conversions" (notes 2.1). Most of the course's
    statements come from it.
  - **Bird:** network analysis, mesh and nodal, superposition, Thevenin and Norton, delta-star,
    maximum power transfer (notes 2.2), complex numbers "applied to parallel a.c. networks", and
    transients by Laplace (notes 2.2). Hughes's contents could not be reached (UNCONFIRMED, notes
    2.2).
  - **OpenStax University Physics 2:** Kirchhoff's rules as the general tool, series and parallel as
    the special case, equations counted against unknowns (notes 2.3).

  What they lack that you need: none takes one network through every method, none teaches Thevenin
  by test on real equipment, and only the Level 5 unit takes unbalanced three-phase with an
  unconnected neutral. The course adds those three, with examples from the job.
- **His aim (notes 3).** You have no syllabus for the Navy courses ahead, so the course is planned
  against public lines.
  - **Pearson BTEC Higher Nationals, Level 4, Unit 4019:** "Kirchhoff's laws, Thevenin's theorem,
    Norton's theorem, superposition", "Maximum power transfer theorem", and a distinction for
    "power analysis, using relevant circuit theories" (SECONDARY copy, notes 3.1). Lessons 1, 4 and 5.
  - **Unit 5019, Level 5:** "Determinants, mesh analysis and nodal analysis (and their
    comparison)", theorems in AC form, and "unbalanced loads, unconnected neutral point" (SECONDARY
    copy, notes 3.1). Lessons 2, 3, 6 and 7.
  - **The older Level 5 unit:** "Be able to apply transients in R-L-C circuits" and "calculate
    circuit responses to a step input in practical situations" (notes 3.1). Lesson 8. Whether the
    2024 Unit 5019 lists transients is UNCONFIRMED (notes 3.1), and so is the 2017 Unit 4003 wording.
  - **STCW Table A-III/6 and MSN 1860:** "Electro-technology and electrical machines theory"
    (SECONDARY copy), and the skill that "interpretation of results is accurate" (notes 3.2). No
    public line names a network theorem (UNCONFIRMED, notes 3.2, 9), so these give the reason for
    the course, not its topics.
  - **The engineering technician standard (maritime electrical fitter):** "the specific mathematical
    techniques, formula and calculation in a maritime electrical/electronic environment" (K22) and
    "approved diagnostic methods" (K5) (notes 3.3). The newer ST1403 and ST0276 texts are
    UNCONFIRMED (notes 3.3). A private academy's ETO entrance list was seen but is neither official
    nor captured (UNCONFIRMED and SECONDARY, notes 3.3).
  - **My guess:** your Level 3 marine engineering course will use Kirchhoff and series-parallel work,
    and an HNC will ask for the whole of this course. The course is pitched at the HNC.
- **Starting point (notes 3.4, 5).** Nothing below is taught again; each is used with a one-line
  reminder. Ohm's law, series and parallel, power, cable voltage drop and fault current (your
  trade). Two-loop Kirchhoff (Linear systems). The inverse, determinants and elimination (Matrices).
  Z = R + jX and V = IZ (Complex numbers). Reactance, power factor and balanced three-phase (AC
  circuits). The exponential, τ and the 63 percent rule (Differential equations). Internal
  resistance and short-circuit current (Batteries). Examples come from the job where they fit: a
  charger and a battery on a bus (lessons 1, 3, 4 and 5), parallel cables (3), a supply's droop on
  load (4), a motor and its correction capacitor on a cable (6), heaters and a broken neutral (7),
  a contactor coil (8).
- **Where it is used (each cited before a lesson uses it).** Public, general equipment only;
  nothing about any navy or boat.
  - **Kirchhoff, systematically (1):** Pearson 4019's "Kirchhoff's laws" and "power analysis"
    (SECONDARY, notes 3.1). A battery as "the series combination of the internal resistance ... of the
    battery, the resistance ... of the conductor that connects the cells together ... and the battery
    internal voltage" (NUREG, notes 4.2). A charger and its battery cables (Victron, notes 7).
  - **Mesh (2):** Pearson 5019's "mesh analysis and nodal analysis (and their comparison)"
    (SECONDARY, notes 3.1). The older Level 5 unit's "mesh and nodal analysis" (notes 3.1).
  - **Nodal (3):** the same lines; "Unbalanced three-phase systems are solved by direct application
    of mesh and nodal analysis" (notes 4.5). Parallel cables, "multiple cables are connected in
    parallel" (Doerry, notes 7).
  - **Thevenin and Norton (4):** Pearson 4019's theorem line (SECONDARY, notes 3.1). The industrial
    supply measured by test (MIT 2.004, SECONDARY, notes 4.2). A battery's internal resistance
    (UMass, NUREG, notes 4.2). Charger cable drop (Victron, notes 7). A long cable putting "the
    voltage at the load to be outside of interface standard requirements" (Doerry, notes 7).
    Power-system analysis by Thevenin equivalent (Kuphaldt, notes 2.1).
  - **Superposition and maximum power (5):** Pearson 4019's "Maximum power transfer theorem"
    (SECONDARY, notes 3.1); the older Level 5's "maximum power transfer conditions for resistive and
    complex circuits" (notes 3.1). Low generator impedance in AC distribution (Kuphaldt via
    LibreTexts, SECONDARY, notes 4.3).
  - **AC networks (6):** Pearson 5019's theorems in AC form and 4019's "Complex notation applied to
    represent magnitude and phase" (SECONDARY, notes 3.1). "AC and DC analysis similarities and
    differences" (Pearson 5019, SECONDARY, notes 3.1).
  - **Unbalanced three-phase (7):** Pearson 5019's LO2 and unconnected neutral (SECONDARY, notes
    3.1). Ships' three-wire 440 V insulated-neutral systems (SECONDARY, notes 7; EMSA, notes 7). The
    US unbalance limit (Doerry, notes 7), labelled as a US standard.
  - **Transients (8):** the older Level 5 unit's step input "in practical situations" (notes 3.1).
    MIT 6.002's "time behavior of first order and second order circuits" (notes 1.2). The arc at
    switch contacts (Louisville, notes 4.6). Damage without a freewheel path (ElectroDesignForge,
    SECONDARY, notes 4.6).
- **The mistakes to catch, each with a DO screen and its own hint.** Each is marked with how strong
  its source is.
  - **Lesson 1, current used up:** "current is used up in a circuit" (ASEE systematic review, notes
    6.1), and "Students believe that current is consumed (in part) by light bulbs" (prevalence study
    2026, notes 6.2). A DO screen asks for the current leaving the load when 10.2 A goes in.
  - **Lesson 1, the battery as a fixed current:** "the belief that the battery is a constant source
    of current" (McDermott and Shaffer, notes 6.1), the idea used "most often" in interviews
    (Engelhardt and Beichner, notes 6.1). A prediction screen asks what the battery does when the
    charger is turned up.
  - **Lesson 1, local reasoning:** "a difficulty in recognizing that a change in one part of a
    circuit affects global variables" (notes 6.1). A DO screen changes the load and asks which
    currents move.
  - **Lessons 1 and 3, signs at a node and missing currents:** "inconsistent signs for currents
    entering and leaving, and ... not including all currents at a node" (Queen's, notes 6.3); the
    review's "Misapplication of Kirchoff's circuit laws" (notes 6.1). A spot-the-error screen in
    each lesson.
  - **Lesson 2, the ring's direction matters:** "Direction of mesh currents matter in mesh analysis"
    (ASEE review, notes 4.1). A DO screen offers "it must be clockwise".
  - **Lesson 2, the shared resistor:** its current is the difference of two rings, not either one.
    Not counted as a mistake by any source; a check, with Matrices lesson 5's pattern (Khan's "add",
    notes 4.1).
  - **Lesson 3, the ground direction:** students "used the direction of base current as going
    inside the ground" out of habit (Queen's, notes 6.3). A DO screen puts the reference node at the
    top of the drawing.
  - **Lesson 3, equal branch currents in parallel:** "Students believe that the current is the same
    in all the branches of a parallel circuit" (prevalence study 2026, notes 6.2). The parallel-cable
    screen is the puzzle.
  - **Lesson 4, the battery sets the current:** "the current in an electric circuit is determined by
    the battery, not by the total resistance" (prevalence study 2026, notes 6.2). And "the greater
    the (total) resistance, the greater the current" (notes 6.2). The load dial is the puzzle, asked
    before you turn it.
  - **Lesson 4, the equivalent is the circuit, and switching sources off the same way:** the notes'
    reading, with no study found (notes 6.5). Taught as checks: what the box gives at its terminals
    against what heats inside it, and a voltage source shorted against a current source opened.
  - **Lesson 5, superposition adds power:** the notes' reading, no study found (notes 6.5). A
    prediction screen, "will the powers add?", then the numbers.
  - **Lesson 5, maximum power is the best way to run:** the history line, that once people did not
    see "maximum efficiency was not the same as maximum power transfer" (Wikipedia, SECONDARY, notes
    4.3). A DO screen asks which load a generator should run at.
  - **Lesson 6, meter numbers added:** "Inappropriate application or blind reliance of Ohm's Law"
    (ASEE review, notes 6.1). A DO screen offers 22.0 + 8.8 = 30.8 A.
  - **Lesson 7, three times one phase:** "The total power is not simply three times the power in one
    phase" (notes 4.5). A DO screen offers 3 × 5290 W.
  - **Lesson 7, the star point stays put:** local reasoning again (notes 6.1, 6.5). A prediction
    screen breaks the neutral and asks which load's voltage rises.
  - **Lesson 8, the two continuity rules swapped:** "Do not mix these two concepts up" (Utah, notes
    6.4). A DO screen asks what a capacitor's current does at switch-on, and offers "it cannot
    change".
  - **Lesson 8, the wrong resistance in τ:** the notes' reading of Houston's line, that the slip is
    using the resistor in series with the capacitor (notes 6.5). The 6 kΩ answer is the wrong option.
  - **Not stated as common:** no source counts these, so they are taught as checks, not cited
    mistakes: calling a charging battery's power "given"; forgetting a source's own resistance when
    switching it off; putting a voltage source in a node equation as a current; taking a delta load's
    line current as its phase current.
- **Size and cost.** 8 lessons of about 12 screens on the agreed settings (CLAUDE.md).
  - Recent electrical courses ran about 9.7M to 11M tokens for eight lessons, about 1.2M to 1.4M a
    lesson (docs/plans/maths-queue.md). These pictures are live solvers on circuits, linked phasor
    drawings and time traces, close to AC circuits' and Transformers'. So I estimate about 1.1M to
    1.3M a lesson.
  - That is about 8.8M to 10.4M for the course, plus about 0.3M for the plan. The research is done
    (152 quotes from 43 saved tool results).
  - The full process measured on Fractions lessons 4 to 8 was about 1.65M a lesson, about 13.2M for
    eight.
  - Each build's real cost is reported to you.
- **Lesson 1 first.** Lesson 1 is built and checked first (about 1.2M, plus the plan). The rest follow
  without waiting, since you approved the build.
- **Gaps to close at build time.** None blocks the build.
  - **Lesson 1:** the power sign rule (current in at + means taking power) and the count of n − 1
    node equations are textbook conventions, not in `quotes.json`. The research stage cites a page
    for each, or the screen states them as the course's rules. The power check stays labelled as a
    check (notes 4.1); OpenStax's wording is UNCONFIRMED (notes 2.3).
  - **Lesson 2:** the current source in a mesh (one ring fixed) is not in the notes. Cite a page
    (Kuphaldt or Khan) before the screen is built, or cut it to one line.
  - **Lesson 3:** Millman's rule is named in Kuphaldt's list (notes 2.1) but its formula is not
    quoted. It is derived on screen from the node equation (computed).
  - **Lesson 4:** the MIT 2.004 figures are from a mirror (SECONDARY, notes 4.2); find MIT's own copy
    if it can be reached. "Stiff" has no source (notes 9) and is said as my word.
  - **Lesson 5:** the half-and-half and 50 percent lines are SECONDARY (Fiore via LibreTexts, notes
    4.3); Kuphaldt's own maximum power page is primary for the statement, and the 50 percent is
    recomputed on screen. The Edison and Upton line is Wikipedia (SECONDARY) and labelled as
    history.
  - **Lesson 6:** admittance as nodal's AC form has no quote (notes 4.4, 9). Cite a page for
    Y = G + jB before the lesson states it, or present it as 1 ÷ Z, computed. The conjugate match is
    SECONDARY (notes 4.3).
  - **Lesson 7:** the four-wire and delta lines are SECONDARY (eeeguide, lbrce, notes 4.5); the
    university notes are primary for unbalance, neutral current and power. The ship 440 V line is
    SECONDARY (notes 7), backed by EMSA. Nothing about any boat.
  - **Lesson 8:** the continuity of coil current and the freewheel line are SECONDARY
    (ElectroDesignForge, notes 4.6); Louisville and Utah are primary. The RC line about logic edges
    (Digital circuits look-ahead) needs a source or is cut. The contactor coil's 48 Ω and 1.2 H are
    example values.
  - **Your syllabus:** the 2024 Unit 5019 transients, the 2017 Unit 4003, ST1403 and ST0276, and any
    STCW or MSN line naming a theorem are UNCONFIRMED (notes 9). When you have your syllabus, the
    course is checked against it.
