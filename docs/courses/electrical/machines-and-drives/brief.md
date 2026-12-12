# Module 10: Electrical machines and drives (course brief)

Stage 3, Level 4, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 3 (force on a
conductor, induction), Module 7 (three-phase, star and delta) and Module 9 (transformers). Never re-teach them; use
them. The existing courses Electric motors, Generators and paralleling, and Motor starting
(docs/courses/electrical/motors, generators, motor-control) have pictures to borrow ideas from; never copy their words.

## 1. The overall topic
How motors and generators turn electrical energy into motion and back: the rotating field, slip and torque in the
induction motor, starting and speed control, DC machines, synchronous machines, single-phase motors, and keeping machines
within their thermal limits.

## 2. Lessons, in order (eight)
1. **The rotating field** (i1): three coils fed 120° apart make one field that turns; synchronous speed
   Ns = 120 × f ÷ P as a rule (P the number of poles); 1500 rpm for 4 poles at 50 Hz, 1800 at 60 Hz.
2. **Slip and torque** (i2): if the rotor caught the field there would be no relative motion, no rotor current and no
   torque, so it must slip; slip s = (Ns − N) ÷ Ns; rotor frequency = s × f; the torque-slip curve (starting, pull-out,
   running region).
3. **Starting induction motors** (i3): DOL, star-delta, autotransformer and soft starters, always pairing the cut in
   starting current with the cut in starting torque (star-delta cuts both to a third).
4. **Variable frequency drives** (i4): changing f moves the whole torque-speed curve; V/f kept constant to hold the
   flux; what a VFD does for starting and for energy.
5. **DC machines** (i5): commutation, armature reaction, back-EMF E = V − Ia × Ra (a plain rule); shunt, series and
   compound characteristics and where each is used (a series motor must never run unloaded).
6. **Synchronous machines** (i6): the alternator, excitation setting the voltage, synchronising to a live busbar
   (same voltage, frequency, phase sequence and phase), the power angle.
7. **Single-phase motors** (i7): why one winding makes no starting torque; split-phase, capacitor-start and shaded-pole.
8. **Protection, duty and thermal limits** (i8): heat as the real limit; duty cycles (S1 continuous and others named
   by IEC as sources give them); overload and thermal protection; condition monitoring basics (temperature, vibration,
   insulation resistance).

## 3. Taught visually, through interaction
Card lessons (K.lessonCard), 8 to 12 steps each. Core canvas (blueprint): a rotating stator field and torque-slip curve.
An end-on three-phase stator with the spinning field vector and a lagging squirrel-cage rotor, linked to a live
torque-speed plot. Explore, quiz, synthesise: increase the shaft load to watch slip widen and rotor current rise; freeze
at locked rotor (s = 1) with a ? comparing DOL and star-delta starting torque; switch to V/f control and sweep frequency
to shift the curve. A second canvas or mode may serve DC and synchronous machines.

## 4. Examples from Dan's work
Pumps, fans and compressors on DOL and star-delta starters, a VFD on a fan, a diesel generator synchronising to a busbar
(Dan's plant outline names diesel generator backup: in outline only), a DC motor. Never claim how a submarine or the
Royal Navy does it. Level 4: go for the why and the sums.
