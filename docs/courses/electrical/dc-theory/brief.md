# Module 1: DC theory and fundamentals (course brief)

Stage 1, Level 2, of Dan's electrical curriculum blueprint (docs/courses/electrical/CURRICULUM.md; Dan, 12 Dec 2026).
The blueprint is the agreed brief. This is the pilot module: Dan reviews it before Modules 2 to 4 are built.

## 1. The overall topic
What electricity is doing in a simple DC circuit, from the charge in a wire to the reading on a meter: charge and
current, voltage (EMF and potential difference), resistance and conductance, SI units and prefixes, Ohm's law and
which things obey it, power, energy, the electricity bill and efficiency, and using a multimeter safely. No complex
numbers, no calculus. Edges: series and parallel networks, Kirchhoff and internal resistance are Module 2;
magnetism and capacitors are Module 3; AC is Module 4.

## 2. What is useful to teach, in order (seven lessons)
1. **Charge and current** (i1): atoms and free electrons; charge in coulombs; current is charge per second
   (Q = It, the triangle); conventional current against electron flow; current is not used up, energy is
   passed on. Blueprint: "kill the current gets used up myth early".
2. **Voltage and resistance** (i2): a volt is a joule per coulomb (W = QV); EMF (what a source gives each
   coulomb) against potential difference (what a load takes from it); resistance and its unit; conductance
   G = 1/R in siemens. The water-pipe analogy (pressure is voltage, flow is current, a narrow pipe is
   resistance) and exactly where it breaks (an open wire does not leak; the charge was there all along).
3. **Units, prefixes and powers of ten** (i3): SI units for charge, current, voltage, resistance, power and
   energy; prefixes pico to giga as a ladder where each rung is × 1000; scientific and engineering notation;
   converting mA, kΩ, µF and MHz without thinking. Prefix fluency before multi-step formulas.
4. **Ohm's law** (i4): V = IR with the VIR triangle (CLAUDE.md: always the triangle); the V–I graph of a
   resistor is a straight line through the origin (ohmic); a filament lamp's curve bends as it heats; a
   diode conducts one way only past about 0.6 V (non-linear). Predict before the formula.
5. **Electrical power** (i5): P = VI (the power triangle of P, I and V); P = I²R and P = V²/R stated as
   rules, never in a triangle; power in a resistor becomes heat; a 3 kW kettle at 230 V draws about 13 A.
6. **Energy, the bill and efficiency** (i6): E = Pt in joules and in kWh (1 kWh = 3.6 MJ); the bill is
   kWh × price per kWh (a practice price, named as one); efficiency η = Pout ÷ Pin, the rest is lost as heat.
7. **Using a multimeter** (i7): an ammeter goes in series and has almost no resistance; a voltmeter goes in
   parallel and has a very high resistance; resistance is measured dead; what goes wrong with an ammeter
   across a supply (its fuse blows); instrument loading (a meter's own resistance changes what it measures).

## 3. Can it be taught visually, through interaction?
Yes. Every lesson is a steps lesson in the blueprint's card format (K.lessonCard, app/kit/KIT.md): 8 to 12
steps, explore → quiz → synthesise, one canvas. Module 1 shares one core canvas, "the live loop": a closed
circuit with a battery, a resistor (IEC rectangle), an ammeter and wires; charges drifting round at a speed
set by the current; the resistor warming with the power; a linked V–I graph; a virtual multimeter with
probes (an ammeter put in parallel blows its fuse). Lesson 3 uses a prefix ladder canvas instead.

## 4. Examples from Dan's work
Dan is an L3 electrician and submariner. Stage 1 is below his level by his own choice (a gentle start):
keep it brisk, use his trade for examples (a 230 V kettle, a 5 V USB charger, a 24 V DC control circuit,
440 V ship supply only where it helps), never claim how a submarine does it. Real numbers anchor every idea.
