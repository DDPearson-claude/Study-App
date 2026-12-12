# Module 5: Single-phase AC circuits and phasors (course brief)

Stage 2, Level 3, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Stage 1, live on the
Electrical shelf: Module 3 (inductors and capacitors, stored energy, time constants; topic
electromagnetism-and-passive-components-36w8z) and Module 4 (the sine wave, f, T and ω, peak and RMS, phase, phasors as
rotating arrows; topic introduction-to-ac-twukf). Never re-teach them; use them. Strictly single-phase: everything
three-phase (star, delta, line and phase values, neutral current, wattmeters) is Module 7.

## 1. The overall topic
What resistors, coils and capacitors do on AC: why current and voltage fall out of step (energy stored and given back),
reactance and how it changes with frequency, impedance in series and parallel combinations drawn as phasors and
triangles, resonance, the single-phase power triangle and power factor, and correcting power factor with a capacitor.
Complex numbers enter here only as j, the sign that a quantity sits on the upright of the triangle (Z = R + jX); every
sum is worked on the phasor diagram and the triangle (Pythagoras and SOH CAH TOA), never by complex arithmetic.

## 2. Lessons, in order (seven)
1. **R, L and C on AC: which one leads** (i1): a resistor keeps I in step with V; a coil makes I lag V by 90° because it
   stores energy in its field and the current takes time to build; a capacitor makes I lead V by 90° because charge must
   flow before the voltage rises. CIVIL (in a C, I leads V; V leads I in an L), and why, physically.
2. **Reactance and frequency** (i2): XL = 2πfL rises with frequency, XC = 1 ÷ (2πfC) falls; reactance in ohms, I = V ÷ X
   on the VIR triangle with X in R's place; the two curves cross at one frequency (a forward look at resonance).
3. **Impedance in series RL and RC** (i3): the voltages add as phasors, not numbers; the impedance triangle (R flat, X
   upright, Z the slope), Z = √(R² + X²), the phase angle φ from tan φ = X ÷ R (SOH CAH TOA); Z = R + jX read in words;
   always draw the phasor diagram before calculating.
4. **Parallel circuits on AC** (i4): the voltage is shared, so the branch currents add as phasors; a parallel RL and RC
   branch; the current triangle; why the supply current can be less than a branch current.
5. **Resonance** (i5): series RLC where XL = XC: the reactances cancel, Z falls to R, current peaks;
   fr = 1 ÷ (2π√(LC)) as a rule; Q factor and bandwidth; parallel resonance as the opposite (impedance peaks). Voltage
   across L or C can be Q times the supply: a safety point.
6. **Real, reactive and apparent power** (i6): P (W) does the work, Q (VAr) shuttles back and forth, S (VA) is what the
   cable and supply must carry; the power triangle (kW and kVAr as the sides, kVA the slope: CLAUDE.md shortcut);
   power factor = cos φ = P ÷ S; the beer-glass analogy (liquid, foam, the whole glass) with where it breaks.
7. **Power factor correction** (i7): a capacitor in parallel supplies the coil's reactive current locally, so the supply
   current and kVA fall while kW stays; sizing the capacitor's kVAr from the old and new power factor; why suppliers
   penalise poor power factor (bigger cables and transformers, more loss); never over-correct.

## 3. Taught visually, through interaction
Card lessons (K.lessonCard, app/kit/CARD.md), 8 to 12 steps each. Core canvas (blueprint): synchronised RLC phasors,
resonance and power triangle. A split view: rotating V and I phasors (and their sine waves) on the left; on the right the
live impedance or power triangle and a frequency-sweep curve of XL, XC, Z and current. Explore, quiz, synthesise: sweep
frequency to watch XL and XC cross at resonance; freeze at a lagging angle with a ? asking whether the load is
inductive or capacitive; switch in correction capacitor stages to watch the power triangle flatten and the line current
drop. Reuse Module 4's phasor canvas (docs/courses/electrical/ac-fundamentals/canvas/phasor.js) for the rotating arrows
and Module 3's drawing style; the existing AC circuits course (docs/courses/electrical/ac-circuits, lessons i4 to i9)
has worked pictures of reactance, RLC, power and correction to borrow ideas from (never copy its words).

## 4. Examples from Dan's work
Single-phase loads he knows: a fluorescent fitting with its ballast and correction capacitor, a single-phase motor, a
heater, a contactor coil, a 230 V 50 Hz supply ashore and 60 Hz on many ships (never "at sea" as a rule). Supplies
in sums are single-phase (230 V, or 110 V on site); 440 V and 115 V on board are three-phase (Module 7), never used here. Never claim how a submarine or the Royal Navy does it. He is a Level 3 electrician:
power factor is familiar in outline, so go for the why and the sums.
