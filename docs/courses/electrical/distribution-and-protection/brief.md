# Switchboards, distribution and protection: the course brief

Written 5 Dec 2026 for Dan, answering the course brief in tools/course/RUNBOOK.md section 0. It is
the first course in the Electrical shelf's Supply systems folder: "How power gets from the generators
to every load at sea: switchboards, breakers, protection relays, fault levels and discrimination."
The folder runs Switchboards, distribution and protection, Insulated systems and earth faults, then
Batteries. The other two are built already, so this course leans on them rather than leading into
them. Three courses still to come take some nearby ground, and the list at the end says where each
piece goes: Motor starting, control and protection (built alongside), Measurement and test
instruments, and Maintenance and condition monitoring. You chose this course on 5 Dec and approved the
build, so I have taken the decisions for you and listed them below. Change any you like. Sources and
quotes are in `research-notes.md` beside this file (162 quotes, cut by script from the 50 saved tool
results and checked with `tools/eval/sources.mjs`, `failed: 0`). Section numbers below point there.

## The short version
**Eight lessons**
1. The switchboard as a system (built first)
2. Breaking the current: the arc, the chute and the fuse
3. Fault level: every source feeds the fault
4. Settings: the trip unit and the relay
5. Discrimination: only the nearest device opens
6. Coupling and breaking connections
7. The emergency supply
8. DC boards, and proving the protection works

**The main pictures** (one per lesson, each moved with your finger, each showing the cause):
- **The live single-line (lesson 1).** The board from Reading drawings lesson 2, grown: two busbar
  halves with a bus-tie, three generator sets, a shore breaker, feeders, a 115 V board and the
  emergency board. Drag a fault onto any circuit. Arrows run from every running set to it, through
  every closed breaker on the way. Those breakers outline; the rest stay plain. Tap one to open it
  and see what goes dark. Close the bus-tie and the arrows come from both halves.
- **Inside the breaker as it opens (lesson 2).** An air breaker's contacts and arc chute above two
  cycles of fault current. Drag time on. The contacts part, and the current carries on through an
  arc. Drag the arc up into the splitter plates and its voltage steps up. At the next current zero
  the gap recovers, or restrikes in red if the arc was never cooled. A switch makes it a fuse: the
  current is cut before its first peak, and its I²t area sits small inside the prospective one.
- **Stack the fault (lesson 3).** The board's busbar with switches for each set, the running motors
  (direct on line or through a drive) and the bus-tie. Each source adds its own bar to the fault
  current. A trace shows the first cycles: the offset first peak, the motors' part dying in a few
  cycles, the sets' part decaying. Drag the fault down a feeder and the total falls. A breaker's
  breaking and making ratings sit on the bars, and go red when passed.
- **Shape the curve (lesson 4).** One time-current curve on log-log axes. As a trip unit, drag its
  long-time, short-time and instantaneous settings. As a relay, pick the CT and the curve, then drag
  the plug setting and the time multiplier. The plug slides the curve sideways and the multiplier
  slides it up and down. A fault-current line shows the secondary amps, the plug setting multiplier
  and the trip time, worked from the relay's rule.
- **Two curves and a fault (lesson 5).** Lesson 4's axes with two or three device bands, beside a
  small single-line. Drag the fault current from overload to the board's maximum. The first band the
  line meets opens, and its circuit goes dark. The gap to the next band is read out at that current,
  red when below the margin. Drag the upstream setting and watch the gap close first at the top.
  Let the bands overlap and the whole board half goes dark.
- **The interlocked board (lesson 6).** Two sets, a shore connection, a bus-tie and the emergency
  feeder, every breaker yours to tap. The interlock refuses any close that would join two live
  sources unsynchronised or put shore onto a live board, and says which rule stopped it. A shore panel
  has both voltmeters, both frequency meters and the phase-sequence lamps. Close shore with two
  phases swapped and every motor icon turns backwards in red.
- **The blackout timeline (lesson 7).** Main board, interconnector, emergency board, emergency
  generator, transitional battery and a few emergency loads. Drag time on from the moment the main
  supply fails. The interconnector opens, the battery carries the lights, the generator cranks, runs
  up and connects, and the battery hands over. A 45 s line goes red if the generator is late. Try
  back-feeding the main board without shedding first, or stopping the generator by hand.
- **Breaking DC (lesson 8).** A 220 V battery board, its cable's resistance and inductance, a breaker
  and the current against time. Drag the arc's voltage up through the supply voltage. Below it, the
  current keeps climbing in red. Above it, the current falls, faster the bigger the gap. Drag L ÷ R
  and the pace changes. An AC switch shows the current finding zero on its own. A small second card
  lights what a secondary injection test proves and what only a primary injection test proves.

### Decisions taken for you (say if you want any changed)
- **Eight lessons, in your order, with one move.** Your scope put the trip unit's four settings in
  lesson 2, with the arc and the fuse. I have moved them to lesson 4, beside the relay. A trip unit
  and a relay answer the same question, how long at this current, and both draw one time-current
  curve that lesson 5 then grades. Lesson 2 keeps the mechanism: how a breaker and a fuse actually
  stop the current. The notes call lessons 2 and 3 "the most crowded" (notes 8), so this also eases
  lesson 2. The public protection guides put devices, then fault current, then the relay's
  characteristic, then grading (Alstom chapter 9, ECT, BVM, Tribhuvan, notes 1.3, 2.4), which is
  this order with the switchboard first. If you want nine, lesson 8 splits into DC protection and
  proving protection. If you want seven, lessons 6 and 7 can share one board, the notes' own
  suggestion (notes 8).
- **Lesson 1 is built first, then the rest without a pause.** You approved the build, so the others
  follow without waiting. Try lesson 1 on your phone as soon as it lands; if something is wrong, the
  rest will be changed before they are built.
- **Steps lessons, with a little more explaining ("Partly", RUNBOOK section 0, item 3).** About 12
  screens each, SHOW then DO, ending on two or three mixed puzzles. SHOW screens may carry a short
  paragraph, at most about 90 words (your 21 Oct note on Motors lesson 1). Every lesson has one
  picture you move, and it asks you to predict before you play (notes 6.1, 6.2).
- **A recall opener in every lesson, because an earlier course carries each one:** lesson 1 (Reading
  drawings lesson 2, what each source feeds with the bus-tie open), lesson 2 (Insulated systems
  lesson 8, when an arc goes out by itself), lesson 3 (Transformers lesson 6, a 5% transformer's
  fault current), lesson 4 (Transformers lesson 8, a CT's secondary current), lesson 5 (Exponentials
  lesson 4, equal steps on a power ruler), lesson 6 (Generators lesson 5, the four things to match),
  lesson 7 (Batteries lesson 3, an ampere-hour at a fast rate) and lesson 8 (Batteries lesson 8, how
  fast a battery's short-circuit current arrives). A right answer says "Still there" and carries on.
- **One question runs through every lesson: who sees this fault, and who should open?** The ABS
  blackout advisory puts the whole topic in one line: breakers and relays "are specified to isolate any
  faults to the lowest level possible without causing a full blackout" (notes 7.2). Lesson 1 asks it
  on the drawing, lesson 3 says how big the fault is, lesson 4 sets one device, lesson 5 sets two
  against each other, and lessons 6 to 8 ask it again for the bus-tie, the emergency board and DC.
- **One board runs through the course, every value an example.** 440 V, 60 Hz and insulated, as
  Insulated systems used it, with a 115 V board and a 220 V DC board. The 440 V and 115 V levels and
  "AC and DC systems" are in the public outline in CLAUDE.md; everything else is an example value,
  said so on screen. The sets are Generators' 630 kVA set at 440 V (826.7 A rated) with its example
  X"d of 0.15, so its fault numbers are ones you have met. It is drawn as Reading drawings lesson 2
  drew it, so reading it is not taught. It is never a claim about any boat.
- **Pitched above your BS 7671.** You know Ib ≤ In ≤ Iz, a device's time-current curve, Zs and
  breaking capacity under Regulation 434.5.1, with back-up protection as its exception (Design and
  verification, IET, BEAMA, notes 3.5). You were not taught discrimination: your course left it out
  ("discrimination and selectivity", Design and verification brief, notes 3.5), and BS 7671 itself
  only says "the manufacturer's instructions shall be taken into account" (Reg 536.2, IET, notes 3.5).
  So breaking capacity gets one reminder, and everything from a four-setting trip unit, a relay with
  a plug and a time multiplier, three devices in series, a generator as the source, a bus-tie and DC
  onwards is new (notes 3.5).
- **Per unit is used, not taught again.** The notes say no built course teaches it (notes 5), but
  Generators lesson 3 did: Xs as a fraction of the machine's own base, Transformers' percentage
  impedance divided by 100 (Generators brief). So lesson 3 adds only the next step. At 1 per unit
  volts, the fault current in per unit is 1 ÷ Z (SECONDARY course text, notes 4.3), and sources side
  by side add their currents.
- **Every relay time is computed from a shown rule.** The relay's rule is t = TMS × k ÷ ((I ÷ Is)^α
  − 1), with k and α for standard, very and extremely inverse from IEC 60255-151 (a licensed copy on a
  third-party host, SECONDARY, and GridAPM, SECONDARY, notes 4.4). Each worked time on screen shows the
  numbers going in. GE's own "3/10" line checks it: "at ten times setting current and TMS of 1 the
  relay will operate in 3 seconds" (notes 4.4), and the rule gives 2.97 s (computed).
- **Discrimination is checked across the whole range, never at one point.** The notes' strongest
  lesson is that the gap between two curves is smallest at the maximum fault current (SEL, IEEE
  Houston, notes 4.5) and can also vanish at low current (Alstom's 8.1 s against 8.3 s, notes 4.5).
  So lesson 5's worked example grades two relays at 2 kA, then shows the gap gone at 10 kA, then
  grades them again at 10 kA (computed, example values).
- **The fault-level rules are shown as rules, not physics.** 46 CFR 111.51 is a US Coast Guard rule.
  Its small-system multiples, "10 times the aggregate normal rated generator currents plus 4 times
  the aggregate normal rated currents of all motors" (notes 4.3), are taught as an assumption a flag
  state may set, with IEC 61363-1 named as the ship method for larger systems (46 CFR, EMSA, notes
  4.3). The cause, every running source feeding the fault, is taught from per unit.
- **The making-capacity peak is explained from Transformers lesson 8.** A fault struck at a voltage
  zero on an inductive circuit sends the current towards twice its steady peak, as the flux did at
  switch-on. So the first peak can reach 2√2 = 2.83 times the rms value, and resistance pulls it
  down (computed). Schneider's real board, Isc 52.3 kA with a 142.7 kA peak, is 2.73 times (computed
  from notes 4.3). The circuit's X ÷ R is not in the notes, so no table of factors is taught.
- **Preferential tripping is used by name, not taught again.** Generators lesson 7 taught it as what
  happens before a set's breaker has to trip. Lesson 1 shows where it sits on the board, with BV's and
  ClassNK's lines (notes 4.1, 2.6), and lesson 7 uses it before a back-feed.
- **Loads by importance, headings only.** SOLAS and the class rules sort loads into emergency,
  essential (primary and secondary) and non-essential (notes 4.1). Lesson 1 teaches the headings and
  what each means for shedding. The full lists are not taught: they are long, they change by ship
  type, and the headings are what you need to read a board.
- **Shore connection is taught from class guidance for high-voltage shore supply.** The clearest
  public rules on interlocks and checks are IIMS Rec 182 and the Indian Register's guidelines, both
  written for high-voltage shore connection (notes 4.6). Lesson 6 uses them for the principle, never
  the voltage, and says so. The ship's own interlock between its generator breakers and the shore
  breaker comes from a trade site (Chief Engineer's Log, SECONDARY, notes 4.6) and is marked so.
- **The emergency supply is taught from SOLAS, as the public model.** SOLAS II-1/43 and the ClassNK
  copy of II-1/42 give the whole chain: interconnector, automatic start, 45 s, transitional battery
  (notes 4.7). It is the cargo- and passenger-ship rule, public and clear. A submarine's emergency
  arrangements are not public, so the lesson teaches the principle and never says any boat works this
  way. Essential services are named only as the MAIB report names them: emergency lighting, steering
  gear and navigation lights (notes 4.7).
- **The DC lesson matters most for you, and stays general.** The public outline in CLAUDE.md has DC
  systems and a large main battery. So lesson 8 teaches why a DC arc is harder, what a DC breaker must
  do, and how an insulated DC board's second fault leaves one pole breaking with too little arc
  voltage (ABB, notes 4.8). It uses Batteries lesson 8's battery fault and Insulated systems lessons 4
  and 6 by name. Its example is a 220 V board, as Insulated systems lesson 6 used: an example value,
  never a claim about any boat.
- **Testing is taught as what each test proves, not how to run a test set.** Secondary injection
  proves the relay. Primary injection proves the relay, the CT and the wiring between (USBR, Megavar,
  Megger, Eaton, notes 4.8). How the test set and the meters work is Measurement and test
  instruments' ground.
- **Examples are public, general marine and industrial equipment.** ABB, Schneider, Siemens, Eaton,
  Mersen and GE devices and guides, class rules (ClassNK, Türk Loydu, ABS, Indian Register), SOLAS,
  46 CFR and the MAIB's Clonlee report. Search results that were naval manuals or naval load-shedding
  schemes were seen and left out on purpose (notes, header). Nothing is said about how the Royal Navy
  or any submarine arranges or protects its boards, and the SMQ books on your Drive were not read.
- **Instrumentation and control stays out.** A relay is a protective device here, not a control
  loop. Process instrumentation, control loops and PLCs are named only where a sentence needs them,
  and no lesson needs them (you turned that course down on 3 Nov).
- **Colour as before.** Ink for busbars, breakers, curves, arrows and controls; a second curve or
  device is dashed ink, never a new colour. Amber for key terms, teal for small labels (Icu, Icm,
  PSM, TMS, kA, L, S, I, G, "per unit"). Red only for warnings and mistakes: a fault, a passed rating,
  a gap below the margin, an overlap, a restrike, a refused close, a reversed motor, a late generator,
  a DC arc that will not go out. Green only for finished.
- **Your intake answers** (`intake.json`): to understand switchboards, distribution and protection
  and how to work with them; on the job and in everyday life; hands-on, with the why explained in
  full.

## 1. The overall topic
A ship's power leaves its generators through breakers onto a main switchboard. The busbar is split
into at least two halves joined by a bus-tie, so one fault cannot take the whole board. Feeders leave
the board through their own breakers or fuses to section boards, a transformer down to 115 V, a
charger to a DC board, and an interconnector to the emergency board. A shore breaker lets the board
run from shore. Loads are sorted by importance, and the non-essential ones are shed first when the
sets are overloaded.

When something shorts, every running source drives current into the fault through its own
impedance. Each set feeds its sub-transient current, and each running motor briefly becomes a
generator and feeds back. The total is the fault level at that point. It falls along a cable as the
cable's impedance adds. A breaker must be able to break that current and to close onto its first
peak, which can approach 2.83 times its rms value. To break it, the breaker parts its contacts and an
arc carries on. The arc is stretched, split and cooled in a chute until it fails at a current zero.
A current-limiting fuse melts and builds its arc before the first peak, so it lets far less energy
through.

Something must decide when to open. A breaker's trip unit has a long-time setting for overload, a
short-time setting that waits on purpose, an instantaneous setting, and often an earth-fault
setting. A relay does the same from outside, fed by a CT, with a plug setting that picks the current
it starts at and a time multiplier that scales how long it waits. Its inverse curve follows a shown
rule. Discrimination grades all of these so that only the device nearest a fault opens. On log-log
axes each device is a band, and the gap between neighbours must hold at every current, smallest at
the maximum fault current. Get it wrong and a feeder fault blacks out half the board.

Running the board means opening and closing connections. Two live sources may only be joined by
synchronising. Live to dead is a plain close. Shore and the sets are interlocked so they never meet
on one board, and shore is checked for voltage, frequency and phase sequence first. When the main
supply fails, the emergency board drops its interconnector, the emergency generator starts and
connects within 45 s, and a battery carries the services that cannot wait. DC is harder to break,
because no current zero comes to help: the arc's voltage must be driven above the supply's. Last,
protection is only trusted once it is proved. Secondary injection tests the relay. Primary injection
tests the relay, the CT and the wiring together.

**It builds on:**
- **Your trade:** Ib ≤ In ≤ Iz, a device's time-current curve, Zs, prospective fault current,
  breaking capacity under 434.5.1 and back-up protection (Design and verification, notes 3.5);
  changeovers that must never parallel the mains (Generators brief); isolation and the one-line
  drawing (Reading drawings). You have designed and verified the final circuits; this course is the
  board and the plant above them.
- **Reading drawings and schematics:** the single-line with sets, shore, a split bus, a bus-tie, a
  transformer and a DC board (lesson 2).
- **Generators and paralleling:** per unit and Xs (lesson 3); synchronising and the bad closure
  (lesson 5); load sharing (lesson 6); the short-circuit decrement, X"d, the 300% myth and
  preferential tripping (lesson 7); blackout prevention and recovery (lesson 8).
- **Transformers and magnetism:** percentage impedance and I_fault = I_rated × 100 ÷ Z% (lesson 6);
  the CT, never open-circuited, and the switched-at-zero overshoot (lesson 8).
- **Insulated systems and earth faults:** the insulated 440 V board (lesson 1); the second fault as
  a phase-to-phase short through the hull (lesson 4); insulated DC (lesson 6); the arc out at current
  zero (lesson 8).
- **Batteries:** capacity and rate (lesson 3); the battery's short-circuit current, its speed and the
  DC total from battery, charger and motors (lesson 8).
- **Motors:** the DOL's starting current (lesson 2); reversing by swapping two lines and ns = 120 f ÷
  p (lesson 1).
- **Exponentials and logarithms:** the power ruler and log scales (lesson 4); log graphs (lesson 7).
  **Powers and roots:** 10^0.02. **Differential equations:** a coil's current with τ = L ÷ R (lesson
  3). **Calculus fundamentals:** v = L di/dt (lesson 5).

**Not taught again:** reading a single-line; the synchronising conditions and the synchroscope;
per unit as a base and a ratio; the decrement curve and X"d; percentage impedance and the transformer
fault rule; the CT and its open-circuit danger; the IT system and its first and second faults; the
battery's internal resistance and short-circuit current; breaking capacity and back-up protection;
logs and log scales; the time constant. Each is used with a one-line reminder, and only what is new
is taught.

**Taught inline, because you have not met them** (notes 5): the arc in a breaker and how a chute
kills it; current-limiting and let-through I²t for a fuse; fault level in per unit as 1 ÷ Z, and
sources adding; making capacity and the asymmetric peak; the trip unit's L, S, I and G; the inverse
relay's rule, its plug setting and time multiplier; the grading margin and reading time-current
bands; the SOLAS emergency chain; why a DC arc needs its voltage above the supply's.

**Edges.** In: the split main board, its breakers and loads by importance; the AC arc and the arc
chute, breaker types by name, current-limiting fuses; fault level from sets and motors, making and
breaking duty, maximum and minimum fault current; trip units and inverse-time relays; discrimination
of breakers, relays and fuses, bands and margins, what an overlap does; bus-tie, feeder and shore
switching, interlocks, shore checks; the emergency generator, its board and the transitional battery;
DC breaking and DC protection; secondary and primary injection. Out (section 4 lists them): motor
starters and motor protection relays; differential, distance, directional and busbar protection;
high-voltage switchgear beyond a line; arc-flash calculation and PPE; the IEC 61363-1 calculation
itself; how test sets and instruments work; breaker maintenance and condition monitoring; anything
about how a particular navy or boat arranges its boards.

## 2. The lessons, in the order they build
The order is the one the public protection guides share (devices, fault current, the relay's
characteristic, then grading: Alstom chapter 9, ECT module 5, BVM and Tribhuvan, notes 1.3, 2.4),
with the switchboard first because you can already read it (Reading drawings lesson 2, notes 3.5),
and the marine pieces (bus-tie, shore, emergency board, DC) after, from class rules and SOLAS (notes
1.3, 4.6 to 4.8).

| # | Lesson | What it teaches |
|---|---|---|
| 1 | The switchboard as a system | Recall: on Reading drawings lesson 2's board the bus-tie is normally open; what does each source feed? (Its own half.) The split is a rule, not a habit: "Main busbars are to be subdivided into at least two parts which are to be normally connected by circuit breakers or other approved means. So far as it is practicable, any connection of generating sets and other duplicated equipment are to be equally divided among such parts" (ClassNK, notes 2.6). So a fault in one half leaves the other half and its duplicate pumps running (my reading). "Other approved means" can be a "circuit breaker without tripping mechanism" or a "disconnecting link or switch", but "Bolted links, for example bolted busbar sections, should not be accepted" (IMO interpretation, SECONDARY, notes 4.1). The breakers by job: one per generator set, the shore breaker, the bus-tie, and the feeders. "Supply circuits to section boards, distribution boards, grouped starters, etc. are to be protected against overload and short-circuit by multi-pole circuit-breakers or fuses" (ClassNK, notes 2.6). The levels on one drawing: the 440 V board, a transformer to 115 V (Transformers lesson 8), a charger to a DC board, and the interconnector to the emergency board (lesson 7). Loads by importance, headings only (decision above): emergency, essential (primary and secondary) and non-essential. When the sets are overloaded, "The non-essential services, service for habitable conditions, may be shed and, where necessary, additionally the Secondary Essential Services" (IMO interpretation, SECONDARY, notes 4.1), and "The load shedding should be automatic" (notes 4.1). Generators lesson 7's preferential trip, placed on the board: it disconnects "air conditioning, exhaust and ventilation fans, and galley equipment", and "helps in preventing the operation of main circuit breaker trip and loss of power on essential services" (BV, notes 4.1), in "two or more stages of preference trip" (ClassNK, notes 2.6). Then a fault on a feeder. Every running source drives current into it through every closed breaker between them (my reading of 46 CFR's "aggregate contribution of all generators", notes 4.3). The bus voltage dips for every load on that half, not only the loads past the fault (the sequential-reasoning trap, notes 6.1). With the bus-tie closed, the fault draws from both halves. The aim of protection, the question for every later lesson: to "isolate any faults to the lowest level possible without causing a full blackout" (ABS, notes 7.2). The breaker that opens should be the one that loses least (my reading). Last screen: where the course goes. |
| 2 | Breaking the current: the arc, the chute and the fuse | Recall: in Insulated systems lesson 8, when does an arc go out by itself? (At a current zero.) Now the same arc inside a breaker. When the contacts part, the current does not stop: it carries on through an arc of hot gas. "The arc core that has a very high temperature of 20 000 K to 25 000 K" (IEEE tutorial, notes 4.2). The breaker's job is to make that gap stop conducting. In an air breaker, "the arc is transferred to splitter plates to form a number of short series arcs", "small arcs are stretched into loops where it is cooled", and "arc is extinguished" (NRC, notes 4.2). Why AC helps: "AC circuit-breakers interrupt short-circuit currents at current zero because at this instant the input power from the system is zero ( U arc x I = 0)", and at that moment the arc can be cooled "so that its temperature decreases rapidly and the interval between contacts becomes non conductive" (IEEE, notes 4.2). "When the arc temperature decreases, ions and electrons recombine and the medium resumes its isolating properties" (IEEE, notes 4.2). At 60 Hz a zero comes every 8.3 ms (computed). If the gap is still hot at the zero, the arc strikes again; "In a.c. arcs, as the current becomes zero during the regular wave, the arc vanishes and it is prevented from restriking" (Khanna, SECONDARY, notes 4.2). Stretching and cooling raise the arc's resistance and so its voltage (my reading, with ABB's "cool and extend the arc, so that a higher and higher arc resistance is inserted", notes 4.8); lesson 8 needs that. Breaker types by name: air circuit breakers at the generator positions (the "generator ACBs" of Chief Engineer's Log, SECONDARY, notes 4.6) and moulded-case breakers on feeders, the MCA's "Switchboard safety devices and breaker types" (MIN 654, notes 3.2). One screen on the MCA's "Dangers of Electric arc flash" (notes 3.2): the same 20 000 K arc outside a chute. Fuses, taught inline: "Current-limiting fuses are capable of isolating a faulted circuit before the fault current has sufficient time to reach its maximum value" (Mersen, notes 4.2). Their measure: I²t, "A measure of the thermal energy associated with current flow. I 2 t is equal to (lRMS) 2 x t, where t is the duration of current flow in seconds" (Mersen, notes 4.2), with "Peak let-thru current (lp) and I 2 t" the two measures (Mersen). Worked: 10 kA rms for 0.01 s is 10 000² × 0.01 = 1 × 10⁶ A²s; cut in a quarter of the time it passes about a quarter of that, or less, since the current is cut lower too (computed, notes 4.2). The limit has a floor: "The lowest current at which a fuse shows this current-limiting effect, called its "threshold current", is usually about 20 to 30 times the fuse's current rating" (Leach, for high-voltage fuses, notes 4.2); below it the fuse is an ordinary timed fuse (my reading). What limiting buys: it "limits thermal and mechanical stresses" and "reduces the magnitude and duration of the system voltage drop caused by fault currents" (Mersen, notes 4.2), which is lesson 1's dip shortened for the whole board. Every breaker also takes time to clear, and that time is what the next device up must wait for (my reading; EC&M's figure was cut, UNCONFIRMED, notes 4.2): the seed of lesson 5. |
| 3 | Fault level: every source feeds the fault | Recall: a transformer with 5% impedance is shorted at its terminals; how many times full-load current flows? (Transformers lesson 6: 100 ÷ 5 = 20.) Every source works the same way: its current into a dead short is limited only by its own impedance. For a set, that is Generators lesson 7's sub-transient period and its X"d. Per unit, from Generators lesson 3, with one new step: at 1 per unit volts, fault current in per unit is 1 ÷ Z, "$S_\mathrm{sc}=1/Z_\mathrm{th}$ for a pre-fault voltage of 1 pu" (SECONDARY course text, notes 4.3). Worked: the 630 kVA set, 826.7 A rated, example X"d 0.15, gives 1 ÷ 0.15 = 6.67 per unit, 5.5 kA or 4.2 MVA (computed, example values). Three sets in parallel give 16.5 kA (computed). The marine rule names every source: "The available short-circuit current must be computed— (1) From the aggregate contribution of all generators that can simultaneously operate in parallel; (2) From the largest probable motor load; and (3) With a three-phase fault on the load terminals of the protective device" (46 CFR, notes 4.3). Motors: when the fault pulls the voltage down, a running induction motor briefly drives current back into it (my reading). Schneider: "their contribution to fault is also significant, even if the great majority of the current will be provided by the grid or the local generation" (notes 4.3), dying away in a few cycles (my reading, notes 4.3). A drive without an active front end adds none: "The most efficient fault-current limitation is achieved with Variable Speed Drive (VSD) without AFE (Active Front End)" (Schneider, notes 4.3). The cost of forgetting them: "Simply with these 2 motors and the generators the short-circuit current will exceed the objective switchboard rating, Isc ≈52.3kA and Ipeak≈142.7kA" (Schneider, notes 4.3). Small systems may use one flag state's assumption, "10 times the aggregate normal rated generator currents plus 4 times the aggregate normal rated currents of all motors" (46 CFR, a US rule, notes 4.3): three of these sets give 24.8 kA, asymmetrical, before any motors (computed). Larger systems are worked by IEC 61363-1 (46 CFR, notes 4.3), named only. Two duties for a breaker. Breaking, in rms: Icu "equal to or exceeds the prospective short-circuit current calculated for its point of installation" (Schneider EIG, notes 2.2), your 434.5.1 (notes 3.5). Making, in peak: "The rated short-circuit making capacity Icm of a circuit breaker shall not be less than the maximum instantaneous asymmetric short-circuit current at the place where it is fitted" (Türk Loydu, notes 4.3); "not be less than the prospective peak value of the short-circuit current (IP)" (EMSA, notes 4.3). Why the peak is so big: struck at a voltage zero, an inductive circuit's current heads for twice its steady peak, as Transformers lesson 8's flux did, so up to 2√2 = 2.83 times rms; resistance trims it (computed, decision above). Schneider's pair is 2.73 times (computed). Maximum and minimum: the "maximum short-circuit current which determines the capacity or rating of electrical equipment" and the "minimum short-circuit current which can be a basis, for example, for the selection of fuses, for the setting of protective devices" (BSI on IEC 60909-0, notes 2.5). The minimum must still trip: a set's fault current must be "sufficient to trip the generator/generator system circuit-breaker taking into account the selectivity of the protective devices for the distribution system" (IMO interpretation, SECONDARY, notes 4.1). One set, no motors, shunt-fed AVR: Generators lesson 7's dying current, named. Distance: a feeder cable's impedance adds in series, so the fault current falls along it (computed), ABB's "the closer the fault point to the power supply source of the installation, the higher the short-circuit current" (notes 2.1), which lesson 5 uses for current grading. Why it is computed at all: "to determine switchgear (breaking capacity), cables (thermal withstand rating), protective devices (selective trip settings)" (Schneider EIG, notes 2.2). |
| 4 | Settings: the trip unit and the relay | Recall: a 500/5 CT carries 2000 A in its primary; what flows round its secondary? (Transformers lesson 8: 20 A, computed.) A trip unit and a relay answer one question: how long at this current. The trip unit's four settings (ETEM, SECONDARY, notes 4.2). Long-time: "Protects conductors and equipment from sustained overloads. It has an inverse-time response: the greater the overload, the shorter the operating time." Short-time: "Responds to higher overcurrents with an intentional delay, allowing a downstream device time to clear a fault first." Instantaneous: "Trips without intentional delay above its pickup." Ground fault: "Detects equipment ground-fault current using the breaker trip unit and its sensing scheme." ABB's two zones: the overload zone "In < I < 8÷10 x In", where "protection L for electronic trip units" trips (notes 2.1), and the short-circuit zone above it. Your BS 7671 devices each had one fixed curve (Design and verification); here each part of the curve moves. On an insulated 440 V board a first earth fault draws almost no current (Insulated systems lesson 2), so G is for earthed boards; one line (my reading). The relay, taught inline: the same decision outside the breaker, fed by a CT (Transformers lesson 8) and tripping the breaker through its coil. The plug setting is the current it starts at, Is. "The ratio I/Is is sometimes defined as ‘M’ or ‘PSM’ (Plug Setting Multiplier)" (GE manual, notes 4.4). Worked from the lab manual: "Suppose, the rating of a relay is 5A and it is set at 200%, i.e. at 10A. If the current flowing through relay (secondary fault current) is 100A, then the plug setting multiplier will be 10" (NITTTR, notes 4.4). On the primary side, "PSM = Primary current (I) Primary setting current (Is)" (NITTTR, notes 4.4). Example: a 500/5 CT with the relay at 50% gives Is = 250 A primary, and 2000 A gives PSM 8 (computed, notes 4.4). The rule, shown: t = TMS × k ÷ (PSM^α − 1), with standard inverse k 0.14, α 0.02; very inverse 13.5, 1; extremely inverse 80, 2 ("A 0,14 0 0,02 ... Inverse B 13,5 0 1 ... Very inverse C 80 0 2", IEC 60255-151, SECONDARY copy; GridAPM, SECONDARY, notes 4.4). The time multiplier "describes an adjustable factor", "Its purpose is to allow adjustment of the relay operating times", "usually expressed in "per unit"", with "The preferred reference setting of TMS ... 1,0" (IEC 60255-151, notes 4.4). The check: "at ten times setting current and TMS of 1 the relay will operate in 3 seconds" (GE, notes 4.4); 0.14 ÷ (10^0.02 − 1) = 2.97 s (computed; 10^0.02 = 1.047, Powers and roots). PSM 8 at TMS 0.1: standard 0.33 s, very 0.19 s, extremely 0.13 s (computed). Very inverse at TMS 0.2 and PSM 5: 0.2 × 13.5 ÷ 4 = 0.675 s (computed; GridAPM agrees, notes 4.4). Why PSM on the x-axis: "To avoid this complex situation, the plug setting multipliers (PSM) are taken on X-axis" (NITTTR, notes 4.4), so one curve serves every plug setting. On log-log axes the plug slides the curve sideways and the TMS slides it up and down (computed: multiplying is a shift on a log scale, Exponentials lesson 5). Which curve: extremely inverse suits "grading with fuses and also for protection of feeders which are subject to peak currents on switching in, such as feeders supplying refrigerators, pumps, water heaters etc." (GE, notes 4.4); the manual's lines on very and standard inverse were cut (UNCONFIRMED, notes 4.4). The high-set element: "A high-set instantaneous element can be used where the source impedance is small in comparison with the protected circuit impedance" (Alstom, notes 2.4). And a caution: "disabling instantaneous protection without confirming the breaker's short-time rating and instantaneous override can create an unsafe design" (ETEM, SECONDARY, notes 6.2). |
| 5 | Discrimination: only the nearest device opens | Recall: on Exponentials lesson 4's power ruler, how far is 1 to 10 against 10 to 100? (The same.) The aim, defined: "Selectivity (discrimination) is achieved by automatic protective devices when a fault is cleared by the protection device installed immediately upstream of it, while all the other protection devices remain unaffected" (ABB, notes 2.1). Schneider lists "Marine" among the applications that may require it (notes 2.2). Your BS 7671 stopped at "the manufacturer's instructions shall be taken into account", "by current or time" (IET on Reg 536.2, notes 3.5). The curves: "Log-Log scale compresses values to a more manageable range" (IEEE Houston, notes 4.5), so equal steps are ratios (Exponentials lessons 4 and 7). Reading one: "locate a value of current on the bottom axis and follow that line vertically until it intersects the first device curve ... That first curve will be the first device to trip", and the time between the curves "is called the Coordination Time Interval (CTI)" (Plant Engineering, SECONDARY, notes 4.5). Bands: "TCCs for fuses and circuit breakers are properly displayed as a band — not a single line" (Plant Engineering, notes 4.5). Three ways to grade: by current, because fault current falls with distance (ABB, notes 2.1; lesson 3); by time, whose cost is that "the longest fault clearance time occurs for faults in the section closest to the power source, where the fault level (MVA) is highest" (Alstom, notes 2.4); or by both, "either time or overcurrent, or a combination of both" (Alstom, notes 1.3), which is what an inverse relay does. The first rule: "make sure that the relay farthest from the source has current settings equal to or less than the relays behind it" (Alstom, notes 1.3). The margin: "the most critical condition for coordinating these two inverse- time overcurrent relays occurs at the maximum fault current", with "a typical coordination interval between 0.2 and 0.4 seconds" (SEL, notes 4.5); "Although there is no curve overlapping between the two relays, a CTI value below 0.3 seconds may lead to mis-coordination" (AVITEC, notes 4.5). Worked grading, taught inline (computed, example values): a feeder relay, standard inverse, Is 500 A, TMS 0.1; the incomer behind it, Is 1000 A. Graded at 2 kA for a 0.3 s gap, the incomer needs TMS 0.08; at 10 kA the gap is then 0.01 s. Graded at 10 kA instead, it needs TMS 0.18, and the gap is 0.31 s at 10 kA and 1.31 s at 2 kA. IEEE Houston's slide says the same: "For a fault current of 10 kA the CTI is 0.2 s. For a fault current of 20 kA the CTI is 0.06 s" (notes 4.5). And the low end: "At a fault current of 4kA, the relay will operate in 8.1s, which does not give discrimination with the MCCB. A relay operation time of 8.3s is required" (Alstom, notes 4.5). Fuses: "the total I ² t value of the minor fuse must not exceed the pre-arcing I ² t value of the major fuse", so "Typically, the major fuse must have a rating of at least 160% of the minor fuse" (Alstom, notes 4.5), and "satisfactory grading between the two fuses will generally be achieved if the current rating ratio between them is greater than two" (Alstom, notes 2.4). The failure: "the major fuse will blow as well as the minor one, for most faults so that all other loads fed from the switchboard will be lost" (Alstom, notes 4.5). A relay behind a fuse: extremely inverse, set "approximately three times the current rating of the fuse" (Alstom, notes 2.4). Breakers: a maker's k for moulded-case breakers (Alstom, notes 4.5); an instantaneous overlap "can defeat selectivity" (ETEM, notes 4.2), though the near breaker's "arc impedance forces a reduction in the current" (Plant Engineering, notes 4.5). Partial, full and total selectivity named (Schneider 2025, notes 2.3), and energy and zone selectivity named (ABB, notes 2.1). What goes wrong, in words: a split-bus board, a fault in a port propulsion motor, and "due to uncoordinated current and time settings ... the two feeder breakers and the generator breaker upstream of the faulty motor trip instead, causing a loss of power to the port section of the ship" (ABS, notes 4.5). And for G: "A poorly coordinated G function can trip the main before the feeder device" (ETEM, notes 6.2). |
| 6 | Coupling and breaking connections | Recall: what four things must match before a set closes onto a live board? (Generators lesson 5: voltage, frequency, phase sequence and phase angle.) The duty: "Coupling and breaking connection between switchboards and distribution panels", where "Electrical distribution systems can be understood and explained with drawings/instructions" (MCA MIN 654, notes 3.2). One rule covers every close (my reading of Generators lesson 5 and notes 4.6): live to live is synchronising; live to dead is a plain close. Closing the bus-tie between two live halves is synchronising, by check-sync (Generators lesson 5, named). Closing it to feed a dead half lands that half's loads on the running sets at once, so its non-essential loads wait (my reading; lesson 1). Opening it under load leaves each half's sets carrying their own half (my reading; Generators lesson 6). Closing it also puts every set in parallel, so the fault level rises (lesson 3, "all generators that can simultaneously operate in parallel", 46 CFR, notes 4.3), and the grading set for an open tie must still hold (my reading; lesson 5). An isolator or disconnecting link is not made to break load (your trade). Shore, the checks: "phase sequence indicator or lamps, and .5 one synchronizing device. One voltmeter and one frequency meter should be connected to the switchboard's busbars. The other voltmeter and frequency meter should enable the voltage and frequency of the shore connection to be measured" (IIMS Rec 182, notes 4.6). "The phase sequence should be checked before connecting shore power to the switchboards" (ETO site, SECONDARY, notes 4.6); with the CORRECT and WRONG lamps, a wrong sequence means "the shore supply must be isolated and two supply phases changed over" (Chief Engineer's Log, SECONDARY, notes 4.6). Why: swap two lines and every motor runs backwards (Motors lesson 1). Frequency: a 60 Hz board's motors on a 50 Hz shore supply turn at five sixths of their speed (computed from Motors lesson 1's ns = 120 f ÷ p). Two ways onto shore (decision above, notes 4.6). Through a blackout: "interlocking means should be provided to ensure that the shore supply can only be connected to a dead switchboard", and "The simultaneous connection of an HVSC and a ship source of electrical power to the same dead section ... should be prevented" (IIMS, notes 4.6); "the shore power circuit breaker activates only in the no voltage condition" (Indian Register, notes 4.6). Or by a short parallel, which needs "Automatic means of synchronization" and "Automatic means of load transfer", with "The shore power voltage ... within the regulation range of the automatic voltage regulator of the on-board generator" (Indian Register, notes 4.6). The ship's interlock: "The shore supply breaker cannot be closed if any of the ship's generator ACBs are closed. Conversely, none of the ship's generator ACBs can be closed if the shore supply breaker is closed. This arrangement prevents the shore supply being paralleled with any other supply" (Chief Engineer's Log, SECONDARY, notes 4.6). Why (my reading, notes 4.6): shore and the sets are not locked in phase, so closing both is closing without synchronising, Generators lesson 5's bad closure; and a fault would be fed from both, past what the board was rated for (lesson 3). The interlock must survive its own faults: "connection to a live switchboard is prevented when operating normally and also in the event of a fault, for example a fault in the blackout monitoring circuit" (IIMS, notes 4.6). Ashore you know it as a changeover that must never parallel the mains (Generators brief). And the habit: "Operations are planned and carried out in accordance with operating manuals, established rules and procedures to ensure safety of operations" (MIN 654, notes 3.2). |
| 7 | The emergency supply | Recall: a battery rated 100 Ah at the 20-hour rate is drained in 2 hours; does it still give 100 Ah? (Batteries lesson 3: no, it may give about 56 Ah.) SOLAS as the public model (decision above). Normal running: "The emergency switchboard shall be supplied during normal operation from the main switchboard by an interconnector feeder which is to be adequately protected at the main switchboard against overload and short circuit and which is to be disconnected automatically at the emergency switchboard upon failure of the main source of electrical power" (SOLAS II-1/43, imorules, SECONDARY, notes 4.7). Opening it means the emergency set never tries to feed a faulted main board (my reading). Then the set: "started automatically upon failure of the main source", "automatically connected to the emergency switchboard", and the services "connected automatically", within "a maximum of 45 s" (SOLAS II-1/43, notes 4.7); ClassNK's passenger-ship text says the same (notes 4.7). The gap is covered by "a transitional source of emergency electrical power", which "shall consist of an accumulator battery", "maintaining the voltage of the battery throughout the discharge period within 12% above or below its nominal voltage", "for half an hour at least" (SOLAS, notes 4.7). On a 24 V battery that is 21.1 V to 26.9 V (computed, example value). "An indicator shall be mounted in a suitable place on the main switchboard or in the machinery control room to indicate when the batteries ... are being discharged" (SOLAS, notes 4.7). The set's own starting store "shall be protected to preclude its complete depletion by the automatic starting system" (SOLAS, notes 4.7). And "Provision shall be made for the periodic testing of the complete emergency system and shall include the testing of automatic starting arrangements" (SOLAS, notes 4.7). Not the same thing: a standby main set, where one set normally runs, connects "preferably within 30 seconds after loss of power" (IMO interpretation, SECONDARY, notes 4.1). A real timeline (MAIB Clonlee, notes 4.7): the system was designed to start "the standby DG", else "the emergency generator after a 15 second delay"; "power to the emergency switchboard was restored after 21 seconds". Then: "When the engineers manually stopped the emergency generator, they cut the power supplies to the ship's emergency services. This action resulted in the vessel losing its emergency lighting circuits, steering gear and navigation lights" (MAIB, notes 4.7). Feeding back: where "the system is arranged for feedback operation, the interconnector feeder is also to be protected at the emergency switchboard at least against short circuit" (SOLAS, notes 4.7). BV: "shedding all nonessential load from the main switchboard ... and closing the feedback breaker thereby allowing the emergency generator to power the main switchboard", and "Before back-feeding power from the emergency switchboard, breakers for non-essential equipment must be opened in order to prevent overloading and tripping the emergency generator breaker" (BV, notes 4.7). The MCA's "Dead ship revival procedure" (MIN 654, notes 3.2), named on that screen: the board comes back from the emergency set outwards, then the main sets by Generators lesson 8's dead-bus synchronising. |
| 8 | DC boards, and proving the protection works | Recall: how fast does a shorted battery's current arrive, and why? (Batteries lesson 8: in 5 to 10 ms, because a battery has little inductance.) DC gets no help: "DC power doesn't have the natural current zero-crossing as in an AC system. Therefore, a forced zero-crossing must be created by switching and interrupting devices" (Siemens, notes 4.8); "the current must decrease to null (forcing the current passage through zero)" (ABB, notes 4.8); "The interruption of d.c. arcs is relatively more difficult than a.c. arcs" (Khanna, SECONDARY, notes 4.2). The condition, taught inline: "The interruption is successful only if Ua > U", and the breaker must absorb an arc energy that "can be about 1.5 times higher than the initial energy" (ABB TAP, notes 4.8). How: "it is necessary to cool and extend the arc, so that a higher and higher arc resistance is inserted in the circuit (with the consequent increase of the arc voltage Ua)" (ABB, notes 4.8), lesson 2's chute, now the only way out. Pace: "the extinction time of a direct current is proportional to the time constant of the circuit T = L/R" (ABB, notes 4.8), Differential equations lesson 3's τ. Example: a 220 V board with 0.05 Ω and 1 mH to the fault has a prospective 4.4 kA and τ = 20 ms; once the arc voltage is 50 V above the supply, v = L di/dt says the current falls 50 A each millisecond, so 2 kA takes 40 ms (computed, example values; Calculus fundamentals lesson 5). Two arcs in series add their voltages, which is why higher DC voltages break across more poles (my reading). Low current is the hard end for a magnetic chute: "the arcing time increases as the current level reduces" (Siemens, notes 4.8), so "both high and low fault currents need to be considered when planning coordination" (Siemens, notes 4.8). A DC breaker's three duties: "rapid tripping with adequate breaking capacity; - high fault current limiting capacity; - overvoltage reduction effect" (ABB, notes 4.8), because "DC fault currents rise extremely rapidly and lack natural current zero crossings" (Birmingham, notes 4.8). The DC total is the battery, the charger and the motors (Batteries lesson 8, named). Fuses on DC see "fault current continues to rise during the pre-melting phase" (Siemens, notes 4.8). Insulated DC: "in case of a second earth fault, the CB could have to interrupt the fault current, under the worst conditions, with the full voltage applied to a single polarity and consequently with an insufficient arc voltage" (ABB, notes 4.8), Insulated systems lessons 4 and 6 meeting lesson 2. And on a DC board, "The bus protection function settings are to be coordinated with other protection function settings" (ABS DC rules, notes 4.8). Proving it: the STCW duty, "Function and performance tests of ... protective devices" (notes 3.1), and the MCA's "Checking Circuit Breaker for correct operation" (MSN 1860, notes 3.2). "Secondary injection tests the relay; primary injection tests the relay and the CT circuit that feeds it" (Megavar, SECONDARY, notes 4.8). Primary injection will "trigger protective relays and lockout relay, trip circuit breakers, and initiate annunciations and indications. This technique also tests the CT or PT ratios, polarity, and phasing" (USBR, notes 4.8). Secondary "would tell you nothing about the CT and the connections between the CT and the relay" (Megger, notes 4.8), and "does not validate the integral current transformers within the circuit breakers" (Eaton, notes 4.8). Where primary is not possible, secondary still finds "wiring errors, insulation failures, loose connections, and other problems that go undetected if only relays are tested" (USBR, notes 4.8). Worked: a relay set at 2.5 A, injected with 10 A, is at PSM 4; the rule gives 4.98 s at TMS 1, and the lab measured 4.919 s; at TMS 0.5, 2.49 s against 2.497 s (NITTTR's table, notes 4.4; computed). The last screens are a mixed set from the whole course. |
| 9 | Breakers on the board: the ACB and its family | Added 8 Dec at Dan's request ("I will work with ... breakers on a submarine", then "I meant acb", "its not the only breaker ill use but it is one of them"). Recall: in lesson 2, which contacts take the arc? (The arcing contacts: they close first and open last.) First the family on a board, so he can tell them apart: the ACB at the top, on generators, bus ties, shore power and big feeders, where load and fault current are largest; moulded-case breakers on feeders and distribution (the naval AQB in an insulated housing, its non-automatic twin the NQB, and the fused AQB-LF for high fault levels); small breakers on final circuits (ALB and NLB at 125 V and below), lined up against the MCB and MCCB he knows from BS 7671 work. Then the ACB from the outside in: the removable breaker in its fixed cradle and its CONNECTED, TEST and DISCONNECT positions, racked with the door shut, disconnected meaning trip free and unable to close; the closing springs charged by motor or by handle, then released; PUSH OFF with or without control power; trip-free in any position of the closing stroke, and no reclose until the close signal is released and given again; main contacts and arcing contacts, the arc blown into the chute; the trip unit's long-time, short-time and instantaneous settings with cause of trip, the shunt trip and undervoltage release, and reverse power on a generator breaker; its ratings at 440 V (Icu, Ics, Icw for 1 s and 3 s, Icm as the first peak) against lesson 3's fault level and its 2.83 × rms peak, and why Icw lets it hold on while a breaker downstream clears the fault (lesson 5); shock-tested so a shock never trips it; maintenance in public terms. Public US Navy and makers' sources only (research notes for i9, sources 76 to 117); never what any Royal Navy boat fits. |

## 3. Can it be taught mostly visually, through interaction?
**Partly** (RUNBOOK section 0, item 3). Every lesson is a steps lesson of about 12 screens, SHOW then
DO, ending on two or three mixed puzzles. SHOW screens can carry a short paragraph where the idea
needs words, at most about 90 words: why a fault draws from every source, why the arc must be cooled
at the zero, why the peak can pass twice the rms value, why the margin closes at the top of the
range, why shore must never meet the sets, why DC needs the arc's voltage above the supply's.

Each lesson has one main picture you move with your finger, chosen because it shows the cause, not
just the answer. The research supports three choices for all eight. Predict, then play, then explain,
because these circuit ideas "have proven to be stable mental structures" (Physics Education 2021,
notes 6.1); the notes' own method is to predict first (notes 6.1, 6.2). No single water or pipe picture
carries the course: "It is therefore advisable that learners engage with more than one analogy"
(Physics Education 2021, notes 6.1). And the two interactives the notes name as the best fit are
both here: dragging a relay's settings against another's curve with a fault slider, and a board where
you choose which breaker trips and see a section go dark when it is wrong (notes 6.2). Every step has a
`still` or `read` for the read-through and your Book.

- **Lesson 1, the live single-line.** Reading drawings lesson 2's board, grown: two busbar halves and
  a bus-tie; G1 and G3 on half A, G2 on half B (example); a shore breaker; four feeders, one to a
  section board; a 440/115 V transformer and its board; the interconnector to the emergency board.
  Loads carry a small teal tag: E, essential or non-essential. Drag a fault marker onto any circuit or
  busbar half. Ink arrows run from every running set to the fault, thickest from the nearest, through
  each closed breaker on the path; those breakers outline. A voltmeter on each half shows the dip.
  Tap any breaker to open it: what it fed goes dark and a counter lists the loads lost, essentials
  first. A bus-tie switch: open, a fault on half A draws only from A's sets; closed, from all three.
  A preference-trip button drops the non-essential loads in two stages (Generators lesson 7). *Why:*
  "who must open" is decided by the path the fault current takes (46 CFR's "aggregate contribution",
  notes 4.3), and the breaker that loses least is ABS's "lowest level possible" (notes 7.2). Seeing
  arrows arrive from both sides of a closed tie, and the whole half dip, answers the belief that a
  change matters only "downstream" (Physics Education 2021, notes 6.1). The ClassNK split (notes 2.6)
  is drawn, so its reason, one half left running, is something you can try.
- **Lesson 2, inside the breaker as it opens.** A cross-section of an air breaker: fixed and moving
  contacts, arc runners and a chute of splitter plates. Under it, two cycles of fault current and the
  arc voltage against time. Tap to part the contacts at any point on the wave. The arc forms and the
  current carries on unchanged. Drag the arc up the runners into the plates. It splits into short arcs
  and the arc voltage steps up. At the next current zero the gap recovers and the current stays at
  zero; held out of the plates, it is still hot and restrikes, in red. A fuse switch: the same wave,
  the prospective current dashed, the fuse's current cut before the first peak, and two shaded I²t
  areas with readouts in A²s. A fault-size slider moves below the threshold, where the fuse no longer
  limits. *Why:* the arc carrying the current after the contacts part is what the notes expect
  learners to miss (notes 6.2), and the current zero is the IEEE tutorial's reason a breaker works
  (notes 4.2). The restrike shows why cooling at that instant matters (IEEE, Khanna, notes 4.2). The
  fuse mode makes Mersen's "before the fault current has sufficient time to reach its maximum value"
  something you see (notes 4.2), and the threshold slider shows Leach's floor (notes 4.2).
- **Lesson 3, stack the fault.** The busbar from lesson 1, with a switch for each set, a running
  motor group with a direct-on-line or drive switch, and the bus-tie. Each source adds its own bar to
  a stacked rms fault current, labelled in kA and in per unit (1 ÷ its Z). Beside it, a trace of the
  first five cycles. A switch strikes the fault at a voltage peak or at a zero: at a zero the first
  peak rises towards 2.83 times rms and the offset dies away at an example rate. The motor part fades
  in a few cycles; the sets' part decays as Generators lesson 7 drew it. The breaker's Icu sits on the
  rms bar and its Icm on the peak, and each goes red when passed. Drag the fault down a feeder and
  every bar shrinks. A minimum button sets one set, no motors: does the current still reach the
  breaker's pickup? *Why:* the cause of fault level is each source pushing current through its own
  impedance, adding at the fault (per unit 1 ÷ Z, notes 4.3; 46 CFR's three sources, notes 4.3).
  Switching the motors and the drive shows Schneider's two findings (notes 4.3). The fault-point
  slider answers the idea of a source that gives the same current wherever the fault is (Engelhardt
  and Beichner's constant-current source, notes 6.1). The minimum button is IEC 60909's second use of
  the calculation and the IMO's "sufficient to trip" (notes 2.5, 4.1).
- **Lesson 4, shape the curve.** Log-log axes, time against current, one curve. Trip-unit mode: drag
  the long-time pickup, the short-time pickup and its delay, and the instantaneous pickup; each region
  is labelled with its job. A G toggle adds a separate earth-fault curve. Relay mode: pick the CT
  ratio, the curve (standard, very or extremely inverse), the plug setting and the TMS. Drag a fault
  current in primary amps: a vertical line meets the curve, and the readout writes the secondary
  current, the PSM and t = TMS × k ÷ (PSM^α − 1) with the numbers in. *Why:* the relay's two settings
  do different jobs, and on log axes that difference is visible: the plug slides the curve sideways,
  the TMS slides it up and down (computed; IEC's "allow adjustment of the relay operating times",
  notes 4.4). The readout is the relay's own rule worked, as the build rules ask, and PSM on the
  x-axis is the lab manual's reason (NITTTR, notes 4.4). The trip unit's regions are ETEM's four jobs
  (notes 4.2), and a trip unit and a relay drawn on the same axes is the reason they share a lesson.
- **Lesson 5, two curves and a fault.** Lesson 4's axes with two devices, then three: a moulded-case
  feeder breaker, the feeder relay and the incomer relay, each drawn as a band. Beside them, a small
  single-line with the fault on the outgoing circuit. Drag the fault current from overload up to the
  board's maximum. The vertical line meets the lowest band first; that device opens and its circuit
  goes dark. The gap to the next band is read out at that current, and turns red below the margin (a
  slider sets it from 0.2 to 0.4 s, SEL's range). Drag the incomer's TMS: the gap closes first at the
  top of the range. Push the bands into each other and both open: the whole half goes dark. A fuse
  pair mode shows the minor fuse's total I²t against the major's pre-arcing I²t as two bars. *Why:*
  discrimination is the gap at every current, smallest at the maximum (SEL, IEEE Houston, notes 4.5)
  and sometimes lost at the low end (Alstom, notes 4.5), so a slider across the whole range is the
  only honest check. Bands, not lines, because a line hides the overlap (Plant Engineering, notes 4.5).
  The darkened half is the ABS case (notes 4.5), and the fuse bars are Alstom's I²t rule (notes 4.5).
- **Lesson 6, the interlocked board.** G1 on half A, G2 on half B, a shore connection box with its
  breaker, the bus-tie and the emergency feeder. Tap any breaker to close or open it. The interlock
  refuses a close that would join two live, unsynchronised sources or put shore onto a live board:
  the breaker shakes and one line names the rule. A shore panel: board and shore voltmeters and
  frequency meters side by side, CORRECT and WRONG lamps with a test button, and a "swap two phases"
  control at the shore box. Close shore with the sequence wrong and every motor icon turns backwards
  in red. Pick a 50 Hz shore supply and a motor-speed readout falls to five sixths. A check-sync
  switch lets the bus-tie close between two live halves when they match. *Why:* the interlock is the
  rule "never two unsynchronised sources on one live board" made into wiring (IIMS, Indian Register,
  Chief Engineer's Log, notes 4.6), so trying the forbidden close and reading the refusal shows the
  cause. The panel holds exactly IIMS's list of instruments (notes 4.6), and the reversed motors are
  the reason the sequence is checked (Chief Engineer's Log, notes 4.6; Motors lesson 1).
- **Lesson 7, the blackout timeline.** The main board, the interconnector, the emergency board with
  its generator and a transitional battery, and three emergency loads: lighting, steering gear and
  navigation lights. Drag a time cursor from the moment the main supply fails. The interconnector
  opens at the emergency board; the battery takes the lights and its discharging lamp lights on the
  main board; the generator cranks after its start delay, its voltage and frequency trace run up, its
  breaker closes, the services transfer and the battery hands over. Sliders set the start delay
  (Clonlee's designed 15 s) and the run-up; a 45 s line turns red if the connection is later. A
  back-feed switch closes the feedback breaker, with or without the main board's non-essential
  breakers open first; without, the emergency generator's breaker trips on overload, in red. A
  "stop the generator by hand" button darkens the emergency loads. *Why:* SOLAS's chain is a sequence
  of causes, each step started by the one before (notes 4.7), and a timeline shows why the battery
  exists (the gap) and what the 45 s limits. Clonlee's two moments and BV's caution (notes 4.7) are
  real errors you can make safely here.
- **Lesson 8, breaking DC.** A 220 V battery, a cable drawn as a resistance and an inductance, a
  breaker with a chute, and the current against time. Drag the arc voltage up (more plates, a longer
  arc). While it is below the supply voltage, the current keeps rising towards U ÷ R, in red. Once
  above, the current falls, its slope (Ua − U) ÷ L read out, and an energy readout fills. Drag L ÷ R
  and the rise and the fall change pace. An AC switch swaps in lesson 2's wave, which finds zero on its
  own. A fault-size slider shows a small fault arcing longer. A second-fault switch puts the board's
  two poles on the hull and leaves one pole breaking the full voltage with too little arc voltage. A
  small second card, the protection chain: CT, wiring, relay, trip coil, breaker. Choose secondary or
  primary injection and the parts each one proves light up; plant a hidden fault (a CT wired
  backwards, an open CT wire, a slow trip coil) and see which test finds it. *Why:* "Ua > U" is the
  whole cause (ABB, notes 4.8), and L ÷ R sets its pace (ABB, notes 4.8; Differential equations
  lesson 3). The low-current slider is Siemens' finding (notes 4.8) and the second-fault switch ABB's
  (notes 4.8). The test card is the USBR, Megger and Eaton contrast (notes 4.8), so "a passed test"
  always comes with what it did not test.
- **Lesson 9, the ACB and its family.** Two pictures. First, the family: a main board drawn as three tiers, the ACB on a generator and the bus-tie, moulded-case breakers on the feeders, small breakers on final circuits; each tier labelled with its job and its current range, beside the commercial names he knows (ACB, MCCB, MCB). Second, the main picture, one ACB seen from the side in its cradle: a racking control moves it between DISCONNECT, TEST and CONNECTED, with the primary and secondary contacts drawn made or apart and the position flag; a charge control fills the closing-spring flag; Close releases it, and is refused (with the reason) unless the springs are charged and it is connected or in test; a fault slider sets the current as a multiple of the trip unit's setting, the long-time, short-time and instantaneous bands decide and the time reads out; on a trip the main contacts part, the arcing contacts part last and the arc runs up into the chute. A ratings card checks the board's prospective fault current and first peak (2.83 × rms, lesson 3) against the breaker's Icu, Icw and Icm at 440 V, in red when one is exceeded. *Why:* rack, charge, close and trip is the order he will work with his hands (L3Harris, DRS and Eaton data, notes for i9); the bands are lesson 4's settings on a real frame; the ratings card asks lesson 3's fault level of the breaker.

## 4. What else
- **Benchmark (notes 1, 2, 8).**
  - **Brilliant:** no course on power distribution, machines or protection. Circuits is 31 lessons
    in 7 levels that stop at bulbs, series and parallel, with one lesson titled "Short Circuits"
    (what it teaches is UNCONFIRMED); Electricity and Magnetism is 9 lessons of electrostatics
    (notes 1.1 to 1.3). So Brilliant sets no order here. One habit is worth copying: one idea per
    lesson, and the idea that carries the next before any rule is named (notes 1.1).
  - **The Alstom / GE Network Protection and Automation Guide:** chapter 9 runs time grading, current
    grading, both, the inverse curves, high-set elements, the grading margin, then worked settings
    (notes 2.4). Lessons 4 and 5 follow it.
  - **ECT's protection certificate:** module 5, "Fuses and Circuit Breakers with Built-in
    Protection", with fuse ratings, "Energy ‘let through’" and "Circuit breakers – types, purpose and
    arc quenching" (notes 1.3). Lesson 2 covers it.
  - **University syllabi:** BVM's unit 2, "time-current discrimination, rules for setting phase and
    ground IDMT relays" (notes 1.3); Tribhuvan's "Inverse definite minimum time (IDMT) relays" and
    "Time graded versus Current graded protection schemes" (notes 1.3).
  - **ABB and Schneider:** ABB's selectivity order, a definition, two zones, then five techniques
    (notes 2.1); Schneider's Installation Guide, breaker characteristics, then selection against fault
    level, then coordination (notes 2.2). Lesson 5 follows ABB's order.
  - **The marine standard:** IEC 60092-202, "System design - Protection", by title only (notes 2.5).

  What they lack that you need: they are written for utility and industrial plant (notes 1.3). None
  has the bus-tie, the shore connection, the emergency board or the DC board. Lessons 1 and 6 to 8
  take those from the class rules, SOLAS and the makers' DC papers (notes 2.6, 4.6 to 4.8).
- **His aim (notes 3).** You have no syllabus for the Navy courses ahead, so the course is planned
  against public standards and the marine syllabi, and where that is a guess it says so.
  - **STCW Table A-III/6** (electro-technical officer): "Coupling and breaking connection between
    switchboards and distribution" (Hong Kong copy, notes 3.1); "Function and performance tests of
    ... protective devices" and "The interpretation of electrical and electronic diagrams" (New
    Zealand copy, notes 3.1).
  - **MCA:** the 2026 oral syllabus (MIN 654) asks for "Switchboard safety devices and breaker types",
    "Dangers of Electric arc flash", "Coupling and breaking connection between switchboards and
    distribution panels", "Generator and distribution systems including emergency generator and ESB"
    and "Dead ship revival procedure" (notes 3.2). MSN 1860 asks for "Electrical power distribution
    boards" and "Checking Circuit Breaker for correct operation" (notes 3.2).
  - **Pearson HN:** Unit 4026 names "circuit breakers, protection devices" and "short-circuits, ground
    faults, and overloads"; Unit 5020 the "interconnections of power systems, their protection"
    (SECONDARY copies, notes 3.3, 2.7). Unit 5022's line on circuit protection is UNCONFIRMED (notes
    3.3).
  - **Apprenticeship standards:** the retired Maritime Electrical Fitter standard names "power
    generation and distribution" (SECONDARY, notes 3.4). Its replacement, ST1403, could not be quoted
    (UNCONFIRMED, notes 3.4).
  - **My guess:** your Level 3 marine engineering course will have you switch a board, change over
    supplies and test protective devices as tasks, and the HNC route behind it asks for protection as
    one learning outcome. This course gives you why each breaker, setting and interlock is there, so
    any board, trip unit or relay you meet reads as the same question: who sees this fault, and who
    should open.
- **Starting point (notes 3.5, 5).** Nothing below is taught again; each is used with a one-line
  reminder.

  | Idea | Earlier lesson | Used here |
  |---|---|---|
  | The single-line: sets, shore, split bus, bus-tie, transformer, DC board | Reading drawings 2 | Lesson 1's recall and every board drawn |
  | Per unit; Xs as a fraction of the machine's base | Generators 3 | Lesson 3's 1 ÷ Z |
  | The four synchronising conditions; check-sync; the bad closure | Generators 5 | Lesson 6's recall, bus-tie and shore |
  | Load sharing between sets | Generators 6 | Lesson 6's opened bus-tie |
  | The decrement curve; X"d; the AVR's supply and the dying current; preferential trip | Generators 7 | Lesson 1's shedding; lesson 3's sources and minimum |
  | Blackout recovery; dead-bus synchronising | Generators 8 | Lesson 7's dead ship revival |
  | Percentage impedance; I_fault = I_rated × 100 ÷ Z% | Transformers 6 | Lesson 3's recall |
  | The CT; never open-circuit it; the switched-at-zero overshoot | Transformers 8 | Lesson 4's recall and the relay; lesson 3's peak; lesson 8's tests |
  | The insulated 440 V board; first fault draws little | Insulated systems 1, 2 | Lesson 4's G setting |
  | The second fault as a short through the hull | Insulated systems 4 | Lesson 8's DC second fault |
  | Insulated DC and its two poles | Insulated systems 6 | Lesson 8's example board |
  | The arc goes out at current zero | Insulated systems 8 | Lesson 2's recall and the AC arc |
  | Capacity at a rate | Batteries 3 | Lesson 7's recall and the transitional battery |
  | The battery's short-circuit current and speed; battery, charger and motors | Batteries 8 | Lesson 8's recall and DC total |
  | The DOL's starting current | Motors 2 | Lesson 3's motor contribution |
  | ns = 120 f ÷ p; reversing by swapping two lines | Motors 1 | Lesson 6's shore checks |
  | The power ruler; log scales; log graphs | Exponentials 4, 5, 7 | Lesson 4's log axes; lesson 5's recall |
  | 10^0.02 and powers | Powers and roots | Lesson 4's relay rule |
  | τ = L ÷ R | Differential equations 3 | Lesson 8's DC arc |
  | v = L di/dt | Calculus fundamentals 5 | Lesson 8's falling current |
  | Ib ≤ In ≤ Iz; a device's curve; breaking capacity and back-up | Design and verification; your trade | Lessons 3 to 5 |
  | Changeovers that never parallel the mains | Your trade; Generators brief | Lesson 6's interlock |

  From your trade: you have chosen devices for final circuits and checked their breaking capacity
  against the prospective fault current. This course is the board above those circuits, fed by
  generators and motors, where the devices must also be graded against each other.
- **Where it is used (each cited before a lesson uses it).** Public, general marine and industrial
  equipment only; nothing about any naval vessel (notes 3, 7).
  - **The switchboard (1):** STCW's "Coupling and breaking connection between switchboards and
    distribution" (notes 3.1); "changes to switchboards and distribution network configuration" (KiwiRail
    ETO, notes 7.1); ClassNK's split busbar and preference trip (notes 2.6); BV's preferential trip
    (notes 4.1).
  - **Breaking the current (2):** the MCA's "Switchboard safety devices and breaker types" and "Dangers
    of Electric arc flash" (notes 3.2); ECT module 5's "arc quenching" (notes 1.3); Mersen's
    current-limiting fuses (notes 4.2).
  - **Fault level (3):** 46 CFR 111.51 (notes 4.3); the IMO's "sufficient to trip" (notes 4.1); Türk
    Loydu's making capacity (notes 4.3); EMSA's 16 kA limit on a ship's own contribution at a
    high-voltage shore connection (notes 4.3); Schneider's busbar that two motors pushed past its rating
    (notes 4.3).
  - **Settings (4):** GE's extremely inverse curve for "feeders supplying refrigerators, pumps, water
    heaters" (notes 4.4); the lab manual's relay (NITTTR, notes 4.4); MSN 1860's "Protection for HV
    feeder, motors and transformers", named (notes 3.2).
  - **Discrimination (5):** the ABS blackout advisory (notes 4.5, 7.2); Schneider's "Marine" (notes
    2.2); the IMO's selectivity line (notes 4.1); selectivity "mandatory for installation supplying
    safety services" in IEC 60364 (Schneider, notes 2.2).
  - **Coupling and breaking (6):** MIN 654 and STCW (notes 3.1, 3.2); IIMS Rec 182 and the Indian
    Register's shore connection guidelines (notes 4.6); KiwiRail's ETO duties (notes 7.1).
  - **The emergency supply (7):** SOLAS II-1/43 and ClassNK (notes 4.7); MIN 654's "emergency generator
    and ESB" and "Dead ship revival procedure" (notes 3.2); Serco's "Maintenance, testing, and support
    of shipboard safety and emergency systems" (notes 7.1); the MAIB's Clonlee report (notes 4.7).
  - **DC and testing (8):** MIN 654's "DC electrical systems" (notes 3.1); the ABS DC rules (notes
    4.8); STCW's "Function and performance tests of ... protective devices" (notes 3.1); MSN 1860's
    "Checking Circuit Breaker for correct operation" (notes 3.2); USBR's test procedures (notes 4.8).
- **The mistakes to catch, each with a DO screen and its own hint.** The notes say plainly that the
  physics-education studies are about simple circuits, not protection, and that no study of how
  learners read protection curves was found (notes 6.1, 6.2; UNCONFIRMED). What exists is those
  studies, makers' and guides' cautions, a class advisory and an accident report (notes 4.5, 4.7, 6.2).
  Each is marked with how strong its source is.
  - **Lesson 1, a change matters only downstream:** "changing an element in a circuit only affects
    the parts of the circuit that are ‘downstream’" (Physics Education 2021, notes 6.1); "sequential
    reasoning" is "significantly more prevalent among undergraduates" (Phys. Rev. PER 2026, notes 6.1).
    A research finding, carried to the board by the notes (notes 6.1). A prediction screen: a fault on
    feeder 3; does the voltage on feeder 1 change?
  - **Lesson 1, current splits evenly:** "local reasoning means that the cur- rent divides into two
    equal parts at every junction regardless of what is happening elsewhere" (Engelhardt and
    Beichner, notes 6.1). A research finding. A DO screen: with the bus-tie closed, which set sends
    more current to a fault on half A?
  - **Lesson 2, opening the contacts stops the current:** the arc carries it on (NRC, IEEE, notes 4.2;
    the notes' reading, notes 6.2). A check, not a counted mistake. A DO screen: the contacts are
    apart; is current flowing?
  - **Lesson 2, a fuse lets the full peak through:** "Current-limiting fuses are capable of isolating a
    faulted circuit before the fault current has sufficient time to reach its maximum value" (Mersen,
    notes 4.2). A maker's statement. A DO screen compares the two I²t areas.
  - **Lesson 3, a source gives the same fault current wherever the fault is:** "the idea that the
    battery is a constant source of current was used most often" (Engelhardt and Beichner, notes 6.1),
    carried to fault level by the notes (notes 6.1). A research finding. A prediction screen before the
    fault moves down the feeder.
  - **Lesson 3, only generators feed a fault:** "their contribution to fault is also significant"
    (Schneider, notes 4.3). A maker's blog. A DO screen: a board near its rating gains two big
    direct-on-line motors.
  - **Lesson 3, a transformer is a source of fault current:** it only passes what the source behind
    it allows (the notes' reading of Alstom and Schneider; the Multiquip line is UNCONFIRMED, notes
    6.1). A check. A DO screen: the 115 V transformer's fault current with one set running, then three.
  - **Lesson 3, only the maximum matters:** the minimum is "a basis, for example, for the selection of
    fuses, for the setting of protective devices" (BSI on IEC 60909-0, notes 2.5). A standard's scope. A
    DO screen with one set and no motors.
  - **Lesson 4, the TMS moves the pickup:** the plug sets the current, the TMS the time (IEC 60255-151,
    GE, notes 4.4). A check, not a cited mistake. A DO screen: which setting do you change so the relay
    starts at a higher current?
  - **Lesson 4, the secondary current against a primary setting:** PSM must be taken on one side
    (NITTTR, notes 4.4). A check. A DO screen gives 2000 A primary and a 50% setting on a 500/5 CT.
  - **Lesson 4, switching off the instantaneous to help selectivity:** "disabling instantaneous
    protection without confirming the breaker's short-time rating and instantaneous override can
    create an unsafe design" (ETEM, SECONDARY, notes 6.2). A practitioner's caution. A DO screen offers
    it as a fix.
  - **Lesson 5, curves that do not cross discriminate:** "Although there is no curve overlapping
    between the two relays, a CTI value below 0.3 seconds may lead to mis-coordination" (AVITEC, notes
    4.5); bands hide "(hidden) curve overlap" when drawn as lines (Plant Engineering, notes 4.5). A study
    and a trade article. A DO screen with two lines 0.1 s apart.
  - **Lesson 5, one current proves it:** the critical point "occurs at the maximum fault current"
    (SEL), "inverse-time curves are highly susceptible to changes in current" (IEEE Houston), and the
    low end fails too (Alstom, notes 4.5). Guides and a worked example. The worked grading at 2 kA
    then 10 kA is the DO screen.
  - **Lesson 5, reading a log axis as linear:** "Engineering students read log scales "as linear", 52%
    in one study" (Exponentials and logarithms brief, from its notes 6.4; this course's notes found no
    study of protection curves, UNCONFIRMED, notes 6.2). A DO screen: halfway between the 100 A and
    1000 A marks.
  - **Lesson 5, the earth-fault setting forgotten:** "A poorly coordinated G function can trip the main
    before the feeder device" (ETEM, SECONDARY, notes 6.2). A DO screen on a trip unit with G set
    faster than the feeder's.
  - **Lesson 6, voltage and frequency agree, so close:** the phase-sequence check is separate (IIMS,
    Chief Engineer's Log, notes 4.6). A procedure, not a counted mistake. A DO screen with both meters
    matching and the WRONG lamp lit.
  - **Lesson 6, a short parallel with shore by hand:** short-time parallel needs "Automatic means of
    synchronization" (Indian Register, notes 4.6). A class guideline. A DO screen offers it.
  - **Lesson 6, closing the bus-tie changes nothing but the supply:** it raises the fault level (lesson
    3, 46 CFR, notes 4.3). My reading. A DO screen: the tie closes; which breakers' duty grows?
  - **Lesson 7, the emergency generator is instant:** up to 45 s, with a battery for the gap (SOLAS,
    notes 4.7). A rule. A prediction screen at the moment the main fails.
  - **Lesson 7, stopping the emergency generator once things look calm:** "When the engineers manually
    stopped the emergency generator, they cut the power supplies to the ship's emergency services"
    (MAIB, notes 4.7). An accident report. A DO screen offers it.
  - **Lesson 7, back-feeding with everything on:** "breakers for non-essential equipment must be opened
    in order to prevent overloading and tripping the emergency generator breaker" (BV, notes 4.7). A
    class society's guidance. A DO screen orders the steps.
  - **Lesson 7, the standby set's 30 s and the emergency set's 45 s confused:** two rules for two
    machines (IMO interpretation, SOLAS, notes 4.1, 4.7). A check. A DO screen sorts them.
  - **Lesson 8, a lower DC fault current is easier to break:** "the arcing time increases as the
    current level reduces" (Siemens, notes 4.8). A maker's paper. A DO screen with a large and a small
    DC fault.
  - **Lesson 8, a passed secondary injection proves the protection:** it "would tell you nothing about
    the CT and the connections between the CT and the relay" (Megger, notes 4.8). A maker's article. A
    DO screen: secondary injection passed, but the CT was wired backwards.
  - **Not stated as common:** no source counts these, so they are taught as checks, not cited
    mistakes.
    - I²t taken for joules (UNCONFIRMED, notes 6.2).
    - A smaller pickup is always safer (AVITEC's conclusion was cut, UNCONFIRMED, notes 6.2).
    - An AC breaker's rating assumed good for the same DC voltage.
    - Icu and Icm swapped: rms for breaking, peak for making.
    - The bus-tie opened under load without checking each half's sets.
    - Bolted busbar links counted as a split (IMO interpretation, notes 4.1).
- **Size and cost.** 8 lessons of about 12 screens on the agreed settings (CLAUDE.md).
  - Generators and Insulated systems were estimated at 1.1M to 1.3M a lesson, and AC circuits
    measured about 1.09M all in. The pictures here are the same kind (a board linked to curves and
    traces against time), and lessons 4, 5 and 8 have two modes each, so I estimate about 1.1M to 1.3M
    a lesson.
  - That is about 9M to 10.5M for the course, plus about 0.3M for the plan. The research is done (162
    quotes from 50 saved tool results).
  - The full process measured on Fractions lessons 4 to 8 was about 1.65M a lesson, about 13.2M for
    eight.
  - Each build's real cost is reported to you.
- **Lesson 1 first.** Lesson 1 is built and checked before the others (about 1.2M, plus the plan).
  Because you approved the build, the rest follow without waiting for you to try it.
- **Where the edges go.**
  - **Motor starting, control and protection** (built alongside): motor starters and contactor
    circuits, overload relays and trip classes, motor protection relays (phase loss, unbalance, stall),
    and a motor start that must not trip its feeder. Lessons 3 and 5 name a motor only as a fault
    source and a load. Its own notes hand feeder breakers, discrimination and fault levels to this
    course (motor-control notes, header).
  - **Measurement and test instruments:** how injection test sets, clamp meters and insulation testers
    work, and instrument accuracy. Lesson 8 says only what each injection test proves.
  - **Maintenance and condition monitoring:** breaker maintenance, the MSN 1860 HV items (permit to
    work, switching plans, pressure tests of a breaker, polarisation index, IR trending) and thermal
    imaging of boards (notes 3.2).
  - **Already built, used by name:** generator protection (Generators 7); transformer protection, inrush
    and the CT (Transformers 8); the second fault and arcing earth faults (Insulated systems 4, 8); the
    battery's short-circuit current (Batteries 8); synchronising and power management (Generators 5,
    8).
  - **One line here:** high-voltage switchgear and its hazards (the STCW's "Appreciation of the hazards
    and precautions required for the operation of power systems above 1,000 volts", notes 3.1, lesson
    2); energy and zone selectivity (lesson 5); IEC 61363-1 and IEC 60092-202 (lessons 3 and 1).
  - **Left out:** differential, distance, directional and busbar protection (named in the benchmarks,
    notes 1.3, 8); arc-flash calculation and PPE; vacuum and SF6 interrupters; the IEC 61363-1
    calculation itself; process instrumentation, control loops and PLCs (you turned them down, 3 Nov);
    and anything about how a particular navy or boat arranges or protects its boards.
- **Gaps to close at build time.** None blocks the build.
  - **Lesson 1:** the essential-load headings are the notes' summary of SOLAS and class rules, not a
    quote (notes 4.1); quote a class line for the headings or keep them as plain words. "The breaker
    that opens should be the one that loses least" is my reading of ABS (notes 7.2).
  - **Lesson 2:** the contacts-part-and-arc-carries-on line from ABB was cut (UNCONFIRMED, notes 6.2);
    NRC and IEEE carry the same idea (notes 4.2). The arc voltage rising in an AC chute is my reading,
    with ABB's DC line (notes 4.8). The 20 to 30 times threshold is for high-voltage fuses (Leach); no
    low-voltage figure is in the notes. EC&M's breaker clearing time was cut (UNCONFIRMED, notes 4.2).
    The ACB at generator positions rests on a trade site (SECONDARY, notes 4.6).
  - **Lesson 3:** the motor's back-feed is my reading of Schneider's line; its table showing a
    direct-on-line motor gives about its starting current was not quoted (notes 4.3). The 2.83 peak is
    computed from Transformers lesson 8's reasoning; no X ÷ R is in the notes. The 1 ÷ Z line is a
    SECONDARY course text. 46 CFR is a US rule. X"d 0.15 is Generators' example value.
  - **Lesson 4:** the IEC constants come from a licensed copy on a third-party host and a trade blog
    (both SECONDARY); quote only the single values. The GE manual's very and standard inverse lines were
    cut (UNCONFIRMED). The trip-unit lines are ETEM (SECONDARY). Whether a relay's rule holds past 20
    times its setting is maker-specific and not in the notes, so every worked PSM here is 20 or less.
  - **Lesson 5:** Alstom's grading-margin build-up (0.5 s to 0.3 s and its parts) was cut (UNCONFIRMED,
    notes 4.5); SEL's 0.2 to 0.4 s and AVITEC's 0.3 s are used instead. The two fuse ratios (160%,
    more than two) are both Alstom's and are shown as a minimum and a safe figure. The worked grading
    is computed from example settings. No study of learners reading log-log protection curves exists
    in the notes (UNCONFIRMED).
  - **Lesson 6:** the class lines are for high-voltage shore connection (decision above). The ship's
    shore interlock and the phase-sequence lamps come from a trade site (SECONDARY). The five-sixths
    speed is computed. "An isolator is not made to break load" is from your trade, not the notes.
  - **Lesson 7:** the SOLAS lines are from imorules (SECONDARY); ClassNK's copy of II-1/42 is the
    primary check. ClassNK's line that non-emergency circuits are disconnected from the emergency board
    was cut (UNCONFIRMED, notes 4.7). The 24 V battery is an example value.
  - **Lesson 8:** more poles in series for higher DC voltage is my reading, not quoted. DC fuses for
    battery protection and "replaced rather than reset" were cut (UNCONFIRMED, notes 4.8). Schneider's
    line that a maker prefers secondary injection for its own trip units was cut (UNCONFIRMED). No pass
    tolerance for an injection test is in the notes; the lesson says only that the measured time sits
    close to the rule. Whether any class rule requires primary injection at sea was not found (notes 8).
    The 220 V board, 0.05 Ω and 1 mH are example values.
  - **Nothing naval.** No naval or submarine source was used, nothing is said about any boat beyond the
    public outline in CLAUDE.md, and the SMQ books on your Drive were not read (notes, header).
