# Ready for ME180: the course brief

Written 6 Dec 2026 for Dan, answering the course brief in `tools/course/RUNBOOK.md` section 0.
Revised the same day: condensed, as he asked, then widened to his electronics guide and his Unit 3
maths questions.

**What Dan asked for (6 Dec):** "I've got a 19 day course starting January 10th its called ME180.
Its a refreshers course for engineering maths and physics etc. I've still got my assignments from
my Pearson Btec engineering course. I was thinking we could use those assessment materials as the
basis for a short but sweet course for me to do that prepares me for my ME180 course. The course is
designed to prepare people for the LET Marine Engineering course." Then: "assignment 8 is just one of
many assignments I have so I have more to supply just not yet." Then: "You can get started with what
you have but I do want this to be a condensed course. I need to make sure major points are covered
but ultimately I'm not redoing my entire engineering course here." Then, with three study guides
(maths, mechanical principles, electronics): "Dont copy the way these are taught, extract the
assignment questions, analyse what its telling me I should learn then we need to incorporat this
into our ME180 Mini course." Then, with Maths Book 1: "The "Worked Examples" In this guide are the
exam questions I had."

**What he gave so far:** the four assignment briefs for BTEC Level 3 Unit 8, Mechanical Principles of
Engineering Systems (2024-25): 1 Static systems, 2 Power and energy transfer, 3 Fluid systems,
4 Energy transfer in thermodynamic systems. Sixteen tasks, briefs only: no answers, no feedback. The
files, as text and diagrams, are in `build/supplied/me180-prep/source`, `text/` and `media/` (never
committed). Then three study guides, made elsewhere, in `build/supplied/me180-prep/guides/`:
- **Electronics (Book 3):** built on his four assignments for BTEC Unit 56, Electrical and Electronic
  Principles: 1 DC circuits and diodes, 2 capacitors, 3 magnetism, transformers and motors, 4
  single-phase AC. The questions are extracted, restated plainly, with independently worked answers, in
  `build/supplied/me180-prep/text/unit56-tasks.md`. The guide's teaching is not used.
- **Mechanical principles (Book 2):** the same sixteen Unit 8 tasks already here. Nothing new.
- **Maths (Book 1, HTML):** a general maths guide with no assignment questions in it. Superseded by:
- **Maths Book 1 (PDF):** a guide to his BTEC Unit 3, Mathematics for Engineering Technicians, built
  from his four Unit 3 briefs: 1 algebraic methods, 2 trigonometric methods and standard formulae,
  3 statistical methods, 4 calculus techniques. Dan says its worked examples are the exam questions he
  had; the book says each is the same kind of question as a task in his briefs, with different
  numbers, and maps them to the briefs' criteria. Either way they are his questions in shape and level.
  They are extracted, restated plainly, with independently worked answers, in
  `build/supplied/me180-prep/text/unit3-tasks.md`. The book's teaching is not used.

That is all of it (Dan, 6 Dec: "Thats everything and I think it will set me up well").

## The short version

- **Condensed: twelve lessons, one per assignment.** Four for Unit 3, Mathematics for engineering
  technicians; four for Unit 8, Mechanical principles; four for Unit 56, Electrical and electronic
  principles. Each covers its assignment's major points, not every task.
- **His own tasks are the practice.** Each lesson refreshes a method in a screen or two, then he works
  his assignment's question on paper and types the answer. The numbers are his assignment's numbers.
- **Never re-teaches.** His built courses already teach every idea here from first principles: the
  Maths shelf, Mechanics and materials, Heat and fluids, AC circuits, Circuit analysis, Electronics and
  power electronics, and Transformers and magnetism. A lesson names the lesson there when he needs more
  ("Mechanics and materials, lesson 2").
- **Steps lessons with typed answers**, the current house style, format "Partly": SHOW screens may
  carry up to a short paragraph; every figure answer is typed.
- About 12 to 14 screens a lesson. Lessons 1 and 2 first as a pilot, then the rest. About 15M tokens.

## 1. The overall topic

Applied mechanics and heat at BTEC Level 3: forces and moments in balance, stress, motion and energy,
liquids at rest and in pipes, heat and gases; then DC networks, capacitors, magnetism and machines,
and single-phase AC; with the maths underneath all of them. What ME180 holds is a guess: nothing about
it is public. The Royal Navy's public course pages list Mathematics and Engineering science on the
Leading Engineering Technician syllabus, with no more detail.

## 2. The lessons

"In" is what the lesson works through; "left out" is what condensing drops. Answers are worked from the
assignment's numbers and checked again in fact-check.

### Lesson 1: Algebra (Unit 3, assignment 1)
- **In:** a quick start on prefixes, rearranging and significant figures (assumed by every unit). The
  laws of indices, fractional and negative indices included. Logarithms: index form to log form, and
  the three laws to combine and simplify. A straight-line law from test data: gradient, intercept and
  equation. Factorising by a common factor and by grouping. Simultaneous equations by elimination and
  substitution. Quadratics by factorising and by the formula, rejecting a root that makes no sense. A
  line and a curve solved together.
- **His answers:** b⁸; m⁴n⁶; y⁻³; log_a c = b; log(a⁶b⁸); 7/3. l = 2.25F + 36. 3(2y − 5),
  c(7 + 14a − 3d), p(p − q + r − 4), (2a + b)(x + 3y). a = 0.6, b = 1 N. x = 4 or −9; r = 1.09 m.
  (0, −5) and (−4, −13).
- **Left out:** working every index and log part (one or two of each).
- **Picture:** the strip's test points plotted. He tilts and lifts a line to fit them; the gradient,
  intercept and the law l = mF + c read out as he moves it.

### Lesson 2: Trigonometry, circles and solids (Unit 3, assignment 2)
- **In:** degrees and radians both ways. Arc length s = rθ and sector area ½r²θ. A turning wheel:
  revolutions, rev/s and angular velocity ω = v/r. Sine, cosine and tangent in right-angled triangles,
  forwards and backwards. The three waves over a full turn. The sine and cosine rules, and which one to
  start with. Two phasors added by the rules. Surface area and volume of a bar, a shaft and a sphere.
- **His answers:** 0.733 rad; 120.3°. 90 mm and 3,375 mm². 1.885 m, 530.5 rev/km, 6.63 rev/s,
  41.7 rad/s. 4.93 m, 34.4 m, 42.0 m; frame 93.3 mm and 143.0 mm. Third side 8.51 m. Phasors 266.3 V at
  28.9°. Bar 8.10 × 10⁻⁴ m³ and 0.137 m²; shaft 7.85 × 10⁻⁴ m³ and 0.0668 m²; ball 14,137 mm³ and
  2,827 mm².
- **Left out:** sketching the three waves by hand (the picture shows them); some triangle parts.
- **Picture:** a rotating arrow on a circle of radius r. As it turns, the arc it sweeps reads s = rθ,
  and its height and width trace the sine and cosine waves beside it, with θ in degrees and radians.

### Lesson 3: Statistics (Unit 3, assignment 3)
- **In:** a frequency table and a histogram (bars touching). Cumulative frequency, the median and
  quartiles read from the curve, the interquartile range, and a box plot. Mean from a grouped table,
  median and mode. Comparing two suppliers' castings: centre, spread and skew.
- **His answers:** Set A mean 87.15 kg, mode 86 kg, skewed right; Set B mean 87.85 kg, mode 89 kg,
  skewed left. Medians and quartiles worked in research from the cumulative frequency.
- **Left out:** tally marks; deriving the standard deviation (it is given where skew needs it).
- **Picture:** the two sets' histograms, one above the other, with mean, median and mode marked. A
  switch turns each into its cumulative frequency curve and box plot, with the quartiles read off.

### Lesson 4: Calculus (Unit 3, assignment 4)
- **In:** differentiating powers, eᵏˣ and sin kx (radians); a rate at an instant. Integrating powers and
  eᵏˣ, and fixing the constant from a known value. Definite integrals as work done and distance
  travelled. The gradient of an exponential curve, from a tangent on the graph and by calculus, and why
  the two differ a little.
- **His answers:** 48 m/s; 14.7 V/s; −305 m/s. s = 7.5t² + 3t³ + 4, 58 m; W = 0.75e⁴ˣ + 4.25, 9.79 J.
  81 J; 88 m. 2.94 V/s; −6.72.
- **Left out:** the product, quotient and chain rules (no task needs them).
- **Picture:** the charging curve v = 8(1 − e⁻ᵗ). He slides a point along it; the tangent there shows
  its gradient, beside the calculus value. A second view shades the area under a velocity curve between
  two times.

### Lesson 5: Forces, moments and stress (Unit 8, assignment 1)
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

### Lesson 6: Motion, energy and power (Unit 8, assignment 2)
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

### Lesson 7: Liquids: thrust, floating and flow (Unit 8, assignment 3)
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

### Lesson 8: Heat and gases (Unit 8, assignment 4)
- **In:** linear expansion (task 1a). Heat to warm, Q = mcΔT, and heat to melt, Q = mL (task 1b).
  Efficiency as useful heat out over power in (task 3). Boyle's and Charles' laws and pV/T constant,
  always in kelvin (task 2a, 2b). The characteristic gas equation pV = mRT and cp = cv + R (task 2c).
  Stress locked in when a held part cools: σ = Eα∆T (task 4c).
- **His answers:** brass strip 3.0057 cm. Ice to water at 30 °C: 1.38 MJ. Ice machine: 1.36 kW useful,
  45%. Gas: 0.02 m³, then 450 K (177 °C); 6.16 bar. Tie rod: 25.4 kN.
- **Left out:** the tie rod's heat and expansion as separate parts (4a and 4b fold into 4c).
- **Picture:** a cylinder he squeezes and heats: p, V and T move together while pV/T stays fixed.

### Lesson 9: DC networks, Kirchhoff and diodes (Unit 56, assignment 1)
- **In:** a series-parallel network collapsed step by step: total resistance, supply current, volt drops
  and branch currents (task 1B). Internal resistance: a 12 V battery with 1 Ω inside driving a 47 Ω
  drill (task 4a-b). A charger across the running drill: two loop equations solved together, and a
  negative loop current read as the battery being charged (task 4c-e). The diode's knee, silicon
  against germanium, and its tiny reverse leakage (task 3). Why measured readings differ from theory:
  tolerance, meter loading, the supply's real setting (task 2), one screen.
- **His answers:** 4.34 kΩ, 2.77 mA, 6.09 V, 3.15 V and 2.77 V, 0.669 mA and 2.10 mA. Drill alone:
  0.25 A, 2.94 W. With the charger: loop currents −6.01 A and 6.40 A, load 0.383 A at 18.0 V, 6.90 W.
- **Left out:** the two-resistor loop (task 1A); the practical write-ups beyond one screen each.
- **Picture:** the battery, drill and charger. He raises the charger's EMF from 0 to 50 V and watches the
  two loop currents, the battery's current reverse as it starts charging, and the drill's current.

### Lesson 10: Capacitors and the charging curve (Unit 56, assignment 2)
- **In:** Q = CV and W = ½CV². Parallel capacitors add; series capacitors combine by reciprocals, the
  opposite of resistors (tasks 3A and 3B). A mixed network collapsed inward (task 4). The time constant
  τ = RC; 63% charged and 37% left at one time constant; charging and discharging (task 2). Capacitor
  types as one screen (task 1).
- **His answers:** parallel 790 μF, 7.9 mC, 1.0, 2.2 and 4.7 mC, 5.0, 11.0 and 23.5 mJ. Series 60.0 μF,
  0.60 mC, 6.0, 2.73 and 1.28 V. Mixed 33.3 μF, 8.0 mC, 160 V and 80 V, 3.2, 4.8 and 8.0 mC. RC: 100 s,
  6.32 V and 3.68 μA charging, 3.68 V discharging.
- **Left out:** the research table beyond one screen; the series energies.
- **Picture:** the charging curve. He slides time along it and changes R or C: the curve stretches,
  and the 63% mark always lands at t = RC.

### Lesson 11: Magnetism, induction and machines (Unit 56, assignment 3)
- **In:** flux density B = Φ/A (task 1B). B = μ0μrH, μr from a B-H table, the curve flattening into
  saturation; the hysteresis loop's remanence and coercive force, hard against soft materials (task 2).
  The relay (current makes a field) and the transformer (changing flux makes an EMF), one screen each
  (task 3). F = BIl and Fleming's left hand (task 4). Torque on a coil, T = BIAN (task 5A). The
  rotating coil's EMF, Emax = 2πnNBA and E = Emax sin θ (task 5B).
- **His answers:** 7.5 mT. μr 199, 286, 223, 164, 119, 91. Torque 40 N m. Emax 135 V at θ = 90°.
- **Left out:** the field sketches (task 1A) and the graphs as graphs.
- **Picture:** a coil turning in a field. He turns it through θ and watches its sides cut the flux and
  the EMF trace E = Emax sin θ, with the torque at the same angle.

### Lesson 12: AC: sine waves, phasors and the power supply (Unit 56, assignment 4)
- **In:** reading v = Vm sin(ωt + φ): amplitude, ω, frequency, period, phase in degrees, and a value at
  an instant in radians (task 1). An RC circuit at 50 Hz: XC, Z, the output's size and its lag
  (task 2). Adding and subtracting sine waves as phasors, with the quadrant check (task 3). The DC
  power supply as four stages: transformer, bridge, smoothing capacitor, load, and one diode against
  four (task 4), briefly.
- **His answers:** 100 V, 157.1 rad/s, 25 Hz, 40 ms, 30° lagging, −50 V at t = 0. RC: 318.3 Ω,
  592.7 Ω, 10.7 V, 57.5° lag. Sum: 145.5 V lagging 20.1°. Difference: 143.0 V leading 98.6°.
- **Left out:** the graphical adding beyond one screen; any power supply numbers beyond one example.
- **Picture:** two phasors he sets, their sum drawn tip to tail, and the summed wave beside them.

## 3. Gaps in his briefs, and what the lessons do

- **Unit 3's bracket question has an odd layout.** With 125° at the anchor the bar's far end would sit
  above the anchor. Lesson 2 keeps the triangle (6 m, 3.5 m, 125° between them) as a frame, not a wall
  bracket.
- **Unit 8, assignment 3, task 4 has no drawing.** The pipe's diameters are missing. The lesson uses 150 mm in
  and 100 mm out and says so; Dan can send the drawing.
- **Unit 8, assignment 4, task 1b needs a latent heat it does not give.** The lesson uses the 335 kJ/kg task 3
  gives.
- **Unit 8, assignment 4, task 2c's gas is not a real gas.** 5 kg filling 55 m³ at STP gives R of about
  4,080 J/kg K, but its cv of 715 J/kg K is air's. The lesson shows that as a sense check (does R look
  like air's 287?) and practises with air: 5 kg in 3.87 m³ at STP, compressed to 1.5 m³ at 350 kPa.
- **"1 in 8" is taken as sin θ = 1/8,** 1 m of rise per 8 m along the slope, and said so.
- **The drop forge's weight during the 10 mm** is left out (68.7 kN); counting it gives 69.0 kN, said
  in one line.
- **Unit 56: assignment 3 task 4 (the motor and generator effects) and assignment 4 task 4 (the power supply)
  carry no numbers.** Any example values there are the lesson's own controls, said plainly.
- **Every formula and constant is quote-checked** against a public source in research (freestudy.co.uk,
  which his briefs list, OpenStax and similar).

## 4. Examples

His assignments' scenarios are the practice: the pulley, the cylinder, the road wheel, the castings,
the green power car, the test tank, the subsea structure,
the steel tie rod, the drill and its charger, the coil in a field. Where a lesson adds a real use, it is general marine and public: a ballast tank and
buoyancy, a bulkhead between two tanks, a compressed-air receiver. Nothing about any boat's systems.

## 5. The maths

Lessons 1 to 4 refresh his Unit 3 maths on his own questions. For anything deeper, his Maths shelf has
it: Powers and roots, Exponentials and logarithms, Straight-line graphs, Linear systems, Quadratics and
polynomials, Trigonometry, Geometry fundamentals, Statistics for engineers and Calculus fundamentals.

## 6. The mistakes to catch

Each gets a DO screen with its own hint, in the lesson that owns it:
- Lesson 1: a prefix slip (μ taken as 10⁻³); multiplying indices when they should be added; log(a + b)
  split as log a + log b; a common factor missed in one term; the minus sign lost in the formula.
- Lesson 2: degrees mode on a radian question; s = rθ used with θ in degrees; opposite and adjacent
  swapped; cos of an obtuse angle taken as positive; diameter used as radius.
- Lesson 3: gaps drawn between histogram bars; the median taken as the middle class, not the 20th
  reading; skew named the wrong way round.
- Lesson 4: the constant of integration dropped; sin kx differentiated in degrees; the definite
  integral's lower limit not subtracted.
- Lesson 5: moment arm taken along the force instead of perpendicular to it; a UDL's load put at its
  end; mm² left unconverted.
- Lesson 6: km/h left unconverted; the slope's weight part forgotten, or cos used for sin; the second
  vehicle's velocity not made negative.
- Lesson 7: thrust taken at the bottom pressure, or acting at mid-depth; tonnes used as a force.
- Lesson 8: Celsius in the gas laws; latent heat forgotten at 0 °C; free expansion given as the stress.
- Lesson 9: a negative loop current taken as a mistake; the parallel pair's voltage taken as the supply's.
- Lesson 10: capacitors combined with the resistor rules; μF used as farads.
- Lesson 11: cm² to m² as ÷100; the coil's torque or EMF taken at the wrong angle.
- Lesson 12: peak taken as rms; phase given in radians when degrees were asked; subtraction done as
  addition; tan⁻¹'s answer left in the wrong quadrant.

## 7. Decisions taken for Dan (change any)

1. Twelve lessons, one per assignment, major points only (section 2 says what is left out).
2. Steps lessons with typed answers, his own tasks as the practice.
3. Lessons 1 and 2 as a pilot for him to try on his phone, then lessons 3 to 12.
4. On the Supplied Material Courses shelf, titled "Ready for ME180". Later units add lessons to it.
5. The fixes in section 3.

## 8. Size and cost

Twelve lessons, 12 to 14 screens each. About 1.2M tokens a lesson plus research: about 15M tokens in
all. Models and effort per stage as CLAUDE.md's table.

## 9. Borrowed from what is built (Dan, 6 Dec)

"If there are parts you can borrow from whats already built, do that also." Each lesson's interactive
starts from a built one that already passed its tests, and is changed to this lesson's numbers and
steps. Puzzle shapes and hints may borrow too. Main picture first, then the others:

| # | Lesson | Start from | Also from |
|---|---|---|---|
| 1 | Algebra | Straight-line graphs 6, fitting a line | Straight-line graphs 5; Powers and roots 1 and 4; Exponentials and logarithms 5; Linear systems 1 and 3; Quadratics 5 and 6 |
| 2 | Trigonometry, circles and solids | Trigonometry 6, circle to wave | Trigonometry 1, 2, 4, 5 and 7; Geometry fundamentals 2 and 6 |
| 3 | Statistics | Statistics for engineers 1, its style | None has a histogram, cumulative frequency or box plot: those are new |
| 4 | Calculus | Calculus fundamentals 2, the tangent | Calculus fundamentals 4 and 8; Exponentials and logarithms 3 |
| 5 | Forces, moments and stress | Mechanics and materials 1 | Trigonometry 2; Mechanics and materials 2 and 3 |
| 6 | Motion, energy and power | Mechanics and materials 4 | Mechanics and materials 5 |
| 7 | Liquids | Heat and fluids 5 | Heat and fluids 6 |
| 8 | Heat and gases | Heat and fluids 3 | Heat and fluids 1 |
| 9 | DC networks, Kirchhoff and diodes | Linear systems 5, two loops | Circuit analysis 1 and 2; Electronics 1 |
| 10 | Capacitors | Exponentials and logarithms 3, the time constant | Circuit analysis 8; AC circuits 5 |
| 11 | Magnetism, induction and machines | AC circuits 1, the turning coil | Transformers 1, 2 and 3 |
| 12 | AC | Trigonometry 7, phasors | AC circuits 6; Electronics 2 and 3 |

The files are `docs/courses/<shelf>/<course>/iN.body.final.html` and its `iN.lesson.verified.json`.
