# Module 4: Introduction to AC (course brief)

Stage 1, Level 2, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Modules 1 to 3 (DC
theory, networks, electromagnetism and induction). No complex numbers, no calculus. Prepares for Module 5 (single-phase
AC circuits and phasors); everything three-phase is Module 7.

## 1. The overall topic
Where an alternating voltage comes from and how to describe it: the sine wave from a turning coil, period, frequency and
angular velocity, peak, average and RMS values, phase difference, and phasors as rotating arrows.

## 2. Lessons, in order (five)
1. **AC from a turning coil** (i1): a coil turning in a uniform field; the flux through it changes, so an EMF is
   induced (Module 3); the EMF is biggest when the coil is edge-on (flux changing fastest) and zero face-on; one turn,
   one cycle; the sine wave.
2. **Period, frequency and angular velocity** (i2): cycle, period T, frequency f = 1 ÷ T (a triangle is fine: 1 on top,
   f and T side by side); 50 Hz in the UK, 60 Hz on many ships; angular velocity ω = 2πf; v = Vmax sin(ωt) read in words, with
   radians only inside the sine (the blueprint's notation rule).
3. **Peak, average and RMS** (i3): peak, peak-to-peak, average (0.637 × peak over a half cycle), RMS (0.707 × peak) as
   the DC voltage that heats a resistor the same; 230 V mains is RMS, so its peak is about 325 V; form factor 1.11 and
   crest factor 1.414 for a sine.
4. **Phase: leading and lagging** (i4): two waves of the same frequency shifted in time; phase difference in degrees
   (φ = 360° × Δt ÷ T); "leading" reaches its peak first (further left on a time axis); in phase and in antiphase.
5. **Phasors: rotating arrows** (i5): a phasor is an arrow turning at ω whose height traces the sine; its length is the
   peak (or RMS); two phasors show phase difference as an angle between arrows; angles in degrees; the bridge to
   Module 5 (adding phasors is taught there).

## 3. Taught visually, through interaction
Card lessons (app/kit/CARD.md), 8 to 12 steps each. Canvases: "the turning coil" (N and S poles, a coil seen end-on that
he drags round, the flux share and the EMF traced on a synchronised time axis, the tangent slope, a lamp and dot/cross
current markers; directly mirrors AC circuits lesson 1, docs/courses/electrical/ac-circuits/i1.body.final.html, reuse
it); "the phasor" (a rotating arrow on a circle projecting onto a sine trace, a second phasor for phase difference, and
an AC-against-DC heater gauge for RMS, as AC circuits lesson 2's heater test).

## 4. Examples from Dan's work
230 V 50 Hz mains (325 V peak), 60 Hz on many ships, 440 V and 115 V ship supplies by name only, a generator's frequency
following its speed, a meter reading RMS. Never claim how a submarine does it.
