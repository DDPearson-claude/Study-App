# Module 8: Electrical materials and cables (course brief)

Stage 2, Level 3, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 1
(resistance, power, heat), Module 3 (magnetic fields, flux, permeability, saturation) and Module 5 (AC, frequency).
Never re-teach them; use them. Dan holds the 18th Edition, Design and Verification at Level 4, inspection and testing
qualifications and subsea cable testing and fault location (CLAUDE.md "Dan's background"): he sizes cables and
calculates voltage drop already. Never re-teach BS 7671 sizing tables or its method; teach the physics and materials
science underneath them.

## 1. The overall topic
Why conductors conduct and insulators insulate, and what that means for the cables and cores he works with: energy bands
(conductors, semiconductors, insulators); conductor materials (copper against aluminium, resistivity, temperature
coefficient, skin effect on AC); insulating materials (PVC, XLPE, EPR, mineral insulation: dielectric strength,
breakdown and thermal classes); magnetic materials (soft and hard, the B–H loop, hysteresis and eddy-current losses,
why cores are laminated silicon steel); how a cable is built and why its current rating is a heat balance; and how
insulation ages (thermal cycling, moisture, UV, water treeing, falling insulation resistance, life halving for every 8 to
10 °C).

## 2. Lessons, in order (six)
1. **Conductors, insulators and semiconductors** (i1): what lets charge move: free electrons in a metal, a gap to jump in
   an insulator, a small gap in a semiconductor that heat or light can cross; energy bands in plain words and one
   picture; why a metal's resistance rises with temperature while a semiconductor's falls.
2. **Conductor materials** (i2): R = ρ × L ÷ A as a rule (ρ read out in words); copper against aluminium (aluminium
   needs a bigger cross-section for the same resistance but weighs about half: overhead lines; copper for compact,
   reliable terminations); the temperature coefficient α, R2 = R1 × (1 + α × Δt); skin effect on AC (the current
   crowds to the surface as frequency rises, so the effective area falls).
3. **Insulating materials** (i3): dielectric strength (kV per mm) and breakdown; PVC, XLPE, EPR and mineral insulation
   compared (maximum conductor temperatures, where each is used, fire behaviour named only where sourced); thermal
   classes of insulation in machines.
4. **Magnetic materials** (i4): soft against hard magnetic materials; the B–H loop read out (remanence, coercivity,
   saturation); the loop's area is energy lost as heat every cycle; eddy currents and why laminations cut them; silicon
   steel for transformer cores, hard materials for permanent magnets.
5. **Cable construction and rating** (i5): conductor, insulation, bedding, armour (steel wire armour), sheath, and what
   each layer is for; the current rating as a heat balance (heat made, I²R, against heat lost through the layers to the
   surroundings) and why grouping, ambient temperature and thermal insulation derate it; voltage drop as Ohm's law on
   the conductor's resistance, which he already applies.
6. **Ageing and degradation** (i6): thermal ageing (the life roughly halving for each 8 to 10 °C above rating, an
   Arrhenius-type rule, as a rule of thumb from sources), thermal cycling, moisture ingress, UV, water treeing in
   polymer cables; insulation resistance trends as the early warning (a falling trend matters more than one reading).

## 3. Taught visually, through interaction
Card lessons (K.lessonCard, app/kit/CARD.md), 8 to 12 steps each. Core canvas (blueprint): a cable cutaway, skin-effect
and B–H loop explorer. An interactive three-core SWA cable cross-section (each layer named, the conductor's current
density shaded, a frequency slider that crowds it to the surface, a temperature colour for the heat balance), and a
switchable B–H hysteresis plotter (soft and hard loops, the area shaded as loss). Explore, quiz, synthesise: sweep
frequency to watch the current crowd to the surface; freeze two B–H loops with a ? asking which core belongs in a
transformer and which in a permanent magnet; raise the ambient temperature to watch the insulation life halve. A small
energy-band picture for i1 may be its own canvas or a mode. Reuse ideas from the existing Electrical materials course
(docs/courses/electrical/electrical-materials) and the transformer course's B–H work (docs/courses/electrical/transformers);
never copy their words.

## 4. Examples from Dan's work
Copper and aluminium conductors he terminates, SWA, XLPE and mineral-insulated cables, marine cables in outline,
insulation resistance tests (he does them: use them), subsea cable testing and water treeing (his C&G subsea cable
qualification), transformer and motor cores. Never claim how a submarine or the Royal Navy does it. Never reproduce
BS 7671 tables; quote only a value a lesson needs, from a public source.
