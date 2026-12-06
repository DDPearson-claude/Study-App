# Electrical materials: the course brief

Written 6 Dec 2026 for Dan, answering the course brief in tools/course/RUNBOOK.md section 0. It is
the sixth and last course in the Electrical shelf's Electrical principles folder: "Conductors,
insulators, magnetic and semiconductor materials, and the cables built from them: why each is chosen
and how it ages." The folder runs AC circuits, Circuit analysis, Electronics and power electronics,
Digital circuits, Transformers and magnetism, Electrical materials. Nothing comes after it, so
nothing here is pushed on to a later course. You chose this course on 5 Dec and approved the build,
so I have taken the decisions for you and listed them below. Change any you like. Sources and quotes
are in `research-notes.md` beside this file (169 quotes, cut by script from the 49 saved tool
results and checked with `tools/eval/sources.mjs`, `failed: 0`). Section numbers below point there.

**What you asked for (24 Oct):** foundations that see you through any new topic, not a remake of
next year's marine engineering course. So this course is about the stuff plant is made of: why
copper, why XLPE, why silicon steel, why silver on a contact, and what heat, damp and salt do to
each. It goes fast over what your trade and the earlier courses gave you and spends its time on the
"why this material" and "how it ages". The examples are general marine and industrial: ship and
offshore cables, motor windings, transformer cores, contactors and bolted joints near the sea.
Nothing in it is about how any navy or any particular boat does it.

## The short version
**Six lessons**
1. Conductors: why copper, and what heat does to it (built first)
2. Insulators: how a material holds a voltage, and how damp and salt beat it
3. Insulation that ages: thermal classes and the 10-degree rule
4. Cables: choosing the conductor, the insulation and the sheath
5. Magnetic and semiconductor materials
6. Contacts, joints and corrosion

**The main pictures** (one per lesson, each moved with your finger, each showing the cause):
- **The hot conductor (lesson 1).** A strip of metal drawn as a lattice of atoms with free electrons
  drifting through it. Drag the temperature. The atoms shake harder, the electrons bump more often,
  and the resistance readout climbs on R = R20 × (1 + α(T − 20)). A switch swaps copper for
  aluminium, and a cross-section slider shows how much more aluminium the same resistance takes. A
  third card is Heat and fluids' cable in cross-section with the insulation's limit as a line: the
  hotter copper makes more heat per amp, so it settles on less current.
- **Through and across (lesson 2).** A slab of insulation between two electrodes. Drag the voltage
  or the thickness. Each atom's electron cloud stretches towards the positive side but stays home.
  Past the dielectric strength they tear loose, an avalanche runs through and the slab breaks down
  in red. Switch to "across": the same insulator seen from the side, with a surface you wet and salt.
  A film forms, a leakage current creeps along the surface, and a longer creepage path cuts it.
- **The life clock (lesson 3).** A winding's insulation on a temperature scale, with the class B, F
  and H limits marked. Drag the hot-spot temperature. A strength bar falls with running hours,
  faster the hotter it runs. End of life is when it reaches half its new strength. A life curve on a
  log scale halves at each step of the rule, and the step is a slider, because the rule belongs to
  one kind of ageing. The cooler side of the curve is dashed: cooling is not promised to double it.
- **The cable in the heat (lesson 4).** A cable you build in cross-section: conductor class,
  insulation, any mica tape, sheath. Inside the insulation, its long molecules are drawn as chains.
  Drag the conductor temperature from normal running through a short circuit to a fire. PVC's
  chains slide apart past 70 °C; XLPE's cross-linked chains hold to 90 °C running and 250 °C for a
  short circuit. In the fire, three separate lights: does it spread the flame, what smoke and acid
  come off, does the circuit still work.
- **Loop and lattice (lesson 5).** Two modes. Magnetic: a hysteresis loop you squeeze or widen,
  sliding a material from soft to hard. The area lost each cycle is shaded; presets put
  grain-oriented and non-oriented silicon steel, amorphous alloy and a permanent magnet on the
  same axes. Semiconductor: a silicon lattice where you drop in donor or acceptor atoms and raise the
  temperature. Carriers appear and the resistance falls, while the band-gap bar beside it never
  moves.
- **The wet joint (lesson 6).** A copper lug bolted to an aluminium bar. Drag the wetness from dry
  through rain to salt spray, pick the metal pair and drag the area of each metal that is wet. A
  corrosion current runs only when all three conditions hold. Aluminium oxide grows, the contact
  resistance and the joint's heat climb, and the heat speeds the corrosion in red. A contacts card
  opens a contactor under load: the opening arc erodes, the closing arc can weld, and the contact
  material decides which you get.

### Decisions taken for you (say if you want any changed)
- **Six lessons, in your order.** You set six and the scope's order. The research agrees: the one
  public electrical-materials textbook contents page runs dielectrics, insulating materials,
  magnetic materials, conductivity of metals, then semiconductors (Banerjee, SECONDARY, notes 1.5).
  The polytechnic syllabi that put conductors first were seen only as snippets (UNCONFIRMED, notes
  1.5). A cable maker's catalogue runs conductor, insulation, fire barrier, sheath, armour (Prysmian,
  notes 2.1), which is lessons 1, 2 and 4. The notes' size reading is six, one per area (notes 8).
  Lessons 1 to 4 are the fullest: they are the cable and its insulation's life, closest to your BS
  7671 work. Lessons 5 and 6 are shorter because Transformers and Electronics did half the work. If
  you want seven, lesson 5 splits into "magnetic materials" and "semiconductor materials". If you
  want five, lessons 2 and 3 merge into "insulation and how it ages".
- **Lesson 1 is built first, then the rest without a pause.** You approved the build, so the others
  follow without waiting. Try lesson 1 on your phone as soon as it lands; if something is wrong, the
  rest will be changed before they are built.
- **Steps lessons, with a little more explaining ("Partly", RUNBOOK section 0, item 3).** About 12
  screens each, SHOW then DO, ending on two or three mixed puzzles. SHOW screens may carry a short
  paragraph, at most about 90 words (your 21 Oct note on Motors lesson 1). Materials need some
  words a picture cannot say alone (why cross-linking holds, why a rule of thumb is contested), but
  every lesson's cause is something you can move. Every lesson asks you to predict before you play
  (notes 6.5).
- **A recall opener where an earlier course carries the lesson:** lesson 1 (Heat and fluids lesson
  2, a cable's 40 °C rise from 20 W/m through 2 K·m/W), lesson 2 (HV Subsea Cable Testing lesson 4,
  kilovolts per millimetre of sheath), lesson 3 (Batteries lesson 7, a battery's life halved per
  8 °C; what does 16 °C do?), lesson 4 (Design and verification lesson 7, S = √(I²t) ÷ k), lesson 5
  (Transformers lesson 2, what shrinks eddy currents in a core?) and lesson 6 (Batteries lesson 1,
  why two different plates in acid give about 2 V). A right answer says "Still there" and carries on.
- **One idea runs through the whole course: heat is the enemy, and every material is a trade.**
  Lesson 1's copper resists more when hot; lesson 2's insulation leaks more when hot (Megger, notes
  4.2); lesson 3's insulation ages faster when hot; lesson 4's PVC softens when hot; lesson 5's
  magnets weaken when hot (IEEE, notes 4.5); lesson 6's corroding joint heats itself (CUPAL,
  SECONDARY, notes 4.6). And no material wins on every count: "All good insulation systems are
  therefore compromises" (NETA, notes 4.3). The last screen of each lesson names that lesson's trade.
- **Metals and insulation go opposite ways with heat, and the course says so twice.** A metal's
  resistance rises with temperature, because "increased vibrations of the atoms in the lattice
  structure of the metals ... impede the motion of the electrons" (OpenStax, notes 4.1). An
  insulation's resistance falls: "Resistance drops markedly with an increase in temperature"
  (Megger, notes 4.2), to perhaps "one-tenth of the value when cold" at 75 to 80 °C (eto-engineer,
  SECONDARY, notes 7.1). A semiconductor's resistance falls too (lesson 5). That pairing catches
  "metals and semiconductors have the same temperature dependence" (notes 6.2). The one quote that says
  outright that not all resistance rises with heat was cut short (UNCONFIRMED, notes 6.3), so the
  lessons show it from these sources and claim nothing more.
- **Numbers are controls or computed, and copper's own number is checked.** Copper's resistivity,
  1.7241 × 10⁻⁸ Ω·m at 20 °C (EpiSensor, SECONDARY, notes 4.1), is recomputed on screen from the Copper
  Development Association's IACS definition: 1 m of wire weighing 1 g at 8.89 g/cm³ with 0.15328 Ω
  (notes 2.2) gives 1.724 × 10⁻⁸ Ω·m (computed). The temperature coefficient 0.00393 a degree is
  shown as 1 ÷ (234.5 + 20) (EpiSensor, notes 4.1) and matches the power-conductor table (notes
  4.1). Aluminium is taken as 61% IACS (EpiSensor; the conductor table's 61.2%, notes 4.1), and the
  "about 63 percent" of a cable maker's article (HELU, SECONDARY, notes 4.1) is named as a rounder
  figure for other alloys only if the build quotes why; otherwise it is left out.
- **"Why a hot conductor carries less" builds on Heat and fluids, not over it.** Heat and fluids
  lesson 2 taught rise = losses × thermal resistance and Ca for a hot room. New here: the losses
  themselves grow as the copper warms, by 20% at 70 °C (EpiSensor, notes 4.1; ×1.197, computed).
  On that model, a cable in a 30 °C room allowed 90 °C instead of 70 °C carries about 19% more, not
  the 22% the extra headroom alone would give (computed, a model; example values). The model is
  labelled a model and no BS 7671 table figure is claimed from it.
- **Thermal classes are taught as a rating of a system, with a test behind it.** A class letter is
  "the temperature ratings of the insulation systems, not the motors’ normal operating
  temperatures" (ABB Tulsa, SECONDARY, notes 4.3). The limit is ambient plus rise plus a hot-spot
  allowance: "Thermal Class B: 40°C + 80 K + 10 K = 130°C", F 155 °C, H 180 °C (TU Darmstadt, notes
  4.3). The class temperature is where the material keeps half its new breakdown voltage after
  20,000 hours (ZVEI, SECONDARY; SEG, SECONDARY; NETA, notes 4.3). TU Darmstadt's own example uses
  100,000 hours at the class temperature (notes 4.3), so the picture shows life relative to the
  class temperature, and the 20,000 hours appears once, labelled as the test's definition. Why the
  numbers differ: "The limit point depends on the measured property" (SEG, notes 4.3).
- **The 10-degree rule is taught as contested, in three parts.** (1) What it says: "Insulation life
  time ... decreases by 50% (taken as average of a large number of tested specimen) with increase of
  temperature ... by ∆ϑ = 10 K" (Montsinger's rule, TU Darmstadt, notes 4.3). (2) Where it comes
  from: "an activation energy of 0.8 eV" over "~75-125°C" gives a factor of about 2 (Electronics
  Cooling, notes 4.3), so it "is really only valid for a failure mechanism with a specific
  combination of activation energy / operating temperature" (notes 4.3). (3) What it does not
  promise: "it is not always possible to double the life by reducing the operating temperature by
  10 K" (ZVEI, SECONDARY, notes 4.3), and "other factors, such as thermal growth, bearing
  lubrication heat performance, and VFD drive influences might have greater impact" (NETA, notes
  4.3). The slider for the step and the dashed cool side are how the picture says it.
- **Class F with a class B rise is the worked example.** It leaves "an additional 25°C of thermal
  margin" (ABB Tulsa, SECONDARY, notes 4.3). On the rule, 2^2.5 = 5.66 (computed), which matches the
  "5.7 as an order of magnitude for comparing designs, not as a life prediction for one motor"
  (Focusensing, SECONDARY, notes 4.3). The same habit in big machines: "design the temperature rise
  at one thermal class lower than the insulation" (NETA, notes 4.3).
- **Partial discharge in outline only, with its interpretation contested.** Its definition (IEC
  60270 via ScienceDirect, notes 4.3), its three conditions and its causes (ZVEI, SECONDARY, notes
  4.3), and the converter's reflected pulses on low-voltage motors (ZVEI, notes 4.3). Then the two
  readings: in organic insulation "Any PD is bad", but in a machine's stator "PD ... is mainly a
  symptom of aging by other stresses" (Stone, Iris Power, notes 4.3), and "no absolute limits are
  given" by the machine standard (BSI, notes 4.3). One SHOW screen and one switch in lesson 3's
  picture. No PD measurement methods.
- **Fire behaviour is three questions, kept apart.** Flame retardant, low smoke and halogen free,
  and fire resistant are different properties (UL; Actisense, SECONDARY; Prysmian, notes 4.4, 2.1).
  UL's own paper is titled "Clearing misconceptions about low-smoke, halogen-free cables" (notes
  4.4), so this is the lesson's main mistake to catch. The fire test is quoted, not described from
  memory: IEC 60331-21, "750°C for 90 minutes followed by a 15 minutes cooling period, while the
  rated voltage is being applied" (Prysmian, notes 2.1).
- **Marine against shore, from public cable makers only.** What a shipboard or offshore cable
  meets: "Oil, UV /sunlight, mechanical stress and safety (low smoke, fire retardant)" (Prysmian,
  notes 2.1, 7.2); stranded annealed copper for handling (Prysmian, notes 2.1); XLPE at 90 °C under
  IEC 60092-360 (Prysmian, notes 2.1); flame retardant required by SOLAS, halogen-free set by class
  and vessel type (Actisense, SECONDARY, notes 4.4); fire-resistant cable chosen per consumer
  (cballast, SECONDARY, notes 7.4). Ashore you mostly met 70 °C thermoplastic. Nothing is said about
  any navy's cables.
- **Magnetic materials start where Transformers stopped.** Transformers lesson 2 taught the B-H
  curve, hysteresis, eddy currents, laminations and silicon's higher resistivity. Here they are
  named in one line each, and the new part is the choice: soft against hard by the loop's shape
  (IEEE, notes 4.5), grain-oriented for transformer cores and non-oriented for motors and generators
  (MDPI, notes 4.5), amorphous alloy for lower-loss distribution transformers (IEEE, notes 4.5), and
  magnets that weaken when hot (IEEE, notes 4.5). That the loop's area is the energy lost each cycle
  is now quoted: a narrow loop means "the energy dissipated per cycle is small" (IEEE, notes 4.5),
  which closes a gap Transformers left open. The split of core loss between hysteresis and eddy
  currents is taught as "depends": one review's 60 to 80% hysteresis at 50/60 Hz is for amorphous
  distribution cores (PMC, notes 4.5), and another insists materials are compared "only together
  with frequency, peak magnetic flux density, temperature" (MDPI, notes 4.5).
- **Semiconductors start where Electronics stopped, and wide bandgap stays in outline.** Electronics
  lesson 1 taught holes, P-type, N-type and the junction. New here: what the dopant atom does, "An
  impurity with an extra electron is known as a donor impurity" and an acceptor gives holes
  (OpenStax, notes 4.5); that doping adds carriers and does not shrink the band gap (notes 6.2); and
  that heat adds carriers too. Silicon carbide and gallium nitride are named as wider-gap materials
  for hotter, higher-voltage or faster switches, with no figures: no quote for them was kept
  (UNCONFIRMED, notes 4.5). If the build quotes a public source, one SHOW screen can carry it.
- **Corrosion is taught as a battery cell you did not mean to build.** Batteries lesson 1 gave you
  two plates at two potentials in an electrolyte. A wet joint between two metals is the same cell,
  shorted by its own bolt: "a current flows through the solution from the anodic or more active
  metal to the cathodic or more noble metal" (Lysaght, notes 4.6). Its three conditions (ASSDA;
  CUPAL, SECONDARY, notes 4.6) are the picture's three controls.
- **Contacts get a card, not a lesson.** Opening arcs erode and closing arcs weld (Deringer-Ney,
  notes 4.6); fine silver for conductivity and oxidation resistance; silver with tin oxide, which
  replaced cadmium oxide, for weld and erosion resistance at the price of higher contact resistance
  (Deringer-Ney; ScienceDirect, notes 4.6). Whether tin oxide beats cadmium oxide for every duty is
  UNCONFIRMED (notes 4.6) and is not claimed. The arc itself is Switchboards lesson 2's, named only.
- **Examples are public, general equipment.** Ship and offshore cables, motor windings, transformer
  cores, contactors, coastal overhead-line insulators, busbar and lug joints in marine air (notes 2,
  4, 7). No naval source was used. The SMQ books on your Drive were not read, and nothing in the
  course goes beyond the public outline in CLAUDE.md.
- **Instrumentation and control stay out.** You turned them down on 3 Nov. No sensors, control loops
  or PLCs. Instrumentation cable is named once, inside IEC 60092-350's title (notes 2.5).
- **Colour as before.** Ink for materials, cables, curves and controls. Amber for key terms. Teal for
  small labels (ρ, α, kV/mm, class letters, °C, units). Red only for warnings and mistakes: breakdown,
  a cable past its limit, a softening PVC, a corroding joint's heat, a welded contact. Green only for
  finished.
- **Your intake answers** (`intake.json`): to understand electrical materials and how to work with
  them; on the job and in everyday life; hands-on, with the why explained in full.

## 1. The overall topic
Every piece of electrical plant is a few materials doing a few jobs. A conductor carries current
with as little loss as it can: copper is the yardstick, 100% on the international annealed copper
standard, and aluminium does the job at 61% of the conductivity, lighter and cheaper, if you give it
about 1.6 times the area and take care at the joints. Every metal resists more as it warms, because
its atoms shake harder in the electrons' way, so a hot conductor makes more heat per amp and carries
less. An insulator holds a voltage because its electrons shift under the field but do not leave.
Push the field past the material's dielectric strength and they do, and it breaks down. Water,
salt and dirt on a surface give a creeping leak across it, and insulation leaks more when hot.
Insulation ages: heat slowly breaks its long molecules, and the hotter it runs the sooner it falls
to half its strength. Thermal classes B, F and H rate a system against that. The rule that life
halves for each 10 °C is a rule of thumb from one kind of chemistry, and is taught as one. Voids
in the insulation can spark inside, partial discharge, and the readings are argued over. A cable is
these materials in layers: a conductor class for the job, an insulation for the temperature
(thermoplastic PVC at 70 °C, cross-linked XLPE and EPR at 90 °C), a fire barrier where a circuit
must survive a fire, and a sheath for oil, sunlight, wear, smoke and acid. Magnetic materials are
soft (narrow loop, little loss: silicon steel, amorphous alloy) or hard (wide loop: magnets).
Semiconductors are made useful by doping, which adds carriers, and heat adds more. Where metals
touch, contacts erode under arcs, and two different metals in salty damp make a cell that eats the
less noble one, heats the joint and loosens the bolt.

**It builds on:**
- **Your trade:** BS 7671 cable selection: Table 52.1's maximum operating temperatures (70 °C
  thermoplastic to 105 °C mineral, Professional Electrician, notes 3.5), the 70 °C and 90 °C
  current-carrying columns, rating factors, voltage drop in mV/A/m, k for the adiabatic check,
  Regulation 512.1.5 (IET, notes 3.5); insulation resistance testing; cable fault location (City &
  Guilds subsea). Selection and erection of equipment is a unit of your EAL 18th Edition (notes
  3.5). R = ρL ÷ A you use every time you look up a cable's resistance per metre.
- **Heat and fluids lesson 2:** conduction, thermal resistance, rise = losses × thermal resistance,
  Ca and Ci, the cable in cross-section (lesson 1 here).
- **Design and verification:** lesson 3's rating factors as heat the table did not allow for;
  lesson 7's k²S² and S = √(I²t) ÷ k (lesson 4 here); lesson 9's cold reading corrected to running
  temperature (lesson 1 here).
- **HV Subsea Cable Testing:** lesson 1's cable layers and the cable as a capacitor; lesson 3's IR,
  DAR and PI; lesson 4's kilovolts per millimetre (lesson 2 here).
- **Insulated systems:** lesson 3's capacitance to earth, a new cable's "approximately 0.25 µF"
  a kilometre (lesson 2 names permittivity as where it comes from); lesson 5's insulation monitor.
- **Transformers and magnetism lesson 2:** B-H, saturation, hysteresis, eddy currents, laminations,
  silicon steel (lesson 5 here). **Electronics lesson 1:** holes, P-type, N-type, the junction
  (lesson 5 here); lesson 8's drive pulses (lesson 3's partial discharge).
- **Batteries:** lesson 1's two plates at two potentials (lesson 6's galvanic cell); lesson 7's life
  halved per 8 °C (lesson 3's recall). **Switchboards, distribution and protection lesson 2:** the
  arc and its chute (lesson 6's contacts). **Motor starting, control and protection lesson 1:** the
  contactor (lesson 6).
- **Mechanics and materials lesson 3:** stress, brittle and ductile, fatigue (aluminium's
  brittleness and a loosening bolt in lessons 1 and 6). **Exponentials and logarithms:** lesson 1's
  halving, lesson 7's straight line on a log scale (lesson 3's life curve).

**Not taught again:** resistance, R = ρL ÷ A, Ohm's law and I²R; heat transfer and the steady rise;
cable sizing, rating factors, voltage drop, the adiabatic equation; IR, DAR, PI and the sheath
test; capacitance to earth and insulation monitoring; the B-H curve, hysteresis, eddy currents and
laminations; holes, the P-N junction and the diode; the arc and its chute; the battery cell. Each is
used with a one-line reminder, and only what is new is taught.

**Taught inline, because you have not met them** (notes 5): resistivity as a property of a material
and the IACS percentage; the temperature coefficient of resistance; why a metal resists more when
hot; dielectric strength and permittivity as material properties; creepage distance; thermal class
and thermal index; partial discharge; thermoplastic against thermoset and cross-linking; the three
fire properties; soft and hard magnetic materials, grain orientation; donor and acceptor; the three
conditions for galvanic corrosion.

**Edges.** In: resistivity, conductivity and IACS; the temperature coefficient; copper against
aluminium; dielectrics, dielectric strength, permittivity by name and water's high value; surface
leakage, creepage and contamination; IR falling with heat and damp; thermal classes, Montsinger's
rule and its limits; partial discharge in outline; conductor classes by name; PVC, PE, XLPE, EPR and
HEPR; low smoke halogen free, flame retardant and fire resistant; marine cable needs; soft and hard
magnetic materials, GO and NO silicon steel, amorphous alloy, magnets and heat; doping and wide
bandgap in outline; contact materials and arcing; galvanic corrosion, Cu-Al joints, terminations.
Out: band theory beyond a picture of a gap; superconductors (OpenStax names them, notes 2.4);
insulation testing methods (HV Subsea Cable Testing, taught); cable fault location (your C&G);
cable sizing and BS 7671 calculations (Design and verification, taught); PD measurement methods;
magnet and core design formulas; semiconductor device physics beyond doping (Electronics, taught);
cathodic protection of hulls; process instrumentation, control loops and PLCs (turned down, 3 Nov).
Nothing is deferred: no course follows this one in the folder.

## 2. The lessons, in the order they build
The order is your scope's: what carries the current, what stops it, how that ages, the cable that
puts them together, then the special materials and the joints. A cable maker's catalogue has the
same order for lessons 1, 2 and 4 (Prysmian, notes 2.1), and the textbook covers the same six areas
(Banerjee, SECONDARY, notes 1.5).

| # | Lesson | What it teaches |
|---|---|---|
| 1 | Conductors: why copper, and what heat does to it | Recall: 20 W/m of loss through 2 K·m/W; what rise? (Heat and fluids lesson 2: 40 °C.) Resistivity, inline: "a measure of how strongly a material opposes the flow of electrical current", the reciprocal of conductivity, in ohm-metres; "Good conductors have a high conductivity and low resistivity" (OpenStax 9.3, notes 4.1). It belongs to the material; R = ρL ÷ A adds the shape, which you know. The yardstick: "annealed copper is the international standard to which all other electrical conductors are compared", set at 100% in 1913 (CDA, notes 2.2). From the IACS definition, 1 m weighing 1 g at 8.89 g/cm³ with 0.15328 Ω (CDA, notes 2.2), copper's ρ is 1.724 × 10⁻⁸ Ω·m (computed), the 1.7241 × 10⁻⁸ Ω·m that EpiSensor gives as IEC 60028's 100% IACS reference (SECONDARY, notes 4.1). Why it rises with heat: "increased vibrations of the atoms in the lattice structure of the metals, which impede the motion of the electrons" (OpenStax, notes 4.1). The rule: "R T = R ₂₀ × (1 + 0.00393 × (T − 20))", with 0.00393 = 1 ÷ (234.5 + 20) (EpiSensor, notes 4.1); annealed copper 0.00393, aluminium 0.00404 (conductor table, SECONDARY, notes 4.1). So copper at 70 °C "has about 20% more resistance than at 20 °C" (EpiSensor, notes 4.1): ×1.197 (computed), and ×1.275 at 90 °C (computed). Example: 100 m of 2.5 mm² copper, 0.690 Ω cold and 0.825 Ω at 70 °C (computed, example values). That is why Design and verification lesson 9 corrected a cold reading before comparing it. Why a hot conductor carries less: "The generated heat is a function of the current and resistance of the conductors" (Professional Electrician, notes 3.5), and the resistance grows as it warms; with Heat and fluids' rise rule, a 90 °C limit buys about 19% more current than 70 °C in a 30 °C room, not 22% (computed, a model). The insulation sets the limit: "These range from 70°C (at the conductor) for thermoplastic insulation to 105°C (at the sheath) for mineral insulated cables" (Professional Electrician, notes 3.5); lesson 4 says why. Aluminium: conductor aluminium is 61% IACS, 2.826 × 10⁻⁸ Ω·m (EpiSensor, notes 4.1), so "roughly 1.6 times the cross-section for the same resistance" (EpiSensor, notes 4.1; 1 ÷ 0.61 = 1.64, computed). "Aluminium is about 30 percent lighter" and much cheaper, so it is used "in long power lines, or in medium-voltage cables" (HELU, SECONDARY, notes 4.1), and "large feeders often use it" (EpiSensor, notes 4.1). The price: "more brittle, more susceptible to corrosion and less mechanically resilient", needing "suitable connection technology and tools" (HELU, notes 4.1). The surface: "copper oxide also conducts electricity. So connections and terminations will not overheat" (CDA, notes 2.2); aluminium's oxide does not, which lesson 6 picks up. At sea: "Marine cable conductors are made with stranded annealed copper" (Prysmian, notes 2.1), and "coppers have good corrosion resistance in the marine atmosphere and seawater" (CDA, notes 2.2). Last screen, the trade: copper for conductivity, small size and good joints; aluminium for weight and cost. |
| 2 | Insulators: how a material holds a voltage, and how damp and salt beat it | Recall: a sheath tested at 4 kV per millimetre; what does 2 mm get? (HV Subsea Cable Testing lesson 4.) Field = volts ÷ thickness is the stress the material feels. What an insulator does: "All electrically insulating materials are dielectrics", and in a good one the field pulls electrons "a fair bit away from their atom, but they do not escape completely from their atom" (OpenStax, notes 4.2). So there is a field inside an insulator, not zero (notes 6.4). Breakdown: "The maximum electric field strength above which an insulating material begins to break down and conduct is called its dielectric strength" (OpenStax, notes 4.2), the point where "the molecules in an insulating material start to become ionized. When this happens, the material can conduct" (OpenStax 8.5, notes 4.2). Thicker insulation lowers the stress for the same voltage (computed from V ÷ d); no material's strength is given as a figure (gap below). Permittivity, inline: "the ratio of the electrical field in vacuum to the net electrical field in the material", and a dielectric gives "a larger capacitance" (OpenStax 8.5, notes 4.2): it is why a cable has Insulated systems lesson 3's capacitance to earth. Water is polar, giving "a relatively large dielectric constant of 80" (OpenStax, notes 4.2), which is why damp shows up in a test. Across the surface: on a coastal insulator, "This dusty crust will absorb moisture which will dissolve the salts ... and subsequently generate leakage currents" (Sediver, notes 4.2). Creepage distance, inline: "the shortest distance along the surface of the insulator between the conductive ends of the insulator" (Sediver, notes 4.2); ribs and sheds make it longer. "Surface Leakage Current ... is present because the surface of the insulation is contaminated with moisture or salts" (Megger, notes 4.2). Tracking and the comparative tracking index are named only (UNCONFIRMED, notes 4.2). Heat again, the other way from lesson 1: "Resistance drops markedly with an increase in temperature" (Megger, notes 4.2); "At 75-80° C. ... the resistance may be one-tenth of the value when cold" (eto-engineer, SECONDARY, notes 7.1). So readings are trended: "trends are more important than actual values" (eto-engineer, notes 7.1), and measured hot, "immediately after shut-down", when the reading is lowest (eto-engineer, notes 7.1). "Dust, moisture, oily or saline deposits ... on end windings and connections ... will result in low readings" (eto-engineer, notes 4.3), and after seawater "all salt deposits should first be washed out with plain water" (eto-engineer, notes 7.1). Last screen, the trade: thicker and cleaner holds more, but costs size and heat flow (Heat and fluids lesson 2: insulation is also a thermal resistance). |
| 3 | Insulation that ages: thermal classes and the 10-degree rule | Recall: a battery's life halves for every 8 °C; what does 16 °C do? (Batteries lesson 7: a quarter.) Ageing is slow: "Insulation life refers to not to a sudden, catastrophic failure ... but rather to a gradual aging and degradation", until it "cannot withstand the applied voltage" (Design World, notes 4.3). The usual end of life is "halved breakdown voltage" (ZVEI, SECONDARY, notes 4.3). The classes: "Class A, B, F, and H are standard insulation classes for induction and synchronous motors" (EPRI, notes 2.3); IEC 60085 gives each "a letter and a maximum service temperature" (SEG, SECONDARY, notes 2.3): A 105, E 120, B 130, F 155, H 180 °C (SEG, notes 2.3). The stack: "Thermal Class B: 40°C + 80 K + 10 K = 130°C", F "40°C + 105 K + 10 K", H "40°C + 125 K + 15 K = 180°C" (TU Darmstadt, notes 4.3). A rating, not a running temperature (ABB Tulsa, SECONDARY, notes 4.3). What the class temperature means: 50% of new breakdown voltage after 20,000 hours (ZVEI, notes 4.3), "a little over two years of continuous duty" (NETA, notes 4.3); the end point "depends on the measured property" (SEG, notes 4.3). The rule: Montsinger's, life falls 50% per 10 K, as "average of a large number of tested specimen" (TU Darmstadt, notes 4.3); TU's class F example, 100,000 hours at 155 °C and 50,000 at 165 °C (notes 4.3). It is Exponentials lesson 1's halving, and on a log scale it is a straight line (Exponentials lesson 7). Contested (decision above): one mechanism's activation energy (Electronics Cooling, notes 4.3); "recognized ... as a rough approximation" from its birth (notes 4.3); doubling by cooling "not always possible" (ZVEI, notes 4.3); other things fail first (NETA, notes 4.3). Worked: class F with a class B rise, 25 K margin (ABB Tulsa, notes 4.3), 2^2.5 = 5.66 (computed), "5.7 as an order of magnitude" (Focusensing, notes 4.3); NETA's one-class-lower design (notes 4.3). Partial discharge, inline: "a localized electrical discharge that only partially bridges the insulation" (IEC 60270, notes 4.3), needing "sufficiently high electrical field strength ... a start electron ... feedback mechanism" (ZVEI, notes 4.3), caused by "voids (cavities) ... ageing ... field inhomogeneities" (ZVEI, notes 4.3). As insulation ages its strength falls, "At worst ... as low as the PD inception voltage" (ZVEI, notes 4.3). "Partial discharges (PDs) are the first indication of insulation materials degradation" (IEEE review, notes 4.3). Where it matters: "Above 6 kV, a key factor ... is the presence of partial discharge"; at 6 kV and below, mostly short-term stress, mechanical failure or heat embrittlement (NETA, notes 4.3). Low voltage too, on a drive: reflected pulses with "steep rising edges (du/dt), which together can trigger partial discharges" (ZVEI, notes 4.3), and offshore salt with moisture (ZVEI, notes 4.3). Contested reading (Stone; BSI, notes 4.3). Ships trend IR "so that ... any downward trend immediately observed" (eto-engineer, notes 7.1). Last screen, the trade: "All good insulation systems are therefore compromises between thermal endurance and the other physical properties" (NETA, notes 4.3). |
| 4 | Cables: choosing the conductor, the insulation and the sheath | Recall: for the same fault I²t, does PVC or XLPE need the bigger cpc? (Design and verification lesson 7: S = √(I²t) ÷ k, k 115 against 143.) The layers, as a maker lists them: conductor "Plain or tinned copper", insulation "EPR/XLPE", screen, fire barrier, inner sheath, armour "SWA/STA/... Bronze Braid", outer sheath "LS0H/PVC/Rubber" (Prysmian offshore, notes 2.1). The conductor: IEC 60228 covers "solid, stranded and Milliken, copper, aluminium and aluminium alloy conductors ... and flexible copper conductors" (IEC, notes 2.5); a marine power cable uses class 2 copper up to 1 mm² and class 5 from 1.5 mm² (Prysmian, notes 4.4), stranded for "flexibility and small dimensions" (Prysmian, notes 2.1). Thermoplastic against thermoset, inline: PVC, PE and SHF1 are thermoplastic; XLPE, EPR and HEPR thermosetting (UPC paper, notes 4.4). Why it matters: polyethylene's "weak molecular bonds break when subjected to temperature above 70°C, causing the individual molecules to slide over one another" (Prysmian, notes 4.4); "cross- linking" turns it into "a thermally stable thermosetting compound" (Prysmian, notes 2.1); thermosets "tend to maintain their form", so they "can operate at higher temperatures" (Prysmian, notes 4.4). Limits: XLPE, EPR and HEPR 90 °C running, 250 °C short circuit (Prysmian marine, notes 2.1); "70 °C thermoplastic insulation which has a final temperature of 160 °C" (k = 115) against 250 °C (k = 143) (IET, notes 4.4). So the XLPE cpc can be 115 ÷ 143 = 0.80 of the PVC one's area (computed). EPR "provides greater flexibility to the cable" (Prysmian, notes 2.1). The 90 °C catch: Regulation 512.1.5, equipment "shall not be connected to conductors intended to operate at a temperature exceeding 70 °C at the equipment" unless the maker confirms (IET, notes 3.5), because of "deterioration of equipment or accessories caused by constant loads of long duration" (IET, notes 3.5), and IEC 61439 assemblies assume 70 °C outside (IET, notes 3.5). Fire, three questions. Flame retardant: SOLAS "requires shipboard cables to be at least flame retardant" (Actisense, SECONDARY, notes 4.4). Smoke and acid: "PVC is known to emit smoke and form hydrochloric acid" (Prysmian, notes 2.1); halogens with firefighting water form acids that "can damage or destroy critical structures, components and equipment" (UL, notes 4.4); "“Low-smoke” ... “Halogen-free” ... two separate and distinct aspects" (UL, notes 4.4); "LSZH doesn’t make a cable fireproof" (Actisense, notes 4.4). Fire resistant: the cable "must keep the lines integer (nor open, nor short circuit) during the fire. It is not the same thing as fire retardant" (Prysmian, notes 2.1); a mica tape layer (Prysmian, notes 4.4) and the IEC 60331-21 test (Prysmian, notes 2.1); "A cable can be LSZH without maintaining circuit integrity in a fire" (Actisense, notes 4.4). What a marine cable needs that a shore one may not: oil, UV, mechanical stress, low smoke and fire retardance, often "certification from DNV/GL or ABS" (Prysmian, notes 2.1); halogen-free set by class and vessel type, not by SOLAS for every ship (Actisense, notes 4.4); fire resistance "specified by consumer": "Fire pumps, emergency generators, steering gear ... emergency lighting" (cballast, SECONDARY, notes 7.4); construction and tests under IEC 60092-350 and -353 (IEC, notes 2.5). Last screen, the trade: XLPE runs hotter and survives more fault energy, but the 70 °C equipment rule still binds; halogen-free sheaths cut smoke and acid, but only a fire-resistant build keeps the circuit alive. |
| 5 | Magnetic and semiconductor materials | Recall: what shrinks eddy currents in a core? (Transformers lesson 2: thin laminations and silicon's higher resistivity.) Magnetic, by the loop: soft materials "magnetize and demagnetize easily", with "low coercivity, so that the hysteresis loop is narrow and the energy dissipated per cycle is small" (IEEE, notes 4.5); hard ones "resist demagnetization and retain a large remanent magnetization", with wide loops (IEEE, notes 4.5); "The iron stays magnetized" after the current goes (OpenStax 12.7, notes 4.5). Silicon steel, "2–4 wt% silicon", is "the dominant soft magnetic material in power transformers and rotating machines", and "its grain-oriented variants channel flux efficiently along rolling directions" (IEEE, notes 4.5). GOES, "cold-rolled steel containing 3% silicon", is "extensively used in transformer cores"; NOES serves generators and motors (MDPI, notes 4.5). Why the split: in a transformer the flux runs one way along the limb; in a machine it turns (the notes' reading, not quoted). Amorphous alloy: "core losses roughly three times lower than standard silicon steel" in distribution transformers, because "high electrical resistivity of the amorphous phase limits induced currents" (IEEE, notes 4.5). How loss divides is contested (decision above; PMC, MDPI, notes 4.5). Magnets and heat: "susceptibility to corrosion and a reduction of coercivity at elevated temperatures ... above roughly 150 °C" (IEEE, notes 4.5); which magnet family the line describes is checked at build. Semiconductor: the HN unit asks for "impact of doping, p-type and n-type semiconductor materials" (Pearson, SECONDARY, notes 3.3). A donor has "an extra electron" and gives n-type; an acceptor gives p-type, where "the primary carriers of charge (holes) are positive" (OpenStax Vol 3, notes 4.5). Doping adds carriers; it does not shrink the gap (notes 6.2). Heat frees more carriers, so a semiconductor's resistance falls as it warms, the opposite of lesson 1's copper (notes 6.2; the direction is quoted at build from OpenStax 9.3, gap below). That is why Electronics lesson 4's switch needed a heat sink. Wide bandgap, named only: silicon carbide and gallium nitride (UNCONFIRMED, notes 4.5). Last screen, the trade: a soft core wants a narrow loop and high resistivity, a magnet a wide loop that survives heat; a semiconductor wants enough carriers, and heat gives it more than you asked for. |
| 6 | Contacts, joints and corrosion | Recall: why does a lead-acid cell give about 2 V? (Batteries lesson 1: each plate has its own potential, and the gap is the voltage.) Contacts: "Arcs that form during closing cause localized melting ... that may cause the contacts to weld shut"; "Opening arcs tend to last longer and cause more erosion", until the contact "can no longer achieve low contact resistance when closed" (Deringer-Ney, notes 4.6). "Fine Silver is used due to its high conductivity, ~108 %IACS, and its resistance to oxidation in air compared to copper" (Deringer-Ney, notes 4.6). Metal oxides, "historically cadmium oxide but more recently tin oxide", give "significantly decreased tendency to weld and increased resistance to arc erosion", but "higher contact resistance" (Deringer-Ney, notes 4.6); Ag-SnO₂ is "an important cadmium-free alternative" (ScienceDirect, notes 4.6). The arc and chute are Switchboards lesson 2's, named only. Corrosion: two metals and an electrolyte are a cell, and the bolt shorts it: current flows "from the anodic or more active metal to the cathodic or more noble metal", so "the cathodic metal tends to be protected but the anodic metal may suffer significant corrosion" (Lysaght, notes 4.6). Three conditions: "The metal join must be wet with a conductive liquid. • There must be metal-to-metal contact. • The metals must have sufficiently different potentials" (ASSDA, notes 4.6); "Remove any one and the corrosion stops" (CUPAL, SECONDARY, notes 4.6). A dry potential difference "corrodes nothing" (CUPAL, notes 4.6). The sea: "galvanic effects are normally more severe near the coast", and drying films grow "more conductive" under a bolt or clamp (ASSDA, notes 4.6); "Bimetallic corrosion at sea-coast locations is usually more severe" (NPL, notes 4.6). Area: a small anode against a large cathode corrodes fast, so "aluminium fasteners in stainless steel are not acceptable" (ASSDA, notes 4.6). Copper to aluminium: "the 0.55 V copper-aluminium gap is almost four times the 0.15 V guidance for marine air" (CUPAL, SECONDARY, notes 7.3); aluminium is worst "in combination with copper and nickel alloys" in seawater (SINTEF, notes 4.6). How a termination fails: aluminium oxide is "an electrical insulator, and the joint's contact resistance rises"; it "takes up more volume than the metal ... which physically loosens bolted joints"; "The joint heats up, and the heat speeds up the corrosion: a self-sustaining cycle" (CUPAL, notes 4.6). Copper's oxide conducts (CDA, notes 2.2), so copper joints do not need inhibitor. "Antioxidant paste slows the reaction but does not remove the couple, and it needs re-inspection" (CUPAL, notes 4.6). The fixes, as NPL lists them: avoid small areas of the less noble metal, insulate the metals from each other, "Exclude electrolyte" (NPL, notes 4.6). Saline deposits on terminations also pull down IR (eto-engineer, notes 4.3), lesson 2 again. The last screens are a mixed set from the whole course. |

## 3. Can it be taught mostly visually, through interaction?
**Partly** (RUNBOOK section 0, item 3). Every lesson is a steps lesson of about 12 screens, SHOW then
DO, ending on two or three mixed puzzles. SHOW screens can carry a short paragraph where the idea
needs words, at most about 90 words: why atoms in the way slow electrons, why the electrons stay
home until breakdown, why a rule of thumb is not a law, why cross-links hold, why a wet joint is a
cell. Each lesson has one main picture you move with your finger, chosen because it shows the cause,
not just the answer. The research supports predicting first: the notes' reading of the misconception
studies is that predict-then-play fits every one of them, "ask for the answer first ... then let a
slider show it" (notes 6.5), and a guided inquiry tutorial on conductors and insulators gave large
gains (MDPI, notes 6.4). Every step has a `still` or `read` for the read-through and your Book.

- **Lesson 1, the hot conductor.** A strip of conductor drawn as rows of atoms with free electrons
  drifting left to right under a small push. A temperature slider from 20 °C to 90 °C, with 70 °C and
  90 °C marked. The atoms' shake grows; the electrons' paths get more broken; the resistance readout
  follows R20 × (1 + α(T − 20)) and a bar shows the percentage rise. A material switch, copper or
  aluminium, changes ρ and α. A cross-section slider beside it: drag the aluminium area until its
  resistance matches the copper, and it stops near 1.64 times. Second card: Heat and fluids lesson
  2's cable cross-section with the insulation limit as a red line. Drag the current; the copper
  settles where heat out equals heat in, but now the heat in grows with the copper's temperature, and
  a "hold R fixed" switch shows how far off the cold answer is. *Why:* the cause in OpenStax's
  sentence, atoms in the way (notes 4.1), is something you can see shaking. The aluminium slider
  makes 1.6 a thing you find (EpiSensor, notes 4.1). The second card joins it to what you know: the
  insulation's limit, not the copper, sets the current (Professional Electrician, notes 3.5). It
  catches "thicker wires have greater resistance" (notes 6.1) on the area slider.
- **Lesson 2, through and across.** Mode one, through: two plates with a slab between them, its
  atoms drawn as nuclei with electron clouds. Drag the voltage and the thickness; a stress readout in
  kV/mm. The clouds lean towards the positive plate, more as you push. A field arrow is drawn inside
  the slab, never zero. At the material's dielectric strength (an example value, labelled) the
  clouds tear, an avalanche runs plate to plate and the slab goes red. A material switch: air, a
  polymer, and a slab with water in it, showing the permittivity readout jump towards 80. Mode two,
  across: a bushing or terminal block seen from the side, with a creepage path drawn along its
  surface. Drag moisture and salt. A film forms, dots of leakage current creep along it, and a meter
  reads it. Add ribs and the path grows and the leak falls. A temperature slider lowers the IR
  readout, the opposite of lesson 1's copper. *Why:* OpenStax's "they do not escape completely from
  their atom" (notes 4.2) is the whole idea, and the stretched clouds show it; the inside field
  answers "the electric field inside insulators corresponded to zero" (notes 6.4). The across mode is
  the marine problem itself: salt and damp on a surface (Sediver, Megger, notes 4.2; eto-engineer,
  notes 7.1).
- **Lesson 3, the life clock.** A temperature scale with B, F and H marked, and the stack under each
  (40 °C + rise + hot spot). Drag the hot-spot temperature. A strength bar for the insulation, new at
  100%, falls as a running-hours scrubber moves; it hits the 50% end-of-life line sooner the hotter
  you run. Beside it, life against temperature on a log scale, relative to life at the class
  temperature: a straight line, halving each step. The step is a slider, set at 10 K, so you can see
  the rule is one choice of chemistry (8 K is the battery's, from Batteries lesson 7). The cooler side
  of the line is dashed with ZVEI's caution. A "void" switch puts a cavity in the insulation: as the
  strength bar falls to the inception line, the void starts to spark each half cycle and its edge
  darkens. A preset puts class F insulation under a class B rise and reads 25 K and ×5.7. *Why:* life
  is gradual loss of strength, not a sudden event (Design World; ZVEI, notes 4.3), and the falling
  bar shows that. The step slider and the dashed side are the contest made visible (Electronics
  Cooling; ZVEI; NETA, notes 4.3), against the rule taught as a law (notes 6.5). The log line is
  Exponentials lesson 7's.
- **Lesson 4, the cable in the heat.** A cable cross-section you build: pick a conductor (solid,
  class 2, class 5), an insulation (PVC, XLPE, EPR), mica tape on or off, a sheath (PVC or halogen
  free), armour on or off. Inside the insulation, its molecules are drawn as chains; XLPE and EPR
  show cross-links. A conductor temperature slider runs from 20 °C through 70 and 90 °C to the short
  circuit limits of 160 and 250 °C, then into a fire at 750 °C. Past 70 °C the PVC chains slide and
  the insulation sags towards the conductor in red; the XLPE holds until its 250 °C mark. A small
  lug at the end shows 512.1.5's 70 °C at the equipment. In the fire, three lights: flame spread,
  smoke and acid, circuit alive. Halogen-free changes the second light only; mica tape changes the
  third only. *Why:* Prysmian's chains that "slide over one another" and cross-linking (notes 4.4,
  2.1) are the cause of 70 against 90 °C, and you can watch them. Three separate lights take apart
  the misconception UL wrote a paper on (notes 4.4) and Prysmian's line that fire retardant is not fire
  resistant (notes 2.1).
- **Lesson 5, loop and lattice.** Mode one, magnetic: a B-H loop on axes. Drag its width
  (coercivity) and height (remanence); the shaded area is the loss per cycle, and a label slides
  from "soft" to "hard". Presets: grain-oriented silicon steel along and across its rolling
  direction, non-oriented silicon steel, amorphous alloy, a permanent magnet. A temperature slider on
  the magnet narrows its loop past about 150 °C. Mode two, semiconductor: a square lattice of silicon
  atoms. Tap to drop in a donor (one spare electron wanders off) or an acceptor (a hole appears).
  A temperature slider shakes free more pairs. A carrier count and a resistance readout move; a
  band-gap bar beside the lattice stays still whatever you do. *Why:* IEEE's soft and hard are loop
  shapes (notes 4.5), so the loop is the control. The still gap bar catches "doping decreases the
  band gap ... rather than increases the number of charge carriers" (notes 6.2), and the temperature
  slider, set against lesson 1's, catches "metals and semiconductors have the same temperature
  dependence" (notes 6.2).
- **Lesson 6, the wet joint.** A copper lug bolted to an aluminium busbar, in section. Three
  controls, one for each condition: wetness (dry, fresh rain, salt spray), contact (bolted, or an
  insulating washer), and the metal pair (Cu-Cu, Cu-tinned, Cu-Al, stainless-Al). An area slider
  sets how much of each metal the water touches. Corrosion current arrows run through the water from
  the less noble metal and back through the bolt, only when all three hold. Aluminium oxide grows as
  a pale layer, the bolt's grip readout falls, and a contact resistance and joint temperature climb
  together; past a point the loop runs on its own, in red. A "paste" switch slows the arrows but does
  not stop them. Second card, contacts: a contactor's contact pair opening and closing under load,
  with fine silver or silver-tin-oxide. Opening erodes the faces; closing can weld them; the contact
  resistance readout trades against the weld risk. *Why:* the three conditions are the cause (ASSDA;
  CUPAL, notes 4.6), so each is a control, and removing any one stops the arrows. The heat loop is
  CUPAL's "self-sustaining cycle" (notes 4.6). The paste switch shows "slows the reaction but does not
  remove the couple" (notes 4.6). The contacts card is Deringer-Ney's two arcs (notes 4.6).

## 4. What else
- **Benchmark (notes 1, 2).**
  - **Brilliant:** no materials course. Its Science path covers "Scientific Thinking * Circuits *
    Digital Circuits * Quantum Computing" (notes 1.1). Its Circuits course is 31 lessons on current,
    voltage, resistance and power for beginners (notes 1.2), and Electricity and Magnetism lists
    "Conductors" and "Capacitance" among its topics (notes 1.3). You have both from earlier courses.
    That no materials course exists on the full course list is UNCONFIRMED (notes 1.1). So there is
    no Brilliant order or size to match.
  - **The textbook:** Banerjee's Electrical and Electronics Engineering Materials: dielectrics in
    static and alternating fields, insulating materials, magnetic properties, conductivity of
    metals, semiconductors (SECONDARY, notes 1.5). The same areas as this course, in a slightly
    different order.
  - **OpenStax University Physics:** conductors and insulators, then capacitance with dielectrics,
    then resistivity, then magnetism, then semiconductors and doping in Volume 3 (notes 2.4, 4.5).
    The physics, without the "which material and why".
  - **The cable makers and standards:** Prysmian's catalogues order a cable as conductor,
    insulation, fire barrier, sheath, armour, each layer with its reason (notes 2.1); IEC 60228,
    60092-350 and -353 fix conductors and shipboard cables (notes 2.5); IEC 60085 sets thermal
    classes (via SEG and ZVEI, SECONDARY, notes 2.3, 2.5). Which IEC 60092 part carries which
    material is UNCONFIRMED beyond the catalogue wording (notes 2.5).

  What they lack that you need: the physics texts stop before the job, and the makers assume the
  physics. This course joins them, and adds the ageing and corrosion that decide how long plant
  lasts, which neither gives in one place.
- **His aim (notes 3).** You have no syllabus for the Navy courses ahead, so the course is planned
  against public standards and the marine syllabi, and where that is a guess it says so.
  - **STCW Table A-III/6** lists "Technology of electrical materials" in the electro-technical
    officer's knowledge column, between electrical drives and electro-hydraulic control (MCA MIN 654,
    notes 3.1). It gives no content under the line.
  - **MCA ETO oral syllabus (MSN 1860, Annex C):** "Technology of Electrical materials" in Topic 1
    (notes 3.2), with the stated aim that the candidate can "undertake the duties and
    responsibilities of an ETO (O) on board a seagoing ship" (notes 3.2). The working reading,
    "know why a material is used and what makes it fail", is my guess from the scope line (notes 3.2).
  - **Pearson HN Electrical and Electronic Principles (4019):** "the behaviour of the electron in
    different types of material", conductors and insulators among the fundamental quantities, and
    doping, p-type and n-type (SECONDARY, notes 3.3). Lessons 1, 2 and 5 sit just below it. A 2024 HN
    unit titled "electrical materials" was not seen (UNCONFIRMED, notes 3.2).
  - **Public apprenticeship standard, Maritime Electrical Fitter:** "K26 : understand the materials
    and properties used in the electrical area of the Maritime Industry" and "K3 : understanding the
    structure, properties and characteristics of common materials" (Skills England, notes 3.4). They
    say what, not how deep; the assessment plan mapping K26 to tasks is UNCONFIRMED (notes 3.4).
  - **My guess:** your Level 3 marine engineering course will meet these materials as parts of
    plant, a cable spec, a motor's class, a corroded joint, rather than as a topic. This course gives
    you the reasons behind each choice so any spec sheet reads as the same few trades. The depth is a
    guess, set by the HN unit and the MCA line (notes 3.2 to 3.4).
- **Starting point (notes 3.5, 5).** Nothing below is taught again; each is used with a one-line
  reminder.

  | Idea | Earlier lesson | Used here |
  |---|---|---|
  | R = ρL ÷ A, I²R, cable resistance per metre | Your trade; EAL Level 3 | Lesson 1 moves fast over them |
  | Table 52.1 limits, 70 and 90 °C columns, 512.1.5 | Your trade (BS 7671, notes 3.5) | Lessons 1 and 4 give the reason |
  | Rise = losses × thermal resistance; Ca, Ci | Heat and fluids 2 | Lesson 1's recall and second card |
  | Rating factors as heat not allowed for | Design and verification 3 | Lesson 1's last screen |
  | k²S², S = √(I²t) ÷ k | Design and verification 7 | Lesson 4's recall and the 0.80 |
  | A cold reading corrected to running temperature | Design and verification 9 | Lesson 1's temperature rule |
  | Cable layers; the cable as a capacitor | HV Subsea Cable Testing 1 | Lessons 2 and 4 |
  | IR, DAR, PI | HV Subsea Cable Testing 3 | Lessons 2 and 3 name them only |
  | Kilovolts per millimetre | HV Subsea Cable Testing 4 | Lesson 2's recall |
  | Capacitance to earth, 0.25 µF a kilometre | Insulated systems 3 | Lesson 2's permittivity |
  | B-H, hysteresis, eddy currents, laminations, silicon | Transformers 2 | Lesson 5's recall and start |
  | Holes, P-type, N-type, the junction | Electronics 1 | Lesson 5's semiconductor mode |
  | The switch's heat and its heat sink | Electronics 4 | Lesson 5's warm semiconductor |
  | Drive output pulses | Electronics 7 and 8 | Lesson 3's low-voltage PD |
  | Two plates, two potentials, about 2 V | Batteries 1 | Lesson 6's recall and the cell |
  | Life halved per 8 °C | Batteries 7 | Lesson 3's recall and step slider |
  | The arc and its chute | Switchboards 2 | Lesson 6's contacts card |
  | The contactor | Motor starting, control and protection 1 | Lesson 6's contacts card |
  | Brittle and ductile, fatigue | Mechanics and materials 3 | Lessons 1 and 6 |
  | Halving; a straight line on a log scale | Exponentials 1 and 7 | Lesson 3's life curve |
  | Per cent of a reference | Percentages | Lesson 1's IACS |

- **Where it is used (each cited before a lesson uses it).** Public, general equipment only; nothing
  about any naval vessel (notes 7).
  - **Conductors (1):** "Marine cable conductors are made with stranded annealed copper" (Prysmian,
    notes 2.1); aluminium "in long power lines, or in medium-voltage cables" (HELU, SECONDARY, notes
    4.1) and "large feeders" (EpiSensor, SECONDARY, notes 4.1); BS 7671 Table 52.1 (Professional
    Electrician, notes 3.5).
  - **Insulators (2):** coastal overhead-line insulators (Sediver, notes 4.2); IR measured and
    recorded on ships, hot after shut-down, salt washed off first (eto-engineer, SECONDARY, notes
    7.1); surface leakage in diagnostic testing above 1 kV (Megger, notes 4.2).
  - **Ageing (3):** motor insulation classes A, B, F, H (EPRI, notes 2.3); large machines designed one
    class below (NETA, notes 4.3); PD above 6 kV and on converter-fed motors (NETA; ZVEI, notes 4.3);
    IR trended on ships (eto-engineer, notes 7.1).
  - **Cables (4):** marine and offshore cable constructions (Prysmian, notes 2.1, 4.4); SOLAS flame
    retardance (Actisense, SECONDARY, notes 4.4); fire-resistant circuits by consumer (cballast,
    SECONDARY, notes 7.4); IEC 60092-353's 0.6/1 kV and 1.8/3 kV shipboard cables (IEC, notes 2.5);
    512.1.5 and IEC 61439 (IET, notes 3.5).
  - **Magnetic and semiconductor (5):** silicon steel in "power transformers and rotating machines"
    (IEEE, notes 4.5); GOES in transformer cores, NOES in generators and motors (MDPI, notes 4.5);
    amorphous cores in distribution transformers (IEEE, notes 4.5); doping in the HN unit (Pearson,
    SECONDARY, notes 3.3).
  - **Contacts and corrosion (6):** arcing contacts (Deringer-Ney, notes 4.6); Ag-SnO₂ in place of
    Ag-CdO (ScienceDirect, notes 4.6); galvanic corrosion at the coast (ASSDA; NPL, notes 4.6);
    aluminium in seawater (SINTEF, notes 4.6); copper-aluminium joints in marine air (CUPAL,
    SECONDARY, notes 7.3); saline deposits on cable terminations (eto-engineer, notes 4.3).
- **The mistakes to catch, each with a DO screen and its own hint.** Each is marked with how strong
  its source is.
  - **Lesson 1, thicker wire resists more:** "thicker wires have greater resistance than thinner ones
    of the same material" (middle-school study, notes 6.1). A young group, so it shows where the idea
    starts, not what you hold. A DO screen on the aluminium area slider: more area, more or less R?
  - **Lesson 1, conductors resist more than insulators:** "insulating materials have low resistance,
    while conductive materials have high resistance" (the same sixth-grade study, notes 6.1). Same
    caution. Folded into the opener as a quick check, not a full screen.
  - **Lesson 1, a hot conductor carries the same:** no source counts it; a check. A DO screen: the
    same cable at 70 °C, more or less heat per amp than cold?
  - **Lesson 2, the field inside an insulator is zero:** "the electric field inside insulators
    corresponded to zero" (IOP inquiry study, notes 6.4). A DO screen on the stretched clouds.
  - **Lesson 2, all resistance rises with temperature:** shown by Megger and eto-engineer (notes 4.2,
    7.1) against lesson 1's copper; the misconception's own quote is UNCONFIRMED (notes 6.3). A DO
    screen: a motor's IR read hot and cold; which is lower?
  - **Lesson 2, conductors and insulators are easy:** "Concepts involving conductors and insulators
    are challenging at all levels of instruction" (MDPI, notes 6.4). Not a single mistake; it is why
    each lesson 2 idea gets its own DO screen.
  - **Lesson 3, the 10-degree rule is a law:** of six references, "Four ... described how the rule is
    used while two described why it is incorrect" (Electronics Cooling, notes 6.5). The notes read it
    as the mistake an electrician is likeliest to hold already (notes 6.5). A DO screen: cool a motor
    10 K; is double the life promised?
  - **Lesson 3, the class is the running temperature:** "not the motors’ normal operating
    temperatures" (ABB Tulsa, SECONDARY, notes 4.3). A maker's caution. A DO screen: a class F motor
    reads 120 °C; is it overheating?
  - **Lesson 3, insulation fails suddenly:** "not to a sudden, catastrophic failure" (Design World,
    notes 4.3). A DO screen on the strength bar.
  - **Lesson 4, low smoke halogen free means fireproof:** "LSZH doesn’t make a cable fireproof"
    (Actisense, SECONDARY); UL's paper on the misconceptions (notes 4.4). A DO screen: a fire pump's
    supply; is an LSZH cable enough?
  - **Lesson 4, low smoke and halogen free are one property:** "two separate and distinct aspects"
    (UL, notes 4.4). A DO screen with two lights to set.
  - **Lesson 4, fire retardant is fire resistant:** "It is not the same thing as fire retardant"
    (Prysmian, notes 2.1). A DO screen pairs the two.
  - **Lesson 4, a 90 °C cable can run at 90 °C into any accessory:** Regulation 512.1.5 (IET, notes
    3.5). A standards rule. A DO screen: an XLPE cable sized on the 90 °C column into a 70 °C
    isolator.
  - **Lesson 5, doping shrinks the band gap:** "students believe that doping decreases the band gap
    ... rather than increases the number of charge carriers" (Jelovica via PMC, notes 6.2). A DO
    screen with the still gap bar.
  - **Lesson 5, metals and semiconductors go the same way with heat:** "Students think that metals
    and semiconductors have the same temperature dependence" (PMC, notes 6.2). A DO screen sets lesson
    1's copper beside the warm silicon.
  - **Lesson 5, a warmer semiconductor conducts better because electrons move faster:** the same
    paper's second error, "an increase in conductivity with increasing temperature is because
    electrons move faster" (PMC, notes 6.2). A DO screen: more carriers, or faster ones?
  - **Lesson 6, a potential difference alone corrodes:** "It exists in a perfectly dry joint, no
    current flows, and on its own it corrodes nothing" (CUPAL, SECONDARY, notes 4.6). A maker's
    caution. A DO screen: a dry Cu-Al joint in a heated cabinet.
  - **Lesson 6, paste fixes a Cu-Al joint:** "slows the reaction but does not remove the couple"
    (CUPAL, notes 4.6). A DO screen.
  - **Lesson 6, a small anode is fine if the pair is close:** "aluminium fasteners in stainless steel
    are not acceptable" (ASSDA, notes 4.6). An independent guide. A DO screen on the area slider.
  - **Not stated as common:** no source counts these, so they are taught as checks (look at the
    picture, put the answer back), not as cited mistakes.
    - The noble metal corrodes (it is protected, Lysaght, notes 4.6).
    - Silver contacts are always best (the oxide trade, Deringer-Ney, notes 4.6).
    - Aluminium is simply worse than copper.
    - A thicker insulation always runs cooler (it is also a thermal resistance, Heat and fluids 2).
    - A higher thermal class always means a hotter motor.
- **Contested points, taught as contested.**
  - The 10-degree rule (lesson 3; Montsinger, Electronics Cooling, ZVEI, NETA, notes 4.3, 6.5).
  - Partial discharge as cause or symptom, and no absolute limits (lesson 3; Stone, BSI, notes 4.3).
  - How core loss divides between hysteresis and eddy currents (lesson 5; PMC, MDPI, notes 4.5).
  - Whether silver-tin-oxide beats silver-cadmium-oxide for every duty (lesson 6; UNCONFIRMED, notes
    4.6). Not claimed either way.
- **Size and cost.** 6 lessons of about 12 screens on the agreed settings (CLAUDE.md).
  - AC circuits measured about 1.09M a lesson all in, and Transformers and Electronics were estimated
    at 1.1M to 1.3M. The pictures here are of the same kind (a moving lattice, a cross-section, a
    log curve, a loop), so I estimate about 1.1M to 1.3M a lesson.
  - That is about 6.6M to 7.8M for the course, plus about 0.3M for the plan. The research is done
    (169 quotes from 49 saved tool results).
  - The full process measured on Fractions lessons 4 to 8 was about 1.65M a lesson, about 9.9M for
    six.
  - Each build's real cost is reported to you.
- **Lesson 1 first.** Lesson 1 is built and checked before the others (about 1.2M, plus the plan).
  Because you approved the build, the rest follow without waiting for you to try it.
- **Left for later courses:** none. This is the folder's last course, so nothing is deferred. What
  is out is left out, or already taught:
  - **Already taught, named only:** insulation testing (HV Subsea Cable Testing), insulation
    monitoring (Insulated systems), cable sizing (Design and verification), the arc chute
    (Switchboards), the junction (Electronics), the B-H curve (Transformers), the cell (Batteries).
  - **Left out:** band theory beyond a picture; superconductors; PD measurement; core and magnet
    design formulas; hull cathodic protection; cable fault location (your C&G subsea qualification);
    process instrumentation, control loops and PLCs (turned down, 3 Nov).
- **Gaps to close at build time.** None blocks the build.
  - **Lesson 1:** HELU's "about 63 percent" against 61% IACS (notes 4.1): use 61% and drop 63 unless
    the build quotes which alloy it means. "about 30 percent lighter" is HELU's wording and is used as
    theirs, not recomputed: aluminium's density is not in the notes. The 19% model is computed and
    labelled a model.
  - **Lesson 2:** no material's dielectric strength or permittivity is quoted except water's 80
    (notes 4.2): use example values, labelled, or quote a public table. Tracking and the comparative
    tracking index have no quote (the notes' claim title goes beyond its quote, notes 4.2): name only,
    or quote a standards-body definition.
  - **Lesson 3:** the class definitions rest on SECONDARY pages (SEG, ZVEI, notes 2.3, 4.3) and TU
    Darmstadt's primary lecture notes; IEC 60085's own page was not reached (notes 2.5). The 20,000
    and 100,000 hour figures are both shown with what each means.
  - **Lesson 4:** the Prysmian fire guide's table columns are not labelled in the quote (notes 4.4):
    only the PVC 70/160 (IET) and XLPE 90/250 (Prysmian marine) pairs are used; PE's 70/200 and the
    110 °C column are left out, and so is the limiting oxygen index row. That "class 1" is solid is
    not quoted: the picture says "solid", and classes 2 and 5 carry the numbers. Why copper is tinned
    is not quoted: tinned is named, not explained.
  - **Lesson 5:** wide bandgap has no quote (UNCONFIRMED, notes 4.5); names only, or quote a public
    source first. That a semiconductor's resistance falls with heat is implied by the PMC paper
    (notes 6.2) and stated on the OpenStax 9.3 page (notes 6.3), but not in quotes.json: quote it
    from that page before a screen says it. Why NO steel suits machines is the notes' reading, and
    silicon steel's brittleness is not quoted: leave it out. Which magnets IEEE's 150 °C line means:
    check the saved page.
  - **Lesson 6:** the Cu-Al pages are a bimetal maker's (SECONDARY, notes 4.6, 7.3); ASSDA, NPL,
    Lysaght and SINTEF are independent and carry the rules. The 0.55 V and 0.15 V figures are CUPAL's
    and are labelled as theirs.
  - **Elsewhere:** Brilliant's full course list (notes 1.1), the diploma syllabi's order (notes 1.5),
    the IEC 60092 part for each material (notes 2.5), a 2024 HN materials unit (notes 3.2), the K26
    assessment mapping (notes 3.4), the EAL unit's wording on IR and cable ratings (notes 3.5) and the
    college handbook outcome (notes 3.3) are UNCONFIRMED. None changes a lesson.
  - **Nothing naval.** No naval or submarine source was used, and the SMQ books on your Drive were not
    read.
