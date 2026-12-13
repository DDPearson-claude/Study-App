# Module 16: Engineering design and capstone (course brief)

Stage 4, Level 5, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). The synthesis of the whole
curriculum. Dan holds the 18th Edition, Level 4 Design and Verification and inspection and testing qualifications
(CLAUDE.md "Dan's background"): he already designs and verifies installations to BS 7671. So this module never
re-teaches BS 7671's method; it pitches above it: design as a system, justified choices, simulation, commissioning and
reliability, ending in a capstone. No leadership or management content, ever (Dan, 3 Nov): keep every lesson technical.
The existing Design and verification course (docs/courses/electrical/design-and-verification) has ideas to borrow; never
copy its words.

## 1. The overall topic
How an engineer turns a brief into a working, compliant, testable electrical system and proves it: the design
specification and load schedule, integrating cable sizing, fault level and protection into one calculation pack,
simulation before building, commissioning and verification, designing for reliability, and a capstone design.

## 2. Lessons, in order (six)
1. **From brief to load schedule** (i1): turning an operational brief into a load schedule; diversity and demand;
   sizing the supply and the main equipment.
2. **One calculation pack** (i2): Ib ≤ In ≤ Iz, voltage drop, the adiabatic check S = √(I²t) ÷ k and discrimination
   joined into one chain for one circuit, each choice justified (he knows each step; the lesson is the chain and the
   justification).
3. **Simulating before building** (i3): what circuit simulation (SPICE, Simulink) does and why it catches faults early;
   a model of a circuit from earlier modules checked against hand calculation.
4. **Commissioning and verification** (i4): the dead tests before live tests and why the order matters; the sequence
   from continuity to Zs; functional testing; the handover pack.
5. **Designing for reliability** (i5): reliability, MTBF and redundancy in plain terms; maintainability (access,
   isolation, spares); energy over a lifetime as a design input (a bigger cable with lower losses), kept technical.
6. **The capstone** (i6): one complete small system (a distribution board and its circuits for a defined load) designed
   end to end: specification, calculations, protection, simulation check, test plan and handover.

## 3. Taught visually, through interaction
Card lessons, 8 to 12 steps each. Core canvas (blueprint): a cable sizing and commissioning wizard: a design flow
(Ib ≤ In ≤ Iz) with live derating sliders (Ca, Cg, Ci), a voltage-drop check and an adiabatic pass/fail; adjust load kW,
length and grouping to see the cable size jump; a ? on which dead test must come before the live Zs test; a capstone
milestone checklist from specification to handover.

## 4. Examples from Dan's work
Installations he designs and verifies, a ship's distribution board in outline, a workshop supply, test results he
records. Never claim how a submarine or the Royal Navy does it. Never reproduce BS 7671 tables; quote only a value a
lesson needs. Level 5.
