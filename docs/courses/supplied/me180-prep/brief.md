# Mechanical principles, ready for ME180: the course brief

Written 6 Dec 2026 for Dan, answering the course brief in `tools/course/RUNBOOK.md` section 0. A plan
only: nothing is researched, written or built. I took the decisions for you and listed them in
section 8. Change any you like.

**What you asked for (6 Dec):** "I've got a 19 day course starting January 10th its called ME180.
Its a refreshers course for engineering maths and physics etc. I've still got my assignments from
my Pearson Btec engineering course. I was thinking we could use those assessment materials as the
basis for a short but sweet course for me to do that prepares me for my ME180 course. The course is
designed to prepare people for the LET Marine Engineering course."

**What you gave me:** the four assignment briefs for BTEC Level 3 Unit 8, Mechanical Principles of
Engineering Systems (2024-25): 1 Static systems, 2 Power and energy transfer, 3 Fluid systems,
4 Energy transfer in thermodynamic systems. Sixteen tasks, criteria P1 to P9, M1 to M5, D1 and D2.
Briefs only: no answers, no feedback. The files stay in `build/` (not committed).

**On hold (Dan, 6 Dec): "assignment 8 is just one of many assignments I have so I have more to supply
just not yet."** Unit 8 is one unit of several. This draft covers Unit 8 alone. When the other units
arrive, the whole plan is redone across all of them: which units, how many lessons, what to leave to
the courses he already has. Nothing is built until then. The Unit 8 work below (the worked answers,
the gaps in section 5, the mistakes in section 7) carries over.

## The short version

- **Seven lessons, one or two per assignment,** in the assignments' order: statics, then dynamics,
  then fluids, then heat and gases.
- **The refresher format of Design and verification** (`docs/courses/electrical/design-and-verification/format/refresher.md`):
  a question from memory first, skipped straight to practice if you get it right; the why with one
  interactive you move; a worked example; then your own assignment's task as the practice, part by
  part; a short written answer where the criterion asks you to explain; a Keep this card.
- **Every one of your sixteen tasks is in it,** worked to a checked answer. That is the course's spine.
- **No re-teaching.** Mechanics and materials and Heat and fluids already teach these topics from first
  principles. This course is the practice layer on top: it refreshes the method fast and points you
  back to the right lesson there when you need more.
- **On the Supplied Material Courses shelf.** About 9M tokens. Lesson 1 first as a pilot, then the rest,
  all done well before 10 January.

## 1. The overall topic

Applied mechanics and heat at BTEC Level 3: forces and moments in balance, stress and strain, motion
and energy, liquids at rest and in pipes, and heat and gases. It is the physics half of what ME180
will refresh. The edges: no calculus, no shear force and bending moment diagrams (not in your
version of Unit 8; the old screenshot in assignment 1 shows them, but the task only asks for the
reactions), no machines or vibration.

**What ME180 holds is a guess.** Nothing about it is public. The Royal Navy's public course pages
list Mathematics and Engineering science on the Leading Engineering Technician syllabus, with no more
detail. So I planned against your assignments and those two headings. The maths half is covered by
courses you already have (section 6).

## 2. The lessons

Each lesson is about 11 to 14 screens, 15 to 20 minutes. "Practice" is your own task, with its
numbers.

| # | Lesson | Your tasks | The interactive | Answers to land on |
|---|---|---|---|---|
| 1 | Forces and moments in balance | A1 T1 (P1), A1 T2 (P2) | The T-bracket's four forces: watch the force polygon fail to close, then add the equilibrant and its line of action. Then the beam: slide the loads and see the two reactions share them. | Resultant 8.63 kN, 29.5° above the leftward horizontal, 0.275 m from A; equilibrant equal and opposite on the same line. Reactions 2.25 kN at A, 10.75 kN at B. |
| 2 | Stress, strain and the factor of safety | A1 T3 (P3), A1 T4 (M1) | A bolt across a joint at 55°: turn the joint and watch the 12 kN split into tension along the bolt and shear across it. | Bar: 23.9 MPa, strain 2.65 × 10⁻⁴, 0.398 mm. Rivets: 31.4 MPa, FoS 9.5, shear strain 3.70 × 10⁻⁴, 6.36 mm in double shear. Bolt: FoS 5.4 in tension, 5.8 in shear. |
| 3 | Motion and momentum | A2 T1 a and b (P4) | A speed-time graph you shape: its slope is the acceleration, its area the distance. Then two trolleys that stick together. | 1.72 m/s², 584 m, 7.88 kN (the inertia force, equal and opposite). Joined mass: 0.475 m/s in the lighter vehicle's direction. |
| 4 | Up a hill, and down on a die | A2 T1 c (P4), A2 T2 (M2), A2 T3 (D1) | A car on a slope: tilt the gradient and the bar of forces (weight down the slope, friction, inertia) grows. Then the drop forge's energy bar. | Tractive effort 4.35 kN, work 1.74 MJ, power 75.5 kW. Stamping force about 68.7 kN. Second car: 4.98 kN, 2.49 MJ, 111 kW, by both methods, and which suits it better. |
| 5 | Liquids: thrust, floating and flow | A3 T1 (P6), T2 (P5), T3 (M3), T4 (P7), T5 (D2) | The separator plate: raise either liquid and watch the pressure triangles, the two thrusts and the overturning moment change. | Net thrust 1.01 MN acting 2.30 m above the base; overturning moment 2.31 MN m. Up-thrust 17.6 MN; structure 830 t. |
| 6 | Heat: expansion, warming and melting | A4 T1 (P8), A4 T3 (M4) | A heating curve: put energy into ice and watch it warm, stop while it melts, then warm again. | Brass strip 3.0057 cm. Ice to water at 30 °C: 1.38 MJ. Ice machine: 1.36 kW useful of 3 kW, 45%. |
| 7 | Gases, and stress locked in by heat | A4 T2 (P9), A4 T4 (M5) | A cylinder you squeeze and heat: p, V and T move together, with pV/T staying fixed. | 0.02 m³ then 450 K (177 °C); 6.16 bar; tie rod 9.32 kJ, 0.324 mm, 25.4 kN. |

**Written answers** (marked by Claude against points, as in Design and verification): Archimedes'
principle in your own words (A3 T1), two ways to find a solid's density and which is better (A3 T5),
and D'Alembert against conservation of energy (A2 T3). Short, not 300 words: the marking is on the
points, not the length.

## 3. Can it be taught visually?

Partly. Each lesson is a refresher reading lesson with one interactive, like Design and verification,
not a steps lesson. Screens stay at or under about 90 words.

## 4. Starting point and examples

- **What you already have:** Mechanics and materials lessons 1 to 5 and Heat and fluids lessons 1, 3,
  5 and 6 teach every idea here. This course never re-teaches them. Each lesson's recall opener links
  back by name ("Mechanics and materials, lesson 2") when you miss it.
- **Examples:** your assignments' own scenarios are the practice (the green power car, the test tank,
  the steel tie rod). Where a lesson adds a real use, it is general marine and public: a ballast tank
  and buoyancy (lesson 5), a separating bulkhead in a fuel or oil tank (lesson 5), a compressed-air
  receiver (lesson 7). Nothing about any boat's systems.

## 5. What your briefs lack, and what I will do

- **A3 T4 has no drawing.** The tapered pipe's diameters are not in your copy. I will pick them
  (150 mm in, 100 mm out) and say so on the screen, unless you have the drawing.
- **A4 T1 b needs a latent heat it does not give.** I use the 335 kJ/kg your Task 3 gives.
- **A4 T2 c's gas is not a real gas.** 5 kg filling 55 m³ at STP gives R of about 4,080 J/kg K, near
  hydrogen's, but its Cv of 715 J/kg K is air's. I keep your numbers for one screen, as a sense check
  (does R look like air's 287?), then practise with air: 5 kg, 3.87 m³ at STP.
- **"1 in 8" can mean two things.** I take it as 1 m of rise per 8 m along the slope (sin θ = 1/8),
  the usual reading in mechanics texts, and say so. Research checks this.
- **The drop forge's weight during the 10 mm.** Leaving it out gives 68.7 kN; counting it gives 69.0 kN.
  I teach the simpler one and show the other in one line.
- **Every formula and constant is quote-checked** against a public source in research (freestudy.co.uk,
  which your briefs list, OpenStax and similar), as in every course.

## 6. The maths half of ME180

Your assignments are all physics. For the maths, these courses on your Maths shelf cover what these
seven lessons lean on, in this order: Solving equations (rearranging formulas), Powers and roots
(standard form and units), Trigonometry (resolving forces), Vectors, and Linear systems (two unknowns).
No new build needed. If you want a short maths refresher in this same style later, say so.

## 7. The mistakes to catch

Each one gets a DO screen with its own hint:
- Moments with the force's full length instead of the perpendicular distance.
- A UDL's load placed at the end, not at its middle.
- Diameter used as radius in πr², and mm² left unconverted to m².
- Shear in a double strap joint counted once, not twice.
- km/h left unconverted to m/s.
- The weight component on a slope forgotten, or cos used for sin.
- Momentum signs: the second vehicle's velocity is negative.
- Hydrostatic thrust taken at the bottom pressure, not at the centroid, or acting at mid-depth, not
  one third up.
- Weight in tonnes used as a force.
- Celsius in the gas laws instead of kelvin.
- Latent heat forgotten at 0 °C.
- Free thermal expansion given as the stress, without E.

## 8. Decisions I took (change any)

1. Seven lessons (section 2), not four big ones or ten small ones.
2. The Design and verification refresher format, with your tasks as the practice.
3. Lesson 1 as a pilot you try on your phone, then lessons 2 to 7 in one run.
4. On the Supplied Material Courses shelf, titled "Mechanical principles, ready for ME180".
5. The fixes in section 5.
6. Maths from your existing courses, not a new build.

## 9. Size and cost

Seven lessons, 11 to 14 screens each. The Engineering science courses cost about 9 to 10M tokens for
eight lessons. This one: research about 0.6M, then about 1.2M a lesson: **about 9M tokens in all.**
The models and effort per stage are CLAUDE.md's table. At recent speeds, the pilot takes about a day
and the other six two to three days, well before 10 January.
