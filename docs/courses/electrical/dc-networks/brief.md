# Module 2: Resistive circuits and DC networks (course brief)

Stage 1, Level 2, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 1 (DC theory:
charge, current, voltage, resistance, prefixes, Ohm's law with the VIR triangle, power, energy, the multimeter), which is
live as topic dc-theory-and-fundamentals-vm2s2 (docs/courses/electrical/dc-theory). Never re-teach Module 1; use it.

## 1. The overall topic
How resistors share current and voltage in series, parallel and series-parallel networks; Kirchhoff's two laws on simple
DC loops; a cell's internal resistance; and predicting meter readings when a circuit has an open or a short. Edges: mesh
and nodal analysis, Thevenin and superposition are Module 6; capacitors and inductors are Module 3.

## 2. Lessons, in order (six)
1. **Series circuits and the voltage divider** (i1): one path, the same current everywhere; resistances add
   (RT = R1 + R2 + ...); the supply's voltage is shared in proportion to resistance; the voltage divider rule
   V1 = V × R1 ÷ RT; the sanity check "a series total is always more than the largest resistor"; cells in series add.
2. **Parallel circuits and the current divider** (i2): the same voltage across every branch; branch currents add; the
   total resistance falls as branches are added; product over sum for two (CLAUDE.md shortcut), reciprocals for more;
   "a parallel total is always less than the smallest branch"; the current divider for two branches.
3. **Series-parallel networks** (i3): colour every wire at one voltage (equipotential nodes) so the parallel groups show;
   reduce step by step to one resistance, then expand back to each branch's current and voltage.
4. **Kirchhoff's laws** (i4): current law at a junction (what flows in flows out); voltage law round a loop (the drops add
   up to the supply); both as fault-finding tools ("12 V across a closed switch: what is wrong with it?").
5. **Internal resistance** (i5): a cell's EMF against its terminal voltage, V = E − Ir; the voltage sags under load;
   finding r from an open-circuit reading and a loaded one; maximum power transfer when the load equals r, and why a
   supply is never run there (half the power heats the cell).
6. **DC fault finding** (i6): predict readings for an open circuit (no current; the full supply voltage across the gap)
   and a short circuit (no voltage across it; a large current); a high-resistance joint; a logical sequence to find it.

## 3. Taught visually, through interaction
Card lessons (K.lessonCard, app/kit/CARD.md), 8 to 12 steps each. Core canvas, "the network": an interactive
series-parallel circuit where every equipotential wire glows by its voltage level and branch arrows scale with current;
add or remove parallel branches; a hidden open or short to find with voltmeter probes; a battery's internal resistance
slider showing the terminal voltage sag under load. Reuse Module 1's loop canvas code
(docs/courses/electrical/dc-theory/canvas/loop.js) for the drawing style, symbols and meters.

## 4. Examples from Dan's work
Brisk, his trade: lamps or heaters in series and parallel, a 24 V DC control circuit, a sensor's voltage divider, a
battery of cells (the main battery in outline only: a large lead-acid battery, never more), a high-resistance joint
found by volt drop. Never claim how a submarine does it.
