# Module 7: Three-phase AC systems (course brief)

Stage 2, Level 3, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 4 (phasors,
phase in degrees) and Module 5 (impedance, the power triangle, power factor and its correction; single-phase only).
Never re-teach them; use them. All three-phase content of the curriculum lives here.

## 1. The overall topic
How three sine waves 120° apart make the supply that runs ships, factories and the grid: why three phases (balanced
currents that sum to zero, so less copper and a smooth flow of power), star and delta and their line and phase values,
three-phase power and power factor correction, what an unbalanced star load does to the neutral (and the danger of an
open neutral), and how three-phase power is metered with one, two or three wattmeters. √3 is shown geometrically, never
just stated: two phase voltages 120° apart subtract to a line voltage √3 times as long (a triangle with 30° base angles),
which is why 230 V phase gives 400 V line.

## 2. Lessons, in order (six)
1. **Three phases from one machine** (i1): three coils 120° apart; the phase sequence L1, L2, L3 and why swapping two
   lines reverses a motor; balanced phase currents sum to zero at every instant, so the return wire can go; the copper
   saving over three single-phase circuits; instantaneous power that sums to a flat line (why three-phase motors run
   smoothly), against single-phase power that pulses to zero twice a cycle.
2. **Star connection** (i2): each load between a line and the star point; line current = phase current; line voltage =
   √3 × phase voltage, shown by subtracting two phasors (the 30° triangle); 230 V and 400 V; the neutral and when it
   carries no current. Shortcut (CLAUDE.md): "star: the volts get √3; delta: the amps do".
3. **Delta connection** (i3): each load across two lines; line voltage = phase voltage; line current = √3 × phase current
   by the same phasor subtraction; a three-wire supply with no neutral; the same load in star and in delta (a third of
   the power in star).
4. **Three-phase power** (i4): P = √3 × VL × IL × cos φ as a rule (never a triangle: a product in a corner); the power
   triangle per phase and for the whole; kVA and current for a motor; three-phase power factor correction with a
   capacitor bank, sized from kW and the two power factors as in Module 5.
5. **Unbalanced star loads and the neutral** (i5): unequal phase currents; the neutral current is their phasor sum,
   worked on the phasor diagram (the arrows added head to tail); why a neutral can be lightly loaded on a balanced
   system and heavily on an unbalanced one; an open neutral lets the star point float, so one phase's voltage rises
   towards line voltage and burns out single-phase equipment: a safety lesson.
6. **Measuring three-phase power** (i6): one wattmeter on a balanced load (times three), three wattmeters on a
   four-wire unbalanced system, two wattmeters on any three-wire system; the two-wattmeter readings and power factor
   (equal readings at unity, one reading falling to zero and below as the power factor falls).

## 3. Taught visually, through interaction
Card lessons (K.lessonCard, app/kit/CARD.md), 8 to 12 steps each. Core canvas (blueprint): a three-phase star and delta
phasor and neutral simulator. A switchable star (four-wire) or delta (three-wire) load diagram linked to a three-arm
rotating phasor star, the line-voltage triangle built by subtraction, a live neutral-current vector, and the three
phase sine waves with their summed power trace. Explore, quiz, synthesise: vary the L1, L2 and L3 load sliders
independently to watch the neutral current grow from zero; freeze with a ? on the line voltage given 230 V phase;
toggle an open neutral to reveal the dangerous shift in phase voltages and overlay the flat three-phase power trace;
wattmeters that read as he changes the power factor. Reuse Module 4's phasor canvas
(docs/courses/electrical/ac-fundamentals/canvas/phasor.js) and the existing courses' three-phase pictures
(docs/courses/electrical/ac-circuits i10, docs/courses/electrical/circuit-analysis i7) for ideas (never copy words).

## 4. Examples from Dan's work
400 V / 230 V supplies ashore (BS 7671 he knows); 440 V three-phase on many ships and 115 V systems by name only (the
plant outline in CLAUDE.md); motors, heaters and a distribution board's phase balance; an insulated (three-wire)
system named only where a source backs it. Never claim how a submarine or the Royal Navy does it. He is a Level 3
electrician who sizes and tests three-phase circuits: go for the why (√3, the neutral, the flat power) and the sums.
