# Switchboards, distribution and protection: research notes

Researched 5 Dec 2026 for the Switchboards, distribution and protection course brief (the first course in the Electrical shelf's Supply
systems folder: Switchboards, distribution and protection, Insulated systems and earth faults, Batteries; blurb "How power gets from the
generators to every load at sea: switchboards, breakers, protection relays, fault levels and discrimination."). The brief itself is not
written here; these notes are its evidence. Dan is an electrician and a Royal Navy submariner on the electrical engineering path; next
year he does a Level 3 marine engineering course (general engineering first, then submarine and nuclear propulsion). He asked for
foundations that see him through any new topic, not a remake of that course. Everything below is general marine and industrial
equipment and public standards: nothing here is about how the Royal Navy or a particular boat does it, nothing is from a submarine's own
systems beyond the public outline in CLAUDE.md, and none of Dan's SMQ books was opened. Search results that were naval manuals or naval
load-shedding schemes (a US Navy ship's technical manual chapter on electric power distribution, and a naval-architecture lecture on
mission-priority load shedding) were seen and left out on purpose. Instrumentation, control loops and PLCs (which Dan turned down on
3 Nov) are named only where a sentence needs them.

Every finding has its source title, URL and the exact words, copied from a saved tool result by script (the quotes were not retyped into
this file; this file is generated from `quotes.json`). All of them are listed in `quotes.json` beside this file and were checked with
`node tools/eval/sources.mjs --quotes ... --tools ...` (`failed: 0`). The tool files are in `tools/`. Findings I could not confirm are
marked **UNCONFIRMED**; where only a non-original site said it, **SECONDARY** (trade blogs, lecture notes, and hosts that republish an
original text, such as imorules.com for SOLAS or unicourse.org for Pearson unit descriptors). My own readings are marked "My reading"
and are not quotes. Numbers I computed are marked "computed". Lines from Dan's earlier course briefs in this repo are copied by script
from the brief files and marked "repo file"; they are not tool results, so they are not in `quotes.json`.

Note on the search tool: the checker shortens every saved result (a search to about 12 KB shared by ten results, a fetch to 20 KB,
and a fetch over 20 KB to almost nothing). A page is quoted only where its shortened text keeps the words, which is why many sources
were fetched one at a time after the first searches. Where a good line was seen in a result but the checker cut it, the finding is
marked UNCONFIRMED below and is not in `quotes.json`.

---

## 1. Benchmark: Brilliant, and the nearest public course on power system protection

### 1.1 Brilliant: Circuits
The only electricity course on Brilliant that is still reachable and teaches circuits is `brilliant.org/courses/circuits`. It is **31
lessons and 394 exercises in 7 levels** (levels in order: Circuits, Current, Voltage, Power and Resistance, Circuit Analysis, Comparing
Power, Analyzing Voltage; lesson titles inside each level are in the quotes). It stops at bulbs, series and parallel resistance and
voltage shares: there is no AC, no fault, no breaker and no protection. The page says it "assumes no prior knowledge". Its only
nod toward this course is the second lesson of level 1, titled "Short Circuits" (the lesson itself I did not see, so what it
teaches is **UNCONFIRMED**).
- **Brilliant Circuits: 31 lessons, levels 1 to 2 (current loops, short circuits, the path of least resistance)**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Explore the physics behind electricity. 31 Lessons 394 Exercises Level 1 Circuits Current Loops Short Circuits Choosing Bulbs Splitting Current Level Review Level 2 Current The Path of Least Resistance Bulb Brightness Changing Current Different Bulbs Conserving Current Level Review Level 3 Voltage"
- **Brilliant Circuits levels 3 and 4: voltage, power and resistance**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Level 3 Voltage Voltage Measuring Voltage Voltage Around Paths Branched Voltage Level Review Level 4 Power and Resistance Power and Brightness Deducing Power Resistance Solving for Resistance"
- **Brilliant Circuits levels 5 to 7: circuit analysis, comparing power, analysing voltage**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Level 5 Circuit Analysis Predicting Current Controlling Current Combining Resistance Dividing Resistance Total Resistance Voltage and Resistance Level 6 Comparing Power Resistance and Brightness Relative Resistance Sharing Amps and Volts Parallel Volt Shares Power and Bulb Pairs Level 7 Analyzing Voltage Subtracting Volts Comparing Points Bulbs with Voltage"
- **Brilliant Circuits: description, topics and 'assumes no prior knowledge'**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Build an intuitive understanding of how electric circuits work, and the underlying concepts of current, voltage, resistance and power. Topics covered * Current * Voltage * Resistance * Power * Series and Parallel Circuits Prerequisites and next steps This course assumes no prior knowledge and teaches the key ideas needed to understand electricity and electric circuits, with some fun puzzles to solve along the way."

My reading: a 31-lesson course is far bigger than the eight lessons planned for Dan, and it is pitched below Dan's starting point
(he has AC circuits, Design and verification and more). Its lesson titles follow one habit worth copying: one idea per lesson, and the
idea that carries the next (short circuit, then the path of least resistance, then conserving current) before any rule is named.

### 1.2 Brilliant: Electricity and Magnetism
`brilliant.org/courses/electromagnetism` is **9 lessons, no levels**, all electrostatics (Unlocking Electricity to Parallel Charged
Plates). Its topics-covered list names Kirchhoff's rules, Faraday's law and Maxwell's equations, but the lesson titles stop at
charge and fields, so what the course teaches about circuits and induction is **UNCONFIRMED** (I did not see a lesson).
- **Brilliant Electricity and Magnetism is 9 lessons, electrostatics only**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "9 Lessons Unlocking Electricity The Sand Grain Analogy A Sticky Situation Net Charge Coulomb's Law What are Fields? Charges on a String Ions in Solution Parallel Charged Plates"
- **Brilliant E&M assumes mechanics and Scientific Thinking first**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "This course assumes that you're familiar with forces and energy from Newtonian mechanics. While vectors and their geometric interpretation will be used, they will be developed in context. The course will not require you to evaluate any integrals, though familiarity with integral calculus concepts is helpful. Prerequisites * Classical Mechanics * Scientific Thinking"
- **Brilliant E&M topics covered name Kirchhoff, Faraday and Maxwell but no power system**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "Topics covered * Charge * Coulomb’s Law * Electric Fields * Conductors * Capacitance * Current * Hands-on Experiments * Kirchoff’s Circuit Rules * Ampere’s Law * Faraday’s Law * Lorentz Force Law * Magnetic Fields * Gauss’ Law * Maxwell’s Equations"

### 1.3 Brilliant has nothing on power systems or protection; the nearest public courses
Brilliant's science catalogue (the `brilliant.org/science` page and its educators help page, both seen in search results) lists
circuits and digital circuits as its electrical ground: no course on power distribution, machines or protection is reachable.
Where Circuits sits in a path: the first search result for Brilliant's Scientific Thinking course ended "Up next ... Circuits ...
Jump ahead", so Circuits follows Scientific Thinking, and Electricity and Magnetism lists "Classical Mechanics" and "Scientific
Thinking" as prerequisites (quoted above). The "Up next" line was cut by the checker, so the Scientific Thinking to Circuits step is
**UNCONFIRMED** here; Dan's app already has Scientific Thinking on the science shelf.

So the benchmark for this course is the public power system protection courses and textbooks. Their lesson or chapter lists, in order:
- **GE/Alstom Network Protection and Automation Guide chapter 9: the basic rules for relay co-ordination**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "The basic rules for correct relay co-ordination can generally be stated as follows: • whenever possible, use relays with the same operating characteristic in series with each other • make sure that the relay farthest from the source has current settings equal to or less than the relays behind it, that is, that the primary current required to operate the relay in front is always equal to or less than the primary current required to operate the relay behind it"
- **UK ECT professional certificate module 5: fuses, circuit breakers, arc quenching**
  - Source: Electrical Power System Protection Professional Certificate - ECT : UK ECT | Engineering College of Technology. https://www.ect.ac.uk/courses/professional-certificate-of-competency-electrical-power-system-protection
  - Quote: "Module 5: Fuses and Circuit Breakers with Built-in Protection * Fuse operating characteristics, ratings and selection * Energy ‘let through’ * General rules of thumb * IS-limiter * Circuit breakers – types, purpose and arc quenching * Behavior under fault conditions * Protective relay-circuit breaker combination * Circuit breakers with in-built protection * Conventional and electronic releases"
- **A university power system protection syllabus: unit 2 overcurrent protection of lines (IDMT setting rules)**
  - Source: 4EE01: POWER SYSTEM PROTECTION CREDITS - 3 (LTP: 3, 0, 0) Course Objective: To explain the basic concepts of protective. https://www.bvmengineering.ac.in/syllabi/UG1920/EE/4ee01.pdf
  - Quote: "2 Overcurrent Protection of Transmission Lines:- Basic radial feeder, time-current discrimination, rules for setting phase and ground IDMT relays, features of numerical overcurrent relays, concept of relay coordination using communication between numerical relays, detailed protective scheme of directional overcurrent protection of a high-voltage transmission line, limitations of overcurrent relays"
- **Tribhuvan University switchgear syllabus: relay and protection schemes topics, with overcurrent and IDMT**
  - Source: SWITCHGEAR AND PROTECTION. https://portal.tu.edu.np/downloads/2025_11_14_13_36_01.pdf
  - Quote: "6.6 Overcurrent protection: Construction and operation of instantaneous overcurrent relay. 6.7 Inverse definite minimum time (IDMT) relays 6.8 Time graded versus Current graded protection schemes"
- **Alstom guide ch. 9: methods of relay co-ordination (time, overcurrent, or both) share one aim, correct discrimination**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "Among the various possible methods used to achieve correct relay co-ordination are those using either time or overcurrent, or a combination of both. The common aim of all three methods is to give correct discrimination."

My reading of the order those lists share: what a breaker and a relay are, then fault current, then instrument transformers, then the
relay's characteristic and settings, then grading (coordination), then particular equipment (feeders, transformers, motors,
generators, busbars). Dan's course puts the equipment first (the switchboard as a system), then fault level, then devices, then
grading, which is the same bones. Most of these are written for utility or industrial plant; none is marine, so the
marine pieces (bus-tie, shore supply, emergency generator, DC board) come from the class and SOLAS sources in section 4.

---

## 2. Other courses' order for the same ground

### 2.1 ABB: selectivity techniques
- **ABB lists five selectivity techniques**
  - Source: Techniques to get selectivity in low and medium voltage - Selectivity | For low and medium voltage devices | Basic concepts | ABB. https://new.abb.com/low-voltage/solutions/selectivity/basic-concepts/selectivity-techniques
  - Quote: "Different selectivity techniques are associated with these two zones. Time-current selectivity Current selectivity Time selectivity Energy selectivity Zone selectivity"
- **ABB defines selectivity (discrimination)**
  - Source: Techniques to get selectivity in low and medium voltage - Selectivity | For low and medium voltage devices | Basic concepts | ABB. https://new.abb.com/low-voltage/solutions/selectivity/basic-concepts/selectivity-techniques
  - Quote: "Selectivity (discrimination) is achieved by automatic protective devices when a fault is cleared by the protection device installed immediately upstream of it, while all the other protection devices remain unaffected."
- **ABB's two zones: overload zone and short-circuit zone, and what trips in each**
  - Source: Techniques to get selectivity in low and medium voltage - Selectivity | For low and medium voltage devices | Basic concepts | ABB. https://new.abb.com/low-voltage/solutions/selectivity/basic-concepts/selectivity-techniques
  - Quote: "In < I < 8÷10 x In Overload zone In which the thermal protection for thermal-magnetic trip units and protection L for electronic trip units are normally called upon to trip."
- **ABB: current selectivity rests on the fact that the nearer the source, the higher the fault current**
  - Source: Techniques to get selectivity in low and medium voltage - Selectivity | For low and medium voltage devices | Basic concepts | ABB. https://new.abb.com/low-voltage/solutions/selectivity/basic-concepts/selectivity-techniques
  - Quote: "This type of selectivity is based on the observation that the closer the fault point to the power supply source of the installation, the higher the short-circuit current. Therefore, it is possible to discriminate the zone where the fault occurs, by setting the instantaneous protections to different current values."
My reading: ABB's order is definition, then two current zones (overload, short circuit), then five techniques (time-current, current,
time, energy, zone). That is the order a lesson on discrimination can follow: overload zone first (curves that slope), short-circuit
zone second (flat steps), and the cleverer schemes (energy, zone interlocking) named last.

### 2.2 Schneider Electric Electrical Installation Guide
- **Schneider Electrical Installation Guide: selectivity defined; mandatory for safety services; Marine named**
  - Source: Coordination between circuit-breakers - Electrical Installation Guide. https://www.electrical-installation.org/enwiki/Coordination_between_circuit-breakers
  - Quote: "Selectivity is achieved by overcurrent and earth fault protective devices if a fault condition, occurring at any point in the installation, is cleared by the protective device located immediately upstream of the fault, while all other protective devices remain unaffected (see Figure H48 ). Principle of selectivity Fig. H48 – Principle of selectivity Selectivity is required for installation supplying critical loads where one fault on one circuit shall not cause the interruption of the supply of other circuits. In IEC 60364 series it is mandatory for installation supplying safety services (IEC60364-5-56 2009 560.7.4). Selectivity may also be required by some local regulation or for some special application like : * Medical location * Marine"
- **Schneider EIG: four ways to get selectivity (current, time, energy, logic)**
  - Source: Coordination between circuit-breakers - Electrical Installation Guide. https://www.electrical-installation.org/enwiki/Coordination_between_circuit-breakers
  - Quote: "Different solution are provided to achieve selectivity based on: * Current * Time * Energy * Logic"
- **Schneider EIG: a breaker's Icu must equal or exceed the prospective fault current, or another device upstream must do it (cascading)**
  - Source: Selection of a circuit-breaker - Electrical Installation Guide. https://www.electrical-installation.org/enwiki/Selection_of_a_circuit-breaker
  - Quote: "The installation of a circuit-breaker in a LV installation must fulfil one of the two following conditions: * Either have a rated short-circuit breaking capacity Icu (or Icn) which is equal to or exceeds the prospective short-circuit current calculated for its point of installation, or * If this is not the case, be associated with another device which is located upstream, and which has the required short-circuit breaking capacity"
- **Schneider EIG: why the 3-phase symmetrical short-circuit current is needed at strategic points**
  - Source: Short-circuit current - Electrical Installation Guide. https://www.electrical-installation.org/enwiki/Short-circuit_current
  - Quote: "A knowledge of 3-phase symmetrical short-circuit current values (Isc) at strategic points of an installation is necessary in order to determine switchgear (breaking capacity), cables (thermal withstand rating), protective devices (selective trip settings) and so on..."
- **Schneider EIG: selectivity must be checked for every circuit from one source and every fault type**
  - Source: Coordination between circuit-breakers - Electrical Installation Guide. https://www.electrical-installation.org/enwiki/Coordination_between_circuit-breakers
  - Quote: "Selectivity shall be checked for all circuits supplied by one source and for all type of fault: * Overload * Short-circuit * Earth fault"
My reading: the Installation Guide's breaker pages (by their titles) go "fundamental characteristics" (Ue, In, Ir, Im, Icu), then "selection" against
prospective fault level, then "coordination" (selectivity, cascading). Cascading (back-up protection) is what BS 7671 calls back-up,
which Dan has from Design and verification.

### 2.3 Schneider Electric: Selectivity, Cascading and Coordination Guide 2025
- **Schneider Selectivity, Cascading and Coordination Guide: partial, full, total, enhanced**
  - Source: Selectivity, Cascading and Coordination Guide 2025. https://community.se.com/krefy84679/attachments/krefy84679/power-distribution-digital/3885/1/Selectivity,%20Cascading%20and%20Coordination%20Guide%202025.pdf
  - Quote: "According to the IEC 60364-5-53:535 2020 standard, selectivity between two circuit breakers can be: b Partial : up to a specified value according to circuit breakers characteristics (Is) b Full : up to the maximum prospective short-circuit current (Isc_max) on the load side of the downstream circuit breaker b Total : up to the breaking capacity (Icu or Icn) of the downstream circuit breaker b Enhanced : up to a value higher than the breaking capacity of the downstream circuit breaker when cascading is applied"

### 2.4 Alstom / GE Network Protection and Automation Guide
Chapter 9 (overcurrent protection for phase and earth faults) is the nearest published order to the relay and discrimination lessons:
time grading, current grading, both, the IDMT standard curves, high-set elements, grading margin, then worked settings. Chapter 18
covers industrial and commercial systems (fuses, MCCBs, relays together).
- **Alstom guide: discrimination by time, and its disadvantage**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "The main disadvantage of this method of discrimination is that the longest fault clearance time occurs for faults in the section closest to the power source, where the fault level (MVA) is highest."
- **Alstom guide: combined IDMT and high-set instantaneous relays**
  - Source: PROTECTION &AUTOMATION - GE Vernova. https://www.gevernova.com/grid-solutions/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "A high-set instantaneous element can be used where the source impedance is small in comparison with the protected circuit impedance. This makes a reduction in the tripping time at high fault levels possible. It also improves the overall system grading by allowing the 'discriminating curves' behind the high set instantaneous elements to be lowered."
- **Alstom guide: for grading between two fuses, a rating ratio above two usually works (fuse to fuse)**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "It has been established by tests that satisfactory grading between the two fuses will generally be achieved if the current rating ratio between them is greater than two."
- **Alstom guide: fuse-to-relay grading, EI curve follows a similar I2t shape, relay setting about three times fuse rating**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "The relay characteristic best suited for this co-ordination with fuses is normally the extremely inverse (EI) characteristic as it follows a similar _I 2t_ characteristic. To ensure satisfactory co- ordination between relay and fuse, the primary current setting of the relay should be approximately three times the current rating of the fuse."

### 2.5 IEC 60092-202 and IEC 60909 (titled public descriptions, single values only)
IEC 60092-202:2016 is "System design - Protection", fifth edition, 2016, 39 pages. IEC 60909-0 is "Short-circuit currents in
three-phase AC systems - Part 0: Calculation of currents" (edition 3.0, 2026). The lesson need only name them; both are paid
standards, so nothing past the scope lines is quoted. In the search excerpts I also saw that IEC 60092-202 lists IEC 61363-1 ("Electrical
installations of ships and mobile and fixed offshore units - Part 1: Procedures for calculating short-circuit currents in three-phase
a.c.") among its normative references, and that IEC 60909-0:2026 says it does not deal with installations on board ships; both lines
were cut by the checker, so they are **UNCONFIRMED** here (the 46 CFR and EMSA lines in 4.3 also name IEC 61363-1 for ships).
- **IEC 60092-202 is titled 'System design - Protection' and covers the main features of a ship's protective system**
  - Source: IEC 60092-202:2016 | IEC. https://webstore.iec.ch/en/publication/25899
  - Quote: "Electrical installations in ships - Part 202: System design - Protection IEC 60092-202:2016 is applicable to the main features of the electrical protective system to be applied to electrical installations for use in ships. This fifth edition cancels and replaces the fourth edition"
- **IEC 60909-0 scope: maximum short-circuit current sets equipment capacity; minimum is for fuse choice and protection settings**
  - Source: BS EN IEC 60909-0:2026 - TC. https://knowledge.bsigroup.com/products/short-circuit-currents-in-three-phase-ac-systems-calculation-of-currents
  - Quote: "In general, two types of short-circuit currents, which differ in their magnitude, are considered: * maximum short-circuit current which determines the capacity or rating of electrical equipment; * minimum short-circuit current which can be a basis, for example, for the selection of fuses, for the setting of protective devices, and for checking the run-up of motors."

### 2.6 Classification society rules and the IMO interpretation on main switchboards
- **ClassNK: main busbars subdivided into at least two parts, connected normally by circuit breakers**
  - Source: http://www.classnk.or.jp/hp/pdf/rules/420_part_h_e_202606.pdf. http://www.classnk.or.jp/hp/pdf/rules/420_part_h_e_202606.pdf
  - Quote: "Main busbars are to be subdivided into at least two parts which are to be normally connected by circuit breakers or other approved means. So far as it is practicable, any connection of generating sets and other duplicated equipment are to be equally divided among such parts."
- **ClassNK: load shedding (preference trip) in two or more stages**
  - Source: http://www.classnk.or.jp/hp/pdf/rules/420_part_h_e_202606.pdf. http://www.classnk.or.jp/hp/pdf/rules/420_part_h_e_202606.pdf
  - Quote: "To protect main generators against overloads, means are to be provided to disconnect any unessential loads automatically. In such cases, these means may consist of two or more stages of preference trip."
- **ClassNK: feeder circuits protected by multi-pole circuit-breakers or fuses**
  - Source: http://www.classnk.or.jp/hp/pdf/rules/420_part_h_e_202606.pdf. http://www.classnk.or.jp/hp/pdf/rules/420_part_h_e_202606.pdf
  - Quote: "Supply circuits to section boards, distribution boards, grouped starters, etc. are to be protected against overload and short-circuit by multi-pole circuit-breakers or fuses."
My reading: the common marine rules, said once: the main busbar is split into at least two parts joined by a breaker (or another
approved means), duplicated services are shared between the parts, feeders are protected by breakers or fuses, the protection must be
discriminative, and loads are shed in stages to save the generators. Section 4.1 and 4.7 carry the IMO lines.

### 2.7 A Higher National unit that covers the same ground
- **Pearson HN Unit 5020 Utilisation of Electrical Power: interconnections of power systems and their protection **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Unit 5020: Utilisation of Electrical Power. https://unicourse.org/wp-content/uploads/2020/04/Utilisation-of-Electrical-Power.pdf
  - Quote: "LO2 Explore the interconnections of power systems, their protection, the critical processes, the effects of failure and the importance of electrical safety"
- **Pearson HN Unit 5020 introduction **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Unit 5020: Utilisation of Electrical Power. https://unicourse.org/wp-content/uploads/2020/04/Utilisation-of-Electrical-Power.pdf
  - Quote: "Students will learn about the construction and characteristics of power transmission and distribution systems, including the interconnections of systems and their necessary protection."

---

## 3. What a marine electrical engineer uses of this topic: syllabi and standards

### 3.1 STCW Code Table A-III/6 (electro-technical officer, operational level)
The Table has three lines that touch this course: "Operate generators and distribution systems" (coupling, load sharing and changing
over generators; coupling and breaking connection between switchboards and distribution panels, with the criterion "can be understood
and explained with drawings/instructions"), "Maintenance and repair of electrical and electronic equipment" (switchboards; function and
performance tests of protective devices; the interpretation of diagrams) and "Operate and maintain power systems in excess of 1,000
volts". The quotes below are from the Hong Kong and New Zealand administrations' copies and the UK MCA's 2026 amended oral syllabus
(MIN 654), which restates them; the original IMO text (edumaritime.net copy, SECONDARY) was seen but only the hazards line survived the checker.
- **STCW A-III/6 maintenance: function and performance tests of protective devices; interpret diagrams**
  - Source: Competency framework for Electro-technical Officer. https://www.maritimenz.govt.nz/media/qwkkyhuj/eto.pdf
  - Quote: "Function and performance tests of the following equipment and their configuration: .1 monitoring systems .2 automatic control devices .3 protective devices The interpretation of electrical and electronic diagrams"
- **STCW A-III/6: appreciation of the hazards for power systems above 1,000 V**
  - Source: STCW Code - Table A-III/6. https://www.edumaritime.net/images/docs/stcw-table-a-iii-6.pdf
  - Quote: "Appreciation of the hazards and precautions required for the operation of power systems above 1,000 volts"
- **STCW A-III/6 (Hong Kong MSIN): operate generators and distribution systems**
  - Source: MSIN6-2020-Annex 3. https://www.mardep.gov.hk/filemanager/en/share/msnote/pdf/msin2006anx3.pdf
  - Quote: "Coupling and breaking connection between switchboards and distribution"
- **MCA 2026 syllabus (MIN 654) restates STCW: maintenance and repair of switchboards, and detection of malfunction**
  - Source: M Notice Template - MSF 5011. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Maintenance and repair of electrical system equipment, switchboards, electric motors, generator and DC electrical systems and equipment Detection of electric malfunction, location of faults and measures to prevent damage"
- **MCA 2026 syllabus (MIN 654): function and performance tests of protective devices; diagrams**
  - Source: M Notice Template - MSF 5011. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Function and performance tests of the following equipment and their configuration: 1. monitoring systems 2. automatic control devices 3. protective devices The interpretation of electrical and simple electronic diagrams"

### 3.2 MCA electro-technical officer oral syllabus (MSN 1860, Annex C; and the April 2026 amendment MIN 654)
- **MSN 1860 Annex C: knowledge of electrical machines protection devices and of distribution boards**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Electrical machines theory (construction, working principle and protection devices for Generator, Motor (including types and various starting methods) and Transformer); o Fundamentals of electronics and power electronics; o Electrical power distribution boards and electrical equipment;"
- **MCA 2026 amended oral syllabus (MIN 654): switchboard safety devices, breaker types, earth faults, arc flash**
  - Source: M Notice Template - MSF 5011 - GOV.UK. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Candidates knowledge, understanding and proficiency regarding: Switchboard safety devices and breaker types Understanding of Earth faults, MEGGER readings, Dangers of Electric arc flash"
- **MCA 2026 amended oral syllabus (MIN 654): switchgear and protection of high voltage systems; paralleling and load sharing; earth lamps**
  - Source: M Notice Template - MSF 5011. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Understanding of paralleling and load sharing of generators Earth lamps"
- **MCA 2026 amended oral syllabus (MIN 654): coupling and breaking connection between switchboards and distribution panels**
  - Source: M Notice Template - MSF 5011. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Coupling, load sharing and changing over generators Coupling and breaking connection between switchboards and distribution panels Operations are planned and carried out in accordance with operating manuals, established rules and procedures to ensure safety of operations Electrical distribution systems can be understood and explained with drawings/instructions"
- **MCA 2026 syllabus (MIN 654): generator and distribution systems including the emergency generator and ESB; dead ship revival**
  - Source: M Notice Template - MSF 5011. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Generator and distribution systems including emergency generator and ESB Preparation checks, starting, paralleling and changing over of generators Dead ship revival procedure"
- **MSN 1860 Annex C: protection for HV feeder, motors and transformers; checking a circuit breaker for correct operation**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Protection for HV feeder, motors and transformers;  Permit to work and sanction to test;  Compiling and implementing switching plan to isolate a HV distribution fault;  Earthing procedures;  Checking Circuit Breaker for correct operation;  Pressure tests of Circuit Breaker;  Polarisation Index test for HV transformers;  Trending HV IR tests."
My reading: of these lines, the ones this course serves are "switchboard safety devices and breaker types", "paralleling and load
sharing" (Generators), "coupling and breaking connection between switchboards and distribution panels", "distribution systems ...
explained with drawings" (Reading drawings and this course), "protection devices" for machines, and the generator and distribution
systems including emergency generator and ESB. The HV items (permit to work, switching plan, pressure tests of a breaker, polarisation
index, trending IR tests) belong to Maintenance and condition monitoring and to the HV Subsea Cable Testing course.

### 3.3 Pearson BTEC Higher National units (2024 suite)
Dan's route is an HNC/HND in electrical and electronic engineering (MSN 1860 names the HND route). Two units of the 2024 Engineering suite
descriptors cover this ground: Unit 4026 Electrical Systems and Fault Finding (Level 4, 15 credits) and Unit 5020 Utilisation of Electrical Power
(Level 5, 15 credits); Unit 5022 Industrial Services also names "circuit protection" under electrical distribution (seen in search, cut by the checker, **UNCONFIRMED**
as a quote). The unit texts here are from unicourse.org copies (SECONDARY), the suite document itself is Pearson's.
- **Pearson HN Unit 4026 Electrical Systems and Fault Finding: distribution, circuit breakers, protection devices, short-circuits, ground faults, overloads **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Unit 4026: Electrical Systems and Fault Finding. https://unicourse.org/wp-content/uploads/2020/04/Electrical-Systems-and-Fault-Finding.pdf
  - Quote: "Key elements of electrical distribution systems, such as transformers, circuit breakers, protection devices, and wiring techniques. Constructional features of the key elements, for example, transformers such as step up/down, isolating, shell and core, windings, connections, efficiency Common faults within these systems and the steps to troubleshoot and fix them. Example scenarios include short-circuits, ground faults, and overloads. Non-common and complex faults."
- **Pearson HN Engineering Suite 2024 unit descriptors: credit = 10 unit learning hours**
  - Source: Unit Descriptors for the Pearson BTEC Higher Nationals Engineering Suite (2024). https://qualifications.pearson.com/content/dam/pdf/BTEC-Higher-Nationals/engineering-for-england/2024/unitdescriptors/btec-hncd-unit-descriptor-engineering-suite-2024.pdf
  - Quote: "1 credit = 10 ULH ● 15 credits = 150 ULH."

### 3.4 Public apprenticeship standards for maritime electrical work
The retired Engineering technician option "Maritime Electrical Fitter" (the one Dan's Navy route resembles) names "power generation and
distribution" in its profile; it was replaced by ST1403 Maritime electrical fitter (Level 3, 42 months, route Engineering and
manufacturing; seen in a search result and cut by the checker, so the ST1403 wording is **UNCONFIRMED** as a quote) and a
Maritime mechanical and electrical mechanic standard (ST0276, Level 2, same story). The 2015 standard below is the Open Government Licence
copy on the DERA archive (SECONDARY to the Institute for Apprenticeships page, which I could not quote).
- **Maritime electrical fitter occupational profile names power generation and distribution **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Apprenticeship Standard for: Maritime Electrical Fitter. https://dera.ioe.ac.uk/id/eprint/24083/1/MARITIME_DEFENCE_Maritime_Electrical_Fitter.pdf
  - Quote: "The Electrical Fitter utilises engineering drawings, data and documentation in order to undertake the manufacture, installation, testing, commissioning, fault diagnosis, maintenance, overhaul and removal of electrical and data systems on maritime vessels. This covers propulsion machinery, weapons, sensors, reactor and auxiliary systems (such as water, air conditioning, electronic equipment including programmable logic controllers, power generation and distribution)."
- **Maritime electrical fitter knowledge: maritime electrical/electronic engineering technology and principles **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Apprenticeship Standard for: Maritime Electrical Fitter. https://dera.ioe.ac.uk/id/eprint/24083/1/MARITIME_DEFENCE_Maritime_Electrical_Fitter.pdf
  - Quote: "2. An understanding of maritime electrical/electronic engineering technology and principles applied in the design, equipment build, operation and maintenance of maritime vessels."

### 3.5 What Dan's BS 7671 Design and verification course already covers
From the repo (Design and verification brief): it teaches the device and cable (Ib ≤ In ≤ Iz), the time-current curve of a device, shock
protection and Zs, and in its lesson 7 breaking capacity (the IPF at the origin against each device's Icn; the screen text below still says lesson 9, the old ten-lesson numbering). It does not teach discrimination
or selectivity ("not taught, because your slides do not teach them").
- **Design and verification: what the exam papers do not ask**
  - Source: repo file `docs/courses/electrical/design-and-verification/brief.md`, lines 417-420. Not a tool result, so it is not in `quotes.json`.
  - Text: "- **What the papers do not ask:** diversity or maximum demand, discrimination or selectivity, harmonics, Ct, or the power-factor voltage drop. The EAL slides teach harmonics, Ct and the power-factor drop (p.33 to 45), so those lessons stay: they are your course's, even if this exam did not set them."
- **Design and verification: what its slides do not teach (so this course may)**
  - Source: repo file `docs/courses/electrical/design-and-verification/brief.md`, lines 846-849. Not a tool result, so it is not in `quotes.json`.
  - Text: "- **Not taught, because your slides do not teach them** (a second course could, see section 8): maximum demand of a whole installation beyond lesson 10's one screen; discrimination and selectivity; RCD selection and types; protective bonding and earthing conductor sizing; TT and earth electrodes; the associated systems of criterion 5.0; the statutory and non-statutory framework of"
- **Design and verification: its lesson 7**
  - Source: repo file `docs/courses/electrical/design-and-verification/brief.md`, lines 135-136. Not a tool result, so it is not in `quotes.json`.
  - Text: "7. Surviving the fault: heat, short circuits, breaking capacity (the fault; why piece D: Cmin and Cmax)"
- **Design and verification: its lesson 9 breaking-capacity screen**
  - Source: repo file `docs/courses/electrical/design-and-verification/brief.md`, lines 514-516. Not a tool result, so it is not in `quotes.json`.
  - Text: "- **Lesson 9, breaking capacity:** IPF 4.6 kA at the origin (pack p.3) against each device's Icn. One DO screen asks why the stated PFC is twice the 2.3 kA from Ze. The usual guidance takes a three-phase fault as about twice the single-phase one (UNCONFIRMED; research must quote it). Also"

Public wording of what BS 7671 asks, so this course starts beyond it (IET Wiring Matters on co-ordination, the Scolmore article on
Regulation 434.5.1, BEAMA on back-up):
- **IET: selectivity defined; Reg 536.2; by current or time**
  - Source: Co-ordination of electrical devices and auxiliary circuits. https://electrical.theiet.org/media/1529/co-ordination-of-electrical-devices-and-auxiliary-circuits.pdf
  - Quote: "Selectivity Selectivity is the ability of a protective device to operate in preference to another protective device in series. (see figure 1.) Regulation 536.2 states that: “Where selectivity between overcurrent protective devices is necessary to prevent danger and where required for proper functioning of the installation, the manufacturer’s instructions shall be taken into account”. Selectivity can be by current or time. Time discrimination utilises in-built time delays in the upstream devices, though current discrimination is the more common method used."
- **IET: back-up protection (Reg 536.4, 434.5.1) and the let-through energy rule**
  - Source: Co-ordination of electrical devices and auxiliary circuits. https://electrical.theiet.org/media/1529/co-ordination-of-electrical-devices-and-auxiliary-circuits.pdf
  - Quote: "Regulation 536.4 states: “Where necessary to prevent danger and where required for proper functioning of the installation, back- up protection shall be provided according to the manufacturer’s information”. Also, Regulation 536.5.1 states: “A switching device without integral overcurrent protection shall be co- ordinated with an appropriate overcurrent protective device. The principle of back-up protection is embodied in Regulation 434.5.1 e.g. the characteristics of the devices shall be co-ordinated so that the energy let-through of these devices does not exceed that which can be withstood, without damage, by the lower breaking capacity device(s)"
- **IET Wiring Matters: Reg 536.1, co-ordination means selectivity and/or back-up protection**
  - Source: Co-ordination of electrical devices and auxiliary circuits. https://electrical.theiet.org/media/1529/co-ordination-of-electrical-devices-and-auxiliary-circuits.pdf
  - Quote: "Regulation 536.1 states that where co-ordination of series protective devices is necessary to prevent danger and where required for proper functioning of the installation, consideration shall be given to selectivity and/or any necessary back-up protection"
- **Scolmore: Reg 434.5.1 breaking capacity not less than the maximum prospective fault current **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Breaking Capacity. https://scolmore.com/article/breaking-capacity/news
  - Quote: "Except for the exception detailed in the second paragraph of Regulation 434.5.1, the rated short-circuit breaking capacity of each protective device shall not be less than the"
- **BEAMA: back-up (cascading) permits a breaker below the prospective fault current**
  - Source: SHORT-CIRCUIT BACK-UP AND CABLE PROTECTION. https://www.beama.org.uk/asset/184DE5B9-6C82-469E-A8B7027504BEDFC3
  - Quote: "BS 7671 permits the breaking capacity of a circuit-breaker to be less than its associated prospective fault current when back-up protection is employed."

My reading: Dan knows 434.5.1 (breaking capacity not less than the prospective fault current, with the back-up exception), and knows
a time-current curve for a final circuit device. He has not been taught selectivity: BS 7671's own text is short ("the manufacturer's
instructions shall be taken into account", Reg 536.2) and it is "by current or time". Everything past that (a four-setting trip unit,
relays with a plug and a time multiplier, three or four stages in series, a generator as the source, a bus-tie, and DC) starts new.

Also built, and to be used by name in this course: the Generators brief teaches the decrement curve of short-circuit current; the
Transformers brief teaches percentage impedance and the short-circuit current at the secondary; the Insulated systems brief sets a
second-fault loop current against a breaker's trip; the Reading drawings brief draws the very single-line diagram this course needs.
- **Generators and paralleling: the short-circuit decrement and the 300% myth, taught in its lesson 7**
  - Source: repo file `docs/courses/electrical/generators/brief.md`, lines 138-143. Not a tool result, so it is not in `quotes.json`.
  - Text: "- **The short-circuit current is taught with its decay, and the 300% myth by name.** Makers call it "a misconception that all alternators ... will generate at least 300% short circuit current" (Stamford AGN005, notes 6.1), and Mecc Alte says 300% "is not an industry standard, with the exception of marine alternators" (notes 6.1, 7.1). So lesson 7 shows the three periods of the decrement curve and lets you switch the AVR's supply, because how the AVR is fed decides whether the current holds long enough to trip a breaker (AGN124, AGN024, notes 4.2, 4.7)."
- **Transformers and magnetism: percentage impedance and the short-circuit current at the secondary (its lesson 6)**
  - Source: repo file `docs/courses/electrical/transformers/brief.md`, lines 441-442. Not a tool result, so it is not in `quotes.json`.
  - Text: "- **Regulation and impedance (6):** Usc on the plate and the short-circuit current at the secondary terminals (Schneider, notes 2.5); the short-circuit calculation (EC&M, notes 4.6)."
- **Insulated systems: a second fault on another phase, current set against each breaker trip**
  - Source: repo file `docs/courses/electrical/insulated-systems/brief.md`, lines 40-43. Not a tool result, so it is not in `quotes.json`.
  - Text: "Lesson 2's first fault sits on one feeder. Drop a second fault on the other feeder and pick its phase. Same phase, nothing happens. Different phase, a loop lights through both circuits and the hull, driven by line voltage, and its current is set against each breaker's trip. - **Lamps and the monitor (lesson 5).** One board carrying three earth lamps and an insulation"
- **Reading drawings: its lesson 2 single-line with generators, shore supply, bus-tie, transformer and DC board**
  - Source: repo file `docs/courses/engineering/reading-drawings/brief.md`, lines 271-273. Not a tool result, so it is not in `quotes.json`.
  - Text: "- **Lesson 2, the switchboard you open and close.** A single-line of two generator sets, a shore supply with its breaker, a main board in two sections with a normally open bus-tie, a 440/115 V transformer to a small board, and a charger to a 24 V DC board with its battery. About eight loads."

---

## 4. The scope to cover, and what research says about each part

### 4.1 The switchboard as a system
Main and emergency boards, the split main bus, generator, shore and feeder breakers, essential and non-essential loads, and the
single-line diagram. Sources: class rules (2.6), the IMO unified interpretations, and Bureau Veritas on preferential tripping.
- **BV: the preferential trip sheds non-essential circuits to keep the main breaker from tripping**
  - Source: BV_PropulsionLoss_11x16_2101:BV_PropulsionLoss_11x16_2101. https://marine-offshore.bureauveritas.com/sites/g/files/zypfnx136/files/media/document/PropulsionLoss_FINAL_web_0.pdf
  - Quote: "The preferential trip is a part of the ship’s generator protection system. It is the electrical arrangement on ships which is designed to disconnect the non-essential circuits (i.e. supplying non-essential load) from the main bus bar in case of partial failure or overload of the main supply. The non-essential circuits or loads on ships are air conditioning, exhaust and ventilation fans, and galley equipment which can be disconnected momentarily and can be connected again after fault finding. The main advantage of preferential trip is that it helps in preventing the operation of main circuit breaker trip and loss of power on essential services and thus prevents blackout and overloading of generator."
- **IMO unified interpretation: 'other approved means' for splitting the bus, bolted links not accepted **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: imorules.com. https://www.imorules.com/GUID-F6990C10-7C38-4D14-A282-9F35B6BA6C91.html
  - Quote: "Other approved means can be achieved by: * .1 circuit breaker without tripping mechanism; or * .2 disconnecting link or switch by which busbars can be split easily and safely. 2 Bolted links, for example bolted busbar sections, should not be accepted."
- **IMO unified interpretation: load shedding automatic; non-essential then secondary essential **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: imorules.com. https://www.imorules.com/GUID-F6990C10-7C38-4D14-A282-9F35B6BA6C91.html
  - Quote: "The load shedding should be automatic. 4 The non-essential services, service for habitable conditions, may be shed and, where necessary, additionally the Secondary Essential Services, sufficient to ensure the connected generator set(s) is/are not overloaded."
- **IMO unified interpretation: where one generator normally supplies, standby auto-starts, connection preferably within 30 seconds **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: imorules.com. https://www.imorules.com/GUID-F6990C10-7C38-4D14-A282-9F35B6BA6C91.html
  - Quote: "Where Administrations permit electrical power to be normally supplied by one generator, provision should be made, upon loss of power, for automatic starting and connecting to the main switchboard of stand-by generator(s) of sufficient capacity with automatic restarting of the essential auxiliaries, in sequential operation if required. Starting and connection to the main switchboard of one generator should be as rapid as possible, preferably within 30 seconds after loss of power."
- **IMO unified interpretation: standby generator connected preferably within 30 seconds of loss of power **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: imorules.com. https://www.imorules.com/GUID-F6990C10-7C38-4D14-A282-9F35B6BA6C91.html
  - Quote: "Starting and connection to the main switchboard of one generator should be as rapid as possible, preferably within 30 seconds after loss of power."
- **IMO unified interpretation: generator short-circuit current must trip its breaker, taking selectivity of the distribution into account **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: 6 SOLAS Regulation II-1/41 – Main Source of Electrical Power and .... https://www.imorules.com/GUID-F6990C10-7C38-4D14-A282-9F35B6BA6C91.html
  - Quote: "the short circuit current of the generator/generator system is sufficient to trip the generator/generator system circuit-breaker taking into account the selectivity of the protective devices for the distribution system."
My reading: a lesson can show a board in two sections with a normally-open bus-tie, three generators, a shore breaker and a feeder to
the emergency board (all in the Reading drawings lesson 2 diagram, so Dan can already read it), then ask "what trips when this fault
happens?" Load shedding (preference trip) is stage-timed and named by services (air conditioning, ventilation, galley); it is the
dial that keeps the generator breaker from tripping. "Essential" has defined classes in SOLAS and class rules (emergency, primary and
secondary essential, non-essential); only the three headings are needed here, not their lists. The board's own marine names (ACB,
MCCB) and the 440 V and 115 V levels come from Dan's public outline; no real boat's arrangement is taught.

### 4.2 Breakers and fuses: the arc, the trip unit, the fuse at high fault level
- **Arc in an air breaker: transferred to splitter plates, many short series arcs, stretched, cooled, extinguished**
  - Source: 1004 - E115 - Medium Voltage Circuit Breakers - 01 - Introduction to Circuit Breakers.. https://www.nrc.gov/docs/ML1123/ML11238A225.pdf
  - Quote: "Figure 1-9 the arc is transferred to splitter plates to form a number of short series arcs. o Figure 1-10 small arcs are stretched into loops where it is cooled. o Figure 1-11 arc is extinguished."
- **IEEE tutorial: AC breakers interrupt at current zero because arc power input is zero**
  - Source: AC High Voltage Circuit Breakers. https://www.ewh.ieee.org/soc/pes/switchgear/presentations/tp_files/2017-2_Tutorial_AC_HV_Circuit_Breakers_Dufournet.pdf
  - Quote: "AC circuit-breakers interrupt short-circuit currents at current zero because at this instant the input power from the system is zero ( U arc x I = 0), At current zero, it is possible to cool efficiently the arc so that its temperature decreases rapidly and the interval between contacts becomes non conductive."
- **Arc temperature 20 000 K to 25 000 K; ions recombine when it cools**
  - Source: AC High Voltage Circuit Breakers. https://www.ewh.ieee.org/soc/pes/switchgear/presentations/tp_files/2017-2_Tutorial_AC_HV_Circuit_Breakers_Dufournet.pdf
  - Quote: "When the arc temperature decreases, ions and electrons recombine and the medium resumes its isolating properties. The arc core that has a very high temperature of 20 000 K to 25 000 K."
- **Khanna: in AC the arc vanishes as current goes to zero; DC arcs are harder **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: The Arc-Extinction. https://khannapublishers.in/system/storage/download/Chapter_4_Switchgear_Protection_and_Power_Systems_by_S_Rao.pdf.0bOTWZQhh356YYd4BlXmb4SCtFF8qLa6
  - Quote: "The interruption of d.c. arcs is relatively more difficult than a.c. arcs. In a.c. arcs, as the current becomes zero during the regular wave, the arc vanishes and it is prevented from restriking."
- **Trip unit functions: L, S, I, G in plain words **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: LSI vs LSIG: Coordination, Fault Current & Ontario Code | ETEM Engineering. https://etemengineering.ca/articles/circuit-breaker-lsi-lsig
  - Quote: "Long-time Protects conductors and equipment from sustained overloads. It has an inverse-time response: the greater the overload, the shorter the operating time. S Short-time Responds to higher overcurrents with an intentional delay, allowing a downstream device time to clear a fault first. Some trip units offer fixed-time or I²t delay shapes. I Instantaneous Trips without intentional delay above its pickup. It limits fault duration but can defeat selectivity when upstream and downstream instantaneous regions overlap. G Ground fault Detects equipment ground-fault current using the breaker trip unit and its sensing scheme. It must be coordinated with downstream phase and ground-fault protection."
- **Trip unit curves: the plotted band, not a single line; the Instantaneous region can defeat selectivity **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: LSI vs LSIG: Coordination, Fault Current & Ontario Code | ETEM Engineering. https://etemengineering.ca/articles/circuit-breaker-lsi-lsig
  - Quote: "Trips without intentional delay above its pickup. It limits fault duration but can defeat selectivity when upstream and downstream instantaneous regions overlap."
- **Mersen: current-limiting fuses isolate the fault before it reaches its maximum value; peak let-through and I2t measure it**
  - Source: Application Information - Mersen. https://www.mersen.com/sites/default/files/medias/files/2024-12/AP-Application-Information-Mersen-EN.pdf
  - Quote: "Current-limiting fuses are capable of isolating a faulted circuit before the fault current has sufficient time to reach its maximum value. This current-limiting action provides several benefits: • It limits thermal and mechanical stresses created by the fault currents. • It reduces the magnitude and duration of the system voltage drop caused by fault currents. • Current-limiting fuses can be precisely and easily coordinated under even short circuit conditions to minimize unnecessary service interruption. Peak let-thru current (lp) and I 2 t are two measures"
- **HV fuse tutorial: current-limiting threshold about 20 to 30 times rating**
  - Source: A High-Voltage Fuse Tutorial and Application Guide or: how I learned to stop worrying and love the fuse protection 1.. https://www.ewh.ieee.org/soc/pes/switchgear/presentations/tp_files/2019-1_Leach_HV_Fuse_Tutorial.pdf
  - Quote: "The lowest current at which a fuse shows this current-limiting effect, called its “threshold current”, is usually about 20 to 30 times the fuse’s current rating."
- **Mersen: I2t defined (thermal energy associated with current flow)**
  - Source: Application Information - Mersen. https://www.mersen.com/sites/default/files/medias/files/2024-12/AP-Application-Information-Mersen-EN.pdf
  - Quote: "I 2 t (Ampere Squared Seconds) A measure of the thermal energy associated with current flow. I 2 t is equal to (lRMS) 2 x t, where t is the duration of current flow in seconds."
My reading: the arc story has four beats: contacts part and an arc carries the current; the arc is lengthened, split between plates
and cooled in the chute (resistance and arc voltage rise); an AC arc is helped by the current going to zero twice a cycle; and the
breaker's time to clear (about a cycle and a half for an MCCB, EC&M; the checker cut that line so it is not quoted) sets what the
next device up must wait for. The trip unit is four dials: L (inverse, I²t shaped), S (a short deliberate delay), I (no delay) and G
(earth fault), and "the plotted band, not a single line" is the habit to build before discrimination. Fuses at high fault levels:
a current-limiting fuse cuts the current before its prospective peak, so the let-through I²t is far below the prospective; the
threshold is a ratio of rating (about 20 to 30 times for HV fuses, Leach), and below it the fuse is not limiting. Computed
check for a lesson: the I²t of a fault of 10 kA rms for 0.01 s is 10 000² × 0.01 = 1 × 10⁶ A²s; a fuse that cuts it in a quarter of that time
passes about a quarter of that.

### 4.3 Fault level: where short-circuit current comes from, and how breaking and making capacity are chosen
- **46 CFR 111.51-2: short-circuit current computed from all generators in parallel, largest probable motor load, three-phase fault**
  - Source: 46 CFR Subpart 111.51—Calculation of Short-Circuit Currents and Coordination of Overcurrent Protective Devices. https://www.ecfr.gov/current/title-46/part-111/subpart-111.51
  - Quote: "The available short-circuit current must be computed— (1) From the aggregate contribution of all generators that can simultaneously operate in parallel; (2) From the largest probable motor load; and (3) With a three-phase fault on the load terminals of the protective device."
- **46 CFR 111.51-3: rule-of-thumb multiples for generator and motor currents on small systems**
  - Source: 46 CFR Subpart 111.51—Calculation of Short-Circuit Currents and Coordination of Overcurrent Protective Devices. https://www.ecfr.gov/current/title-46/part-111/subpart-111.51
  - Quote: "The maximum asymmetrical short-circuit current for an alternating current system must be assumed to be 10 times the aggregate normal rated generator currents plus 4 times the aggregate normal rated currents of all motors that may be in operation."
- **46 CFR 111.51-4: IEC 61363-1 estimates for AC and IEC 61660-1 for DC on larger systems**
  - Source: 46 CFR Subpart 111.51—Calculation of Short-Circuit Currents and Coordination of Overcurrent Protective Devices. https://www.ecfr.gov/current/title-46/part-111/subpart-111.51
  - Quote: "Estimated calculations using IEC 61363-1:1998 for AC systems and IEC 61660-1:1997 for DC systems"
- **EMSA on IEC/IEEE 80005: contributions from running induction motors and generators in operation limited to 16 kA; making capacity at least peak**
  - Source: Shore-Side Electricity. https://emsa.europa.eu/electrification/sse/download/7259/4799/23.html
  - Quote: "The prospective short-circuit contribution level from the onboard running induction motors and the generators in operation shall be limited to a short-circuit current of 16 kA RMS, unless otherwise specified in the ship type's specific annexes."
- **EMSA on IEC/IEEE 80005: rated making capacity not less than prospective peak (Ip) per IEC 61363-1**
  - Source: Shore-Side Electricity. https://emsa.europa.eu/electrification/sse/download/7259/4799/23.html
  - Quote: "The rated making capacity of the circuit breaker and the earthing switch shall not be less than the prospective peak value of the short-circuit current (IP) calculated in accordance with IEC 61363-1."
- **Schneider blog: a drive without active front end contributes nothing; DOL contributes about starting current**
  - Source: All Motors Contribute to the Main Busbar Short-Circuit, Reality or Dream? - Schneider Electric Blog. https://blog.se.com/industry/machine-and-process-management/2018/07/16/all-motors-contribute-to-the-main-busbar-short-circuit-reality-or-dream
  - Quote: "The most efficient fault-current limitation is achieved with Variable Speed Drive (VSD) without AFE (Active Front End)."
- **Schneider blog: adding two large motors pushed the busbar fault above the switchboard rating**
  - Source: All Motors Contribute to the Main Busbar Short-Circuit, Reality or Dream? - Schneider Electric Blog. https://blog.se.com/industry/machine-and-process-management/2018/07/16/all-motors-contribute-to-the-main-busbar-short-circuit-reality-or-dream
  - Quote: "Simply with these 2 motors and the generators the short-circuit current will exceed the objective switchboard rating, Isc ≈52.3kA and Ipeak≈142.7kA."
- **Per unit: fault level and Thevenin impedance are reciprocal (secondary source, a course text on GitHub) **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Electrical-Energy-and-Machines/part-5-power-system-analysis/19-fault-analysis.md at main · The-Studio-of-Sadiq/Electrical-Energy-and-Machines · GitHub. https://github.com/The-Studio-of-Sadiq/Electrical-Energy-and-Machines/blob/main/part-5-power-system-analysis/19-fault-analysis.md
  - Quote: "In per unit (Chapter 17), $S_\mathrm{sc}=1/Z_\mathrm{th}$ for a pre-fault voltage of 1 pu, so a 132 kV bus with a fault level of 4000 MVA has a Thévenin impedance of 0.025 pu on a 100 MVA base."
- **Class rule: circuit breakers' making capacity not less than the maximum instantaneous asymmetric short-circuit current**
  - Source: Chapter 5 – Electrical Installation January 2024. https://www.turkloydu.org/pdf-files/turk-loydu-kurallari/cilt-b/chapter-5-electrical-installation-2024-JAN.pdf
  - Quote: "2.2 The rated short-circuit making capacity Icm of a circuit breaker shall not be less than the maximum instantaneous asymmetric short-circuit current at the place where it is fitted."
- **Schneider blog: motors' contribution to a fault is significant even if most of the current is from the grid or the generators**
  - Source: All Motors Contribute to the Main Busbar Short-Circuit, Reality or Dream? - Schneider Electric Blog. https://blog.se.com/industry/machine-and-process-management/2018/07/16/all-motors-contribute-to-the-main-busbar-short-circuit-reality-or-dream
  - Quote: "Consequently, their contribution to fault is also significant, even if the great majority of the current will be provided by the grid or the local generation."
My reading: the marine sources agree on the idea (a fault is fed by every generator that can be in parallel and by the running motors,
at the board's own point). 46 CFR 111.51 is a US Coast Guard rule, not IEC; its small-system multiples (10 times the generators'
rated currents plus 4 times the motors') are a regulation's assumption, not physics, and the lesson should present them as "a rule a
class or flag state may set", with IEC 61363-1 as the ship method for larger systems. Motor contribution: about the locked-rotor
current, decaying in a few cycles, so it adds to the making and the first-cycle breaking duty (peak) but little to the clearing time;
the Schneider blog (a table in the same post, not quoted) shows a drive with no active front end contributes nothing and a direct-on-line motor about its starting current.
Per unit: for a bus at 1.0 pu, fault level in per unit is the reciprocal of the Thevenin impedance (the GitHub course text, SECONDARY;
a standard result). Computed (a lesson example, the numbers assumed): a 2 MVA generator with X''d = 0.15 pu on its own base gives
a source reactance of 0.15 pu on 2 MVA, so a bolted fault at its terminals is fed at 1 ÷ 0.15 = 6.67 pu = 13.3 MVA by that machine
alone (from the decrement the Generators course already teaches).

### 4.4 Overcurrent protection relays: IDMT curves, plug setting, time multiplier
- **GE relay manual: the standard inverse 3/10 characteristic**
  - Source: Technical Manual. https://www.gevernova.com/electrification/sites/default/files/resources/products/manuals/p14ded2-tm-en-11.1.pdf
  - Quote: "This characteristic is commonly known as the 3/10 characteristic, i.e. at ten times setting current and TMS of 1 the relay will operate in 3 seconds."
- **GE relay manual: the symbols t, T, I, Is and the plug setting multiplier**
  - Source: Technical Manual. https://www.gevernova.com/electrification/sites/default/files/resources/products/manuals/p14ded2-tm-en-11.1.pdf
  - Quote: "top is the operating time ● T is the time multiplier setting ● I is the measured current ● Is is the current threshold setting. The ratio I/Is is sometimes defined as ‘M’ or ‘PSM’ (Plug Setting Multiplier)."
- **GE relay manual: extremely inverse for grading with fuses and for feeders with switch-on surges**
  - Source: Technical Manual. https://www.gevernova.com/electrification/sites/default/files/resources/products/manuals/p14ded2-tm-en-11.1.pdf
  - Quote: "The long operating time of the relay at peak values of load current make the relay particularly suitable for grading with fuses and also for protection of feeders which are subject to peak currents on switching in, such as feeders supplying refrigerators, pumps, water heaters etc., which remain connected even after a prolonged interruption of supply."
- **NITTTR lab manual: plug setting multiplier worked (5 A relay set at 200%, 100 A, PSM 10, 3 s)**
  - Source: National Institute of Technical Teachers’ Training and Research, Kolkata Department of Electrical Engineering. https://www.nitttrkol.ac.in/media/download/vlab/ee/exp1/Manual.pdf
  - Quote: "Suppose, the rating of a relay is 5A and it is set at 200%, i.e. at 10A. If the current flowing through relay (secondary fault current) is 100A, then the plug setting multiplier will be 10. Against each multiplier, the manufacturer specifies trip time. In this case for PSM 10, relay shall trip @3sec"
- **NITTTR lab manual: PSM as primary fault current over (relay setting x CT ratio)**
  - Source: National Institute of Technical Teachers’ Training and Research, Kolkata Department of Electrical Engineering. https://www.nitttrkol.ac.in/media/download/vlab/ee/exp1/Manual.pdf
  - Quote: "The PSM can be expressed as PSM = Primary current (I) Primary setting current (Is) = Primary CT fault current Relay current setting"
- **IEC 60255-151 Annex A constants for curves A, B, C (SECONDARY: licensed copy hosted by a third party)**
  - Source: INTERNATIONAL STANDARD NORME INTERNATIONALE. https://elec-engg.com/wp-content/uploads/2023/08/IEC-60255-151-2009.pdf
  - Quote: "A 0,14 0 0,02 a a Inverse B 13,5 0 1 a a Very inverse C 80 0 2"
- **IEC 60255-151 definition of TMS, per unit, reference setting 1.0 (SECONDARY copy)**
  - Source: INTERNATIONAL STANDARD NORME INTERNATIONALE. https://elec-engg.com/wp-content/uploads/2023/08/IEC-60255-151-2009.pdf
  - Quote: "3.10 time multiplier setting TMS setting which describes an adjustable factor that may be provided by a relay manufacturer which is applicable to the theoretical curve of time versus characteristic quantity LICENSED TO MECON Limited. - RANCHI/BANGALORE, FOR INTERNAL USE AT THIS LOCATION ONLY, SUPPLIED BY BOOK SUPPLY BUREAU. – 8 – 60255-151 © IEC:2009 NOTE Its purpose is to allow adjustment of the relay operating times. This adjustable TMS factor is usually expressed in “per unit”. The preferred reference setting of TMS for declaration of relay characteristic is 1,0."
- **NITTTR lab manual: plotting PSM on the x-axis avoids one curve per setting; curve per TMS**
  - Source: National Institute of Technical Teachers’ Training and Research, Kolkata Department of Electrical Engineering. https://www.nitttrkol.ac.in/media/download/vlab/ee/exp1/Manual.pdf
  - Quote: "To avoid this complex situation, the plug setting multipliers (PSM) are taken on X-axis. The actual r.m.s. current flowing in the relay expressed as a multiple of the setting"
- **NITTTR lab manual: calculated against measured times at PSM 2 to 6 (TMS 1 and 0.5)**
  - Source: National Institute of Technical Teachers’ Training and Research, Kolkata Department of Electrical Engineering. https://www.nitttrkol.ac.in/media/download/vlab/ee/exp1/Manual.pdf
  - Quote: "Sr. No. Fault Current Through relay =I(On EMT39) Plug Setting Multiplier (PSM)=I/Is Relay operating time in seconds for TMS = 1 (On EMT-39) Calculated time using formula for TMS = 1 (T) Relay operating time in seconds for TMS= 0.5 (On EMT39 Calculated time using formula for TMS = 0.5 (T) 1 2.5A 1 (2.5/2.5) - - - - 2 5A 2 (5/2.5) 9.916 10.029 4.982 5.015 3 7.5A 3 (7.5/2.5) 6.203 6.302 3.156 3.151 4 10A 4 (10/2.5) 4.919 4.979 2.497 2.490 5 12.5A 5 (12.5/2.5) 4.253 4.279 2.156 2.140 6 15A 6 (15/2.5) 3.806 3.837 1.933 1.919"
- **GridAPM: the four IEC curve families and their k and alpha (SECONDARY, trade blog)**
  - Source: IEC 60255-151 Inverse-Time Curve Constants Explained | GridAPM. https://www.gridapm.com/blog/iec-60255-151-inverse-time-curve-constants
  - Quote: "The four classic families are Standard Inverse (k = 0.14, α = 0.02), Very Inverse (k = 13.5, α = 1), Extremely Inverse (k = 80, α = 2) and Long-Time Inverse (k = 120, α = 1)."
My reading: the relay's own rule is t = TMS × k ÷ ((I ÷ Is)^α − 1), with (k, α) = (0.14, 0.02) for standard inverse, (13.5, 1) for
very inverse and (80, 2) for extremely inverse. The plug setting multiplier PSM is I ÷ Is, taken on the secondary side as
(secondary fault current) ÷ (relay current setting), which is the number to read off the curve. Computed worked checks: standard
inverse, TMS 1, PSM 10 → 0.14 ÷ (10^0.02 − 1) = 0.14 ÷ 0.0471 = 2.97 s (the "3/10" rule of thumb, quoted above); very inverse, TMS 0.2,
PSM 5 → 0.2 × 13.5 ÷ 4 = 0.675 s (GridAPM, SECONDARY, gives the same); a 2000 A fault with a 50% setting of a 5 A relay on a 500/5 CT →
Is = 0.5 × 5 × 100 = 250 A primary, PSM = 2000 ÷ 250 = 8 (computed). Curve choice in words: EI for grading with fuses and for feeders that surge on switching in (GE's manual, quoted above); VI for faults
that fall off fast with distance and SI when nothing else needs matching (the same manual, lines cut by the checker, **UNCONFIRMED** as quotes).
The IEC standard's own tables are in a licensed copy hosted by a third party (SECONDARY); quote the single values only.

### 4.5 Discrimination: grading breakers, fuses and relays; reading time-current curves; overlap
- **Plant Engineering: curves are a band, not a line; a single line hides overlap **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Making sense of time-current curves - Plant Engineering. https://www.plantengineering.com/making-sense-of-time-current-curves/
  - Quote: "TCCs for fuses and circuit breakers are properly displayed as a band — not a single line. If a TCC curve is shown as a single line, most likely it is the total clearing time curve, or perhaps an average clearing time curve. Note that because of the time difference between minimum melting time and total clearing time (or for breakers, pickup vs. total clearing time), a band must always be shown around that curve. Without this band, a user may accidentally create a selective coordination failure resulting from (hidden) curve overlap."
- **Plant Engineering: how to read a TCC and the coordination time interval **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Making sense of time-current curves - Plant Engineering. https://www.plantengineering.com/making-sense-of-time-current-curves/
  - Quote: "To interpret the curves, locate a value of current on the bottom axis and follow that line vertically until it intersects the first device curve (Fig. 1). That first curve will be the first device to trip. Continue vertically to the next curve. That is the next device to trip. The time difference between the rightmost edge of the first curve and the leftmost edge of the second curve is called the Coordination Time Interval (CTI)."
- **Plant Engineering: when the nearer breaker opens first its arc impedance cuts the current **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Making sense of time-current curves - Plant Engineering. https://www.plantengineering.com/making-sense-of-time-current-curves/
  - Quote: "When that breaker closest to the fault opens first, its arc impedance forces a reduction in the current. If it is below the instantaneous pickup of the upstream breaker, selective coordination is achieved."
- **ABS blackout advisory: uncoordinated settings tripped the feeder breakers and the generator breaker instead of the one by the fault**
  - Source: BLACKOUT AWARENESS AND PREVENTION ON SHIPS: TECHNICAL AND OPERATIONAL ADVISORY. https://ww2.eagle.org/content/dam/eagle/advisories-and-debriefs/blackout-awareness-advisory.pdf
  - Quote: "At the switchboard level of a ship’s electrical system, incorrect protective device coordination can cause partial or full blackouts. The design and settings of circuit breakers and protective relays are specified to isolate any faults to the lowest level possible without causing a full blackout. Figure 5 illustrates an example of a split bus configuration where a ship’s electrical system is being operated with the bus-tie open. A fault is present within the port propulsion motor. The circuit breaker immediately upstream of the faulty motor should trip to isolate the faulty section of the system. However, due to uncoordinated current and time settings within the overcurrent protective devices, the two feeder breakers and the generator breaker upstream of the faulty motor trip instead, causing a loss of power to the port section of the ship."
- **Alstom guide: discrimination between fuses needs the major fuse rated well above the minor**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "Typically, the major fuse must have a rating of at least 160% of the minor fuse for discrimination to be obtained."
- **Alstom guide: MCCB discrimination needs a manufacturer's k factor**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "There may be a requirement that the major device should have a rating of k times the minor device to allow discrimination, in a similar manner to fuses – the manufacturer should be consulted as to value of k. Careful examination of manufacturers’ literature is always required at the design stage to determine any such limitations that may be imposed by particular makes and types of MCCBs."
- **Alstom worked example: the EI curve was too severe, the VI relay time at 40 kA was 0.71 s**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "This is too fast to give adequate discrimination and indicates that the EI curve is too severe for this application. Turning to the VI relay characteristic, the relay operation time is found to be 0.71s at a TMS of 1.0."
- **Alstom worked example: check discrimination at low currents too (8.1 s against 8.3 s needed)**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "it advisable to check discrimination at the lower current levels also at this stage. At a fault current of 4kA, the relay will operate in 8.1s, which does not give discrimination with the MCCB. A relay operation time of 8.3s is required."
- **AVITEC study: no curve overlap but a CTI below 0.3 s may still mis-coordinate; small pickup forces a larger TMS**
  - Source: Performance Evaluation of Overcurrent Relay Coordination on 20-kV Busbar and Feeders. https://ejournals.itda.ac.id/index.php/avitec/article/download/3484/pdf
  - Quote: "Although there is no curve overlapping between the two relays, a CTI value below 0.3 seconds may lead to mis-coordination"
- **SEL note: the most critical coordination condition is at maximum fault current; typical interval 0.2 to 0.4 s**
  - Source: SEL APPLICATION GUIDE. https://selinc.com/api/download/103018?lang=en-us
  - Quote: "It is important to remember that the most critical condition for coordinating these two inverse- time overcurrent relays occurs at the maximum fault current (the same current value for both relays). This is the condition for which both curves have the minimum separation, corresponding to a typical coordination interval between 0.2 and 0.4 seconds."
- **Alstom guide: major fuse at least 160% of minor; the I2t rule for fuse discrimination**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "To obtain positive discrimination between fuses, the total I ² t value of the minor fuse must not exceed the pre-arcing I ² t value of the major fuse. In practice, this means that the major fuse will have to have a rating significantly higher than that of the minor fuse, and this may give rise to problems of discrimination. Typically, the major fuse must have a rating of at least 160% of the minor fuse for discrimination to be obtained."
- **Alstom guide: fuse arrangement example where two fuses fail to discriminate and the whole board is lost**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "Discrimination between the two fuses is not obtained, as the pre-arcing I ² t of the 800A fuse is less than the total I ² t of the 630A fuse. Therefore, the major fuse will blow as well as the minor one, for most faults so that all other loads fed from the switchboard will be lost."
- **Alstom worked example: check low currents too; at 4 kA the relay takes 8.1 s and does not discriminate**
  - Source: PROTECTION & AUTOMATION. https://www.gevernova.com/electrification/sites/default/files/resources/products/applications/protection-automation-application-guide-v1.pdf
  - Quote: "At a fault current of 4kA, the relay will operate in 8.1s, which does not give discrimination with the MCCB. A relay operation time of 8.3s is required."
- **IEEE Houston: log-log paper compresses a wide range of values**
  - Source: Slide 1. https://r5.ieee.org/houston/wp-content/uploads/sites/32/2016/01/2015-11-03-Overcurrent-Coordination-Industrial-Applications.pdf
  - Quote: "Log-Log scale compresses values to a more manageable range."
- **IEEE Houston: primary devices clear first, backup devices wait; selectively coordinated at all fault levels**
  - Source: Slide 1. https://r5.ieee.org/houston/wp-content/uploads/sites/32/2016/01/2015-11-03-Overcurrent-Coordination-Industrial-Applications.pdf
  - Quote: "Primary devices sense, operate & clear the fault first. Backup devices wait for sufficient time to allow operation of primary devices. Coordination Time Intervals (CTIs) # The CTI is the amount of time allowed between a primary device and its upstream backup. Feeder Main ## When two such devices are coordinated such that the primary device “should” operate first at all fault levels, they are “selectively” coordinated."
- **IEEE Houston: inverse-time curves are highly susceptible to changes in fault current (CTI 0.2 s at 10 kA but 0.06 s at 20 kA)**
  - Source: Slide 1. https://r5.ieee.org/houston/wp-content/uploads/sites/32/2016/01/2015-11-03-Overcurrent-Coordination-Industrial-Applications.pdf
  - Quote: "For a fault current of 10 kA the CTI is 0.2 s. For a fault current of 20 kA the CTI is 0.06 s. # Conclusion – inverse-time curves are highly susceptible to changes in current. Add definite time when possible."
My reading: three ways to grade (time, current, both) and why the inverse relay evolved from the faults of the first two; the
grading margin is the time gap between two relays, and in the Alstom guide it is built from the breaker's interrupting time, the relays'
timing errors and overshoot, CT errors and a final margin, falling from 0.5 s once to about 0.3 s with numerical relays (seen in that guide's
chapter 9, cut by the checker, so **UNCONFIRMED** as quotes; SEL's 0.2 to 0.4 s and AVITEC's 0.3 s are quoted). The lesson's best interactive is dragging a curve and watching the margin at every
current (not just one), because margin is smallest at the maximum fault current (SEL note) and can also vanish at low current (Alstom
worked example: 8.1 s against 8.3 s needed). A curve is a band, not a line. What goes wrong: the ABS advisory's case is a
split-bus fault in a propulsion motor where the feeder breakers and the generator breaker tripped instead of the motor's own
breaker, which blacked out a section: the lesson's "what goes wrong when they overlap" screen can use it in words.

### 4.6 Coupling and breaking connections: bus-ties, shore, interlocks
- **IIMS UR Rec 182: shore supply can only be connected to a dead switchboard in a blackout transfer**
  - Source: No. Onshore Power Supply No. 182 182. https://iims-media-library.s3.eu-west-2.amazonaws.com/wp-content/uploads/2025/02/03145947/Rec-182-New-Dec-2024.pdf
  - Quote: "When load transfer is via blackout, interlocking means should be provided to ensure that the shore supply can only be connected to a dead switchboard. 3.9.2 The simultaneous connection of an HVSC and a ship source of electrical power to the same dead section of the ship's electrical system should be prevented."
- **IIMS: interlocking must be fault tolerant, including a fault in the blackout monitoring circuit**
  - Source: No. Onshore Power Supply No. 182 182. https://iims-media-library.s3.eu-west-2.amazonaws.com/wp-content/uploads/2025/02/03145947/Rec-182-New-Dec-2024.pdf
  - Quote: "The interlocking system should be fault tolerant so that connection to a live switchboard is prevented when operating normally and also in the event of a fault, for example a fault in the blackout monitoring circuit."
- **IIMS: instruments at the receiving board include phase sequence and synchronising device**
  - Source: No. Onshore Power Supply No. 182 182. https://iims-media-library.s3.eu-west-2.amazonaws.com/wp-content/uploads/2025/02/03145947/Rec-182-New-Dec-2024.pdf
  - Quote: "phase sequence indicator or lamps, and .5 one synchronizing device. One voltmeter and one frequency meter should be connected to the switchboard’s busbars. The other voltmeter and frequency meter should enable the voltage and frequency of the shore connection to be measured."
- **Indian Register: blackout transfer breaker only in the no-voltage condition; shore and board power never together onto a dead board**
  - Source: Microsoft Word - Guidelines on High Voltage Shore Connection Systems_Rev 01_July 2025_CLN version. https://www.irclass.org/media/7893/guidelines-on-shore-connection-systems-on-ships_rev-01_july-2025.pdf
  - Quote: "Load transfer via blackout : In such cases, the interlocking means are to be provided such that the shore power circuit breaker activates only in the no voltage condition. Interlocking means are to be provided so that shore power and on-board power are not switched on simultaneously onto a dead switchboard."
- **Indian Register: short-time parallel needs automatic synchronising, load transfer, shore voltage within the AVR range**
  - Source: Microsoft Word - Guidelines on High Voltage Shore Connection Systems_Rev 01_July 2025_CLN version. https://www.irclass.org/media/7893/guidelines-on-shore-connection-systems-on-ships_rev-01_july-2025.pdf
  - Quote: "The shore power voltage is to be within the regulation range of the automatic voltage regulator of the on-board generator  Automatic means of synchronization are to be provided  Automatic means of load transfer are to be provided"
- **Shore supply connection (trade blog, SECONDARY): phase sequence test and wrong sequence means swap two phases**
  - Source: Chief Engineer's Log. https://chiefengineerlog.com/2022/09/09/what-you-need-to-know-about-shore-power-connection/
  - Quote: "Prior to turning on the shore power circuit-breaker, it is important to double check the phase sequence. Correct or incorrect phase sequence is shown by the SHORE POWER PHASE SEQUENCE indicator. If the phase sequence is correct for this vessel, the CORRECT lamp will be illuminated when the PHASE SEQUENCE TEST pushbutton is pressed. In the event of incorrect phase sequence, the WRONG lamp will be illuminated and the shore supply must be isolated and two supply phases changed over. The supply should then be reinstated and the phase sequence checked again. If there is a fault on the shore supply, both lamps will be illuminated."
- **Shore supply (trade blog, SECONDARY): generator ACBs and shore breaker interlocked so shore is never paralleled**
  - Source: Chief Engineer's Log. https://chiefengineerlog.com/2022/09/09/what-you-need-to-know-about-shore-power-connection/
  - Quote: "Interlocking is provided between the ship’s main diesel generator ACBs, the emergency generator ACB and the shore supply breaker. The shore supply breaker cannot be closed if any of the ship’s generator ACBs are closed. Conversely, none of the ship’s generator ACBs can be closed if the shore supply breaker is closed. This arrangement prevents the shore supply being paralleled with any other supply."
- **ETO Q&A site (SECONDARY): phase sequence checked before shore power is connected**
  - Source: Procedure for the Operation of Shore Power | Questions & Answers. https://www.electrotechnicalofficer.com/2021/05/procedure-for-operation-of-shore-power.html
  - Quote: "The phase sequence should be checked before connecting shore power to the switchboards."
My reading: two ways to transfer to shore: through a blackout (shore connected only to a dead board, interlocked, fault tolerant) or
by short parallel with automatic synchronising (shore voltage within the generator AVR's range, a transfer time limit that aborts the
transfer). Checks before closing a shore breaker: voltage, frequency, phase sequence (and for blackout transfer, no generator
breaker closed). The lesson ties to Generators' synchronising (lamps, synchroscope) by name; it does not re-teach it. Why shore
and generators are interlocked (my reading, from the quoted rules): the two sources are not locked together in phase, so closing both onto one live
board is a paralleling without synchronising, and a fault would be fed from both. The trade-blog lines (SECONDARY) are the operating habit
(isolate and swap two supply phases if the indicator says wrong).

### 4.7 The emergency supply
- **SOLAS II-1/43 cargo ships: emergency generator starts automatically, 45 seconds, transitional source **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: Regulation 43 - Emergency source of electrical power in cargo .... https://www.imorules.com/GUID-7F31AD5F-EA75-4FB7-AFA1-04BCEFA9462B.html
  - Quote: "started automatically upon failure of the main source of electrical power supply unless a transitional source of emergency electrical power in accordance with paragraph 3.1.3 is provided; where the emergency generator is automatically started, it shall be automatically connected to the emergency switchboard; those services referred to in paragraph 4 shall then be connected automatically to the emergency generator; and unless a second independent means of starting the emergency generator is provided the single source of stored energy shall be protected to preclude its complete depletion by the automatic starting system; and * .3 provided with a transitional source of emergency electrical power as specified in paragraph 4 unless an emergency generator is provided capable both of supplying the services mentioned in that paragraph and of being automatically started and supplying the required load as quickly as is safe and practicable subject to a maximum of 45 s."
- **SOLAS II-1/43: the emergency switchboard is fed from the main switchboard by an interconnector feeder, protected and disconnected on failure **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: imorules.com. https://www.imorules.com/GUID-7F31AD5F-EA75-4FB7-AFA1-04BCEFA9462B.html
  - Quote: "The emergency switchboard shall be supplied during normal operation from the main switchboard by an interconnector feeder which is to be adequately protected at the main switchboard against overload and short circuit and which is to be disconnected automatically at the emergency switchboard upon failure of the main source of electrical power. Where the system is arranged for feedback operation, the interconnector feeder is also to be protected at the emergency switchboard at least against short circuit."
- **SOLAS II-1/43: indicator at the main board when emergency or transitional batteries are discharging **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: imorules.com. https://www.imorules.com/GUID-7F31AD5F-EA75-4FB7-AFA1-04BCEFA9462B.html
  - Quote: "An indicator shall be mounted in a suitable place on the main switchboard or in the machinery control room to indicate when the batteries constituting either the emergency source of electrical power or the transitional source of electrical power referred to in paragraph 3.2 or 4 are being discharged."
- **ClassNK (SOLAS II-1/42.3): emergency generator starts automatically, connects automatically, 45 seconds, transitional source**
  - Source: https://www.classnk.com/hp/pdf/rules/501_passenger_e_202606.pdf. https://www.classnk.com/hp/pdf/rules/501_passenger_e_202606.pdf
  - Quote: "The emergency generator is to be started automatically upon failure of the main source of electrical power and to be automatically connected to the emergency switchboard; those services referred to the requirements in 2.3.4 are then to be transferred automatically to the emergency generator; The emergency generator is to supply the required load as quickly as is safe and practicable subject to a maximum of 45 seconds ; (c) A transitional source of emergency electrical power specified in 2.3.4 is to be provided."
- **MAIB report: blackout recovery designed to start standby generator, else emergency generator after 15 s delay; took 21 s**
  - Source: Clonlee Report No 6/2012. https://maritimesafetyinnovationlab.org/wp-content/uploads/2024/03/UKMAIB-MV-Clonlee-Blackout-Grounding-March-2011.pdf
  - Quote: "If a standby generator was not available the control system should have restored power to the emergency switchboard by automatically starting the emergency generator after a 15 second delay. ### At the time of the first blackout on board _Clonlee,_ both DGs were reported to be running and connected to the main switchboard. With no standby DG, the emergency generator started and power to the emergency switchboard was restored after 21 seconds."
- **BV: the emergency generator can feed the main switchboard back after shedding non-essential load**
  - Source: BV_PropulsionLoss_11x16_2101:BV_PropulsionLoss_11x16_2101. https://marine-offshore.bureauveritas.com/sites/g/files/zypfnx136/files/media/document/PropulsionLoss_FINAL_web_0.pdf
  - Quote: "This can be accomplished by shedding all nonessential load from the main switchboard i.e. fans, galley non- essentials etc. and closing the feedback breaker thereby allowing the emergency generator to power the main switchboard."
- **BV: before back-feeding, non-essential breakers must be open to avoid tripping the emergency generator breaker**
  - Source: BV_PropulsionLoss_11x16_2101:BV_PropulsionLoss_11x16_2101. https://marine-offshore.bureauveritas.com/sites/g/files/zypfnx136/files/media/document/PropulsionLoss_FINAL_web_0.pdf
  - Quote: "Before back-feeding power from the emergency switchboard, breakers for non-essential equipment must be opened in order to prevent overloading and tripping the emergency generator breaker."
- **SOLAS II-1/43: transitional source is a battery for at least half an hour with voltage within 12% **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: imorules.com. https://www.imorules.com/GUID-7F31AD5F-EA75-4FB7-AFA1-04BCEFA9462B.html
  - Quote: "The transitional source of emergency electrical power where required by paragraph 3.1.3 shall consist of an accumulator battery suitably located for use in an emergency which shall operate without recharging while maintaining the voltage of the battery throughout the discharge period within 12% above or below its nominal voltage and be of sufficient capacity and shall be so arranged as to supply automatically in the event of failure of either the main or the emergency source of electrical power for half an hour at least the following services"
- **SOLAS II-1/43: periodic testing of the complete emergency system, including automatic starting **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: imorules.com. https://www.imorules.com/GUID-7F31AD5F-EA75-4FB7-AFA1-04BCEFA9462B.html
  - Quote: "Provision shall be made for the periodic testing of the complete emergency system and shall include the testing of automatic starting arrangements."
- **MAIB Clonlee: emergency generator restored the emergency circuits 21 seconds after the blackout**
  - Source: Clonlee Report No 6/2012. https://maritimesafetyinnovationlab.org/wp-content/uploads/2024/03/UKMAIB-MV-Clonlee-Blackout-Grounding-March-2011.pdf
  - Quote: "Twenty-one seconds later, the emergency generator cut in automatically and restored power to the ship’s emergency circuits."
- **MAIB Clonlee: designed blackout recovery (standby generator, else emergency generator after 15 s)**
  - Source: Clonlee Report No 6/2012. https://maritimesafetyinnovationlab.org/wp-content/uploads/2024/03/UKMAIB-MV-Clonlee-Blackout-Grounding-March-2011.pdf
  - Quote: "the system was designed to restore power to the main and emergency switchboards by automatically starting the standby DG and connecting it to the main bus bars. If a standby generator was not available the control system should have restored power to the emergency switchboard by automatically starting the emergency generator after a 15 second delay."
- **MAIB Clonlee: stopping the emergency generator cut steering gear, emergency lighting and navigation lights**
  - Source: Clonlee Report No 6/2012. https://maritimesafetyinnovationlab.org/wp-content/uploads/2024/03/UKMAIB-MV-Clonlee-Blackout-Grounding-March-2011.pdf
  - Quote: "When the engineers manually stopped the emergency generator, they cut the power supplies to the ship’s emergency services. This action resulted in the vessel losing its emergency lighting circuits, steering gear and navigation lights"
My reading: the SOLAS chain in order: main supply fails; the interconnector feeder opens at the emergency board; the emergency
generator starts and connects automatically, within 45 s at the latest; the transitional battery covers the gap for services that
cannot wait (a half hour at least, voltage within 12%); the indicator at the main board
shows a battery discharging; the whole system is tested periodically including the automatic start. The Clonlee report is a
timeline to quote in a lesson: emergency generator cut in after 21 s (a blackout as the ship entered port); stopping it by hand cut the steering gear. The MAIB
lines are a useful "what a person does at a dead board" lesson without any naval detail. The IMO interpretation's 30 s for a standby
generator after loss of power is for a ship where one generator normally supplies; it is not the 45 s of the emergency generator.

### 4.8 DC distribution and testing that protection works
- **ABB TAP: conventional DC interruption succeeds only if arc voltage exceeds supply voltage**
  - Source: — Protection Devices for Direct Current Applications. https://library.e.abb.com/public/4b22f4bae7e5424d9bf87039c3c1d0ba/9AKK108470A2501_Technical%20Application%20Paper_Protection%20Devices%20for%20Direct%20Current%20Applications.pdf
  - Quote: "The interruption is successful only if Ua > U and if the circuit breaker can support energy Wa , which can be about 1.5 times higher than the initial energy."
- **Siemens: DC has no natural zero crossing; forced zero crossing needed**
  - Source: Protections for data centers. https://assets.new.siemens.com/siemens/assets/api/uuid:cacbc29b-5d0d-4b12-9053-696eb0b43e74/Protections-for-Data-Centers-Powered-by-Direct-Current-Technical-Paper_original.pdf
  - Quote: "Lastly, DC power doesn’t have the natural current zero-crossing as in an AC system. Therefore, a forced zero-crossing must be created by switching and interrupting devices."
- **Siemens: fuses see current keep rising before melting; both high and low fault currents matter for coordination**
  - Source: Protections for data centers. https://assets.new.siemens.com/siemens/assets/api/uuid:cacbc29b-5d0d-4b12-9053-696eb0b43e74/Protections-for-Data-Centers-Powered-by-Direct-Current-Technical-Paper_original.pdf
  - Quote: "In short-circuit conditions, fault current continues to rise during the pre-melting phase, which presents coordination challenges similar to mechanical breakers, since protection devices at different stages can see fault current. Fuses also have TCCs to define the time needed before melting ... ungrounded conductors are needed when fuses are used. Also, like circuit breakers, the lower the fault current, the longer the arcing time. Therefore, both high and low fault currents need to be considered when planning coordination."
- **Siemens: mechanical DC breakers arc longer at lower current**
  - Source: Protections for data centers. https://assets.new.siemens.com/siemens/assets/api/uuid:cacbc29b-5d0d-4b12-9053-696eb0b43e74/Protections-for-Data-Centers-Powered-by-Direct-Current-Technical-Paper_original.pdf
  - Quote: "With similar time constants, the arcing time increases as the current level reduces. This is due to the lower electromagnetic field that comes with lower current to interact with the arc chambers."
- **USBR: primary injection tests the whole chain including CT ratio and polarity**
  - Source: Operation, Maintenance, and Field Test Procedures for Protective Relays and Associated Circuits. https://www.usbr.gov/power/data/fist/FIST_3-8_(9-2021).pdf
  - Quote: "One approach to test the total protection system is to use primary injection techniques (see appendix H) that trigger protective relays and lockout relay, trip circuit breakers, and initiate annunciations and indications. This technique also tests the CT or PT ratios, polarity, and phasing."
- **USBR: secondary injection finds wiring errors if primary is not possible**
  - Source: Operation, Maintenance, and Field Test Procedures for Protective Relays and Associated Circuits. https://www.usbr.gov/power/data/fist/FIST_3-8_(9-2021).pdf
  - Quote: "If primary injection is not possible, use secondary injection techniques (see appendix H). These techniques locate wiring errors, insulation failures, loose connections, and other problems that go undetected if only relays are tested."
- **Megavar: secondary injection tests the relay; primary tests the relay and the CT circuit (trade, SECONDARY)**
  - Source: Protection Relay Testing Guide | Test Intervals | Megavar. https://megavar.com.au/technical-insights/protection-relay-testing-guide
  - Quote: "Secondary injection tests the relay; primary injection tests the relay and the CT circuit that feeds it."
- **Megger: secondary injection tells you nothing about the CT and its connections**
  - Source: Protection testing the primary way | Megger. https://www.megger.com/en-gb/et-online/december-2019/Protection-testing-the-primary-way
  - Quote: "But it would tell you nothing about the CT and the connections between the CT and the relay."
- **Eaton: secondary injection does not validate the integral CTs in a breaker**
  - Source: Primary vs secondary injection testing of molded case circuit breakers. https://www.eaton.com/content/dam/eaton/services/eess/eess-documents/eaton-eess-mccb-primary-vs-secondary-injection-testing-mz027042en.pdf
  - Quote: "It should be noted that the secondary injection test does not validate the integral current transformers within the circuit breakers"
- **ABB DC paper: arc extinction in DC is particularly difficult**
  - Source: ABB circuit-breakers for direct current applications. https://library.e.abb.com/public/37340c2cd069c912c1257385003d26d2/1SDC007104G0201.pdf
  - Quote: "Direct current presents different problems than alternat- ing current with aregard to the phenomena associated to the interruption of high value currents since the arc extinction results to be particularly difficult."
- **ABB DC paper: DC has no natural zero so the current must be forced to zero**
  - Source: ABB circuit-breakers for direct current applications. https://library.e.abb.com/public/37340c2cd069c912c1257385003d26d2/1SDC007104G0201.pdf
  - Quote: "With direct current there is not such natural passage and therefore, to guarantee arc extinc- tion, the current must decrease to null (forcing the current passage through zero)."
- **ABB DC paper: extinction time proportional to L/R**
  - Source: ABB circuit-breakers for direct current applications. https://library.e.abb.com/public/37340c2cd069c912c1257385003d26d2/1SDC007104G0201.pdf
  - Quote: "it is possible to conclude that the extinction time of a direct current is proportional to the time constant of the circuit T = L/R and to the extinction constant. The extinction constant is a parameter depending on the arc characteristic and on the circuit supply voltage."
- **ABB DC paper: a gradual extinction needs a cooled, extended arc; arc voltage above supply**
  - Source: . https://library.e.abb.com/public/37340c2cd069c912c1257385003d26d2/1SDC007104G0201.pdf
  - Quote: "to obtain a gradual extinction (the graph represents the descent of Ip), it is necessary to cool and extend the arc, so that a higher and higher arc resistance is inserted in the circuit (with the consequent increase of the arc voltage Ua)."
- **ABB DC paper: three duties of a DC breaker (rapid tripping, current limiting, overvoltage reduction); more poles in series for higher voltage**
  - Source: . https://library.e.abb.com/public/37340c2cd069c912c1257385003d26d2/1SDC007104G0201.pdf
  - Quote: "in order to guarantee breaking of a short- circuit current in a d.c. system it is necessary to employ circuit-breakers which can ensure: - rapid tripping with adequate breaking capacity; - high fault current limiting capacity; - overvoltage reduction effect."
- **ABB DC paper: the second earth fault can leave a breaker interrupting with full voltage on one polarity and insufficient arc voltage**
  - Source: . https://library.e.abb.com/public/37340c2cd069c912c1257385003d26d2/1SDC007104G0201.pdf
  - Quote: "in case of a second earth fault, the CB could have to interrupt the fault current, under the worst conditions, with the full voltage applied to a single polarity and consequently with an insufficient arc voltage"
- **Birmingham marine DC paper: DC fault currents rise rapidly and lack current zero crossings**
  - Source: Fault Analysis and Protection Scheme for Marine DC Power ... - Pure. https://pure-oai.bham.ac.uk/ws/portalfiles/portal/301239022/2026107545_Meraj.pdf
  - Quote: "Unlike in alternating current (AC) systems, DC fault currents rise extremely rapidly and lack natural current zero crossings, making conventional protection methods inadequate"
- **ABS DC rules: bus protection settings coordinated with other protection functions**
  - Source: Requirements for Direct Current (DC) Power Distribution Systems for Marine and Offshore Applications. https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/other/293-requirements-for-direct-current-(dc)-power-distribution-systems-for-marine-and-offshore-applications/293-dc-power-reqts-july22.pdf
  - Quote: "The bus protection function settings are to be coordinated with other protection function settings."
My reading: why a DC arc is harder: the arc must be pushed up above the supply voltage (arc voltage greater than the source) and
there is no zero crossing to help; the time taken is related to the circuit's L ÷ R, (my inference: a small L ÷ R means a fast rise, so the breaker must act fast, and a quick fall once the arc voltage wins); mechanical DC breakers arc longer at low current than at high (Siemens), so both ends
of the fault range must be checked. Fuses are common on DC boards ("commonly used in low-voltage DC applications ... battery protection"
is in the ODU thesis, which the checker cut, **UNCONFIRMED** as a quote; the Birmingham paper's line that a ruptured fuse must be replaced rather than reset was cut, **UNCONFIRMED** as a quote). A second earth fault on an
insulated DC system leaves one pole carrying the full voltage with too little arc voltage (ABB), which links straight to Insulated
systems and earth faults and to Batteries (the battery is the DC source; the Batteries course is next in the folder). Proving
protection works: secondary injection puts test current into the relay and proves every setting and time; primary injection puts real
current through the CT and the wiring, so it proves ratio, polarity and the loop; a full commissioning uses both. One caution from
Schneider (not quoted here, the checker cut the line): the breaker maker's preferred method for its own trip units is secondary
injection, because a wrong primary injection can damage the breaker.

---

## 5. Prerequisites

What this topic leans on, and who has it:
- **Ohm's law, power, series and parallel:** Dan has all of it (Foundational maths, AC circuits).
- **Phasors, three-phase, star and delta, power factor:** AC circuits (built). Used as a reminder, never taught.
- **Reading a single-line diagram:** Reading drawings and schematics (built). The switchboard lesson uses its lesson 2 diagram.
- **Short-circuit decrement, AVR and governor, synchronising, reverse power:** Generators and paralleling (built), by name.
- **Percentage impedance, regulation, CTs:** Transformers and magnetism (built), by name.
- **IT systems, first and second fault, loop current against a breaker's trip:** Insulated systems and earth faults (built).
- **Device selection (Ib ≤ In ≤ Iz), breaking capacity (434.5.1), time-current curve of a device:** Design and verification (built).
- **Logarithms, powers (for the relay formula and for log-log axes):** Exponentials and logarithms, Powers and roots (built).
- **Capacitance and inductance, the time constant (for the DC arc and for L ÷ R):** Electronics and power electronics, AC circuits, Differential equations (built).
- **Per unit:** not yet taught in any built course. **Taught inline** in the fault level lesson (a base and a ratio; the transformer lesson's percentage
  impedance is the same idea). One screen, no more.
- **Motor starting current and protection relays for motors:** deferred to Motor starting, control and protection (built alongside); named only
  where a sentence needs it (a motor feeds a fault; a motor start must not trip a feeder).
- **Instrument transformers, test instruments, polarisation index and IR trending:** deferred to Measurement and test instruments and to
  Maintenance and condition monitoring. Only "a CT feeds the relay and primary injection proves it" is used here.
- **Batteries (cells, state of charge, charging):** the next-but-one course; the DC lesson says only that the battery is a source with a fault current.

What must be taught inline, and no earlier course teaches: the inverse-time relay formula and its two settings, the arc in a breaker, the idea
of "let-through" for a fuse, the grading margin, and the SOLAS emergency chain.

---

## 6. Misconceptions and learning science for each skill

### 6.1 Learners' ideas about circuits that this course meets again
All from physics education research on simple circuits; none is about protection itself, but every one is a trap in fault current work
(fault current taking "the path of least resistance", a fault being treated as downstream only, "the breaker takes the current" thinking).
- **Physical Review PER 2026: sequential reasoning and current consumption more prevalent among undergraduates**
  - Source: Prevalence and consistency of student ideas on simple dc circuits: A comparison between high school and undergraduate students | Phys. Rev. Phys. Educ. Res.. https://journals.aps.org/prper/abstract/10.1103/z1dd-kvk1
  - Quote: "Notably, certain ideas well documented in the literature, such as “sequential reasoning” and “current consumption,” are significantly more prevalent among undergraduates."
- **Physics Education: sequential reasoning; changing an element only affects the downstream parts**
  - Source: An analogical simulation for teaching electric circuits: a rationale for use in lower secondary school - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ac03fe
  - Quote: "changing an element in a circuit only affects the parts of the circuit that are ‘downstream’ of the element in terms of the direction of current flow (sequential reasoning)."
- **Engelhardt and Beichner: students assign the properties of current to voltage and resistance**
  - Source: PHYSICS EDUCATION RESEARCH SECTION Students’ understanding of direct current resistive electrical circuits. https://web.phys.ksu.edu/papers/2004/englehardt-beichner-ajp-1-04.pdf
  - Quote: "Students tended to focus on the current in solving problems and to confuse terms, often assigning the properties of current to voltage and/or resistance."
- **Engelhardt and Beichner: the battery as a constant source of current was the idea used most often**
  - Source: PHYSICS EDUCATION RESEARCH SECTION Students’ understanding of direct current resistive electrical circuits. https://web.phys.ksu.edu/papers/2004/englehardt-beichner-ajp-1-04.pdf
  - Quote: "the idea that the battery is a constant source of current was used most often in answering the questions."
- **Engelhardt and Beichner: 17% of students could not identify a short or its effect**
  - Source: PHYSICS EDUCATION RESEARCH SECTION Students’ understanding of direct current resistive electrical circuits. https://web.phys.ksu.edu/papers/2004/englehardt-beichner-ajp-1-04.pdf
  - Quote: "17% of the students could not identify a short in a circuit and/or determine what effect the short had on the circuit,"
- **Engelhardt and Beichner: sequential reasoning, current thought to be influenced by each element in turn**
  - Source: PHYSICS EDUCATION RESEARCH SECTION Students’ understanding of direct current resistive electrical circuits. https://web.phys.ksu.edu/papers/2004/englehardt-beichner-ajp-1-04.pdf
  - Quote: "Students using sequential reasoning believe that current travels around the circuit and is influenced by each element as it is encountered,"
- **Engelhardt and Beichner: local reasoning, current splits equally at every junction**
  - Source: PHYSICS EDUCATION RESEARCH SECTION Students’ understanding of direct current resistive electrical circuits. https://web.phys.ksu.edu/papers/2004/englehardt-beichner-ajp-1-04.pdf
  - Quote: "local reasoning means that the cur- rent divides into two equal parts at every junction regardless of what is happening elsewhere."
- **Engelhardt and Beichner: many students reason that if the current in a part is zero the voltage is zero**
  - Source: PHYSICS EDUCATION RESEARCH SECTION Students’ understanding of direct current resistive electrical circuits. https://web.phys.ksu.edu/papers/2004/englehardt-beichner-ajp-1-04.pdf
  - Quote: "Many students reasoned that because the current in a part of the circuit is zero, the voltage also is zero."
- **Physics Education 2021: battery is a constant potential difference, not a constant current**
  - Source: An analogical simulation for teaching electric circuits: a rationale for use in lower secondary school - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ac03fe
  - Quote: "The belief that an ideal battery provides a constant current rather than a constant potential difference across its terminals"
- **Physics Education 2021: sequential reasoning, a change only matters downstream**
  - Source: An analogical simulation for teaching electric circuits: a rationale for use in lower secondary school - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ac03fe
  - Quote: "or believe that changing an element in a circuit only affects the parts of the circuit that are ‘downstream’ of the element in terms of the direction of current flow (sequential reasoning)."
- **Physics Education 2021: these ideas are stable and resist instruction**
  - Source: An analogical simulation for teaching electric circuits: a rationale for use in lower secondary school - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ac03fe
  - Quote: "these alternative conceptions have proven to be stable mental structures"
- **Physics Education 2021: no single analogy overcomes all of the conceptions; use more than one**
  - Source: An analogical simulation for teaching electric circuits: a rationale for use in lower secondary school - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ac03fe
  - Quote: "It is therefore advisable that learners engage with more than one analogy to illustrate different aspects of the electric circuit."
My reading, skill by skill:
- **Fault level (4.3):** "the battery is a constant current source" is the same slip as "a source supplies the same fault current wherever
  the fault is". Show the board's fault level change with the number of generators and with the motors running; ask for a prediction first.
- **Relays (4.4):** "current is consumed" and "only the part downstream matters" (sequential reasoning) are both wrong for a relay on a feeder:
  a fault upstream of the relay does not trip it, and a fault downstream of every other relay is seen by all of them.
- **Discrimination (4.5):** "local reasoning" (current splits evenly regardless) and "a transformer is a source of fault current" (the Multiquip
  line was cut by the checker, **UNCONFIRMED** here, but the idea is in the Alstom guide and the Schneider EIG: the transformer only delivers what the source
  allows) are the two to confront in the fault level and discrimination lessons.
- The Physics Education paper (2021) finds these ideas stable and (in the lines the checker kept) that no single analogy fixes every idea, so each lesson should
  predict first, then play, then explain (the app's own method), and no lesson should lean on a single water or pipe picture.

### 6.2 Misconceptions about protection itself
- **IEEE Houston talk: log-log paper compresses a wide range; I2t withstand curves are straight lines**
  - Source: Slide 1. https://r5.ieee.org/houston/wp-content/uploads/sites/32/2016/01/2015-11-03-Overcurrent-Coordination-Industrial-Applications.pdf
  - Quote: "Log-Log scale compresses values to a more manageable range. • I ² t withstand curves plot as ## straight lines."
- **ETEM: G function can trip the main before the feeder; disabling I without checking short-time withstand is unsafe **SECONDARY** (hosted copy or trade page, not the original publisher)**
  - Source: LSI vs LSIG: Coordination, Fault Current & Ontario Code | ETEM Engineering. https://etemengineering.ca/articles/circuit-breaker-lsi-lsig
  - Quote: "A poorly coordinated G function can trip the main before the feeder device. Conversely, disabling instantaneous protection without confirming the breaker's short-time rating and instantaneous override can create an unsafe design."
Findings with fewer sources, my reading (none of these has a research paper behind it that I could find):
- "If the two curves do not cross, they discriminate." Not enough: the band, the breaker's clearing time and the CT error must also fit (Plant Engineering; the
  AVITEC study says no overlap with an interval below 0.3 s may still mis-coordinate).
- "One setting at one fault current proves it." Margin is smallest at the maximum fault current and may be lost at low current (SEL, Alstom). Check the whole range.
- "A smaller pickup is safer." The AVITEC study's conclusion is that an excessively small pick-up forces a larger TMS, and the curves then close up on the backup's (conclusion seen, cut by the checker, **UNCONFIRMED** as a quote).
- "I²t is energy in joules." It is a thermal measure in A²s (a trade page; the checker cut it, **UNCONFIRMED**).
- "Time-current curves are a graph like any other." They are log-log (both axes), so equal steps are ratios. **UNCONFIRMED**: I found no study of
  how learners read log-log protection curves; the IEEE Houston talk says why the axes are log (and why I²t withstand lines come out straight).
- "Take the arc away by opening the contacts." The arc carries the current after the contacts part (ABB MV paper, cut by the checker, **UNCONFIRMED** as a quote;
  the NRC and IEEE lines in 4.2 say the same).

Learning science, the app's own method applies directly: predict, play, explain. Two interactives suit best: dragging the TMS and the plug setting
against another relay's curve while a fault slider shows the time gap at the fault level, and a board in which the learner chooses which breaker
trips for a fault and sees the section go dark (the ABS case) when it is wrong. Quick checks on the PSM arithmetic suit a numeric answer; the relay
curves suit "which curve trips first at this current" reading.

---

## 7. Where it is used for an electrician going into marine engineering

### 7.1 Seagoing electro-technical officer roles (job pages, public)
- **KiwiRail ETO: operate generators and distribution systems; switchboard and network configuration changes**
  - Source: Microsoft Word - ETO - Position Description. https://www.kiwirail.co.nz/assets/Careers/VM/ETO-Position-Description.pdf?vid=4
  - Quote: "Operate generators and distribution systems including coupling, load sharing and changing over generators as well as changes to switchboards and distribution network configuration."
- **Serco ETO: safety and emergency systems testing; propulsion power generation, distribution, redundancy**
  - Source: Electro-Technical Officer in Portsmouth, Hampshire, United Kingdom | Maritime at Serco. https://careers.serco.com/gb/en/job/312086
  - Quote: "Maintenance, testing, and support of shipboard safety and emergency systems, ensuring their continued availability and compliance with statutory, Class, and Company requirements."
- **Serco ETO: power generation, distribution, drive, control and redundancy systems**
  - Source: Electro-Technical Officer in Portsmouth, Hampshire, United Kingdom | Maritime at Serco. https://careers.serco.com/gb/en/job/312086
  - Quote: "Electrical and technical support for propulsion related, vessel manoeuvring, and Dynamic Positioning (DP) systems, including associated power generation, distribution, drive, control, and redundancy systems, where fitted."
- **Irish Lights ETO: comprehensive knowledge of the vessel's generation, distribution and power management**
  - Source: CANDIDATE BRIEFING PACK ELECTRO-TECHNICAL OFFICER ILV GRANUAILE NAVIGATION, MARITIME AND CONSENTING DEPARTMENT. https://www.irishlights.ie/media/67448/Candidate-Briefing-Pack_ETO_Final.pdf
  - Quote: "Have a comprehensive knowledge of the Vessels power generation, distribution system, power management system, propulsion system, auxiliary systems including hotel services, Cranes, Hydraulics etc and all aspects of bridge integrated systems"
- **Hornbeck ETO: maintenance, trouble shooting and repair of power management systems**
  - Source: https://hornbeckoffshore.wd5.myworkdayjobs.com/en-US/Hornbeck/job/Marine-Transportation--Specialty-US/Electro-Technical-Officer_JR100453. https://hornbeckoffshore.wd5.myworkdayjobs.com/en-US/Hornbeck/job/Marine-Transportation--Specialty-US/Electro-Technical-Officer_JR100453
  - Quote: "The ETO is responsible for the management, maintenance, trouble shooting, and repair of shipboard electrical, electronic, and power management systems and equipment"
- **Serco ETO: fault diagnosis and system recovery under operational conditions**
  - Source: Electro-Technical Officer in Portsmouth, Hampshire, United Kingdom | Maritime at Serco. https://careers.serco.com/gb/en/job/312086
  - Quote: "Experience with fault diagnosis and system recovery under operational conditions"

### 7.2 Why it matters when it goes wrong
- **ABS advisory: the design and settings of breakers and relays isolate a fault to the lowest level without a blackout**
  - Source: BLACKOUT AWARENESS AND PREVENTION ON SHIPS: TECHNICAL AND OPERATIONAL ADVISORY. https://ww2.eagle.org/content/dam/eagle/advisories-and-debriefs/blackout-awareness-advisory.pdf
  - Quote: "The design and settings of circuit breakers and protective relays are specified to isolate any faults to the lowest level possible without causing a full blackout."

My reading: the ETO lines above are the proof that this topic is the daily work of Dan's route (operate and change over switchboards,
test protective devices, understand a drawing), and the ABS advisory is the one-paragraph case for protection coordination.

---

## 8. Size

- Brilliant spends 31 lessons in 7 levels on circuits (394 exercises) and 9 on electrostatics, and none on protection (section 1).
- The public protection courses spend a chapter or a module on each: the IDC book has chapters 9 to 11 (IDMTL relays, time-grading
  coordination, low voltage network) plus busbar protection (chapter 16) and motor protection relays (chapter 17), seen but cut by the checker; the ECT certificate has module 5 (fuses and breakers), module 7 (relays) and, seen but cut by the checker, modules 8 to 10 (grading, unit protection, feeders and lines); a university power system protection syllabus (BVM) gives unit 2 (overcurrent protection) to four teaching hours of
  its three-credit course. A Pearson HN unit is 15 credits (150 unit learning hours, quoted in 3.3), of which distribution and protection is one learning outcome.
- So the topic is a course by itself in the utility field; for Dan, a foundation, eight lessons is right, as long as the choices below are made.

**The core that supports 8 lessons for Dan** (my reading; one lesson per scope part, in this order, each lesson recalling a built one first):
1. The switchboard as a system (4.1): split bus, sources and loads, essential and non-essential, a single-line; recalls Reading drawings and Generators.
2. Opening a breaker (4.2): the arc and how it is quenched; the four trip settings L, S, I, G; a fuse at a high fault level (let-through). Heaviest lesson; if it must give, the fuse half goes to the next.
3. Fault level (4.3): every source feeds a fault; the per-unit idea (taught inline); making and breaking capacity. Recalls Generators' decrement and Transformers' percentage impedance.
4. The relay's rule (4.4): IDMT, plug setting and time multiplier, worked with t = TMS × k ÷ ((I ÷ Is)^α − 1).
5. Discrimination (4.5): grading the breakers, fuses and relays so only the nearest opens; reading bands; what an overlap does (the ABS case).
6. Coupling and breaking (4.6): bus-tie, feeders, interlocks, live-to-dead transfer, shore checks.
7. The emergency supply (4.7): the SOLAS chain; transitional battery; the Clonlee timeline in words.
8. DC and proof (4.8): why a DC arc is harder; protection on a DC board; secondary and primary injection tests.

Where the brief may merge or split: 2 and 3 are the most crowded; 6 and 7 can share one lesson if the SOLAS chain is kept to its steps and the
board interactive is shared. If a ninth lesson is wanted, split 2 (breakers, then fuses and let-through).

**Deferred, with where it goes** (CLAUDE.md names the other courses): motor starters, contactor circuits and motor protection relays go
to Motor starting, control and protection (built alongside); test instruments, megger and polarisation-index work go to Measurement and test
instruments; breaker maintenance, pressure tests, IR trending and condition monitoring go to Maintenance and condition monitoring; high-voltage
subsea cable testing is HV Subsea Cable Testing; generator and transformer protection relays (reverse power, loss of field, differential) are
already in Generators and in Transformers. Left out for good: process instrumentation, control loops, PLCs (Dan turned down Instrumentation and control, 3 Nov); and anything about
how a particular navy or boat arranges its boards.

**Not found / UNCONFIRMED, in one place:**
- What Brilliant's "Short Circuits" lesson teaches (title only).
- The Scientific Thinking to Circuits step in Brilliant's path (seen, cut by the checker).
- The IEC 61363-1 reference inside IEC 60092-202, and IEC 60909-0's exclusion of ships (seen in search excerpts, cut).
- The exact ST1403 and ST0276 lines on the Skills England pages (seen, cut); the DERA copy of the retired standard is quoted instead.
- The Pearson Unit 5022 line on circuit protection (seen, cut).
- Alstom guide chapter 9 grading-margin values and factors (0.5 s, 0.4 s, 0.3 s), the VI and SI curve-choice lines of the GE relay manual, the ClassNK line that non-emergency circuits are disconnected from the emergency board, the Birmingham paper's "replaced rather than reset", and AVITEC's pick-up and TMS conclusion (all seen, cut).
- EC&M's "1.5 to two cycles" for MCCB arc chutes, the Multiquip line that a transformer is not a source of fault current, a Schneider line on the
  risk of primary injection, and the ODU thesis line on DC fuses (all seen, cut).
- A research study of how learners read log-log time-current curves (none found).
- Whether any class rule requires primary injection at sea (none seen).
