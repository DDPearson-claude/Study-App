# Module 11: Electronics and power electronics (course brief)

Stage 3, Level 4, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 4 (AC, RMS),
Module 5 (capacitors and inductors on AC), Module 7 (three-phase), Module 8 (semiconductors and band gaps) and Module 10
(VFDs). Never re-teach them; use them. The existing Electronics and power electronics course
(docs/courses/electrical/electronics) has pictures to borrow ideas from; never copy its words.

## 1. The overall topic
How semiconductor switches control power: the diode and Zener, transistors as switches, thyristors, TRIACs and IGBTs,
rectifiers and smoothing, DC-DC converters, inverters, and how they combine inside a drive or a UPS. The thread: a power
switch is run hard on (low voltage across it, so little heat) or hard off (no current, so no heat), never in between.

## 2. Lessons, in order (seven)
1. **The diode and the Zener** (i1): the PN junction as a one-way valve; the V–I curve (about 0.7 V forward for silicon,
   as sources give it); reverse breakdown; the Zener as a voltage regulator with its series resistor; the LED.
2. **Transistors as switches** (i2): BJT and MOSFET; cut-off, active and saturation; why switching beats amplifying for
   power (power lost = V across × I through: near zero when hard on or hard off).
3. **Thyristors, TRIACs and IGBTs** (i3): the thyristor latches on when fired and stays on until the current falls to
   zero; the TRIAC for AC; the IGBT, the switch inside modern drives.
4. **Rectifiers and smoothing** (i4): half-wave, full-wave bridge (which two diodes conduct on each half-cycle),
   three-phase bridge; smoothing capacitors and ripple; controlled rectifiers with a firing angle.
5. **DC-DC converters** (i5): PWM and the duty cycle; buck (Vout = D × Vin), boost (Vout = Vin ÷ (1 − D)) and buck-boost
   as rules; the inductor as the energy store.
6. **Inverters** (i6): building AC from DC with switches; PWM to shape a sine; the filtered current under the pulses.
7. **Drives and UPS** (i7): every VFD and online UPS as three blocks: AC to DC rectifier, DC link, DC to AC PWM inverter;
   what each block does and where faults show; harmonics named, taught fully in Module 13.

## 3. Taught visually, through interaction
Card lessons (K.lessonCard), 8 to 12 steps each. Core canvas (blueprint): a rectifier, PWM and drive block explorer. A
switchable bridge rectifier, buck converter and three-phase VFD/UPS block diagram with live scope traces at every stage.
Explore, quiz, synthesise: adjust smoothing capacitance and PWM duty (10 to 90%) to watch ripple shrink and the DC output
track; freeze a negative half-cycle with a ? on which two bridge diodes conduct; overlay the filtered sine current on the
IGBT pulses.

## 4. Examples from Dan's work
A battery charger (Dan's plant outline names a large main battery and AC/DC conversion: in outline only), a VFD on a
pump, a UPS, an LED fitting, a 24 V DC supply. Never claim how a submarine or the Royal Navy does it. Level 4.
