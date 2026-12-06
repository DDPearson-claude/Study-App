# Ready for ME180: the course brief

Written 6 Dec 2026 for Dan, answering the course brief in `tools/course/RUNBOOK.md` section 0.
Revised the same day to a condensed course, as he asked.

**What Dan asked for (6 Dec):** "I've got a 19 day course starting January 10th its called ME180.
Its a refreshers course for engineering maths and physics etc. I've still got my assignments from
my Pearson Btec engineering course. I was thinking we could use those assessment materials as the
basis for a short but sweet course for me to do that prepares me for my ME180 course. The course is
designed to prepare people for the LET Marine Engineering course." Then: "assignment 8 is just one of
many assignments I have so I have more to supply just not yet." Then: "You can get started with what
you have but I do want this to be a condensed course. I need to make sure major points are covered
but ultimately I'm not redoing my entire engineering course here."

**What he gave so far:** the four assignment briefs for BTEC Level 3 Unit 8, Mechanical Principles of
Engineering Systems (2024-25): 1 Static systems, 2 Power and energy transfer, 3 Fluid systems,
4 Energy transfer in thermodynamic systems. Sixteen tasks, briefs only: no answers, no feedback. The
files, as text and diagrams, are in `build/supplied/me180-prep/source`, `text/` and `media/` (never
committed). More units will follow; each becomes one or two more lessons in this same course.

## The short version

- **Condensed: one lesson per assignment,** four lessons for Unit 8. Each covers the assignment's major
  points, not every task.
- **His own tasks are the practice.** Each lesson refreshes a method in a screen or two, then he works
  his assignment's question on paper and types the answer. The numbers are his assignment's numbers.
- **Never re-teaches.** Mechanics and materials and Heat and fluids already teach every idea here from
  first principles. A lesson names the lesson there when he needs more ("Mechanics and materials,
  lesson 2").
- **Steps lessons with typed answers**, the current house style, format "Partly": SHOW screens may
  carry up to a short paragraph; every figure answer is typed.
- About 12 to 14 screens a lesson. Lesson 1 first as a pilot, then the rest. About 5.5M tokens.

## 1. The overall topic

Applied mechanics and heat at BTEC Level 3: forces and moments in balance, stress, motion and energy,
liquids at rest and in pipes, heat and gases. It is the physics half of what ME180 refreshes. What
ME180 holds is a guess: nothing about it is public. The Royal Navy's public course pages list
Mathematics and Engineering science on the Leading Engineering Technician syllabus, with no more
detail. The maths half comes from courses Dan already has (section 5).

## 2. The lessons

"In" is what the lesson works through; "left out" is what condensing drops. Answers are worked from the
assignment's numbers and checked again in fact-check.

### Lesson 1: Forces, moments and stress (assignment 1)
- **In:** resolving forces into x and y parts; the resultant's size and direction from the sums; its
  line of action from moments about a point; the equilibrant as equal and opposite on the same line
  (task 1). Support reactions from moments, a UDL taken as one load at its middle (task 2). Direct
  stress, strain and Young's modulus, and the change in length (task 3a). Shear stress in rivets and
  the factor of safety (task 3b i).
- **His answers:** resultant 8.63 kN, 29.5° above the leftward horizontal, its line 0.275 m from A;
  equilibrant 8.63 kN the opposite way on the same line. Reactions 2.25 kN at A and 10.75 kN at B. Bar:
  23.9 MPa, strain 2.65 × 10⁻⁴, 0.398 mm longer. Rivets: 31.4 MPa, factor of safety 9.5.
- **Left out:** shear strain (3b ii), the double strap joint (3b iii, one sentence: double shear
  doubles the area), the angled bolt (task 4).
- **Picture:** the T-bracket from his task 1 with its four forces. He turns on each force's x and y
  parts and watches the sums build the resultant arrow; then moments about A place its line. A second
  picture: the beam, where moving a load shifts the share between the two supports.

### Lesson 2: Motion, energy and power (assignment 2)
- **In:** the equations of motion with km/h turned into m/s; force from F = ma and the inertia force
  (task 1a). Momentum kept in a collision, with a sign for direction (task 1b). A car up a slope by
  D'Alembert: tractive effort is inertia force plus weight down the slope plus friction; then work and
  average power (task 1c). The same answer by energy: work equals kinetic energy gained plus potential
  energy gained plus work against friction, and why energy is quicker when distance is given (task 3,
  briefly). The drop forge as one energy line: mgh = F × d (task 2).
- **His answers:** 1.72 m/s², 584 m, 7.88 kN. Joined mass 0.475 m/s, the 120 kg vehicle's way. Tractive
  effort 4.35 kN, work 1.74 MJ, power 75.5 kW. Second car 4.98 kN, 2.49 MJ, 111 kW. Stamping force
  about 68.7 kN.
- **Left out:** the written comparison D1 asks for, beyond one screen.
- **Picture:** a car on a slope he tilts: the bar of forces it must beat (inertia, weight down the
  slope, friction) grows and shrinks, and the tractive effort reads out.

### Lesson 3: Liquids: thrust, floating and flow (assignment 3)
- **In:** pressure grows with depth, p = ρgh. Thrust on a vertical wall is the pressure at the centroid
  times the area, acting one third of the depth up from the bottom. Two liquids give two thrusts, a
  net thrust and an overturning moment (task 2). Archimedes: up-thrust is the weight of fluid
  displaced (task 3). Continuity: the same volume per second through every section of a pipe; mass
  flow is density times volume flow (task 4).
- **His answers:** thrusts 1.11 MN and 0.108 MN, net 1.01 MN acting 2.30 m above the base, overturning
  moment 2.31 MN m. Up-thrust 17.6 MN; the structure's mass 830 t.
- **Left out:** the 300-word write-up (task 1) and the density-methods report (task 5).
- **Picture:** the separator plate. He raises either liquid and watches its pressure triangle, its
  thrust arrow and the arrow's height change, with the net thrust and moment read out.

### Lesson 4: Heat and gases (assignment 4)
- **In:** linear expansion (task 1a). Heat to warm, Q = mcΔT, and heat to melt, Q = mL (task 1b).
  Efficiency as useful heat out over power in (task 3). Boyle's and Charles' laws and pV/T constant,
  always in kelvin (task 2a, 2b). The characteristic gas equation pV = mRT and cp = cv + R (task 2c).
  Stress locked in when a held part cools: σ = Eα∆T (task 4c).
- **His answers:** brass strip 3.0057 cm. Ice to water at 30 °C: 1.38 MJ. Ice machine: 1.36 kW useful,
  45%. Gas: 0.02 m³, then 450 K (177 °C); 6.16 bar. Tie rod: 25.4 kN.
- **Left out:** the tie rod's heat and expansion as separate parts (4a and 4b fold into 4c).
- **Picture:** a cylinder he squeezes and heats: p, V and T move together while pV/T stays fixed.

## 3. Gaps in his briefs, and what the lessons do

- **Assignment 3, task 4 has no drawing.** The pipe's diameters are missing. The lesson uses 150 mm in
  and 100 mm out and says so; Dan can send the drawing.
- **Assignment 4, task 1b needs a latent heat it does not give.** The lesson uses the 335 kJ/kg task 3
  gives.
- **Assignment 4, task 2c's gas is not a real gas.** 5 kg filling 55 m³ at STP gives R of about
  4,080 J/kg K, but its cv of 715 J/kg K is air's. The lesson shows that as a sense check (does R look
  like air's 287?) and practises with air: 5 kg in 3.87 m³ at STP, compressed to 1.5 m³ at 350 kPa.
- **"1 in 8" is taken as sin θ = 1/8,** 1 m of rise per 8 m along the slope, and said so.
- **The drop forge's weight during the 10 mm** is left out (68.7 kN); counting it gives 69.0 kN, said
  in one line.
- **Every formula and constant is quote-checked** against a public source in research (freestudy.co.uk,
  which his briefs list, OpenStax and similar).

## 4. Examples

His assignments' scenarios are the practice: the green power car, the test tank, the subsea structure,
the steel tie rod. Where a lesson adds a real use, it is general marine and public: a ballast tank and
buoyancy, a bulkhead between two tanks, a compressed-air receiver. Nothing about any boat's systems.

## 5. The maths half of ME180

His assignments are all physics. For the maths, his Maths shelf already covers what these lessons lean
on: Solving equations (rearranging formulas), Powers and roots (standard form and units), Trigonometry
(resolving forces), Vectors and Linear systems. No new build.

## 6. The mistakes to catch

Each gets a DO screen with its own hint, in the lesson that owns it:
- Lesson 1: moment arm taken along the force instead of perpendicular to it; a UDL's load put at its
  end; diameter used as radius; mm² left unconverted.
- Lesson 2: km/h left unconverted; the slope's weight part forgotten, or cos used for sin; the second
  vehicle's velocity not made negative.
- Lesson 3: thrust taken at the bottom pressure, or acting at mid-depth; tonnes used as a force.
- Lesson 4: Celsius in the gas laws; latent heat forgotten at 0 °C; free expansion given as the stress.

## 7. Decisions taken for Dan (change any)

1. Four lessons, one per assignment, major points only (section 2 says what is left out).
2. Steps lessons with typed answers, his own tasks as the practice.
3. Lesson 1 as a pilot for him to try on his phone, then lessons 2 to 4.
4. On the Supplied Material Courses shelf, titled "Ready for ME180". Later units add lessons to it.
5. The fixes in section 3.

## 8. Size and cost

Four lessons, 12 to 14 screens each. Research about 0.6M tokens, then about 1.2M a lesson: about
5.5M tokens in all. Models and effort per stage as CLAUDE.md's table.
