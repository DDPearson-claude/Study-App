# Measurement and test instruments: the course brief

Written 6 Dec 2026 for Dan, answering the course brief in tools/course/RUNBOOK.md section 0. It is
the first course in the Electrical shelf's Testing and maintenance folder: "How meters, clamps,
insulation testers and oscilloscopes really measure, how far to trust them, and how to use them
safely." Maintenance and condition monitoring comes after it in the same folder and is built
alongside it. Circuit analysis, in the Electrical principles folder, is also built alongside. Each
takes ground next to this course, and section 4 says what each takes. You chose this course on 5 Dec
and approved the build, so I have taken the decisions for you and listed them below. Change any you
like. Sources and quotes are in `research-notes.md` beside this file (129 quotes, cut by script from
the 31 saved tool results and checked with `tools/eval/sources.mjs --quotes`, `ok: 129, failed: 0`).
Section numbers below point there.

## The short version
**Seven lessons**
1. What a meter really reads: average or true rms (built first)
2. The meter is part of the circuit
3. Clamp meters: reading current through the jaw
4. Safe instruments: the category, not just the volts
5. Insulation testers: volts, microamps and the guard
6. Oscilloscopes: seeing the wave, safely
7. How far to trust the number

**The main pictures** (one per lesson, each moved with your finger, each showing the cause):
- **Two meters, one wave (lesson 1).** One wave feeds two meters side by side, each with its
  rule drawn as a little pipeline. The average-responding meter flips the wave up, takes its
  average and multiplies by 1.11. The true-rms meter squares it, averages and takes the root. Pick
  a sine and they agree. Pick a square, then a rectifier's short gulps of current, and narrow the
  gulps with your finger. The average-responding reading falls behind while a crest factor readout
  climbs. A drive mode shows a PWM wave with three readings: what heats, what turns the motor, and
  what the cheap meter says.
- **The meter as a resistor (lesson 2).** A meter drawn as a box with a resistor inside, which you
  can resize. Across a high-resistance divider, the reading sags as you shrink the meter's
  resistance. In series as an ammeter, a burden voltage appears across it and the current drops.
  On a dead core run beside a live one, a coupling capacitor and the meter share the voltage: a
  high-resistance meter reads a ghost of nearly the full supply, and a low-impedance setting
  collapses it to almost nothing.
- **Inside the jaw (lesson 3).** A conductor through a clamp's jaw, with the flux ring drawn in the
  iron. Switch the sensor between a 1,000-turn winding and a Hall chip in a gap. Pick the current:
  AC, DC, DC with ripple, or a drive's distorted current. The winding reads only the changing flux
  and goes blank on DC. The Hall chip reads the flux itself, AC and DC, and drifts until you zero
  it. Open a gap in the jaw, or put the line and neutral through together, and watch why the
  reading goes wrong.
- **The transient and the rating (lesson 4).** A supply drawn from its source through a main
  board, a distribution board and out to a socket. Drag a meter along it and its zone's category
  lights up. Fire a switching transient at the source. It shrinks as it travels, and the energy
  behind it falls with every stretch of cable between it and the meter. Pick a meter and leads by
  their labels, CAT II 1000 V or CAT III 600 V, and see which survive at each point. A second card
  sets a meter to amps or ohms with its probes on a live bar, and shows the fuse doing its job, or not.
- **Three terminals (lesson 5).** A cable end on a dirty terminal board, with the tester's line,
  earth and guard terminals. Drag the test voltage, the insulation's own resistance and the dirt on
  the surface. Current arrows show the charging current dying away, a steady current through the
  insulation, and a surface current across the dirt. Without the guard the surface current runs
  through the meter and the reading falls. Connect the guard and it goes round the meter. A switch
  leaves a drive's electronics connected, and a last step shows the charge the cable keeps.
- **The screen and the clip (lesson 6).** A scope screen with its grid, a volts-per-division
  knob, a time-per-division knob, a trigger level and a ×1/×10 probe switch. The wave stands still
  only while the trigger level is inside it. Change the probe without telling the scope and the wave
  reads ten times wrong. A second card is the scope's earth: the probe's ground clip is wired to the
  scope's earth pin. Clip it to a drive's neutral or bus and a current path lights red through the
  scope. Lift the earth and the whole case goes live. Swap in a differential probe and the danger
  goes.
- **The window round the reading (lesson 7).** A meter display and, beneath it, the honest window
  round its reading: a part that grows with the reading and a fixed part a few display steps wide.
  Drag the reading down the range and the fixed part takes over. Change the range and the window
  shrinks. Add more digits and it does not. Push the meter past its calibration date or out of its
  temperature range and the window goes dashed: no longer promised. A limit line shows when a pass
  can be claimed and when it cannot.

### Decisions taken for you (say if you want any changed)
- **Seven lessons, one per part of your scope, in your order.** The researcher would put the
  loading lesson first, because the physics-education papers find that students "fail to treat
  meters as circuit elements" and that this blocks the rest (notes 6.1, 8). I kept your order
  instead. Lesson 1 starts from AC circuits lesson 2's heater test, which you already have, so it is
  the warmest start. The loading idea is caught in lesson 2 and comes back in lessons 5 and 6, so it
  is not lost. Fluke's own notes also go waveform first, then the meter, then its limits (notes 2.1).
  If you want six lessons, lessons 3 and 4 are the pair to merge, as the notes suggest (notes 8). If
  you want eight, lesson 6 splits into the controls and the safe measurement on drives (notes 8).
- **Lesson 1 is built first, then the rest without a pause.** You approved the build, so the others
  follow without waiting. Try lesson 1 on your phone as soon as it lands; if something is wrong, the
  rest will be changed before they are built.
- **Steps lessons, with a little more explaining ("Partly", RUNBOOK section 0, item 3).** About 12
  screens each, SHOW then DO, ending on two or three mixed puzzles. SHOW screens may carry a short
  paragraph, at most about 90 words (your 21 Oct note on Motors lesson 1). The why of an instrument
  needs a sentence of meaning beside each picture, but the picture does the teaching. Every lesson
  has one picture you move, and it asks you to predict a reading before you take it (notes 6, last
  paragraph). Lesson 6 may run to 14 screens; it is the fullest.
- **A recall opener in every lesson, because an earlier course carries each one:** lesson 1 (AC
  circuits lesson 2, the half-cycle average 0.637 and rms 0.707 of a sine's peak), lesson 2 (AC
  circuits lesson 5, the reactance of 1 nF at 50 Hz: 3.18 MΩ, computed), lesson 3 (Transformers
  lesson 3, what a transformer gives on DC), lesson 4 (Electronics lesson 4, the red spike when a
  coil's switch opens), lesson 5 (AC circuits lesson 5, a capacitor's current when its voltage stops
  changing), lesson 6 (AC circuits lesson 1, the period of a 60 Hz wave: 16.7 ms, computed) and
  lesson 7 (Statistics for engineers lesson 2, Fluke's 100.0 V at ±(2% + 2): 97.8 V to 102.2 V). A
  right answer says "Still there" and carries on.
- **One idea runs through the whole course: every instrument has its own rule, and it is part of
  the circuit.** A reading is what the instrument's rule makes of the circuit with the instrument in
  it. Lesson 1's rule is how it turns a wave into one number. Lesson 2's is its resistance. Lesson
  3's is what its jaw senses. Lesson 4's is what it can survive. Lesson 5's is volts over
  microamps. Lesson 6's is the probe's divider and its earth. Lesson 7's is the window the maker
  promises. Every picture draws the rule beside the circuit, so you see why the number is what it
  is. Fluke puts the whole course in one line: "you can't measure something without changing it in
  some way" (notes 4.2.7).
- **Error sizes are computed from the wave on screen, never quoted as a single figure.** The sources
  disagree on how wrong an average-responding meter reads: "as much as 50 percent" low (Fluke, notes
  2.1), "up to 40% low or 10% high" (Fluke, notes 4.1.2), 32 percent low on a drive's supply (Fluke,
  notes 4.1.3) and about 30 percent high on a drive's output (EC&M, SECONDARY, notes 4.1.4). They
  disagree because the waves differ. So lesson 1 says that, quotes the four as examples, and works
  each number from the wave shown: a square reads 11% high, a triangle 3.8% low, and gulps a quarter
  of each half cycle wide read 44% low (all computed from rectified average × 1.11 against rms).
- **Rms is not taught again; what the meter does with it is.** AC circuits lesson 2 gave you rms as
  the heating value, 0.707 and 0.637 for a sine, the form factor 1.11, and that an analogue meter reads
  the average and is calibrated to show rms, assuming a sine. Lesson 1 starts there and adds what
  you lack (notes 5): the digital average-responding meter, crest factor (Fluke's "the ratio of the
  peak value to the rms value", notes 2.2), and why a true-rms meter has limits too (notes 2.3).
- **Thevenin is named once, never taught.** Lesson 2 teaches loading as two resistances in series
  sharing a voltage, with the meter's resistance as one of them (the notes' reading, notes 4.2). One
  line names "the resistance the circuit has as the meter sees it" as what Circuit analysis lesson 4
  calls the Thevenin resistance. Lesson 6 uses the same divider for the scope probe.
- **Statistics owns the basic accuracy sum; lesson 7 goes further.** Statistics for engineers lesson
  2 taught resolution, ±(% of reading + counts), random against systematic error, mean ± 2s ÷ √n and
  the rule that an interval over a limit shows neither a pass nor a fail. None of that is taught
  again. Lesson 7 adds what an instrument user needs on top: why the fixed digits dominate at the
  bottom of a range, choosing the range, why more digits are not more accuracy (Keysight, notes
  4.7.2), when a specification stops holding (Fluke's three pitfalls, notes 4.7.4), calibration and
  traceability (notes 4.7.5). The uncertainty budget and the conversion of a limit to a standard
  uncertainty stay out: Statistics left them out on purpose, and the conversion has no quote here
  (UNCONFIRMED, notes 4.7).
- **Calibration is taught as a point the sources state differently.** The Electrical Safety First
  guide says "BS 7671 does not require regular calibration of test instruments" (notes 3.26). A 2026
  buying guide quotes, in a regulation's words, that instruments "shall be calibrated periodically"
  with calibration "traceable to National Standards" (SECONDARY, notes 4.7.7). The second may come
  from the A4:2026 amendment, which the guide's issue may predate; that is UNCONFIRMED. At sea, the
  MCA says "Test equipment should be examined and calibrated regularly" (MGN 177, notes 3.29). So
  lesson 7 says the sources differ on what BS 7671 itself requires, and that the marine guidance is
  plain.
  Review of lesson 7 (6 Dec 2026): the BS 7671 point was left out of the lesson. It is a side issue
  there, the newer wording is SECONDARY and UNCONFIRMED against the A4:2026 text, and marking the
  lesson "contested" would replace its "simplified" label for a point that is not central. The lesson
  teaches traceability (Fluke) and the marine guidance to calibrate regularly (MGN 177) instead.
- **Ghost voltage is a capacitor divider, built from what you have.** The meter's input resistance
  and the coupling capacitance between a dead core and a live one share the voltage. AC circuits
  lesson 5's X_C does the sum: with an example 1 nF of coupling at 230 V, 50 Hz, an example 10 MΩ
  meter reads 219 V and an example 3 kΩ low-impedance input reads 0.22 V (computed, example values;
  no meter's input figures were quoted, notes 4.2). The cautions are Fluke's: ghost voltage "can
  confuse a technician as to whether a circuit is energized or not" (notes 4.2.1), and low-impedance
  tools "should only be used for testing power circuits" (notes 4.2.2). That a low-impedance input
  can trip an RCD or upset a control input is UNCONFIRMED (notes 4.2), so the lesson does not say it.
- **Clamps build on the CT, the toroid and the motor force.** Transformers lesson 8 built the CT and
  why its secondary is never opened. A clamp's jaw is that CT with your conductor as a one-turn
  primary: "The secondary coil has 1,000 turns which divides the measured current by 1,000" (Fluke,
  notes 2.9). Transformers lesson 3 shows why it reads no DC (notes 4.3.1). The Hall sensor is
  Vectors lesson 6's force on moving charge, met in a thin plate. How a Hall chip works has no quote
  in these notes, so that SHOW screen needs one at build time (gap). The leakage clamp is Insulated
  systems lesson 7's toroid round all the live conductors, where load currents cancel. That a clamp
  round both conductors reads zero is UNCONFIRMED in these notes (notes 4.3), but Insulated systems
  lesson 7 taught the cancelling with a source, so it is used as a check, not a cited claim. The
  Rogowski coil gets one card, because its error depends on where the conductor sits (Yokogawa,
  notes 4.3.3).
- **The category is taught as one idea: the energy behind a transient at that point.** Fluke puts
  the surprise plainly: "a CAT II 1000 V rated meter is not superior to a CAT III 600 V rated meter"
  (notes 2.4), because the test takes in "steady-state voltage, peak impulse transient voltage, and
  source" (notes 2.5). Higher categories sit "closer to the power source and require more
  protection" (Fluke catalogue, notes 2.31). No table from the standard goes in. The source
  impedance figures behind each category are UNCONFIRMED (notes 4.4), so the picture's energy bars
  are labelled "picture, not to scale" and carry no numbers. The standard is named as IEC 61010. The
  sources differ on which part holds the categories (61010-1 in Fluke's catalogue, 2-030 in a
  SECONDARY guide, notes 2.30, 2.31), so one footnote says so.
- **Which category a ship's board is, is left as a judgement, said plainly.** No public source
  found maps a vessel's switchboards onto the categories. The lesson teaches the rule (closer to the
  source, higher category) with Fluke's shore examples, such as "at least CAT III-600 V" at a 480 V
  feeder panel (notes 2.32). It uses marine examples only for the hazard: the MCA's accident where
  "The test meter in use was not rated for the voltage" (MGN 177, notes 3.30). It makes no claim
  about any boat.
- **GS38 is used, not taught again.** You hold it from your inspection and testing awards (notes
  2.4, 3.4): fused leads, short tips, two-pole detectors, proving the tester. Lesson 4 recalls it in
  one screen and goes beyond it into categories, the lead's own rating (Fluke, notes 2.7), the wrong
  range on a live circuit (NICEIC, notes 2.29; Transport Canada, notes 7.1) and proving the test
  circuit first (MGN 177, notes 3.31).
- **The insulation tester goes deeper, and stops at the trend.** You know IR testing at installation,
  its voltages and taking devices out (notes 3.4); HV Subsea Cable Testing taught IR over ten
  minutes, DAR and PI. Lesson 5 opens the box: a high-range ohmmeter "with a built-in dc generator"
  (Megger, notes 2.10), so megohms are test volts over a current of microamps; the charging current
  that dies away (AC circuits lesson 5's i = C dv/dt); the surface current that gives "a falsely low
  insulation resistance value" (Megger, notes 2.14); and the guard that removes it (notes 2.12).
  Timed readings, PI, DAR, temperature correction and trending belong to Maintenance and condition
  monitoring, and lesson 5 says so in one line.
- **The scope is taught as a measurement that changes the circuit, with its controls as the
  means.** Novices attend to "the oscilloscope itself" and make "little connection" to the circuit
  (SEFI, notes 6.7). So each control is shown by what it does to the picture of a real signal, and
  the probe is a divider that loads the circuit, lesson 2's idea again: "a 9-MΩ resistor in series
  with the scope's 1-MΩ input" (MIT seminar, notes 2.24). The second half is safety, where your
  mains habits mislead, because a passive probe's clip is earthed (Tektronix, notes 4.6.4). Bandwidth,
  sampling and aliasing get a sentence each at most: no definition was quoted (UNCONFIRMED, notes
  4.6). Keysight's five-times rule is used only as it is given, for capacitive loading (notes 2.23).
- **Drive voltages use the sources' rule, at your 440 V.** Tektronix says "the DC bus voltage in a
  480 Vac three-phase motor drive is typically around 680 Vdc" (notes 4.6.3), which is the peak of
  the line voltage (480 × √2 = 679 V, computed). By the same rule a 440 V drive's bus is about 622
  V (computed; AC circuits lesson 2 computed the same peak). Examples at 60 Hz follow AC circuits'
  choice for ships, and 50 Hz ashore, both as examples.
- **Examples are public, general marine and industrial equipment.** Drives, UPS units and battery
  chargers (EC&M, notes 7.3), a vessel's megger test (krmyacht, SECONDARY, notes 7.4), 440 V boards,
  24 V control circuits and battery cells. Nothing is said about how the Royal Navy or any boat does
  anything, no naval source was used, and the SMQ books on your Drive were not read (notes,
  preamble).
- **Process instrumentation, control loops and PLCs stay out.** You turned down Instrumentation
  and control on 3 Nov. The 4-20 mA loop, transmitters, PID and PLCs are not taught, and are named
  only where a sentence needs them, such as Fluke's "motor drives, PLC's, transmitters" in the list
  of things to disconnect before an insulation test (notes 4.5.3).
- **Colour as before.** Ink for circuits, waves, meters and controls. Amber for key terms. Teal for
  small labels (units, "CAT III", "×10", terminal letters L, E and G). Red only for warnings and
  mistakes: a meter beyond its crest factor, a ghost voltage read as live, a wrong range on a live
  bar, a meter that flashes over, a scope case gone live, a window that crosses a limit. Green only
  for finished.
- **Your intake answers** (`intake.json`): to understand measurement and test instruments and how to
  work with them; on the job and in everyday life; hands-on, with the why explained in full.

## 1. The overall topic
Every reading comes from an instrument with a rule of its own, and the instrument is part of the
circuit it measures. A multimeter on AC turns a wave into one number. An average-responding meter
flips the wave up, averages it and multiplies by 1.11, which is right only for a sine. A true-rms
meter works out the heating value of any wave, within its crest factor and bandwidth. So on a
drive's supply, a charger or a UPS, a cheap meter and a good one disagree, and the good one can
still disagree with the drive's own display. On a voltage range the meter is a large resistor
across the circuit, so on a high-resistance circuit it pulls the reading down. On a current range
it is a small resistor in series and drops a burden voltage. On a dead core beside a live one, its
high resistance lets a ghost voltage through capacitance, and a low-impedance setting loads it away.
A clamp meter is a current transformer whose primary is your conductor, so it reads AC only; a Hall
clamp reads the flux itself, so it reads DC too but needs zeroing; a leakage clamp round all the
live conductors reads what does not come back. Safe instruments are rated by category as well as
voltage, because what destroys a meter is a transient with energy behind it, and that energy depends
on how close you are to the source. An insulation tester makes its own DC voltage and measures a
tiny current; a dirty surface adds a current that makes the insulation look worse than it is, and
the guard terminal takes it away. An oscilloscope draws the wave against time with three settings,
volts per division, time per division and the trigger; its probe is a divider that loads the
circuit, and its ground clip is earthed, which is why floating and drive measurements need a
differential probe or an isolated scope. Last, a reading is a window, not a point: the maker
promises a percentage of reading plus some digits, only inside stated conditions, traceable through
calibration to national standards.

**It builds on:**
- **Your trade:** your EAL inspection and testing awards, with "the practical use of test
  equipment" (notes 3.4); BS 7671's rules that instruments meet BS EN 61557 and BS EN 61010 and are
  "of a category appropriate to the overvoltages likely to be encountered" (notes 3.25); IR test
  voltages, taking SPDs and devices out (notes 3.27, 3.28); safe isolation and GS38 (notes 2.25 to
  2.28). Your City & Guilds subsea cable testing and fault location.
- **AC circuits:** the turning coil and frequency (lesson 1); rms, 0.707, 0.637, the form factor
  1.11 and the analogue meter calibrated on a sine (lesson 2); the capacitor's current and X_C
  (lesson 5); impedance from meter readings (lesson 6); star and delta (lesson 10).
- **Electronics and power electronics:** the rectifier (lesson 2); the reservoir capacitor that
  draws current in short gulps near each peak (lesson 3); the coil's switch-off spike (lesson 4);
  the PWM inverter in a drive (lesson 7); harmonics, THD, a drive filter's leakage and why drives
  need Type B RCDs (lesson 8).
- **Transformers and magnetism:** changing flux makes a voltage and steady flux makes none (lesson
  3); N1 I1 = N2 I2 (lesson 4); the CT and its open secondary (lesson 8).
- **Insulated systems and earth faults:** capacitance to earth and the cable's charging current
  (lesson 3); the insulation monitor (lesson 5); the toroid round a circuit's conductors and
  injection with clamps (lesson 7).
- **HV Subsea Cable Testing:** the isolated core as a charged capacitor (lesson 1); four-wire
  measurement (lesson 2); IR over ten minutes, DAR and PI (lesson 3).
- **Statistics for engineers:** spread and the mean (lesson 1); resolution, ±(% + counts),
  systematic and random error, mean ± 2s ÷ √n, the overlap rule (lesson 2).
- **Vectors:** the force on a moving charge in a field (lesson 6). **Calculus fundamentals:** rms as
  square, mean, root (lesson 10, through AC circuits lesson 2).

**Not taught again:** rms and the form factor, X_C, harmonics and THD, PWM, the CT and its open
secondary, capacitance to earth, the insulation monitor, IR test voltages and devices out, DAR and
PI, GS38, safe isolation, resolution and the basic accuracy sum, the mean and its uncertainty. Each
is used with a one-line reminder, and only what is new is taught.

**Taught inline, because you have not met them** (notes 5): the average-responding meter and crest
factor; the meter's input and burden resistance as part of the circuit; ghost voltage as a
capacitor divider; how a clamp senses current (transformer action and the Hall effect); the idea of
a measurement category; why the guard terminal removes the surface path; scope controls, the probe
divider and a floating measurement; reading a specification against its conditions.

**Edges.** In: average-responding and true-rms meters, crest factor and bandwidth limits, drive
outputs; input resistance, loading, burden voltage, ghost voltage and low-impedance modes; CT, Hall,
leakage and Rogowski clamps and where they mislead; measurement categories, the lead's rating, fuses
and the wrong range; the insulation tester's generator and current, the charging current, the guard
terminal, test voltage choice with electronics present, the charge left behind; the scope's
vertical, horizontal and trigger systems, probe ratio and compensation, probe loading, floating
measurements with differential or isolated probes; accuracy specifications, range choice,
resolution, conditions, calibration and traceability, stating a result. Out: insulation resistance
trending, polarisation index, DAR, timed readings, temperature correction, thermography, vibration
and motor current analysis (Maintenance and condition monitoring, built alongside); Thevenin,
Norton and transients as circuit theory (Circuit analysis, built alongside); process instruments,
transducers, 4-20 mA loops, control loops and PLCs (turned down, 3 Nov); analogue meter movements,
bridges and transducers, which the university courses spend weeks on (notes 1.2); the BS 7671 tests
themselves and your multifunction tester's loop, RCD and continuity functions (your EAL awards);
VLF, TDR and LIRA (HV Subsea Cable Testing); power quality and spectrum analysers, earth testers and
non-contact detectors beyond a name.

## 2. The lessons, in the order they build
The order is your scope's, which follows Fluke's own path from the waveform to the meter to its
limits (notes 2.1), then Megger's order for the insulation tester (notes 2.2) and Tektronix's for
the scope (notes 2.3). The undergraduate courses put concepts and errors first (notes 1.5, 1.8);
here the accuracy lesson comes last, because by then you have met every way an instrument can
mislead and lesson 7 gives them one frame. The MCA's "Construction and operation of electrical
testing and measuring equipment" (MSN 1860, notes 3.1) is the line the whole course is built to.

| # | Lesson | What it teaches |
|---|---|---|
| 1 | What a meter really reads: average or true rms | Recall: a sine's half-cycle average and rms as fractions of its peak (AC circuits lesson 2: 0.637 and 0.707). "The vast majority of low-cost, portable meters are average responding. These instruments give correct readings for pure sine waves only" (Fluke, notes 2.1). Their rule: rectify, average, multiply by 1.11, the sine's form factor (computed, 0.707 ÷ 0.637), and "These scaling factors apply only to pure sine waves. The result will be misleading answers for every other type of signal" (Electronic Design, SECONDARY, notes 4.1.1). A true-rms meter squares, averages and roots, AC circuits lesson 2's heater test done inside the meter. Worked from the wave on screen: a square reads 11% high, a triangle 3.8% low, a rectifier's gulps (Electronics lesson 3) a quarter of each half cycle wide 44% low (all computed). The sources' figures, 50% low, 40% low or 10% high, 32% low on a drive's supply, about 30% high on its output (notes 2.1, 4.1.2 to 4.1.4), are shown as examples of how much the wave matters (decision above). Crest factor, inline: "the ratio of the peak value to the rms value. For a sine wave, the crest factor is 1.414" (Fluke, notes 2.2); the quarter-width gulps have 2.0 (computed). True rms has limits too: "correct readings for any wave shape within the instrument's crest factor and bandwidth specifications" (Fluke, notes 2.3). A drive's output: "A True RMS DMM reads the heating effect of the non-sinusoidal voltage applied to the motor, while the motor controller's output voltage reading only displays the rms value of the fundamental component" (Fluke, notes 4.1.5); "The causes of this discrepancy are bandwidth and shielding" (notes 4.1.6). For Electronics lesson 7's simplified two-level PWM from a bus Vdc, the whole wave's rms is Vdc whatever the modulation, while the fundamental's is 0.707 × m × Vdc: 0.57 Vdc at m = 0.8 (computed, ideal switching, unlimited bandwidth, labelled simplified). Neither meter is broken; they answer different questions. Where it is used: "variable-frequency drives (VFDs), uninterruptible power supply (UPS) systems, battery chargers, and any distribution system supplying significant electronic loads, requires the use of a "true-rms" meter" (EC&M, SECONDARY, notes 7.3); troubleshooting harmonics with meters and clamps (Fluke, notes 2.1). The low-pass setting some meters carry for drives is named, pending a quote (gap). |
| 2 | The meter is part of the circuit | Recall: X_C of 1 nF at 50 Hz (AC circuits lesson 5; 3.18 MΩ, computed). Students "fail to treat meters as circuit elements" (IOP, notes 6.1); to a teacher "an ammeter does not change the characteristics of a circuit; it is therefore an invisible component" (SAIP, notes 6.4). Loading: on a voltage range the meter's input resistance sits across the circuit, two resistances in series sharing the voltage (the notes' reading, notes 4.2). Example: two 1 MΩ resistors on 24 V give 12 V at the middle; a 10 MΩ meter reads 11.4 V; a 1 MΩ input, such as a scope on a ×1 probe, reads 8.0 V (computed, example values). The circuit's own resistance as the meter sees it, 0.5 MΩ here, is named as Circuit analysis lesson 4's Thevenin resistance and not taught. Burden: "A current meter should, ideally, have a zero voltage drop. In practice, the voltage drop ... is on the order of tens to hundreds of millivolts" (NIST, notes 4.2.4); "Burden voltage is the change in potential created when current flows through the shunt resistor of a DMM" (Keysight, notes 4.2.6); "insertion of the multimeter in the circuit changes the total circuit impedance and, therefore, the current to be measured" (NIST, notes 4.2.5). Example: a 2 V cell through 1 Ω should give 2.00 A; an example 0.1 Ω of shunt, fuse and leads gives 1.82 A and drops 0.18 V. On a 24 V circuit through 12 Ω the same meter costs under 1% (computed, example values). So burden matters most on low-voltage circuits. Ghost voltage: "stray or ghost voltage" appears "even with a high impedance multimeter" (Fluke, notes 4.2.3). It is a divider of the coupling capacitance and the meter: with an example 1 nF, 230 V, 50 Hz, a 10 MΩ meter reads 219 V and a 3 kΩ low-impedance input 0.22 V (computed, example values). "The main advantage of low impedance input test tools is that they are not susceptible to ghost voltage" (Fluke, notes 4.2.1), but "Low Z tools should only be used for testing power circuits or other circuits where low impedance will not negatively impact or alter circuit performance" (notes 4.2.2). A ghost is never proof of dead: you prove dead by your isolation procedure. Where it is used: a technician at a water plant "tracking down the stray voltage" round a drive with a low-impedance meter (Fluke, notes 4.2.9); ghost readings "in facilities or manufacturing plants" (Fluke, notes 4.2.3). One line: four-wire measurement (HV Subsea lesson 2) is how lead and contact resistance is kept out of a low-resistance reading. |
| 3 | Clamp meters: reading current through the jaw | Recall: what a transformer gives on steady DC (Transformers lesson 3: nothing). "The ability of clamp meters to measure large ac currents is based on simple transformer action" (Fluke, notes 2.8). The conductor is a one-turn primary and "The secondary coil has 1,000 turns which divides the measured current by 1,000" (notes 2.9): 400 A in the cable is 0.4 A in the winding (computed), Transformers lesson 4's N1 I1 = N2 I2. The meter's own burden closes that winding, so lesson 8's open-CT danger does not arise inside a healthy clamp (computed from Transformers lesson 8's rule). Because it works by changing flux, a CT clamp is for "constant frequency applications where ... DC components or transient phenomena are not of concern" (Yokogawa, notes 4.3.1). Hall clamps: "Hall Effect clamp meters can measure both ac and dc current up to the kilohertz (1000 Hz) range" (Fluke, notes 4.3.4), used "when convenience is important ... and high accuracy is not a concern (error =>1%)" (Yokogawa, notes 4.3.2). The Hall chip as Vectors lesson 6's force on moving charge, pending a quote (gap). "If measuring a DC current, don't forget to perform zero-adjustment" (Hioki, notes 4.3.5). Leakage clamps: they "deliver significantly better performance when measuring currents below 5 mA. Most clamp meters simply won't register such low currents" (Fluke, notes 4.3.6), and "the mating faces of the jaws ... are closed completely together without an air gap" (notes 4.3.7). Round all the live conductors, the load currents cancel and only what leaks to earth is left: Insulated systems lesson 7's toroid (the cancelling is UNCONFIRMED in these notes, used as a check). A leakage clamp sees a drive filter's capacitive current (Electronics lesson 8's 7.2 mA example), while "the insulation tester uses a dc voltage for testing, which does not take the capacitive effect into consideration" (Fluke, notes 4.3.8), so the two can disagree and both be right. Rogowski coils: "very sensitive to conductor position; this error alone can contribute up to 2% of total error" (Yokogawa, notes 4.3.3). On a distorted current, an average-responding clamp "reads low by 32 percent" (Fluke, notes 4.1.3), lesson 1 again. Where it is used: harmonics troubleshooting with current clamps (Fluke, notes 2.1); leakage measurement (Fluke, notes 4.3.6); clamping feeders to find an earth fault (Insulated systems lesson 7). |
| 4 | Safe instruments: the category, not just the volts | Recall: the red spike when a coil's switch opens (Electronics lesson 4). That is a switching transient, and supplies carry them. "A common misconception is that as long as you choose a multimeter with a high enough voltage rating, you're covered" (Fluke, notes 2.6). The category, inline: IEC 61010 "specifies categories of overvoltage based on the distance the piece of equipment is from the power source ... and the natural damping of transient energy that occurs in an electrical distribution system. Higher categories are closer to the power source and require more protection" (Fluke catalogue, notes 2.31). Why voltage alone is not enough: "a CAT III 1000 V meter offers superior protection to a CAT III 600 V rated meter, but a CAT II 1000 V rated meter is not superior to a CAT III 600 V rated meter" (Fluke, notes 2.4), "because in calculating the voltage-withstand ratings, IEC 61010-1 test procedures take into account steady-state voltage, peak impulse transient voltage, and source" (notes 2.5). The energy behind a transient falls with the cable between it and you, which is the "natural damping" above (no figures, decision above). Shore example: at a 480 V feeder panel "you need to use a meter that's at least CAT III-600 V rated. Meaning a CAT III-1000 V or CAT IV-600 V could also work" (Fluke, notes 2.32). The set is only as good as its weakest part: "Be sure that the test leads you use with the meter have an equal or greater CAT rating as well" (Fluke, notes 2.7); GS38's probes and leads "be marked with the rated installation category" (notes 2.25). GS38 recalled in one screen: tips, HBC fuses "usually not exceeding 500 mA" (notes 2.26, 2.27). The wrong setting: "an incorrect range setting could be selected inadvertently, allowing an excessive current to pass through the instrument and leads" (NICEIC, notes 2.29); a ship's crew member "attempting to measure voltage on an energized system while the multimeter ... was mistakenly set to the resistance" (Transport Canada, notes 7.1). On amps or ohms the meter is a near short across the bar (computed from lesson 2's shunt). The MCA's accident note: "The test meter in use was not rated for the voltage", "The testing circuit was not proved to be complete", and "Test instruments should be rated for the circuit under test" (MGN 177, notes 3.29 to 3.31). Dead where possible: "dead tests are often as effective as live measurements" (HSE, notes 2.28). Where it is used: BS 7671's "category appropriate to the overvoltages likely to be encountered" (notes 3.25); MGN 177's accidents at sea (notes 3.29 to 3.31). |
| 5 | Insulation testers: volts, microamps and the guard | Recall: a capacitor's current once its voltage stops changing (AC circuits lesson 5: zero). "The Megger insulation tester is essentially a high-range resistance meter (ohmmeter) with a built-in dc generator" (Megger, notes 2.10). So megohms are test volts over the current: 500 V across 1 MΩ drives 0.5 mA; across 200 MΩ, 2.5 µA (computed). The tester "Must be capable of delivering a current of 1 mA at the minimum allowable resistance level" (TLC, SECONDARY, notes 4.5.1). At switch-on a long cable is a capacitor (HV Subsea lesson 1, Insulated systems lesson 3), so a charging current flows first and dies away as the voltage settles (computed from i = C dv/dt): the reading climbs in the first seconds. Why it climbs further over minutes is DAR and PI, taught in HV Subsea lesson 3 and trended in Maintenance and condition monitoring. The surface path: the current measured "includes surface leakage, which can be reduced or eliminated by the use of the guard terminal" (Megger, notes 2.12); without it "The instrument measures the combined current and will therefore provide a falsely low insulation resistance value" (Megger, notes 2.14), and "it's universally accepted that it's essential to use a test set with a guard terminal" for dependable results (notes 2.13). Example: 500 MΩ through the insulation and 50 MΩ across a dirty surface read 45 MΩ unguarded and 500 MΩ guarded (computed, example values). Test voltage: "250 V for extra-low voltage circuits 500 V for other circuits supplied at up to 500 V 1000 V for circuits rated between 500 V and 1000 V" (TLC, SECONDARY, notes 4.5.2), which you know from BS 7671 (notes 3.27); for small craft "limited to twice the rated voltage of the equipment" below 230 V (Marine Notice 18/2023, notes 4.5.5). Electronics: "Disconnect any electronic devices like motor drives, PLC's, transmitters, etc. ... Electronics can be damaged by applying higher than normal voltage" (Fluke, notes 4.5.3); "Irreparable damage can be done to voltage sensitive items of equipment by megger testing" (Marine Notice, notes 4.5.4); a device left in also distorts the reading (notes 7.4). After the test: "Long cables and capacitive equipment can hold a dangerous charge after the test" (krmyacht, SECONDARY, notes 4.5.7): 0.5 µF charged to 500 V holds 250 µC (computed, example cable). Where it is used: "Disconnect sensitive equipment such as electronics, drives, chargers, surge protection and control modules" before a megger test on a vessel (krmyacht, SECONDARY, notes 7.4); "The precautions while carrying out insulation test on equipment incorporated with electronic circuit and devices" (MSN 1860, notes 3.2). |
| 6 | Oscilloscopes: seeing the wave, safely | Recall: the period of a 60 Hz wave (AC circuits lesson 1; 16.7 ms, computed). "A basic oscilloscope consists of three different systems – the vertical system, horizontal system, and trigger system" (Tektronix, notes 4.6.1). Volts per division: "If the volts/div setting is 5 volts, then each of the eight vertical divisions represents 5 volts and the entire screen can display 40 volts from bottom to top" (Tektronix, notes 2.18). Time per division sets "the amount of time per division represented horizontally across the screen", and "Use the trigger level to stabilize a repeating signal, or to trigger on a single event" (notes 2.17). Example: a 24 V AC control supply peaks at 33.9 V (computed) and spans 6.8 divisions at 10 V/div. The probe: "You must divide the volts/div scale by the attenuation factor of the probe if the oscilloscope does not do it for you" (Tektronix, notes 2.19). A ×10 probe is "a 9-MΩ resistor in series with the scope's 1-MΩ input termination" (MIT, notes 2.24): lesson 2's 8.0 V reading becomes 11.4 V, because the scope now loads the circuit with 10 MΩ (computed). "when you connect a probe to a circuit, the probe becomes part of that circuit" (Keysight, notes 2.22); "choose a probe with at least five times the bandwidth of your signal" (notes 2.23); compensate it "every time you set up your oscilloscope" (Tektronix, notes 2.20). Every reading is between two points: "all voltage measurements are differential" (Tektronix, notes 4.6.5). The passive probe's other point is the scope's earth: "Ground-referenced passive probes should not be used to measure phase-to-neutral voltages ... causing significant currents to flow through the probe and oscilloscope earth ground. This is dangerous" (Tektronix, notes 4.6.4); "line powered scopes with passive single ended probes offer no safe means" on floating points (notes 4.6.2). Never lift the earth: "It can be tempting to take the direct approach and disconnect the ground lead at the mains plug" (Pico, notes 4.6.6), but floating a scope "presents a danger to the operator because of high voltage shock hazard on the entire scope" (Tektronix, notes 2.21). The safe routes, differential probe, isolated channels or a battery scope (the notes' reading, notes 4.6; quote at build). On an insulated supply the clip is an earth (my reading, from notes 4.6.4 and Insulated systems lesson 1). Drives: a 480 V drive's bus is "around 680 Vdc" (notes 4.6.3), so a 440 V drive's is about 622 V (computed). Where it is used: drive measurements (Tektronix, notes 4.6.3, 4.6.4); scopes in the measurement syllabus (NPTEL, notes 1.6); "Construction and operation of electrical testing and measuring equipment" (MSN 1860, notes 3.1). |
| 7 | How far to trust the number | Recall: Fluke's 100.0 V at ±(2% + 2) (Statistics for engineers lesson 2: 97.8 V to 102.2 V). The form, "±(percent of reading + number of digits)" (NIST, notes 4.7.1), is not taught again. What is new: the digits part is fixed, so it dominates low on a range. Example ±(0.5% + 2) at 0.1 V resolution: ±2.4 V at 440.0 V (0.55%), ±0.32 V at 24.0 V (1.3%), ±0.21 V at 2.0 V (10.5%); the same 2.000 V on a 6.000 V range is ±0.012 V (computed, example spec). So pick the lowest range that holds the reading. "Using only the percent of reading as a shortcut" is Fluke's first pitfall; the others are specs applied to meters "that fall outside of their calibration cycle" and use "outside its temperature range without de-rating" (notes 4.7.4). Resolution is not accuracy: "A meter's resolution represents the ability to see small changes" (Fluke, notes 4.7.6), but "If the accuracy is worse than the measurement resolution, the resolution has no effect on the accuracy" (Keysight, notes 4.7.2), and "The last two digits of the measured value include the error" (notes 4.7.3). An AC spec also holds only within its crest factor and bandwidth (lesson 1, notes 2.3). Calibration: "Traceability is the path from your DMM back to national standards" (Fluke, notes 4.7.5); what BS 7671 requires is stated differently by the sources (decision above, notes 3.26, 4.7.7); MGN 177 says calibrate regularly (notes 3.29). Stating it honestly: a reading and its window together. Example: 1.05 MΩ on an insulation tester at an example ±(5% + 3 digits), 0.01 MΩ steps, is 0.97 to 1.13 MΩ (computed), over BS 7671's 1 MΩ at 250 V (IET, notes 3.28), so Statistics lesson 2's overlap rule says a pass is not shown. With repeats, the cautious way adds the window to Statistics' ± 2s ÷ √n (computed; the uncertainty budget stays out, decision above). A single reading is not the true value: many students see "the ideal outcome of a single measurement" as exact (Allie et al, notes 4.7.8), the "point paradigm" (notes 4.7.9) against the "set paradigm" of mean and spread (notes 4.7.10). Where it is used: "The use of measuring and calibrating instruments" (MSN 1860, notes 3.3); "Test equipment should be examined and calibrated regularly" (MGN 177, notes 3.29). The last screens are a mixed set from the whole course. |

## 3. Can it be taught mostly visually, through interaction?
**Partly** (RUNBOOK section 0, item 3). Every lesson is a steps lesson of about 12 screens (lesson 6
up to 14), SHOW then DO, ending on two or three mixed puzzles. SHOW screens can carry a short
paragraph where the idea needs words, at most about 90 words: why the meter's rule only fits a
sine, why the meter is a resistor, why a category beats a voltage, why the guard works, why the
scope's clip is earthed. Each lesson has one main picture you move with your finger, chosen because
it shows the cause, not just the answer. The research supports two choices for all seven. Put the
meter on screen as a component whose own rule you can see and change, because students "fail to
treat meters as circuit elements" and "standard textbooks or traditional lab manuals" do not fix it
(IOP, notes 6.1, 6.2), and textbook drawings "may even reinforce the belief that the experimental
circuit in the lab will behave exactly like the model circuit" (notes 6.3). And predict before you
play: such beliefs are "difficult to correct through conventional lectures" and "often unrecognized
by students themselves" (KPEJ, notes 6.8), and one study cut AC misconceptions "through
PhET-assisted learning" (notes 6.9). Every step has a `still` or `read` for the read-through and
your Book.

- **Lesson 1, two meters, one wave.** Top, one wave over two cycles, with a wave picker: sine,
  triangle, square, rectifier gulps, drive PWM. For gulps, a width slider sets how much of each half
  cycle carries current. Below, two meters side by side. The average-responding one shows its rule
  as three small panels: the wave flipped up, a level line at its average, then "× 1.11". The
  true-rms one shows the wave squared (AC circuits lesson 2's power wave, in the same ink), its
  average, then the root. Both displays read live, with the gap between them as a percentage. A
  crest factor readout sits under the wave, peak ÷ rms. The true-rms meter carries an example crest
  factor limit, labelled as an example; past it, its display gets a red "beyond spec" flag. In PWM
  mode a modulation slider moves the wave's pulses, and three readouts appear: "heats" (the whole
  wave's rms), "turns the motor" (the fundamental, what the drive shows) and "cheap meter". *Why:*
  the cause is the meter's rule, so the rule is drawn, not described. RMS "values, which are not
  understood as average values and are confused with instantaneous values" (IOP 2016, notes 6.6), so
  the two pipelines put average and rms side by side on the same wave. The gulps slider makes the
  sources' disagreement (notes 4.1) into one number you move, and the PWM mode shows Fluke's
  "heating effect" against "the fundamental component" (notes 4.1.5) as two honest answers.
- **Lesson 2, the meter as a resistor.** The meter is a box with a visible resistor inside and a
  size slider, from an example 3 kΩ low-impedance setting through 1 MΩ to 10 MΩ. Three hook-ups on a
  switch. Across: a 24 V supply with two 1 MΩ resistors, the meter across the lower one; a pair of
  bars shows how the voltage is shared, and the reading sags as you shrink the meter. In series: a
  2 V cell or a 24 V supply with a load, and the meter's shunt drawn as a small resistor; a burden
  voltage bar appears across it and the current readout drops, a lot on 2 V, hardly at all on 24 V.
  Ghost: a dead core and a live core in one cable, a coupling capacitor between them with a length
  slider, and the meter from the dead core to earth. High-resistance, the meter takes most of the
  voltage and reads a ghost in red with "not proof of live, not proof of dead". Low-impedance, the
  capacitor takes it all and the reading falls to almost nothing. *Why:* the meter as "an invisible
  component" (SAIP, notes 6.4) is the misconception, and only 24% of learners gave an acceptable
  account (notes 6.5), so the meter is made visible and resizable. One picture with three hook-ups
  shows that loading, burden and ghost voltage are one cause: the meter's resistance shares the
  circuit. The notes' own reading asks for exactly this slider (notes 4.2, 6).
- **Lesson 3, inside the jaw.** A conductor through a clamp's jaw, the jaw's iron drawn as a ring
  with the flux inside it. A sensor switch: a 1,000-turn winding round the ring, or a Hall chip in a
  small gap. A current picker: AC sine, DC, DC with ripple, a drive's distorted current. The flux
  ring breathes with the current. With the winding, a secondary current readout follows only the
  changes, and on DC it reads zero while the flux sits still and strong. With the Hall chip, the
  readout follows the flux itself; a drift offset creeps in until you tap "zero". Toggles: open an
  air gap in the jaw, put the neutral through the jaw beside the line (two flux rings, opposite ways,
  cancelling), and switch to a leakage clamp round all the conductors of a drive with a filter. A
  last card swaps in a Rogowski coil and lets you drag the conductor off centre. *Why:* the flux is
  what every clamp senses, so drawing it shows why each one misleads: no change, no reading (notes
  4.3.1); a Hall offset until zeroed (notes 4.3.5); a gap that lets flux escape (notes 4.3.7);
  opposite currents that cancel (Insulated systems lesson 7). It builds on Transformers' changing
  flux rather than handing you rules.
- **Lesson 4, the transient and the rating.** A supply drawn left to right: source, main board,
  distribution board, sub-circuit, socket outlet. The zones are tinted by category, IV to II, with
  teal labels. Drag a meter along it. A "transient" button fires a spike at the source end, and it
  shrinks as it travels, with an energy bar that falls past each stretch of cable, labelled "picture,
  not to scale". A rating panel lets you pick the meter (CAT II 1000 V, CAT III 600 V, CAT IV 600 V)
  and the leads (CAT II or CAT III). Where the energy is more than the weakest part can take, the
  meter flashes over in red. A second card: a meter on a live bar, with a dial set to volts, amps or
  ohms. On amps or ohms the meter is a near short, the fault current climbs, and the fuse in the
  meter or lead clears it, unless the fuse is missing, when the card goes red. *Why:* the voltage
  figure says what the meter stands steadily, and the category says what it survives at that
  point. Fluke's "CAT II 1000 V ... is not superior to a CAT III 600 V" (notes 2.4) only makes sense
  when you can see two different things being tested (notes 2.5). The weakest-part rule is Fluke's
  (notes 2.7). The wrong-range card is the Transport Canada accident (notes 7.1), shown, not told.
- **Lesson 5, three terminals.** A cable end at a terminal board, with the insulation drawn round
  the core and a dirty film across the board to the metal frame. The tester has three terminals:
  line, earth, guard. Sliders: the test voltage (250, 500, 1000 V), the insulation's own
  resistance, and the dirt. Press "test". Three current arrows: a charging current that starts big
  and dies away over the first seconds, a steady current through the insulation, and a surface
  current across the dirt. The reading climbs as the charging current dies, then settles. Without
  the guard connected, the surface current goes through the meter and the reading settles low. Tap
  the guard onto a bare band round the insulation and the surface current turns round the meter;
  the reading rises to the insulation's own value. A "drive left connected" switch puts an
  electronic device across the circuit; at the higher voltage it is marked damaged in red, and its
  path drags the reading down. Release "test" and a voltage bar shows the charge left on the cable,
  until "discharge" drains it. *Why:* the guard is where this course adds something to what you
  know (notes 4.5): Megger's "falsely low" (notes 2.14) is the surface arrow running through the
  meter, and the fix is the arrow turning round it. Volts over microamps (notes 2.10) makes the
  reading a sum you can check. The left-in device and the charge left behind are the two hazards
  the sources name (notes 4.5.3, 4.5.7).
- **Lesson 6, the screen and the clip.** Card one: a scope screen with eight vertical divisions, a
  volts-per-division knob, a time-per-division knob, a trigger level line you drag, and a probe
  switch on the probe and a matching setting in the scope. The signal is a 24 V AC control supply.
  Turn the knobs and the wave grows, shrinks, crowds or spreads. Drag the trigger level outside the
  wave and the trace smears into overlapping copies; bring it back and it stands still. Set the
  probe to ×10 and leave the scope at ×1, and the readout is ten times too small in red. A small
  inset shows the probe as 9 MΩ over 1 MΩ, and a compensation square on the scope's calibrator that
  you trim until its corners are square. Card two: the earth. The scope's mains plug, its earth pin
  wired through the case to the probe's ground clip, drawn in one line. Clip onto a drive's neutral
  or its DC bus and a current path lights red through the clip and the scope's earth. Lift the earth
  at the plug and the whole case turns red. Swap to a differential probe and both points float with
  the circuit; the 622 V bus reads safely. *Why:* novices look at the scope, not the circuit (notes
  6.7), so every knob changes a picture of a real signal and the circuit stays on screen. Tektronix's
  warning about ground-referenced probes (notes 4.6.4) is the red path, and its "danger to the
  operator" from floating a scope (notes 2.21) is the red case. The inset ties the probe back to
  lesson 2's loading (notes 2.22, 2.24).
- **Lesson 7, the window round the reading.** A meter display, a range selector and a spec card,
  ±(a% + n digits). Under the display, a number line with the reading as a dot and its window drawn
  as two parts in different ink weights: the percentage part, which grows with the reading, and the
  digits part, a fixed number of display steps. Drag the reading down the range and the digits part
  takes over the window; switch to a lower range and the window shrinks. A "more digits" switch adds
  a decimal place and the window does not move. A conditions strip, "within calibration" and "within
  temperature", can be switched off; the window goes dashed and a note says the maker no longer
  promises it. A limit line, an IR minimum or a voltage band, sits on the number line: clear of the
  window, a pass is shown; crossed, neither pass nor fail is shown, in red. A "repeat" button drops
  Statistics' beads under the dot, so the window and the scatter can be seen together. *Why:* the
  point paradigm (notes 4.7.9) is the idea that the dot is the answer, so the window is always drawn
  round it. Fluke's three pitfalls (notes 4.7.4) are three switches. Keysight's "resolution has no
  effect on the accuracy" (notes 4.7.2) is the "more digits" switch. The beads reuse Statistics'
  data language, so it reads as the same idea carried on.

## 4. What else
- **Benchmark (notes 1, 2).**
  - **Brilliant:** no course on electrical measurement was found (UNCONFIRMED as an absence, notes
    1.1). Its Circuits course is "31 Lessons 394 Exercises" (notes 1.1), with one lesson, Measuring
    Voltage, in level 3 (notes 1.2), and it "assumes no prior knowledge" (notes 1.4). Whether that
    lesson treats the meter as ideal was not read (notes 1.1). So Brilliant is a model for shape
    (small steps, a review at each level) and not for content.
  - **NPTEL's Measurement and Instrumentation:** 12 weeks, from "Measurement uncertainty * Loading
    effect" in week 1 (notes 1.5) to "Digital meters * Analog and Digital oscilloscopes" in week 11
    (notes 1.6), with weeks 2 to 6 on analogue meters (notes 1.2). A university unit list puts
    "errors in measurement" first (notes 1.8) and true rms inside a long unit (notes 1.9).
  - **Kuphaldt's Lessons in Electric Circuits:** meters after series, parallel and dividers, with
    "Voltmeter impact on measured circuit" and "Ammeter impact on measured circuit" (notes 1.11,
    1.13, 1.14), the same idea as lesson 2.
  - **The makers' own teaching:** Fluke goes waveform, meter, limits, with the category note
    starting from a misconception (notes 2.1); Megger goes generator, currents, guard, voltage,
    then trending (notes 2.2); Tektronix goes three systems, volts per division, probes,
    compensation, floating (notes 2.3); Keysight puts probe loading next (notes 2.3).

  What they lack that you need: no public course is aimed at an electrician who already holds
  inspection and testing (notes 1.2). The university courses spend their time on analogue
  movements, bridges and transducers; the makers' notes each cover one instrument. This course
  starts from the digital meter and scope in your hand, joins the makers' notes into one idea (the
  instrument's rule, in the circuit), and adds the scope's safety on drives, where your mains habits
  mislead (notes 2.3).
- **His aim (notes 3).** You have no syllabus for the Navy courses ahead, so the course is planned
  against public standards and marine syllabi, and where that is a guess it says so.
  - **STCW Table A-III/6** has the function "Maintenance and repair at the operational level" (notes
    3.11). The USCG's assessment guideline asks to "Demonstrate an understanding of testing and
    measuring equipment. Operate test and measuring equipment in accordance with mfg. manuals and
    safety procedures" (notes 3.12).
  - **MCA ETO syllabus (MSN 1860):** "Construction and operation of electrical testing and measuring
    equipment" (notes 3.1), the line the course is built to; "The precautions while carrying out
    insulation test on equipment incorporated with electronic circuit and devices" (notes 3.2,
    lesson 5); "The use of measuring and calibrating instruments" (notes 3.3, lesson 7). Its
    "Polarisation Index test for HV transformers" and "Trending HV IR tests" (notes 3.6) goes to the next
    course. Amendment 1's syllabus lines were not seen (UNCONFIRMED, notes 3.1). MIN 654 (April
    2026) carries "Selection and use of hand tools, measuring instruments, and testing equipment"
    (notes 3.9).
  - **Public apprenticeship standards:** the level 2 maritime mechanical and electrical mechanic's
    "Correct selection and use of electrical and mechanical hand tools and test equipment" on "ships
    and submarines" (ST0276, notes 3.17, 3.18); the level 3 maritime electrical fitter's "Use a range
    of testing and measuring equipment to carry out the task and to aid in fault diagnosis" (ST1403,
    notes 3.19), a standard still in development (notes 3.3); the engineering technician's
    maritime electrical fitter option, "undertake testing, inspection and diagnostic activities"
    (ST0457, notes 3.22, 3.23). None names an instrument.
  - **Pearson BTEC Higher Nationals:** unit 4019's four outcomes have no measurement outcome (notes
    3.14). Unit 4016 is Instrumentation and Control Systems, process instrumentation you turned
    down, and was not read (UNCONFIRMED, notes 3.15).
  - **My guess:** your Level 3 marine engineering course and the leading rate qualifications will
    ask you to select and use test equipment and expect you to do it safely. This course gives the
    principle under that line: how each instrument makes its number, how far to trust it, and when
    it can hurt you. That this is the right depth is a guess from the public standards (notes 3.3).
- **Starting point (notes 3.4, 5).** Nothing below is taught again; each is used with a one-line
  reminder.

  | Idea | Earlier lesson | Used here |
  |---|---|---|
  | Practical use of test equipment; BS 7671 tests; IR voltages; devices out; GS38; safe isolation | Your EAL inspection and testing awards | Lessons 4 and 5 move fast over them |
  | Instruments to BS EN 61557 and 61010, of a suitable category | BS 7671, your Design and verification | Lesson 4's starting point |
  | The turning coil, frequency and period | AC circuits 1 | Lesson 6's recall and time per division |
  | Rms as heating, 0.707, 0.637, form factor 1.11; the analogue meter calibrated on a sine | AC circuits 2; Calculus fundamentals 10 | Lesson 1's recall and both meters' rules |
  | i = C dv/dt; X_C | AC circuits 5 | Lesson 2's ghost voltage; lesson 5's charging current |
  | Impedance from meter readings | AC circuits 6 | Lesson 2's meters as parts of the circuit |
  | Rectifier gulps; the reservoir capacitor | Electronics 2, 3 | Lesson 1's high crest factor wave |
  | The coil's switch-off spike | Electronics 4 | Lesson 4's recall: a transient |
  | PWM from an H-bridge | Electronics 7 | Lesson 1's drive mode; lesson 6's drive |
  | Harmonics, THD; a drive filter's leakage, 7.2 mA example | Electronics 8 | Lessons 1 and 3 |
  | No voltage from steady flux; N1 I1 = N2 I2; the CT and its open secondary | Transformers 3, 4, 8 | Lesson 3's clamp |
  | The force on a moving charge in a field | Vectors 6 | Lesson 3's Hall chip |
  | Capacitance to earth; the cable's charge | Insulated systems 3 | Lesson 2's ghost; lesson 5's charging |
  | The toroid round a circuit; clamping feeders | Insulated systems 7 | Lesson 3's leakage clamp |
  | The charged core; four-wire; IR over time, DAR and PI | HV Subsea Cable Testing 1, 2, 3 | Lesson 5; lesson 2's one line |
  | Resolution; ±(% + counts); systematic and random; mean ± 2s ÷ √n; the overlap rule | Statistics for engineers 1, 2 | Lesson 7, built on, not repeated |
  | Thevenin resistance | Circuit analysis 4 (built alongside) | Named in lesson 2, not taught |

- **Where it is used (each cited before a lesson uses it).** Public, general marine and industrial
  equipment only; nothing about any naval vessel (notes 7).
  - **True rms (1):** "variable-frequency drives (VFDs), uninterruptible power supply (UPS) systems,
    battery chargers" (EC&M, SECONDARY, notes 7.3); a drive's branch circuit, where an
    average-responding clamp "reads low by 32 percent" (Fluke, notes 4.1.3); a drive's output (Fluke,
    notes 4.1.5).
  - **Loading and ghosts (2):** ghost voltage "in facilities or manufacturing plants" (Fluke, notes
    4.2.3); a drive at a water plant traced with a low-impedance meter (Fluke, notes 4.2.9); burden
    on hand-held meters (NIST, notes 4.2.4).
  - **Clamps (3):** harmonics troubleshooting with current clamps (Fluke, notes 2.1); leakage below
    5 mA (Fluke, notes 4.3.6); finding an earth fault on an insulated board (Insulated systems
    lesson 7).
  - **Categories (4):** BS 7671's category rule (ESF, notes 3.25); the MCA's accidents at sea (MGN
    177, notes 3.29 to 3.31); a crew member on the resistance range (Transport Canada, notes 7.1).
  - **Insulation testers (5):** a vessel's megger test with electronics out (krmyacht, SECONDARY,
    notes 7.4); small craft (Marine Notice 18/2023, notes 4.5.4, 4.5.5); MSN 1860's precautions
    (notes 3.2).
  - **Scopes (6):** 480 V drives and their bus (Tektronix, notes 4.6.3, 4.6.4); construction and
    operation of measuring equipment (MSN 1860, notes 3.1).
  - **Accuracy (7):** "The use of measuring and calibrating instruments" (MSN 1860, notes 3.3);
    calibrate regularly (MGN 177, notes 3.29).
- **The mistakes to catch, each with a DO screen and its own hint.** Each is marked with how strong
  its source is.
  - **Lesson 1, rms is an average or a peak:** "not understood as average values and are confused
    with instantaneous values" (IOP 2016, notes 6.6). A research finding. A DO screen: which of
    three numbers on the same wave is its heating value?
  - **Lesson 1, any meter reads any AC:** average-responding meters "give correct readings for pure
    sine waves only" (Fluke, notes 2.1; Electronic Design, notes 4.1.1). A maker's statement. A DO
    screen: a charger's gulpy current on a cheap meter; high, low or right?
  - **Lesson 1, a true-rms meter is always right:** "within the instrument's crest factor and
    bandwidth specifications" (Fluke, notes 2.3). A maker's limit. A DO screen with a crest factor
    beyond the example limit.
  - **Lesson 1, the meter and the drive disagree, so one is broken:** "reads the heating effect"
    against "the fundamental component" (Fluke, notes 4.1.5). A maker's explanation. A DO screen:
    which number would you use for the motor's heating, and which for its speed?
  - **Lesson 2, the meter does not change the circuit:** "students fail to treat meters as circuit
    elements" (IOP, notes 6.1); the ammeter as "an invisible component" (SAIP, notes 6.4), with
    "Only 24% presented scientifically acceptable responses" (notes 6.5). A research finding. A DO
    screen: predict the reading of a 1 MΩ input across the divider.
  - **Lesson 2, an ammeter costs nothing:** NIST's "tens to hundreds of millivolts" (notes 4.2.4)
    and "changes the total circuit impedance" (notes 4.2.5). A standards body's finding. A DO screen
    on the 2 V cell.
  - **Lesson 2, a reading on a dead cable means it is live:** ghost voltage "can confuse a
    technician as to whether a circuit is energized or not" (Fluke, notes 4.2.1). A maker's caution.
    A DO screen: 219 V on a high-impedance meter, near zero on low impedance; what is it?
  - **Lesson 2, low impedance is safe everywhere:** "should only be used for testing power circuits"
    (Fluke, notes 4.2.2). A maker's caution. A DO screen: a sensitive electronic input and a meter
    on low impedance.
  - **Lesson 3, a clamp reads DC:** CT clamps are for cases where "DC components ... are not of
    concern" (Yokogawa, notes 4.3.1). A maker's statement. A DO screen: a battery charger's DC
    output through a CT clamp.
  - **Lesson 3, a Hall clamp needs no zero:** "don't forget to perform zero-adjustment" (Hioki,
    notes 4.3.5). A maker's instruction. A DO screen: a Hall clamp reads 3 A with nothing in the jaw.
  - **Lesson 3, any clamp reads milliamps:** "Most clamp meters simply won't register such low
    currents" (Fluke, notes 4.3.6). A maker's statement. A DO screen: pick the clamp for a 2 mA leak.
  - **Lesson 3, the jaw gap does not matter:** "closed completely together without an air gap"
    (Fluke, notes 4.3.7). A maker's instruction. A DO screen with a jaw not fully closed.
  - **Lesson 3, the leakage clamp and the insulation tester must agree:** "the insulation tester
    uses a dc voltage ... which does not take the capacitive effect into consideration" (Fluke, notes
    4.3.8). A maker's explanation. A DO screen on a drive with a filter.
  - **Lesson 3, a clamp round the whole cable reads the load:** UNCONFIRMED in these notes (notes
    4.3), taught in Insulated systems lesson 7. A check, not a cited mistake.
  - **Lesson 4, a high enough voltage rating is enough:** "A common misconception" (Fluke, notes
    2.6). A maker's named misconception. A DO screen: CAT II 1000 V or CAT III 600 V at a
    distribution board?
  - **Lesson 4, the leads do not matter if the meter is rated:** "an equal or greater CAT rating"
    (Fluke, notes 2.7). A maker's rule. A DO screen: a CAT IV meter with CAT II leads.
  - **Lesson 4, the wrong range:** NICEIC (notes 2.29); Transport Canada's accident (notes 7.1). A
    real accident. A DO screen: the dial is on ohms and the probes go on a live bar; what stops the
    current?
  - **Lesson 4, skipping the proving step:** "The testing circuit was not proved to be complete"
    (MGN 177, notes 3.31). A real accident. A put-in-order DO screen.
  - **Lesson 5, a dirty surface is the insulation:** "a falsely low insulation resistance value"
    (Megger, notes 2.14). A maker's statement. A DO screen: 45 MΩ unguarded, 500 MΩ guarded; which
    is the insulation?
  - **Lesson 5, leave the electronics in:** "Electronics can be damaged" (Fluke, notes 4.5.3);
    "Irreparable damage" (Marine Notice, notes 4.5.4). A maker's and a regulator's caution. A DO
    screen: what comes out before a 500 V test on a drive's feeder?
  - **Lesson 5, the cable is safe when the test ends:** "can hold a dangerous charge after the test"
    (krmyacht, SECONDARY, notes 4.5.7). A caution. A DO screen: the test is done; what next?
  - **Lesson 5, the first second's reading is the answer:** computed from the charging current. A
    check, not a cited mistake.
  - **Lesson 6, the scope, not the circuit:** "the oscilloscope itself was the focus of attention"
    (SEFI, notes 6.7). A research finding. Every DO screen asks about the circuit, not the knob.
  - **Lesson 6, forgetting the probe ratio:** "You must divide the volts/div scale by the
    attenuation factor of the probe" (Tektronix, notes 2.19). A maker's instruction. A DO screen
    with a ×10 probe and the scope set to ×1.
  - **Lesson 6, the probe does not load:** "the probe becomes part of that circuit" (Keysight, notes
    2.22). A maker's statement. A DO screen: lesson 2's divider on ×1 and ×10.
  - **Lesson 6, the ground clip goes anywhere:** "Ground-referenced passive probes should not be
    used to measure phase-to-neutral voltages" (Tektronix, notes 4.6.4). A maker's warning. A DO
    screen on a drive.
  - **Lesson 6, lifting the earth to float the scope:** "It can be tempting" (Pico, notes 4.6.6);
    "danger to the operator" (Tektronix, notes 2.21). A maker's warning. A DO screen: pick the safe
    way to see a floating waveform.
  - **Lesson 6, skipping compensation:** "A poorly adjusted probe can make your measurements less
    accurate" (Tektronix, notes 2.20). A maker's instruction. A DO screen: a calibrator square with
    rounded corners.
  - **Lesson 7, more digits, more accuracy:** "the resolution has no effect on the accuracy"
    (Keysight, notes 4.7.2). A maker's statement. A DO screen: two meters, one showing an extra digit.
  - **Lesson 7, the percentage only:** Fluke's first pitfall (notes 4.7.4). A maker's named pitfall.
    A DO screen at 2.0 V on a 600.0 V range.
  - **Lesson 7, the spec holds anywhere:** Fluke's second and third pitfalls (notes 4.7.4). A
    maker's named pitfall. A DO screen: a meter two years past calibration in a hot machinery space.
  - **Lesson 7, one reading is the true value:** the point paradigm (notes 4.7.8, 4.7.9). A research
    finding. A DO screen: 1.05 MΩ against a 1 MΩ minimum.
- **Size and cost.** 7 lessons of about 12 screens (lesson 6 up to 14) on the agreed settings
  (CLAUDE.md).
  - AC circuits measured about 1.09M a lesson all in, and Transformers was estimated at 1.1M to 1.3M.
    The pictures here are of the same kind (waves, linked circuits and readouts), so I estimate about
    1.1M to 1.3M a lesson.
  - That is about 7.7M to 9.1M for the course, plus about 0.3M for the plan. The research is done
    (129 quotes from 31 saved tool results).
  - The full process measured on Fractions lessons 4 to 8 was about 1.65M a lesson, about 11.6M for
    seven.
  - Each build's real cost is reported to you.
- **Lesson 1 first.** Lesson 1 is built and checked before the others (about 1.2M, plus the plan).
  Because you approved the build, the rest follow without waiting for you to try it.
- **Left for later courses, with a one-line look ahead where it fits:**
  - **Maintenance and condition monitoring** (this folder, built alongside): insulation resistance
    trending, polarisation index, DAR and timed readings, temperature correction, thermography,
    vibration and motor current analysis; MSN 1860's "Trending HV IR tests" (notes 3.6). Lesson 5
    says in one line that the reading over minutes and over months is taught there. Lesson 3's
    clamp is the tool motor current analysis starts from, and lesson 3 says so in one line.
  - **Circuit analysis** (Electrical principles folder, built alongside): Thevenin and Norton,
    Kirchhoff and transients. Lesson 2 names the Thevenin resistance once. Lesson 4's transient is
    shown as a picture only; its behaviour in a circuit is taught there.
  - **Not deferred, left out:** process instrumentation, 4-20 mA, control loops and PLCs (turned
    down, 3 Nov); analogue meter movements and bridges; the multifunction tester's own tests (your
    EAL awards); VLF, TDR and LIRA (HV Subsea Cable Testing, taught); power quality and spectrum
    analysers, logic analysers, earth testers and non-contact detectors beyond a name; scope
    sampling theory beyond a sentence.
- **Gaps to close at build time.** None blocks the build.
  - **Example figures without a quote:** a meter's 10 MΩ input, a 3 kΩ low-impedance input, a 0.1 Ω
    shunt with leads, 1 nF of coupling, a true-rms crest factor limit, the accuracy specs in lesson
    7, a cable's 0.5 µF. Each is labelled "example" on screen, and every reading built on it is
    computed from a shown rule. Quote a maker's figure for the 10 MΩ input and a crest factor limit
    if one is found.
  - **Formulas without a quote:** average-responding = 1.11 × rectified average (computed from AC
    circuits lesson 2's values); the pulse wave's ratio 1.11 √d and crest factor 1 ÷ √d; the PWM
    wave's total rms Vdc and fundamental 0.707 m Vdc; the divider and ghost sums; the 440 V drive's
    622 V bus; adding the window to ± 2s ÷ √n. Each is computed on screen; no screen says a source
    gives it.
  - **Lesson 1:** the low-pass setting for drives is in the notes' text but not in a quote (notes
    4.1); quote it from Fluke's drives page already saved, or keep it to a name.
  - **Lesson 2:** that a low-impedance input can trip an RCD or upset a control input is UNCONFIRMED
    (notes 4.2); the lesson does not say it.
  - **Lesson 3:** how a Hall chip works has no quote; quote Fluke's "What are Hall Effect (ac, dc) clamp meters?"
    page (notes 4.3.4's source) before the SHOW screen. The two-conductors-cancel case is UNCONFIRMED
    here (notes 4.3) and is taught as a check that leans on Insulated systems lesson 7.
  - **Lesson 4:** the source impedance figures for each category are UNCONFIRMED (notes 4.4); the
    energy bars carry no numbers. IEC's own description of IEC 61010 is UNCONFIRMED (notes 2.5), and
    the part that holds the categories is stated differently (notes 2.30, 2.31). No source maps a
    ship's boards to categories.
  - **Lesson 5:** the several currents beyond the surface one (charging, absorption) are in the
    notes' text, not a quote (notes 2.2); the charging current is computed from i = C dv/dt, and
    absorption is left to the next course. The guard's wiring inside the tester is drawn in outline
    only; quote Megger's guard note (notes 2.13's source) for the drawing before the build.
  - **Lesson 6:** the three safe routes (differential probe, isolated channel, isolated or battery
    scope) are the notes' reading of Tektronix's floating-measurements guide (notes 4.6); quote them
    from that saved page before a screen cites them. Bandwidth, sampling and aliasing are UNCONFIRMED
    (notes 4.6). Ten horizontal divisions are not quoted; the screen shows the grid without saying
    how many. The clip as an earth on an insulated supply is my reading.
  - **Lesson 7:** what BS 7671 itself requires on calibration is stated differently (notes 3.26,
    4.7.7); check the A4:2026 text before the screen. The limit-to-standard-uncertainty conversion
    is UNCONFIRMED (notes 4.7) and stays out.
  - **Elsewhere:** Brilliant's lack of a measurement course (notes 1.1), MSN 1860 Amendment 1's
    lines (notes 3.1), Pearson unit 4016 (notes 3.15) and which earlier courses are built, as
    against briefed (notes 5), are UNCONFIRMED. ST1403 is a standard in development and may change
    (notes 3.3). None changes a lesson.
  - **Nothing naval.** No naval or submarine source was used, and the SMQ books on your Drive were
    not read.
