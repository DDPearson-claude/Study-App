# Motor starting, control and protection: the course brief

Written 5 Dec 2026 for Dan, answering the course brief in tools/course/RUNBOOK.md section 0. It is
the second course in the Electrical shelf's Power and machines folder: "Contactor circuits, every way
to start a motor, and the relays that protect it from overload, a lost phase and a stall." Motors
comes before it (built), then Generators and paralleling and HV Subsea Cable Testing (both built).
Two later courses take ground next to it, and this brief hands it to them: Switchboards, distribution
and protection (breakers, feeder protection relays, fault levels and discrimination) and Maintenance
and condition monitoring (motor testing and condition monitoring). You chose this course on 5 Dec
and approved the build, so I have taken the decisions for you and listed them below. Change any you
like. Sources and quotes are in `research-notes.md` beside this file (219 quotes, cut by script from
the 50 saved tool results and checked with `tools/eval/sources.mjs`, `ok: 219, failed: 0`, re-run
for this brief). Section numbers below point there.

## The short version
**Eight lessons**
1. The control circuit: stations, two-wire and three-wire (built first)
2. Interlocks and reversing: two contactors that must never close together
3. Why starting current matters: the torque gap and the dip
4. Star-delta and autotransformer: less voltage, a third of the current
5. Soft starters, and when a drive is the better answer
6. Overload: heat, not current
7. Motor protection relays: a lost phase, unbalance, a stall and an earth fault
8. Stopping and braking: where the energy goes

**The main pictures** (one per lesson, each moved with your finger, each showing the cause):
- **The live ladder (lesson 1).** A control rung with the power circuit drawn faint beside it.
  Add a second and a third station. Press any Start or any Stop and watch the lit path. A switch
  turns three-wire into two-wire. Tap "supply dips" and see which one restarts by itself when the
  voltage comes back. Cut a wire to a far station and the motor stops, never runs on.
- **The reversing starter (lesson 2).** Forward and reverse contactors on one motor, with the
  ladder below. Turn the electrical interlock and the mechanical lever on and off, then press both
  buttons. With neither, two lines meet and a red flash shows the short. Weld a contact, cut a wire,
  or press Reverse while a big fan still coasts forward, with and without a time delay.
- **The torque gap (lesson 3).** The motor's torque-speed curve over a load's curve, the gap between
  them shaded, and the current curve beneath. Press start: a dot runs up the speed axis, fast where
  the gap is wide, slow where it is narrow, and a run-up clock counts. Drag the supply voltage down.
  The motor curve shrinks as the square, the current as the voltage, and a loaded conveyor stalls.
- **The changeover (lesson 4).** Line current against time, under the same torque picture. The star
  curves sit at a third of the delta ones. Drag the changeover speed and the dwell time, then start.
  Change over early and the jump is nearly a DOL start; change over out of step and it goes red. A
  switch puts an autotransformer in, with taps of 80, 65 and 50%.
- **The ramp (lesson 5).** A soft starter's three settings as sliders: initial voltage, ramp time,
  current limit. Traces of voltage, current and speed against time. Set 20% and the motor sits
  still. Load it heavily and the speed arrives long after the ramp ends. A switch swaps in a drive
  and the same start draws far less current.
- **The heat store (lesson 6).** The winding as a tank of heat, filled by current squared and
  drained by its cooling, with its temperature traced against an insulation line. The relay's own
  model runs beside it. Drag the load and pick the trip class. Block the fan: the winding heats, the
  relay's model does not, and only a thermistor sees it.
- **The three currents (lesson 7).** A motor's three line currents as bars and arrows, and a relay
  panel. Pick a fault: lose a phase running or at start, drag a voltage unbalance, jam the load, put
  an earth on a winding on an earthed or an insulated supply. Drag a time cursor; the currents and
  the rotor's heat move, and each relay element fills its timer.
- **Where the energy goes (lesson 8).** A spinning load with its stored energy as a bar, and speed
  against time. Pick a way to stop: coast, DC injection, dynamic, regenerative, plugging. The energy
  bar drains into friction, rotor heat, a resistor or the supply. Plug without a zero-speed switch
  and the motor runs up backwards. Cut the power and see which brakes still hold.

### Decisions taken for you (say if you want any changed)
- **Eight lessons, one per part of your scope, in your order.** The public material agrees on the
  shape. All About Circuits puts relays and contactors first, then ladder logic with interlocks,
  motor control circuits and fail-safe design (notes 2.1). Iowa State teaches the control circuit
  first, then contactors (notes 2.2). The makers' starting guides run from what the motor gives and
  what the load needs, through each way to cut the current, to the comparison (Benshaw, ABB, notes
  1.3, 2.4). Protection and braking come from the overload, relay and braking guides (notes 4.6 to
  4.8). The notes' own count supports eight, with lesson 7 the fullest (notes 8.2). If you want nine,
  lesson 7 splits into "a lost phase and unbalance" and "stall, starts and earth fault". If you want
  seven, lesson 2 folds into lesson 1, the notes' own suggestion (notes 8.2).
- **Lesson 1 is built first, then the rest without a pause.** You approved the build, so the others
  follow without waiting. Try lesson 1 on your phone as soon as it lands; if something is wrong, the
  rest will be changed before they are built.
- **Steps lessons, with a little more explaining ("Partly", RUNBOOK section 0, item 3).** About 12
  screens each, SHOW then DO, ending on two or three mixed puzzles. SHOW screens may carry a short
  paragraph, at most about 90 words (your 21 Oct note on Motors lesson 1). Every lesson has one
  picture you move, and it asks you to predict before you play (section 3).
- **A recall opener in every lesson, because an earlier course carries each one:** lesson 1 (Motors
  lesson 2, does the DOL restart after a power cut?), lesson 2 (Motors lesson 1, how to reverse a
  three-phase motor), lesson 3 (Mechanics and materials lesson 6, net torque on an inertia), lesson 4
  (AC circuits lesson 10, the phase voltage of a 440 V star), lesson 5 (Electronics lesson 5, a
  later firing angle), lesson 6 (Heat and fluids lesson 2, the heat store and its time constant),
  lesson 7 (AC circuits lesson 10, three balanced currents add to zero) and lesson 8 (Mechanics and
  materials lesson 6, the energy in a spinning disc). A right answer says "Still there" and carries on.
- **Two rules run through the whole course.** First, for every starter: current follows the voltage
  and torque follows its square. "The torque of the motor will drop with the square of the voltage"
  (ABB, notes 4.5); "if the voltage is decreased to 50% of the full voltage, the current will be
  decreased to about 50% ... and the torque will be decreased to about 25%" (ABB, notes 4.5).
  Lesson 3 teaches it once, inline, and lessons 4 and 5 are that rule with different hardware.
  Second, for every protection: it watches heat, and current is only its proxy. An overload relay "protects against a running over current that would cause overheating"
  (Siemens, notes 4.6), and
  "The overload relay calculates the thermal state and thermal capacity of the motor continuously"
  (Schneider, notes 4.6). Lessons 6 and 7 are that rule, and lesson 6 shows where the proxy fails.
- **Lesson 1 starts where Motors lesson 2 stopped.** Motors built your DOL sheet live: Start,
  Stop, the hold-in contact, the overload contact and no-volt protection. Reading drawings lesson 3
  built how a ladder shows it, with permissives and the interlocked pair (notes 3.6). Neither is
  taught again; each gets a one-line reminder. Lesson 1 adds what those lessons left out: two-wire
  against three-wire, low-voltage release against low-voltage protection, more than one station,
  where the emergency stop goes, and the rules that ask for remote stops and a local start (notes
  4.1, 7.1, 7.2).
- **Several stations are taught as reasoning, labelled.** No kept quote says "starts in parallel,
  stops in series" for several stations (UNCONFIRMED, notes 4.1). It follows from the one-station
  circuit and from why a stop is normally closed: "An N.C. stop reads a broken wire the same as a
  pressed button, so the failure stops the motor" (ACC Automation, notes 4.1). So lesson 1 builds
  it from that cause on screen, and a quote is sought at build (gaps).
- **Generators lesson 8 owns the set's dip; lesson 3 here takes the motor's side.** You have
  already seen the voltage drop on a set, the 90% line and its 81% torque, sequencing and more sets
  first. Lesson 3 asks the other question: with that voltage, does this motor get this load moving,
  and how long does it take? It uses the torque gap from Mechanics and materials lesson 6 and the
  square rule above. The dip itself gets one recall screen.
- **Star-delta torque is taught as contested.** "[(1/√3)* (1/√3) ≈ 0,33]" against "A more true value is 25%" (ABB handbook, notes 4.4). Lesson 4 says "a third by the rule, about a quarter in life", and the
  picture draws both.
- **The changeover spike is taught as contested, with its cause.** ABB says the transition gives "a
  current spike that is typically lower than in a DOL start" (notes 4.4). Benshaw says a reclose
  out of phase is "twice the supply voltage on the motor", "twice locked rotor current and a torque
  transient of four times locked rotor torque" (notes 4.4). Both are true of different moments: how
  far the motor ran up, and where its own fading voltage sits when delta closes (my reading). It is
  Generators lesson 5's angle across an open breaker, now inside a starter.
- **Star-delta and the autotransformer are compared by one rule.** On an autotransformer the motor
  gets the tap's share of the voltage, draws that share of its locked-rotor current, and the line
  carries the tap times that again, so the line sees the tap squared, as does the torque (computed
  from Transformers lesson 8's ratio). Star-delta is the same trade at a fixed 58%: a third of the
  current, a third of the torque (computed). So the autotransformer's real gain is that you choose
  the tap. Eaton's "most torque per incoming line ampere of any reduced-voltage starting method"
  (notes 4.4) is read against reactor and resistor starters, whose line current falls only as the
  voltage (my reading; gaps).
- **The drive is compared, never re-taught.** Motors lesson 3 built V/f. Lesson 5 shows the soft
  starter, then puts it beside the drive with ABB's rule: "using a VFD solely for starting and
  stopping the motor is inefficient. In such cases, a softstarter is usually a more compact and
  cost-effective alternative" (notes 4.5). Why a drive starts on far less current for the same
  torque is my reading, labelled: it moves the field speed with the rotor, so the motor always runs
  at a small slip, where a soft starter holds it at large slip at a fixed frequency (gaps).
- **Lesson 6 is built on Heat and fluids lesson 2's heat store.** That lesson taught the winding as
  a heat capacity behind a thermal resistance, its time constant, and that a relay's thermal model
  comes from the same equation (its brief). Lesson 6 does not teach heating again. It adds copper
  heat as current squared (one line, from I²R), the bimetal, the setting, the trip class, thermal
  memory and the thermistor.
- **The setting rule and the marine rules are reconciled on screen.** The relay is set to the
  motor's rated current, "not the tripping current", with no trip at 1.05 times and a trip within 2
  hours at 1.2 times (ABB, notes 4.6). The marine figures, "105 to 125% of the rated current"
  (Polish Register, notes 4.6) and "between 105% and 120%" (Marine Electrical Practice, notes 7.3),
  are where a relay set to the nameplate actually trips (my reading, computed from ABB's two
  points). So the course never tells you to dial in 120%.
- **Lesson 7 merges a lost phase with unbalance, and keeps symmetrical components out.** The notes
  say lesson 7 is the biggest and suggest the merge (notes 8.2). Negative-sequence current is taught
  in words only, as a small field turning the wrong way that the rotor sees at about twice supply
  frequency (notes 5; Basler's "120 Hz on a 60 Hz nominal motor", notes 4.7). No formula.
- **Earth fault is one screen in lesson 7.** Insulated systems and earth faults built the first
  fault on an insulated system and how to find it. Lesson 7 shows only how a motor's earth fault
  shows itself: on an earthed supply it soon trips earth fault protection; on an insulated one "no
  ground fault current flows" and it must still be found (PDH, notes 4.7).
- **Lesson 8 is organised by where the energy goes.** Mechanics and materials lesson 6 built ½Iω².
  Every stop moves that energy somewhere: friction, the rotor, a resistor or the supply. That one
  question sorts all five methods and says why each is used where it is (notes 4.8).
- **Rules are shown as one register's rules, and a US rule.** The Polish Register of Shipping's
  Part VIII (sea-going ships) and Part VII (inland vessels), and the US 46 CFR, are public texts
  (notes 7.1, 7.2). Each is named as what it is. Other registers may differ, and nothing is said
  about how the Royal Navy or any boat does it.
- **Examples are public, general marine and industrial equipment.** Pumps, fans, compressors,
  conveyors, winches, windlasses and cranes, with ABB, Siemens, Schneider, Eaton, SEL and Basler
  gear. The worked motor is an example 30 kW, 4-pole, 440 V, 60 Hz pump motor at 1770 rev/min:
  about 50 A full-load (computed with example power factor 0.86 and efficiency 0.92) and 161.9 N m
  rated torque (computed). 440 V is from the public outline in CLAUDE.md; 60 Hz is an example, as
  AC circuits used for ships. No naval source was used and the SMQ books on your Drive were not read
  (notes 9).
- **Process instrumentation, control loops and PLCs are left out.** You turned down
  Instrumentation and control on 3 Nov. A PLC is named once in lesson 1, as what now often does the
  relay logic: "The purpose of a PLC was to directly replace electromechanical relays as logic
  elements" (AAC, notes 4.1). Nothing more.
- **Each lesson ends on a fault to find, not a fault-finding drill.** Troubleshooting a circuit "engages
  students in the core scientific practice of modeling" (notes 6.2), so each lesson's last DO screens
  give a symptom and ask for the cause. The full bench drills belong to Fault-finding: from symptom
  to cause (planned), and are not repeated here.
- **Colour as before.** Ink for circuits, contacts, curves, traces and controls; a second curve
  (DOL against star, the relay's model against the winding) is dashed ink, never a new colour.
  Amber for key terms, teal for small labels (FLC, LRC, Ie, class 10, kW, rev/min, Hz). Red only for
  warnings and mistakes: two contactors closing on each other, a motor that will not get away, a
  changeover out of step, a winding past its insulation line, a lost phase, plugging into reverse.
  Green only for finished.
- **Your intake answers** (`intake.json`): to understand motor starting, control and protection
  and how to work with them; on the job and in everyday life; hands-on, with the why explained in
  full.

## 1. The overall topic
A motor needs gear around it to start it, stop it and keep it alive. The control circuit decides
who may start it and what happens when the power goes. Three-wire control latches in on a pulse and
drops out if the supply fails, so it waits for a fresh Start; two-wire control follows a maintained
switch and restarts by itself. Which one a motor gets is a choice by service: a steering gear or
fire pump should come back on its own, most other motors must not, or they all start at once on a
weak board. Starts at several stations go in parallel and stops in series, and the emergency stop
sits where it drops the whole circuit. Interlocks stop two incompatible things happening: forward
and reverse contactors closing together would short two lines, so each contactor's normally closed
contact sits in the other's coil circuit, often backed by a lever. Every protective contact is
normally closed so that a broken wire leaves the safe state.

Starting is a fight between torque and current. At standstill a motor draws six to eight times its
full-load current, and its torque must beat the load's to get it moving; the gap between the two
torques is what accelerates the inertia. The current drops the supply voltage, and the torque falls
with the square of the voltage, so a big dip can stop a motor getting away. Every reduced-voltage
starter trades torque for current by the same square. Star-delta gives each winding 58% of the
voltage, so a third of the line current and a third of the torque, about a quarter in life, with a
risky moment when it changes over. An autotransformer does the same trade at a tap you choose. A
soft starter lowers the voltage smoothly with thyristors and holds the current to a limit you set; a
drive changes the frequency instead, which is better but only worth it when the speed must change.

Protection watches heat. An overload relay copies the winding's heating from its current, set to
the motor's rated current and chosen by trip class for how long the start lasts. It cannot see a
blocked fan or a hot room; a thermistor in the winding can, but is too slow for a stalled rotor, so
both are used. A motor protection relay adds what a simple overload cannot see well: a lost phase,
which a running motor may survive while it overheats; unbalance, where a 1% voltage difference
becomes about 6% in current and heats the rotor; a stall or jam, which takes the winding to its
limit in seconds; too many starts; and earth faults. Last, stopping: coasting, or braking by DC
injection, dynamic and regenerative braking, or plugging, each chosen by where the energy goes and
backed by a spring-applied brake to hold the load.

**It builds on:**
- **Your trade:** contactors, overloads, isolators, start and stop stations and fault finding on
  them; BS 7671 motor circuits, protective devices and discrimination (Design and verification);
  the City & Guilds sister NVQ names DOL, star-delta, rotor-resistance, soft-start and variable
  frequency control (SECONDARY for your EAL award, notes 3.5). You can name and wire the starters;
  this course is why each figure is what it is, how to choose, how to set the protection and how
  to read a trip.
- **Motors:** the induction motor and slip (lesson 1); the DOL starter live, with the hold-in
  contact, the normally closed stop, the overload contact, no-volt protection and star-delta in one
  screen (lesson 2); the variable speed drive and V/f (lesson 3).
- **Reading drawings and schematics:** control schematics, coils and contacts named apart,
  permissives in series, the interlocked pair, the normally closed overload (lesson 3).
- **Electronics and power electronics:** the DC link (lesson 3); the chopper (lesson 6); the
  thyristor, firing angle and the soft starter named (lesson 5).
- **AC circuits:** star, delta, √3 and phase against line current (lesson 10); power factor (lesson 8).
- **Transformers and magnetism:** the opposing induced current (lesson 3); the autotransformer
  (lesson 8).
- **Generators and paralleling:** the set's dip on a motor start, the 90% line, sequencing and the
  open-transition reclose (lesson 8); the angle across an open breaker (lesson 5).
- **Mechanics and materials:** torque, inertia, net torque and run-up, P = Tω, ½Iω² (lesson 6).
- **Heat and fluids:** the heat store, thermal resistance, the time constant and the relay's
  thermal model (lesson 2).
- **Insulated systems and earth faults:** the first earth fault on an insulated supply and how it
  is found (lessons 2 and 7).
- **Powers and roots, Proportional reasoning, Percentages:** squares, ratios and per cent of a
  rated value.

**Not taught again:** the seal-in contact, the normally closed stop, the overload contact and
no-volt protection; reading a ladder; the induction motor and slip; V/f; the thyristor and firing
angle; star, delta and √3; the autotransformer itself; the set's dip; torque, inertia and run-up;
heating, cooling and the time constant; the insulated system's first fault. Each is used with a
one-line reminder, and only what is new is taught.

**Taught inline, because you have not met them** (notes 5): current follows voltage and torque its
square (lesson 3); a third of the current in star, from 1/√3 twice (lesson 4); copper heat as current
squared (lesson 6); trip class as a time at a current (lesson 6); negative-sequence current in words
(lesson 7); low-voltage release and low-voltage protection (lesson 1).

**Edges.** In: two-wire and three-wire control, stations, low-voltage release and protection,
emergency stop placement; electrical and mechanical interlocks, reversing, the time delay on
reversal, permissive sequence starting, fail-safe wiring; locked-rotor current and torque, load
torque, run-up, the dip's effect on the motor; star-delta and its changeover, open and closed
transition, the overload in the winding; the autotransformer starter; soft starters, their settings,
bypass and soft stop; soft starter against drive; thermal and electronic overload relays, setting,
trip class, thermal memory, PTC thermistors; phase loss, unbalance, stall, load jam, starts per hour,
earth fault as each shows itself; coasting, DC injection, dynamic, regenerative braking, plugging and
the holding brake. Out (section 4 lists them): breakers and feeder protection, fault levels and
discrimination (Switchboards, distribution and protection); motor testing and condition monitoring
(Maintenance and condition monitoring); PLCs, control loops and process instrumentation; drive
internals; rotor-resistance and reactor starters beyond a line; medium-voltage starters; DC motor
starters; the fault-finding drills.

## 2. The lessons, in the order they build
The order is your scope's, and the sources share it: the control circuit and its contacts, then
interlocks, then what the motor gives against what the load needs, then each way to cut the current,
then the comparison, then protection and braking (AAC, Iowa State, Benshaw, ABB, notes 1.3, 2.1,
2.2, 2.4, 8.2).

| # | Lesson | What it teaches |
|---|---|---|
| 1 | The control circuit: stations, two-wire and three-wire | Recall: power fails for a second and comes back; does Motors lesson 2's DOL restart? (No: the coil dropped out and the hold-in contact opened.) That is three-wire control, named here: "a pulse of control voltage is applied ... The pulse will bring in a contactor or relay which will electrically latch through one of it's own normally open contacts to hold itself in" (Schneider, notes 4.1). Two-wire: "a straightforward on/off switch will do the job. Applying power to the control circuit starts the motor, removing the control voltage stops it", so "the machine will restart immediately when power is restored unless the control signal has first been removed" (Schneider, notes 4.1). Three-wire exists "to prevent unexpected re-starts after an overload reset, power resumption after a power cut, emergency stop reset etc." because "the latching contactor will drop out after a supply or control interruption and will not restart until another start signal is given" (Schneider, notes 4.1). The names, inline: low-voltage release restarts by itself when the voltage returns; low-voltage protection does not (46 CFR 111.70-3, a US rule, notes 7.2). Which a motor gets is chosen by service: the US rule asks for low-voltage release on "a fire pump, elevator, steering gear, or auxiliary that is vital to the vessel's propulsion system ... if automatic restart after a voltage failure or its resumption to operation is not hazardous" (notes 7.2); the Polish Register asks for "no-voltage protection if motors need not be automatically re-started" (Part VIII 8.3.1, notes 7.1). Why most must not restart: motors are disconnected on a loss of supply, "Otherwise the generators could be tripped on overcurrent when supplies are restored due to the total starting current of all the connected motors" (Marine Electrical Practice, notes 7.3): Generators lesson 8's sequencing, seen from the starter. Reset on two-wire: "On 2-wire control ... the motor restarts by itself the moment the relay resets" (IQ Electro, notes 4.6). More than one station, taught as reasoning (UNCONFIRMED, notes 4.1): any Start may complete the coil's path, so starts go in parallel with each other and with the hold-in contact; any Stop must break it, so stops go in series. The cause: "An N.C. stop reads a broken wire the same as a pressed button, so the failure stops the motor" (ACC Automation, notes 4.1), so a cut wire to the far station stops the motor rather than leaving it with no stop. Remote stops by rule: oil and fuel pumps and machinery-space fans get "remote switching devices fitted at locations readily accessible from the main deck, but outside the machinery rooms" (Polish Register Part VII 5.4.2, inland, notes 7.1); "The local starting of fire and bilge pumps is to be possible even in case of failure in their remote control circuits" (5.4.3, notes 7.1), so a remote station is wired so its failure cannot take the local start away (my reading). The emergency stop "must be upstream of the overload to ensure that in the event of an emergency stop the control circuit will be de-energised requiring a “Start” signal to reset the control supply" (Schneider, notes 4.1). One-line reminders: the overload "never switches the motor itself. It tells the contactor to" (IQ Electro, notes 4.6); the ladder as Reading drawings lesson 3 read it (AAC, notes 2.1). One line on PLCs (decision above). Last screen: where the course goes. |
| 2 | Interlocks and reversing: two contactors that must never close together | Recall: how do you reverse a three-phase motor? (Swap any two lines, Motors lesson 1.) "For applications that require to reverse the direction of the motor (e. g. conveyor systems that require to change the direction of material flow) a second contactor must be added to the DOL starter" (ABB, notes 4.2). The danger: "phases A and B would be short-circuited together by virtue of the fact that contactor M ₁ sends phases A and B straight to the motor and contactor M ₂ reverses them" (AAC, notes 4.2). The electrical interlock: "auxiliary contacts on each contactor ... The energization of one contactor prevents the energization of the other" (AAC, notes 4.2). Reading drawings lesson 3 showed it drawn; here you build it and break it. The mechanical one: "a lever joining the armatures of two contactors together so that they are physically prevented from simultaneous closure" (AAC, notes 4.2). Why both, my reading (gaps): the contact stops the other coil being fed; the lever stops the other armature moving even if it is fed, so one failure is not enough. Fail safe: "The most common type of wiring and component failure is an “open” circuit ... a fail-safe system should be designed to default to its safest mode of operation in the case of an open circuit" (AAC, notes 4.2). So the interlock is a normally closed contact in series: break its wire and the other direction cannot start, which is safe; built from a normally open contact driving a blocking relay, a broken wire would let both close (computed from AAC's rule; my example). Welded tips: a welded contactor holds its own normally closed auxiliary open only if the two are mechanically linked (my reading; the mirror contact was seen without a kept quote, notes 4.2; gaps). Reversing on the run: "If the fan was still coasting forward and the “Reverse” pushbutton was pressed, the motor would struggle to overcome that inertia of the large fan ... drawing excessive current and potentially reducing the life of the motor, drive mechanisms, and fan" (Iowa State, notes 4.2), so a time delay holds Reverse off until it slows; lesson 8 names this as plugging. The star-delta pair is interlocked too: "An electrical interlock between star and delta is mandatory" (ABB, notes 4.2); "A normally closed auxiliary contact of each contactor goes in series with the other's coil, so star and delta can never be on together" (EDWartens, notes 4.2), the seed of lesson 4. Interlock against permissive (AAC, notes 4.2; both named in Reading drawings lesson 3): an interlock stops "two incompatible actions at once"; a permissive is a condition that must be met first. Sequence starting, built from permissives: an example lubricating-oil pump's auxiliary contact in the main motor's rung, so the main cannot start until the pump runs and stops if it stops (my example, labelled; the MCA oral syllabus's "sequential control circuits and associated system devices", notes 3.2). The rules: limit switches "that would ensure effective disconnecting of the electric motor" (Polish Register Part VII 5.1.10, notes 7.1); gear that allows "starting an electric motor only from the stop position" (5.1.11, notes 7.1); control that will "prevent the automatic restart of controlled machinery after its stopping by the safety system. Restart should be possible after manual reset" (16.2.3.7, notes 7.1). At sea: a windlass where "Power is supplied via reversing contactors" (Marine Electrical Practice, notes 7.3). |
| 3 | Why starting current matters: the torque gap and the dip | Recall: 50 N m net on 2 kg m²; what does the speed do? (Mechanics and materials lesson 6: rises at 25 rad/s² for as long as the net torque lasts.) Locked-rotor current: "Usually between six to eight times the rated current (for IE2 motors), but it can be more than 10 times the rated current" (ABB, notes 4.6); "between six and seven times full load current, but it can be as high as eight times" (Marine Electrical Practice, notes 4.3); "around 6 x Full Load Current (FLC), but levels above 9 x FLC are not uncommon" (Benshaw, notes 4.3). Taught as a range, never one number. It "stays high until the motor reaches about 75 percent of rated speed" (Kohler, notes 4.3). Starting torque: "A small motor, e.g. ≤ 30 kW, normally has a value of between 1.5 and 2.5 times the rated torque", medium "2 to 3 times", and really big motors start "sometimes even lower than the rated torque", so you cannot "start such a motor fully loaded, not even at DOL start" (ABB, notes 4.3). Rated torque from the plate, "Tn = 9550 x Pr nr" (ABB, notes 2.4), is Mechanics lesson 6's P = Tω in kW and rev/min, since 60 000 ÷ 2π = 9549 (computed). The worked motor: 30 kW at 1770 rev/min, 161.9 N m; at an example 2 times, 324 N m at standstill (computed, example values). The load: pumps and fans, "the load torque is low at the beginning of the start and increases with the square of the speed" (ABB 2004, notes 4.4); a loaded conveyor needs its torque from standstill (my reading; gaps). The run-up: motor torque minus load torque is the net torque on the inertia (Mechanics lesson 6). Where the curves come close the run-up slows, the current stays high longer and the winding heats: overload happens "During the starting phase when the starting time is too long, or if there is stalling conditions" (Schneider, notes 4.6), lesson 6's problem. The supply: the current "will cause a voltage drop in the supply, the magnitude of which is dependent upon the supply impedance" (Benshaw, notes 4.3). One recall screen of Generators lesson 8's dip; the new part is what it does to the motor. Taught inline, once: current follows the voltage and torque its square (ABB, notes 4.4, 4.5). "starting kVA is reduced as the square of the voltage dip. A 30 percent voltage dip reduces starting kVA by about 50 percent" (Kohler, notes 4.3), 0.7² = 0.49 (computed); the torque falls by the same square, so a 30% dip leaves the motor 49% of its torque, 159 N m of the worked motor's 324 (computed). Kohler: on a generator the dip "can inhibit the motor from reaching its operating speed" (notes 4.3). At sea: "if the motor is large in relation to the rating of the generators the starting of such a motor on an already loaded system might cause a momentary dip in voltage resulting in disturbances to other services" (Marine Electrical Practice, notes 4.3); a simulated shipboard system found "voltage collapse is possible when individual high power rated motors start directly-on-load" (2021 paper, notes 4.3), and dips and overcurrents "even if different motor starting methods are assumed" during sequential starts and reacceleration (notes 4.3). Protection must ride through it: "Overload and short-circuits protection is not to operate under the effect of starting currents of the protected devices" (Polish Register Part VII, notes 7.1). The cures, as a map of what follows: cut the voltage (lessons 4 and 5), change the frequency (Motors lesson 3), or start in turn (Generators lesson 8). Marine Electrical Practice adds that a winch's cage motor has its starting current limited to about four times full load, at a very low power factor, and that several winches together load the generators (notes 7.3). |
| 4 | Star-delta and autotransformer: less voltage, a third of the current | Recall: the phase voltage of a 440 V star (AC circuits lesson 10: 254 V). Star-delta: "the motor windings are connected in a star configuration, reducing the voltage to 1/√3 (~ 58%) of the full line voltage" (ABB, notes 4.4). Why a third of the current, computed inline: each winding gets 1/√3 of the voltage, so draws 1/√3 of its delta current; in delta the line carries √3 times the winding current, in star only once; so 1/√3 × 1/√3 = 1/3. "The starting current is about one third compared to direct-on-line starting, although it also reduces the starting torque to about 25 percent" (ABB, notes 4.4). Torque, contested: "[(1/√3)* (1/√3) ≈ 0,33]" is the rule, but "A more true value is 25% as there are additional losses" (ABB handbook, notes 4.4). "Star-delta is not adjustable, so if the torque is reduced too much, the motor will not start" (ABB, notes 4.4); it "only works when the application is light loaded during the start" (ABB 2004, notes 4.4). The motor must be built to run in delta (Motors lesson 2). Worked: DOL at 6 × 50 A is 300 A, star about 100 A; the example 324 N m falls to 108 N m by the rule, about 81 N m in life (computed, example values). The parts: "three contactors: one star, one delta, and one line contactor. Additionally, a motor protection device (like overload relay or manual motor starter) and a timer are required" (ABB, notes 4.4), with lesson 2's mandatory interlock. The changeover: "In order to prevent a high current peak, at least 85 % of nominal speed must be reached before switching from star to delta" (ABB catalogue, notes 4.4; another ABB route gives 80%, SECONDARY). The dwell: "A transition time (or dwelling time) of 50 ms is fixed between opening of the "star" contactor and closing of the "delta" contactor ... This prevents short circuit between "star" and "delta"" (ABB, notes 4.4); in open transition "the current interruption may reach up to 95 ms", so check the speed fall is acceptable (ABB, notes 4.4); "delaying the switch from star to delta may lead to motor deceleration and current peaks in the delta phase" (ABB, notes 4.4). The spike, contested (decision above): "typically lower than in a DOL start" (ABB) against "twice locked rotor current and a torque transient of four times locked rotor torque" on an out-of-phase reclose (Benshaw, notes 4.4). Why: "The rotor is still spinning and magnetised, so the reconnection causes a current and torque spike"; "Closed-transition designs keep the motor connected through the changeover, typically with an extra contactor and resistors, at extra cost" (EDWartens, notes 4.4). The overload's place: in the winding circuit, "set it to 0.58 times the rated motor current ... Setting it to the full nameplate current leaves the motor unprotected" (EDWartens citing Siemens, notes 4.4; IQ Electro's "0.58 × FLA, because only 1/√3 of the motor current flows through it", notes 6.3): 0.58 × 50 A = 29 A (computed). The autotransformer, Transformers lesson 8's one winding with a tap: "Taps on the transformer provide selection of 80, 65, or 50 percent of initial line voltage to the motor terminals. Starting torque is reduced by the voltage squared to give 64, 42, or 25 percent of the full-voltage value" (Kohler, notes 4.4). Line current, computed: at 65%, the motor draws 0.65 × 300 = 195 A and the line 0.65 × 195 = 127 A, for 42% of the torque. Star-delta is the same trade at 58% (decision above). Eaton: "Produces the most torque per incoming line ampere of any reduced-voltage starting method" (notes 4.4); its costs: "Large footprint", "“Bump” on transition to full voltage", and "motor must typically be unloaded during the start sequence" (Eaton, a medium-voltage guide whose percentages are the same, notes 4.4). Both are the marine book's two ways: "The starting current can be reduced by using a star-delta type of starter or by using the auto-transformer method" (Marine Electrical Practice, notes 4.3). |
| 5 | Soft starters, and when a drive is the better answer | Recall: what does a later firing angle do? (Electronics lesson 5: less of each half-cycle gets through, so less voltage.) The soft starter: "back-to-back thyristors or triacs in each ac supply line to the motor ... their turn-on is successively delayed less for each ac half cycle. The delayed switching effectively ramps up the average ac voltage to the motor until the motor sees full line voltage" (DieselShip, notes 4.5). Electronics lesson 5 named it; this lesson sets it up. Lesson 3's rule, now adjustable: half the voltage, about half the current, about a quarter of the torque (ABB, notes 4.5). Three settings. Initial voltage: "if the voltage is set too low, for example 20 %, the starting torque will become 0.2 2 = 0.04 = 4 % only, and the motor will not start from the very beginning", so find "a level that is just high enough to make the motor take off directly to avoid unnecessary heating" (ABB, notes 4.5); "most applications use a start level that is 30% of the line level", higher for screw compressors (DieselShip, notes 4.5). Ramp time: "The typical start-up time for most applications ranges from 5 to 10 sec", longer on pumps and compressors where "pressure waves" build in the pipes (DieselShip, notes 4.5). Current limit: when it is reached, the starter holds the voltage "until the current drops below the set limit, and then continues ramping up to full voltage" (ABB, notes 4.5); "adjustable, typically 2.5 to 4.5 × Ie" (Cballast, notes 4.5). Worked: the 30 kW motor on a 3 × FLC limit draws 150 A of its 300 A locked-rotor current, so it sits at about half voltage at standstill with a quarter of its locked-rotor torque, about 81 N m (computed, example values): enough for a pump whose torque starts low, not for a loaded conveyor. The ramp is not the start: "A common misunderstanding is that this parameter sets the start time, that is the time for the motor to reach full speed. This is not true." The ramp only sets when full voltage arrives; unloaded, the motor gets there sooner, and heavily loaded, later (ABB, notes 6.3). "The ramp time should not be too long, as this will only result in unnecessary heating of the motor and a risk of the overload relay tripping" (ABB, notes 4.5). Bypass: "Thyristors dissipate heat while current flows. That is why most soft starters now use a bypass" (EDWartens, notes 4.5); "Once the motor hits its rated speed, the thyristor switching circuit may be bypassed" (DieselShip, notes 4.5). Soft stop: "a soft stop , which ramps the voltage down to stop pumps without water hammer" (EDWartens, notes 4.5). Against the drive: a drive changes the frequency, so the field speed (Motors lesson 3); a soft starter keeps 60 Hz and only lowers the voltage, so it never sets the running speed (my reading). ABB: "a variable frequency drive is ideal for applications that require continuous speed adjustments and advanced torque control. However, if speed control is not needed during normal operation or only for a minor time, using a VFD solely for starting and stopping the motor is inefficient" (notes 4.5); "Using a VSD with the sole purpose of ensuring soft starting and stopping of full-speed motors can therefore be considered an unnecessarily advanced solution" (ABB catalogue, notes 4.5). Why the drive needs less current, labelled my reading (decision above). The choosing screen: DOL, star-delta, autotransformer, soft starter and drive by starting current, starting torque, adjustable or not, and cost, from ABB's "When to use" lists (notes 1.3, 4.5) and Cballast's table (notes 4.5). The inside-delta connection is named only (notes 4.5). |
| 6 | Overload: heat, not current | Recall: a winding warms until heat out equals heat in, and takes a time constant to get there; how long for a motor? (Heat and fluids lesson 2: 0.5 to 5 hours.) What the relay is for: "An over current protection device such as a circuit breaker or fuse protects against excessive currents such as a short circuit and generally operates instantly. However, an overload relay protects against a running over current that would cause overheating" (Siemens, notes 4.6). Why heat: "insulation life is halved for each 10ºC rise in temperature above the rated value", and "As electric motors have a great heat storage capacity, it means that occasional short duration overloads may not adversely impact the motor" (PDH, notes 4.6), while "prolonged overloads of only several percent may end in premature ageing and insulation fault" (PDH, notes 4.7). Inline: copper heat goes as current squared, so 1.2 times the current makes 1.44 times the copper loss (computed from I²R). The bimetal: "The motor current flows through the bimetal tripping elements and heats them directly and indirectly. In case of an overload (over current), the bimetal elements bend" (ABB, notes 4.6), a small heat store copying the motor's big one; "This tripping time is inversely proportional to the current flow through the overload relay, so the higher the current flow, the faster it trips" (ABB, notes 4.6). The setting: "the setting current is the rated current of the motor and not the tripping current (no tripping at 1.05 × In, tripping at 1.2 × In shall occur in less than 2 hours" (ABB, notes 4.6). The marine bands, "105 to 125% of the rated current" (Polish Register Part VIII 8.3.2, notes 4.6) and "between 105% and 120% of the motor full load current" (Marine Electrical Practice, notes 7.3), are where that relay trips (decision above). Trip class, inline: "the maximum tripping time in seconds under specified test conditions at 7.2 times the setting current" from cold (ABB, notes 4.6); thermal class 10A 2 to 10 s, 10 4 to 10 s, 20 6 to 20 s, 30 9 to 30 s; electronic 10E 5 to 10 s, 20E 10 to 20 s, 30E 20 to 30 s (ABB table, notes 4.6). Choosing: "Class 10 is commonly used to protect artificially cooled motors such as submersible pump motors of low thermal capacity.. Class 20 is usually sufficient for general purpose applications. Class 30 is usually required for high inertial loads to help prevent nuisance tripping" (Siemens, notes 4.6); "A class 20 relay on a motor with a normal start protects it less well than a class 10; a class 10 on a heavy start trips before the motor is up to speed" (Cballast, notes 4.6); "Select the tripping class so that the motor is thermally protected even when the rotor is blocked" (ABB, notes 4.6). Worked: the 30 kW motor's class point is 7.2 × 50 A = 360 A; an example fan that takes 12 s to run up at about 6 times may trip class 10 and rides through class 20 (computed against ABB's table with example run-up; the real time at 6 times is read off the maker's curve, gaps). Thermal memory: "After tripping due to an overload, the relay requires a certain period for the bimetal strips to cool down ... The relay can only be reset once it has cooled down" (ABB, notes 4.6). Electronic relays: "the possibility to select a trip class (10E, 20E, 30E)" (ABB, notes 4.6); "The overload relay calculates the thermal state and thermal capacity of the motor continuously" (Schneider, notes 4.6), Heat and fluids lesson 2's model in a box; the replica "nearly matches the heating characteristic of a motor", while an inverse-time relay "will tend to overprotect at low currents and underprotect at high currents" (eCampus, notes 4.7). What current cannot see: "A thermal overload relay infers winding temperature from line current. That inference holds while the motor is cooled normally and fails in the cases that actually burn windings: blocked ventilation, high ambient, a clogged filter, rapid start-stop duty" (Focusens, notes 4.6); the PTC "reacts to causes in which the current remains unremarkable, such as dirty cooling fins, a defective fan or an excessively high ambient temperature" (ATEK, notes 4.6). What it cannot do: on a locked rotor "the PTC thermistor cannot provide sole protection" (ATEK, notes 4.6), so "Standard practice is to run both" (Focusens, notes 4.6); ATEK's table of what each sees (notes 4.6). Rules that turn the trip into an alarm: fire pump feeders "shall not be fitted with overload protection operating on the thermal relay basis. Visual and audible signals may be substituted" (Polish Register Part VIII 8.3.3, notes 4.6); steering gear gets "Only short-circuit current protection" with "Visual and audible alarms warning of motor overload" (Part VII 8.4.1, notes 7.1). Why, my reading: there a stopped motor costs more than a burnt one. The bench mistakes come last (notes 6.3, listed in section 4). |
| 7 | Motor protection relays: a lost phase, unbalance, a stall and an earth fault | Recall: three balanced currents in a neutral add to what? (AC circuits lesson 10: zero.) Now one is missing. What a motor relay watches: "extended start relay protection - loss-of-load relay protection - number of starts limitation - stalling relay protection - short circuit relay protection - thermal relay protection ... earth fault relay protection - negative sequence current detection - winding RTD measurement/trip - under-voltage relay protection" (PDH, notes 4.7); larger motors are protected against "Stator overheating * Stator faults * Overload and locked rotor (stalling) * Unbalanced phase currents * Undervoltage and underfrequency * Maximum starts overtime" (eCampus, notes 4.7). Each fault is taught by how it shows itself in the three currents. A lost phase: "It is possible for the motor to continue to run even if one or more of the phases that power it are disconnected ... In the remaining phases, the current will likewise increase significantly, causing the motor components to overheat inside" (Wiley, notes 4.7); "the current increases by two to three times, and the shaft power output drops by roughly 70%" (Wiley, notes 4.7); but "the motor cannot be started under this condition because it is unable to rotate" (Wiley, notes 4.7). Causes: "Fuses are used for protecting smaller motors, but they involve the risk of leaving the motor connected to a single-phase supply" (eCampus, notes 4.7); Motors lesson 2's worn main contact. Detecting it: a bimetal "offers a limited form of phase loss protection by means of a differential tripping mechanism", an electronic relay "trips in less than 3 seconds" (Schneider, notes 4.7); IEC's phase loss sensitivity makes the relay trip "In the event of a feed failure or severe phase unbalance" (ABB, notes 4.7); "this loss of phase condition may not be obvious" (EPRI, notes 4.7). Unbalance: "percent voltage unbalance = 100 · (maximum voltage deviation from average voltage) / average voltage" (Basler, notes 4.7): 440, 436 and 450 V average 442 V, worst 8 V off, 1.8% (computed, example). "Typically, a 1% voltage unbalance can cause approximately a 6% full load current (FLC) unbalance" (Hitachi, notes 4.7); "6 to 10 times as large as the voltage unbalance" (US DOE, notes 4.7). Why so much, in words (decision above): "The negative-sequence current I2 from the unbalance causes rotor heating ... because of increased line current flow at 120 Hz on a 60 Hz nominal motor" (Basler, notes 4.7), and "The low negative-sequence motor impedance causes the amount of negative-sequence current to be typically about five times larger than the amount of negative-sequence voltage" (Basler, notes 4.7). The heat: "Total Temperature Rise = Balanced Temperature Rise x (1 + 2 x (% Voltage Unbalance) 2 /100)" (DOE, notes 4.7): 2% gives 8% more rise, 3% gives 18% (computed). The trip: "if the current on any phase is 25% greater than the average of all three phases" (Schneider, notes 4.7). A stall: "Winding insulation can reach its thermal limit in a matter of seconds" (Wiley, notes 4.7); one thermal element covers "Locked rotor starts ➤ Running overload ➤ Unbalance current/negative-sequence current heating ➤ Repeated or frequent starting" (SEL-710, notes 4.7); "Load-jam protection trips the motor quickly to prevent overheating from stall conditions" (SEL, notes 4.7); a speed switch warns or trips "if the speed switch is not closed within the speed switch time delay after the motor start begins" (SEL, notes 4.7). Starts: "minimize the number of starts because each start reduces the life of the motor" (Basler, notes 4.7); "‘hot’ and ‘cold’ starts can be recognized" and a delay set "between consecutive starts to allow the motor to cool down" (PDH, notes 4.7). Earth fault, one screen (decision above): "Since the stator windings are totally enclosed in earthed metal the failure would soon involve ground, which would then trip the instantaneous earth fault protection" (PDH), though it "may not operate which depends on the fault location in a motor winding" (PDH); on an insulated supply "no ground fault current flows in the case of single ground fault. Nevertheless, detection is still important" (PDH, notes 4.7): Insulated systems lessons 2 and 7, used. The rules: windlass and mooring winch cage motors must "withstand ... the stalling in ”on” position at the rated voltage for at least 30 seconds for windlasses and at least 15 seconds for mooring winches" (Polish Register Part VII, notes 7.1); steering gear alarms for "voltage failure in any of the phases" (notes 7.1). Basler's list sorts causes into source-induced (loss of phase, unbalance, undervoltage, phase reversal) and operation-induced (high duty cycle, jogging, rapid reversing) (notes 4.7). The breaker and feeder settings behind the relay are deferred (section 4). |
| 8 | Stopping and braking: where the energy goes | Recall: the 2 kg m² disc at 151.8 rad/s holds 23.1 kJ; double the speed? (Mechanics and materials lesson 6: four times.) Every stop sends that energy somewhere. An example fan of 20 kg m² at 1770 rev/min holds 344 kJ (computed, example values). Coasting: friction and the load take it; "In applications where a high inertia load is present, it can take a long and undesirable amount of time for the motor to stop, which may pose safety hazards due to rotating machinery" (KB, notes 4.8); "Coasting continues until kinetic energy is expended" (DigiKey, notes 4.8). The soft stop (lesson 5) slows a pump's stop, it does not brake (my reading; ABB, notes 4.8). DC injection: "the rotor will find itself spinning inside a stationary magnetic field. This causes currents to be induced in the rotor bars, which in turn causes a braking force to develop in the rotor in accordance with Lenz’s Law" (instrumentationtools, notes 4.8), Transformers lesson 3's opposing current; "Before DC injection braking can begin, the AC power to the motor stator must be disconnected" (Motion Control Tips, notes 4.8); the energy ends as heat in the rotor, so it is "rarely used to hold loads or serve as failsafe brake systems" (DigiKey, notes 4.8). Dynamic braking "works the motor as a generator, dissipating energy through a resistive load" (control.com, notes 4.8); in a drive the energy comes back into the DC link, so "the VFD must be equipped with a braking resistor" with "A special transistor rapidly switched on and off to regulate DC bus voltage" (instrumentationtools, notes 4.8): Motors lesson 3's drive that trips when a big fan is stopped quickly, with its cause, and Electronics lessons 3 and 6. Regenerative braking "pumps that energy back into the power supply grid" (control.com, notes 4.8), best "with frequent stops and starts or overhauling loads" (Motion Control Tips), "as on elevators and incline conveyors" (DigiKey), "cranes lowering heavy loads" (Electrical Academia, notes 4.8). Both fade: "the braking force decreases as the motor (rotor) slows down", so "DC injection brakes are often used in conjunction" for the end of the stop (Motion Control Tips, notes 4.8). Plugging: "actively applying power to the motor in the opposite direction of its rotation", "the most powerful method" (control.com, notes 4.8); "the amount of current flowing when plugging is applied is almost equal to the normal starting current" and "One plugging stop is generally recognized as being equivalent to about three repetitive normal starts" (Electrical Academia, notes 4.8); "some means must be provided to remove all power from the motor at the instant of change in direction" (Electrical Academia, notes 4.8): a zero-speed switch, or it runs up backwards. Lesson 2's coasting-fan reversal was plugging by accident. Holding: "the mechanical brake has to be fail-safe by being applied automatically when power is removed" (Electrical Academia, notes 4.8); "an overhead crane might use the dynamic method for slowing down a load, and a solenoid-operated mechanical brake for holding the load stationary" (notes 4.8); a windlass motor with an integral spring-applied, electromagnetically released disc brake, fed through reversing contactors (Marine Electrical Practice, notes 7.3). Power loss: "If a VFD’s braking ability depends on the presence of AC line power, and that line power suddenly is lost, the VFD will have no braking capacity at all!" (instrumentationtools, notes 4.8). The last screens are a mixed set from the whole course. |

## 3. Can it be taught mostly visually, through interaction?
**Partly** (RUNBOOK section 0, item 3). Every lesson is a steps lesson of about 12 screens, SHOW then
DO, ending on two or three mixed puzzles. SHOW screens can carry a short paragraph where the idea
needs words, at most about 90 words: why two-wire restarts by itself, why a normally closed
interlock fails safe, why torque falls as the square, why the changeover can be worse than the
start, why the relay cannot see a blocked fan. Each lesson has one main picture you move with your
finger, chosen because it shows the cause, not just the answer. The research supports three choices
for all eight. Predict first: predict-observe-explain supported with simulations beat the control
group in a 2025 study (notes 6.2), so every picture opens on a prediction. Fix a wrong example
beside a worked one: troubleshooting "pre-prepared erroneous examples ... impact their learning
positively" (notes 6.2), and ungraded troubleshooting did better than graded in another study
(notes 6.2), so the fault screens give a hint and Why?, never a score. End on something new:
"promoting transfer ... to novel, dissimilar problems ... remains a key challenge" for worked examples
(notes 6.2), and transfer tasks should "require predictions, evidence tests, representation
comparisons, model revision and unaided transfer" (notes 6.2), so each lesson's last DO screens are
a case it has not shown. Two circuit-misconception findings shape the control lessons: "sequential
reasoning" persists into university (notes 6.1), so the ladder lights the whole loop, not just what
is "after" a contact; and building on what you already have (the "seeds of science", notes 6.1) is
why each lesson opens on a recall. Every step has a `still` or `read` for the read-through and your
Book.

- **Lesson 1, the live ladder.** One rung, drawn as Reading drawings lesson 3 drew it, with the
  contactor, the motor and the supply drawn faint beside it. Buttons you press and release: Start,
  Stop, and the emergency stop. A "+ station" control adds a second and third Start and Stop at a far
  panel, and the rung redraws with the starts in parallel and the stops in series. A switch turns it
  into two-wire control with a maintained switch. A "supply dips" button drops the voltage for a
  second: three-wire drops out and stays out, two-wire comes back on, and a tag names low-voltage
  protection or release. A "cut wire" tool breaks any wire you tap: cut one to a far stop and the
  motor stops. The lit path shows current round the whole loop. *Why:* the cause in this lesson is
  where the coil's path can be made and broken. Schneider's two definitions (notes 4.1) are two
  behaviours on the same dip, so seeing both side by side is the lesson. The cut-wire tool shows why
  stops are normally closed and in series, "a broken wire the same as a pressed button" (notes 4.1),
  which is how the several-station rule is reasoned rather than recited (decision above). Lighting
  the whole loop answers sequential reasoning (notes 6.1).
- **Lesson 2, the reversing starter.** Top: three lines into two contactors, F straight through and
  R with two lines crossed, then the motor with a rotation arrow. Bottom: the ladder with both rungs.
  Toggles: electrical interlock on or off, mechanical lever on or off. Press Forward, Reverse, or
  both. With neither interlock, both close and a red flash marks two lines meeting. Fault tools: weld
  F's tips, cut the interlock wire, swap the interlock to a normally open contact. A fan load with
  inertia: press Reverse while it coasts forward and a current bar jumps; add the timer and Reverse
  waits. A sequence switch adds a lube-pump rung whose contact permits the main motor. *Why:* the
  danger is physical, "phases A and B would be short-circuited together" (AAC, notes 4.2), so the
  picture must show the power circuit, not only the logic. Turning the two interlocks on one at a
  time shows each guards a different failure (decision above). Cutting the wire against the two ways
  of wiring the interlock is AAC's fail-safe rule made visible (notes 4.2). The coasting fan is Iowa
  State's case (notes 4.2), and it seeds lesson 8.
- **Lesson 3, the torque gap.** A torque-against-speed graph: the motor's curve from standstill
  torque up through its peak to synchronous speed, and the load's curve (switch: pump or fan,
  rising as speed squared; loaded conveyor, level). The gap between them is shaded: that is the net
  torque. Below, current against speed, high and flat until about 75% speed. Press start: a dot
  climbs the speed axis, fast where the gap is wide and slow where it is narrow, and a run-up clock
  counts. A supply-voltage slider shrinks the motor curve as the square and the current as the
  voltage; drag a 30% dip and the conveyor's dot stops where the curves cross, in red. An inertia
  slider changes only the clock. *Why:* the cause of a slow or failed start is the gap, Mechanics
  lesson 6's net torque, and the gap is only visible with both curves on one graph. The square rule
  (ABB, Kohler, notes 4.3 to 4.5) is the one thing the slider teaches. The current curve held high
  until about 75% speed (Kohler, notes 4.3) shows why a long run-up heats the motor, which is lesson
  6. It is not Generators lesson 8's picture: that one showed the voltage; this one shows the motor.
- **Lesson 4, the changeover.** The lesson 3 graph with two motor curves, delta solid and star
  dashed at a third (a toggle shows ABB's "about 25%" in life), the same load, and the current
  curves below. Under it, line current against time. Drag the changeover speed (50 to 95%) and the
  dwell (0 to 100 ms), then start. The trace runs at the star level, drops to zero in the dwell
  while the speed sags, then jumps at delta: small if the motor got near full speed, near the DOL
  level if it did not. A "phase at reclose" switch shows Benshaw's out-of-step case, the jump going
  red. A switch swaps in the autotransformer with its three taps; a readout gives motor current,
  line current and torque, each the tap or its square. *Why:* the changeover is the part the Motors
  screen could not show, and its size depends on a speed and a moment (ABB 85%, 50 ms, 95 ms;
  Benshaw's reclose, notes 4.4), so the picture needs a time axis and both sliders. Showing ABB's
  and Benshaw's figures on the same trace is how the contested point is taught. The tap readout
  makes "the line sees the tap squared" a thing you watch, not a formula.
- **Lesson 5, the ramp.** Three sliders, initial voltage, ramp time and current limit, and three
  traces against time: voltage, current and speed. On the right, the lesson 3 graph with the motor
  curve breathing as the voltage rises. Start a pump: the voltage ramps, the current meets its limit
  and the voltage waits, then carries on. Set 20%: nothing turns for the first seconds, and a heat
  bar fills. Load it as a conveyor and the speed arrives long after the voltage reached full, with a
  marker showing the ramp's end and the real start's end apart. A bypass contactor closes at speed.
  A drive switch replaces the soft starter: the same start at far less current. *Why:* the commonest
  setting mistake is reading the ramp as the start (ABB, notes 6.3), and only a picture with both
  the voltage trace and the speed trace on one time axis shows they differ. The current limit
  holding the voltage is ABB's own description (notes 4.5). The drive switch makes ABB's choice
  rule (notes 4.5) something you see in the current trace.
- **Lesson 6, the heat store.** The winding drawn as a tank of heat: a tap filled by current
  squared, a drain set by cooling (a fan icon). A temperature trace against time with the
  insulation's line in red. Beside it the relay: a small bimetal, or an electronic model, with its
  own trace, dashed. Controls: load as a multiple of rated current (1.0 to 7.2), trip class (10A, 10,
  20, 30), start a run-up, reset. Hold 1.05 and nothing trips; hold 1.2 and it trips within the
  readout's two hours, run fast. Start a heavy fan: class 10 trips before it is up to speed, class 20
  lets it go. Block the fan: the tank's drain shrinks, the winding climbs past its line, the relay's
  trace stays where it was. A thermistor switch puts a sensor in the tank and it trips. Lock the
  rotor with only the thermistor and it trips late. Press reset straight after a trip and it refuses
  until the bimetal cools. *Why:* "heat, not current" is the one idea, and the picture shows the
  heat and the current's guess at it side by side. It is Heat and fluids lesson 2's heat store, so
  the tank is recognised, not taught. The blocked fan and locked rotor are ATEK's two rows (notes
  4.6), each the case one device misses. Class against run-up is Cballast's pair of sentences (notes
  4.6), and refusing reset is ABB's thermal memory (notes 4.6).
- **Lesson 7, the three currents.** A motor with its three line currents as bars and as three arrows
  that close in a triangle when balanced. A relay panel: thermal, phase loss, unbalance, stall or
  jam, starts, earth fault, each with a timer. A fault picker: lose a phase (running, or at start),
  voltage unbalance (slider, 0 to 5%), jam the load, earth fault (switch: earthed or insulated
  supply). A time cursor you drag through the event. Lost phase running: one bar falls to zero, the
  other two rise two to three times, the shaft power drops and the rotor heat climbs; at start the
  speed never moves. Unbalance: a small voltage spread opens a far larger current spread, and the
  rotor heat bar grows with it. Jam: all three jump to the locked level and the stall timer fills in
  seconds. Earth: on earthed, a fault current and an instant trip; on insulated, no current, only the
  monitor's reading moves. *Why:* lesson 7 is "how each fault shows itself", so the picture is the
  thing the relay sees, the three currents. The figures are the notes' own: two to three times on a
  lost phase (Wiley), about 6 times at 1% (Hitachi), 25% above average to trip (Schneider), seconds to
  the thermal limit on a stall (Wiley), no current on an insulated first fault (PDH) (notes 4.7). The
  triangle that will not close is AC circuits lesson 10's balanced set, broken.
- **Lesson 8, where the energy goes.** A fan on a shaft, its stored energy as a bar labelled in kJ,
  and speed against time. A method picker: coast, DC injection, dynamic, regenerative, plugging. Press
  stop: the energy bar drains into a labelled destination (friction, rotor heat, resistor, supply)
  at the method's own rate, and the speed trace falls to match. Dynamic and regenerative fade near
  zero speed; a "finish with DC" switch completes the stop. Plugging stops fastest and keeps going
  into reverse in red unless the zero-speed switch is on, and a heat meter shows about three starts'
  worth. A "power lost" button: the drive's braking dies, the spring brake applies. *Why:* every
  method's use and limit follows from where the energy goes, and the stored energy is Mechanics
  lesson 6's ½Iω², so one bar sorts all five (notes 4.8). The fade near zero speed is Motion Control
  Tips' reason to finish with DC (notes 4.8). The power-lost button is instrumentationtools' warning
  and the fail-safe brake rule (notes 4.8), which is why the windlass carries one (notes 7.3).

## 4. What else
- **Benchmark (notes 1, 2, 8).**
  - **Brilliant:** no motors or motor control course was found (absence UNCONFIRMED, notes 1.1).
    Circuits is 31 lessons of bulbs and puzzles that "assumes no prior knowledge" and Electricity and
    Magnetism is 9 lessons ending on fields (notes 1.1). So Brilliant sets how to teach (predict,
    play, a small puzzle), not what to teach (notes 1.1, 1.2).
  - **The nearest public course is the makers' guides** (notes 1.3). Benshaw's *Get Your Motor
    Running* Part 3 ends "Wye-Delta Starters", "Solid-State Soft Starter", "Variable Frequency
    Drives", "Comparing Starting and Control Methods" (its earlier sections UNCONFIRMED); ABB's
    *Motor Starting Solutions* runs DOL, star-delta, soft starter and drive, each with "When to use";
    ABB's *Softstarter Handbook* runs DOL, star-delta, frequency converter, softstarter, comparison,
    functionality and applications (notes 1.3, 2.4). Lessons 3 to 5 follow that order.
  - **All About Circuits** (Volume IV): relays and contactors, then ladder diagrams, permissive and
    interlock circuits, motor control circuits, fail-safe design and PLCs (notes 2.1). Lessons 1
    and 2 follow its order and leave out its PLC page.
  - **Iowa State, Applied Industrial Electricity** chapter 10: motor control circuits (forward,
    reverse, seal-in, the time delay on reversal), then contactors (notes 2.2).
  - **WEG's soft-starter guide**: starting categories, DOL, star-delta, series-parallel and the
    autotransformer, with advantages and disadvantages (its star-delta lines UNCONFIRMED as quotes,
    notes 2.3).
  - **The protection and braking guides** (ABB, Siemens, Schneider, SEL, Basler, ATEK, control.com):
    none teaches starting and protection in one run (notes 1.3), so lessons 6 to 8 take their order
    from the overload and relay guides: what the relay is for, its setting and class, what it cannot
    see, then the relay's other elements, then braking (notes 4.6 to 4.8).

  What they lack that you need: none of the guides joins starting, protection and braking, none
  explains why the figures are what they are, and none is marine. Lessons 3, 6 and 7 add the cause
  behind each figure, and the rules in notes 7 give the marine side.
- **His aim (notes 3).** You have no syllabus for the Navy courses ahead, so the course is planned
  against public standards and marine syllabi, and where that is a guess it says so.
  - **STCW Table A-III/6** (electro-technical officer): "Electro-technology and electrical machines
    theory", "Electrical power distribution boards and electrical equipment" (notes 3.1); "Function
    and performance tests of ... protective devices" and "Detection of electric malfunction, location
    of faults and measures to prevent damage" (Hong Kong annex, notes 3.1).
  - **MCA:** MSN 1860's oral syllabus, "protection devices for Generator, Motor (including types and
    various starting methods)" and electrical drives (notes 3.2); MIN 654 (April 2026), "Electrical
    motors including staring methodologies like DOL, star and delta etc." and "sequential control
    circuits and associated system devices" (notes 3.2).
  - **Pearson HN Unit 4021:** "LO2 Explore the operation and the various starting methods of
    induction machines" (notes 3.3); its content lines (DOL, star-delta, VFD, protection devices) are
    UNCONFIRMED as quotes, and Unit 5010's "starting and braking" is SECONDARY (notes 3.3).
  - **Maritime electrical fitter (ST1403, Level 3):** work on "electrical and data systems on
    maritime vessels", including "propulsion machinery ... reactor and auxiliary systems", with fault
    diagnosis and maintenance (notes 3.4). No line names starters (notes 3.4).
  - **US Coast Guard:** "Repair faulty motor controller (OICEW)" is a named practical task (NVIC
    17-14, notes 7.3).
  - **My guess:** your Level 3 marine engineering course will have you start, stop, isolate and
    reset motors on pumps and fans, and read why one tripped. This course gives you the why behind
    each of those at the depth of the MCA lines, so any starter or relay you meet reads as the same
    two rules.
- **Starting point (notes 3.6, 5).** Nothing below is taught again; each is used with a one-line
  reminder.

  | Idea | Earlier lesson | Used here |
  |---|---|---|
  | Start N/O, Stop N/C, hold-in contact, overload contact, no-volt protection | Motors 2 | Lesson 1's recall and its starting point |
  | Reading a ladder; permissives in series; the interlocked pair; N/C protective contacts | Reading drawings 3 | Lessons 1 and 2 |
  | Swap two lines to reverse; slip; the rotor at standstill | Motors 1 | Lesson 2's recall; lesson 3 |
  | Star-delta in one screen; the motor must run in delta | Motors 2 | Lesson 4 goes further |
  | V/f and the drive; the drive that trips on a fast stop | Motors 3 | Lesson 5's comparison; lesson 8's dynamic braking |
  | Star, delta, √3, phase and line current; balanced currents add to zero | AC circuits 10 | Lesson 4's recall and the third; lesson 7's recall |
  | Thyristor, firing angle; the soft starter named | Electronics 5 | Lesson 5's recall and its hardware |
  | The DC link; the chopper | Electronics 3, 6 | Lesson 8's braking resistor |
  | The opposing induced current | Transformers 3 | Lesson 8's DC injection |
  | The autotransformer and its ratio | Transformers 8 | Lesson 4's autotransformer starter |
  | The set's dip, the 90% line, sequencing, the out-of-phase reclose | Generators 8 | Lesson 3's recall; lesson 4's reclose |
  | The angle across an open breaker | Generators 5 | Lesson 4's changeover |
  | Net torque on an inertia; run-up; P = Tω; ½Iω² | Mechanics and materials 6 | Lessons 3 and 8 |
  | The heat store, thermal resistance, the time constant, the relay's model | Heat and fluids 2 | Lesson 6 |
  | The insulated system's first fault; finding it | Insulated systems 2, 7 | Lesson 7's earth fault screen |
  | Squares, ratios, per cent of a rated value | Powers and roots; Proportional reasoning; Percentages | Lessons 3 to 7 |
  | BS 7671 motor circuits, protective devices, discrimination | Design and verification; your trade | Lesson 6's split from the breaker |

  From your trade: you have wired DOL and star-delta starters, set overloads and found faults on
  them. What is new is why each number is what it is, and how to choose and set.
- **Where it is used (each cited before a lesson uses it).** Public, general marine and industrial
  equipment and public rules only; nothing about any naval vessel (notes 3, 7).
  - **The control circuit (1):** three-wire to prevent "unexpected re-starts" (Schneider, notes 4.1);
    low-voltage release on fire pumps and steering gear (46 CFR, notes 7.2); no-voltage protection
    (Polish Register Part VIII 8.3.1, notes 7.1); remote stops for fuel pumps and fans and a local
    start for fire and bilge pumps (Part VII 5.4.2, 5.4.3, notes 7.1); motors disconnected on a loss
    of supply so the sets are not tripped on restoration (Marine Electrical Practice, notes 7.3);
    "Repair faulty motor controller" (NVIC 17-14, notes 7.3).
  - **Interlocks and reversing (2):** reversing for conveyors (ABB, notes 4.2); a windlass on
    reversing contactors (Marine Electrical Practice, notes 7.3); the star-delta interlock (ABB, notes
    4.2); limit switches, start only from stop, manual reset after a safety stop (Polish Register
    Part VII, notes 7.1); the MCA's sequential control circuits (notes 3.2).
  - **Starting current (3):** a generator's dip that stops a motor getting away (Kohler, notes 4.3);
    a ship's momentary dip (Marine Electrical Practice, notes 4.3); voltage collapse in a simulated
    shipboard system (notes 4.3); protection that must not operate on starting current (Polish
    Register Part VII, notes 7.1); winch cage motors (Marine Electrical Practice, notes 7.3).
  - **Star-delta and autotransformer (4):** the MCA's "DOL, star and delta" (MIN 654, notes 3.2);
    the marine book's two ways to reduce starting current (notes 4.3); ABB's when to use star-delta,
    "When the load has a low to moderate inertia" (notes 1.3); medium-voltage autotransformer starters
    (Eaton, notes 4.4).
  - **Soft starters (5):** large marine motors on pumps, compressors and conveyors (DieselShip, notes
    7.3, 4.5); ABB's when to use a softstarter, including water hammer and dry-run protection (notes
    4.5); pumps, conveyors, fans and compressors "where speed control is not needed" (Cballast, notes
    4.5); the VFD-or-softstarter rule (ABB, notes 4.5).
  - **Overload (6):** the 105 to 125% band and fire pumps without a thermal trip (Polish Register
    Part VIII, notes 4.6); overload at the starter, 105 to 120% (Marine Electrical Practice, notes
    7.3); steering gear on short-circuit protection with an overload alarm (Part VII, notes 7.1);
    class 10 on submersible pump motors (Siemens, notes 4.6); a windlass whose thermal overload
    relays protect the windings (Marine Electrical Practice, notes 7.3); mooring winch overload
    protection (Part VII 5.3.4, notes 7.1).
  - **Motor protection relays (7):** "power station auxiliaries and ... industry" motors (eCampus,
    notes 4.7); loss of phase monitors on large motors (EPRI, notes 4.7); SEL-710 and Basler relays
    (notes 4.7); windlass and mooring winch stall withstand and steering gear phase-failure alarms
    (Polish Register Part VII, notes 7.1); STCW's tests of protective devices (notes 3.1).
  - **Braking (8):** cranes lowering heavy loads (Electrical Academia, notes 4.8); elevators and
    incline conveyors (DigiKey, notes 4.8); an overhead crane's dynamic slowing and solenoid holding
    brake (notes 4.8); pump soft stops against water hammer (EDWartens, notes 4.5); the windlass's
    fail-safe disc brake (Marine Electrical Practice, notes 7.3); high-inertia coasting as a hazard
    (KB, notes 4.8).
- **The mistakes to catch, each with a DO screen and its own hint.** The notes say plainly that no
  examiner report or named school mistake exists for this ground (UNCONFIRMED, notes 6.1). What
  exists is makers and practitioners naming their customers' mistakes, two circuit-education
  findings, and the textbooks (notes 6.1, 6.3). Each is marked with how strong its source is.
  - **Lesson 1, two-wire is just simpler:** "With two wire control the machine will restart
    immediately when power is restored" (Schneider, notes 4.1). A maker's statement. A prediction
    screen before "supply dips".
  - **Lesson 1, a start or stop added anywhere works:** the several-station rule (reasoning,
    UNCONFIRMED, notes 4.1), answered by the cut-wire cause (ACC Automation, notes 4.1). A check, not a
    cited mistake: a DO screen offers a second stop wired in parallel.
  - **Lesson 1, the emergency stop can go after the overload:** "must be upstream of the overload"
    (Schneider, notes 4.1). A DO screen with two wirings.
  - **Lesson 1, sequential reasoning on the ladder:** a contact "before" or "after" the coil matters
    only by whether the loop is whole (PRPER's "sequential reasoning", notes 6.1, carried to control
    circuits by the notes, my reading). A DO screen with the stop drawn after the coil.
  - **Lesson 2, pressing both buttons is harmless:** "phases A and B would be short-circuited
    together" (AAC, notes 4.2). Textbook statement. A prediction screen with the interlocks off.
  - **Lesson 2, an interlock is safe however it is wired:** AAC's fail-safe rule (notes 4.2). A
    check: a DO screen with a broken wire on each wiring.
  - **Lesson 2, reversing a coasting fan at once:** "drawing excessive current and potentially
    reducing the life of the motor" (Iowa State, notes 4.2). A DO screen: why the timer?
  - **Lesson 3, reduced voltage only cuts the current:** torque falls as the square (ABB handbook,
    notes 6.3). A maker's statement the notes list as the mistake. A DO screen: a 30% dip; what is
    left of the torque?
  - **Lesson 3, a change at the board stays at the board:** "sequential reasoning" (PRPER, notes
    6.1), my reading for the dip. A DO screen: a big motor starts; what happens to the running ones?
  - **Lesson 3, every motor starts any load on DOL:** a really big motor cannot be started "fully loaded, not even at DOL start" (ABB, notes 4.3). A DO screen on a big motor with a loaded start.
  - **Lesson 4, set the overload to the nameplate in star-delta:** "Setting it to the full nameplate
    current leaves the motor unprotected" (EDWartens citing Siemens, notes 4.4; IQ Electro, notes
    6.3). A practitioner and maker caution. A DO screen: the relay sits in the winding; 50 A, 29 A or
    87 A?
  - **Lesson 4, star-delta suits any load:** "only works when the application is light loaded" (ABB
    2004, notes 4.4). A DO screen: a loaded conveyor.
  - **Lesson 4, change over as early as possible:** "at least 85 % of nominal speed" (ABB, notes
    4.4). A prediction screen before dragging the changeover speed.
  - **Lesson 5, the ramp time is the start time:** "A common misunderstanding is that this parameter
    sets the start time" (ABB, notes 6.3). A maker naming it. A DO screen with a heavy load.
  - **Lesson 5, a lower initial voltage is always gentler:** "20 % ... the motor will not start" and
    the heating that follows (ABB, notes 4.5). A DO screen.
  - **Lesson 5, a drive is always the better starter:** "an unnecessarily advanced solution" (ABB,
    notes 4.5). A DO screen: a fixed-speed fan.
  - **Lesson 6, the dial is the trip current:** "it won't trip until about 6.6 A. More than twice the
    motor's rated current" for a dial read off the wrong figure (IQ Electro, notes 6.3); "the setting
    current is the rated current of the motor and not the tripping current" (ABB, notes 4.6). A DO
    screen.
  - **Lesson 6, the overload covers a short circuit:** "Does a thermal overload relay protect against
    a short circuit? No" (IQ Electro, notes 6.3; Siemens, notes 4.6). A DO screen.
  - **Lesson 6, turn the dial up to stop the trips:** "The dial got turned up to stop the trips" (IQ
    Electro, notes 6.3). A practitioners' report. A DO screen offers it beside finding the cause.
  - **Lesson 6, the dual-voltage plate:** "On a 480 V panel the thermal overload relay goes to 2.9
    A, not to the 230 V figure" (IQ Electro, notes 6.3). A DO screen with a 440 V board, labelled as
    an example plate.
  - **Lesson 6, add a code margin on top:** "adding the NEC 125% or 115% on top stacks the two
    margins" (IQ Electro, a US code, notes 4.6). A DO screen.
  - **Lesson 6, a higher class is always safer:** "A class 20 relay on a motor with a normal start
    protects it less well than a class 10" (Cballast, notes 4.6). A DO screen.
  - **Lesson 6, the relay sees every overheating:** blocked ventilation and high ambient (Focusens,
    ATEK, notes 4.6). A prediction screen before blocking the fan.
  - **Lesson 6, reset at once:** thermal memory (ABB, notes 4.6). A DO screen.
  - **Lesson 6, relay tripped but the motor runs:** "95-96 isn't in the coil circuit, somebody
    jumpered it, or the contactor tips welded" (IQ Electro, notes 6.3). The closing fault screen.
  - **Lesson 7, a motor with a lost phase stops:** "It is possible for the motor to continue to run"
    (Wiley, notes 4.7). A research paper. A prediction screen.
  - **Lesson 7, a small voltage unbalance is harmless:** about 6% current at 1% voltage (Hitachi),
    6 to 10 times (DOE, notes 4.7). A DO screen.
  - **Lesson 7, any overload relay catches a lost phase:** a bimetal's "limited form of phase loss
    protection" (Schneider, notes 4.7). A DO screen.
  - **Lesson 7, an earth on an insulated supply trips the motor:** "no ground fault current flows"
    (PDH, notes 4.7; Insulated systems). A DO screen.
  - **Lesson 7, trips fast on a normal day with good amps:** a lost phase or a wrong dial (IQ Electro,
    notes 6.3). The closing fault screen.
  - **Lesson 8, DC injection holds the load:** "not generally recommended ... not considered
    fail-safe" (Motion Control Tips, notes 4.8). A DO screen.
  - **Lesson 8, the drive still brakes when the power goes:** "the VFD will have no braking capacity
    at all!" (instrumentationtools, notes 4.8). A prediction screen.
  - **Lesson 8, plugging stops at zero by itself:** "some means must be provided to remove all power"
    (Electrical Academia, notes 4.8). A prediction screen.
  - **Lesson 8, dynamic braking brings it to rest:** "it only hastens the slowing process and cannot
    bring the induction motor to a complete stop" (Electrical Academia, notes 4.8). A DO screen.
  - **Not stated as common:** no source counts these, so they are taught as checks, not cited
    mistakes: a soft starter sets the running speed; the autotransformer gives more torque per line
    amp than star-delta at the same tap; the thermistor protects against a short circuit; an
    emergency stop is just a stop (UNCONFIRMED, notes 4.1); a welded start button and a welded hold-in
    contact read differently (UNCONFIRMED, notes 4.1).
- **Size and cost.** 8 lessons of about 12 screens on the agreed settings (CLAUDE.md).
  - Generators and Transformers were estimated at about 1.1M to 1.3M a lesson, and AC circuits
    measured about 1.09M all in. The pictures here are of the same kind (circuits that switch, curves
    with a running dot, traces against time), and lessons 1, 2 and 7 have fault tools, so I estimate
    about 1.1M to 1.3M a lesson.
  - That is about 9M to 10.5M for the course, plus about 0.3M for the plan. The research is done (219
    quotes from 50 saved tool results).
  - The full process measured on Fractions lessons 4 to 8 was about 1.65M a lesson, about 13.2M for
    eight.
  - Each build's real cost is reported to you.
- **Lesson 1 first.** Lesson 1 is built and checked before the others (about 1.2M, plus the plan).
  Because you approved the build, the rest follow without waiting for you to try it.
- **Where the edges go.**
  - **Switchboards, distribution and protection** (built alongside): the breaker or fuses in front
    of the starter, short-circuit coordination with the contactor and overload (Cballast's "Type 2"
    is named in its title only, notes 4.5), feeder protection relays, fault levels and
    discrimination. Lesson 6 says only that the breaker or fuse clears the short circuit (Siemens,
    notes 4.6), and lesson 7 that the motor relay's own settings sit behind a breaker. Marine
    Electrical Practice's "the motor starter itself will only be capable of interrupting currents of
    up to six or eight times its rating" (notes 7.3) is the hand-over line.
  - **Maintenance and condition monitoring:** motor insulation tests, winding resistance, thermal
    imaging, vibration and motor current analysis (notes 8.2). Lesson 7's 120 Hz rotor heating is
    named, not used to diagnose.
  - **Fault-finding: from symptom to cause (planned):** the starter and motor fault drills. Each
    lesson here ends on one symptom only.
  - **One line here:** PLCs (lesson 1); rotor-resistance starting on a wound rotor (lesson 4, named
    by the City & Guilds range, notes 3.5, not researched); reactor and primary-resistance starters
    (lesson 4, named by Eaton's comparison, notes 4.4); the soft starter's inside-delta connection
    (lesson 5); phase reversal relays (lesson 7, Basler's list, notes 4.7); undervoltage relays
    (lesson 7, eCampus's list, notes 4.7).
  - **Left out:** process instrumentation and control loops (turned down 3 Nov); drive internals
    (Motors, Electronics); medium-voltage starters beyond one line (notes 9); DC motor starters;
    symmetrical components as maths; the NEMA trip-class basis against IEC (UNCONFIRMED, notes 6.3).
- **Gaps to close at build time.** None blocks the build.
  - **Lesson 1:** the several-station rule has no kept quote (notes 4.1); find one, or keep it as
    reasoning from the cut-wire cause, labelled. "Control stop is not an emergency stop" and the Red
    Seal welded-contact readings were seen without kept quotes (notes 4.1); add them before a screen
    uses them. The local-start reading of Part VII 5.4.3 is mine.
  - **Lesson 2:** why both interlocks is my reading; the mirror-contact behaviour of a welded
    contactor has no kept quote (notes 4.2). The lube-pump sequence is an example, labelled.
  - **Lesson 3:** "the load decides how long the start lasts" was in a cut Benshaw quote
    (UNCONFIRMED, notes 4.3); the screen uses the torque gap instead. A loaded conveyor needing torque
    from standstill is my reading; WEG's starting categories would source it (UNCONFIRMED, notes 2.3).
    The ABB Motor Guide's 2.5 times connection transient is UNCONFIRMED (notes 4.3) and not used.
    The 2 times starting torque on the worked motor is an example inside ABB's 2 to 3 (notes 4.3).
  - **Lesson 4:** the star-delta changeover "even higher than" DOL is UNCONFIRMED as a quote (notes
    4.4); the screen uses Benshaw's reclose figures instead. The 80% changeover is SECONDARY. Why the
    autotransformer beats a reactor per line ampere is my reading of Eaton.
  - **Lesson 5:** a current limit of 3 to 5 times in ABB's handbook is UNCONFIRMED as a quote (notes
    4.5); Cballast's 2.5 to 4.5 is used. Why a drive starts on less current is my reading.
  - **Lesson 6:** the real trip time at 6 times is read off a maker's curve; the example run-up is
    labelled. The fire pump and steering gear reasoning is mine.
  - **Lesson 7:** the "field turning the wrong way" wording is the notes' plain-words version of
    Basler (notes 5). The 100 Hz figure on a 50 Hz motor, if shown, is computed from Basler's 120 Hz
    on 60 Hz.
  - **Lesson 8:** the 20 kg m² fan is an example value. The windlass brake quote in the notes reads
    "fall-safe", the book's own misprint for fail-safe; the screen paraphrases it.
  - **Benchmarks and syllabi UNCONFIRMED** (notes 9): a Brilliant motor course (absence), Benshaw
    Part 3's first sections, WEG's star-delta lines, IEC 60034-12 as a title quote, Pearson's 4021
    content lines and 5010, what your EAL award says about motor control, and Hughes and Drury
    (avoided: copy host). None is needed for a lesson.
  - **No examiner reports** exist for this ground (UNCONFIRMED, notes 6.1). The mistakes above are
    makers' and practitioners' cautions, textbook statements and two circuit-education studies, each
    marked.
  - **Nothing naval.** No naval or submarine source was used, nothing is said about any boat beyond
    the public 440 V in CLAUDE.md, and the SMQ books on your Drive were not read (notes 9).
