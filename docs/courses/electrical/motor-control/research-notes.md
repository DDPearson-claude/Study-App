# Motor starting, control and protection: research notes

Researched 5 Dec 2026 for the Motor starting, control and protection course brief (the second course in the Electrical shelf's
Power and machines folder, after Motors; blurb "Contactor circuits, every way to start a motor, and the relays that protect it
from overload, a lost phase and a stall."). The brief itself is not written here; these notes are its evidence. Dan is an
electrician and a Royal Navy submariner on the electrical engineering path. Next year he does a Level 3 marine engineering
qualification (general engineering first, then submarine and nuclear propulsion). He asked for foundations that see him
through any new topic, not a remake of that course (CLAUDE.md). So every example here is from public general marine and
industrial sources; nothing is about how the Royal Navy or any boat does it, and nothing comes from his SMQ books.

Every finding has its source title, URL and the exact words, copied from a saved tool result by script (the quotes were not
retyped into this file). All of them are listed in `quotes.json` beside this file and were checked with
`node tools/eval/sources.mjs --quotes ... --tools ...` (`failed: 0`). The tool files are in `tools/`. Findings I could not
confirm are marked **UNCONFIRMED**; where only a non-original site said it, **SECONDARY**. My own readings are marked "My
reading" and are not quotes. Mirror and copy sites were avoided (a copy of Hughes and Drury's *Electric Motors and Drives* on
a PDF-sharing host was seen and not used). Test-server hosts are not accepted by the checker, so two Cummins/Stamford
generator-set guides that were read were dropped.

One thing about checking: the app's source checker sees only the top of each tool result (long results are cut, the first
three results keep most of their words). Several pages I read in full could not be quoted until I searched or fetched them
again narrowly, and a few never came through; those are listed in section 9 as UNCONFIRMED rather than quoted from memory.

Scope reminder from the task: Dan already has Motors (the induction motor, the DOL starter as a live circuit, the variable
speed drive), Reading drawings and schematics (control schematics), Electronics and power electronics (the thyristor and phase
control), Mechanics and materials (torque, inertia, run-up) and Heat and fluids (heating and cooling). Section 3.6 and
section 5 say what that leaves for this course. Process instrumentation, control loops and PLCs are left out (Dan turned down
Instrumentation and control on 3 Nov), and named only where a sentence needs them. Feeder breakers, discrimination and fault
levels belong to Switchboards, distribution and protection; motor testing and condition monitoring belong to Maintenance and
condition monitoring.

---


## 1. Benchmark: Brilliant's electricity courses, then the nearest public course on motor control

### 1.1 Brilliant's electricity courses still reachable
Brilliant's electricity courses are **Circuits** (31 lessons, 7 levels, 394 exercises) and **Electricity and Magnetism**
(9 lessons). I found no Brilliant course on motors, starters or motor control. That absence is **UNCONFIRMED**: I read the
two course pages and the search results for Brilliant, not the whole catalogue.

Circuits' lesson list in one line: Level 1 Circuits (Current Loops, Short Circuits, Choosing Bulbs, Splitting Current);
Level 2 Current; Level 3 Voltage; Level 4 Power and Resistance; Level 5 Circuit Analysis; Level 6 Comparing Power; Level 7
Analyzing Voltage; every level with a Level Review at the end of the first four. The lessons are bulbs and puzzles; the
page says it "assumes no prior knowledge". My reading: Brilliant stops well short of any machine, so it is a benchmark for
how to teach (predict, play, a small puzzle) and not for what to teach. Electricity and Magnetism is charge, fields, ions
and parallel plates, and its topics list ends on Faraday, Lorentz force, Gauss and Maxwell; no motors.

- **Brilliant's Circuits is 31 lessons and 394 exercises**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Explore the physics behind electricity. 31 Lessons 394 Exercises"
- **Brilliant Circuits levels 1 to 4: circuits, current, voltage, power and resistance**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Level 1 Circuits Current Loops Short Circuits Choosing Bulbs Splitting Current Level Review Level 2 Current The Path of Least Resistance Bulb Brightness Changing Current Different Bulbs Conserving Current Level Review Level 3 Voltage Voltage Measuring Voltage Voltage Around Paths Branched Voltage Level Review Level 4 Power and Resistance Power and Brightness Deducing Power Resistance Solving for Resistance Level Review Level 5"
- **Brilliant Circuits levels 5 to 7: analysis, comparing power, analyzing voltage**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Level 5 Circuit Analysis Predicting Current Controlling Current Combining Resistance Dividing Resistance Total Resistance Voltage and Resistance Level 6 Comparing Power Resistance and Brightness Relative Resistance Sharing Amps and Volts Parallel Volt Shares Power and Bulb Pairs Level 7 Analyzing Voltage Subtracting Volts Comparing Points Bulbs with Voltage"
- **Brilliant Circuits description: how electric circuits work, current, voltage, resistance, power**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Build an intuitive understanding of how electric circuits work, and the underlying concepts of current, voltage, resistance and power."
- **Brilliant Circuits assumes no prior knowledge**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "This course assumes no prior knowledge and teaches the key ideas needed to understand electricity and electric circuits, with some fun puzzles to solve along the way."
- **Brilliant Electricity and Magnetism is 9 lessons, charge and fields, no machines or motors**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "9 Lessons Unlocking Electricity The Sand Grain Analogy A Sticky Situation Net Charge Coulomb's Law What are Fields? Charges on a String Ions in Solution Parallel Charged Plates"
- **Brilliant Electricity and Magnetism topics covered end with Faraday, Lorentz force and Maxwell, not motors**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "Topics covered * Charge * Coulomb’s Law * Electric Fields * Conductors * Capacitance * Current * Hands-on Experiments * Kirchoff’s Circuit Rules * Ampere’s Law * Faraday’s Law * Lorentz Force Law * Magnetic Fields * Gauss’ Law * Maxwell’s Equations"

### 1.2 Where it sits in Brilliant's path
Two things I saw in search results but could not keep as checked quotes, so they are **UNCONFIRMED**: Brilliant's Scientific
Thinking page lists "Up next: Circuits", and Electricity and Magnetism names Classical Mechanics and Scientific Thinking as
prerequisites. A review site (SECONDARY, not kept) says Brilliant is renaming courses "topics", levels "units" and lessons
"concepts". My reading: in Brilliant's order, circuits come after a puzzle course on gears, moments and structures (which
Dan's Mechanics and materials covers) and before anything about machines. A motor starting course would sit after both in
Brilliant's world too.


### 1.3 The nearest public course on motor control (used as the benchmark)
No public interactive course on this ground turned up, so the benchmark is the manufacturer guides taken in the order they
teach. The three that read most like a course: Benshaw's white paper series *Get Your Motor Running* (Part 3, Motor Starting
Solutions), ABB's *Motor Starting Solutions* solution guide, and ABB's *Softstarter Handbook* (section 2.4). Benshaw's Part
3 contents ends: wye-delta starters, solid-state soft starter, variable frequency drives, then a comparison. Its earlier
sections (fundamentals, DOL or across-the-line, primary resistance, auto-transformer) I saw in a search excerpt only
(**UNCONFIRMED** as quotes). The order is the same in every guide: what the motor gives and what the load needs, then the
simplest starter, then each way to cut current, then the comparison that chooses.

Benchmark lesson list in one line (my reading, from Benshaw, ABB and the AAC chapter in section 2): the control circuit and
its contacts; interlocks and reversing; why starting current matters; DOL; star-delta; autotransformer and other reduced
voltage; soft starters; drives; then choosing between them. None of the guides teaches protection or braking in the same
run; those come from the overload and protection guides in 4.6 to 4.8.

- **Nearest public course: Benshaw's motor starting white paper sections in order**
  - Source: Get Your Motor Running: Motor Starting Solutions. https://electrical-helper-web.s3.us-east-1.amazonaws.com/Benshaw/VFD/GYMR-Part-3-Motor-Starting-Solutions-Benshaw-White-Paper-Final.pdf
  - Quote: "Wye-Delta Starters 10 Solid-State Soft Starter 11 Variable Frequency Drives 12 Comparing Starting and Control Methods 13"
- **ABB solution guide: DOL then star-delta then soft starter then drive, each with when to use**
  - Source: ABB Novolink brochure. https://library.e.abb.com/public/86d98d43ec394d63841658bf28be428c/1SFC100125C0346_en_A_Solution%20Guide_%20Motor%20Starting%20Solutions.pdf
  - Quote: "When to use a star-delta starter • When the load has a low to moderate inertia • When only a gradual acceleration is required during start-up • When DOL starting is not permitted by the utility • When current peaks are still acceptable • When a simple, reliable, and cost-effective starting method is needed"

---

## 2. Other courses' order for the same ground

### 2.1 All About Circuits, *Lessons in Electric Circuits* (Volume IV, Digital Circuits)
The textbook chapter order is relays first (Electromechanical Relays, chapter 5: relay construction, contactors, time-delay
relays, protective relays, solid-state relays), then Ladder Logic (chapter 6: ladder diagrams, digital logic functions,
permissive and interlock circuits, motor control circuits, fail-safe design, PLCs). Chapters 5 and 6 are what the first two
lessons of this course cover. The PLC page is the one thing to leave out (instrumentation and control).

- **AAC: the ladder diagram, rails and rungs**
  - Source: “Ladder” Diagrams | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/ladder-diagrams
  - Quote: "Ladder diagrams are specialized schematics commonly used to document industrial control logic systems. They are called “ladder” diagrams because they resemble a ladder, with two vertical rails (supply power) and as many “rungs” (horizontal lines) as there are control circuits to represent."
- **All About Circuits: Ladder Logic chapter pages in order (from the ladder diagrams page)**
  - Source: “Ladder” Diagrams | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/ladder-diagrams
  - Quote: "6 Ladder Logic Pages * “Ladder” Diagrams * Digital Logic Functions * Permissive and Interlock Circuits * Motor Control Circuits * Fail-safe Design * Programmable Logic Controllers (PLC)"
- **All About Circuits: chapter list of Volume IV Digital Circuits around the ladder logic chapter**
  - Source: “Ladder” Diagrams | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/ladder-diagrams
  - Quote: "4 Switches * 5 Electromechanical Relays * 6 Ladder Logic"

### 2.2 Iowa State, *Applied Industrial Electricity* (open textbook)
Chapter 10 is Motor Circuits and Control: 10.1 Motor Control Circuits (forward, reverse, seal-in, stop, a time delay so a
coasting fan is not reversed), then 10.2 Contactors. It teaches the control circuit first and the power gear second, the
reverse of how the manufacturer guides start.

- **Iowa State Applied Industrial Electricity: motor control then contactors as chapter sections**
  - Source: MOTOR CIRCUITS AND CONTROL – Applied Industrial Electricity. https://iastate.pressbooks.pub/electriccircuits/chapter/motor-circuit-and-control
  - Quote: "# 10.1 Motor Control Circuits The interlock contacts installed in the previous section’s motor control circuit work fine, but the motor will run only as long as each push button switch is held down. If we wanted to keep the motor running even after the operator takes his or her hand off the control switch(es), we could change the circuit in a couple of different ways: we could replace the push button switches"
- **Iowa State: a contactor is a large relay; overload heaters and overload contacts**
  - Source: MOTOR CIRCUITS AND CONTROL – Applied Industrial Electricity. https://iastate.pressbooks.pub/electriccircuits/chapter/motor-circuit-and-control
  - Quote: "A _contactor_ is a large relay, usually used to switch current to an electric motor or another high-power load. * Large electric motors can be protected from overcurrent damage through the use of _overload heaters_ and _overload contacts_ . If the series-connected heaters get too hot from excessive current, the normally-closed overload contact will open, de-energizing the contactor sending power to the motor."

### 2.3 WEG's soft-starter application guide
Its chapter 3 is "Command methods of induction motors": starting categories N, H and D (by torque against current), then DOL,
star-delta, series-parallel and the reduced-voltage autotransformer starter, with advantages and disadvantages tables. I read
it in full (it lists the star-delta disadvantages as torque down to about a third, six terminals, and a changeover peak "equivalent
to a direct on-line start" if 90% speed is not reached), but the saved copy of the page is cut, so those lines are
**UNCONFIRMED** as quotes. The motor categories N, H and D are a useful idea for a "what torque does the load need" screen.


### 2.4 ABB, Softstarter Handbook
Its contents run: Direct on line, Star-delta starter, Frequency converter, Softstarter, Comparison between different starting
methods, General about softstarters, Softstarter functionality, Torque control, Different applications. It opens with
motors (voltage, current, torque, load conditions) before any starter. The handbook also has an applications chapter by
load (centrifugal fan, pump, compressor, conveyor, crusher and mill) that gives recommended settings for each.

- **ABB Softstarter Handbook: torque formula and how starting torque differs by motor size**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "The starting torque for a motor differs sig- nificantly depending on the size of the mo- tor. A small motor, e.g. ≤ 30 kW, normally has a value of between 1.5 and 2.5 times the rated torque, and for a medium size motor, say up to 250 kW. A typical value is between 2 to 3 times the rated torque. Re- ally big motors have a tendency to have a very low starting torque, sometimes even lower than the rated torque. It is not pos- sible to start such a motor fully loaded, not even at DOL start. The rated torque of a motor can be calcu- lated using the following formula: Tn = 9550 x Pr nr Tn = Rated torque (Nm) Pr = Rated motor power (kW) nr = Rated motor speed (rpm)"
- **ABB Softstarter Handbook contents in order: DOL, star-delta, frequency converter, softstarter, comparison, functionality, torque control, applications**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "Direct on line (DOL) ... 13 Star-delta starter ... 14 Frequency converter ... 16 Softstarter ... 18 Comparision between different starting methods ... 20 General about softstarters ... 21 Softstarter functionality ... 22 Torque control ... 24 Different applications ... 26"

### 2.5 The standards as titled public descriptions (single values only)
IEC 60947-4-1 is the starter standard; it also defines the overload trip classes (4.6). IEC 60034-1 is the rating standard
for the motor itself. IEC 60034-12, starting performance of single-speed three-phase cage induction motors, I saw as a normative
reference in a preview page but could not keep as a quote (**UNCONFIRMED** as a quote; the title is also in IEC 60947-4-1's
reference list). IEC 60947-4-1 does not cover starters for DC motors, which matches leaving DC out here.

- **IEC 60947-4-1 title and scope: contactors and motor-starters up to 1 000 V AC**
  - Source: IEC 60947-4-1:2023 | IEC. https://webstore.iec.ch/en/publication/74487
  - Quote: "Low-voltage switchgear and controlgear - Part 4-1: Contactors and motor-starters - Electromechanical contactors and motor-starters CORRECTED VERSION 2026-03 IEC 60947-4-1:2023 is applicable to the following equipment: - electromechanical contactors and starters including motor protective switching devices (MPSD and IMPSD); - actuators of contactor relays; - contacts dedicated exclusively to the coil circuit of the contactor or the contactor relay; - dedicated accessories (e.g. dedicated wiring, dedicated latch accessory); intended to be connected to distribution circuits, motors circuits and other load circuits, the rated voltage of which does not exceed 1 000 V AC or 1 500 V DC."
- **IEC 60034-1 title: Rotating electrical machines, Rating and performance**
  - Source: IEC 60034-1:2026 | IEC. https://webstore.iec.ch/en/publication/89961
  - Quote: "Rotating electrical machines - Part 1: Rating and performance"

---

## 3. What a marine electrical engineer actually uses of this topic

### 3.1 STCW Code Table A-III/6 (electro-technical officer)
No line of the table says "motor starter". The ground is reached through four lines: electrical machines theory and electrical
drives (knowledge), maintenance and repair of "electric motors" and switchboards, "function and performance tests" of protective
devices, and "the interpretation of electrical and electronic diagrams". The table itself (the edumaritime copy of the IMO text) is
laid out in columns that interleave in a text copy, so the cleaner repeat of the same words is in a Hong Kong Marine Department
training annex, quoted here. The "Electro-technology and electrical machines theory" line is in the edumaritime copy and "Electrical drives" is in the Hong Kong annex (2.1.8) and in MSN 1860 (3.2).

- **STCW A-III/6: electrical drives and electrical power distribution boards and equipment are listed knowledge**
  - Source: STCW Code - Table A-III/6. https://www.edumaritime.net/images/docs/stcw-table-a-iii-6.pdf
  - Quote: "Electro-technology and electrical machines theory Fundamentals of electronics and power electronics Electrical power distribution boards and electrical equipment"
- **STCW: function and performance tests of monitoring systems, automatic control devices and protective devices**
  - Source: MSIN6-2020-Annex 3. https://www.mardep.gov.hk/filemanager/en/share/msnote/pdf/msin2006anx3.pdf
  - Quote: "3.1.5 Function and performance tests of the following equipment and their configuration: .1 monitoring systems .2 automatic control devices .3 protective devices"
- **STCW A-III/6: detection of electric malfunction, location of faults and measures to prevent damage**
  - Source: MSIN6-2020-Annex 3. https://www.mardep.gov.hk/filemanager/en/share/msnote/pdf/msin2006anx3.pdf
  - Quote: "3.1.3 Detection of electric malfunction, location of faults and measures to prevent damage"

### 3.2 The MCA electro-technical officer syllabus (MSN 1860 and MIN 654)
MSN 1860 (2015 text) is the oral-exam syllabus that tells a candidate to know "Motor (including types and various starting
methods)" with protection devices, and electrical drives. The newer MIN 654 (Amendment 1, 2026) oral syllabus for engineer and
electro-technical officers says it more plainly: "Electrical motors including staring methodologies like DOL, star and delta
etc." (sic) and "sequential control circuits and associated system devices". Both are Merchant Navy officer syllabi; they show
what a marine electrical person is expected to be able to talk through, which is a fair picture of the ground, not a syllabus
Dan has to sit.

- **MSN 1860: motor starting methods and protection devices named in the ETO oral syllabus**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Electrical machines theory (construction, working principle and protection devices for Generator, Motor (including types and various starting methods) and Transformer);"
- **MSN 1860: electrical drives including converters and switching circuits**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Electrical drives (including control unit and power modulator - converters (ac to dc, ac regulators, choppers or dc-dc converters, inverters, cycloconverters), variable impedance and switching circuits);"
- **MCA oral exam syllabus (Amendment 1, April 2026): electrical motors including starting methodologies, sequential control circuits**
  - Source: M Notice Template - MSF 5011 - GOV.UK. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "c. electrical motors including starting methodologies d. high-voltage installations operational e. sequential control circuits and associated system devices"
- **MCA oral exam syllabus: motors including starting methodologies like DOL, star and delta**
  - Source: M Notice Template - MSF 5011 - GOV.UK. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Electrical motors including staring methodologies like DOL, star and delta etc."

### 3.3 Pearson BTEC Higher Nationals, Electrical and Electronic Engineering (2024 suite)
Unit 4021 Electrical Machines (level 4, 15 credits) has a learning outcome on the starting methods of induction machines, and
the content line reads Direct On-Line, Star/Delta and Variable Frequency Drives, then "Protection devices" (I saw those
content lines in a search excerpt but could not keep them as a quote: **UNCONFIRMED** as a quote; the learning outcome is quoted
below). Unit 5010 Further Electrical Machines and Drives (level 5) is in the 2024 suite; its descriptor, in the earlier
2020 text and on a reseller page, lists "starting and braking" among its topics (**SECONDARY**, not kept as a quote). Unit 5011
is Industrial Power, Electronics and Storage. My reading: HNC level asks for DOL, star-delta and VFD starting and a mention of
protection; this course goes past that on soft starters, braking and protection relays, and that is the right "beyond".

- **Pearson HN Unit 4021: LO2 explores the operation and starting methods of induction machines**
  - Source: Unit 4021: Electrical Machines. https://unicourse.org/wp-content/uploads/2020/04/Electrical-Machines.pdf
  - Quote: "LO2 Explore the operation and the various starting methods of induction machines"
- **Pearson 2024 suite lists Unit 5010 Further Electrical Machines and Drives and Unit 5011 Industrial Power, Electronics and Storage**
  - Source: Unit Descriptors for the Pearson BTEC Higher Nationals Engineering Suite (2024). https://qualifications.pearson.com/content/dam/pdf/BTEC-Higher-Nationals/engineering-for-england/2024/unitdescriptors/btec-hncd-unit-descriptor-engineering-suite-2024.pdf
  - Quote: "Unit 5010: Further Electrical Machines and Drives 908 Unit 5011: Industrial Power, Electronics and Storage 916"

### 3.4 Apprenticeship standards: maritime electrical fitter and engineering technician
The Level 3 Maritime electrical fitter standard (ST1403, replacing option 5 of the engineering technician standard ST0457,
retired 25 April 2025) covers "electrical and data systems on maritime vessels", ships and submarines, "propulsion machinery ...
reactor and auxiliary systems ... power generation and distribution". Its knowledge lines are general (K22 to K26). My reading:
no line names starters or overloads, so this standard backs "foundations that see him through" rather than a syllabus to
cover. The maintenance and fault-finding duties are where a starter fault would live.

- **Maritime electrical fitter (ST1403): occupation summary, ships and submarines, propulsion, auxiliary, power distribution**
  - Source: Standard in development L3: Maritime electrical fitter. https://skillsengland.education.gov.uk/media/o5npn24d/st1403-maritime-electrical-fitter-l3-standard.pdf
  - Quote: "The broad purpose of the occupation is to work from engineering drawings, data and documentation in order to undertake the manufacture, installation, testing, fault diagnosis, maintenance, overhaul and removal of electrical and data systems on maritime vessels. This could cover propulsion machinery, weapons, sensors, reactor and auxiliary systems (such as water, air conditioning, electronic equipment including programmable logic controllers, power generation and distribution)."
- **Maritime electrical fitter occupational standard OCC0457F: K23 maritime electrical/electronic engineering technology and principles**
  - Source: Engineering technician - Maritime Electrical Fitter / Skills England. https://skillsengland.education.gov.uk/occupations/OCC0457F
  - Quote: "K23 : understand maritime electrical/electronic engineering technology and principles in the design, equipment build, operation and maintenance of maritime vessels."
- **Maritime electrical fitter OCC0457F: K25 electrical, electromechanical and fluid power equipment on vessels**
  - Source: Engineering technician - Maritime Electrical Fitter / Skills England. https://skillsengland.education.gov.uk/occupations/OCC0457F
  - Quote: "K25 : understand the practical and theoretical requirements of maritime electrical, electronic, mechanical, electromechanical, fibre-optics, fluid power equipment and systems used on board vessels."
- **Maritime electrical fitter OCC0457F K22: the maths used in a maritime electrical setting**
  - Source: Engineering technician - Maritime Electrical Fitter / Skills England. https://skillsengland.education.gov.uk/occupations/OCC0457F
  - Quote: "K22 : understand the specific mathematical techniques, formula and calculation in a maritime electrical/electronic environment"
- **Maritime electrical fitter OCC0457F K24: select and use tools and test equipment**
  - Source: Engineering technician - Maritime Electrical Fitter / Skills England. https://skillsengland.education.gov.uk/occupations/OCC0457F
  - Quote: "K24 : understand how to correctly select and use hand, electrical, mechanical tools and test equipment used in the Maritime Industry."

### 3.5 Dan's NVQ Level 3 Electrical Installation, and what he already has
Dan's EAL Level 3 qualification: its unit list (electrical science and principles, installation craft, inspection, testing,
commissioning, fault diagnosis) I could see, but I could not confirm any unit line that names motor control, so what the EAL
awards say about starters is **UNCONFIRMED**. The City & Guilds 2357 Level 3 NVQ (a sister qualification, **SECONDARY** for Dan)
does name it: describe the operating principles, limitations and applications of motor control: DOL, star-delta, rotor-resistance,
soft-start and variable frequency. My reading: at NVQ level Dan can name and describe the starters; this course adds why each
current and torque figure is what it is, how to choose, how the protection is set and how to find the fault.

- **City & Guilds 2357 NVQ L3 outcome 8: describe operating principles, limitations and applications of motor control (DOL, star-delta, rotor-resistance, soft-start, variable frequency)**
  - Source: City & Guilds Level 3 NVQ Diplomas in Electrotechnical Technology (2357). https://www.cityandguilds.com/-/media/productdocuments/building_services_engineering/electrical_installation/2357/level_3/centre_documents/2357_l3_nvq_diplomas_electrotechnical_technology_handbook_v6-2-pdf.pdf
  - Quote: "Outcome 8 Understand the operating principles and applications of DC machines and AC motors Assessment Criteria The learner can: 1. State the basic types, applications and describe the operating principles of DC machines 2. Describe the operating principles of: • single phase AC motors (capacitor start, induction start, universal) • three phase AC motors (squirrel cage; wound-rotor) • inverter motor/variable frequency drive • synchronous motors 3. Dtate the basic types, applications and limitations of: • single phase AC motors (capacitor start, induction start, universal) • three phase AC motors (squirrel cage; wound-rotor) • inverter motor/variable frequency drive • synchronous motors 4. describe the operating principles, limitations and applications of motor control Range DC machines: • Series • Shunt • Compound Motor control: • Direct-online • Star-Delta • Rotor-resistance • Soft-start • Variable frequency"

### 3.6 What the built courses already give (my reading, from the repo, not quotes)
From `docs/courses/electrical/motors/brief.md`: lesson 2 is the DOL starter as Dan's own sheet, live (isolator, start, stop,
overload trip, supply loss, watching coil, latch and contacts); lesson 3 is the variable speed drive; star-delta starting is
one screen inside the DOL lesson; soft starters are "one line at most". From
`docs/courses/engineering/reading-drawings/brief.md`: lesson 3 reads control schematics (coils, contacts, cross-references) and
a worked drawing already shows two pumps interlocked through a normally closed auxiliary contact. From
`docs/courses/electrical/electronics/brief.md`: lesson 5 is the thyristor and phase control, built with the DOL starting
current as its recall. From Mechanics and materials lesson 6: rotation, torque, inertia and run-up. From Heat and fluids
lessons 1 and 2: heating and how heat moves. So the control-circuit lessons here must not re-teach the seal-in contact, the
normally closed stop or the overload contact; they start at what those sheets leave out (two-wire against three-wire control,
more than one station, forward and reverse, sequence, fail-safe wiring). The star-delta lesson here is the full treatment
the Motors course left at one screen.


---

## 4. The scope to cover, and what research says about each part

### 4.1 The control circuit: contactors, start and stop, the hold-in contact, local and remote stations
What is well sourced: how the hold-in (seal-in) contact latches, why the stop is a normally closed contact in series, why a
normally closed stop fails safe (a cut wire stops the motor), and the difference between three-wire and two-wire control. The
Schneider FAQ adds the part Dan's DOL sheet does not have: three-wire control drops out after a supply or control interruption
and will not restart until a new start signal, whereas two-wire control restarts when power returns; the emergency stop sits
upstream of the overload. **Not found**: a source on local and remote stations (the rule that start buttons go in parallel and
stop buttons in series is implied by the three-wire pictures, but I have no quote that says it for several stations, so that is
**UNCONFIRMED**). A "control stop is not an emergency stop" line and the Red Seal fault-finding page (welded start button and
welded seal-in contact give the same voltage readings) were seen and not kept as quotes (**UNCONFIRMED**).

- **AAC: seal-in contacts are the same idea as latch**
  - Source: Motor Control Circuits | Ladder Logic | Electronics Textbook. http://www.allaboutcircuits.com/textbook/digital/chpt-6/motor-control-circuits
  - Quote: "When the “Forward” pushbutton is actuated, M 1 will energize, closing the normally-open auxiliary contact in parallel with that switch. When the pushbutton is released, the closed M 1 auxiliary contact will maintain current to the coil of M 1 , thus latching the “Forward” circuit in the “on” state."
- **AAC: stop switch is normally closed and unlatches the circuit**
  - Source: Motor Control Circuits | Ladder Logic | Electronics Textbook. http://www.allaboutcircuits.com/textbook/digital/chpt-6/motor-control-circuits
  - Quote: "Now, if either forward or reverse circuits are latched, they may be “unlatched” by momentarily pressing the “Stop” pushbutton, which will open either forward or reverse circuit, de-energizing the energized contactor, and returning the seal-in contact to its normal (open) state."
- **AAC: how a PLC replaced the relay logic and the same seal-in idea**
  - Source: Programmable Logic Controllers (PLC) | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/programmable-logic-controllers-plc
  - Quote: "The purpose of a PLC was to directly replace electromechanical relays as logic elements, substituting instead a solid-state digital computer with a stored program, able to emulate the interconnection of many relays to perform certain logical tasks."
- **Schneider: three-wire control drops out after a supply interruption and needs a fresh start**
  - Source: How do I operate a star delta starter with 2 wire control? | Schneider Electric UK. https://www.se.com/uk/en/faqs/FA147367/
  - Quote: "3 Wire control achieves this automatically as the latching contactor will drop out after a supply or control interruption and will not restart until another start signal is given."
- **Schneider: two-wire control restarts when power returns**
  - Source: How do I operate a star delta starter with 2 wire control? | Schneider Electric UK. https://www.se.com/uk/en/faqs/FA147367/
  - Quote: "With two wire control the machine will restart immediately when power is restored unless the control signal has first been removed."
- **Why the stop is normally closed: a cut wire stops the motor**
  - Source: Motor Starter Ladder Logic: Seal-In, N.C. Stop, Warning Horn. https://accautomation.ca/motor-starter-ladder-logic-seal-in-warning-horn
  - Quote: "An N.C. stop reads a broken wire the same as a pressed button, so the failure stops the motor."
- **Schneider: three-wire control, a pulse brings in a contactor that latches itself; the stop is a normally closed contact in series**
  - Source: How do I operate a star delta starter with 2 wire control? | Schneider Electric UK. https://www.se.com/uk/en/faqs/FA147367/
  - Quote: "This is a method by which a pulse of control voltage is applied, usually through a momentary pushbutton or spring return selector etc, to the control circuit. The pulse will bring in a contactor or relay which will electrically latch through one of it's own normally open contacts to hold itself in once the start button is released and the pulse removed. The stop button is usually a normally closed contact in series with the supply to the start button and coil of the latching relay, so that when pressed the contact will open, break the supply to the coil and the relay/contactor will drop out, and remain out, until the start device is again operated."
- **Schneider: three-wire control drops out after a supply or control interruption and needs a fresh start signal**
  - Source: How do I operate a star delta starter with 2 wire control? | Schneider Electric UK. https://www.se.com/uk/en/faqs/FA147367/
  - Quote: "it is necessary to prevent unexpected re-starts after an overload reset, power resumption after a power cut, emergency stop reset etc. 3 Wire control achieves this automatically as the latching contactor will drop out after a supply or control interruption and will not restart until another start signal is given."
- **Schneider: two-wire control is a plain on/off switch**
  - Source: How do I operate a star delta starter with 2 wire control? | Schneider Electric UK. https://www.se.com/uk/en/faqs/FA147367/
  - Quote: "Two wire control is much simpler, a straightforward on/off switch will do the job. Applying power to the control circuit starts the motor, removing the control voltage stops it."
- **Schneider: any emergency stop must be upstream of the overload so the control circuit drops out and needs a Start to reset**
  - Source: How do I operate a star delta starter with 2 wire control? | Schneider Electric UK. https://www.se.com/uk/en/faqs/FA147367/
  - Quote: "Any emergency stop application must be upstream of the overload to ensure that in the event of an emergency stop the control circuit will be de-energised requiring a “Start” signal to reset the control supply."

### 4.2 Interlocks and reversing: electrical and mechanical interlocks, sequence starting, failing safe
Well sourced. AAC's reversing example shows exactly why: forward and reverse contactors on one motor would short two phases if
both closed; the cure is a normally closed auxiliary contact of each in the other's coil circuit, and some contactors add a
mechanical lever interlock. ABB's star-delta note says the electrical interlock between star and delta is "mandatory", and another
maker adds mirror (normally closed) contacts as well as a mechanical interlock. AAC separates **permissive** contacts
(conditions that must be met before a start) from **interlocks** (two incompatible actions). The fail-safe rule: the commonest
failure is an open circuit, so design so an open circuit leaves the safest state. Iowa State shows the time-delay interlock
that stops a reversal while a heavy fan is still coasting forward. Sequence starting is in the star-delta timer; the generic
sequence-control wording is in the MCA syllabus (3.2).

- **AAC: interlocking with normally-closed auxiliary contacts, one contactor locks out the other**
  - Source: Permissive and Interlock Circuits | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/permissive-interlock-circuits
  - Quote: "This is called _interlocking_ , and it is accomplished through the use of auxiliary contacts on each contactor, as such: The energization of one contactor prevents the energization of the other. Now, when M ₁ is energized, the normally-closed auxiliary contact on the second rung will be open, thus preventing M ₂ from being energized, even if the “Reverse” pushbutton is actuated."
- **AAC: mechanical interlock as a lever joining the armatures**
  - Source: Permissive and Interlock Circuits | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/permissive-interlock-circuits
  - Quote: "Some contactors come equipped with the option of a _mechanical_ interlock: a lever joining the armatures of two contactors together so that they are physically prevented from simultaneous closure."
- **AAC: interlocks versus permissives defined**
  - Source: Permissive and Interlock Circuits | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/permissive-interlock-circuits
  - Quote: "Switch contacts designed to prevent a control system from taking two incompatible actions at once (such as powering an electric motor forward and backward simultaneously) are called _interlocks_ ."
- **AAC fail-safe: default to the safest mode on an open circuit**
  - Source: Fail-safe Design | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/fail-safe-design
  - Quote: "The most common type of wiring and component failure is an “open” circuit, or broken connection. Therefore, a fail-safe system should be designed to default to its safest mode of operation in the case of an open circuit."
- **Iowa State: time delay stops a premature reversal while a heavy fan still coasts**
  - Source: MOTOR CIRCUITS AND CONTROL – Applied Industrial Electricity. https://iastate.pressbooks.pub/electriccircuits/chapter/motor-circuit-and-control
  - Quote: "If the fan was still coasting forward and the “Reverse” pushbutton was pressed, the motor would struggle to overcome that inertia of the large fan as it tried to begin turning in reverse, drawing excessive current and potentially reducing the life of the motor, drive mechanisms, and fan."
- **Star and delta contactors are interlocked so they cannot be on together**
  - Source: Star-Delta Starter Explained, With Wiring (Video). https://edwartens.com/blog/star-delta-starter-explained-video
  - Quote: "Interlock star and delta. A normally closed auxiliary contact of each contactor goes in series with the other's coil, so star and delta can never be on together. Many manufacturers also offer a mechanical interlock between the two."
- **ABB reversing note: a second contactor is added to a DOL starter**
  - Source: ABB Novolink brochure. https://library.e.abb.com/public/86d98d43ec394d63841658bf28be428c/1SFC100125C0346_en_A_Solution%20Guide_%20Motor%20Starting%20Solutions.pdf
  - Quote: "For applications that require to reverse the direction of the motor (e. g. conveyor systems that require to change the direction of material flow) a second contactor must be added to the DOL starter."
- **ABB main catalogue: an electrical interlock between star and delta is mandatory**
  - Source: Motor protection and control Manual motor starters, A9 ... A300 contactors and overload relays. https://library.e.abb.com/public/1fdbe69d541a4dfaafbf24245dc1e9da/1SBC100179C0201_Main_Catalog_Motor_protection_and_control.pdf
  - Quote: "Note: An electrical interlock between star and delta is mandatory such as VE 5 or through auxiliary contacts."
- **AAC: pressing both reversing buttons shorts phase A to phase B**
  - Source: Permissive and Interlock Circuits | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/permissive-interlock-circuits
  - Quote: "If someone were to do that, phases A and B would be short-circuited together by virtue of the fact that contactor M ₁ sends phases A and B straight to the motor and contactor M ₂ reverses them; phase A would be shorted to phase B and vice versa."

### 4.3 Why starting current matters: locked-rotor current, voltage dip, the torque the load needs
Typical values differ by source and motor, so teach them as ranges with a rule, not as one number: starting current "six to
eight times" rated (ABB, Marine Electrical Practice 6 to 7, as high as 8; Benshaw about 6, above 9 not uncommon; Kohler
six times). Torque at standstill for a small motor is about 1.5 to 2.5 times rated, medium 2 to 3, and "really big motors" can be
below rated. The dip: current in a weak supply (a generator, a ship) drops the voltage, and because starting kVA falls as the
square of the voltage, a 30% dip cuts the kVA about half (Kohler); on a ship's board a large motor on an already loaded system
"might cause a momentary dip in voltage resulting in disturbances to other services", and a 2021 paper simulating a real ship's
power system found voltage collapse possible when a high-power motor starts direct on load. The load side: the starting
current is fixed by the motor and voltage, the load decides how long it lasts (Benshaw; the quote was cut in the saved copy,
so that sentence is **UNCONFIRMED** as a quote). Use Mechanics and materials lesson 6 (torque, inertia, run-up).
**Contested or varying**: the connection transient peak can be about 2.5 times the steady starting current (ABB Motor Guide, a
search excerpt that was cut, so **UNCONFIRMED** as a quote).

- **Kohler: starting current is typically six times rated, high until about 75 percent speed**
  - Source: Sizing Generators for Motor Starting: A Practical Guide to Understanding How Motor-Starting Loads Affect Generator Performance. https://resources.kohler.com/power/kohler/industrial/pdf/Sizing_Generators_for_Motor_Starting_WP.pdf
  - Quote: "Starting current is typically six times a motor’s rated full-load current, and this inrush current stays high until the motor reaches about 75 percent of rated speed."
- **Kohler: utility is a stiff source, a generator gives a large dip that can stop the motor reaching speed**
  - Source: Sizing Generators for Motor Starting: A Practical Guide to Understanding How Motor-Starting Loads Affect Generator Performance. https://resources.kohler.com/power/kohler/industrial/pdf/Sizing_Generators_for_Motor_Starting_WP.pdf
  - Quote: "When a motor is started on normal utility power, the high inrush current will cause only a small voltage dip because the utility is a more robust voltage source. However, when a motor is started on generator power, the high inrush currents (measured in kilovolt-amperes or KVAs) can result in a large voltage dip that can inhibit the motor from reaching its operating speed."
- **Kohler: voltage dip reduces starting kVA as the square**
  - Source: Sizing Generators for Motor Starting: A Practical Guide to Understanding How Motor-Starting Loads Affect Generator Performance. https://resources.kohler.com/power/kohler/industrial/pdf/Sizing_Generators_for_Motor_Starting_WP.pdf
  - Quote: "When the voltage drops, inrush current is also proportionally reduced so that starting kVA is reduced as the square of the voltage dip. A 30 percent voltage dip reduces starting kVA by about 50 percent"
- **Benshaw: locked-rotor current is about 6 times FLC, voltage drop depends on supply impedance**
  - Source: Starting Motors on Generator Sets. https://www.esrcommerce.com/customer/docs/resources/Benshaw-White-Paper-Starting-Motors-on-GenSets_EN.pdf
  - Quote: "Typically, a motor’s locked rotor current (LRC) will be around 6 x Full Load Current (FLC), but levels above 9 x FLC are not uncommon. The effect of this high start current is twofold. First, it will cause a voltage drop in the supply, the magnitude of which is dependent upon the supply impedance."
- **Marine Electrical Practice: DOL starting current 6 to 7 times full load, a momentary voltage dip on an already loaded system**
  - Source: Marine Electrical, Practice [PDF] [3vmjghkekobg]. https://vdoc.pub/documents/marine-electrical-practice-3vmjghkekobg
  - Quote: "the initial starting current when switched direct-on-line (d.o.l. starting) is between six and seven times full load current, but it can be as high as eight times. It will be appreciated that if the motor is large in relation to the rating of the generators the starting of such a motor on an already loaded system might cause a momentary dip in voltage resulting in disturbances to other services."
- **Marine Electrical Practice: star-delta or auto-transformer reduce starting current; starting ratio depends on poles**
  - Source: Marine Electrical, Practice [PDF] [3vmjghkekobg]. https://vdoc.pub/documents/marine-electrical-practice-3vmjghkekobg
  - Quote: "The starting current can be reduced by using a star-delta type of starter or by using the auto-transformer method. It must be observed however that the starting characteristics vary considerably according to the number of poles."
- **Shipboard power system paper: voltage collapse possible when a high power motor starts direct on load**
  - Source: Identifying weaknesses in AC shipboard power systems operation during motor starts and reacceleration - ScienceDirect. https://www.sciencedirect.com/science/article/pii/S0378779621003096
  - Quote: "It is found from the simulations that voltage collapse is possible when individual high power rated motors start directly-on-load."
- **Shipboard paper: sequential starts and reacceleration give severe voltage drops and overcurrents**
  - Source: Identifying weaknesses in AC shipboard power systems operation during motor starts and reacceleration - ScienceDirect. https://www.sciencedirect.com/science/article/pii/S0378779621003096
  - Quote: "Considerable voltage dips and overcurrents came out during the simulation of sequential motor starts and reacceleration, even if different motor starting methods are assumed instead of direct-on-line motor starts."
- **ABB handbook: small motors 1.5 to 2.5 times rated torque at start; very big motors can be below rated**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "A small motor, e.g. ≤ 30 kW, normally has a value of between 1.5 and 2.5 times the rated torque, and for a medium size motor, say up to 250 kW. A typical value is between 2 to 3 times the rated torque. Re- ally big motors have a tendency to have a very low starting torque, sometimes even lower than the rated torque. It is not pos- sible to start such a motor fully loaded, not even at DOL start."

### 4.4 Star-delta and autotransformer starting: current, torque, the changeover moment
Star-delta: each winding sees 1/√3 of line voltage; line current and torque both fall to about a third. Sources agree on current
(about a third) and disagree slightly on torque: "about a third" (several), "about 25 percent" in practice (ABB, "33% in theory;
a more true value is 25%"). So teach it as "a third by the rule, a bit less in life". Works only for a motor delta-connected in
run with six leads, and a load that can start on that torque (a fan or a pump, not a loaded conveyor). The changeover: ABB
puts about 50 ms between the star contactor opening and the delta closing so the arc is out, a long gap lets the motor slow and
gives current peaks, the usual open transition gives a peak at the changeover (how big depends on how near full speed the motor got; a handbook line that it can be "even higher than" DOL is **UNCONFIRMED** as a quote), and at least 85% of nominal speed should be reached first (ABB main catalogue; another ABB route says 80% or more, via EDWartens, SECONDARY). A reclose on a spinning motor can give up to twice the supply voltage across it and about four times
locked-rotor torque (Benshaw). The overload relay in the winding is set to 0.58 times rated current (the winding carries 1/√3 of
line current). **Autotransformer**: taps at 80, 65 and 50% give motor torque of 64, 42 and 25% of full-voltage and the line
current is the tap times the motor current, so it gives the most torque per line ampere of the reduced-voltage methods (Kohler,
Eaton); its disadvantages are size, cost and a "bump" on transition. The Eaton design guide table is for a medium-voltage starter
(the percentages are the same).

- **ABB solution guide: star phase gives 1/√3 of line voltage**
  - Source: ABB Novolink brochure. https://library.e.abb.com/public/86d98d43ec394d63841658bf28be428c/1SFC100125C0346_en_A_Solution%20Guide_%20Motor%20Starting%20Solutions.pdf
  - Quote: "During the starting phase, the motor windings are connected in a star configuration, reducing the voltage to 1/√3 (~ 58%) of the full line voltage. This lower voltage decreases inrush and starting currents, allowing the motor to accelerate with minimal current draw and mechanical stress."
- **ABB solution guide: the changeover transient and the timing of the contactors**
  - Source: ABB Novolink brochure. https://library.e.abb.com/public/86d98d43ec394d63841658bf28be428c/1SFC100125C0346_en_A_Solution%20Guide_%20Motor%20Starting%20Solutions.pdf
  - Quote: "The transition may briefly interrupt the power supply, causing a current spike that is typically lower than in a DOL start. The timing of the changeover is crucial to ensure the electric arc on the star con- tactor is extinguished while the delta contactor is not closing too early, as this could cause a short-circuit. On the other hand, delaying the switch from star to delta may lead to motor deceleration and current peaks in the delta phase."
- **ABB solution guide: three contactors, overload relay and timer**
  - Source: ABB Novolink brochure. https://library.e.abb.com/public/86d98d43ec394d63841658bf28be428c/1SFC100125C0346_en_A_Solution%20Guide_%20Motor%20Starting%20Solutions.pdf
  - Quote: "Star-delta starters consist of three contactors: one star, one delta, and one line contactor. Additionally, a motor protection device (like overload relay or manual motor starter) and a timer are required."
- **ABB softstarter catalog: star-delta gives about one third current, about 25 percent torque, current peak at changeover**
  - Source: — Softstarters PSR, PSRC, PSE and PSTX. https://library.e.abb.com/public/79b4636491024f61a7945a3dbb28e256/SoftstarterCatalog_1SFC132012C0201_revJ.pdf?x-sign=HP7OJyVL69DIXVuensdlBMs%2bJA4dbypV0AhbrqAfkPthgplSDDdlRiEOohfUMPtG
  - Quote: "A star-delta starter reduces current and torque during start. The starting current is about one third compared to direct-on-line starting, although it also reduces the starting torque to about 25 percent. Star-delta is not adjustable, so if the torque is reduced too much, the motor will not start. Current peaks will happen when switching from star to delta connection."
- **ABB handbook: torque falls with the square of the voltage, 33 percent in theory and 25 percent in practice**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "The torque will be reduced with the square of the volt- age, [(1/√3)* (1/√3) ≈ 0,33] ending up be- ing 33% of the toque available when delta connected. However, this is only a theo- retical value. A more true value is 25% as there are additional losses as well as other efficiency data valid when used star con- nected. This works well in an unloaded or very light loaded start, but it will not be possible to start heavier applications."
- **Benshaw white paper: a reclose on a spinning motor can give twice the current and four times the torque transient**
  - Source: Starting Motors on Generator Sets. https://www.esrcommerce.com/customer/docs/resources/Benshaw-White-Paper-Starting-Motors-on-GenSets_EN.pdf
  - Quote: "This equates to reclosing with twice the supply voltage on the motor. The result is a current of twice locked rotor current and a torque transient of four times locked rotor torque."
- **Open and closed transition explained**
  - Source: Star-Delta Starter Explained, With Wiring (Video). https://edwartens.com/blog/star-delta-starter-explained-video
  - Quote: "In the usual open transition described above, the motor is briefly disconnected while it switches. The rotor is still spinning and magnetised, so the reconnection causes a current and torque spike. ABB notes that high transient currents are common during star-delta switching. Closed-transition designs keep the motor connected through the changeover, typically with an extra contactor and resistors, at extra cost."
- **Star-delta overload relay setting in the phase: 0.58 times rated current**
  - Source: Star-Delta Starter Explained, With Wiring (Video). https://edwartens.com/blog/star-delta-starter-explained-video
  - Quote: "In most star-delta starters the overload relay sits after the main contactor, in the motor phase circuit, so it measures winding current , not line current. Siemens' operating instructions for its star-delta starters say to set it to 0.58 times the rated motor current , and under no circumstances higher than the phase current. Setting it to the full nameplate current leaves the motor unprotected."
- **Kohler: autotransformer taps 80, 65, 50 percent give 64, 42, 25 percent torque**
  - Source: Sizing Generators for Motor Starting: A Practical Guide to Understanding How Motor-Starting Loads Affect Generator Performance. https://resources.kohler.com/power/kohler/industrial/pdf/Sizing_Generators_for_Motor_Starting_WP.pdf
  - Quote: "Taps on the transformer provide selection of 80, 65, or 50 percent of initial line voltage to the motor terminals. Starting torque is reduced by the voltage squared to give 64, 42, or 25 percent of the full-voltage value, respectively."
- **Eaton: autotransformer table of motor voltage, current, line current and torque; most torque per line ampere**
  - Source: 7.2 kV Motor Control (Ampgard), medium-voltage design guide. https://www.eaton.com/content/dam/eaton/products/design-guides---consultant-audience/eaton-7.2-kv-motor-control-ampgard-medium-voltage-design-guide-dg020001en.pdf
  - Quote: "Produces the most torque per incoming line ampere of any reduced-voltage starting method ■ Less costly than RVSS"
- **Eaton: autotransformer disadvantage, a bump on transition and torque too low for a loaded start**
  - Source: 7.2 kV Motor Control (Ampgard), medium-voltage design guide. https://www.eaton.com/content/dam/eaton/products/design-guides---consultant-audience/eaton-7.2-kv-motor-control-ampgard-medium-voltage-design-guide-dg020001en.pdf
  - Quote: "Disadvantages ■ Large footprint: 1-1/2 structures at 400 A ■ More costly than reactor ■ “Bump” on transition to full voltage ■ Due to reduced torque during starting, motor must typically be unloaded during the start sequence"
- **ABB main catalogue: star-delta needs an electrical interlock between star and delta; at least 85 percent speed before switching**
  - Source: Motor protection and control Manual motor starters, A9 ... A300 contactors and overload relays. https://library.e.abb.com/public/1fdbe69d541a4dfaafbf24245dc1e9da/1SBC100179C0201_Main_Catalog_Motor_protection_and_control.pdf
  - Quote: "In order to prevent a high current peak, at least 85 % of nominal speed must be reached before switching from star to delta."
- **ABB main catalogue: a 50 ms transition time between star opening and delta closing prevents a short circuit**
  - Source: Motor protection and control Manual motor starters, A9 ... A300 contactors and overload relays. https://library.e.abb.com/public/1fdbe69d541a4dfaafbf24245dc1e9da/1SBC100179C0201_Main_Catalog_Motor_protection_and_control.pdf
  - Quote: "A transition time (or dwelling time) of 50 ms is fixed between opening of the "star" contactor and closing of the "delta" contac- tor by the use of TE5S timer. This prevents short circuit between "star" and "delta"."
- **ABB main catalogue: open transition interruption may reach 95 ms; check speed fall is acceptable**
  - Source: Motor protection and control Manual motor starters, A9 ... A300 contactors and overload relays. https://library.e.abb.com/public/1fdbe69d541a4dfaafbf24245dc1e9da/1SBC100179C0201_Main_Catalog_Motor_protection_and_control.pdf
  - Quote: "Furthermore, in open transition, the current interruption may reach up to 95 ms: it shall be checked that this duration is compatible with the application i.e. mainly if the decreasing in rotation speed is acceptable during the starting phase."
- **ABB handbook (2004): star-delta only works when the load is light at the start; pumps and fans load torque grows with the square of speed**
  - Source: SOFTSTARTER HANDBOOK - ABB. https://library.e.abb.com/public/2985284834bcff7fc1256f3a00274038/1SFC132002M0201.pdf
  - Quote: "This starting method only works when the application is light loaded during the start. If the motor is too heavily loaded, there will not be enough torque to accelerate the motor up to speed before switching over to the delta position. When starting up pumps and fans for example, the load torque is low at the beginning of the start and increases with the square of the speed."

### 4.5 Soft starters, and soft starter against variable speed drive
A soft starter is anti-parallel thyristors in each phase, firing later in each half cycle at the start so the average voltage
ramps from an initial level to full, then (usually) a bypass contactor closes so the thyristors do not carry run current. The
rule Dan already half has: halve the voltage and current halves but torque falls to a quarter (ABB; Electronics lesson 5 gave
the thyristor). Settings: **initial voltage** (too low and the motor will not start: 20% gives 4% torque), **ramp time**,
**current limit**, plus a stop ramp for pumps (water hammer). ABB's handbook states the usual trap: the start ramp is not the
start time (quoted in 6.3). Typical settings seen: initial voltage about 30% and start-up time 5 to 10 s (DieselShip); a current limit of about 3 to 5 times
rated is in ABB's handbook but is **UNCONFIRMED** as a quote. Soft starter against drive: ABB says a drive used only to start a full-speed motor is "an unnecessarily advanced solution",
the soft starter being the compromise between a DOL or star-delta starter and a drive; a drive wins when the process needs speed
or torque control. Motors lesson 3 built the drive; this course only compares. The soft starter's inside-delta connection (six
leads, device sees 58% of line current) is in ABB's and Siemens' guides; I would leave it as one note.

- **ABB handbook: thyristors let part of the voltage through at the start then increase it by the ramp time**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "Start: The thyristors let part of the voltage through at the beginning and then increase it, according to the set ramp time for the start."
- **ABB handbook: 50 percent voltage gives about 50 percent current and 25 percent torque**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "In fact, if the voltage is decreased to 50% of the full voltage, the current will be decreased to about 50% of the maximum current at that speed and the torque will be decreased to about 25% of the maximum torque."
- **ABB handbook: initial voltage too low means the motor will not start (20 percent gives 4 percent torque)**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "The torque of the motor will drop with the square of the voltage and if the voltage is set too low, for example 20 %, the starting torque will become 0.2 2 = 0.04 = 4 % only, and the motor will not start from the very beginning. Therefore, it is very important to find a level that is just high enough to make the motor take off directly to avoid unnecessary heating."
- **ABB handbook: the current limit holds the voltage until the current falls below the set limit**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "When the current limit is reached, the softstarter will temporar- ily stop increasing the voltage until the current drops below the set limit, and then continues ramping up to full voltage."
- **DieselShip: soft starters adjust motor voltage with back-to-back thyristors, then bypass at speed**
  - Source: Electronic soft starting of large marine motors - DieselShip UK. https://dieselship.co.uk/marine-electro-technology-marine-technical-articles/electronic-soft-starting-of-large-marine-motors
  - Quote: "Soft starters adjust motor voltage through use of back-to-back thyristors or triacs in each ac supply line to the motor. * The thyristors are actuated during the start-up phase such that their turn-on is successively delayed less for each ac half cycle. The delayed switching effectively ramps up the average ac voltage to the motor until the motor sees full line voltage. Once the motor hits its rated speed, the thyristor switching circuit may be bypassed."
- **DieselShip: typical start-up time 5 to 10 s, initial voltage about 30 percent**
  - Source: Electronic soft starting of large marine motors - DieselShip UK. https://dieselship.co.uk/marine-electro-technology-marine-technical-articles/electronic-soft-starting-of-large-marine-motors
  - Quote: "The start-up time for soft starters is user settable. The typical start-up time for most applications ranges from 5 to 10 sec. The longer time periods tend to be found in pumping and compressor applications where there is a high possibility of pressure waves building up in piping systems. * The initial start voltage is settable as well, but most applications use a start level that is 30% of the line level. Screw compressors and large incinerator conveyors sometimes start at higher levels (perhaps 40%"
- **EDWartens: halving the voltage gives roughly a quarter of the torque; current limit and soft stop**
  - Source: Soft Starter vs VFD: Differences and When to Use | EDWartens. https://edwartens.com/blog/soft-starter-vs-vfd
  - Quote: "Motor torque falls with the square of the voltage, so halving the voltage gives roughly a quarter of the torque. That is how a soft starter tames both the inrush current and the torque jolt. Most also offer a current limit , which holds the starting current at a set multiple of rated current, and a soft stop , which ramps the voltage down to stop pumps without water hammer."
- **EDWartens: why a bypass is used, thyristors dissipate heat while current flows**
  - Source: Soft Starter vs VFD: Differences and When to Use | EDWartens. https://edwartens.com/blog/soft-starter-vs-vfd
  - Quote: "Thyristors dissipate heat while current flows. That is why most soft starters now use a bypass : integrated contacts (or an external contactor) close once the motor is at speed"
- **ABB solution guide: when to use a drive, speed control or torque control; a drive only to start is inefficient**
  - Source: Motor Starting Solutions ( en. https://library.e.abb.com/public/86d98d43ec394d63841658bf28be428c/1SFC100125C0346_en_A_Solution%20Guide_%20Motor%20Starting%20Solutions.pdf?x-sign=8SIXiOql6KxHn2qO0yKzOqYZRE1MWVAffwdI2r53iwORMhU7Edf87B06zVo5EgKw
  - Quote: "In conclusion, a variable frequency drive is ideal for applications that require continuous speed adjustments and advanced torque control. However, if speed control is not needed during normal operation or only for a minor time, using a VFD solely for starting and stopping the motor is inefficient. In such cases, a softstarter is usually a more compact and cost-effective alternative."
- **ABB solution guide: soft starter use cases include pump protection and replacing a star-delta**
  - Source: Motor Starting Solutions ( en. https://library.e.abb.com/public/86d98d43ec394d63841658bf28be428c/1SFC100125C0346_en_A_Solution%20Guide_%20Motor%20Starting%20Solutions.pdf?x-sign=8SIXiOql6KxHn2qO0yKzOqYZRE1MWVAffwdI2r53iwORMhU7Edf87B06zVo5EgKw
  - Quote: "When to use a softstarter • When the motor is continuously running at full speed • When reduced inrush and starting currents are required to protect the network • When reduced starting torque is required to reduce maintenance costs • When a star-delta starter should be replaced with a more sophisticated starter • When advanced features to protect pumps and pipes are required (protection against water hammering, pump dry-run, etc) • When a complete starting solution is required that incorporates motor control and protec- tion in a single device"
- **ABB catalog: a drive used only for soft starting full-speed motors is an unnecessarily advanced solution**
  - Source: — Softstarters PSR, PSRC, PSE and PSTX. https://library.e.abb.com/public/79b4636491024f61a7945a3dbb28e256/SoftstarterCatalog_1SFC132012C0201_revJ.pdf?x-sign=HP7OJyVL69DIXVuensdlBMs%2bJA4dbypV0AhbrqAfkPthgplSDDdlRiEOohfUMPtG
  - Quote: "Using a VSD with the sole purpose of ensuring soft starting and stopping of full-speed motors can therefore be considered an unnecessarily advanced solution."
- **Cballast table: soft starter starting current and torque are adjustable, torque as the square of the voltage**
  - Source: Selecting Motor Starters — DOL, Star-Delta, Soft Start, Type 2. https://cballast.com/documents/motor-starter-control-gear-selection-guide
  - Quote: "Soft starter | adjustable, typically 2.5 to 4.5 × Ie | adjustable, proportional to the square of the voltage | Pumps (water hammer), conveyors, fans, compressors where speed control is not needed"
- **ABB handbook: start ramp too long only heats the motor and risks the overload relay tripping**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "The ramp time should not be too long, as this will only result in unnecessary heating of the motor and a risk of the overload relay tripping."

### 4.6 Overload protection: thermal and electronic relays, trip classes, thermistors, heat not current alone
The strongest section. Facts that all agree: an overload relay watches a running overcurrent that would cause heating; the
breaker or fuse handles the short circuit; the setting is the motor's rated current, not its trip current; a relay set to
the nameplate must not trip at 1.05 times and must trip within 2 hours at 1.2 times; the trip class is the time it must trip at
7.2 times the setting from cold (class 10A 2 to 10 s, 10 is 4 to 10 s, 20 is 6 to 20 s, 30 is 9 to 30 s); a long, heavy start
needs class 20 or 30 so the relay does not trip before the motor is up to speed, but a class too high protects less well. Heat
not current: insulation life is "halved for each 10ºC rise" and a motor's heat storage lets short overloads pass; the relay
models heat from current, so it misses what raises temperature while current looks normal (blocked cooling, a failed fan, a hot
room); a winding PTC thermistor sees that, but is too slow alone on a locked rotor, so use both. Thermal memory: a tripped
bimetal relay must cool before reset. Marine rules (public classification and regulation texts, not any particular boat):
overload devices set to disconnect between 105 and 125% of rated current; fire pump feeders not fitted with thermal-relay
overload trips (an alarm instead); steering gear motors get short-circuit protection only, with overload alarms (4.7, 7.1).
**Contested**: several guides add class 5; the NEMA basis for class is 600% of the dial against IEC's 7.2 times (IQ Electro table
and Siemens FAQ, from the saved pages); say which standard a number is from.

- **ABB: trip class is the maximum tripping time at 7.2 times the setting from cold**
  - Source: CONTACTORS AND OVERLOAD RELAYS - ABB. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf?x-sign=9g6m1sqNbjIXmg2T3WyjIPZvizwAHsZTGn7ykPcYKBsKdf7IluORZLlElTP7YFlY
  - Quote: "The trip class indicates the maximum tripping time from a cold state. The tripping class according to IEC 60947-4-1 indicates the maximum tripping time in seconds under specified test conditions at 7.2 times the setting current and specific tripping and non-tripping times for 1.5 and 7.2 times the setting current."
- **ABB: the trip class table for thermal and electronic relays**
  - Source: CONTACTORS AND OVERLOAD RELAYS - ABB. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf?x-sign=9g6m1sqNbjIXmg2T3WyjIPZvizwAHsZTGn7ykPcYKBsKdf7IluORZLlElTP7YFlY
  - Quote: "Class Tripping time Tp [s] for thermal overload relays Class Tripping time Tp [s] for electronic overload relays 10A 2 < Tp ≤ 10 10 4 < Tp ≤ 10 10 E 5 < Tp ≤ 10 20 6 < Tp ≤ 20 20 E 10 < Tp ≤ 20 30 9 < Tp ≤ 30 30 E 20 < Tp ≤ 30"
- **ABB: 1.05 times the setting no trip within 2 h, 1.2 times trip within 2 h**
  - Source: CONTACTORS AND OVERLOAD RELAYS. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf
  - Quote: "it shall not trip from the cold condition in less than 2 h at the 1.05 times value, and the reference ambient temperature of + 20°C. Electronic overload relays B) If the current then rises to 1.2 times (120%) the current setting, tripping must occur in less than 2 h."
- **ABB: bimetal elements heated by the motor current bend and trip the contacts**
  - Source: Motor overload protection Index. https://library.e.abb.com/public/bb5eba9f124140bfb381a571281416a2/1SXU000023C0202_RevA_02%20Motor%20overload%20protection.pdf?x-sign=f%2BzwRqesvs6aT71yoWFaXrTEv%2FizVH7%2FjKB76jSFuXJB6iVG52nsLe7tdNPDpsKX
  - Quote: "The motor current flows through the bimetal tripping elements and heats them directly and indirectly. In case of an overload (over current), the bimetal elements bend as a result of the heating. This leads to a release of the relay and a change of the contacts switching position"
- **Siemens: an overload relay protects against a running over current that would cause overheating, a breaker against short circuit**
  - Source: Differences between trip classes - ID: 30587022 - Industry Support Siemens. https://support.industry.siemens.com/cs/document/30587022/differences-between-trip-classes?dti=0&lc=en-WW
  - Quote: "An over current protection device such as a circuit breaker or fuse protects against excessive currents such as a short circuit and generally operates instantly. However, an overload relay protects against a running over current that would cause overheating of the protected equipment eventually leading to damage. The protected equipment includes the power conductors as well as the motor."
- **Siemens: classes and loads, class 10 for low thermal capacity, class 20 general, class 30 high inertia**
  - Source: Differences between trip classes - ID: 30587022 - Industry Support Siemens. https://support.industry.siemens.com/cs/document/30587022/differences-between-trip-classes?dti=0&lc=en-WW
  - Quote: "Class 5 is usually used for motors requiring extremely fast tripping. Class 10 is commonly used to protect artificially cooled motors such as submersible pump motors of low thermal capacity.. Class 20 is usually sufficient for general purpose applications. Class 30 is usually required for high inertial loads to help prevent nuisance tripping."
- **Cballast guide: class 20 on a normal start protects less well, class 10 on a heavy start trips before the motor is up to speed**
  - Source: Selecting Motor Starters — DOL, Star-Delta, Soft Start, Type 2. https://cballast.com/documents/motor-starter-control-gear-selection-guide
  - Quote: "A class 20 relay on a motor with a normal start protects it less well than a class 10; a class 10 on a heavy start trips before the motor is up to speed."
- **IQ Electro: relay set to nameplate current; adding the NEC margin stacks two margins**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "The relay already trips 5 to 20% above its dial, so adding the NEC 125% or 115% on top stacks the two margins."
- **Schneider: thermal overload conditions occur during a too-long start, stall or jam**
  - Source: Thermal Overload Protection - TeSys Giga Series Giga Contactors and Giga Thermal Overload Relays Installation Guide. https://www.productinfo.schneider-electric.com/tesysgigainstallationguide/tesys-giga-series-giga-contactors-and-giga-thermal-overload-relays-installation-guide/English/TeSys%E2%84%A2%20Giga%20Series%20Giga%20Contactors%20and%20Giga%20Thermal%20Overload%20Relays%20Installation%20Guide_0000447511.xml/$/PanGu_ThermalOverloadProtection_0000494776
  - Quote: "The thermal overload condition causes the overheating of the motor. Thermal overload conditions occur: * During the starting phase when the starting time is too long, or if there is stalling conditions. * During operation if there is jam condition or any condition that results to increase abnormally the currents flowing in the motor."
- **Insulation life is halved for each 10 degrees C above rated; heat storage means short overloads may not harm**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "Universally adopted rule is that insulation life is halved for each 10ºC rise in temperature above the rated value. This rule is affected by the length of time spent at the higher temperature. As electric motors have a great heat storage capacity, it means that occasional short duration overloads may not adversely impact the motor."
- **ATEK: PTC thermistors in the winding react where current looks normal (fan failure, ambient)**
  - Source: Thermally Protected Motors: Safeguarding Continuous Duty - ATEK Drive Solutions. https://www.atek.de/en/thermally-protected-motors-in-continuous-operation-how-to-avoid-failures/
  - Quote: "The big advantage: the PTC thermistor measures where the insulation ages. It also reacts to causes in which the current remains unremarkable, such as dirty cooling fins, a defective fan or an excessively high ambient temperature."
- **ATEK: thermistor alone is too slow on a locked rotor; combine with a current-dependent trip**
  - Source: Thermally Protected Motors: Safeguarding Continuous Duty - ATEK Drive Solutions. https://www.atek.de/en/thermally-protected-motors-in-continuous-operation-how-to-avoid-failures/
  - Quote: "At current densities above about 40 A/mm², as can occur with a locked rotor, the winding overshoots by more than 50 K. In that case, the PTC thermistor cannot provide sole protection [5] . The combination with a current-dependent trip unit, which switches off at the locked-rotor current after about 15 s at the latest, is therefore recommended."
- **ATEK table: which cause each type of protection detects**
  - Source: Thermally Protected Motors: Safeguarding Continuous Duty - ATEK Drive Solutions. https://www.atek.de/en/thermally-protected-motors-in-continuous-operation-how-to-avoid-failures/
  - Quote: "Cause | Temperature sensor in the winding | Current-dependent protection * slow mechanical overload | yes | yes * dirty cooling fins, fan failure | yes | no, current remains normal * excessive ambient temperature at the motor | yes | no * high switching frequency | yes | unreliable, trips too early * locked rotor | too slow at high current densities | yes, fast * failure of one line conductor | only indirectly via the heating | yes * short circuit | no | yes, via short-circuit trip unit or fuse"
- **Focusens: a thermal overload relay infers temperature from current and fails with blocked ventilation or high ambient**
  - Source: Motor PTC Thermistor: Winding Protection and Trip Values. https://www.focusensing.com/ptc-thermistor-for-motor-winding-protection-wiring-and-selection_n187
  - Quote: "A thermal overload relay infers winding temperature from line current. That inference holds while the motor is cooled normally and fails in the cases that actually burn windings: blocked ventilation, high ambient, a clogged filter, rapid start-stop duty, or a motor running at rated current in a hot room. Current looks normal. The winding does not. An embedded PTC measures the winding itself, so none of those cases hide from it. It does not replace a current-based device: it gives no protection against short circuits, and a current relay reacts directly to overcurrent such as a locked rotor. Standard practice is to run both."
- **Polish Register: overload devices set to disconnect in 105 to 125 percent of rated current**
  - Source: Part VIII – Electrical Installations and Control Systems – July 2026 (MOR). https://prs.pl/wp-content/uploads/mor_p8.pdf
  - Quote: "8.3.2 The overload protective devices for continuously-loaded motors shall be set to disconnect the motor under protection in a range of 105 to 125% of the rated current."
- **Polish Register: fire pump feeders have no thermal overload trip, signals instead**
  - Source: Part VIII – Electrical Installations and Control Systems – July 2026 (MOR). https://prs.pl/wp-content/uploads/mor_p8.pdf
  - Quote: "8.3.3 The feeders of the electric drives of fire pumps shall not be fitted with overload protection operating on the thermal relay basis. Visual and audible signals may be substituted for overload protection."
- **IQ Electro: a thermal relay never switches the motor itself, it tells the contactor to**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "opens a normally closed contact in the contactor coil circuit when that current stays too high for too long. It never switches the motor itself. It tells the contactor to."
- **IQ Electro: on 3-wire control automatic reset is fine; on 2-wire it restarts the motor at once**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "Automatic reset is fine with 3-wire control, where a button or the PLC has to issue a fresh start. On 2-wire control, a maintained switch or a PLC bit that just stays on, the motor restarts by itself the moment the relay resets."
- **IQ Electro: NEC says an overload device that can restart a motor automatically cannot be installed where that could injure someone**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "NEC 430.43 is plain about it: an overload device that can restart a motor automatically after tripping can't be installed where that restart can injure someone."
- **Schneider TeSys Giga: overload relay calculates thermal state and thermal capacity; trips at 100 percent capacity used**
  - Source: Thermal Overload Protection - TeSys Giga Series Giga Contactors and Giga Thermal Overload Relays Installation Guide. https://www.productinfo.schneider-electric.com/tesysgigainstallationguide/tesys-giga-series-giga-contactors-and-giga-thermal-overload-relays-installation-guide/English/TeSys%E2%84%A2%20Giga%20Series%20Giga%20Contactors%20and%20Giga%20Thermal%20Overload%20Relays%20Installation%20Guide_0000447511.xml/$/PanGu_ThermalOverloadProtection_0000494776
  - Quote: "The overload relay calculates the thermal state and thermal capacity of the motor continuously."
- **Schneider TeSys Giga: overload conditions occur in a long start, a stall or a jam**
  - Source: Thermal Overload Protection - TeSys Giga Series Giga Contactors and Giga Thermal Overload Relays Installation Guide. https://www.productinfo.schneider-electric.com/tesysgigainstallationguide/tesys-giga-series-giga-contactors-and-giga-thermal-overload-relays-installation-guide/English/TeSys%E2%84%A2%20Giga%20Series%20Giga%20Contactors%20and%20Giga%20Thermal%20Overload%20Relays%20Installation%20Guide_0000447511.xml/$/PanGu_ThermalOverloadProtection_0000494776
  - Quote: "During the starting phase when the starting time is too long, or if there is stalling conditions. * During operation if there is jam condition or any condition that results to increase abnormally the currents flowing in the motor."
- **ABB: setting current is the motor rated current not the tripping current (no trip at 1.05, trip within 2 h at 1.2)**
  - Source: CONTACTORS AND OVERLOAD RELAYS. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf
  - Quote: "the setting current is the rated current of the motor and not the tripping current (no tripping at 1.05 × In, tripping at 1.2 × In shall occur in less than 2 hours; In = setting current)."
- **ABB: overload tripping time is inversely proportional to current; the bimetal heats then opens the coil circuit**
  - Source: CONTACTORS AND OVERLOAD RELAYS. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf
  - Quote: "In applications where the bimetal strips heat up strongly, the trip contact is activated, which then interrupts the current supply to the coil of the contactor, thus de-energizing it and interrupting the current flow to the motor. This tripping time is inversely proportional to the current flow through the overload relay, so the higher the current flow, the faster it trips."
- **ABB: choose the trip class so that the motor is protected even when the rotor is blocked**
  - Source: CONTACTORS AND OVERLOAD RELAYS. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf
  - Quote: "Select the tripping class so that the motor is thermally protected even when the rotor is blocked. The motor, the cables and the contactor must be designed for the selected tripping class."
- **ABB: thermal relays have thermal memory and need recovery time to cool before reset**
  - Source: CONTACTORS AND OVERLOAD RELAYS. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf
  - Quote: "The thermal overload relays have thermal memory. After tripping due to an overload, the relay requires a certain period for the bimetal strips to cool down (also applicable for the electronic overload relays, a motor model is contained in it). This period is so-called recovery time. The relay can only be reset once it has cooled down."
- **ABB: electronic overload relays are self-supplied with selectable trip class and phase loss sensitivity**
  - Source: CONTACTORS AND OVERLOAD RELAYS. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf
  - Quote: "As easy to use as a thermal overload relay and compatible with standard motor applications, the electronic overload relay is convincing, above all, due to its wide setting range, high accuracy, high operational temperature range and the possibility to select a trip class (10E, 20E, 30E)."
- **ABB: starting current usually six to eight times rated, more than ten times is possible**
  - Source: CONTACTORS AND OVERLOAD RELAYS. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf
  - Quote: "Usually between six to eight times the rated current (for IE2 motors), but it can be more than 10 times the rated current."

### 4.7 Motor protection relays: phase loss, single phasing, unbalance, stall, locked rotor, earth fault
How each fault shows itself, with sources: **single phasing** (a lost phase): the motor can keep running if it was running; current in the other phases
rises two to three times and shaft power falls; a motor cannot start on one phase and a restart attempt draws locked-rotor
current; a standard bimetal relay has only a "differential" help (trips a little faster) but a solid-state relay trips in under 3 s (Schneider);
fuses can leave a motor on a single-phase supply. **Unbalance**: negative-sequence current heats the rotor; small voltage
unbalance gives a much larger current unbalance (about 6 times at 1%, 6 to 10 times is the DOE figure, so keep voltage unbalance
under about 1%); the relay can trip on a phase 25% above the average. **Stall, locked rotor, load jam**: the thermal model
(SEL, Basler), a speed switch and a start-time monitor; the winding reaches its thermal limit "in a matter of seconds". **Earth
fault**: on an earthed system the fault soon involves earth and trips earth fault protection; on an insulated system the first
earth fault gives no fault current but must still be found (Insulated systems and earth faults covers that). **Frequent
starts**: starts per hour and time between starts. Boundary: breakers and feeder protection relays are Switchboards,
distribution and protection; this lesson is the motor relay, where fault, effect and symptom meet.

- **Basler: unbalance gives negative-sequence current that heats the rotor, damage more than symmetrical faults**
  - Source: Motor Protection Application Guide. https://www.basler.com/resource-hub/applications/Application-Guide-Motor-Protection?_nonce=b9c127bc97
  - Quote: "Unbalance in the feeder phase voltages or motor winding impedance causes unbalanced currents to flow to the motor. These currents can cause more damage than symmetrical faults or balanced three-phase starting or running abnormalities. The negative-sequence current I2 from the unbalance causes rotor heating and additional copper losses in the stator windings because of increased line current flow at 120 Hz on a 60 Hz nominal motor. The resulting I 2 R loss raises the motor temperature quickly."
- **Basler: negative-sequence current is typically five times the negative-sequence voltage**
  - Source: Motor Protection Application Guide. https://www.basler.com/resource-hub/applications/Application-Guide-Motor-Protection?_nonce=b9c127bc97
  - Quote: "The low negative-sequence motor impedance causes the amount of negative-sequence current to be typically about five times larger than the amount of negative-sequence voltage."
- **Basler: NEMA percent voltage unbalance definition**
  - Source: Motor Protection Application Guide. https://www.basler.com/resource-hub/applications/Application-Guide-Motor-Protection?_nonce=b9c127bc97
  - Quote: "percent voltage unbalance = 100 · (maximum voltage deviation from average voltage) / average voltage."
- **Hitachi: 1 percent voltage unbalance can cause about 6 percent current unbalance**
  - Source: Motor Protection using 670 series. https://api.publisher.hitachienergy.com/v1/documents/download?Action=download&DocumentNumber=1MRG602516&DocumentPartId=&DocumentRevisionId=A&LanguageCode=en&sasKey=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3OTUyNTExNjV9.aQR4UCl4QtV_n_QRYmZtTqqPRzQDYm8rA8B2Vs-n8fc
  - Quote: "Typically, a 1% voltage unbalance can cause approximately a 6% full load current (FLC) unbalance. The temperature rise in a motor operating under voltage unbalance conditions will be greater than when operating with balanced voltages."
- **Wiley paper: single phasing, current rises two to three times and shaft power falls by about 70 percent**
  - Source: Protection System Design of Induction Motor for Industries - Shaikh - 2022 - Modelling and Simulation in Engineering - Wiley Online Library. https://onlinelibrary.wiley.com/doi/10.1155/2022/7423018
  - Quote: "When the phase is opened at the motor terminal, the current increases by two to three times, and the shaft power output drops by roughly 70%."
- **PDH: single phase at start gives negative-sequence current 50 percent of starting current**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "In the case of a single phase failure at start, the negative sequence current equals 50% of the typical starting current."
- **PDH: typical causes of motor faults, external and internal**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "Table 1. Typical causes of motor faults External failures Internal failures Reverse phase sequence Bearing faults Under-voltages Winding failures Single phasing Overloads Unbalanced supplies"
- **PDH: the characteristics of a motor protection relay (extended start, stalling, earth fault, negative sequence)**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "- extended start relay protection - loss-of-load relay protection - number of starts limitation - stalling relay protection - short circuit relay protection - thermal relay protection AC Motor Protection Copyright 2018 Velimir Lackovic Page 2 - earth fault relay protection - negative sequence current detection - winding RTD measurement/trip - under-voltage relay protection - auxiliary supply supervision"
- **Schneider: phase unbalance trip when one phase is 25 percent above the average**
  - Source: Phase Loss and Phase Unbalance - 9065CT9701 Overload Relays and Thermal Units Catalog. https://productinfo.se.com/9065ct9701_catalog/9065ct9701-overload-relays-and-thermal-units-catalog/English/9065CT9701%20Overload%20Relays%20and%20Thermal%20Units_0000354340.xml/$/PhaseLoss-46AEF2E1
  - Quote: "The SSOLR also provides phase unbalance protection, where the device trips if the current on any phase is 25% greater than the average of all three phases."
- **SEL-710: one thermal model covers locked rotor starts, running overload, unbalance and frequent starting**
  - Source: SEL-710 Motor Protection Relay. https://selinc.com/api/download/106868
  - Quote: "The SEL-710 motor thermal element provides integrated protection for all of the following motor operating conditions: ➤ Locked rotor starts ➤ Running overload ➤ Unbalance current/negative-sequence current heating ➤ Repeated or frequent starting"
- **SEL-710: the negative-sequence component causes significant rotor heating**
  - Source: SEL-710 Motor Protection Relay. https://selinc.com/api/download/106868
  - Quote: "Unbalanced motor terminal voltages cause unbalanced stator currents to flow into the motor. The negative- sequence current component of the unbalanced current causes significant rotor heating."
- **eCampus Ontario: larger motors protected against overheating, stator faults, locked rotor, unbalance, undervoltage, starts**
  - Source: Part 6 – Motor Protection Devices – PEG-3722 Electrotechnology. https://ecampusontario.pressbooks.pub/electrotechnology/chapter/part-6-motor-protection-devices
  - Quote: "Larger motors, used for power station auxiliaries and in industry, are protected against the following: * Stator overheating * Stator faults * Overload and locked rotor (stalling) * Unbalanced phase currents * Undervoltage and underfrequency * Maximum starts overtime"
- **eCampus Ontario: fuses on smaller motors risk leaving the motor on a single-phase supply**
  - Source: Part 6 – Motor Protection Devices – PEG-3722 Electrotechnology. https://ecampusontario.pressbooks.pub/electrotechnology/chapter/part-6-motor-protection-devices
  - Quote: "Fuses are used for protecting smaller motors, but they involve the risk of leaving the motor connected to a single-phase supply."
- **ATEK table: failure of one line conductor is seen directly by the current relay, only indirectly by a sensor**
  - Source: Thermally Protected Motors: Safeguarding Continuous Duty - ATEK Drive Solutions. https://www.atek.de/en/thermally-protected-motors-in-continuous-operation-how-to-avoid-failures/
  - Quote: "failure of one line conductor | only indirectly via the heating | yes"
- **PDH: ground fault protection may not operate depending on fault location in the winding**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "Single line faults are typically detected by ground-fault protection. Nevertheless, ground fault protection may not operate which depends on the fault location in a motor winding."
- **ABB: phase loss sensitivity trips on feed failure or severe unbalance; a long two-phase feed overloads the other phases**
  - Source: CONTACTORS AND OVERLOAD RELAYS. https://library.e.abb.com/public/4a999685b2974b06bc67c0b51845510c/1SAC200017M0002_en_D_Contactors%20and%20Overload%20relays%20guide.pdf
  - Quote: "According to IEC 609471-4-1, phase loss sensitivity is a characteristic of an inverse time-delay and thermal overcurrent release. In the event of a feed failure or severe phase unbalance, this ensures that the overcurrent relay trips. Timely tripping in the event of an excessively long two-phase feed prevents overcurrent in the remaining phases, which could damage the motor or other loads."
- **Basler: starts per hour; each start reduces motor life; restarts depend on stator thermal capacity**
  - Source: Motor Protection Application Guide. https://www.basler.com/resource-hub/applications/Application-Guide-Motor-Protection?_nonce=b9c127bc97
  - Quote: "Typically, motor restarts depend more on the stator thermal capacity than on rotor thermal capacity and stall time. The best rule, by far, is to minimize the number of starts because each start reduces the life of the motor."
- **Basler: loss of phase, unbalance, undervoltage and phase reversal as source-induced problems; rapid reversing and jogging as operation-induced**
  - Source: Motor Protection Application Guide. https://www.basler.com/resource-hub/applications/Application-Guide-Motor-Protection?_nonce=b9c127bc97
  - Quote: "Source-Induced • Loss of phase or phases • Voltage unbalance • Overvoltage • Undervoltage • Phase reversal • Out-of-step condition resulting from system disturbance Operation-Induced • Closing out of phase • High duty cycle • Jogging • Rapid reversing"
- **Wiley paper: a three-phase motor can keep running with a phase lost, current in the other phases rises, a single-phased motor cannot be started**
  - Source: Protection System Design of Induction Motor for Industries - Shaikh - 2022 - Modelling and Simulation in Engineering - Wiley Online Library. https://onlinelibrary.wiley.com/doi/10.1155/2022/7423018
  - Quote: "It is possible for the motor to continue to run even if one or more of the phases that power it are disconnected. Phase failure or single phasing is the term for this. Vibrations will continue to occur if one of the three phases of a three-phase motor is lost. In the remaining phases, the current will likewise increase significantly, causing the motor components to overheat inside."
- **Wiley paper: after single phasing and a restart attempt, 6 to 8 times running current is drawn and the motor is destroyed**
  - Source: Protection System Design of Induction Motor for Industries - Shaikh - 2022 - Modelling and Simulation in Engineering - Wiley Online Library. https://onlinelibrary.wiley.com/doi/10.1155/2022/7423018
  - Quote: "Single phasing can occur when the motor is running; however, the motor cannot be started under this condition because it is unable to rotate."
- **Wiley paper: a locked rotor takes the winding insulation to its thermal limit in seconds**
  - Source: Protection System Design of Induction Motor for Industries - Shaikh - 2022 - Modelling and Simulation in Engineering - Wiley Online Library. https://onlinelibrary.wiley.com/doi/10.1155/2022/7423018
  - Quote: "Winding insulation can reach its thermal limit in a matter of seconds."
- **Wiley paper: causes of overheating listed (mechanical overload, stall, low supply, lost phase, unbalance, voltage restore)**
  - Source: Protection System Design of Induction Motor for Industries - Shaikh - 2022 - Modelling and Simulation in Engineering - Wiley Online Library. https://onlinelibrary.wiley.com/doi/10.1155/2022/7423018
  - Quote: "(1) Overloading of mechanical systems * (2) Stall of the motor’s gearbox * (3) Low level of power supply * (4) Reducing the number of supply phases * (5) Supply lines that are out of balance * (6) Rebuilding of the supply voltage after a sudden drop in voltage"
- **SEL-710: load jam trips quickly to prevent overheating from stall; starts per hour and time between starts for frequent starting**
  - Source: SEL-710 Motor Protection Relay. https://selinc.com/api/download/106868
  - Quote: "Load-jam protection trips the motor quickly to prevent overheating from stall conditions. The relay uses settable starts-per-hour and minimum time-between-starts protection functions to provide frequent-starting protection."
- **SEL-710: a speed switch adds locked rotor protection; start monitoring independent of the thermal model**
  - Source: SEL-710 Motor Protection Relay. https://selinc.com/api/download/106868
  - Quote: "When the motor is equipped with a speed switch, you may want to provide additional locked rotor protection by using the relay speed switch input. The relay can issue a warning or trip signal if the speed switch is not closed within the speed switch time delay after the motor start begins."
- **eCampus Ontario: replica thermal element matches the heating characteristic; inverse time relays over- and under-protect**
  - Source: Part 6 – Motor Protection Devices – PEG-3722 Electrotechnology. https://ecampusontario.pressbooks.pub/electrotechnology/chapter/part-6-motor-protection-devices
  - Quote: "the replica type overload element provides the best protection as its time-current characteristic nearly matches the heating characteristic of a motor over the full range of overcurrent, Referring to Fig. 38, the inverse-time overcurrent relay will tend to overprotect at low currents and underprotect at high currents."
- **eCampus Ontario: stator overheating is caused by overload, stalled rotor or unbalanced currents**
  - Source: Part 6 – Motor Protection Devices – PEG-3722 Electrotechnology. https://ecampusontario.pressbooks.pub/electrotechnology/chapter/part-6-motor-protection-devices
  - Quote: "Caused by overload, stalled rotor, or unbalanced stator currents. Three-phase motors should have an overload element in each phase."
- **eCampus Ontario: bimetal spirals trip on more than 12 percent unbalance**
  - Source: Part 6 – Motor Protection Devices – PEG-3722 Electrotechnology. https://ecampusontario.pressbooks.pub/electrotechnology/chapter/part-6-motor-protection-devices
  - Quote: "if any spiral moves differently from the others due to more than 12% unbalance, contacts meet and trip the supply breaker."
- **PDH-Pro: ground fault detection on insulated systems, no fault current on the first fault, still vital to locate it**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "Ground fault detection causes problems on insulated ground systems since no ground fault current flows in the case of single ground fault. Nevertheless, detection is still important since over-voltages appear on healthy phases and it is vital to locate and clear the fault before a fault happens."
- **PDH-Pro: stator windings are in earthed metal so a failure soon involves ground and trips instantaneous earth fault protection**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "Since the stator windings are totally enclosed in earthed metal the failure would soon involve ground, which would then trip the instantaneous earth fault protection."
- **PDH-Pro: star-delta start, the relay sees full line current in start but 57 percent in run**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "During motor starting, the motor windings transfer full line current. However, in the ‘run’ condition, they transfer only 57% of the current detected by the protection relay."
- **PDH-Pro: hot and cold starts recognised, time between starts lets the motor cool**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "By using information kept in the motor thermal replica, ‘hot’ and ‘cold’ starts can be recognized. Also time delay may be defined between consecutive starts to allow the motor to cool down"
- **PDH-Pro: short duration overloads may not harm but prolonged overloads of several percent age the insulation**
  - Source: EE-06-929 AC Motor Protection. https://pdh-pro.com/wp-content/uploads/2018/11/EE-06-929.pdf
  - Quote: "prolonged overloads of only several percent may end in premature ageing and insulation fault."
- **US DOE motor tip sheet: current unbalance is 6 to 10 times the voltage unbalance**
  - Source: Eliminate Voltage Unbalance - Department of Energy. https://www.energy.gov/sites/prod/files/2014/04/f15/eliminate_voltage_unbalanced_motor_systemts7.pdf
  - Quote: "Voltage unbalance causes extremely high current unbalance. The magnitude of current unbalance may be 6 to 10 times as large as the voltage unbalance."
- **US DOE motor tip sheet: keep voltage unbalance at the motor terminals under 1 percent; more means derating**
  - Source: Eliminate Voltage Unbalance - Department of Energy. https://www.energy.gov/sites/prod/files/2014/04/f15/eliminate_voltage_unbalanced_motor_systemts7.pdf
  - Quote: "Voltage unbalance at the motor terminals can cause current unbalance that is far out of proportion to the voltage unbalance. Unbalanced currents lead to torque pulsations, increased vibrations and mechanical stresses, increased losses resulting in lower efficiency, and motor overheating, which reduces winding insulation life."
- **US DOE motor tip sheet: extra temperature rise is about twice the square of the percent unbalance**
  - Source: Eliminate Voltage Unbalance - Department of Energy. https://www.energy.gov/sites/prod/files/2014/04/f15/eliminate_voltage_unbalanced_motor_systemts7.pdf
  - Quote: "Total Temperature Rise = Balanced Temperature Rise x (1 + 2 x (% Voltage Unbalance) 2 /100)"
- **US DOE motor tip sheet: unbalance can show as 120 Hz vibration**
  - Source: Eliminate Voltage Unbalance - Department of Energy. https://www.energy.gov/sites/prod/files/2014/04/f15/eliminate_voltage_unbalanced_motor_systemts7.pdf
  - Quote: "Winding insulation life is reduced by one-half for each 10°C increase in operating temperature."
- **Hitachi Energy: a small voltage unbalance gives a much larger current unbalance, about 6 times at 1 percent**
  - Source: Motor Protection using 670 series. https://api.publisher.hitachienergy.com/v1/documents/download?Action=download&DocumentNumber=1MRG602516&DocumentPartId=&DocumentRevisionId=A&LanguageCode=en&sasKey=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE3OTUyNTExNjV9.aQR4UCl4QtV_n_QRYmZtTqqPRzQDYm8rA8B2Vs-n8fc
  - Quote: "A small percentage of voltage unbalance can lead to a significantly larger percentage of current unbalance."
- **EPRI: loss of phase monitors on large motors because the condition may not be obvious**
  - Source: PQ TechWatch - Understanding the Causes and Impacts of Voltage Unbalance. https://restservice.epri.com/publicdownload/000000003002010425/0/Product
  - Quote: "Facilities should install loss of phase monitors at the facility level and on large motors, as this loss of phase condition may not be obvious and motors could suffer damage if allowed to operate in this condition."
- **Schneider: a bimetal relay has only a limited differential phase-loss help; an electronic relay trips in under 3 seconds and warns of a supply problem**
  - Source: Phase Loss and Phase Unbalance - 9065CT9701 Overload Relays and Thermal Units Catalog. https://productinfo.se.com/9065ct9701_catalog/9065ct9701-overload-relays-and-thermal-units-catalog/English/9065CT9701%20Overload%20Relays%20and%20Thermal%20Units_0000354340.xml/$/PhaseLoss-46AEF2E1
  - Quote: "The bimetallic device offers a limited form of phase loss protection by means of a differential tripping mechanism, where the device trips slightly faster when an overload is detected on only two of the phases. This device contrasts with an SSOLR with phase loss protection, which trips in less than 3 seconds and alerts the operator of a potential distribution system problem in advance of motor failure."

### 4.8 Stopping and braking: coasting, DC injection, dynamic, regenerative, plugging
Sources list four electronic braking methods and agree on each. **Coasting** is the default; a high-inertia load can take a
long time and be a hazard. **DC injection**: AC off, DC into the stator, a stationary field, braking by induced rotor currents;
the heat is in the motor and drive; not for holding; not fail-safe. **Dynamic braking**: the motor works as a generator into a
braking resistor; best for occasional braking. **Regenerative braking**: the energy returns to the supply; best for frequent
stops and overhauling loads (cranes lowering, elevators), and the braking force falls with speed, so DC injection often
finishes the stop. **Plugging**: reverse the supply while it is turning; "the most powerful"; current like a start; needs a
zero-speed device to remove the supply at the instant of reversal. All electronic braking depends on the drive and on the
supply, and a holding brake must be fail-safe (spring applied, released by power); a marine windlass in the sources has an
integral fail-safe disc brake. Soft starters can give a soft stop and a dynamic brake as an option. Marine tie-in: the
windlass, winches and cranes in 7.3.

- **Control.com: four electronic AC braking methods listed**
  - Source: AC Motor Braking | Variable-speed Motor Controls and Drives | Textbook. https://control.com/textbook/variable-speed-motor-controls/ac-motor-braking
  - Quote: "DC injection * Dynamic braking * Regenerative braking * Plugging DC injection uses the technique of energizing the stator windings with low-current DC instead of high-current AC as is the case when the motor runs. Dynamic braking works the motor as a generator, dissipating energy through a resistive load. Regenerative braking also works the motor as a generator, but instead of wasting energy in the form of resistive heating, a regenerating motor drive pumps that energy back into the power supply grid where it may be used by other loads. Lastly, plugging works by applying reverse power to the motor, and is the most aggressive means of bringing any motor to a halt."
- **Control.com: plugging is the most powerful braking, the same as reversing thrust**
  - Source: AC Motor Braking | Variable-speed Motor Controls and Drives | Textbook. https://control.com/textbook/variable-speed-motor-controls/ac-motor-braking
  - Quote: "Plugging is the most powerful method of braking an electric motor, consisting of actively applying power to the motor in the opposite direction of its rotation. This is analogous to reversing the engine thrust of a power boat or an airplane in order to quickly bring it to a halt."
- **Instrumentationtools: all the electronic braking depends on the drive and the line power; keep another method for power loss**
  - Source: AC Motor Braking. https://instrumentationtools.com/ac-motor-braking/
  - Quote: "A significant disadvantage of electronic braking techniques is that they all depend on the proper function of the motor drive, and in some cases the AC line power as well. If a VFD’s braking ability depends on the presence of AC line power, and that line power suddenly is lost, the VFD will have no braking capacity at all! This means a large motor might suddenly have no ability to brake in the event of a power outage or a tripped circuit breaker, which could be a serious safety issue in some applications. In such cases, one must ensure the presence of other (alternative) braking methods to function in the event of line power failure."
- **Instrumentationtools: DC injection makes a stationary field, braking force by Lenz law in the rotor**
  - Source: AC Motor Braking. https://instrumentationtools.com/ac-motor-braking/
  - Quote: "If a spinning AC induction motor’s stator coils are energized with DC rather than AC, the rotor will find itself spinning inside a stationary magnetic field. This causes currents to be induced in the rotor bars, which in turn causes a braking force to develop in the rotor in accordance with Lenz’s Law."
- **Instrumentationtools: dynamic braking needs a resistor and a chopper to stop the DC bus rising**
  - Source: AC Motor Braking. https://instrumentationtools.com/ac-motor-braking/
  - Quote: "Without a place for this energy to dissipate, however, there will be little braking effort, and the capacitor will be quickly destroyed by the excessive DC bus voltage. Therefore, in order for dynamic braking to work, the VFD must be equipped with a braking resistor to dissipate the received energy. A special transistor rapidly switched on and off to regulate DC bus voltage ensures the capacitor will not be harmed, and that the braking is effective."
- **Instrumentationtools: regenerative braking returns the energy to the AC line**
  - Source: AC Motor Braking. https://instrumentationtools.com/ac-motor-braking/
  - Quote: "Regenerative braking takes the concept of dynamic braking one step further, in converting the DC bus over-voltage into usable AC power to be placed back on the AC line for other AC devices to use."
- **KB Electronics: coast to stop and a high inertia load can take a long time and be a hazard**
  - Source: DC Injection Braking. https://moen.nidec.com/drives/-/media/Project/Nidec/KB/documents/white-papers/kb-electronics-dc-injection-braking-may-2018.ashx?la=en
  - Quote: "In applications where a high inertia load is present, it can take a long and undesirable amount of time for the motor to stop, which may pose safety hazards due to rotating machinery."
- **Motion Control Tips: dynamic braking for periodic braking, regenerative for frequent stops or overhauling loads**
  - Source: What is DC injection braking and how does it compare with other methods?. https://www.motioncontroltips.com/what-is-dc-injection-braking-and-how-does-it-compare-with-other-methods
  - Quote: "Dynamic braking is best for applications that require only periodic braking without high heat dissipation demands, while regenerative braking is best for applications with frequent stops and starts or overhauling loads."
- **Motion Control Tips: DC injection is combined with the others for the last of the stop; thermal problems alone**
  - Source: What is DC injection braking and how does it compare with other methods?. https://www.motioncontroltips.com/what-is-dc-injection-braking-and-how-does-it-compare-with-other-methods
  - Quote: "A drawback of both dynamic braking and regenerative braking is that the braking force decreases as the motor (rotor) slows down. DC injection brakes are often used in conjunction with dynamic or regenerative braking systems to provide the final braking power required to fully stop the motor and load. And because DC injection brakes can cause thermal problems for the motor and drive, the use of dynamic or regenerative braking in the beginning, together with DC injection braking at the end of the stop, reduces the risk of overheating while providing fast, complete stopping"
- **DigiKey: DC injection rarely used to hold loads; dynamic for occasional braking; regenerative for overhauling loads like elevators**
  - Source: Regenerative Braking on Motor-Driven Axes | DigiKey. https://www.digikey.com/en/articles/regenerative-braking-on-motor-driven-axes
  - Quote: "Dynamic braking (based on cost-effective braking resistors) is most suitable for low-duty automated axes needing occasional braking or reversals. Regenerative braking is suitable for automated axes needing: * Frequent stops and starts * The actuation of overhauling loads that cause rotor rpm to exceed the motor speed — as on elevators and incline conveyors"
- **Electrical Academia: eddy-current and dynamic braking only hasten slowing, a mechanical brake is still needed to hold**
  - Source: Induction Motor Braking Methods | Dynamic, Regenerative, Plug Braking. https://electricalacademia.com/induction-motor/induction-motor-braking-methods/
  - Quote: "Like the eddy-current disc method, it only hastens the slowing process and cannot bring the induction motor to a complete stop. A mechanical braking system is still needed as a holding brake."
- **Electrical Academia: regenerative braking in AC is for overhauling loads like cranes lowering**
  - Source: Induction Motor Braking Methods | Dynamic, Regenerative, Plug Braking. https://electricalacademia.com/induction-motor/induction-motor-braking-methods/
  - Quote: "For AC working, its main use is in controlling overhauling loads, for example, cranes lowering heavy loads."
- **ABB handbook: on a soft stop the thyristors lower the voltage over the set stop ramp time**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "Stop: The thyristors are fully conducting and when soft stopping, they decrease the voltage according to the set ramp time for stop."
- **Motion Control Tips: DC injection needs AC removed first, energy is heat in the motor, not fail-safe**
  - Source: What is DC injection braking and how does it compare with other methods?. https://www.motioncontroltips.com/what-is-dc-injection-braking-and-how-does-it-compare-with-other-methods
  - Quote: "Before DC injection braking can begin, the AC power to the motor stator must be disconnected — typically by the opening of a relay."
- **Motion Control Tips: DC injection can hold a load but is not generally recommended, not fail-safe**
  - Source: What is DC injection braking and how does it compare with other methods?. https://www.motioncontroltips.com/what-is-dc-injection-braking-and-how-does-it-compare-with-other-methods
  - Quote: "Although DC injection braking can be used to hold a load stationary, it’s not generally recommended due to heat generated in the motor. And because DC injection brakes require a constant power supply, they’re not considered fail-safe devices."
- **Electrical Academia: braking systems, a crane may slow dynamically and hold with a solenoid brake that is fail-safe**
  - Source: Induction Motor Braking Methods | Dynamic, Regenerative, Plug Braking. https://electricalacademia.com/induction-motor/induction-motor-braking-methods/
  - Quote: "For example, an overhead crane might use the dynamic method for slowing down a load, and a solenoid-operated mechanical brake for holding the load stationary."
- **Electrical Academia: the mechanical brake has to be fail-safe, applied when power is removed**
  - Source: Induction Motor Braking Methods | Dynamic, Regenerative, Plug Braking. https://electricalacademia.com/induction-motor/induction-motor-braking-methods/
  - Quote: "the mechanical brake has to be fail-safe by being applied automatically when power is removed. This is a protection in the event of a power failure."
- **Electrical Academia: plugging is a sudden and almost violent method; one plugging stop is about three normal starts**
  - Source: Induction Motor Braking Methods | Dynamic, Regenerative, Plug Braking. https://electricalacademia.com/induction-motor/induction-motor-braking-methods/
  - Quote: "It is a sudden and almost violent method for bringing a motor to a complete stop. The actual time taken depends on the amount of inertia in the accompanying machine. In order to use plugging as a stopping mechanism, some means must be provided to remove all power from the motor at the instant of change in direction. This can be done with a friction-operated single-pole changeover switch mounted on the induction motor driving shaft. Another method uses an eddy-current disc rotating between magnets to activate contacts, which in turn control the main contactors. ... The rotor bars also have extra mechanical forces exerted on them. Again, if it is necessary, some mechanical brake may have to be applied to hold the machine in position. One plugging stop is generally recognized as being equivalent to about three repetitive normal starts."
- **Electrical Academia: plugging needs a means to remove all power at the instant of change in direction (zero-speed switch)**
  - Source: Induction Motor Braking Methods | Dynamic, Regenerative, Plug Braking. https://electricalacademia.com/induction-motor/induction-motor-braking-methods/
  - Quote: "some means must be provided to remove all power from the motor at the instant of change in direction."
- **Electrical Academia: current when plugging is almost equal to the normal starting current**
  - Source: Induction Motor Braking Methods | Dynamic, Regenerative, Plug Braking. https://electricalacademia.com/induction-motor/induction-motor-braking-methods/
  - Quote: "the amount of current flowing when plugging is applied is almost equal to the normal starting current. Also, the starting current flow is applied for almost the same length of time as normal starting."
- **DigiKey: dynamic braking converts the rotor energy to heat in resistors; coasting is out of control and can take a long time**
  - Source: Regenerative Braking on Motor-Driven Axes | DigiKey. https://www.digikey.com/en/articles/regenerative-braking-on-motor-driven-axes
  - Quote: "Coasting continues until kinetic energy is expended, which can take quite a long time — and poses a risk of machine damage or personnel injury in the meantime."
- **DigiKey: regenerative braking feeds energy back and the motor works as a generator**
  - Source: Regenerative Braking on Motor-Driven Axes | DigiKey. https://www.digikey.com/en/articles/regenerative-braking-on-motor-driven-axes
  - Quote: "it effectively makes the motor work as a generator in quadrant two and four of the motion-control speed-torque plane when commanded torque and rotation are in opposite directions."
- **DigiKey: DC injection is limited by heat and rarely used to hold loads or as a failsafe brake**
  - Source: Regenerative Braking on Motor-Driven Axes | DigiKey. https://www.digikey.com/en/articles/regenerative-braking-on-motor-driven-axes
  - Quote: "The main limiting factor of dc-injection braking is how much braking-induced heat a motor and its associated electronics can dissipate without sustaining thermal damage. That restricts the magnitude and length of time that braking current can be applied. No wonder that dc-injection braking is rarely used to hold loads or serve as failsafe brake systems."

---

## 5. Prerequisites: what this topic leans on
My reading, from the built-course briefs (section 3.6) and the sources above. **Dan has**: three-phase currents, star and
delta, √3 and phase against line current (AC circuits); the induction motor, slip, the DOL starter and the VSD (Motors);
control schematics and the interlocked pair (Reading drawings); the thyristor and phase control (Electronics); torque, inertia
and run-up (Mechanics and materials); heating, cooling and thermal time constants (Heat and fluids; exponentials for the
heating curve); squares and ratios (Powers and roots, Proportional reasoning); insulated systems and the first earth fault
(Insulated systems and earth faults). From the Brilliant benchmark, Circuits teaches the basics of current, voltage,
resistance and power in series and parallel, none of which this course re-teaches.
**To teach inline** (small): the 1/√3 of voltage and the one third of current in star in the same screen as the torque square
rule; the thermal model of a motor as a single heat store (one equation, I squared times t, from Heat and fluids); the idea of
negative-sequence current as "a field the wrong way round", in words, with the formula left out; trip class as a time at a
current. **Not to teach**: PLC logic, control loops, process instrumentation, motor testing and condition monitoring, feeder
discrimination, drive internals (the drive is the Motors course's).

- **Brilliant Circuits teaches current, voltage, resistance and power as its core**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Topics covered * Current * Voltage * Resistance * Power * Series and Parallel Circuits"

---

## 6. Misconceptions and learning science

### 6.1 Research on student ideas about circuits
Examiner reports (AQA, OCR), NCTM and Bitesize's named mistakes cover maths and school science, not this ground; I searched
for none that fit and found none, so a source of that kind is **UNCONFIRMED** for this topic. The sources that do fit are
physics education research on circuits and the practitioner sources in 6.3. Two research results matter: ideas such as
"sequential reasoning" (thinking a change in one place affects only what is "downstream") and "current consumption" (current
is used up) do not go away with age and instruction, and everyday language keeps them alive. My reading: both bite on control
circuits, where a coil "downstream" of a contact only matters if you follow the loop, and a motor "uses up" current as it speeds up.
The other result is the resource view: build on what a learner already has (the "seeds") instead of only listing errors.

- **Students’ ideas about circuits persist: sequential reasoning and current consumption rise even among undergraduates**
  - Source: Prevalence and consistency of student ideas on simple dc circuits: A comparison between high school and undergraduate students | Phys. Rev. Phys. Educ. Res.. https://journals.aps.org/prper/abstract/10.1103/z1dd-kvk1
  - Quote: "Notably, certain ideas well documented in the literature, such as “sequential reasoning” and “current consumption,” are significantly more prevalent among undergraduates."
- **Same study: everyday experience and language may reinforce certain ideas over time**
  - Source: Prevalence and consistency of student ideas on simple dc circuits: A comparison between high school and undergraduate students | Phys. Rev. Phys. Educ. Res.. https://journals.aps.org/prper/abstract/10.1103/z1dd-kvk1
  - Quote: "these findings suggest that everyday experiences and language may reinforce certain student ideas over time."
- **Resource view: build on productive ideas rather than only list misconceptions**
  - Source: Student conceptual resources for understanding electric circuits | Phys. Rev. Phys. Educ. Res.. https://journals.aps.org/prper/abstract/10.1103/PhysRevPhysEducRes.20.020128
  - Quote: "In this paper, we take a resource-oriented approach to identifying common student ideas about circuits by characterizing ideas we see as generative “seeds of science” that could form the basis of more sophisticated understandings."

### 6.2 Learning science: what to build into the lessons
Predict, then watch (predict-observe-explain with a simulation did better than a plain version in one controlled study);
diagnose a wrong example next to a worked one (erroneous examples against worked examples helped in two classroom studies,
though "ungraded" troubleshooting beat "graded" in a third); troubleshooting a circuit is itself modelling; transfer to a new
problem is the weak point of worked examples, so end each lesson with an unfamiliar case; and the one quote I could not keep
(a real circuit alongside a simulation gave better understanding than a simulation alone: **UNCONFIRMED** as a quote, abstract
only). My reading: every lesson ends in a fault to find (a motor that trips, a contactor that chatters), after a prediction.

- **Troubleshooting erroneous examples against worked examples (8th grade circuits)**
  - Source: Learning from troubleshooting activities when contrasting erroneous examples with worked examples in the physics classroom - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ab9e1b
  - Quote: "Research indicates that troubleshooting activities that require students to reflect on pre-prepared erroneous examples, i.e. erroneous solutions to problems that correspond to common naïve ideas, impact their learning positively."
- **Productive failure study: ungraded troubleshooting led to better learning than graded**
  - Source: Effectiveness of troubleshooting activities in the instruction phase of productive failure in 8th-graders studying simple electric circuits - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ada9ac
  - Quote: "Contrary to predictions, the ungraded-troubleshooting activities led to better learning outcomes."
- **Worked examples help initial learning; transfer to dissimilar problems is the challenge**
  - Source: Worked Examples and Transfer: An Integrative Review, Design Framework, and Practitioner Checklist | Educational Psychology Review | Springer Nature Link. https://link.springer.com/article/10.1007/s10648-026-10206-8
  - Quote: "While their benefits for initial skill acquisition are clear, promoting transfer – the application of learned principles to novel, dissimilar problems – remains a key challenge."
- **Electric-circuit transfer: require predictions, evidence tests, representation comparisons, model revision and unaided transfer**
  - Source: Learning transfer in electric circuits: representations and epistemic agency during AI-supported inquiry - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/aec1b0
  - Quote: "require predictions, evidence tests, representation comparisons, model revision and unaided transfer tasks."
- **Predict-observe-explain tasks with simulations improved achievement**
  - Source: An experimental study exploring the effects of predict–observe–explain method supported with simulations: Research in Science & Technological Education: Vol 43, No 2. https://www.tandfonline.com/doi/abs/10.1080/02635143.2023.2296458
  - Quote: "The results showed that the experimental group outperformed the control group regarding physics achievement."
- **Troubleshooting engages students in the core practice of modeling**
  - Source: Investigating the role of model-based reasoning while troubleshooting an electric circuit | Phys. Rev. Phys. Educ. Res.. https://link.aps.org/doi/10.1103/PhysRevPhysEducRes.12.010137
  - Quote: "we demonstrate that troubleshooting engages students in the core scientific practice of modeling."

### 6.3 Misconceptions and mistakes, by skill (with the source for each)
**Control circuit.** "The stop button should be normally open": no, normally closed fails safe (AAC; ACC Automation
guide). Pressing both reversing buttons: shorts two phases (AAC). **Starting.** "Reduced voltage just cuts current":
it cuts torque as the square (ABB handbook). "The ramp time is the start time": no (ABB handbook, below). **Star-delta.**
Setting the overload to the nameplate current when it sits in the winding leaves the motor unprotected (EDWartens citing
Siemens). **Overload.** Reading the dial as the trip current, stacking a code margin on top of the relay's own, setting the 230 V
figure on a 480 V supply, and turning the dial up to stop the trips: all from the practitioner page below. "The overload relay also protects against a short circuit": no (Siemens FAQ, IQ Electro).
**Protection.** "A motor with a lost phase stops": it may keep running while it overheats (Wiley paper). **Braking.** "DC injection can hold the load": not recommended, not fail-safe (Motion Control Tips). Other mistakes I saw
and could not keep as quotes (welded contacts; NEMA against IEC basis) are **UNCONFIRMED**.

- **Practitioner mistake: reading the relay dial as the trip current**
  - Source: Thermal overload relay: what to set it to and why it trips. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "Put 5.8 on it, because that number catches the eye first or the relay came out of a 230 V panel, and it won't trip until about 6.6 A. More than twice the motor's rated current."
- **Practitioner mistake: overload relay does not protect a short circuit**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "Does a thermal overload relay protect against a short circuit? No. The fuses or breaker on the branch clear the short. The relay handles sustained overcurrent."
- **Mistake: assuming the setting should be the motor current at 230 V on a 480 V panel (dual-voltage nameplate)**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "Dual-voltage motor nameplate, 208-230/460 V and 6.2-5.8/2.9 A, next to a relay dial set to 2.9 A _Example nameplate. On a 480 V panel the thermal overload relay goes to 2.9 A, not to the 230 V figure."
- **Where the relay sits decides the setting: in series with the star-delta windings it is set to 0.58 times FLA**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "Wye-delta, relay in series with the motor windings | 0.58 × FLA, because only 1/√3 of the motor current flows through it"
- **Practitioner mistake: turning the dial up to stop the trips**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "The dial got turned up to stop the trips."
- **Practitioner mistake: relay tripped but the motor still running (jumpered 95-96 or welded contacts)**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "Relay tripped, motor still running: 95-96 isn't in the coil circuit, somebody jumpered it, or the contactor tips welded."
- **Practitioner view: a relay with a lost phase trips faster on purpose; trips with good amps on all legs mean a wrong dial or dual-voltage mixup**
  - Source: Thermal Overload Relay. https://iqelectro.com/blogs/news/thermal-overload-relay
  - Quote: "Trips fast on an ordinary day | Lost phase: a blown fuse or an open connection | Voltage and current on all three phases. Phase-loss-sensitive relays trip faster on purpose"
- **ABB handbook names a common misunderstanding: the start ramp time is not the motor start time**
  - Source: Softstarter Handbook. https://library.e.abb.com/public/6b4e1a3530814df0c12579bb0030e58b/1SFC132060M0201.pdf
  - Quote: "A common misunderstanding is that this parameter sets the start time, that is the time for the motor to reach full speed. This is not true. The start ramp parameter only sets the time until the softstarter ap- plies full voltage to the motor. If the motor is unloaded, the start time for the motor will probably become shorter than the set ramp time. And if the motor is heav- ily loaded, the start time will probably be- come longer."

---

## 7. Where it is used for an electrician going into marine engineering

Each use with a quote from a reachable page. These are public classification and regulation texts and public articles; none
is about a particular boat. (Polish Register of Shipping rules are one register's rules, for sea-going ships in Part VIII and
inland vessels in Part VII; other registers may differ.)

### 7.1 What the rules ask of motor starters
The pattern in these rules: every motor over 0.5 kW has short-circuit and overload protection and no-voltage protection; overload
may sit in the starter; overload is set between 105 and 125% of rated current; remote stops for fuel pumps and fans outside
the machinery space; a fire pump is allowed no thermal overload trip; steering gear gets short-circuit protection only; starting
only from the stop position and no restart after a safety stop until reset. Each is a design rule that needs the ideas in this
course to explain.

- **Polish Register: motors over 0.5 kW need short-circuit and overload protection, and no-voltage protection**
  - Source: Part VIII – Electrical Installations and Control Systems – July 2026 (MOR). https://prs.pl/wp-content/uploads/mor_p8.pdf
  - Quote: "8.3.1 Outgoing feeders from switchboards supplying electric motors rated at over 0.5 kW shall be provided with means of protection against short-circuit currents and overloads, as well as with no-voltage protection if motors need not be automatically re-started."
- **Polish Register: overload and no-voltage protection may sit in the starter**
  - Source: Part VIII – Electrical Installations and Control Systems – July 2026 (MOR). https://prs.pl/wp-content/uploads/mor_p8.pdf
  - Quote: "It is admissible for overload and no-voltage protective devices to be installed in the motor starting apparatus."
- **Polish Register: remote stops for oil and fuel pumps and ventilation fans from outside the machinery space**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "5.4.2 The electric motors for oil and fuel pumps, oil separators and ventilation fans serving machinery room are to be provided with remote switching devices fitted at locations readily accessible from the main deck, but outside the machinery rooms."
- **Polish Register: local start of fire and bilge pumps even if their remote control fails**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "5.4.3 The local starting of fire and bilge pumps is to be possible even in case of failure in their remote control circuits."
- **Polish Register: mooring winch overload protection for the mooring speeds**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "5.3.4 In anchor and mooring winch at the speed steps intended for mooring operations, not intended for anchor lifting, provision is to be made for appropriate overload protection of electric motor."
- **Polish Register (inland): anchor and mooring drives, squirrel-cage motors must withstand stalling for 30 s (windlass) and 15 s (mooring winch)**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "The alternating-current squirrel-cage electric motors for driving the wind- lasses and mooring winches are to withstand, after 30-minute operation at the rated load, the stalling in ”on” position at the rated voltage for at least 30 seconds for windlasses and at least 15 seconds for mooring winches."
- **Polish Register (inland): control gear must allow starting an electric motor only from the stop position**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "5.1.11 The machine control gear employed is to enable starting an electric motor only from the stop position."
- **Polish Register (inland): automatic control systems must not restart machinery after a safety stop until reset**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "16.2.3.7 Each automatic or remote control system is to prevent the automatic restart of controlled machinery after its stopping by the safety system. Restart should be possible after manual reset"
- **Polish Register (inland): overload and short-circuit protection is not to operate on starting currents**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "Overload and short-circuits protection is not to operate under the effect of starting currents of the protected devices."
- **Polish Register (inland): winch drives that put safety at risk need safety couplers to cut the power**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "5.1.10 Electric drives of the machinery and devices for which, in order to avoid damage or break-down, movement limits are required, are to be provided with limit switches that would ensure effective disconnecting of the electric motor."
- **Polish Register (inland): a non-manoeuvring isolating switch for each motor of 0.5 kW and more**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "5.1.14 For each electric motor rated at 0.5 kW and more and its control gear, a non- manoeuvring switch to disconnect the power supply is to be provided. If the control gear is mounted on the main switchboard or on any other switchboard in the same compartment and can be seen from the place of installation of the electric motor, then for this purpose it is permitted to use a non-manoeuvring switches mounted on the switchboard."
- **Polish Register (inland): steering gear motors get short-circuit protection only, with overload alarms**
  - Source: Part VII – Electrical Equipment and Automation – October 2025 (SRL). https://prs.pl/wp-content/uploads/srl_p7.pdf
  - Quote: "8.4.1 Only short-circuit current protection is to be provided for electric motors and control systems of electric and electro-hydraulic steering gear. Visual and audible alarms warning of motor overload and voltage failure in any of the phases are to be provided."

### 7.2 The US Coast Guard on low-voltage release and protection
46 CFR 111.70-3: low-voltage release (the motor restarts itself when voltage returns) against low-voltage protection (it does
not), by service. Connects to three-wire against two-wire control in 4.1 and to the generator starting-load point in 4.3.

- **US 46 CFR 111.70-3: low-voltage release and low-voltage protection on ship motor controllers**
  - Source: eCFR :: 46 CFR 111.70-3 -- Motor controllers and motor-control centers.. https://www.ecfr.gov/current/title-46/chapter-I/subchapter-J/part-111/subpart-111.70/section-111.70-3
  - Quote: "Each motor controller for a fire pump, elevator, steering gear, or auxiliary that is vital to the vessel's propulsion system, except a motor controller for a vital propulsion auxiliary which can be restarted from a central control station, must have low-voltage release if automatic restart after a voltage failure or its resumption to operation is not hazardous."

### 7.3 Pumps, fans, compressors, winches and windlasses in marine practice
Soft starters on large marine motors (pumps, compressors, conveyors); the current and torque peaks load the generators; winches
and windlasses use high-starting-torque motors with a fail-safe brake; overload protection at the starter, set between 105 and
120% of rated current; a starter's breaking capacity is limited to about six to eight times its rating; an undervoltage trip so
motors are not all on when supply returns. The US Coast Guard assessment guidelines name "repair faulty motor controller" as a
practical task for an engine watch officer.

- **DieselShip: soft starters on large marine motors; pumps, compressors and conveyors**
  - Source: Electronic soft starting of large marine motors - DieselShip UK. https://dieselship.co.uk/marine-electro-technology-marine-technical-articles/electronic-soft-starting-of-large-marine-motors
  - Quote: "Many of the applications to which soft starters are applied fall into general categories of pumps, compressors, and conveyors. There are a few rules of thumb for each of these uses."
- **DieselShip: torque surges and current peaks load the generators**
  - Source: Electronic soft starting of large marine motors - DieselShip UK. https://dieselship.co.uk/marine-electro-technology-marine-technical-articles/electronic-soft-starting-of-large-marine-motors
  - Quote: "High currents and current peaks lead to high fixed costs charged by the power supply companies (peak current calculation) and to increased mains and generator loads."
- **Marine Electrical Practice: series motors for winches, windlasses and capstans; Ward Leonard for winches**
  - Source: Marine Electrical, Practice [PDF] [3vmjghkekobg]. https://vdoc.pub/documents/marine-electrical-practice-3vmjghkekobg
  - Quote: "Series wound motors are used where a high starting torque is required, such as for engine-turning gear, winches, windlasses and capstans, boat winches, etc."
- **US Coast Guard NVIC task: repair a faulty motor controller (OICEW) is a named practical task**
  - Source: NVIC 17-14 Task 7.2.B. https://stcw.maritime.edu/stcw/2025/tasks/7E2B.html
  - Quote: "Repair faulty motor controller (OICEW)"
- **Marine Electrical Practice: overload protection usually at the motor starter, set between 105 and 120 percent of full load current**
  - Source: Marine Electrical, Practice [PDF] [3vmjghkekobg]. https://vdoc.pub/documents/marine-electrical-practice-3vmjghkekobg
  - Quote: "The overload protection is usually provided at the motor starter (see Chapter 13) and will typically be set to between 105% and 120% of the motor full load current."
- **Marine Electrical Practice: a winch cage motor has starting current limited to about four times, low power factor, several winches affect the generators**
  - Source: Marine Electrical, Practice [PDF] [3vmjghkekobg]. https://vdoc.pub/documents/marine-electrical-practice-3vmjghkekobg
  - Quote: "the starting current is therefore generally limited to about four times full load current b u t the power factor is very low and the combined effect of several winches operated simultaneously may have repercussions on the generator heating."
- **Marine Electrical Practice: windlass with a fail-safe disc brake, spring applied and electromagnetically released, reversing contactors**
  - Source: Marine Electrical, Practice [PDF] [3vmjghkekobg]. https://vdoc.pub/documents/marine-electrical-practice-3vmjghkekobg
  - Quote: "The motor has an integral fitted fall-safe disc brake, spring applied and electro-magnetically released. Power is supplied via reversing contactors."
- **Marine Electrical Practice: thermal overload relays protect the windings; on overload the motor shuts down and the brake applies**
  - Source: Marine Electrical, Practice [PDF] [3vmjghkekobg]. https://vdoc.pub/documents/marine-electrical-practice-3vmjghkekobg
  - Quote: "If the overload is maintained beyond this period the motor will shut down and the brake applied. Thermal overload relays protect the windings."
- **Marine Electrical Practice: motor starter breaking capacity is limited to about six to eight times its rating**
  - Source: Marine Electrical, Practice [PDF] [3vmjghkekobg]. https://vdoc.pub/documents/marine-electrical-practice-3vmjghkekobg
  - Quote: "the motor starter itself will only be capable of interrupting currents of up to six or eight times its rating"
- **Marine Electrical Practice: undervoltage trip so motors are disconnected during a loss of supply, else the generators trip on the total starting current**
  - Source: Marine Electrical, Practice [PDF] [3vmjghkekobg]. https://vdoc.pub/documents/marine-electrical-practice-3vmjghkekobg
  - Quote: "To ensure that loads, particularly motors, are disconnected during a temporary loss of supplies. (Otherwise the generators could be tripped on overcurrent when supplies are restored due to the total starting current of all the connected motors."

---

## 8. Size: how many lessons the benchmarks spend, and which core supports 8 lessons for Dan

### 8.1 Benchmarks' sizes
Brilliant Circuits: 31 lessons in 7 levels (about 4.4 a level; its lessons are short puzzles). Electricity and Magnetism: 9
lessons. AAC: a 6-page Ladder Logic chapter and a 5-page Relays chapter. Benshaw Part 3: roughly 11 numbered sections
on a white paper. ABB Softstarter Handbook: 9 chapters before the applications. So the public benchmarks are short on motor
control itself; the 8 lessons Dan's course allows are about right for a guided tour, not a reference.


### 8.2 The core that supports 8 lessons
Count of kept quotes per scope part: control circuit 10, interlocks 9, starting current 9, star-delta and
autotransformer 15, soft starters 13, overload 27, motor protection relays 39, braking 23. Every one has
enough sources for a lesson. **Proposed eight lessons** (the brief may merge or split): 1 Control circuits beyond the DOL sheet
(two-wire, three-wire, stations, no-volt); 2 Interlocks, reversing and failing safe; 3 Why starting current matters (the
dip, the torque the load needs); 4 Star-delta and autotransformer, and the changeover; 5 Soft starters, and soft starter against
drive; 6 Overload: heat, not current (trip class, thermal memory, thermistors); 7 Motor protection relays (lost phase,
unbalance, stall, earth fault); 8 Stopping and braking. Pressure points: lesson 7 is the biggest (merge unbalance with lost
phase, leave the symmetrical components out), lesson 1 must not repeat Motors lesson 2, and lessons 6 and 7 are where the "marine
rules" evidence (7.1) belongs as screens. If the brief needs to cut to 7, fold 2 into 1. Feeder protection (breaker settings,
discrimination) is for Switchboards, distribution and protection; motor insulation tests and current signature analysis are
for Maintenance and condition monitoring.


---

## 9. Unconfirmed, secondary, and left out
**UNCONFIRMED** (seen, not kept as a checked quote): any Brilliant motor control course (absence); Brilliant Scientific
Thinking leading up to Circuits and the "topics" rename (SECONDARY); the first sections of Benshaw Part 3; WEG's star-delta
disadvantages and DOL categories; IEC 60034-12 as a title quote; Pearson Unit 4021 content lines and Unit 5010 "starting and
braking"; what the EAL Level 3 Diploma says about motor control; ABB Motor Guide's 2.5 times connection transient; Hughes and
Drury's textbook chapter (avoided: copy host); a source for several start and stop stations; the Red Seal welded-contact
page; the AAC relay-logic worksheet; the Jaakkola real-plus-simulation abstract; examiner reports and Bitesize mistakes for this
ground (none found). **SECONDARY**: the City & Guilds 2357 handbook for Dan's EAL qualification; Pearson Unit 5010's descriptor
on a reseller page. **Left out on purpose**: PLCs and ladder-logic programming (instrumentation and control), process control
loops, medium-voltage starters beyond one table, soft starter inside-delta detail, motor testing, anything about a particular
boat or the Royal Navy. **Dropped by the checker**: two Cummins/Stamford generator-set motor starting guides (test-server host).

