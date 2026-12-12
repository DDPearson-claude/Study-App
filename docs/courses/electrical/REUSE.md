# Reuse catalogue: diagrams and interactives already built

Kept for the electrical curriculum rebuild (Dan, 12 Dec 2026: "store what youve already created and especially the diagrams and
interactives as we may be able to reuse them"). Nothing here is deleted or overwritten by the rebuild: the new modules get new
course folders, and every file listed stays where it is in git. Each lesson's interactive is its `body` (one self-contained page
on the house kit, app/kit/KIT.md); its still pictures, one per screen, are the `svg`/`html` of each page in its `guide`. The
machine-readable list is REUSE.json beside this file (also brief, what the screen shows, and the lesson document).

"Feeds" names the blueprint modules (M1 to M16) a course's drawings can serve. Other shelves are listed only where a lesson's
title, interactive or screens touch an electrical or Stage 4 maths topic.

41 courses, 222 lessons, 3094 screen pictures.

## AC circuits, from turning coil to three-phase (electrical/ac-circuits) — feeds M4 (turning coil, rms, phase), M5 (single-phase AC), M7 (three-phase, lesson 10)

- **i1 AC from a turning coil**: The turning coil. 12 screens, 12 pictures. Body `docs/courses/electrical/ac-circuits/i1.body.final.html`
  - Shows: The one thing you should see is the emf peaking when the coil is edge-on, where the flux through it is zero but changing fastest, and falling to zero face-on, when you drag the coil round between the poles.
  - Screens: Flux through the coil; Edge-on; The emf; Where it peaks; Why a sine; What reverses; Faster; Twice as fast; Turns and field; Three times the turns; 30° past face-on; 60 Hz at sea
- **i2 Rms: the number on the label**: The heater test. 12 screens, 12 pictures. Body `docs/courses/electrical/ac-circuits/i2.body.final.html`
  - Shows: The one thing you should see is the two heat bars matching when the DC level sits near 0.707 of the AC wave's peak, not at the peak or the average, when you drag the DC level up and down.
  - Screens: The heater test; Where they match; Why 70.7 V; Peak against steady; Other shapes; The triangle; Mains; The top of the wave; The meter; A meter on a square; 230 V of DC; Two meters
- **i3 Resistance in AC: power, moment by moment**: The power scrubber. 12 screens, 12 pictures. Body `docs/courses/electrical/ac-circuits/i3.body.final.html`
  - Shows: The one thing you should see is the dot on the power wave staying above the line and making two humps for every cycle of the voltage when you drag the time cursor along the in-step waves.
  - Screens: The power scrubber; At the bottom; Two humps a cycle; On board ship; The average; Averaging first; A mains heater; The clamp meter; A faster supply; From the tops; Mixed: the shape of the power; Mixed: a ship heater
- **i4 Inductance: the coil that pushes back**: The back-emf coil. 12 screens, 12 pictures. Body `docs/courses/electrical/ac-circuits/i4.body.final.html`
  - Shows: The one thing you should see is the coil's voltage peaking a quarter cycle before its current, because it equals the steepness of the tangent riding the current wave, when you drag the time cursor along the waves.
  - Screens: The back-emf coil; At the top; A quarter cycle ahead; Which leads?; A faster supply; On board ship; Taking and giving back; Meter readings; Down to steady DC; The ohmmeter; Mixed: a slower supply; Mixed: a mains coil
- **i5 Capacitance: the store that fills and empties**: The filling tank. 12 screens, 12 pictures. Body `docs/courses/electrical/ac-circuits/i5.body.final.html`
  - Shows: The one thing you should see is the current arrow largest as the voltage crosses zero and gone at its peak, because the plates' charge changes fastest there and holds still at the top, when you drag the time cursor.
  - Screens: The filling tank; At the top; A quarter cycle ahead; Which leads?; A faster supply; On board ship; Down to steady DC; The ohmmeter; Taking and giving back; Mixed: a 100 µF capacitor; Mixed: a slower supply; Mixed: a mains capacitor
- **i6 Series RL and RC: impedance you can measure**: Three meters, one triangle. 12 screens, 12 pictures. Body `docs/courses/electrical/ac-circuits/i6.body.final.html`
  - Shows: The one thing you should see is the 12 V and 16 V arrows, a quarter cycle apart, at right angles, closing a triangle whose long side matches the 20 V supply meter, when you lay them tip to tail.
  - Screens: Three meters; Where did 8 V go?; Tip to tail; A second bench; Divide by the current; On the mains; Slide the frequency; An unknown coil; Swap in a capacitor; Name the ohms; Mixed: the capacitor's meter; Mixed: on board ship
- **i7 Series RLC and resonance**: The frequency sweep. 12 screens, 12 pictures. Body `docs/courses/electrical/ac-circuits/i7.body.final.html`
  - Shows: The one thing you should see is the current peaking where the rising X_L arrow and the falling X_C arrow are equal and cancel, with both part voltages passing the supply's, when you drag the frequency.
  - Screens: Opposite arrows; The net reactance; Sweep the frequency; At 75 Hz; Where the peak sits; Another pair; Volts at resonance; Fifty volts on ten; Change the resistance; Double the resistance; Mixed: on the mains; Mixed: three parts
- **i8 Real, reactive and apparent power**: The power slosh. 12 screens, 12 pictures. Body `docs/courses/electrical/ac-circuits/i8.body.final.html`
  - Shows: The one thing you should see is the power wave sinking below the line as the current slides out of step, so its average, the watts, falls while volts times amps stays put, when you drag the current wave.
  - Screens: Out of step; The average; Two parts; The bench; Three powers; The generator; Ohms to watts; On the mains; Hold true power; The motor; Mixed: current ahead; Mixed: at resonance
- **i9 Power factor correction**: The corrector. 12 screens, 12 pictures. Body `docs/courses/electrical/ac-circuits/i9.body.final.html`
  - Shows: The one thing you should see is the capacitor's down arrow shortening the motor's upright, so the supply current falls while the true power stays put, then grows again in red past it, when you drag the capacitor's vars.
  - Screens: Fit a capacitor; The wattmeter; Cancel the upright; Power factor 1; The loop; The supply cable; Sizing; A target of 0.95; Too far; Twice the capacitor; Mixed: a compressor; Mixed: where to fit it
- **i10 Three-phase: star and delta**: Star and delta. 13 screens, 13 pictures. Body `docs/courses/electrical/ac-circuits/i10.body.final.html`
  - Shows: The one thing you should see is the arrow made by subtracting two phase arrows, √3 times as long, landing on the line voltage in star and on the line current in delta, when you flip the star–delta switch.
  - Screens: Star: where you measure; Between two lines; Star: the currents; The neutral; Unbalance; 10, 10 and 7; Delta; Delta: the line current; Power, either way; Heaters, star to delta; Mixed: a board; Mixed: a delta motor; Mixed: the peak

## Batteries: lead-acid cells, from plate to battery room (electrical/batteries) — feeds M2 (internal resistance), M11 (charging)

- **i1 The lead-acid cell: two plates and an acid**: The cell, plate by plate. 13 screens, 13 pictures. Body `docs/courses/electrical/batteries/i1.body.final.html`
  - Shows: The one thing you should see is white lead sulphate spreading over both plates as the acid's dots leave the liquid, when you drag the charge left from full towards flat.
  - Screens: A charged cell; A lamp; Charge running down; The acid; Round the wire; Through the acid; Charging; What charging does; Two plates, two voltages; The gap; Bigger plates, more cells; Small and large; A 24 V battery
- **i2 State of charge: two gauges, and when to trust them**: Two gauges on one cell. 13 screens, 13 pictures. Body `docs/courses/electrical/batteries/i2.body.final.html`
  - Shows: The one thing you should see is the float and the voltmeter rising together as acid returns to the liquid, when you drag the charge up from flat to full.
  - Screens: A warm-up; Two gauges; Running down; Warm acid; Correct it; Rest it first; Just off charge; The level; Topping up; Layers; Reads well, runs short; Cold acid; Which to trust
- **i3 Capacity and rate: what an ampere-hour is worth**: The battery behind its resistance. 16 screens, 16 pictures. Body `docs/courses/electrical/batteries/i3.body.final.html`
  - Shows: The one thing you should see is the dot landing lower, at fewer ampere-hours, and the lost volts across r growing, when you raise the load current and run a discharge.
  - Screens: A warm-up; Lost volts; At 100 A; The load sets it; Halve the load; Two ratings; How long at 25 A; Peukert's rule; Find n; Peukert's line; Read the line; Cold; Past the ratings; Nothing connected; Which lasts longer; A ship's battery
- **i4 Charging: the charger holds volts per cell**: The set-point pin. 14 screens, 14 pictures. Body `docs/courses/electrical/batteries/i4.body.final.html`
  - Shows: The one thing you should see is sulphate growing on the negative plate below the float band and the positive grid thinning above it, when you drag the set point in volts per cell.
  - Screens: Twelve cells; A charge from flat; Is it full?; Times the cells; 55 cells; Too low, too high; Raised float; Boost, then equalise; Left on boost; Warm cells; A cold room; A year at 51.60 V; Drifted cells; Putting it back
- **i5 Gassing, hydrogen and the air that clears it**: The battery room. 15 screens, 15 pictures. Body `docs/courses/electrical/batteries/i5.body.final.html`
  - Shows: The one thing you should see is the bubbles, the hydrogen readout and the opening the rule asks for all growing in step with the charging current, when you drag the current up to the charger's fault current.
  - Screens: Area times speed; Spare current makes gas; Two limits; One per cent; The rule; An enclosure; Size for the fault; Float or fault?; Air carries it away; Blocked opening; Sealed cells; Board over the vents?; Fifty-five cells; The fan stops; Charger off
- **i6 Strings: the weakest cell sets the pace**: The string as tanks. 15 screens, 15 pictures. Body `docs/courses/electrical/batteries/i6.body.final.html`
  - Shows: The one thing you should see is one current draining all six tanks equally, until the small tank empties first and turns red, driven backwards while the big tanks still hold charge, when you run the discharge on.
  - Screens: One current; The small cell's share; The small cell runs out; How long it lasts; Driven backwards; Past empty; Full first; After full; Float hides it; Total on target; Strings in parallel; Cable share; Two blocks in series; Series or parallel; Low again
- **i7 Ageing, faults and the trend that finds them**: The trend that finds the cell. 15 screens, 15 pictures. Body `docs/courses/electrical/batteries/i7.body.final.html`
  - Shows: The one thing you should see is one cell's impedance sit flat on its own baseline for ten quarters, then turn upward and climb past the threshold you pick, when you drag the quarters on.
  - Screens: Drift or noise; Its own baseline; Which cell to watch; The turn upward; How far it has risen; Where to draw the line; Flag or replace; The test decides; Reading the test; What the charging did; Float set low; What can still be done; All together; How unusual; Boosted for weeks
- **i8 Short circuits, safety and other chemistries**: The milliohm fault. 15 screens, 14 pictures. Body `docs/courses/electrical/batteries/i8.body.final.html`
  - Shows: The one thing you should see is over 1800 A at the battery's terminals, falling only as the cable adds its milliohms, when you drag the fault away from the battery.
  - Screens: Breaking capacity; A short at the terminals; A spanner across it; Down the cable; Ten metres down; A big string; A 48 V string; Running down; Run down to 60%; At once, and always live; A loose link; Other chemistries; Nickel-cadmium charge; Can it clear it?; A lithium-ion pack

## Circuit analysis (electrical/circuit-analysis) — feeds M2 (KVL, KCL, series-parallel), M6 (theorems, transients)

- **i1 Kirchhoff, systematically**: The power ledger. 13 screens, 13 pictures. Body `docs/courses/electrical/circuit-analysis/i1.body.final.html`
  - Shows: The one thing you should see is every current on the bus changing as you drag the charger's voltage down: the battery swaps from taking charge to feeding the load, and the power ledger stays level.
  - Screens: Label it first; A minus reading; Flip a guess; Four at a node; Walk a loop; A loop for I₂; Count first; A bridge; The power ledger; The battery's power; Turn the charger down; No battery current; A second load
- **i2 Mesh analysis: loop currents as a matrix**: Rings in a ladder. 13 screens, 13 pictures. Body `docs/courses/electrical/circuit-analysis/i2.body.final.html`
  - Shows: The one thing you should see is a window's row of the grid filling in from the drawing when you tap that window. Its total resistance goes on the diagonal, and minus each shared rung goes off it.
  - Screens: Rings in windows; A shared rung; Walk window 1; Window 2; Every row; Window 3; Solve it; Rung 2; Turn a ring; Turn ring 2; A current source; Move it across; Two windows
- **i3 Nodal analysis: node voltages and conductance**: Find the node voltage. 15 screens, 9 pictures. Body `docs/courses/electrical/circuit-analysis/i3.body.final.html`
  - Shows: The one thing you should see is this. As you drag a node's post up and down, each branch's arrow resizes to conductance times height difference. The node's badge clears from red only at the balancing height.
  - Screens: Posts on a floor; Which pole?; Conductance; Charger current; The badge; Balance; A shortcut; Two supplies; The ladder; Node 2 row; Solve the rows; Why no loops?; Cable runs; Which method?; Earth
- **i4 Thevenin and Norton: any network seen from two terminals**: The box and its line. 15 screens, 9 pictures. Body `docs/courses/electrical/circuit-analysis/i4.body.final.html`
  - Shows: The one thing you should see is each load setting's dot landing on the same straight line, whether the box holds lesson 1's bus or one source behind 0.05 Ω, when you turn the load dial.
  - Screens: The box and its line; Short a battery; Look inside; Halve the load; Swap the inside; What it copies; Both numbers on paper; Find the resistance; The other end; Its Norton current; Two readings; The supply's resistance; Stiff and soft; Charger cables; Stop charging
- **i5 Superposition and maximum power**: The power rectangle. 14 screens, 5 pictures. Body `docs/courses/electrical/circuit-analysis/i5.body.final.html`
  - Shows: The one thing you should see is the load's rectangle swell, peak halfway along the supply's line and shrink, while the loss strip above it keeps growing, when you slide the load's dot from open toward short.
  - Screens: The top of a hill; One source at a time; Add the powers?; Powers do not stack; Two currents, one load; The power rectangle; Where is it biggest?; The matched load; Most power from 24 V; Power or efficiency; Least waste; B switched off; The bus at its best; Opposite ways
- **i6 AC networks with complex numbers**: Kirchhoff with arrows. 14 screens, 6 pictures. Body `docs/courses/electrical/circuit-analysis/i6.body.final.html`
  - Shows: The one thing you should see is the branch current arrows, at different angles, closing tip to tail on the supply current while their meter numbers fail to add up, when you drag the capacitor's size.
  - Screens: Dividing phasors; Complex numbers in Kirchhoff; A capacitor's impedance; Admittances add; The supply's ammeter; Kirchhoff with arrows; The motor's current; A bigger capacitor; Past the best point; The Thevenin fold; What the motor sees; The mesh grid; Two loads in parallel; A source and a load
- **i7 Unbalanced three-phase loads**: The floating star point. 14 screens, 6 pictures. Body `docs/courses/electrical/circuit-analysis/i7.body.final.html`
  - Shows: The one thing you should see is the load's star point sliding towards the heaviest heater's corner, pulled by its bigger conductance, and the lightest heater's voltage climbing past 230 V, when you drag the neutral link out.
  - Screens: A balanced load; Each phase alone; The neutral current; Powers add; The tripling trap; The neutral comes out; Which heater gets most?; Where the star point goes; The 10 Ω heater's voltage; A ship's three-wire supply; One heater fails; Delta has no star point; Mixed: two equal heaters; Mixed: a delta line
- **i8 Switching transients: the first instant and after**: The first instant. 17 screens, 6 pictures. Body `docs/courses/electrical/circuit-analysis/i8.body.final.html`
  - Shows: The one thing you should see is the capacitor's voltage, or the coil's current, carrying straight across the freeze line while every other trace jumps, when you flip the switch.
  - Screens: A coil's time constant; The capacitor holds; Current at the first instant; The coil holds; What jumps?; The end; Where it ends; The time constant; The resistance it sees; The coil's three numbers; Two time constants on; Switch off; The kick; How fast it dies; Mixed: one τ in; Mixed: choose the method; Mixed: AC or transient?

## Maintenance and condition monitoring (electrical/condition-monitoring) — feeds M10 (condition monitoring)

- **i1 Why check at all: strategies and the P-F curve**: The P-F curve. 13 screens, 13 pictures. Body `docs/courses/electrical/condition-monitoring/i1.body.final.html`
  - Shows: The one thing you should see is the warning-left bar shrink, turn red and then vanish when you drag the check interval longer, as the ticks spread and the first check after P lands later.
  - Screens: The bathtub; Three ways; Halve the overhauls; P and F; Warning left; Stepping over; Life is not warning; Time to act; A rewind; Two numbers; Fewest rounds; Two ways to fail; No warning
- **i2 Insulation over the years: correct it, then trend it**: The winding's logbook. 13 screens, 13 pictures. Body `docs/courses/electrical/condition-monitoring/i2.body.final.html`
  - Shows: The one thing you should see is the raw readings' zigzag fall into one sloping line when you tap Correct to 40 °C, as each point slides by the halve-per-10 °C rule.
  - Screens: Colder reads higher; The raw log; To 40 °C; One base; Two motors; Judge the slope; Time to halve; The PI track; Oil-filled; A and B; Which worries you?; Same reading, colder; A cold morning
- **i3 Thermal imaging: reading heat honestly**: The board through the camera. 13 screens, 13 pictures. Body `docs/courses/electrical/condition-monitoring/i3.body.final.html`
  - Shows: The one thing you should see is lug B glowing hotter than A and C as you drag the load up, its gap growing fourfold for twice the load, because its joint's extra resistance makes extra I²R heat.
  - Screens: Copper loss; Through the camera; Four times the load; Light loads; Up to full load; Like with like; Neighbours, not air; Bare copper; Bare beside taped; Reflections and draughts; One cool phase; Still air; Light load, shiny lugs
- **i4 Vibration on electrical machines: levels, baselines and simple spectra**: The motor on its feet. 13 screens, 13 pictures. Body `docs/courses/electrical/condition-monitoring/i4.body.final.html`
  - Shows: The one thing you should see is the 2×LF line drop at once, while 1× fades as the motor coasts, when you press Cut the power, because the uneven gap's magnetic pull dies with the field.
  - Screens: Twice the speed; Level and zones; Level or change; Against its baseline; How big a step; The spectrum; Twice per turn; Off centre; Two lines close together; Power off; Gone with the power; Fades with the speed; The right baseline
- **i5 Motor current signature analysis: the sidebands of a broken bar**: The current's sidebands. 14 screens, 14 pictures. Body `docs/courses/electrical/condition-monitoring/i5.body.final.html`
  - Shows: The one thing you should see is the current swell and fade at twice slip frequency, with two sidebands rising beside 50 Hz, when you press Break a bar. Each passing pole finds the gap in the cage.
  - Screens: Slip first; One peak; Break a bar; Half load; Two sidebands; Lower sideband; No load; Load brings them out; Below what speed; Capture time; Shortest capture; Where to clip; Which bar; Speed from sidebands
- **i6 The other tests, in outline**: Which test sees the fault. 14 screens, 14 pictures. Body `docs/courses/electrical/condition-monitoring/i6.body.final.html`
  - Shows: The one thing you should see is the IR tile stay grey while the Surge tile lights and its traces part when you drag a turn-to-turn short into the winding. IR’s path runs to earth, not between turns.
  - Screens: Two-wire; Two machines; Loose joint; Random-wound; Inside the limit; Turn short; Sound to earth; Test order; Void; Void test; Hot spot; Gas trend; Still hiding; Form-wound
- **i7 Making it a routine: baselines, intervals, records and when to act**: The round. 14 screens, 14 pictures. Body `docs/courses/electrical/condition-monitoring/i7.body.final.html`
  - Shows: The one thing you should see is the warning left shrink, then turn too late, when you change the check from monthly to quarterly, because the fault must first climb to the alert line before any check can see it.
  - Screens: Honest noise; The round; Weekly alarms; A clear line; Another motor; No line; What was missing; Quarterly; Least warning; After a repair; New normal; Record card; Stretch it?; Correct it

## Design and verification, a Level 4 refresher (electrical/design-and-verification) — feeds M16

- **i1 Design current: what the circuit really draws**: What the circuit really draws. 15 screens, 13 pictures. Body `docs/courses/electrical/design-and-verification/i1.body.final.html`
  - Shows: The one thing you should see is the input bar stretch past the fixed 20 kW output, then the apparent-power bar past the input, as Ib climbs from 28.87 A to 41.48 A, when you drag the efficiency and the power factor down.
  - Screens: Design current, Ib; Do you still have it?; What it is for; The rule; The why; A motor load, worked; Check; The voltage at the board; Worked at the board; Diversity; Star and delta; Section A (a); Section A (b); Section B; Changed numbers
- **i2 Maximum demand: what the whole building draws**: What the whole building draws. 16 screens, 14 pictures. Body `docs/courses/electrical/design-and-verification/i2.body.final.html`
  - Shows: The one thing you should see is the neutral bar fall from 24.35 A to 0.30 A, as the phase bars even out, when you move DBL2’s circuits off L1 and share them across all three phases.
  - Screens: Maximum demand and diversity; Do you still have it?; What it is for; The why; The neutral rule; Check; Diversity; When to take none; Worked example; A fluorescent fitting; An LED fitting; Section A (a); Section A (b); Section A (c); Section B; Changed numbers
- **i3 Device and cable: Ib ≤ In ≤ Iz, the factors and overload**: The device, the cable, the overload. 15 screens, 13 pictures. Body `docs/courses/electrical/design-and-verification/i3.body.final.html`
  - Shows: The one thing you should see is the fuse's I2 pass the cable's 1.45 Iz in red, then meet it at 20.00 A as the cable's Iz rises to 13.79 A, when you choose the fuse and then apply Cf.
  - Screens: Device and cable; Do you still have it?; What it is for; Rating factors; The run in sections; The heater circuit, worked; Counting the group; Check; The overload rule; A rewireable fuse; Section A (c); Section A (d); Section A (e) and (f); Section B; Changed numbers
- **i4 A neutral that carries more than the line**: Three line currents and their neutral. 16 screens, 14 pictures. Body `docs/courses/electrical/design-and-verification/i4.body.final.html`
  - Shows: The one thing you should see is the three lines' ripples fall into step and the neutral bar climb from 0 A past the 150 A line bar near a third, when you drag the third harmonic up.
  - Screens: A neutral that carries more than the line; Do you still have it?; What it is for; The why; The neutral rule; A fourth loaded conductor; Which current, which factor; The design load; Check; Worked example; Size the cable; Check the cable; Section A (d); Section A (e); Section B; Changed numbers
- **i5 Voltage drop from the intake, refined**: The volts lost from the intake. 18 screens, 16 pictures. Body `docs/courses/electrical/design-and-verification/i5.body.final.html`
  - Shows: The one thing you should see is the total from the origin cross the 11.50 V limit near 60 m, when you drag the heater circuit's length. That total is the submain's 5.77 V plus the heater circuit's own drop.
  - Screens: Voltage drop from the intake, refined; Do you still have it?; What it is for; The rule, worked; The limits; From three-phase to single; The why; Check; Worked example; Chase the volt drop; A lightly loaded cable; The Ct formula; Ct worked; A known power factor; Power factor, worked; Section A (g); Section B; Changed numbers
- **i6 Shock protection, and when Zs is too high**: The fault loop, metre by metre. 19 screens, 16 pictures. Body `docs/courses/electrical/design-and-verification/i6.body.final.html`
  - Shows: The one thing you should see is Zs pass 0.87 Ω near 37.9 m and the fault current drop below 250 A when you drag the run longer, adding to R1+R2 with every metre.
  - Screens: Shock protection: Zs and the fault current; Do you still have it?; What it is for; The fault loop; What the cable adds; The fault current; Maximum Zs; The why; Check; When Zs is too high; A breaker that trips on less; An RCD, or bonding; Worked example; Worked example: the current; Section A 2(a); Section A 2(b); Section B (1); Section B (2); Changed numbers
- **i7 Surviving the fault: heat, short circuits, breaking capacity**: The heat a conductor can take. 18 screens, 16 pictures. Body `docs/courses/electrical/design-and-verification/i7.body.final.html`
  - Shows: The one thing you should see is the Cmax dot crossing the 1.5 mm² cpc's heat limit near 0.46 Ω, before the Cmin dot does, when you drag Zs down to let more fault current flow.
  - Screens: Surviving the fault: heat and breaking capacity; Do you still have it?; What it is for; What a cpc can take; The smallest cpc; Cmin or Cmax; The why; Check; Worked example; Short circuit: the loop; Short circuit: the current; Short circuit: how long; Section A 2(c); Breaking capacity; Section A 2(e); Section A 3(f); Section B; Changed numbers
- **i8 The showroom, end to end**: What the far end inherits. 21 screens, 19 pictures. Body `docs/courses/electrical/design-and-verification/i8.body.final.html`
  - Shows: The one thing you should see is which limit goes first when you drag the circuit longer: Zs near 104.5 m for the light load, and the drop near 38.9 m for the heavy load.
  - Screens: The whole design, end to end; Do you still have it?; What it is for; The checklist; The far end inherits; What each metre adds; How long it can run; Which runs out first; The why; One phase of three; Check; Worked example; Worked example: the cable; Worked example: the drop; Section A 3(g); C7, the bollard circuit; Section A 3(h); Section A 3(i); Section A 3(j); Section B; Changed numbers
- **i9 Verification and handover**: One cable, two temperatures. 20 screens, 17 pictures. Body `docs/courses/electrical/design-and-verification/i9.body.final.html`
  - Shows: The one thing you should see is the reading bar climb to meet the design's 0.436 Ω at 70 °C, when you drag the cable's temperature up from the 20 °C test day.
  - Screens: Verification and handover; Do you still have it?; What it is for; The why; The temperature rule; The factors you use; The limit for a cold reading; Worked example; Worked example: the limit; Check; Section A 4(a); Section A 4(b); Parallel earth paths; Section A 4(c); Before the tests; At handover; The first inspection; Section B; Section B 2; Changed numbers
- **i10 A second job: the lathe, start to finish**: Which check sets the smallest cpc?. 20 screens, 18 pictures. Body `docs/courses/electrical/design-and-verification/i10.body.final.html`
  - Shows: The one thing you should see is the Zs bar cross the 0.87 Ω line at 0.977 Ω while the heat bar still passes, when you swap the lathe’s cpc from 2.5 mm² to 1.5 mm² at 27 m.
  - Screens: A second job: the lathe, start to finish; Do you still have it?; What it is for; The loop check; The heat check; The why; The longest run; Check; Worked example; A bigger cable; Two paths in parallel; The five-core's loop; The five-core's heat; Section A 5(a); Section A 5(b) and (c); Section A 5(e); Section A 5(f) and (g); Section A 5(h); Section B; Changed numbers

## Digital circuits: from contacts to counters (electrical/digital-circuits) — feeds M12

- **i1 Switches as logic**: The rung and its table. 13 screens, 13 pictures. Body `docs/courses/electrical/digital-circuits/i1.body.final.html`
  - Shows: The one thing you should see is the bold path reaching the lamp on one row of four in series and on three in parallel when you tap the contacts shut and open.
  - Screens: What keeps it fed?; One contact; A covered box; Series is AND; Is it OR?; Parallel is OR; Rows for the pump; Normally closed is NOT; Start and Stop together; Show as gates; Light it when dark; Forward rung rows; Which gates?
- **i2 Gates and truth tables**: The gate bench. 15 screens, 15 pictures. Body `docs/courses/electrical/digital-circuits/i2.body.final.html`
  - Shows: The one thing you should see is the lamp always matching the lit row of the truth table when you flip the inputs, until an input floats and no row fits.
  - Screens: Still there?; Under the cover; AND and OR; Two AND gates; The bubble; NOR's column; XOR and XNOR; Name the table; IEC rectangles; Read the rectangle; Floating; An unused input; Reading a circuit; The circuit's column; NAND as NOT
- **i3 Boolean algebra: fewer gates, same job**: Two circuits, one table. 14 screens, 14 pictures. Body `docs/courses/electrical/digital-circuits/i3.body.final.html`
  - Shows: The one thing you should see is the right-hand gate count fall from 5 to 2, with every row of the shared truth table still ticked, when you apply the rule cards one by one.
  - Screens: Same job?; Contacts and gates; 1 + 1; Rule cards; A + AB; Multiply out; Shortest form; Gates saved; A false match; Moving the bubble; NOR; A breaker permit; Contacts; Two bubbles meet
- **i4 Designing from a truth table: the two-out-of-three vote**: The vote board. 16 screens, 16 pictures. Body `docs/courses/electrical/digital-circuits/i4.body.final.html`
  - Shows: The one thing you should see is each legal loop dropping the channel that changes inside it and building one AND gate, when you loop neighbouring 1s on the map until the vote reads AB + BC + AC.
  - Screens: Count the trips; One term per row; A row's term; The map; Counting order; One loop; The fewest loops; A red loop; Round the edge; Four corners; Stuck at 1; Stuck at 0; NAND only; NANDs for AB + C; The fan; Letters left
- **i5 Binary and hexadecimal**: The bit row and the number wheel. 17 screens, 17 pictures. Body `docs/courses/electrical/digital-circuits/i5.body.final.html`
  - Shows: The one thing you should see is the sum under 1011 rewrite from 8 + 2 + 1 = 11 to −8 + 2 + 1 = −5, with the pattern staying put on the wheel, when you switch the top weight to −8.
  - Screens: Recall: a power of 2; More bits; Four lamps; Place weights; Why twice; Read 1101; Every bit at 1; Largest in 8 bits; Hex digits; Hex 2C; Signed; Signed 1110; Negate; −5 in 8 bits; 200 in 8 bits; Hex F6, signed; Most negative in 8 bits
- **i6 Adding with gates**: The adder chain. 15 screens, 15 pictures. Body `docs/courses/electrical/digital-circuits/i6.body.final.html`
  - Shows: The one thing you should see is the carry walking from stage to stage into the top place, worth −32, so 17 + 19 reads −28 and Overflow reads On, when you press Add.
  - Screens: Recall: adding a negative; Adding on paper; Add 0110 and 0111; Half adder; Half adder: 1 and 1; Full adder; Full adder: 1, 0 and 1; The chain; 17 + 19, signed; Overflow; 1101, signed; Subtract; 0110 − 0011; Two negatives; The first stage
- **i7 Memory: the latch and the flip-flop**: The latch beside the seal-in. 16 screens, 16 pictures. Body `docs/courses/electrical/digital-circuits/i7.body.final.html`
  - Shows: The one thing you should see is Q staying at 1 after S is let go, held there by each NOR gate's output feeding the other, when you press and release Start and S.
  - Screens: Feedback holds a 1; The SR latch; What is Q?; Same inputs, different bits; Which came last?; Both at once; S and R both held; The D latch; The D latch holds; The D flip-flop; A pulse between edges; The JK flip-flop; Three toggles; Four edges; How many states?; Make Stop win
- **i8 Counters, registers and conversion**: The counter that measures. 22 screens, 22 pictures. Body `docs/courses/electrical/digital-circuits/i8.body.final.html`
  - Shows: The one thing you should see is each trace flipping half as often as the one above it when you run the clock into the four flip-flops. Each flip-flop toggles only when the one before it falls.
  - Screens: Which lamp is slowest?; A chain that counts; The next count; Halving at each stage; The last stage; Slow motion: the ripple; The next flash; The synchronous counter; How many states?; Hours run; Recall: a meter's step; A staircase of steps; One 8-bit step; The comparator stops it; What reading?; Sampling a wave; A slow false wave; Exactly twice?; A harmonic; Mid-ripple; An AND gate; Adding in bina

## Switchboards, distribution and protection (electrical/distribution-and-protection) — feeds M15

- **i1 The switchboard as a system**: The live single-line. 17 screens, 12 pictures. Body `docs/courses/electrical/distribution-and-protection/i1.body.final.html`
  - Shows: The one thing you should see is arrows running from every running set into the fault, through each closed breaker on the way, and its busbar half dipping, when you drag the fault onto any circuit.
  - Screens: Follow the path; Still there?; Two halves; Twin pumps; One breaker opens; Preference trip; Two at once; A short; The busbar dips; Same half; Close the tie; Shares add; Through the tie; One board; All the shares; Who should open?; Nearest the fault
- **i2 Breaking the current: the arc, the chute and the fuse**: Inside the breaker as it opens. 18 screens, 18 pictures. Body `docs/courses/electrical/distribution-and-protection/i2.body.final.html`
  - Shows: The one thing you should see is the current carrying on through an arc after the contacts part. It stops at a current zero only once you drag the arc into the plates. You see it when you part the contacts and drag time on.
  - Screens: Still there?; The contacts part; Still flowing?; Into the plates; The current zero; Zero to zero; Struck again; When it stops; Without the chute; The fuse; I squared t; Work out I²t; Heat in a fault; A quarter of the time; The threshold; Below the threshold; Breaker or fuse?; What limiting buys
- **i3 Fault level: every source feeds the fault**: Stack the fault. 19 screens, 18 pictures. Body `docs/courses/electrical/distribution-and-protection/i3.body.final.html`
  - Shows: The one thing you should see is this: as you switch sets, motors and the bus-tie on, each running set and motor stacks its own bar onto Q11’s fault current, until the Icu and Icm lines turn red.
  - Screens: Still there?; One set; Work out one set; A second set; Close the bus-tie; Breaking capacity; The motors start; Motors feed it; One on a drive; Closing onto it; Struck at a zero; The worst peak; Further out; Work out 50 m; At 100 m; The smallest fault; Work out the smallest; A rule of thumb; Which check?
- **i4 Settings: the trip unit and the relay**: Shape the curve. 19 screens, 19 pictures. Body `docs/courses/electrical/distribution-and-protection/i4.body.final.html`
  - Shows: The one thing you should see is this: as you change each setting, the plug setting slides the relay’s curve sideways and the TMS slides it up and down, while the trip time at the fault line recomputes.
  - Screens: Still there?; Three parts; Which part trips?; The earth-fault part; Switch instantaneous off; Switch it off?; A relay; How many times?; Work the PSM; The time rule; Check the rule; How long?; The plug slides it; TMS lifts it; Where it starts; Curve shapes; The order flips; The incomer; Same kind of job
- **i5 Discrimination: only the nearest device opens**: Two curves and a fault. 19 screens, 19 pictures. Body `docs/courses/electrical/distribution-and-protection/i5.body.final.html`
  - Shows: The one thing you should see is this: as you drag the fault current up from overload to the section board’s maximum, the gap between the feeder relay’s curve and the incomer’s shrinks towards the top of the range.
  - Screens: Halfway; Only the nearest; Follow the line; Which opens?; The gap; Enough gap?; The TMS triangle; Grade low; They cross; How long?; Grade at the top; Grade at 10 kA; The right TMS; Fuses by heat; The smallest fuse; A band; Shapes differ; Every current?; Earth faults
- **i6 Coupling and breaking connections**: The interlocked board. 23 screens, 20 pictures. Body `docs/courses/electrical/distribution-and-protection/i6.body.final.html`
  - Shows: The one thing you should see is this: the interlock refuses a close and names its rule. It does that when you tap a breaker that would join two live sources unsynchronised, or put shore onto a live board.
  - Screens: What must match?; Live to dead; The interlock; A dead half; Loads land at once; Out of step; Live to live; Volts across a pole; Across the pole; Shore and the sets; Locked both ways; Shore and one set; Check shore; Phase sequence; Two swapped; Shore at 50 Hz; The fans on shore; Flow and flux; Leaving shore; Each half alone; Opening the tie; The tie closes; The emergency board
- **i7 The emergency supply**: The blackout timeline. 17 screens, 17 pictures. Body `docs/courses/electrical/distribution-and-protection/i7.body.final.html`
  - Shows: The one thing you should see is the battery carrying the lights through the gap. It does that until the emergency generator connects. You see it when you drag time on from the moment the main supply fails.
  - Screens: Normal running; One second in; The blackout; The EG takes over; Why Q33 opens; The 45 s line; Time to connect; The battery; The 12% band; The lowest voltage; Back-feed; Unshed back-feed; Stopping the EG; The right order; Turn the rule round; The longest delay; Main supply back
- **i8 DC boards, and proving the protection works**: Breaking DC, and proving it. 25 screens, 25 pictures. Body `docs/courses/electrical/distribution-and-protection/i8.body.final.html`
  - Shows: The one thing you should see is the DC current falling to zero instead of climbing in red. You see it when you drag the arc voltage above the battery’s 220 V. The arcs then push back harder than the battery.
  - Screens: How big it gets; No current zero; After the contacts part; Round the loop; Where it settles; Where it levels off; Raise the arcs; Beating the battery; Volts per pole; The pace; The fall rate; Time to zero; How fast it falls; A second earth fault; One arc too few; One pole; The chain; Proving the chain; Time the relay; Secondary trip time; A wrong CT; Primary finds it; Which test finds it; Mixed: g
- **i9 Breakers on the board: the ACB and its family**: The ACB and its family. 16 screens, 16 pictures. Body `docs/courses/electrical/distribution-and-protection/i9.body.final.html`
  - Shows: The one thing you should see is Close being refused, with its reason shown. It stays refused until the springs are charged and the breaker is racked to TEST or CONNECTED. You see it when you rack it, charge it and press Close.
  - Screens: Three families; The NQB; Racked in its cradle; Prove it dead; Springs close it; A trip wins; Trip free; The arcing contacts; Which contacts burn?; The trip unit; Work the wait; Ratings at 440 V; Why it waits; Within Icm; Ir at 800 A; Which checks fail?

## Electrical materials (electrical/electrical-materials) — feeds M8

- **i1 Conductors: why copper, and what heat does to it**: The hot conductor. 13 screens, 13 pictures. Body `docs/courses/electrical/electrical-materials/i1.body.final.html`
  - Shows: The one thing you should see is the atoms shaking harder, the electrons bumping more often and the resistance climbing, nearly 20% by 70 °C, when you drag the conductor's temperature up from 20 °C.
  - Screens: Still there?; Resistivity; Warm it up; Heat; The warm busbar; A straight line; A hot run; Aluminium; Same resistance; The cable; More headroom; Mixed: a long hot run; Mixed: a long feeder
- **i2 Insulators: how a material holds a voltage, and how damp and salt beat it**: Through and across. 13 screens, 13 pictures. Body `docs/courses/electrical/electrical-materials/i2.body.final.html`
  - Shows: The one thing you should see is the electron clouds stretching but staying home, then tearing loose and the slab breaking down, when you drag the voltage up until the stress passes the slab's dielectric strength.
  - Screens: Still there?; Tied to their atoms; A field inside?; Breakdown; The thinnest slab; Water; Wet insulation; Across the surface; Twice the path; Heat; A hot reading; Mixed: hot or worse?; Mixed: a thicker slab
- **i3 Insulation that ages: thermal classes and the 10-degree rule**: The life clock. 14 screens, 14 pictures. Body `docs/courses/electrical/electrical-materials/i3.body.final.html`
  - Shows: The one thing you should see is the strength bar falling twice as fast at each 10 K step as you drag the hot spot up, so it reaches half strength in half the hours and the life line halves.
  - Screens: Still there?; Ageing, hour by hour; One hot hour; The thermal classes; Under the ceiling; Each step halves it; Two steps hotter; One kind of chemistry; Built cooler; Argued over; A better fan; Partial discharge; Mixed: class H; Mixed: class B
- **i4 Cables: choosing the conductor, the insulation and the sheath**: The cable in the heat. 13 screens, 13 pictures. Body `docs/courses/electrical/electrical-materials/i4.body.final.html`
  - Shows: The one thing you should see is the PVC chains sliding and the insulation sagging in red past 70 °C, while cross-linked XLPE holds its shape to 90 °C and beyond, when you drag the conductor temperature up.
  - Screens: Still there?; One job each; The weak layer; PVC in the heat; Why XLPE runs hotter; Two limits; Room in a fault; At the terminal; Into a starter; Three questions in a fire; A fire pump; Mixed: a cpc; Mixed: weeks at 85 °C
- **i5 Magnetic and semiconductor materials**: Loop and lattice. 13 screens, 11 pictures. Body `docs/courses/electrical/electrical-materials/i5.body.final.html`
  - Shows: The one thing you should see is the shaded loss growing as you widen a loop from soft to hard, and silicon gaining carriers as you drop in donors or warm it, while its band-gap bar stays put.
  - Screens: Still there?; The loop; A relay armature; Four materials; Lightly loaded; A hot magnet; A hot motor; Silicon and dopants; Six donors; Heat frees pairs; What donors changed; Mixed: warm silicon; Mixed: copper and silicon
- **i6 Contacts, joints and corrosion**: The wet joint. 13 screens, 13 pictures. Body `docs/courses/electrical/electrical-materials/i6.body.final.html`
  - Shows: The one thing you should see is that as you drag the months on, aluminium oxide grows, the bolt's grip falls and the joint's resistance and heat climb ever faster, but only while the joint is wet, bolted and copper on aluminium.
  - Screens: Still there?; Two metals, one cell; A dry switchboard; Three conditions; Stop it, keep the current; The runaway loop; Four times the resistance; Salt and area; A smaller patch; Contacts and arcs; A bilge pump contactor; Mixed: an aluminium feeder; Mixed: the cable beside it

## Electronics and power electronics, from diode to drive (electrical/electronics) — feeds M11

- **i1 The diode: a one-way valve**: The junction and the meter. 13 screens, 13 pictures. Body `docs/courses/electrical/electronics/i1.body.final.html`
  - Shows: The one thing you should see is the empty zone squeeze thin so carriers stream across near 0.7 V, and widen so almost none cross, when you drag the supply forward and then into reverse.
  - Screens: Inside the diode; Why the crossing stops; Forward; Across the diode; Reverse; A test record; Nothing used up; Charge in, charge out; The meter; Good or not?; Where the 20 V sit; A lamp through a diode; Heat in a charger
- **i2 Rectifiers: AC in, DC out**: The rectifier bench. 13 screens, 13 pictures. Body `docs/courses/electrical/electronics/i2.body.final.html`
  - Shows: The one thing you should see is the conducting pair swap while the arrow through the load keeps pointing down, when you drag the time cursor through the supply's negative half.
  - Screens: One diode; The average at the end; Four diodes; Which way now?; Twice the average; What the diodes take; The probe; A 115 V bridge; Six diodes; How low it dips; Where 1.35 comes from; One diode fails; Six-pulse on 440 V
- **i3 Smoothing and the DC link**: The reservoir. 13 screens, 13 pictures. Body `docs/courses/electrical/electronics/i3.body.final.html`
  - Shows: The one thing you should see is the bus's slope between peaks turn twice as steep and its dip grow twice as deep when you drag the load current from 2 A to 4 A on the same capacitor.
  - Screens: The reservoir; No load; The drain; How far it falls; The ripple rule; Double the load; Light load, heavy load; An idle drive; Switch on; Five time constants; Precharge; Keep the ripple; Six-pulse ripple
- **i4 The transistor as a switch**: The switch and its heat. 14 screens, 14 pictures. Body `docs/courses/electrical/electronics/i4.body.final.html`
  - Shows: The one thing you should see is the heat in the switch climb from 40 W to a 3000 W peak when you drag the gate from fully on to half on, where 300 V meets 10 A at once.
  - Screens: The switch; Off; Half on; The hottest setting; Heat into temperature; What the sink can shed; Three devices, one job; Swap the device; The edges; Twice the frequency; The coil kicks back; No diode; The coolest way; Nearly on
- **i5 The thyristor and phase control**: The firing angle. 14 screens, 14 pictures. Body `docs/courses/electrical/electronics/i5.body.final.html`
  - Shows: The one thing you should see is the shaded slice of each half, and the average read from it, shrink from 207 V to 104 V when you drag the bridge's firing angle from 0° to 90°.
  - Screens: Starting a motor; A diode with a gate; After the pulse; The firing angle; Fire at 60°; A controlled bridge; Fire at 120°; The triac; A fan on a dimmer; The charger; The power factor; Half the output; The soft starter; Gate stuck on
- **i6 Chopping DC: buck and boost**: The balancing inductor. 13 screens, 13 pictures. Body `docs/courses/electrical/electronics/i6.body.final.html`
  - Shows: The one thing you should see is the output voltage move until the inductor's two shaded areas are equal, settling at D × 48 V, when you drag the duty cycle.
  - Screens: Heat in a transistor; Chop it; Across the inductor; Two areas; Too low; The rule; From the battery; Ripple; Slower switching; Boost; Boost from the battery; Four times; A run-down battery
- **i7 Inverting: building AC from DC**: Sine from pulses. 14 screens, 14 pictures. Body `docs/courses/electrical/electronics/i7.body.final.html`
  - Shows: The one thing you should see is the pulses narrow and their average sine shrink, from the same fixed 540 V link, when you drag the reference’s depth down.
  - Screens: Volts per hertz; One leg; The leg's average; Sine meets triangle; At the zero; The H-bridge; The winding's average; The winding smooths it; Twice the carrier; Three legs, two knobs; 200 V at 25 Hz; Dead time; A longer gap; Three chains
- **i8 Living with power electronics**: The six-pulse current taken apart. 14 screens, 14 pictures. Body `docs/courses/electrical/electronics/i8.body.final.html`
  - Shows: The one thing you should see is the solid sum of sines square up into the rectifier's current block, and THD climb to 31%, when you add the 5th, 7th and higher harmonics one by one.
  - Screens: Blocks from sines; The 5th at 60 Hz; The gaps; Which can it draw?; One number, THD; Two harmonics; Charge after isolation; Drive B at 5 minutes; Leakage that cancels; A fuse blows; The insulated supply; An alarm at switch-on; Which RCD?; Threes in a neutral

## Generators and paralleling (electrical/generators) — feeds M10 (synchronous machines)

- **i1 The alternator: a turning field makes three phases**: The turning field. 13 screens, 13 pictures. Body `docs/courses/electrical/generators/i1.body.final.html`
  - Shows: The one thing you should see is each coil's wave making one cycle for each pole pair that sweeps past it, a north pole and then a south, when you turn the rotor round.
  - Screens: Still there?; One turn, one cycle; A parked pole; Three coils, three phases; B behind A; Two pole pairs; Cycles in a turn; Speed sets frequency; A 4-pole set; Speed or field; Back to 60 Hz; A slow 6-pole set; Speed for 50 Hz
- **i2 Excitation and the AVR: field current sets the voltage**: The AVR loop. 12 screens, 12 pictures. Body `docs/courses/electrical/generators/i2.body.final.html`
  - Shows: The one thing you should see is the voltage sagging under load and staying down with the AVR off, but coming back as the AVR raises the field up the open-circuit curve, when you drag the load up.
  - Screens: The open-circuit curve; Double the field; The exciter; What the AVR feeds; A load pulls it down; Field held, more load; The AVR brings it back; Full load; Where the AVR gets power; Through a short circuit; The load trips; A light load
- **i3 The loaded generator: synchronous reactance and the phasor**: The phasor drop. 14 screens, 13 pictures. Body `docs/courses/electrical/generators/i3.body.final.html`
  - Shows: The one thing you should see is E, the voltage inside, growing on a lagging load and shrinking on a leading one, while the AVR holds V, when you step the power factor.
  - Screens: Still there?; One phase; The drop in volts; The triangle; Half the current; Which needs more field; A lagging load; E at 0.8 lagging; A leading load; Field to zero; The AVR off; V with the AVR off; The load angle; The rating
- **i4 The governor: fuel, speed and droop**: The droop line. 13 screens, 11 pictures. Body `docs/courses/electrical/generators/i4.body.final.html`
  - Shows: The one thing you should see is the trace dip as the flywheel slows, then climb back as the fuel rises, settling lower on its droop line, when you tap a load step.
  - Screens: Still there?; Two torques; Predict the dip; A load step; How fast it slows; Back to 60 Hz; What changed; Droop; Half load; The set point; Choose a set point; Fault or design?; A 50 Hz set
- **i5 Synchronising: closing onto a live board**: The synchroscope bench. 14 screens, 13 pictures. Body `docs/courses/electrical/generators/i5.body.final.html`
  - Shows: The one thing you should see is the breaker shutting 50 ms after Close, wherever the pointer has got to, with the surge bar red far from 12, when you press Close as the pointer turns.
  - Screens: Still there?; The gap across a pole; Sixty degrees; Slip; One turn; A close out of step; Bottom of the dial; The advance angle; Late by; Phase sequence; Crossed phases; The relay; Trim before closing; Advance for 80 ms
- **i6 Load sharing: kW by fuel, kVAr by field**: Two sets, back to back. 16 screens, 16 pictures. Body `docs/courses/electrical/generators/i6.body.final.html`
  - Shows: The one thing you should see is set A's share of the kW growing while the board's frequency barely moves, when you raise A's governor setting with the two sets' droop lines back to back.
  - Screens: Real and reactive; More fuel, wider angle; Power from the angle; Two droop lines; A nudge to A; Half the nudge; How much more; Less droop; Unequal droops; Two flat lines; Voltage and kVAr; More field on A; Cross current; The neutrals; A's power factor; Share it back
- **i7 Protection: reverse power, a lost field and the short circuit**: The fault timeline. 14 screens, 13 pictures. Body `docs/courses/electrical/generators/i7.body.final.html`
  - Shows: The one thing you should see is each fault's own mark, kW or kVAr flowing into a set or the fault current dying away, when you drag the time cursor through the fault you picked.
  - Screens: A motor's voltage; The engine stops; B carries the rest; The reverse-power relay; A nuisance trip; The field is lost; Where it slips; A short circuit; The first current; Shunt or PMG; The shunt-fed set; Overload; How many steps; Which protection
- **i8 The generator set in a power system**: Starting the big motor. 15 screens, 13 pictures. Body `docs/courses/electrical/generators/i8.body.final.html`
  - Shows: The one thing you should see is the voltage fall at once by the sub-transient reactance's share, then climb back only as the AVR acts, when you press Start.
  - Screens: The starting current; The first instant; What the AVR does; The engine slows; A bigger motor; Will it get away?; Torque from voltage; Start softly; Star-delta at 1,200 kVA; More sets on; A second set at 900 kVA; After a blackout; The second set after a blackout; The engine's kW; A governor fault

## Insulated systems and earth faults (electrical/insulated-systems) — feeds M15 (earthing: IT systems)

- **i1 Where the star point goes: TN, TT and IT**: The star point switch. 12 screens, 12 pictures. Body `docs/courses/electrical/insulated-systems/i1.body.final.html`
  - Shows: The one thing you should see is the fault loop close through an earthed star point and trip, or find no way home to a floating one and run on, when you tap a fault onto the motor frame.
  - Screens: Two letters; Reading IT; TN: the loop closes; Why TN trips; TT: two electrodes; A TT fault; IT: no way home; A floating star point; High impedance; Why insulate?; Which system?; TN-S
- **i2 The first earth fault: the triangle shifts**: The shifting triangle. 12 screens, 12 pictures. Body `docs/courses/electrical/insulated-systems/i2.body.final.html`
  - Shows: The one thing you should see is the earth dot sliding to L1's tip as you drag the fault on L1 from open to solid. The triangle keeps its size, and L2 and L3 rise to 440 V to earth.
  - Screens: The star of windings; Between two lines; The hull as a dot; Before the fault; The triangle shifts; The star point; The motor runs on; What has changed; A fault part way; Reading the voltmeters; A 400 V supply; The first fault
- **i3 Earthed through capacitance**: The cable that is a capacitor. 12 screens, 12 pictures. Body `docs/courses/electrical/insulated-systems/i3.body.final.html`
  - Shows: The one thing you should see is the two healthy lines' charging currents swinging to 60° apart and adding head to tail to three times one line's healthy current when you switch the fault onto L1.
  - Screens: Every cable is a capacitor; Its reactance; Charging current; Adding the three; A fault on L1; The way back; It grows with the system; Ten drives; A person on L1; Small or big; A big system; The 480 V check
- **i4 The second fault**: Two faults through the hull. 12 screens, 12 pictures. Body `docs/courses/electrical/insulated-systems/i4.body.final.html`
  - Shows: The one thing you should see is a red loop through both feeders and the hull, carrying 440 ÷ (Z1 + Z2), when you drop a second fault on a different phase, but none on the same phase.
  - Screens: One fault already there; An earth fault, earthed; The same phase; Which trips nothing?; A different phase; The voltage round the loop; Two loops end to end; Loops of 0.4 and 0.6 Ω; A long run; A week with the alarm on; Earthed against insulated; Which motors can stop?
- **i5 Watching the insulation live**: Lamps and the monitor. 12 screens, 10 pictures. Body `docs/courses/electrical/insulated-systems/i5.body.final.html`
  - Shows: The one thing you should see is the monitor's dial falling below its alarm line while the three earth lamps stay equal. That happens when you switch on Damp everywhere and every phase's insulation falls equally.
  - Screens: Two watchers; A solid fault on L2; Damp everywhere; After a wash-down; Why DC?; A VLF test; Every leak in parallel; A 150 kΩ fault; Where to alarm; Which alarms sound?; Two monitors; Drives with filters
- **i6 Insulated DC: reading the two poles**: The two poles. 12 screens, 10 pictures. Body `docs/courses/electrical/insulated-systems/i6.body.final.html`
  - Shows: The one thing you should see is the negative's voltage to the hull falling and the positive's rising when you lower the negative's insulation resistance. The two always add to 220 V.
  - Screens: Two poles; A 24 V board; A leak on the negative; Which pole leaks?; A solid fault; Without a detector; Damp on both poles; After a wash-down; Your meter is a path; Two readings of 31.4 V; Two detectors; Current into the fault
- **i7 Finding the fault**: The hunt. 12 screens, 11 pictures. Body `docs/courses/electrical/insulated-systems/i7.body.final.html`
  - Shows: The one thing you should see is every feeder's clamp reading current at 60 Hz, but only F6's clamp showing the pulse, when you switch the clamp from 60 Hz to the slow injected pulse.
  - Screens: Open one at a time; A jump, not a nudge; The fault that vanished; Recovered, then healthy; A clamp on every feeder; The biggest reading; The slow pulse; Down to the circuit; Test it dead; What the monitor cannot see; The dead test in order; A fault on the long feeder
- **i8 Arcing faults, drives and safe working**: The restrike ladder. 12 screens, 12 pictures. Body `docs/courses/electrical/insulated-systems/i8.body.final.html`
  - Shows: The one thing you should see is L1's peaks to earth climbing from 2 to 4 times normal as each strike holds the star point further out, when you tap Strike on No losses but not on Heavy losses.
  - Screens: The arc goes out at a peak; Once the arc is out; The gap restrikes; The next peak; Losses damp the ring; Heavy losses; Filters on an insulated supply; A reading that jumps; Touching a floating supply; A healthy reading; Two sides of the argument; What the filter gave

## Measurement and test instruments (electrical/measurement) — feeds M1 (multimeters), M14 (instrumentation)

- **i1 What a meter really reads: average or true rms**: Two meters, one wave. 12 screens, 12 pictures. Body `docs/courses/electrical/measurement/i1.body.final.html`
  - Shows: The one thing you should see is the average-responding meter falling further behind the true-rms meter, and the crest factor climbing, when you narrow the rectifier's gulps. Their average shrinks with the width. Their rms shrinks only with its square root.
  - Screens: Heat from a sine; Two meters, one sine; A square wave; Narrow gulps; A battery charger; Crest factor; Trust 12 A?; A drive output; Which is faulty?; One rule, five waves; Half depth; Narrow gulps, true rms
- **i2 The meter is part of the circuit**: The meter as a resistor. 12 screens, 12 pictures. Body `docs/courses/electrical/measurement/i2.body.final.html`
  - Shows: The one thing you should see is the reading sag on the divider, and the ghost collapse, when you shrink the resistor inside the meter. Both happen for one reason. The meter's resistance takes its share of the voltage.
  - Screens: Recall: a capacitor at 50 Hz; A meter across a divider; A 1 MΩ meter; Shrink the meter; A stiff divider; The meter on amps; Burden on 12 V; A ghost voltage; A 1 MΩ meter on the ghost; Low impedance; A spare core; Low impedance on the divider
- **i3 Clamp meters: reading current through the jaw**: Inside the jaw. 13 screens, 13 pictures. Body `docs/courses/electrical/measurement/i3.body.final.html`
  - Shows: The one thing you should see is the winding's reading drop to zero when you switch the current to DC. The flux stays strong, and the Hall chip keeps reading. Only changing flux drives the winding.
  - Screens: A transformer clamp on AC; The winding on DC; Steady DC, then ripple; A charger's ripple; The Hall-effect clamp; Which clamp reads DC?; Zero the Hall-effect clamp; An unzeroed reading; A jaw held open; Open jaw on 80 A; Line and neutral together; Find a 2 mA leak; Clamp or tester?
- **i4 Safe instruments: the category, not just the volts**: The transient and the rating. 13 screens, 13 pictures. Body `docs/courses/electrical/measurement/i4.body.final.html`
  - Shows: The one thing you should see is a CAT II 1000 V meter flash over and a CAT III 600 V meter survive when you fire at the distribution board, with the spike standing above the CAT II line.
  - Screens: The supply and its categories; A spike from the source; Where is the spike fiercest?; CAT II 1000 V at the distribution board; Which meter for 400 V?; Each meter at each point; Meters for the main board; The leads count too; A CAT IV meter on CAT II leads; A meter left on amps; On amps across two lines; An insulated supply; Still on amps
- **i5 Insulation testers: volts, microamps and the guard**: Three paths, one meter. 15 screens, 15 pictures. Body `docs/courses/electrical/measurement/i5.body.final.html`
  - Shows: The one thing you should see is the reading jump from 45.5 MΩ to the insulation's own 500 MΩ when you connect the guard. The surface current then goes round the meter instead of through it.
  - Screens: A source and a meter in one box; A reading from a current; A capacitor at rest; The cable charges first; Still climbing; Dirt on the terminal board; Two paths, one meter; The guard; Dirtier, but guarded; A drive left connected; What next?; The charge left behind; The test is done; Find the surface path; Where is the low resistance?
- **i6 Oscilloscopes: seeing the wave, safely**: The screen and the clip. 17 screens, 17 pictures. Body `docs/courses/electrical/measurement/i6.body.final.html`
  - Shows: The one thing you should see is a red current path through the scope to its earth pin when you put a passive probe's ground clip on the drive's bus. The clip is wired to earth.
  - Screens: Volts per division; Read a peak; Recall: a period; Time per division; Find the frequency; The trigger; A smeared trace; The probe ratio; The real peak; The probe loads the circuit; A loaded divider; The clip is an earth; Lift the earth?; The differential probe; The bus on screen; A socket's wave; The calibrator square
- **i7 How far to trust the number**: The window round the reading. 17 screens, 17 pictures. Body `docs/courses/electrical/measurement/i7.body.final.html`
  - Shows: The one thing you should see is the fixed digits part take over the reading's window, until the window is over a tenth of the reading, when you drag the reading down the 600.0 V range.
  - Screens: Still there; The window; A 230 V reading; Down the range; Low on the range; A lower range; A 24 V battery; More digits; Two meters; The conditions; Out of date and hot; Against a limit; Close to the limit; Repeats; Twenty-five readings; A gulpy current; A loaded divider

## Motor starting, control and protection (electrical/motor-control) — feeds M10 (starting, VFDs), M14 (control)

- **i1 The control circuit: stations, two-wire and three-wire**: The live ladder. 15 screens, 13 pictures. Body `docs/courses/electrical/motor-control/i1.body.final.html`
  - Shows: The one thing you should see is the lit path to the coil staying broken on three-wire control but coming straight back on two-wire control, when you tap Supply lost.
  - Screens: The rung; After a loss; Two-wire control; Two-wire, after a loss; Side by side; Which suits two-wire?; Release or protection; A steering pump; All at once; Four pumps restart; More stations; Stops in parallel; A broken wire; A Stop after the coil; Emergency stop, reset
- **i2 Interlocks and reversing: two contactors that must never close together**: The reversing starter. 15 screens, 15 pictures. Body `docs/courses/electrical/motor-control/i2.body.final.html`
  - Shows: The one thing you should see is R closing on top of F with no interlock and joining two lines in a red flash, but held out by F's open contact or the lever once they are on, when you press Reverse.
  - Screens: One motor, two contactors; Still there?; Reverse on top of Forward; The electrical interlock; A test link left in; The mechanical interlock; Welded tips; A broken wire; Which fails safe?; A permissive; The pump is off; Reversing on the run; Reversed on the run; Reverse never works; The pump drops out
- **i3 Why starting current matters: the torque gap and the dip**: The torque gap. 15 screens, 14 pictures. Body `docs/courses/electrical/motor-control/i3.body.final.html`
  - Shows: The one thing you should see is the motor's torque curve shrink as the square of the supply voltage, drop below a loaded conveyor's line and stall the dot in red, when you drag the supply voltage down.
  - Screens: Two curves, one gap; Still there?; Where the curves cross; More inertia; Time at high current; The other motors; A 30% dip; A 20% dip; A loaded conveyor; The lowest voltage; Stalled, still drawing current; A weak motor; Two ways to go wrong; The conveyor stalls; A 15% dip
- **i4 Star-delta and autotransformer: less voltage, a third of the current**: The changeover. 17 screens, 17 pictures. Body `docs/courses/electrical/motor-control/i4.body.final.html`
  - Shows: The one thing you should see is the line current run at a third of the direct-start level in star, then jump nearly to the full direct-start level at delta, when you drag the changeover speed below 75% and press Start.
  - Screens: Two connections; The phase voltage; Two cuts; A fan motor; Torque as the square; A bigger motor; The changeover; Too early; The dwell; In practice; Out of step; The worst case; The autotransformer; The 80% tap; A loaded conveyor; The overload; A hard dip
- **i5 Soft starters, and when a drive is the better answer**: The ramp. 17 screens, 17 pictures. Body `docs/courses/electrical/motor-control/i5.body.final.html`
  - Shows: The one thing you should see is the voltage reach full at the end of the ramp, with the heavy compressor’s dot still climbing the torque graph and reaching speed seconds later, when you load the compressor and press Start.
  - Screens: A later firing angle; The ramp; At 50%; Torque as the square; At 20%; Too low to start; When it turns; The current limit; Held at 4 times; A limit too low; Ramp time is not start time; A longer ramp; A drive; A ventilation fan; A soft stop; Choosing a starter; A humming compressor
- **i6 Overload: heat, not current**: The heat store. 16 screens, 16 pictures. Body `docs/courses/electrical/motor-control/i6.body.final.html`
  - Shows: The one thing you should see is the winding's trace climb past the red insulation line while the relay's dashed trace stays level, because the current has not changed, when you block the cooling fan at rated current.
  - Screens: Recall: the heat store; Past the line; At 1.1 times; The relay; Setting the relay; Trip class; The class test; A heavy start; Trips on every start; A locked rotor; A quick pump; A blocked fan; The thermistor; Thermistor alone; Reset refused; Tripped, yet running
- **i7 Motor protection relays: a lost phase, unbalance, a stall and an earth fault**: The three currents. 15 screens, 15 pictures. Body `docs/courses/electrical/motor-control/i7.body.final.html`
  - Shows: The one thing you should see is the triangle of three current arrows bending into a different shape for each fault, with the matching relay timer filling first, when you pick a fault and drag the time cursor.
  - Screens: Recall: three currents; The triangle; A blown fuse; Lost phase running; A light load; Lost phase at start; Locked on two lines; Voltage unbalance; Measuring unbalance; Jammed load; What a jam element adds; Earth fault; An insulated supply; Unbalance in the currents; Equal currents, yet a trip
- **i8 Stopping and braking: where the energy goes**: Where the energy goes. 18 screens, 12 pictures. Body `docs/courses/electrical/motor-control/i8.body.final.html`
  - Shows: The one thing you should see is the fan's 344 kJ energy bar draining to a different place for each method, fast or slow, and plugging running on into reverse in red, when you pick a method and press Stop.
  - Screens: Recall: the disc; Where the energy goes; A smaller fan; Coasting; Half speed; DC injection; Holding a hoist; Dynamic braking; A centrifuge; Regenerative braking; Reversed on the run; Plugging; The supply fails; Power lost; A windlass; Plugging current; Starting in star; Setting the overload

## Electric motors: what you need on each one (electrical/motors) — feeds M10

- **i1 The three-phase induction motor**: Seen from the rotor. 16 screens, 14 pictures. Body `docs/courses/electrical/motors/i1.body.final.html`
  - Shows: The one thing you should see is the field slide past the rotor bars more slowly, and the slip, rotor current and torque shrink towards zero, when you drag the load off.
  - Screens: The three-phase induction motor; Do you still have it?; How it works; Synchronous speed; Slip; Seen from the rotor; Check; Speed and poles; Starting current; Torque and stalling; Power factor; Unloaded current; Where it is used; Faults; Tests; Find the fault
- **i2 The DOL starter**: Your DOL starter, live. 16 screens, 11 pictures. Body `docs/courses/electrical/motors/i2.body.final.html`
  - Shows: The one thing you should see is the latching contact (7) keeping the coil fed after Start springs back, until its circuit opens and it drops out for good, when you press and release Start.
  - Screens: The DOL starter; How it works; What stops it; The starter, live; Check; How it behaves; Where it is used; Star-delta; Star-delta worked; Star start; Star-delta overload; What star-delta needs; Faults and tests; Coil faults; The wrong coil; Find the fault
- **i3 The variable speed drive**: V/f: drag the frequency. 15 screens, 10 pictures. Body `docs/courses/electrical/motors/i3.body.final.html`
  - Shows: The one thing you should see is the voltage falling in step with the frequency, so the volts per hertz and the flux hold level up to 50 Hz, when you drag the frequency down.
  - Screens: The variable speed drive; Do you still have it?; Speed from frequency; How it works; The V/f rule; Volts per hertz; Check; Above base speed; Field weakening worked; How it behaves; Fan power; Where it is used; Safe to work on; Faults and tests; Find the fault
- **i4 The split-phase motor**: Two windings, one turning field. 14 screens, 13 pictures. Body `docs/courses/electrical/motors/i4.body.final.html`
  - Shows: The one thing you should see is the field's tip going round while the two currents are out of step, and only pulsing along one line when they are not, when you press Start.
  - Screens: The split-phase motor; One winding only pulses; How it works; How far each lags; When the switch opens; The turning field; Check; Torque at the start; Why it keeps running; How it behaves; Where it is used; Faults and tests; Reading the windings; Find the fault
- **i5 The capacitor-start motor**: A capacitor in the start winding. 16 screens, 15 pictures. Body `docs/courses/electrical/motors/i5.body.final.html`
  - Shows: The one thing you should see is the angle between the two winding currents open towards 90° and the starting torque rise to a peak then fall, when you drag the start capacitor.
  - Screens: The capacitor-start motor; Do you still have it?; How it works; Why the angle matters; The capacitor worked; The start current worked; The torque worked; A capacitor in the start winding; Check; How it behaves; What keeps it running; Where it is used; Two related motors; Discharge it safely; Faults and tests; Find the fault
- **i6 The DC series motor**: One current: field, torque, speed. 13 screens, 12 pictures. Body `docs/courses/electrical/motors/i6.body.final.html`
  - Shows: The one thing you should see is the field weaken, the torque fall with the current squared and the speed climb into the red when you drag the load current down.
  - Screens: The DC series motor; How it works; Torque goes with current squared; The back-emf; The starting current; Speed goes with one over the current; One current: field, torque, speed; Check; How it behaves; Reversing it; Where it is used; Faults and tests; Find the fault
- **i7 The DC shunt motor**: Load it, weaken the field. 18 screens, 17 pictures. Body `docs/courses/electrical/motors/i7.body.final.html`
  - Shows: The one thing you should see is the field hold steady and the speed dip only slightly, as the back-emf falls a little and the armature current rises, when you drag the load up.
  - Screens: The DC shunt motor; Do you still have it?; How it works; The supply's two shares; Work out the back-emf; Back-emf sets the speed; More load, more torque; Load it, weaken the field; Check; Weaken the field; The weak-field speed; Above base speed; How it behaves; Speed regulation; Where it is used; Start it safely; Faults and tests; Find the fault
- **i8 The DC compound motor**: Slide between shunt and series. 16 screens, 15 pictures. Body `docs/courses/electrical/motors/i8.body.final.html`
  - Shows: The one thing you should see is the flux running light fall and the no-load speed climb towards a series motor's, while the flux and torque at heavy current rise, when you slide the series share up.
  - Screens: The DC compound motor; How it works; Two fields, one flux; More flux, more torque; Back-emf and E; Speed: back-emf over flux; Between shunt and series; Check; How it behaves; Speed regulation; Where it is used; When the fields fight; Less flux, more speed; Reversing it; Faults and tests; Find the fault

## HV Subsea Cable Testing (electrical/subsea-cable-testing) — feeds M8 (cables, ageing), M16 (testing)

- **i1 The cable, and making it safe to test**: A capacitor kilometres long. 17 screens, 15 pictures. Body `docs/courses/electrical/subsea-cable-testing/i1.body.final.html`
  - Shows: The one thing you should see is the core's voltage creeping back, as charge held in the XLPE drifts out to the conductor, when you lift the earth straight after a discharge.
  - Screens: Making a cable safe to test; Do you still have it?; What it is for; Each test checks a layer; Your body at 55 V; A core is a capacitor; Left at the peak; The energy at the peak; Worked example; Charge creeps back; Check; The live string beside it; Earth both ends; Section A 1(a); Section A 1(b); Section B; Changed numbers
- **i2 Phases and conductors: the four-wire measurement**: Four wires, three loops. 20 screens, 18 pictures. Body `docs/courses/electrical/subsea-cable-testing/i2.body.final.html`
  - Shows: The one thing you should see is the lead and contact resistance dropping out of the reading when you move the voltage measurement from the meter's own leads to P probes inside the C clamps.
  - Screens: Proving the conductors; Do you still have it?; What it is for; Phase ID; Two wires read high; The why; Check; Three loops, three cores; One core from three loops; Worked example; L2, L3 and the check; Compare the three cores; The link counts too; A cold cable reads low; Correct it to 20 °C; Section A 2(a); Section A 2(b); Section A 2(c); Section B; Changed numbers
- **i3 Insulation resistance over ten minutes: IR, DAR and PI**: Ten minutes on one core. 20 screens, 18 pictures. Body `docs/courses/electrical/subsea-cable-testing/i3.body.final.html`
  - Shows: The one thing you should see is the IR curve flattening, and PI and DAR falling towards 1, when you step the insulation from dry to wet, while the 1-minute reading still clears the client's figure.
  - Screens: Insulation resistance: IR, DAR and PI; Do you still have it?; What it is for; Three currents; The reading climbs; Water flattens the climb; Two ratios; Read the bands; Warmth pulls a reading down; A ratio cancels it; Check; After the test: discharge; Earth it five times as long; Worked example; Read it beside its sisters; Section A 3(a); Section A 3(b); Section A 3(c); Section B; Changed numbers
- **i4 The sheath test: 4 kV per millimetre**: The sheath at 4 kV per mm. 16 screens, 14 pictures. Body `docs/courses/electrical/subsea-cable-testing/i4.body.final.html`
  - Shows: The one thing you should see is the test voltage rising 4 kV per millimetre to the 10 kV cap at 2.5 mm, then staying flat while the stress falls, when you drag the sheath thickness.
  - Screens: The sheath test; Do you still have it?; What it is for; Stress is volts per millimetre; The rule: 4 kV per mm, at most 10 kV; Check; Other levels you will meet; Link the metal layers; Where the leads go; Worked example: set it up; Worked example: the voltage; Worked example: make it safe; Section A 4(a); Section A 4(b); Section B; Changed numbers
- **i5 VLF withstand: why 0.1 Hz**: Charging a core at 0.1 Hz. 19 screens, 17 pictures. Body `docs/courses/electrical/subsea-cable-testing/i5.body.final.html`
  - Shows: The one thing you should see is one String B core's charging current at 76 kV falling 500 times, from 12.61 A to 25.21 mA, when you step the frequency from 50 Hz down to 0.1 Hz.
  - Screens: VLF withstand; Do you still have it?; What it is for; What a pass tells you; The why: 0.1 Hz; The rule; Work it to a number; Why not DC?; What the set can drive; The set's voltage; Long cables, lower frequency; Check; Worked example; Running the test; Section A 5(a); Section A 5(b); Section A 5(c); Section B; Changed numbers
- **i6 TDR: reading the reflections**: Reading L2's echoes. 20 screens, 18 pictures. Body `docs/courses/electrical/subsea-cable-testing/i6.body.final.html`
  - Shows: The one thing you should see is the end of L2's trace flipping from a downward to an upward peak, while the fault's dip at 11.43 µs stays down, when you switch the far end from linked to open.
  - Screens: TDR; Do you still have it?; What it is for; What the pulse bumps into; Open and short; A joint; Other shapes on a trace; A fault: two paths in parallel; Read L2's trace; Check; What a TDR cannot see; Halve the round trip; Set the velocity on a known length; Worked example: set it up; Worked example: a velocity error; Section A 6(a); Section A 6(b); Section A 6(c); Section B; Changed numbers
- **i7 LIRA: the cable's impedance spectrum**: L2's spectrum and its spot. 20 screens, 18 pictures. Body `docs/courses/electrical/subsea-cable-testing/i7.body.final.html`
  - Shows: The one thing you should see is a shorter round trip widening the ripple on L2's spectrum and sliding its spot along the cable, when you drag the local change towards the OSS.
  - Screens: LIRA; Do you still have it?; What LIRA does; When you use it; Why a cable rings; The dips come every v ÷ 2L; Length moves the dips; What a damaged spot does; The echo makes a ripple; The ripple rule, worked; From ripple to spot; Check; What a spot's DNORM says; Worked example: set it up; Worked example: ripple to place; Section A 7(a); Section A 7(b); Section B; Changed numbers; The job, end to en

## Transformers and magnetism (electrical/transformers) — feeds M3 (magnetism), M9

- **i1 Current makes a field**: The grip and the hoop. 12 screens, 12 pictures. Body `docs/courses/electrical/transformers/i1.body.final.html`
  - Shows: The one thing you should see is the hoop's flux halve, with the coil's field still at 5 mT, when you tilt the hoop 60° from square-on.
  - Screens: Round a wire; Above the wire; A loop, then a coil; Which end?; Flux through a hoop; A wider hoop; Tilt the hoop; What the field did; Out from the wire; Four times as far; A tilted hoop; Reverse the current
- **i2 The magnetic circuit: iron, saturation and loss**: The core and its curve. 13 screens, 13 pictures. Body `docs/courses/electrical/transformers/i2.body.final.html`
  - Shows: The one thing you should see is the dot barely rise along the flat, from 1.54 T to 1.60 T, with the ring's small magnets nearly all in line, when you double the current from 1 A to 2 A.
  - Screens: Still there?; Iron or air; Double the current; The knee; Five thousand times; A gap; Half a millimetre; Round a loop; Wide or thin; Eddy currents; Thinner sheets; Find the knee; At zero current
- **i3 Changing flux makes a voltage**: Move the flux. 13 screens, 13 pictures. Body `docs/courses/electrical/transformers/i3.body.final.html`
  - Shows: The one thing you should see is the secondary's meter fall to zero when you hold the primary's current at 2 A, though the core's flux stays at 5 mWb.
  - Screens: A turning coil; Move the flux; Hold it still; Against the change; A falling flux; Switch to AC; Volts from flux; Fix the voltage; More turns; Switch to DC; Steady current; A steady rise; A lower frequency
- **i4 The ideal transformer: turns, volts and amps**: The turns ratio. 13 screens, 13 pictures. Body `docs/courses/electrical/transformers/i4.body.final.html`
  - Shows: The one thing you should see is the primary's current rise to 6.01 A when you drag the load from 10 Ω to 5 Ω. It cancels the secondary's 5290 ampere-turns. The flux stays at 1.88 mWb.
  - Screens: Size of a load; Volts follow turns; A 24 V winding; Close the switch; The 440 V side; Power in, power out; A 3 kW heater; The flux holds; A heavier load; Seen from the supply; A 2.5 Ω load; Through the windings; A step-up
- **i5 The real transformer: losses, tests and efficiency**: Where the watts go. 13 screens, 12 pictures. Body `docs/courses/electrical/transformers/i5.body.final.html`
  - Shows: The one thing you should see is the copper-loss bar fall from 400 W to match the flat 100 W iron-loss bar, and efficiency peak, while the flux bar holds still, when you drag the load from 100% to 50%.
  - Screens: The top of a curve; Two branches; At 75% load; Iron stays put; Iron at full load; Efficiency; Half load; The peak; Another transformer; Two tests; Flux in the test; A big unit, a light load; Setting up the test
- **i6 Regulation and percentage impedance**: The drop inside the windings. 14 screens, 10 pictures. Body `docs/courses/electrical/transformers/i6.body.final.html`
  - Shows: The one thing you should see is the output arrow shorten most at 0.8 lagging, to 109.25 V, and pass its 115 V no-load length at 0.5 leading, when you step the power factor from lagging to leading.
  - Screens: Two at right angles; Loading; Full load, unity; The deepest sag; Regulation at unity; Predict: leading; Leading; Above no load; A quick rule; Another transformer; Percentage impedance; A 4% unit; Leading, another unit; Choosing an impedance
- **i7 Three-phase transformers and vector groups**: The clock and the paralleling switch. 14 screens, 10 pictures. Body `docs/courses/electrical/transformers/i7.body.final.html`
  - Shows: The one thing you should see is the LV hand jump from twelve to eleven o'clock, and the name change from Yyn0 to Dyn11, when you switch the HV winding from star to delta.
  - Screens: Star phase voltage; Both sides star; Hour to degrees; Delta on the HV side; Turns per limb; Whole hours; Ahead or behind; Two on one board; Two hours apart; Circulating current; Four per cent each; Twelve pulses; Swap a Dyn1; A matching partner
- **i8 Transformers on the job**: The knee on the job. 14 screens, 10 pictures. Body `docs/courses/electrical/transformers/i8.body.final.html`
  - Shows: The one thing you should see is the flux overshoot the knee to twice its normal peak and the current spike red, when you switch on at a voltage zero instead of a peak.
  - Screens: An empty capacitor; Switching on at a zero; Flux left in; At a peak; A trip on closing; A current transformer; Volts for 5 A; An open secondary; Changing a meter; No isolation; Share transformed; Secondary turns; A short at the terminals; Shorting a VT

## Calculus you will actually use (maths/calculus-fundamentals)

- **i3 The derivative as a function**: A slope tracker. 17 screens, 17 pictures. Body `docs/courses/maths/calculus-fundamentals/i3.body.final.html`
  - Shows: The one thing you should see is the tangent's slope at each point dropping a dot on the graph below, and the dots tracing the straight line f′(x) = 2x, when you drag the point along y = x².
  - Screens: Slopes at 1, 2 and 3 s; The slope at 4 s; A rule for every x; Put a number in; At 5 s; Grow the square; Divide by h; Why 2x: a growing square; A side of 5; Left of zero; The slope at −1; A straight line; The cable drum; How fast an area grows; A growing plate; Each curve, its own rule; A new curve
- **i4 The power rule**: Powers and their slopes. 15 screens, 15 pictures. Body `docs/courses/maths/calculus-fundamentals/i4.body.final.html`
  - Shows: The one thing you should see is the cube's new volume shrinking to just its three slabs, so the slope settles on 3x², the power rule's n × xⁿ⁻¹ for n = 3, when you shrink the step h.
  - Screens: The cube's new pieces; Why 3x²: a growing cube; A cube of side 4 cm; The power rule; Any power of x; x⁵ at x = 2; A number in front; 5x³ step by step; 4x³ at x = 2; Lifting a curve; x² + 9 at x = 3; One term at a time; Four terms at x = 2; The boat at 2 s; Optional: the chain rule
- **i5 Rates on the job**: Rates on linked graphs. 16 screens, 16 pictures. Body `docs/courses/maths/calculus-fundamentals/i5.body.final.html`
  - Shows: The one thing you should see is the current dot below following the voltage graph's slope, not its height, dropping to zero where the voltage holds steady, when you drag the point along a capacitor's voltage graph.
  - Screens: Q = It, a steady current; A steady 3 C each second; The current at 4 s; A capacitor; Held at 50 V; Charging through a resistor; The largest current; A coil; Switched off fast; Velocity; Term by term; Charge, mixed; Velocity and acceleration; The trolley at the top; Three steps for a capacitor; A capacitor, mixed
- **i6 Highest and lowest**: The slope tracker over a top. 20 screens, 20 pictures. Body `docs/courses/maths/calculus-fundamentals/i6.body.final.html`
  - Shows: The one thing you should see is the tangent lying level and the slope readout passing through zero, the dot below crossing the axis, just as P rides over the top, when you drag P along the area curve.
  - Screens: Set up the tape; Tape round a work area; The largest area; The slope of the slope; A top or a bottom; A flat point at 2; Flat, but not a turn; A flat point at 1; Power into a load; Most power to a load; The load matches the source; A 24 V source; Set up the box; Expand and differentiate; The largest box; Reading the readout; Put it back in; The lowest value; Differentiate twice; Flat at 2 on x³ − 
- **i7 Integration, the reverse**: A family of curves. 15 screens, 15 pictures. Body `docs/courses/maths/calculus-fundamentals/i7.body.final.html`
  - Shows: The one thing you should see is the curve sliding up and down, every point lifted by the same c, while its tangent at x = 2 keeps the same slope, 4, when you drag the slider for c.
  - Screens: Forwards and backwards; Whose derivative is 2x?; Add one, then divide; Whose derivative is x³?; Term by term; Integrate 4x³ − 6x + 2; One power will not go; Differentiating loses a number; A family of curves; The whole family; Write it with ∫; One known value; A boat from 10 m out; Through 5 at x = 1; Charge at 2 s
- **i8 Adding up: the definite integral**: Bars that become an area. 14 screens, 14 pictures. Body `docs/courses/maths/calculus-fundamentals/i8.body.final.html`
  - Shows: The one thing you should see is the slivers between bars and curve shrinking as the running total settles on 8 C, what t³ gives from 0 s to 2 s, when you slide the bars from 4 to 100.
  - Screens: A steady current; A steady speed; Cut it into bars; One bar; Thinner bars; The reverse rule; Write it with two ends; From 1 s to 2 s; Mid-height bars; Three mid-height bars; Below the axis; Back to nothing; From 1 s to 4 s; Net charge, 0 s to 5 s
- **i10 Mean and RMS values**: Mean and RMS from the area. 16 screens, 16 pictures. Body `docs/courses/maths/calculus-fundamentals/i10.body.final.html`
  - Shows: The one thing you should see is the squared sine wave's humps above 50 A² dropping exactly into its dips, leaving a flat band at half the peak squared, when you slide the fold across.
  - Screens: What the mean is; The mean value; A mean current; A whole cycle; Mean of a sine wave; Half a cycle; What RMS means; Square, mean, root; A steeper ramp; The fold; A sine voltage; Form factor; Its form factor; Back to the peak; From RMS to peak; A sawtooth

## Complex numbers, from j to AC circuits (maths/complex-numbers)

- **i2 The complex plane, and adding**: Arrows on the plane. 13 screens, 6 pictures. Body `docs/courses/maths/complex-numbers/i2.body.final.html`
  - Shows: The one thing you should see is the across parts adding on their own and the up parts adding on their own, as the second arrow slides onto the first one's tip, when you drag either arrow's tip.
  - Screens: The complex plane; Read a dot; Four quarters; Read an arrow; Tip to tail; (2 + j3) + (4 − j1); Lengths do not add; (−3 + j2) + (1 − j4); Taking away; (4 + j1) − (1 − j3); Either order; (−2 + j5) + (2 − j5); w = (5 + j1) − (2 + j3)
- **i7 Impedance: Z = R + jX**: The impedance builder. 13 screens, 6 pictures. Body `docs/courses/maths/complex-numbers/i7.body.final.html`
  - Shows: The one thing you should see is the coil's arrow growing upwards and the capacitor's shrinking, swinging Z from below the real axis to above it, when you raise the frequency.
  - Screens: Coil up, capacitor down; A 10 Ω capacitor; Why straight up; Current crossing zero; The builder; At 100 Hz; Length and angle; 8 Ω with a 6 Ω coil; Coil against capacitor; All three in series; Back to parts; 5∠−53.13° in parts; At double the frequency
- **i8 Ohm's law with j: series and parallel**: The circuit's phasor diagram. 13 screens, 5 pictures. Body `docs/courses/maths/complex-numbers/i8.body.final.html`
  - Shows: The one thing you should see is the current arrow I shrinking by Z's length and swinging back from the fixed supply arrow V by Z's angle, when you drag the tip of Z.
  - Screens: Ohm's law with j; Dividing by Z; Measured from what?; Drag Z; A capacitor instead; The part voltages; Two meter readings; Side by side; Two 23 A branches; Product over sum; A capacitor in series; Two equal branches; From the current to Z

## Differential equations, from cooling to resonance (maths/differential-equations)

- **i2 Decay: separate and integrate**: Equal times, equal fractions. 13 screens, 12 pictures. Body `docs/courses/maths/differential-equations/i2.body.final.html`
  - Shows: The one thing you should see is end ÷ start holding at 0.607 while both end voltages fall, when you drag a 1 s window along the discharge curve.
  - Screens: A rate in proportion; The rate at 3 V; Equal times, equal fractions; A window at 3 s; Separate the variables; Separate a decay rule; Integrate both sides; Pick the curve; Put it back; Which rule?; The time constant; A coil lets go; Growth over one τ
- **i3 Steady state plus a dying transient**: The steady line and the gap. 14 screens, 13 pictures. Body `docs/courses/maths/differential-equations/i3.body.final.html`
  - Shows: The one thing you should see is the shaded gap to the steady line shrinking to 0.368 of itself at every τ mark when you drag the time marker along a coil's switched-on current.
  - Screens: Switch on; Where the climb stops; The steady line and the gap; The rate at 1.2 A; The gap at each τ; After one τ; Split; Another route; The supply drops; Your own run; A bigger coil; One curve for all three; A motor runs up; A tank settles
- **i4 One small step at a time: Euler's method**: The stepper. 13 screens, 13 pictures. Body `docs/courses/maths/differential-equations/i4.body.final.html`
  - Shows: The one thing you should see is the hatched drift between the straight steps and the faint exact curve shrink when you pick smaller step sizes for the capacitor's discharge.
  - Screens: One step; The next step; The drift; Smaller steps; Step size; Halve the step; Too big a step; One big step; A tank; One tank step; The coil, stepped; Why it swings; What next
- **i5 The spring and the circuit: one equation**: Spring and circuit, side by side. 13 screens, 13 pictures. Body `docs/courses/maths/differential-equations/i5.body.final.html`
  - Shows: The one thing you should see is the mass and the capacitor's charge tracing one curve, with the inertia, loss and store bars adding to zero, when you move the time marker along it.
  - Screens: The spring; Let go; The circuit; A stiffer spring; Side by side; Which way?; Three terms; The hidden bar; Two starts; An empty capacitor; Match the spring; From the equation; The bottom of a swing

## Exponentials and logarithms (maths/exponentials-and-logarithms)

- **i1 Growth by multiplying**: Add or multiply. 13 screens, 13 pictures. Body `docs/courses/maths/exponentials-and-logarithms/i1.body.final.html`
  - Shows: The one thing you should see is the multiplying column's rises growing every step while the adding column's stay the same, so it starts behind and then races past, when you step both columns forward.
  - Screens: Add or double; Guess step 10; Dots on a graph; One step on; 5% a year; The factor for 5%; Halving; Losing value; Between the steps; Half a step; Which is exponential?; 9% a day; Passing 30 V
- **i2 The number e**: Split the year. 13 screens, 13 pictures. Body `docs/courses/maths/exponentials-and-logarithms/i2.body.final.html`
  - Shows: The one thing you should see is the year's total settling on 2.718 while the staircase hugs a smooth curve, when you split the year's 100% growth into more and more parts.
  - Screens: One part or two; Four quarters; More and more parts; Every hour; Never pausing; Two years; A smaller rate; The factor at 5%; A minus in the power; The capacitor; Three ways; At 6% for a year; Slope equals height
- **i3 The time constant: capacitors and cooling**: The shrinking gap. 13 screens, 13 pictures. Body `docs/courses/maths/exponentials-and-logarithms/i3.body.final.html`
  - Shows: The one thing you should see is the gap bar keeping 0.368 of itself at every time constant, whatever R and C are set to, when you drag the time handle from 1τ to 2τ to 3τ.
  - Screens: One time constant; Two time constants; R and C set the pace; 400 V after 10 s; Charging; Charging, two time constants; Never quite full; 400 V after five; Cooling; After 10 minutes; 5 V for 100 s; Find RC; Oil after 40 minutes
- **i4 Logarithms: the power you need**: The power ruler. 13 screens, 13 pictures. Body `docs/courses/maths/exponentials-and-logarithms/i4.body.final.html`
  - Shows: The one thing you should see is the power below the pointer going up by 1 each time the number above it is multiplied by the base, when you drag the pointer along the ruler from mark to mark.
  - Screens: Powers of ten; Which log?; Between the marks; Where 5 sits; The ruler of 2s; A log is a number; The ruler of e; Natural log of 10; Left of 1; A negative number; The fold; A small number; Fold a point
- **i5 The log laws and decibels**: The slide rule. 14 screens, 14 pictures. Body `docs/courses/maths/exponentials-and-logarithms/i5.body.final.html`
  - Shows: The one thing you should see is the bottom ruler reading the two numbers multiplied while their two lengths add end to end, when you slide the top power ruler along the bottom one.
  - Screens: Two power rulers; Four times five; The product law; A sum inside; Slide back to divide; Taking logs away; Powers; A square; Counting lengths; Which divides; Decibels; Five decibels; Two stages; Forty over four
- **i6 Solving exponential equations**: Read the time back. 14 screens, 14 pictures. Body `docs/courses/maths/exponentials-and-logarithms/i6.body.final.html`
  - Shows: The one thing you should see is the undoing machine's time landing exactly under the point where the level line crosses the curve, when you drag the level line to a new target voltage.
  - Screens: A known voltage; Which comes off first?; Run it backwards; Down to 200 V; Both sides; The next line; Any base; Doubling at 5%; Cooling, last step first; The first step here; An unknown inside a log; Two logs; Halving every 10 s; Checking once a minute
- **i7 Log graphs: curved laws as straight lines**: Straighten the curve. 14 screens, 13 pictures. Body `docs/courses/maths/exponentials-and-logarithms/i7.body.final.html`
  - Shows: The one thing you should see is curved readings sliding onto a straight line whose gradient reads the unknown power, when you switch the right axes to logs.
  - Screens: Two switches; Where 5 sits; Why it goes straight; The straight-line form; Lay the line; Turn it back; The capacitor; Which plot is straight?; The capacitor's line; The start of a discharge; The lamp; Which law?; Read the power; A reading off the line

## Functions and graphs you will actually use (maths/functions-and-their-graphs)

- **i1 The function machine**: The machine and its trail. 12 screens, 12 pictures. Body `docs/courses/maths/functions-and-their-graphs/i1.body.final.html`
  - Shows: The one thing you should see is each number you drop in passing through the machine's steps and landing as one table row and one dot on the graph, one output for each input, when you drag it in.
  - Screens: In, through, out; Feed in 2; f of 5; A negative input; The dots line up; Feed in a + 1; No formula at all; Is the log a function?; Two outputs; Always 3; The 4 to 20 mA loop; Power in a resistor
- **i3 Five families of graphs**: The family gallery. 13 screens, 13 pictures. Body `docs/courses/maths/functions-and-their-graphs/i3.body.final.html`
  - Shows: The one thing you should see is the point riding each family's curve as the table fills in with its rule's outputs, and a level line cutting the square twice but the cube once, when you drag x and then the level line.
  - Screens: The line; Spot the line; The square; Double the current; The cube; Half speed; The one-over; Double the resistance; The square root; A quarter of the difference; The level line; Which currents; A gas squeezed
- **i4 Domain and range**: Shadows on the axes. 13 screens, 13 pictures. Body `docs/courses/maths/functions-and-their-graphs/i4.body.final.html`
  - Shows: The one thing you should see is the graph's shadow bands on the input axis and the output axis growing and shrinking, and the machine answering 'no value' at a refused input, when you drag the graph's ends or the input pointer.
  - Screens: The transmitter; A hump; The square root; Refused; The one-over; Never given; Asymptotes; A narrower level; The square; Ends are not enough; The flow meter; A 12 V supply; Two machines
- **i7 One machine feeding another**: Two machines in a chain. 13 screens, 13 pictures. Body `docs/courses/maths/functions-and-their-graphs/i7.body.final.html`
  - Shows: The one thing you should see is the number on the join between the two machines change, and a different output drop out, when you flip the switch that swaps their order.
  - Screens: Two machines; Your turn; Swap them; Lesson 1's machine; f of g of x; Inside first; The flow meter; 8 mA; A root too many; Two roots at 8 mA; No value; Root first; Square, slid
- **i8 Undoing a machine**: The machine and its mirror. 14 screens, 14 pictures. Body `docs/courses/maths/functions-and-their-graphs/i8.body.final.html`
  - Shows: The one thing you should see is the first machine's output passing into its facing machine, whose steps light up backwards in reverse order, and the number you started with coming out, when you drag an input through.
  - Screens: A machine and its mirror; What went in?; Last on, first off; Your turn; f inverse; Not a power; mA back to percent; 16 mA; Two starts, one 9; Square, then root; The lock; The heater; Square or cube?; The mirror

## Linear algebra, from arrows to vibration modes (maths/linear-algebra)

- **i2 One arrow, two grids: change of basis**: Two grids, one arrow. 13 screens, 13 pictures. Body `docs/courses/maths/linear-algebra/i2.body.final.html`
  - Shows: The one thing you should see is Jennifer's numbers change and her How chain re-lay along her new arrows, while the arrow itself stays put, when you drag her basis arrow b₁.
  - Screens: One arrow, two grids; Her numbers to yours; Move b₁; What changed?; The matrix P; Build a P; The way back; Yours to hers; A move in her numbers; Which order?; A simpler move; Mixed: new numbers; Mixed: one line
- **i4 What a matrix reaches and what it crushes: rank and null space**: What goes in, what comes out. 13 screens, 13 pictures. Body `docs/courses/maths/linear-algebra/i4.body.final.html`
  - Shows: The one thing you should see is the output dot standing still, so a whole line of inputs lands on one target, when you slide the input along the dashed null space line.
  - Screens: Where outputs land; Which can it reach?; What it crushes; Another input; A target it misses; How many answers?; Change one number; Must it hold the origin?; The same in space; Read it as columns; On the plane or off it; Mixed: how many answers?; Mixed: what it crushes
- **i5 Directions that only stretch: eigenvalues and eigenvectors**: The stretch finder. 13 screens, 13 pictures. Body `docs/courses/maths/linear-algebra/i5.body.final.html`
  - Shows: The one thing you should see is v's line lighting and λ reading out the moment Av lands on that line, when you sweep the probe arrow v round the origin.
  - Screens: Arrows that keep their line; Which keeps its line?; A flip keeps the line; A matrix with no lit line; The grid goes flat; Why λI?; Trace and determinant; The other eigenvalue; Each direction; A zero answer; Three lines in space; Mixed: the eigenvalues; Mixed: the pairs
- **i6 Diagonalising: the same step, again and again**: Step it again. 13 screens, 13 pictures. Body `docs/courses/maths/linear-algebra/i6.body.final.html`
  - Shows: The one thing you should see is Dⁿ reading out as plain powers, with each tap only stretching the flag by 3 along (1, 0) and 2 along (−1, 1), when you step A again on the eigenvector grid.
  - Screens: The same step, again; Four steps along (1, 0); Measure along the eigenvectors; Amounts after three steps; Into the grid and out again; Swap P’s columns; Many steps at once; A slip in A³; Where the steps head; After five hours; Too few eigenvectors; Mixed: a repeated eigenvalue; Mixed: twenty steps

## Brackets, equations and formulas with letters (maths/linear-equations)

- **i1 Like terms**: Like terms. 14 screens, 14 pictures. Body `docs/courses/maths/linear-equations/i1.body.final.html`
  - Shows: The one thing you should see is 3x + 2x lining up with 5x at every x, because every x-bar stretches together, while 3x + 4 matches 7x only at x = 1, when you slide x.
  - Screens: A letter is a number; Three lots of x; Like terms join; Count the lots; Bars, not fruit; Two letters; Already finished; Leave it be; Try a number; Test a claim; Signs belong to terms; A minus at the start; Put it together; Resistors in series
- **i2 Expanding brackets**: Expanding brackets. 12 screens, 12 pictures. Body `docs/courses/maths/linear-equations/i2.body.final.html`
  - Shows: The one thing you should see is three (x + 5) bars stacking into a rectangle that splits into 3x and 15, so 3(x + 5) matches 3x + 15 at every x, when you slide x.
  - Screens: Three bars, one rectangle; Four bars; Keep the 5; Letters inside; A minus inside; Minus, three times; A letter outside; Two resistors; A minus in front; Two brackets; A negative factor; Minus before a bracket
- **i3 Factorising**: Factorising. 12 screens, 12 pictures. Body `docs/courses/maths/linear-equations/i3.body.final.html`
  - Shows: The one thing you should see is a 6x part and a 15 part, each 3 rows, fitting together into a rectangle 3 high and 2x + 5 long, so 6x + 15 matches 3(2x + 5) at every x, when you slide x.
  - Screens: Two parts, one rectangle; Four rows; The biggest factor; Fully; Keep the 1; The 1 stays; Three resistors; Three terms; A minus inside; Mixed: a minus; Mixed: letters; Mixed: fully
- **i6 From words to formulas**: From words to formulas. 12 screens, 11 pictures. Body `docs/courses/maths/linear-equations/i6.body.final.html`
  - Shows: The one thing you should see is R = R₀(1 + αΔT) undone from the outside in, ÷ R₀ then − 1 then ÷ α, turning 2.0 Ω and 2.4 Ω into about 51 °C, when you step through the flow diagram.
  - Screens: Two cable runs; A timesheet; An invoice; Three jobs; A formula; Make R₀ the subject; Undo for ΔT; Your turn; The same shape; Find L₀; A cable drum; A warm coil

## Linear systems you will actually use (maths/linear-systems)

- **i5 Kirchhoff's laws: two loops**: Walk the loop. 12 screens, 6 pictures. Body `docs/courses/maths/linear-systems/i5.body.final.html`
  - Shows: The one thing you should see is both loops' running totals of rises and drops reaching 0 V only at the pair of currents where their lines cross, when you set the dials and walk the tracer round.
  - Screens: Two batteries, one load; Where currents meet; The load's current; Walk the loop; Walk it yourself; Letters for the currents; Loop 2's equation; Two lines; Both loops at once; A minus current; New batteries; A minus at the junction

## Matrices, from moving shapes to circuit loops (maths/matrices)

- **i1 What a matrix is**: Mix two arrows. 12 screens, 12 pictures. Body `docs/courses/maths/matrices/i1.body.final.html`
  - Shows: The one thing you should see is x lots of column 1 and y lots of column 2, nose to tail, landing where the grid's two rows add up to, when you slide x and y.
  - Screens: A grid of numbers; Row 2, column 1; Equations as a grid; Which grid?; Columns are arrows; Two of each; Rows and columns; Both readings; Hit the target; Aim for (9, 8); How big?; Loop currents
- **i2 Moving the whole plane**: Drag where i and j land. 12 screens, 12 pictures. Body `docs/courses/maths/matrices/i2.body.final.html`
  - Shows: The one thing you should see is the whole grid and its F-shaped flag follow, the origin staying fixed and the matrix's two columns changing, when you drag the tips of i and j to where they land.
  - Screens: Where i lands; Where j lands; Every point follows; Where (3, 1) lands; Named moves; Picture to matrix; A turn; Matrix to picture; Squashed flat; Which one squashes?; Turn a point; What no matrix does
- **i3 One move after another**: Two moves in a row. 12 screens, 12 pictures. Body `docs/courses/maths/matrices/i3.body.final.html`
  - Shows: The one thing you should see is the flag landing somewhere else, and the product's columns changing, when you swap the two cards and play the two moves again.
  - Screens: Two moves, one matrix; Where i ends; Where j ends; Swap the cards; Both orders; Which comes first?; Row times column; Work out PQ; Adding is different; Double, then add; Mixed: where j ends; Mixed: sizes
- **i4 How areas change: the determinant**: The stretched unit square. 13 screens, 13 pictures. Body `docs/courses/maths/matrices/i4.body.final.html`
  - Shows: The one thing you should see is the unit square's parallelogram, and a shape inside it, change by the same factor, ad − bc, when you drag where i and j land.
  - Screens: A stretch; Two squares; A shear; Base times height; Box it in; Work it out; A shape inside; Going back; Flat, then flipped; What −3 means; Your own move; Mixed: squashed flat; Mixed: a quarter turn
- **i5 Undoing a move: the inverse**: Move it and bring it back. 13 screens, 13 pictures. Body `docs/courses/maths/matrices/i5.body.final.html`
  - Shows: The one thing you should see is the point that lands on the target dot racing away as the determinant shrinks, until at 0 no single point lands there, when you lean A's two columns towards one line.
  - Screens: Play it back; Turn it back; The target; Which undoes A?; The recipe; Your turn; Lean it flat; No way back; Equations as a move; Solve it; The circuit; Mixed: the shared resistor; Mixed: undo the grid
- **i6 Three by three: the determinant and the cross product**: The unit cube and its box. 13 screens, 13 pictures. Body `docs/courses/maths/matrices/i6.body.final.html`
  - Shows: The one thing you should see is the unit cube's box keeping its volume, the determinant, as k's tip slides sideways, then going flat at 0 as k drops to the floor, when you drag where k lands.
  - Screens: The box; Where j lands; The volume; Read the height; Flat; Squash it flat; The recipe; Your turn; The cross product; Swap the order; The circuit; Mixed: the spanner; Mixed: a flat grid

## Negative numbers you will actually use (maths/negative-numbers)

- **i1 Below zero**: Below zero. 12 screens, 8 pictures. Body `docs/courses/maths/negative-numbers/i1.body.final.html`
  - Shows: The one thing you should see is that higher up the upright number line is always bigger, so a reading further below zero is smaller, when you place, read and compare readings below zero on a thermometer, a gauge and a meter.
  - Screens: Below zero; Find −3; Higher is bigger; Which is warmer?; Between whole numbers; Find −3/4; Where zero is; Read the gauge; The other way; A minus on the meter; Least cold; Smallest to biggest
- **i8 Order with negatives**: Order with negatives. 12 screens, 11 pictures. Body `docs/courses/maths/negative-numbers/i8.body.final.html`
  - Shows: The one thing you should see is each job worked in its turn, brackets, then powers, then times and divide, then add and take away, and the answer swinging from −9 to 9 when you put brackets round the −3 in −3².
  - Screens: The order; Which job first?; Equal partners; Left to right; A power; Square, then the minus; A cube; A minus before brackets; Take away a bracket; The opposite; Which is 16?; All together

## Percentages you will actually use (maths/percentages)

- **i2 What percentage is it?**: What percentage is it?. 12 screens, 11 pictures. Body `docs/courses/maths/percentages/i2.body.final.html`
  - Shows: The one thing you should see is the part landing part ÷ whole of the way along the bar, with the whole lined up with 100%, when you divide the part by the whole and times by 100.
  - Screens: Line up the whole; Slide it there; Part ÷ whole × 100; Times by 100; Part on top; Which way up?; Over 100%; Out and lost; What is lost?; A resistor; A voltage drop; All together

## Powers and roots you will actually use (maths/powers-and-roots)

- **i1 Powers and the three laws**: Factor tiles. 13 screens, 13 pictures. Body `docs/courses/maths/powers-and-roots/i1.body.final.html`
  - Shows: The one thing you should see is a row of three 2-tiles and one of four joining into a row of seven, 2³ × 2⁴ = 2⁷, the tiles multiplied while their count adds, when you press Multiply.
  - Screens: A power is a row of tiles; Three 2s; Multiplying joins rows; Add the powers; Dividing crosses out pairs; Take the powers away; A power of a power repeats a row; Repeat a row of x; A second base stays apart; Square the number too; Join, then cross out; Where the minus sits; A bracket with a power inside
- **i2 Zero and negative powers**: The staircase of powers. 13 screens, 13 pictures. Body `docs/courses/maths/powers-and-roots/i2.body.final.html`
  - Shows: The one thing you should see is 4 squares becoming 1, then a quarter, then a sixteenth, dividing by 4 at every step and never dropping below nothing, when you step the power down past zero.
  - Screens: Down the staircase; Stairs of 3; A power of zero; Seven to the power zero; Below zero; A negative power of 3; One over; Powers of ten below zero; Multiplying jumps down; Add the powers; Dividing by a power; A power and its opposite; Dividing by a negative power
- **i4 Fractional powers**: Equal steps on a power ladder. 14 screens, 14 pictures. Body `docs/courses/maths/powers-and-roots/i4.body.final.html`
  - Shows: The one thing you should see is three equal small steps of × 2 landing exactly on the next rung, 8, so 8^(1/3) = 2, when you climb the power ladder one small step at a time.
  - Screens: The power ladder; A cube root; Halves; A fourth root; The top number; Two small steps; Root first or power first; A thousand; Below 1; A minus in the power; Multiplying adds small steps; Add the halves; A cube tank; A minus and a top number
- **i5 Powers of ten and prefixes**: Slide the digits. 13 screens, 13 pictures. Body `docs/courses/maths/powers-and-roots/i5.body.final.html`
  - Shows: The one thing you should see is the digits of 4.7 sliding three places right past a fixed point to 0.0047, which is 4.7 × 10⁻³ A or 4.7 mA, when you step the power down to −3.
  - Screens: Slide the digits; Write it out; Slide right; Find the power; Same number, many ways; Standard form; Engineering notation; A prefix; Multiplying with prefixes; Your turn with prefixes; Adding needs matching powers; Two loads; A current
- **i6 Units with powers**: Zoom into the unit. 12 screens, 12 pictures. Body `docs/courses/maths/powers-and-roots/i6.body.final.html`
  - Shows: The one thing you should see is a 1 m square filling with 1000 rows of 1000 small squares, so 1 mm² = (10⁻³ m)² = 10⁻⁶ m², when you zoom in with the prefix dial on mm.
  - Screens: A metre of centimetres; Square millimetres; Inside the power; Centimetres squared; A cubic metre; Cubic millimetres; A cable; A thinner cable; Per square millimetre; A bigger stress; A cylinder; A busbar
- **i7 Powers in formulas**: The factor dial. 14 screens, 14 pictures. Body `docs/courses/maths/powers-and-roots/i7.body.final.html`
  - Shows: The one thing you should see is the two copies of the current in I², each made twice as big, forming a 2 by 2 square of four heat tiles, not two, when you drag the factor dial to ×2.
  - Screens: Two copies of the current; Three times the current; Light spreads out; Three times as far; A pump cubes its speed; Half the pump speed; A power between whole numbers; Half the volume; Run it backwards; A quarter of the light; Plot against x²; Resistance from a line; An eighth of the power; The lamp at half the distance

## Ratio and proportion you will actually use (maths/proportional-reasoning)

- **i1 Ratios as blocks**: Ratios as blocks. 12 screens, 11 pictures. Body `docs/courses/maths/proportional-reasoning/i1.body.final.html`
  - Shows: The one thing you should see is a ratio drawn as blocks, three of one kind for every two of the other, its numbers in the order the words name them and the whole as all the blocks together, when you read a ratio off a row of blocks, a transformer's coils or a cylinder, so 10 : 1 is not 1 : 10, 3 : 2
  - Screens: Three for every two; Cars to vans; Order matters; Count the turns; Part and whole; What fraction?; Same units; Metres and centimetres; Build the fleet; Compression ratio; Count the whole; Put it together
- **i4 Unit rates**: Unit rates. 12 screens, 12 pictures. Body `docs/courses/maths/proportional-reasoning/i4.body.final.html`
  - Shows: The one thing you should see is the column for one, the unit rate, found by dividing both amounts by the same number and then multiplied up to any amount or counted back from one, when you turn a rate into an amount per one and scale from it, while a rate measured at a good load, such as fuel per kW
  - Screens: Per one; Per hour; Then scale; Through one hour; Which way round; Which sum?; Working backwards; Turns of a winch; Only where it holds; At idle; Grams per kWh; Put it together
- **i5 Direct proportion**: Direct proportion. 12 screens, 12 pictures. Body `docs/courses/maths/proportional-reasoning/i5.body.final.html`
  - Shows: The one thing you should see is two amounts kept in step, the same × on both rows of a ratio table and 0 over 0 on two locked scales, when you test whether two amounts are in direct proportion and scale from one to the other, while a fixed charge plus a rate rises steadily but pays its fixed part tw
  - Screens: In step; The secondary; Locked together; A rise; A fixed charge; A longer job; Two tests; Which firm?; Take it off first; A cable drum; Back to the primary; Put it together
- **i6 Inverse proportion**: Inverse proportion. 12 screens, 12 pictures. Body `docs/courses/maths/proportional-reasoning/i6.body.final.html`
  - Shows: The one thing you should see is a rectangle of blocks whose width × height stays the same as one side moves and the other follows, so doubling one amount halves the other, when you work with two amounts in inverse proportion, such as a gas's volume and its absolute pressure or a transformer's voltag
  - Screens: Halve one, double the other; How tall?; Opposite steps; More pumps; Boyle's law; Squeeze it; Gauge or absolute; Read the gauge; A transformer; Which way?; How much space?; A gearbox

## Quadratics, parabolas and higher powers (maths/quadratics-and-polynomials)

- **i7 Quadratics at work**: One curve, three jobs. 13 screens, 13 pictures. Body `docs/courses/maths/quadratics-and-polynomials/i7.body.final.html`
  - Shows: The one thing you should see is the gap between each job's straight-line part and its squared part closing to zero where they are equal and widest halfway between, when you move that job's slider.
  - Screens: Thrown up; When it lands; Roots and top; Off the deck; A battery and a load; The best current; The most power; Double the load; A loaded beam; Largest moment; Spot the slip; A bigger supply; A shorter beam
- **i8 Higher powers**: Roots on a string. 15 screens, 15 pictures. Body `docs/courses/maths/quadratics-and-polynomials/i8.body.final.html`
  - Shows: The one thing you should see is the readout P(a) reaching 0 exactly where the try x = marker meets a root handle, and that handle's bracket (x − a) splitting off to leave a quadratic, when you slide the marker.
  - Screens: Roots make brackets; Read the handles; Two roots together; Cross or touch; Hunt for a zero; Which bracket?; Divide like numbers; Your move; Spot the slip; The remainder is P(a); Find the remainder; Only one crossing; Mixed: three brackets; Mixed: cross or touch; Look ahead: split a fraction

## Equations and formulas you will actually use (maths/solving-equations)

- **i4 Using formulas**: Using formulas. 12 screens, 12 pictures. Body `docs/courses/maths/solving-equations/i4.body.final.html`
  - Shows: The one thing you should see is a formula card whose letters wear their units filling with the amounts you know, leaving one unknown that the flow diagram undoes and the check confirms, when you put numbers into V = IR, P = VI or P = I²R, or write a job's amounts as an equation.
  - Screens: Put the numbers in; Find the resistance; In its own unit; Milliamps; Find the current; Where I²R comes from; Square first; Resistance from power; From a job to an equation; Which equation?; The callout; Milliamps squared
- **i5 Rearranging formulas**: Rearranging formulas. 12 screens, 12 pictures. Body `docs/courses/maths/solving-equations/i5.body.final.html`
  - Shows: The one thing you should see is a formula's steps drawn as a flow diagram from the letter you want and undone right to left, last step first, each box lighting as its opposite undoes it, when you make a different letter the subject of V = IR, P = VI or v = u + at, with numbers that fit the old formu
  - Screens: Change the subject; Undo it; The check; Undo a divide; Change side, change sign; Power; Two steps; Undo a sum; Where it works; Another letter; Power again; Use it
- **i6 Rearranging harder formulas**: Rearranging harder formulas. 12 screens, 12 pictures. Body `docs/courses/maths/solving-equations/i6.body.final.html`
  - Shows: The one thing you should see is a formula's steps undone last first, a square root undoing a square after the ÷ R, a ÷ p₂ freeing V₂, and × 1000 then ÷ 360 freeing a cable's length, with each answer fed back in to check it, when you rearrange P = I²R, Boyle's law at absolute pressure, or the voltage
  - Screens: Undo a square; Find the current; Two square roots; Root last; Boyle's law; Make p₂ the subject; Gauge readings; Built from its unit; The longest run; How long a run?; Make R the subject; Let it expand

## Statistics for engineers (maths/statistics-for-engineers)

- **i2 How far to trust a reading**: Offset and repeats. 13 screens, 13 pictures. Body `docs/courses/maths/statistics-for-engineers/i2.body.final.html`
  - Shows: The one thing you should see is the swarm tighten round where the meter centres instead of round the true value when you make each bead the mean of four readings on a meter that reads high.
  - Screens: Fifty readings; One reading; Average a few; Mean of four; The result; The next reading; A coarser meter; Read the rating; Reads high; Reading 0.03 V high; Against a limit; Against a maximum; A finer display
- **i4 Drift or noise: trends over time**: Tip and peel. 13 screens, 13 pictures. Body `docs/courses/maths/statistics-for-engineers/i4.body.final.html`
  - Shows: The one thing you should see is the best-fit line still leaning a little, and a different way each time, when you drop fresh batches with no drift set.
  - Screens: Fifty readings; Two orders; The best-fit line; How far it climbs; Noise leans it too; A lean of +0.003; Runs; Four in a row; Insulation resistance; Correct to 20 °C; Same cause; Show a cause; Six falling
- **i5 How often equipment fails: reliability**: The shelf of units. 14 screens, 14 pictures. Body `docs/courses/maths/statistics-for-engineers/i5.body.final.html`
  - Shows: The one thing you should see is only about 37% of the fifty units still on the shelf when you drag Years in service to the MTBF of 10 years.
  - Screens: Fifty units; The next year; The share still working; At 10 years; At the MTBF; Failed by 5 years; Pairs in series; A pump and its starter; Pairs in parallel; Two chargers; The bathtub; Two ages; A UPS in series; A shared battery

## Straight-line graphs you will actually use (maths/straight-line-graphs)

- **i3 y = mx + c**: The m and c handles. 13 screens, 12 pictures. Body `docs/courses/maths/straight-line-graphs/i3.body.final.html`
  - Shows: The one thing you should see is the rule y = mx + c rewriting itself, with c at the y-axis crossing and m the climb for each 1 along, when you drag the c and m handles.
  - Screens: A rule for the line; On the line?; Two handles; Draw the line; Number first; Which is m?; Where y = 0; Which crossing?; Same m; Parallel; Halve every term; Divide first; The call-out
- **i4 Finding the equation of a line**: A pin and a turn. 13 screens, 13 pictures. Body `docs/courses/maths/straight-line-graphs/i4.body.final.html`
  - Shows: The one thing you should see is the fan of lines through one pin closing to a single line, with c worked out from the pin, when you set m or pin a second point.
  - Screens: One pin; Through a point; A falling line; Keep the minus; Two pins; From two points; Brackets; Mind the brackets; Same m; Parallel; Read a graph; Graph to rule; Two more points
- **i5 Laws from readings**: A measuring triangle on readings. 12 screens, 12 pictures. Body `docs/courses/maths/straight-line-graphs/i5.body.final.html`
  - Shows: The one thing you should see is the triangle's run in °C and rise in Ω changing together, so the gradient stays 0.04 Ω per °C, when you drag and stretch it along the readings' line.
  - Screens: Gradient with units; Read a gradient; R at 0 °C; Find R at 0 °C; Both ways; How hot is it?; Higher is not steeper; Which is which?; Swap the axes; Current up the side; A spring; A lifting machine

## Points and graphs you will actually use (maths/the-coordinate-plane)

- **i6 Straight lines through zero**: Straight lines through zero. 13 screens, 12 pictures. Body `docs/courses/maths/the-coordinate-plane/i6.body.final.html`
  - Shows: The one thing you should see is that two amounts in proportion make a straight line through (0, 0), so doubling the reading along doubles the reading up, while a line that misses (0, 0), or bends, is not in proportion, and that with voltage up the side a steeper V-I line means more ohms, when you dr
  - Screens: A line through zero; Double it; Straight, but not through zero; In proportion?; Through zero, but bent; Read the curve; Steeper means more ohms; Most ohms; Axes swapped; Current up the side; Labels first; Check the corner; Measured readings

## Trigonometry, from triangles to waves (maths/trigonometry)

- **i3 Round the circle: any angle**: The turning arm. 13 screens, 13 pictures. Body `docs/courses/maths/trigonometry/i3.body.final.html`
  - Shows: The one thing you should see is the arm's tip reading cos θ across and sin θ up, each turning negative in its own quarters while the two squares still add to 1, when you drag the arm round the circle.
  - Screens: The arm and its tip; How high at 40°; Past 90°; cos 120°; Four quadrants; The tip at 300°; Squares and slope; cos from sin; Two angles, one sine; sin θ = 0.8; sin θ = −0.5; tan 210°; cos 110°
- **i6 From circle to wave**: The arm and its wave. 16 screens, 16 pictures. Body `docs/courses/maths/trigonometry/i6.body.final.html`
  - Shows: The one thing you should see is the turning arm's height, carried across and traced against time, drawing one whole sine wave for every turn when you set the arm turning steadily.
  - Screens: The arm draws a wave; A half turn; A longer arm; An arm of 4 at 30°; Turns a second; Every 10 ms; Radians a second; Read the frequency; A head start; Wave B; A level line; A line at −8.3; The slope's graph; tan 135°; A 50 Hz supply; Where it starts
- **i7 Adding waves with phasors**: Two arrows, one sum. 14 screens, 14 pictures. Body `docs/courses/maths/trigonometry/i7.body.final.html`
  - Shows: The one thing you should see is the bold sum arrow's height always equal to the two arrows' heights stacked, so its wave is the two waves added, when you pause the two arrows turning together.
  - Screens: Two arrows, one sum; The sum's peak; Floor and wall shadows; 4 plus 4 at 60°; The sum's angle; Its angle; Taking a wave away; Three phases; The meter; Twice as fast; B twice as fast; 440 V between lines; Opposite arrows; Two currents
- **i8 Power factor as a cosine**: The power triangle. 13 screens, 10 pictures. Body `docs/courses/maths/trigonometry/i8.body.final.html`
  - Shows: The one thing you should see is the true-power side shrinking as cos φ while the apparent-power side, V × I, keeps its length, when you drag the current arrow further behind the voltage arrow.
  - Screens: In step, then behind; The in-step part; Times 230 V; A motor's power factor; The motor's triangle; From power factor to angle; Hold the true power; The current at 0.8; Where the power goes; True power at 0.8; Mixed: two cable runs; Mixed: a ship's supply; Mixed: two currents

## Vectors, from forces to phasors (maths/vectors)

- **i6 The cross product: turning and the motor force**: The spanner and the bolt. 12 screens, 12 pictures. Body `docs/courses/maths/vectors/i6.body.final.html`
  - Shows: The one thing you should see is the moment arrow along the bolt shrink as the shaded parallelogram of r and F flattens, then vanish with the push along the handle and flip past it, when you swing the push round.
  - Screens: Push square on; Nearer the bolt; Swing the push; At a slant; Which way it points; Undo or do up; Swap the order; A turned view; A wire between poles; Wire at a slant; By parts; Current along i
- **i7 Vectors and phasors**: The fixed arrow and the turning arrow. 12 screens, 12 pictures. Body `docs/courses/maths/vectors/i7.body.final.html`
  - Shows: The one thing you should see is the chain of three phase currents fail to close, leaving a gap that is the neutral current, when you drag one current smaller than the other two.
  - Screens: Two arrows; How much later; Adding; Two currents; Two speeds; After 5 ms; Dividing; Divide it; Three phases; One line light; All three differ; Line to line

## Heat and fluids, from boiling water to pumps (engineering/heat-and-fluids)

- **i1 Temperature and heat**: The heating curve. 13 screens, 13 pictures. Body `docs/courses/engineering/heat-and-fluids/i1.body.final.html`
  - Shows: The one thing you should see is the temperature line going flat at 0 °C, and again at 100 °C, while energy keeps going in, when you drag the energy put into the melting ice.
  - Screens: Still there?; Hotter is not more; Kettle or tank; 200 kJ into ice; Melting; The climb; 2 kg to 100 °C; Boiling; Five minutes at 100 °C; Two scales; A rise in kelvin; A seawater cooler; Ice to 100 °C
- **i2 How heat moves**: Heat in, heat out. 13 screens, 13 pictures. Body `docs/courses/engineering/heat-and-fluids/i2.body.final.html`
  - Shows: The one thing you should see is the copper's temperature levelling off where the heat leaving matches the losses, and settling higher with the extra wrap on, when you switch the current on.
  - Screens: Steel and wood; Which is colder?; Heat made in the copper; What happens next?; Switch on; With the extra wrap; How long it takes; Twice the heat capacity; Carrying less; A hot room; A motor and a heat sink; A transistor; Just after switch-on
- **i4 Heat into work: the first law and engines**: The engine's energy split. 13 screens, 13 pictures. Body `docs/courses/engineering/heat-and-fluids/i4.body.final.html`
  - Shows: The one thing you should see is the work stopping at a Carnot line set by the two temperatures, while the cooling and exhaust take the rest and all three still add back to the fuel, when you drag the work wider.
  - Screens: Heat and work; All of it as work; Locked, then pushed; Pushed in; Round a loop; The exhaust; The energy split; Typical work; The Carnot line; A maker's claim; A generator set; Sizing the cooler; Seawater flow
- **i6 Fluids in motion**: The venturi. 13 screens, 13 pictures. Body `docs/courses/engineering/heat-and-fluids/i6.body.final.html`
  - Shows: The one thing you should see is the water speeding up in the throat, the throat's column dropping, and the column after it standing back up, when you drag the throat narrower.
  - Screens: A warm-up; What goes in comes out; Before the columns; The columns; Into a narrower pipe; Where the energy goes; How much lower?; A flow meter; Read the flow; Smooth or eddying; Which runs smooth?; Flow to drop; Back to metres
- **i7 Pipes, head and pump power**: The system curve builder. 15 screens, 15 pictures. Body `docs/courses/engineering/heat-and-fluids/i7.body.final.html`
  - Shows: The one thing you should see is the friction bar growing four times as tall each time the flow doubles, on top of a lift bar that never moves, when you drag the flow.
  - Screens: Pressure as a height; Two gauges; Gauges to head; The lift; Before the friction bar; Friction on top; Darcy's rule; A longer pipe; The system curve; Twice the flow; Head to power; The shaft's power; The ammeter; A new pump; Half the bore
- **i8 Where the pump settles, and its limits**: Where the curves meet. 14 screens, 14 pictures. Body `docs/courses/engineering/heat-and-fluids/i8.body.final.html`
  - Shows: The one thing you should see is the operating point sliding up the pump's curve to less flow and more head, as the system curve steepens, when you drag the valve closed.
  - Screens: Where the curves cross; Spare head; Closing the valve; The outlet gauge; Power as the valve closes; The water's power; Slowing the pump; Too slow; Suction and cavitation; Stopping the cavitation; A positive displacement pump; Left running shut; Reading the gauges; A higher tank

## Mechanics and materials: forces, motion and machines (engineering/mechanics-and-materials)

- **i5 Work, energy and power**: The winch and its energy ledger. 14 screens, 14 pictures. Body `docs/courses/engineering/mechanics-and-materials/i5.body.final.html`
  - Shows: The one thing you should see is the power bars halve while the energy stored ends at the same 49.05 kJ in twice the time, when you halve the hoist speed for the same 10 m lift.
  - Screens: Lift the load; Pull at an angle; Power; Power from work; Same lift, half speed; Half the speed; Losses and efficiency; Efficiency; Brake off; A free fall; A chain block; Another chain block; Power at the load; The seized bolt
- **i6 Rotation: torque, inertia and run-up**: The spin-up rig. 14 screens, 14 pictures. Body `docs/courses/engineering/mechanics-and-materials/i6.body.final.html`
  - Shows: The one thing you should see is the speed climb in a straight line under a steady net torque, and take four times as long, when you slide the masses out to twice the radius.
  - Screens: Spin it up; Steady torque; Mass further out; Moment of inertia; Two rigs; Run-up time; Torque and power; Shaft power; Stored energy; Twice the speed; Motor and pump; Where it settles; A smaller rig; Steady running
- **i7 Shafts, couplings, belts and gears**: The gear pair. 13 screens, 13 pictures. Body `docs/courses/engineering/mechanics-and-materials/i7.body.final.html`
  - Shows: The one thing you should see is the pump shaft's speed fall and torque rise by one ratio, while the teeth share one speed at the mesh and the power passes through, when you add teeth to the wheel.
  - Screens: The gear pair; Wheel speed; The push at the mesh; Wheel torque; Power passes through; Power out; A second pair; Two pairs; A belt; Belt speed; Lining up shafts; Winch drum; A hot coupling

## Reading drawings and schematics (engineering/reading-drawings)

- **i2 Single-line diagrams: from each source to each load**: The switchboard you open and close. 13 screens, 13 pictures. Body `docs/courses/engineering/reading-drawings/i2.body.final.html`
  - Shows: The one thing you should see is a load stay lit after you open its usual breaker, because another closed path still joins it to a source, when you tap breakers open and closed on the board.
  - Screens: Still there?; The power map; Count the sources; Live and dead; One breaker opens; Where the voltage changes; The charger's breaker; The bus-tie; Through the tie; Two ways in; Lock it off; A set trips; The alarm panel
- **i3 Control schematics: coils, contacts and cross-references**: The pump starter sheet, live. 13 screens, 12 pictures. Body `docs/courses/engineering/reading-drawings/i3.body.final.html`
  - Shows: The one thing you should see is a contact, paths away from its coil, change state the moment that coil pulls in while its faint drawn copy stays put, when you press Start or Tank low.
  - Screens: Still there?; Coils and contacts apart; Find the coil; The cross-reference; One coil pulls in; Drawn at rest; Drawn closed; Series and parallel; Start the standby; The US ladder; The circle on rung 2; A trip; Not as drawn
- **i4 Fluid power symbols**: The symbol kit. 13 screens, 13 pictures. Body `docs/courses/engineering/reading-drawings/i4.body.final.html`
  - Shows: The one thing you should see is the part's name change when you flip, empty or add one mark on the circle: pump to motor, oil to air, fixed to variable.
  - Screens: Still there?; Built from marks; Flip it; Empty means air; Count the air; The adjusting arrow; Build one; Same symbol, any build; What it tells you; The rest of the kit; Turned on its side; Read the power unit; Count the pumps
- **i5 Valves in fluid power**: The sliding valve. 14 screens, 13 pictures. Body `docs/courses/engineering/reading-drawings/i5.body.final.html`
  - Shows: The one thing you should see is the rod moving only once a different box slides against the fixed ports, when you tap -Y1 or -Y2 or drag the row of boxes.
  - Screens: One box per position; Count the positions; Slide the boxes; Which box?; Springs bring it back; Let go of the lever; The middle box; Read the centre; Held is not sealed; Will it hold?; The other valves; Slide the 3/2; Count the ports; Read the label

## Scientific thinking: gears, balances, collisions, frames, light (science/scientific-thinking)

- **i4 Collisions**: The pool table. 14 screens, 14 pictures. Body `docs/courses/science/scientific-thinking/i4.body.final.html`
  - Shows: The one thing you should see is each ball's momentum arrow changing in the hit while the nose-to-tail total arrow beside the table stays exactly the same, when you pull back and play a shot.
  - Screens: What does the cue ball do?; Momentum has a direction; The total; The total survives; They stick; Energy is not kept; Energy lost; Light into heavy; Bounce back; Glancing hits; Along the line; The cannon; Which cannot happen?; Coupling wagons

## Ready for ME180 (supplied/me180-prep)

- **i1 Algebra**: Algebra on real questions. 35 screens, 35 pictures. Body `docs/courses/supplied/me180-prep/i1.body.final.html`
  - Shows: The one thing you should see is the gradient and intercept reading out as you tilt and lift the line. They settle on L = 2.25F + 36 when the line passes through all seven test points.
  - Screens: Prefixes; The VIR triangle; Use the triangle; Find the resistor; Multiplying adds; Dividing takes away; A power of a power; Zero and negative powers; Half powers; Roots and negative powers; A root as an index; A log is an index; The power rule; Logs worked to a number; Logs to a number; What the law says; Find m: rise over run; Find c: back to no load; The same sum as two equations; Two readings; 
- **i2 Trigonometry, circles and solids**: Trigonometry on real questions. 30 screens, 30 pictures. Body `docs/courses/supplied/me180-prep/i2.body.final.html`
  - Shows: The one thing you should see is the arc growing by one radius for each radian, and the tip's height and width tracing the sine and cosine waves, when you turn the arrow round the circle.
  - Screens: Turn the arrow; Degrees into radians; Degrees to radians; Length of an arc; Area of a sector; The sector's area; A rolling wheel; Turns into rad/s; Angular velocity; Height and width; Drop a line; SOH CAH TOA; Sin and cos find sides; Tan on the circle; Tan finds a side; Find the opposite; The cosine rule; The cosine rule, worked; Phasors tip to tail; Two phasors; End area times length; A round sha
- **i4 Calculus**: Tangents and areas on curves. 27 screens, 27 pictures. Body `docs/courses/supplied/me180-prep/i4.body.final.html`
  - Shows: The one thing you should see is the tangent flatten, and its gradient fall in step with the calculus value 8e^(−t), when you slide the point along the charging curve.
  - Screens: The tangent; Rise over run; Read a tangent; The power rule; The power rule worked; Velocity at 3 s; The exponential rule; The charging curve's gradient; A faster charge; Differentiating a sine wave; Radians, not degrees; A fast wave; Integrating; Find the constant; Fix the constant; Integrating e to a power; Distance is an area; Work out the area; From 1 s to 3 s; Work is an area; Area is work; Fi
- **i6 Motion, energy and power**: Motion, energy and power. 27 screens, 27 pictures. Body `docs/courses/supplied/me180-prep/i6.body.final.html`
  - Shows: The one thing you should see is the bar's weight-down-the-slope part and the tractive effort growing together when you tilt the slope from 1 in 8 to 1 in 5.
  - Screens: Speeds in m/s; Finding acceleration; The acceleration; Distance from speeds; How far it goes; Force from acceleration; The inertia force; The force; Momentum; Momentum is kept; Joined together; Weight down a slope; Adding the forces; Tractive effort; Tilt the slope; Work; Work, worked; Power; Average power; Kinetic energy; Potential energy; Friction's share; The energy route, worked; A second car;
- **i9 DC networks, Kirchhoff and diodes**: Networks, loops and diodes. 30 screens, 30 pictures. Body `docs/courses/supplied/me180-prep/i9.body.final.html`
  - Shows: The one thing you should see is the battery's current fall through zero and reverse when you raise the charger's EMF and lift the drill's shared voltage past the battery's 12 V. From then on, the charger is charging it.
  - Screens: Two in parallel; Collapse the network; Current from the total; The supply current; Share out the voltage; Splitting the current; R₃'s current; A battery's inside; Volts lost inside; Power in a resistance; The drill's power; Two loops; Round a loop; Collect the terms; Solve two equations; Put I₂ back; Solve for I₁; What is the shared voltage?; Turn up the charger; A shared branch; The drill at 50 V
- **i10 Capacitors and the charging curve**: Capacitors and the charging curve. 29 screens, 29 pictures. Body `docs/courses/supplied/me180-prep/i10.body.final.html`
  - Shows: The one thing you should see is the curve and its starting tangent stretching together, with the 63% mark always at t = RC, when you change R or C.
  - Screens: A capacitor stores charge; The QCV triangle; The energy it stores; Working out the energy; Energy in 470 μF; Capacitors in parallel; A parallel total; The total charge; Capacitors in series; The same charge on each; One capacitor's voltage; The 220 μF's voltage; A mixed network; Each part carries the charge; The voltage across one part; The pair's voltage; Charging through a resistor; The time con
- **i11 Magnetism, induction and machines**: Magnetism, induction and machines. 30 screens, 30 pictures. Body `docs/courses/supplied/me180-prep/i11.body.final.html`
  - Shows: The one thing you should see is the EMF and torque traces rise from zero to their peak at 90° when you turn the coil. Its long sides go from sliding along the flux to cutting straight across it.
  - Screens: Flux and flux density; The flux triangle; From cm² to m²; A bigger pole face; How hard the coil pushes; How much better than air; Find μr; Cast iron at 1500 A/m; Iron fills up; So μr falls; What the iron keeps; A permanent magnet; Current makes a field; Changing flux makes an EMF; A transformer on DC; The force on a wire; One long side; Which way? Your left hand; Which way?; Torque on a coil; The 
- **i12 AC: sine waves, phasors and the power supply**: Sine waves, phasors and supplies. 31 screens, 31 pictures. Body `docs/courses/supplied/me180-prep/i12.body.final.html`
  - Shows: The one thing you should see is the sum arrow fall short of the two peaks added when you open the angle between the two phasors. Its wave then peaks between the two waves.
  - Screens: Reading the equation; The peak and the rms; How fast it repeats; Its period; The phase angle; Its phase; The value at an instant; Its value at t = 0; A capacitor's reactance; A 10 μF capacitor; R and C in series; Impedance; C's share of the supply; The output across C; SOH CAH TOA; The output lags; Its lag; A wave as an arrow; Adding by parts; Put them back together; The peak of the sum; The phase
