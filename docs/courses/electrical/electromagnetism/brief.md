# Module 3: Electromagnetism and passive components (course brief)

Stage 1, Level 2, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 1 (DC theory)
and Module 2 (DC networks). No calculus: rates of change are taught as "how fast it changes" with Δ, never d/dt.

## 1. The overall topic
Magnetic fields and the forces and voltages they make, and the two components that store energy, the inductor and the
capacitor, with how they charge and discharge in a DC circuit. Edges: reactance and AC behaviour are Module 5;
transformers and magnetic circuits in depth are Module 9; machines are Module 10.

## 2. Lessons, in order (seven)
1. **Magnetic fields and flux** (i1): field lines round a magnet and a current-carrying wire; the right-hand grip rule;
   a solenoid's field; flux Φ (webers) and flux density B = Φ ÷ A (tesla).
2. **Magnetomotive force, field strength and permeability** (i2): MMF = NI (ampere-turns); H = NI ÷ l; permeability
   μ = μ0μr and B = μH (a rule, never a triangle: CLAUDE.md); why an iron core strengthens a coil.
3. **Force on a conductor** (i3): F = BIl (a rule, not a triangle); Fleming's left-hand rule for motors; the motor
   effect as the start of every motor.
4. **Electromagnetic induction** (i4): Faraday: a changing flux induces an EMF, bigger the faster it changes and the more
   turns (average e = N × ΔΦ ÷ Δt); Lenz: the induced current opposes the change ("electrical inertia"); Fleming's
   right-hand rule for generators; e = Blv for a moving conductor.
5. **Inductance and stored energy** (i5): self-inductance L (henries); a coil opposes changes in current (back-EMF);
   energy stored in its field E = ½LI²; the kickback spike when a relay coil is switched off, and the diode across it.
6. **Capacitors** (i6): plates, the electric field and permittivity; Q = CV (a triangle); capacitors in parallel add,
   in series combine like resistors in parallel (product over sum for two); energy E = ½CV²; a capacitor holds charge
   after the supply is off (discharge before touching).
7. **RC and RL transients** (i7): the time constant τ = RC and τ = L ÷ R; 63.2% after one τ; about fully charged after
   5τ; the duality: a capacitor resists sudden changes in voltage, an inductor in current; real uses: smoothing, a
   camera flash, delays, the relay kickback.

## 3. Taught visually, through interaction
Card lessons (app/kit/CARD.md), 8 to 12 steps each. Canvases: "the field" (field lines round a magnet, a wire seen end-on
with dot and cross, a solenoid with or without an iron core, flux through an area, the force on a conductor with
Fleming's left-hand rule); "the induction bench" (drag a magnet into and out of a coil, fast or slow, a meter's EMF
trace, Lenz's opposing pole; switching an inductor and its kickback); "the transient" (RC and RL charging and
discharging curves with τ, 63.2% and 5τ marked, voltage and current together). Reuse what is built
(docs/courses/electrical/REUSE.md): the Transformers course's electromagnetism lessons, AC circuits i4 and i5 (the
coil that pushes back, the filling tank), the Differential equations course's RC pictures.

## 4. Examples from Dan's work
Relay and contactor coils, solenoid valves, a motor's force, a generator's induced EMF, smoothing capacitors in a power
supply, discharging a capacitor before work, the relay kickback diode. Never claim how a submarine does it.
