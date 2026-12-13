# Module 15: Electrical power systems and distribution (course brief)

Stage 4, Level 5, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 7
(three-phase), Module 9 (transformers, percentage impedance), Module 10 (generators) and Module 13 (complex numbers).
Never re-teach them; use them. Dan holds BS 7671 design and inspection qualifications: build on, never re-teach, what
they cover (ADS, Zs, protective device selection). The existing Switchboards, distribution and protection and Insulated
systems courses (docs/courses/electrical/distribution-and-protection, insulated-systems) have ideas to borrow; never copy
their words.

## 1. The overall topic
How power is generated, carried and protected on a large system: line parameters and the per-unit system, network
layouts, fault currents, the switchgear that interrupts them, protection that trips only the breaker nearest the fault,
and the earthing systems that decide what a fault does.

## 2. Lessons, in order (seven)
1. **Lines and the per-unit system** (i1): a line's R, L, C and G; why engineers use per-unit (it removes the transformer
   ratios so a 400 kV / 33 kV / 11 kV network becomes one impedance ladder); converting to per-unit and back.
2. **Network layouts** (i2): radial, ring main and interconnected networks; what each gives for security of supply and
   for fault level.
3. **Fault currents** (i3): the symmetrical three-phase fault; prospective fault current from the source and network
   impedance (per-unit); asymmetric faults and symmetrical components in outline.
4. **Switchgear and arcs** (i4): why an arc forms and how breakers put it out; air circuit breakers, vacuum and SF6;
   breaking capacity against prospective fault current.
5. **Protection and discrimination** (i5): overcurrent (IDMT) relays and the time-current curve; earth-fault and
   differential protection; controlled selectivity: only the device nearest the fault should trip.
6. **Grading** (i6): time-current characteristics on log-log axes; grading margins; setting a relay's time multiplier so
   an MCB or MCCB downstream and an ACB upstream discriminate.
7. **Earthing systems** (i7): TN-S, TN-C-S, TT and IT, and what a first fault does in each; insulated (IT) systems and why
   many ships use them (only as sources say); insulation coordination in outline.

## 3. Taught visually, through interaction
Card lessons, 8 to 12 steps each. Core canvas (blueprint): a single-line fault injector and TCC grading plot: a
multi-voltage single-line diagram where clicking a busbar injects a fault and shows the fault current, paired with a
log-log time-current plot; a ? on why discrimination failed on overlapping curves; relay time-multiplier sliders to make
the curves grade; a TN-S / TT / IT earthing toggle showing the fault path.

## 4. Examples from Dan's work
A ship's or a building's main switchboard feeding distribution boards, generators in parallel (Dan's plant outline:
diesel generator backup, in outline only), an ACB at the incomer with MCCBs and MCBs below, an IT system's first fault
(his Insulated systems course). Never claim how a submarine or the Royal Navy does it. Level 5.
