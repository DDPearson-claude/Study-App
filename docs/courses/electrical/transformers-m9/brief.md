# Module 9: Transformers and magnetism (course brief)

Stage 3, Level 4, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 3 (fields,
flux, MMF, permeability, saturation, induction), Module 5 (reactance, impedance, the power triangle), Module 7
(three-phase star and delta) and Module 8 (magnetic materials, B–H loops, laminations). Never re-teach them; use them.
The existing Transformers course (docs/courses/electrical/transformers) has pictures to borrow ideas from; never copy
its words.

## 1. The overall topic
How a transformer moves power from one winding to another through a shared magnetic circuit, what limits a real one,
how to test it, how three-phase transformers are connected and labelled, and the special units he meets on the job.

## 2. Lessons, in order (seven)
1. **The magnetic circuit** (i1): MMF drives flux through reluctance like EMF drives current through resistance;
   reluctance S = l ÷ (μA) as a rule; Φ = MMF ÷ S (a triangle of three single values: MMF on top, Φ and S side by side);
   why a small air gap adds a lot of reluctance.
2. **The ideal transformer** (i2): a changing flux links both windings; the EMF equation E = 4.44 × f × N × Φmax as a
   rule; why a transformer cannot run on DC (no changing flux, no back-EMF, only the winding resistance, so a huge
   current).
3. **Turns ratio, currents and impedance** (i3): V1 ÷ V2 = N1 ÷ N2; the currents the other way round; power in equals
   power out; a load seen from the primary is the load × (N1 ÷ N2)² (impedance reflection); a 440 V to 115 V step-down
   as the worked example (a plain step-down; nothing about any boat's wiring).
4. **The practical transformer** (i4): winding resistance, leakage reactance, the magnetising current; the equivalent
   circuit drawn simply, each part named for the physical thing it stands for.
5. **Losses, tests and efficiency** (i5): iron (core) loss fixed with voltage, copper loss growing with load squared;
   the open-circuit test measures iron loss, the short-circuit test copper loss; efficiency, and the peak where iron loss
   equals copper loss; voltage regulation.
6. **Three-phase transformers and vector groups** (i6): star and delta windings; the clock-face method (HV phasor at
   12, LV at 11 for Dyn11, 30° apart); Yy0 and Dyn11 read out; conditions for running two in parallel.
7. **Special transformers** (i7): autotransformers (one winding, less copper, no isolation); current transformers and
   why an open CT secondary is lethal (a safety lesson: never open-circuit a live CT secondary); voltage transformers.

## 3. Taught visually, through interaction
Card lessons (K.lessonCard), 8 to 12 steps each. Core canvas (blueprint): a live transformer core, loss and clock-face
bench. A laminated core with mutual and leakage flux, primary and secondary turns sliders and a load; the equivalent
circuit; OC and SC test benches with a ? on which loss is measured; an efficiency-against-load curve with its peak where
iron loss equals copper loss; a Dyn11 / Yy0 clock-face vector dial. Reuse Module 3's field canvas
(docs/courses/electrical/electromagnetism/canvas/field.js) for flux drawing and Module 7's phasor work.

## 4. Examples from Dan's work
A 440 V to 115 V step-down (Dan's plant outline names both voltages; never say how any boat wires them), a control
transformer in a starter, a CT feeding an ammeter or a relay, an isolation transformer for test gear. Never claim how
a submarine or the Royal Navy does it. Level 4: go for the why and the sums.
