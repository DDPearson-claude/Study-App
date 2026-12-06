# Electrical materials: research notes

Researched 6 Dec 2026 for the Electrical materials course brief (the last course in the Electrical shelf's Electrical
principles folder; blurb "Conductors, insulators, magnetic and semiconductor materials, and the cables built from
them: why each is chosen and how it ages."). The folder order is AC circuits, Circuit analysis, Electronics and power
electronics, Digital circuits, Transformers and magnetism, Electrical materials; nothing comes after it. The brief
itself is not written here; these notes are its evidence. Dan is an electrician with BS 7671 design and verification
behind him (cable sizing, voltage drop, protective devices, inspection and test), heading for marine engineering
college, and he has just done the Transformers and magnetism course.

Every finding has its source title, URL and the exact words, copied from a saved tool result by script (the quotes
were not retyped into this file). All of them are listed in `quotes.json` beside this file and were checked with
`node tools/eval/sources.mjs --quotes ... --tools ...` (`failed: 0`). The tool files are in `tools/`. Findings I
could not confirm are marked **UNCONFIRMED**; where only a non-original site said it, **SECONDARY**. My own readings
are marked "My reading" and are not quotes. Only public, general marine and industrial sources are used: nothing here
says how any navy or any particular boat does it, and nothing comes from Dan's own course books. Process
instrumentation, control loops and PLCs are left out. Where a quote carries a figure, the figure is the source's.

---

## 1. Benchmark: Brilliant, and what the nearest public courses cover

### 1.1 Brilliant has no materials course
- **Brilliant Science page: Science covered topics are Scientific Thinking, Circuits, Digital Circuits, Quantum Computing; no chemistry or materials course**
  - Source: Brilliant | The Smartest Way to Learn Science. https://brilliant.org/science
  - Quote: "Science: Covered topics * Scientific Thinking * Circuits * Digital Circuits * Quantum Computing"
- **Brilliant Science page: the stated reach is physics and quantum mechanics**
  - Source: Brilliant | The Smartest Way to Learn Science. https://brilliant.org/science
  - Quote: "Master concepts in physics, quantum mechanics, and beyond"

My reading: Brilliant's Science path stops at circuits, digital circuits and quantum computing. There is no course on
conductors, insulators, magnetic materials or cables, and no chemistry course that could stand in. So there is no
Brilliant lesson list to copy for this course. The nearest are Circuits (resistance, power) and Electricity and
Magnetism (fields, capacitance), and Dan has already had both topics in earlier courses. **UNCONFIRMED**: Brilliant's
`/courses/` index page was fetched once and no materials course was seen on it, but I did not keep a quote for the
absence, so it rests on the Science page above.

### 1.2 Brilliant Circuits (the nearest course for resistance)
- **Brilliant Circuits: size and one-line aim**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Explore the physics behind electricity. 31 Lessons 394 Exercises"
- **Brilliant Circuits: levels and lessons in order**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Level 1 Circuits Current Loops Short Circuits Choosing Bulbs Splitting Current Level Review Level 2 Current The Path of Least Resistance Bulb Brightness Changing Current Different Bulbs Conserving Current Level Review Level 3 Voltage Voltage Measuring Voltage Voltage Around Paths Branched Voltage Level Review Level 4 Power and Resistance Power and Brightness Deducing Power Resistance Solving for Resistance Level Review Level 5 Circuit Analysis Predicting Current Controlling Current Combining Resistance Dividing Resistance Total Resistance Voltage and Resistance Level 6 Comparing Power Resistance and Brightness Relative Resistance Sharing Amps and Volts Parallel Volt Shares Power and Bulb Pairs Level 7 Analyzing Voltage Subtracting Volts Comparing Points Bulbs with Voltage"
- **Brilliant Circuits: description and prerequisites**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Build an intuitive understanding of how electric circuits work, and the underlying concepts of current, voltage, resistance and power. Topics covered * Current * Voltage * Resistance * Power * Series and Parallel Circuits Prerequisites and next steps This course assumes no prior knowledge and teaches the key ideas needed to understand electricity and electric circuits, with some fun puzzles to solve along the way"

### 1.3 Brilliant Electricity and Magnetism
- **Brilliant Electricity and Magnetism: nine lessons**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "Discover what powers the devices you use, from your toaster to your cell phone. 9 Lessons Unlocking Electricity The Sand Grain Analogy A Sticky Situation Net Charge Coulomb's Law What are Fields? Charges on a String Ions in Solution Parallel Charged Plates"
- **Brilliant Electricity and Magnetism: topics include conductors and capacitance**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "Topics covered * Charge * Coulomb’s Law * Electric Fields * Conductors * Capacitance * Current * Hands-on Experiments * Kirchoff’s Circuit Rules * Ampere’s Law * Faraday’s Law * Lorentz Force Law * Magnetic Fields * Gauss’ Law * Maxwell’s Equations"
- **Brilliant Electricity and Magnetism: prerequisites**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "This course assumes that you're familiar with forces and energy from Newtonian mechanics. While vectors and their geometric interpretation will be used, they will be developed in context. The course will not require you to evaluate any integrals, though familiarity with integral calculus concepts is helpful. Prerequisites * Classical Mechanics * Scientific Thinking"

### 1.4 Brilliant Digital Circuits (a sibling in the same folder, for scale)
- **Brilliant Digital Circuits (sibling course in the Electrical folder): 32 lessons**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits
  - Quote: "Build simple computers out of logic gates. 32 Lessons 375 Exercises"

### 1.5 The nearest public syllabi that are about electrical materials
- **A degree textbook: chapters from atomic structure through dielectrics, magnetism, conductivity of metals, semiconductors**
  - Source: ELECTRICAL AND ELECTRONICS ENGINEERING MATERIALS - BANERJEE, G.K. - Google Books. https://books.google.com/books/about/ELECTRICAL_AND_ELECTRONICS_ENGINEERING_M.html?id=gWbkBQAAQBAJ **SECONDARY**
  - Quote: "2 Dielectric Properties of Insulators in Static Fields | 37 * | * 3 Behaviour of Dielectric Materials in Alternating Field | 80 * | * 4 Insulating Materials and Their Applications | 106 * | * 5 Magnetic Properties of Materials | 134 * | * 6 The Conductivity of Metals | 181 * | * 7 Semiconductors"

My reading of the order: every public electrical-materials course starts with the materials by job, not by atom.
The textbook above runs from atomic structure through dielectrics (static, then alternating field), insulating
materials, magnetic properties, the conductivity of metals, and ends on semiconductors. Diploma syllabi that I saw
only as search snippets (an Indian polytechnic course and a university open elective) put conductors first, then
dielectrics and insulators, then magnetic materials, semiconductors and special-purpose materials last. I could
not quote their unit lists (the visible text of those pages was cut short), so that ordering is **UNCONFIRMED**
beyond the textbook contents page. The benchmark lesson list I would hold up against the brief, in one line:
conductors, insulators and dielectrics, heat and ageing of insulation, cables, magnetic and semiconductor materials,
contacts and corrosion.

---

## 2. Other courses' order, and the standards that name the materials

### 2.1 How cable makers order a cable: conductor, then insulation, then sheath
- **Prysmian marine catalogue: insulation materials XLPE, EPR, HEPR described**
  - Source: [PDF] Marine Cables - Prysmian. https://www.prysmian.com/sites/default/files/business_markets/markets/downloads/datasheets/GC-Marine-&-Navy-Catalogue-Europe_c.pdf
  - Quote: "XLPE (cross-linked polyethylene). Cross-linked compound without heat distortion and with excellent electrical and mechanical properties. EPR (ethylene propylene rubber). A cross-linked elastomer, it has almost no distortion due to the action of heat. It provides greater flexibility to the cable. Especially suitable if the sheath has to be a cross-linked compound. HEPR (hard grade ethylene propylene rubber). Improved EPR compound"
- **Prysmian marine catalogue: 90 degree normal and 250 degree short-circuit limits for XLPE and EPR**
  - Source: [PDF] Marine Cables - Prysmian. https://www.prysmian.com/sites/default/files/business_markets/markets/downloads/datasheets/GC-Marine-&-Navy-Catalogue-Europe_c.pdf
  - Quote: "Maximum rated conductor temperature (°C) Type of insulating compound Abbreviated designation Normal operation Short-circuit Cross-linked polyethylene XLPE 90 250 Ethylene-propylene rubber or similar (EPM or EPDM) Halogen free EPR 90 250 High modulus of hard grade halogen-free ethylene propylene rubber HEPR 90 250"
- **Prysmian offshore cables: conductor, insulation, sheath and armour options**
  - Source: Off Shore Cables | Prysmian. https://www.prysmian.com/en/markets/specialties/industries/oil-and-gas/off-shore-cables
  - Quote: "Conductor Materials: | Plain or tinned copper * Insulation: | EPR/XLPE * Screen: | Tapes or Wires – Cu or Al * Fire Barrier (where applicable): | Tapes/Extruded * Water/Chemicals Impervious Barrier: | Lead/Multilayer (Al/PE/PA) – where applicable * Inner Sheath: | LS0H/PVC/Rubber * Armouring: | SWA/STA/Airguard (composite)/ Bronze Braid/Steel Braid/ Copper Braid (full coverage) * Outer Sheath: | LS0H/PVC/Rubber"
- **Prysmian fire performance guide: thermoplastic PVC and PE against thermoset XLPE**
  - Source: [PDF] FIRE PERFORMANCE CABLE - Prysmian Group. https://asean.prysmian.com/sites/asean.prysmian.com/files/media/documents/241218%20-%20Prysmian%20Fire%20Performance%20Cables.pdf
  - Quote: "For applications with operating temperatures higher than 70°C, cross-linked polyethylene (XLPE) is preferred. Thermosets Cross-linked Polyethylene (XLPE"
- **Prysmian fire performance guide: cross-linking turns thermoplastic into thermoset**
  - Source: [PDF] FIRE PERFORMANCE CABLE - Prysmian Group. https://asean.prysmian.com/sites/asean.prysmian.com/files/media/documents/241218%20-%20Prysmian%20Fire%20Performance%20Cables.pdf
  - Quote: "The thermoplastic nature of the PE can be converted into a thermally stable thermosetting compound by the process of cross- linking"
- **Prysmian guide: PVC gives smoke and hydrochloric acid in fire**
  - Source: [PDF] FIRE PERFORMANCE CABLE - Prysmian Group. https://asean.prysmian.com/sites/asean.prysmian.com/files/media/documents/241218%20-%20Prysmian%20Fire%20Performance%20Cables.pdf
  - Quote: "PVC is known to emit smoke and form hydrochloric acid (a highly toxic and corrosive chemical) when they come in contact with water. As such, PVC-free cable insulation is frequently preferred in applications where smoke is a major hazard"
- **Prysmian marine catalogue (North Europe): conductors, fire resistance, XLPE and sheath**
  - Source: Marine Cable Catalogue. https://dk.prysmian.com/sites/dk.prysmiangroup.com/files/2023-07/Marine%20Cable%20Catalogue_%20North%20Europe_web.pdf
  - Quote: "Marine cable conductors are made with stranded annealed copper, combining flexibility and small dimensions to provide excellent handling"
- **Prysmian marine catalogue (North Europe): XLPE as main insulation, 90 degrees under IEC 60092-360**
  - Source: Marine Cable Catalogue. https://dk.prysmian.com/sites/dk.prysmiangroup.com/files/2023-07/Marine%20Cable%20Catalogue_%20North%20Europe_web.pdf
  - Quote: "XLPE is used as the main insulation material. It withstands higher temperatures than ordinary thermoplastic polyethylene. It is resistant against deformation and various chemicals, with excellent mechanical and electrical properties. The maximum conductor temperature stipulated by IEC 60092- 360 marine cable standard is 90°C"
- **Prysmian marine and shipboard catalogue: what a marine environment asks of a cable**
  - Source: MARINE & SHIPBOARD CABLE SOLUTIONS. https://de.prysmian.com/sites/de.prysmian.com/files/media/documents/Marine_Shipboard%20Catalogue_EN_.pdf
  - Quote: "Marine/Shipboard/Offshore On these environments, it is expected to have presence of Oil, UV /sunlight, mechanical stress and safety (low smoke, fire retardant), installed in platforms, ships, port and heavy structures related. We have LSZH or MUD jackets, with good resistance to oil/chemical compounds. Often requires certification from DNV/GL or ABS"
- **Prysmian marine and shipboard catalogue: fire resistant is not fire retardant**
  - Source: MARINE & SHIPBOARD CABLE SOLUTIONS. https://de.prysmian.com/sites/de.prysmian.com/files/media/documents/Marine_Shipboard%20Catalogue_EN_.pdf
  - Quote: "The cable in this case must keep the lines integer (nor open, nor short circuit) during the fire. It is not the same thing as fire retardant, where the insulation is not evaluated during the fire, only the damage in cable after the fire (safety). Special compounds are used in the insulation and jacket"
- **Prysmian low-voltage guide (SEA): cable families by insulation XLPE, PVC, LSHF**
  - Source: [PDF] LOW VOLTAGE POWER CABLE XLPE, PVC, LSHF - Prysmian. https://asean.prysmian.com/sites/asean.prysmian.com/files/media/documents/Prysmian_LVCables_SEA.pdf
  - Quote: "LOW VOLTAGE POWER CABLE XLPE, PVC, LSHF"
- **Prysmian marine catalogue: the marine fire-resistance test, 750 C for 90 minutes with voltage on**
  - Source: Marine Cable Catalogue. https://dk.prysmian.com/sites/dk.prysmiangroup.com/files/2023-07/Marine%20Cable%20Catalogue_%20North%20Europe_web.pdf
  - Quote: "Marine cable standards require a IEC 60331-21 test, where the cable is exposed to a flame at 750°C for 90 minutes followed by a 15 minutes cooling period, while the rated voltage is being applied"

My reading: a cable maker's catalogue is itself a lesson plan. It goes conductor (stranded annealed copper,
IEC 60228 class), then insulation (XLPE, EPR, HEPR; PVC for lighter duty), then fire barrier (mica tape) where
circuits must survive, then sheath (halogen-free, SHF1), then armour. Each layer is chosen for a reason Dan can
check: temperature, fire, oil, flexing. That order suits the cables lesson.

### 2.2 Copper as the yardstick
- **Copper Development Association: copper oxide also conducts, so terminations do not overheat**
  - Source: Electrical: Building Wire - Copper Building Wire Systems. https://www.copper.org/applications/electrical/building/wire_systems.html
  - Quote: "Another advantage is that copper oxide also conducts electricity. So connections and terminations will not overheat and do not require the use of oxide-inhibiting compounds"
- **Copper Development Association: IACS defined by density, length, mass and resistance**
  - Source: Industrial: Design Guide - Electrical Conductivity. https://www.copper.org/applications/industrial/DesignGuide/props/electrical.html
  - Quote: "The conductivity of copper is expressed in units of a percentage of IACS (International Annealed Copper Standard). This standard is based on an annealed copper wire having a density of 8.89 g/cm3, 1 meter long, weighing 1 gram, with a resistance of 0.15328 ohms"
- **Copper Development Association marine guide: coppers resist corrosion in marine atmosphere and seawater**
  - Source: https://copper.org/applications/marine/cuni/pdf/pub206.pdf. https://copper.org/applications/marine/cuni/pdf/pub206.pdf
  - Quote: "coppers have good corrosion resistance in the marine atmosphere and seawater, showing very little pitting or crevice corrosion, together with high resistance to biofouling"
- **Copper sets the conductivity standard: annealed copper is the reference all other conductors are compared to (IACS, 1913)**
  - Source: Electrical: Building Wire - Copper Building Wire Systems. https://www.copper.org/applications/electrical/building/wire_systems.html
  - Quote: "Because of its superior conductivity, annealed copper is the international standard to which all other electrical conductors are compared . In 1913, the international Electro-Technical Commission set the conductivity of copper at 100% in their International annealed Copper Standard (IACS"

### 2.3 Thermal classes in the standards
- **EPRI guide: standard classes A, B, F, H and the Arrhenius method for qualifying insulation**
  - Source: Guide for Electric Motor Stator Winding Insulation Design, Testing and VPI Resin Treatment. https://restservice.epri.com/publicdownload/000000000001009700/0/Product
  - Quote: "Class A, B, F, and H are standard insulation classes for induction and synchronous motors"
- **SEG Dielectriques: IEC 60085 thermal classes, 20 000 hours**
  - Source: Thermal Indices of Electrical Insulation Materials - SEG Dielectriques. https://segdielectriques.com/en/article/thermal-indices-electrical-insulation-iec-60085 **SECONDARY**
  - Quote: "The IEC 60085 standard defines the thermal classes of electrical insulating materials. It assigns each class a letter and a maximum service temperature, expressed in degrees Celsius. This temperature corresponds to the limit at which the insulation can operate continuously while retaining its dielectric and mechanical properties for 20,000 hours — approximately 2.3 years of continuous operation"
- **SEG Dielectriques: the thermal class table A to S**
  - Source: Thermal Indices of Electrical Insulation Materials - SEG Dielectriques. https://segdielectriques.com/en/article/thermal-indices-electrical-insulation-iec-60085 **SECONDARY**
  - Quote: "Class A | A | 105 °C | | Class E | E | 120 °C | | Class B | B | 130 °C | | Class F | F | 155 °C | | Class H | H | 180 °C | | Class N | N | 200 °C | | Class R | R | 220 °C | | Class S | S | 240 °C"

### 2.4 What a first-principles physics text puts before and around materials
- **OpenStax University Physics Vol 2: Unit 2 chapters on electric charge, conductors and insulators**
  - Source: University Physics Volume 2. https://assets.openstax.org/oscms-prodcms/media/documents/university-physics-volume-2_-_WEB.pdf
  - Quote: "CHAPTER 5 Electric Charges and Fields 169 Introduction 169 5.1 Electric Charge 170 5.2 Conductors, Insulators, and Charging by Induction 175 5.3 Coulomb's Law 179 5.4 Electric Field 184 5.5 Calculating Electric Fields of Charge Distributions 190 5.6 Electric Field Lines 198 5.7 Electric Dipoles"
- **OpenStax University Physics Vol 2: Current and Resistance chapter sections**
  - Source: University Physics Volume 2. https://assets.openstax.org/oscms-prodcms/media/documents/university-physics-volume-2_-_WEB.pdf
  - Quote: "9.1 Electrical Current 362 9.2 Model of Conduction in Metals 366 9.3 Resistivity and Resistance 371 9.4 Ohm's Law 380 9.5 Electrical Energy and Power 384 9.6 Superconductors"

My reading: OpenStax University Physics Vol 2 puts electric charge and fields first, then potential and
capacitance with dielectrics (Unit 2), then Current and Resistance with resistivity, then magnetism. For Dan that
means resistivity and dielectrics are already half known from Circuit analysis and AC circuits; the materials
course adds the "why this metal, why this polymer" and the ageing. It need not teach resistance again.

### 2.5 The standards that name the materials (titles and scope only)
- **IEC 60092-350 title and scope**
  - Source: IEC 60092-350:2020 | IEC. https://webstore.iec.ch/en/publication/60517
  - Quote: "IEC 60092-350:2020 Electrical installations in ships - Part 350: General construction and test methods of power, control and instrumentation cables for shipboard and offshore applications"
- **IEC 60092-353 title and scope (1 kV and 3 kV cables, fire-integrity cables included)**
  - Source: IEC 60092-353:2024 | IEC. https://webstore.iec.ch/en/publication/72868
  - Quote: "IEC 60092-353:2024 is applicable to shipboard and offshore non radial field power cables with extruded solid insulation, having a voltage rating of 0,6/1 (1,2) kV or 1,8/3 (3,6) kV intended for fixed installations. Cables designed to maintain circuit integrity during a fire are included"
- **IEC 60228 title and scope (conductors, classes by size and resistance)**
  - Source: IEC 60228:2023 | IEC. https://webstore.iec.ch/en/publication/71891
  - Quote: "IEC 60228:2023 Conductors of insulated cables IEC 60228:2023 specifies the nominal cross-sectional areas, in the range 0,5 mm2 to 3 500 mm2, for conductors in electric power cables and cords of a wide range of types. Requirements for numbers and sizes of wires and resistance values are also included. These conductors include solid, stranded and Milliken, copper, aluminium and aluminium alloy conductors in cables for fixed installations and flexible copper conductors"
- **IEC 60085 is cited by title-level description in a standards context (insulation divided into thermal classes using IEC 60085)**
  - Source: Insulation data sheet no. 1. https://www.zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2024/September/Failure_Reasons_for_Insulations/Merkblatt-01_Isolation_E_rev2_en.pdf **SECONDARY**
  - Quote: "Insulation materials are divided into thermal clas- ses (e.g. B=130 °C, F=155 °C, H=180 °C) using standards such as IEC 60085"

My reading of the order: IEC 60228 fixes conductors (copper, aluminium, classes from solid to very flexible),
IEC 60092-350 and -353 fix the shipboard cable's construction and tests, and -360 (named in the cable-maker
catalogues in 2.1, not seen as a standard text) carries the insulating and sheathing materials. IEC 60085's own
title page was not reached, so its definition is taken from secondary descriptions (the SEG and ZVEI pages) and is
marked **SECONDARY** there. A cable-maker cross-reference page for the IEC 60092 parts was also seen but could not
be quoted, so which part carries which material is **UNCONFIRMED** beyond the catalogue wording.

---

## 3. Marine use: where the topic is named

### 3.1 STCW Table A-III/6 (the international minimum for electro-technical officers)
- **STCW Table A-III/6 (as reproduced in MCA MIN 654, April 2026): the knowledge list including technology of electrical materials**
  - Source: M Notice Template - MSF 5011 - GOV.UK. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Knowledge of: Electro-technology and electrical machines theory Fundamentals of electronics and power electronics Electrical power distribution boards and electrical equipment Fundamentals of automation, automatic control systems and technology Instrumentation, alarm and monitoring systems Electrical drives Technology of electrical materials Electro-hydraulic and electro- pneumatic control systems"
- **STCW Table A-III/6 competence: monitor the operation of electrical, electronic and control systems**
  - Source: M Notice Template - MSF 5011 - GOV.UK. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Monitor the operation of electrical, electronic and control systems Basic understanding of the operation of mechanical engineering systems, including: 1. prime movers, including main propulsion plant 2. engine-room auxiliary machinery 3. steering systems 4. cargo handling systems Operation of equipment and system is in accordance with operating manuals Performance levels are in accordance with technical specifications Relevant aspects of candidates knowledge and experience in these areas is assessed in the oral examination Candidates Knowledge, understanding and proficiency of Electrical and electronic devices, electrical motors and generators, Control systems and Transducers, Power Electronics, Pneumatics and Hydraulics, Transformers are evaluated - 37 - 5. deck machinery 6. hotel systems Basic knowledge of heat transmission, mechanics and hydromechanics"
- **STCW Table A-III/6 (IMO text via EduMaritime): technology of electrical materials in column 2**
  - Source: STCW Code - Table A-III/6. https://www.edumaritime.net/images/docs/stcw-table-a-iii-6.pdf **SECONDARY**
  - Quote: "Technology of electrical materials"

My reading: "Technology of electrical materials" is one named line in the knowledge column of the electro-technical
officer table, between "electrical drives" and "electro-hydraulic and electro-pneumatic control systems". It is a
topic with a name, but the table gives no content under it.

### 3.2 MSN 1860 Annex C, and MIN 654 (April 2026)
- **MSN 1860 Annex C oral syllabus: Technology of Electrical materials**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Technology of Electrical materials; o Electro-hydraulic and electro-pneumatic control systems; o Appreciation of the hazards and precautions required for the operation of power systems above 1000 volts"
- **MSN 1860 Annex C: what the oral exam is for**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "The principal objective of the oral examination is to ensure that a candidate will be able to undertake the duties and responsibilities of an ETO (O) on board a seagoing ship"
- **MIN 654 (April 2026): candidates evaluated on electrical devices, motors, power electronics, transformers**
  - Source: M Notice Template - MSF 5011 - GOV.UK. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Candidates Knowledge, understanding and proficiency of Electrical and electronic devices, electrical motors and generators, Control systems and Transducers, Power Electronics, Pneumatics and Hydraulics, Transformers are evaluated"
- **MSN 1860: candidates must have the knowledge of the oral syllabus before the examiner**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "All candidates MUST have the knowledge of the oral examination syllabus before taking oral examination with the MCA examiner"

My reading: the UK oral syllabus lists "Technology of Electrical materials" in Topic 1 beside machines theory,
electronics and power distribution, and the 2026 note (read with MSN 1860) lists what the examiner evaluates in the same area. Neither
says what the materials topic contains. The examiner's own stated aim is that the candidate can do the job of an
ETO on a seagoing ship, so the working reading is: know why a material is used and what makes it fail. That is a
guess from the scope line, not a syllabus. A published Pearson 2024 HN unit titled "electrical materials" was not
seen (**UNCONFIRMED**); nothing in this section is a Navy syllabus, which Dan does not have and which this course
does not need.

### 3.3 Pearson HN (the HNC/HND route Dan is aiming at)
- **Pearson HN 2024 unit 4019 Electrical and Electronic Principles: the atom, charge and behaviour of the electron in different types of material**
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf **SECONDARY**
  - Quote: "The physical principles themselves build initially from our understanding of the atom, the concept of electrical charge, electric fields, and the behaviour of the electron in different types of material. This understanding is readily applied to electric circuits of different types, and the basic circuit laws and electrical components emerge"
- **Pearson HN unit 4019 learning outcome 3: semiconductor action**
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf **SECONDARY**
  - Quote: "LO3 Describe the basis of semiconductor action, and its application to simple electronic devices"
- **Pearson HN unit 4019 content: conductors and insulators among the fundamental quantities**
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf **SECONDARY**
  - Quote: "Charge, current, electric field, energy in an electrical context, potential, potential difference, resistance, electromotive force, conductors, insulators, and electrical power"
- **Pearson HN unit 4019 learning outcome 3 content: doping, p-type and n-type, the p-n junction**
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf **SECONDARY**
  - Quote: "Characteristics of semiconductors; impact of doping, p-type and n-type semiconductor materials, the p-n junction in forward and reverse bias"
- **Pearson HN unit 4019: conductors and insulators sit in the fundamental quantities**
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf **SECONDARY**
  - Quote: "potential difference, resistance, electromotive force, conductors, insulators, and electrical power"

My reading: the HN Electrical and Electronic Principles unit starts "from our understanding of the atom ... and the
behaviour of the electron in different types of material" and puts conductors and insulators among its fundamental
quantities, then semiconductor action with doping and the p-n junction. So a materials course for Dan sits in the
gap before that: why metals conduct and which ones, why polymers insulate, what a semiconductor is made of. The
unicourse.org copy of the Pearson unit is **SECONDARY**. A college handbook that lists a materials-properties
outcome in the Engineering Science unit (electromagnetic properties among them) was seen only as a search snippet,
so it is **UNCONFIRMED**.

### 3.4 The public apprenticeship standard for maritime electrical work
- **Skills England, Engineering technician - Maritime Electrical Fitter: K26 materials and properties used in the electrical area**
  - Source: Engineering technician - Maritime Electrical Fitter / Skills England. https://skillsengland.education.gov.uk/occupations/OCC0457F
  - Quote: "K26 : understand the materials and properties used in the electrical area of the Maritime Industry Back to Duty"
- **Same standard: K3 structure, properties and characteristics of common materials**
  - Source: Engineering technician - Maritime Electrical Fitter / Skills England. https://skillsengland.education.gov.uk/occupations/OCC0457F
  - Quote: "K3 : understanding the structure, properties and characteristics of common materials used in the sector Back to Duty"
- **Maritime electrical fitter standard ST1403: entry and progression**
  - Source: Standard in development L3: Maritime electrical fitter. https://skillsengland.education.gov.uk/media/o5npn24d/st1403-maritime-electrical-fitter-l3-standard.pdf
  - Quote: "Standard in development L3: Maritime electrical fitter"

My reading: "understand the materials and properties used in the electrical area of the maritime industry" (K26) and
the general materials knowledge (K3) are the two named lines. They say what, not how deep. The standard is public;
the draft Level 3 assessment plan that maps K26 to installation tasks was seen but could not be quoted, so that
mapping is **UNCONFIRMED**. Any depth choice for the brief is a guess, and should be labelled as one.

### 3.5 What Dan already has from BS 7671, and the bits that touch materials
- **IET Wiring Matters: BS 7671 Regulation 512.1.5, equipment connected to conductors above 70 degrees**
  - Source: Thermoplastic (PVC) or Thermosetting (XLPE) SWA cable?. https://electrical.theiet.org/wiring-matters/years/2022/93-november-2022/thermoplastic-pvc-or-thermosetting-xlpe-swa-cable
  - Quote: "Switchgear, protective devices, accessories and other types of equipment shall not be connected to conductors intended to operate at a temperature exceeding 70 °C at the equipment in normal service unless the equipment manufacturer has confirmed that the equipment is suitable for such conditions"
- **Professional Electrician: Table 52.1 maximum operating temperatures by insulation, 70 to 105 degrees**
  - Source: An introduction to cable calculation - Professional Electrician. https://professional-electrician.com/technical/an-introduction-to-cable-calculation
  - Quote: "Table 52.1 details the maximum operating temperatures for types of cable insulation. These range from 70°C (at the conductor) for thermoplastic insulation to 105°C (at the sheath) for mineral insulated cables"
- **Professional Electrician: heat from I squared R and cables rated for temperature**
  - Source: An introduction to cable calculation - Professional Electrician. https://professional-electrician.com/technical/an-introduction-to-cable-calculation
  - Quote: "All current-carrying conductors will generate heat; this heat must be able to dissipate from the conductor otherwise overheating occurs and the insulation can be damaged. The generated heat is a function of the current and resistance of the conductors; these are often called I²R losses. As current increases the rate of heat loss increases by the square of the current"
- **EAL 18th Edition qualification: the unit covers selection and erection of equipment**
  - Source: Qualification Specification. https://assets-us-01.kc-usercontent.com/da3e2b8a-f498-0050-c097-1c7a05f428b8/bc0ce130-6e08-439a-b489-ab9cec82f281/EAL_18ED3_QS_1.pdf
  - Quote: "5. Understand the requirements for selection and erection of equipment for electrical installations"
- **IET Wiring Matters: the 70 C limit relates to deterioration of equipment and accessories by long, constant loads**
  - Source: Thermoplastic (PVC) or Thermosetting (XLPE) SWA cable?. https://electrical.theiet.org/wiring-matters/years/2022/93-november-2022/thermoplastic-pvc-or-thermosetting-xlpe-swa-cable
  - Quote: "The limiting factor of 70 °C conductor operating temperature for selection of cables for current carrying capacity is related to deterioration of equipment or accessories caused by constant loads of long duration"
- **IET Wiring Matters: IEC 61439 assemblies assume conductors outside are at most 70 C**
  - Source: Thermoplastic (PVC) or Thermosetting (XLPE) SWA cable?. https://electrical.theiet.org/wiring-matters/years/2022/93-november-2022/thermoplastic-pvc-or-thermosetting-xlpe-swa-cable
  - Quote: "The temperature performance of assemblies in accordance with the IEC 61439 series assumes the temperature of the conductors outside the assembly, in normal service, is a maximum of 70 °C"

My reading: Dan knows cable sizing with current-carrying tables and the 70 degree and 90 degree columns, and the
"why" is the materials content this course adds: the 70 degree figure is thermoplastic insulation and the equipment
limit, the 90 degree figure is thermosetting insulation, and the fault-current "k" values follow the final
temperature each insulation can take (160 and 250 degrees in the source). The EAL unit's own wording for
insulation resistance and cable ratings was not reached (**UNCONFIRMED**); the EAL 18th Edition qualification
summary above names the selection and erection of equipment as one assessed area.

---

## 4. Scope across six areas

### 4.1 Conductors
- **OpenStax 9.3: resistivity as a property of material and its reciprocal**
  - Source: 9.3 Resistivity and Resistance - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance
  - Quote: "The resistivity of a material is a measure of how strongly a material opposes the flow of electrical current. The symbol for resistivity is the lowercase Greek letter rho, , and resistivity is the reciprocal of electrical conductivity: The unit of resistivity in SI units is the ohm-meter . We can define the resistivity in terms of the electrical field and the current density, 9.6 The greater the resistivity, the larger the field needed to produce a given current density. The lower the resistivity, the larger the current density produced by a given electrical field. Good conductors have a high conductivity and low resistivity"
- **OpenStax 9.3: metals rise in resistance with temperature because of lattice vibrations**
  - Source: 9.3 Resistivity and Resistance - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance
  - Quote: "In fact, in most conducting metals, the resistivity increases with increasing temperature. The increasing temperature causes increased vibrations of the atoms in the lattice structure of the metals, which impede the motion of the electrons"
- **Copper 100 per cent IACS 1.7241e-8, aluminium 61 per cent 2.826e-8, copper at 70 degrees about 20 per cent more**
  - Source: Copper wire resistance calculator and Ω/km table | EpiSensor. https://episensor.com/knowledge-base/tools/conductor-resistance **SECONDARY**
  - Quote: "At 20 °C, annealed copper is 1.7241 × 10 −8 Ω·m, which is 0.017241 Ω·mm²/m: the 100% IACS reference of IEC 60028. Conductor aluminium at 61% IACS is 2.826 × 10 −8 Ω·m"
- **Copper at 70 degrees (PVC limit) has about 20 per cent more resistance than at 20 degrees**
  - Source: Copper wire resistance calculator and Ω/km table | EpiSensor. https://episensor.com/knowledge-base/tools/conductor-resistance **SECONDARY**
  - Quote: "Copper at 70 °C, the limit for PVC insulation, has about 20% more resistance than at 20 °C"
- **Temperature coefficient of copper 0.00393 per degree, R = R20(1 + 0.00393(T - 20))**
  - Source: Copper wire resistance calculator and Ω/km table | EpiSensor. https://episensor.com/knowledge-base/tools/conductor-resistance **SECONDARY**
  - Quote: "It rises by 0.393% per °C from 20 °C: the coefficient is 1 ÷ (234.5 + 20) = 0.00393 per °C, so R T = R ₂₀ × (1 + 0.00393 × (T − 20)). The resistivity of copper is 0.02063 Ω·mm²/m at 70 °C and 0.02198 at 90 °C. For aluminium the coefficient is 1 ÷ (228 + 20) = 0.00403 per °C"
- **Copper against aluminium: about 63 per cent conductivity, 30 per cent lighter, cross-section factor about 1.6**
  - Source: How Do I Choose the Right Conductor Material for Cables and Wires? - Electrical Industry News Week. https://electricalindustry.ca/latest-articles/helu-right-conductor-material-cables-wires **SECONDARY**
  - Quote: "Compared to copper, aluminium only has a conductivity of about 63 percent. Nevertheless, aluminium offers two main advantages. * Weight: Aluminium is about 30 percent lighter than copper. * Cost: Aluminium is much cheaper than copper. For these reasons, aluminium is often used when weight and material costs play a particularly important role. Often, for example, in the energy sector, in long power lines, or in medium-voltage cables. Since the conductivity is lower, larger cross-sections (cross-section factor approx. 1.6"
- **Aluminium is more brittle, more prone to corrosion, needs suitable connection technology**
  - Source: How Do I Choose the Right Conductor Material for Cables and Wires? - Electrical Industry News Week. https://electricalindustry.ca/latest-articles/helu-right-conductor-material-cables-wires **SECONDARY**
  - Quote: "At the same time, aluminium has some limitations compared to copper. The material is more brittle, more susceptible to corrosion and less mechanically resilient. Therefore, their use requires special expertise as well as suitable connection technology and tools"
- **Power conductors table: annealed copper 0.00393, aluminium 1350 0.00404**
  - Source: Electric Power Conductors Volume I: Electrical Characteristics. https://pds.pdhengineer.com/data/previews/pdf/e/2/E-2068.pdf **SECONDARY**
  - Quote: "Annealed Copper 100% 0.008145 0.00393 Hard-Drawn Copper 97% 0.008397 0.00381 1350-H19 AL 61.20% 0.013310 0.00404"
- **EpiSensor: aluminium conducts 61 per cent as well, so about 1.6 times the cross-section; lighter and cheaper per ampere**
  - Source: Copper wire resistance calculator and Ω/km table | EpiSensor. https://episensor.com/knowledge-base/tools/conductor-resistance **SECONDARY**
  - Quote: "Aluminium conducts about 61% as well as copper, so it needs roughly 1.6 times the cross-section for the same resistance. It is lighter and cheaper per ampere, which is why large feeders often use it"

My reading: the numbers are controls, not facts to recite. Resistivity of annealed copper is the 100 per cent IACS
reference; aluminium is about 61 per cent; each has a temperature coefficient about 0.0039 to 0.0040 per degree, or
the equivalent formula R_T = R20 (K + T)/(K + 20) with K 234.5 for copper. So the playable idea is one slider:
temperature, and watch resistance (and hence voltage drop and heat) move. The aluminium trade is a second control:
the same job needs about 1.6 times the cross-section, saves weight, and costs connection care. The copper oxide
conducts, aluminium oxide does not: that one fact carries over to the corrosion lesson.

### 4.2 Insulators and dielectrics
- **OpenStax 8.5 summary: dielectric strength is where molecules ionise and the insulator conducts**
  - Source: Ch. 8 Summary - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/8-summary
  - Quote: "The dielectric strength of an insulator represents a critical value of electrical field at which the molecules in an insulating material start to become ionized. When this happens, the material can conduct and dielectric breakdown is observed"
- **OpenStax 8.5 summary: the dielectric constant is the ratio of the field in vacuum to the field in the material**
  - Source: Ch. 8 Summary - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/8-summary
  - Quote: "The dielectric constant of a material is the ratio of the electrical field in vacuum to the net electrical field in the material. A capacitor filled with dielectric has a larger capacitance than an empty capacitor"
- **OpenStax College Physics: all insulators are dielectrics; electrons shift but do not escape**
  - Source: 18.5 Capacitors and Dielectrics - Physics | OpenStax. https://openstax.org/books/physics/pages/18-5-capacitors-and-dielectrics?utm_source=chatgpt.com
  - Quote: "All electrically insulating materials are dielectrics, but some are better dielectrics than others. A good dielectric is one whose molecules allow their electrons to shift strongly in an electric field. In other words, an electric field pulls their electrons a fair bit away from their atom, but they do not escape completely from their atom (which is why they are insulators"
- **OpenStax College Physics: dielectric strength defined, with Teflon example**
  - Source: 19.5 Capacitors and Dielectrics - College Physics 2e | OpenStax. https://openstax.org/books/college-physics-2e/pages/19-5-capacitors-and-dielectrics
  - Quote: "The maximum electric field strength above which an insulating material begins to break down and conduct is called its dielectric strength"
- **Water has a dielectric constant of 80, so moisture matters in insulation**
  - Source: 19.5 Capacitors and Dielectrics - College Physics 2e | OpenStax. https://openstax.org/books/college-physics-2e/pages/19-5-capacitors-and-dielectrics
  - Quote: "Water, for example, is a polar molecule because one end of the molecule has a slight positive charge and the other end has a slight negative charge. The polarity of water causes it to have a relatively large dielectric constant of 80"
- **Contamination with salt and moisture forms a conducting film on insulator surface**
  - Source: Pollution of overhead line insulators : update on standards .... https://www.sediver.com/wp-content/uploads/SEDOC19114-Pollution-of-overhead-line-insulators-EDM.pdf
  - Quote: "These conditions are usually met in coastal environments where salt is present or dusty environments which will bring airborne dust on the insulators. This dusty crust will absorb moisture which will dissolve the salts contained in the pollutant and subsequently generate leakage currents"
- **Creepage distance defined; tracking carbonises a path across the surface under moisture and contamination**
  - Source: Pollution of overhead line insulators : update on standards .... https://www.sediver.com/wp-content/uploads/SEDOC19114-Pollution-of-overhead-line-insulators-EDM.pdf
  - Quote: "Leakage distance; the shortest distance along the surface of the insulator between the conductive ends of the insulator. Another word for the same dimension is creepage distance"
- **Megger guide: moisture and salts give surface leakage current; resistance drops with temperature**
  - Source: A Guide To Diagnostic Insulation Testing Above 1 kV. https://www.cablejoints.co.uk/upload/Megger_Guide_to_Cable_Insulation_Testing_above_1kV.pdf
  - Quote: "Surface Leakage Current The surface leakage current is present because the surface of the insulation is contaminated with moisture or salts. The current is constant with time and depends on the degree of ionization present, which is itself dependent on temperature. It is often ignored as a separate current, being included with the conduction current below as the total leakage current"
- **Megger guide: insulation resistance drops markedly with temperature**
  - Source: A Guide To Diagnostic Insulation Testing Above 1 kV. https://www.cablejoints.co.uk/upload/Megger_Guide_to_Cable_Insulation_Testing_above_1kV.pdf
  - Quote: "Resistance drops markedly with an increase in temperature for the same piece of apparatus"

My reading: an insulator is a material whose electrons shift but do not leave until the field is too strong:
dielectric strength is that limit. Real strength depends on how the test was done, and on moisture and salt on the
surface (leakage along the surface, creepage distance, tracking, and the comparative tracking index CTI that ranks
materials). The insulator-versus-conductor split is not a hard line. That covers the marine point (salt and damp)
with no need to teach capacitance again.

### 4.3 Ageing insulation
#### 4.3.1 Thermal classes, and what they mean
- **ZVEI: Arrhenius, halving rule of thumb and thermal class definition with 20 000 hours and half breakdown voltage**
  - Source: Insulation data sheet no. 1. https://www.zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2024/September/Failure_Reasons_for_Insulations/Merkblatt-01_Isolation_E_rev2_en.pdf **SECONDARY**
  - Quote: "As a rule of thumb in electronics, the service life is halved for every 10 °C increase in tempera- ture. Insulation materials are divided into thermal clas- ses (e.g. B=130 °C, F=155 °C, H=180 °C) using standards such as IEC 60085. These classes in- dicate the continuous operating temperature at which the insulation materials still have 50 per- cent of the breakdown voltage they had when new after 20,000 hours"
- **TU Darmstadt: thermal classes B 130, F 155, H 180, rises 80, 105, 125 K above 40 degrees**
  - Source: Energy Converters – CAD and System Dynamics 1. Basic design rules for electrical machines 2. Design of Induction Machines 3.. https://www.etit.tu-darmstadt.de/media/ew/rd/ew_vorlesungen/lv_cad/CAD_Dynamics_Chapter_3_20201211.pdf
  - Quote: "Selected Thermal Classes of insulation systems according to IEC 60034-1: # Thermal Class B F H 250 Temperature limit ϑ (°C) 130 155 180 255 Maximum value of average temperature rise ∆ϑ (K) 80 105 ( _P_ N ≤ 5 MW) 125 # 200 (above ambient 40°C) 100 ( _P_ N > 5 MW) An ambient air temperature of 40°C must be assumed"
- **Class limit is ambient plus average rise plus hot-spot allowance (B 80 K, F 105 K, H 125 K)**
  - Source: Motor Insulation Class B, F and H: Temperature Limits and PTC Rating. https://www.focusensing.com/motor-insulation-class-b-f-and-h-temperature-limits-and-ptc-rating_n204 **SECONDARY**
  - Quote: "A motor insulation class sets the hottest temperature the winding insulation may reach: 130 °C for class B, 155 °C for class F and 180 °C for class H. At a 40 °C ambient that leaves an average winding rise of 80, 105 and 125 K"
- **Class F insulation with class B rise: the margin, and the 10 K rule as a statistical order of magnitude, not a prediction for one motor**
  - Source: Motor Insulation Class B, F and H: Temperature Limits and PTC Rating. https://www.focusensing.com/motor-insulation-class-b-f-and-h-temperature-limits-and-ptc-rating_n204 **SECONDARY**
  - Quote: "The notes describe it as a statistical rule over many insulation samples, so use 5.7 as an order of magnitude for comparing designs, not as a life prediction for one motor"
- **Motor makers: insulation class is the rating of the system, not the running temperature**
  - Source: Motor Talk Monday - Understand Motor Insulation Classes - ABB District Office of Tulsa. https://abbtulsa.com/understanding-motor-insulation-classes **SECONDARY**
  - Quote: "These values represent the temperature ratings of the insulation systems, not the motors’ normal operating temperatures"
- **ABB Tulsa: the 10 degree rule is an approximation rather than a guaranteed prediction**
  - Source: Motor Talk Monday - Understand Motor Insulation Classes - ABB District Office of Tulsa. https://abbtulsa.com/understanding-motor-insulation-classes **SECONDARY**
  - Quote: "While this relationship is an approximation rather than a guaranteed prediction, it highlights the importance of managing motor temperatures"
- **NETA World: designing one thermal class below the insulation covers variances and overloads**
  - Source: What Does Insulation Thermal Class Mean for Electrical Machines? - NETAWORLD JOURNAL. https://netaworldjournal.org/2023/02/kevinalewine/features/what-does-insulation-thermal-class-mean-for-electrical-machines
  - Quote: "It is very common in larger machines to design the temperature rise at one thermal class lower than the insulation, i.e., a 130°C rise/ambient design with a 155°C class insulation system. This is done to maintain a level of extra thermal performance to cover manufacturing variances or some intermittent overload conditions"
- **NETA: at its limit a class F system has a minimum life of only 20,000 hours, a little over two years**
  - Source: What Does Insulation Thermal Class Mean for Electrical Machines? - NETAWORLD JOURNAL. https://netaworldjournal.org/2023/02/kevinalewine/features/what-does-insulation-thermal-class-mean-for-electrical-machines
  - Quote: "testing shows a minimum life expectancy of only 20,000 hours. Sounds impressive, but that only works out to a little over two years of continuous duty"
- **NETA: the 10 degree rule may hold for the insulation but thermal growth, bearings and drives can matter more**
  - Source: What Does Insulation Thermal Class Mean for Electrical Machines? - NETAWORLD JOURNAL. https://netaworldjournal.org/2023/02/kevinalewine/features/what-does-insulation-thermal-class-mean-for-electrical-machines
  - Quote: "All this brings up the rule of thumb that the life of the machine can be doubled if operated at 10°C below the rated thermal class or cut in half if operated at 10°C above the design rating. That is possibly true for the thermal life of the insulating system, but other factors, such as thermal growth, bearing lubrication heat performance, and VFD drive influences might have greater impact on the reliability than insulation system failures"
- **NETA: below 6 kV most failures are electrical, mechanical or thermal embrittlement; above 6 kV partial discharge matters**
  - Source: What Does Insulation Thermal Class Mean for Electrical Machines? - NETAWORLD JOURNAL. https://netaworldjournal.org/2023/02/kevinalewine/features/what-does-insulation-thermal-class-mean-for-electrical-machines
  - Quote: "At 6 kV and below, most insulation failures are due to short-term electrical stress, mechanical failure of the supporting components, or general degradation from embrittlement and weight loss over time due to heat. Above 6 kV, a key factor in insulation system failure is the presence of partial discharge (corona"
- **NETA: thermal class is a compromise, never the only criterion**
  - Source: What Does Insulation Thermal Class Mean for Electrical Machines? - NETAWORLD JOURNAL. https://netaworldjournal.org/2023/02/kevinalewine/features/what-does-insulation-thermal-class-mean-for-electrical-machines
  - Quote: "All good insulation systems are therefore compromises between thermal endurance and the other physical properties required for the application"
- **TU Darmstadt: for a class F material, 100,000 hours at 155 C and 50,000 hours at 165 C**
  - Source: Energy Converters – CAD and System Dynamics 1. Basic design rules for electrical machines 2. Design of Induction Machines 3.. https://www.etit.tu-darmstadt.de/media/ew/rd/ew_vorlesungen/lv_cad/CAD_Dynamics_Chapter_3_20201211.pdf
  - Quote: "Example:_ Insulation material for Thermal Class F: 100000 hours ) 155 ( = ° = _C L_ ϑ 50000 hours"
- **TU Darmstadt: class limit is ambient plus average rise plus hot-spot allowance (B 130, F 155, H 180)**
  - Source: Energy Converters – CAD and System Dynamics 1. Basic design rules for electrical machines 2. Design of Induction Machines 3.. https://www.etit.tu-darmstadt.de/media/ew/rd/ew_vorlesungen/lv_cad/CAD_Dynamics_Chapter_3_20201211.pdf
  - Quote: "Thermal Class B: 40°C + 80 K + 10 K = 130°C Thermal Class F: 40°C + 105 K + 10 K = 155°C (rated power ≤ 5 MW) # Thermal Class H: 40°C + 125 K + 15 K = 180°C"
- **ABB Tulsa: class F insulation with class B rise leaves 25 C of margin**
  - Source: Motor Talk Monday - Understand Motor Insulation Classes - ABB District Office of Tulsa. https://abbtulsa.com/understanding-motor-insulation-classes **SECONDARY**
  - Quote: "Class B temperature rise corresponds to an 80°C rise measured by resistance. With a standard 40°C ambient temperature and a 10°C hot spot allowance, the resulting maximum winding hot spot temperature is 130°C. However, Class F insulation has a temperature rating of 155°C. This difference provides an additional 25°C of thermal margin"
- **SEG Dielectriques: thermal index is the temperature at which a material reaches its end point after 20,000 hours; class H test**
  - Source: Thermal Indices of Electrical Insulation Materials - SEG Dielectriques. https://segdielectriques.com/en/article/thermal-indices-electrical-insulation-iec-60085 **SECONDARY**
  - Quote: "the Thermal Index (TI) is the temperature, expressed in °C, at which a material reaches its limit point after exactly 20,000 hours of aging"
- **SEG Dielectriques: the end point depends on the property measured (10 per cent mass loss, or 50 per cent loss of strength)**
  - Source: Thermal Indices of Electrical Insulation Materials - SEG Dielectriques. https://segdielectriques.com/en/article/thermal-indices-electrical-insulation-iec-60085 **SECONDARY**
  - Quote: "The limit point depends on the measured property. For an unfilled epoxy resin, it is typically a 10% mass loss compared with the initial mass. For a flexible insulation material, it may be a 50% loss of tensile strength or dielectric strength"

#### 4.3.2 The 10 degree rule, and why it is contested
- **ZVEI: end of life criterion is halved breakdown voltage; higher class means longer life at the same temperature**
  - Source: Insulation data sheet no. 1. https://www.zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2024/September/Failure_Reasons_for_Insulations/Merkblatt-01_Isolation_E_rev2_en.pdf **SECONDARY**
  - Quote: "So if you want to achieve a longer service life at a given operating temperature, you use an insu- lation material of a higher thermal class. The usual end-of-life criterion of "halved breakdown voltage" is achieved much later in this way"
- **TU Darmstadt machine design notes: Montsinger's rule, life falls 50 per cent per 10 K, based on Arrhenius, tested on many specimens**
  - Source: Energy Converters – CAD and System Dynamics 1. Basic design rules for electrical machines 2. Design of Induction Machines 3.. https://www.etit.tu-darmstadt.de/media/ew/rd/ew_vorlesungen/lv_cad/CAD_Dynamics_Chapter_3_20201211.pdf
  - Quote: "Montsinger´s_ rule for transformer oil and solid insulation materials: Insulation life time _L_ decreases by 50% (taken as average of a large number of tested specimen) with increase of temperature ϑ (or _T_ ) by ∆ϑ = 10 K"
- **Design World: life means gradual ageing, not sudden failure; failure when it cannot withstand voltage**
  - Source: What does motor insulation class specify and why is it important?. https://www.designworldonline.com/what-does-motor-insulation-class-specify-and-why-is-it-important
  - Quote: "Insulation life refers to not to a sudden, catastrophic failure of winding insulation, but rather to a gradual aging and degradation of the system’s insulating properties. If the insulation reaches a point where it cannot withstand the applied voltage, a short-circuit of the windings can occur"
- **Contested: the 10 degree halving rule holds only for a failure mechanism with a specific activation energy**
  - Source: Does a 10°C Increase in Temperature Really Reduce the Life of Electronics by Half? | Electronics Cooling. https://www.electronics-cooling.com/2017/08/10c-increase-temperature-really-reduce-life-electronics-half
  - Quote: "is really only valid for a failure mechanism with a specific combination of activation energy / operating temperature and only if that is the mechanism that leads to failure in a component"
- **Contested: ZVEI says halving the life per 10 K is practical experience, but doubling by cooling 10 K is not always possible**
  - Source: Measurement and diagnosis of partial discharges in low voltage applications ≤ 1000 volts. https://www.zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2017/Januar/Guideline_Measurement_and_diagnosis_of_partial_discharges_in_low_voltage/Partial_Discharge-Feb2017_EN.pdf **SECONDARY**
  - Quote: "Practical experience has shown that increasing the temperature by 10 K will halve the life of the insulation system (e.g. of film capacitors). By contrast, it is not always possible to double the life by reducing the operating temperature by 10 K due to several other influencing factors"
- **Ageing is gradual and insulation resistance falls with moisture, temperature, contamination (marine electrical engineer site)**
  - Source: Measuring insulation resistance on ships. Factors affecting Insulation Resistance | Marine Electrical Engineer. https://www.eto-engineer.com/2021/12/measuring-insulation-resistance-on-ships.html **SECONDARY**
  - Quote: "Dust, moisture, oily or saline deposits and other foreign matter deposited on end windings and connections, of machines or on cable terminations will result in low readings"
- **Electronics Cooling: the 10 C = half life rule comes from Arrhenius with an activation energy near 0.8 eV over about 75 to 125 C**
  - Source: Does a 10°C Increase in Temperature Really Reduce the Life of Electronics by Half? | Electronics Cooling. https://www.electronics-cooling.com/2017/08/10c-increase-temperature-really-reduce-life-electronics-half
  - Quote: "For an activation energy of 0.8 eV/K over the temperature range of ~75-125°C, the resulting AF is ~2 – which leads to the “10°C increase = half life” rule of thumb"

My reading: this is the point to teach as contested. The rule that every 10 K halves the life is an Arrhenius
approximation that holds for one failure mechanism with one activation energy; makers and the machine-design
notes use it as an order of magnitude; one standards-minded source says halving is practical experience but
doubling by cooling is not always possible; and life here means gradual loss of dielectric strength to the point
the winding can no longer hold the voltage, not a sudden event. A thermal class is a rating of an insulation system
(a 20,000 hour life at the class temperature in the definition quoted), not the running temperature, and larger
machines are often designed one class below the insulation to keep margin. Source note: two of the pages
(Focusensing and the ABB Tulsa page) are maker or distributor pages, so mark them **SECONDARY**.

#### 4.3.3 Partial discharge, and wet or dirty insulation
- **Partial discharge defined (IEC 60270): a localised discharge that only partially bridges the insulation**
  - Source: A review on partial discharge diagnosis in cables: Theory, techniques, and trends - ScienceDirect. https://www.sciencedirect.com/science/article/abs/pii/S0263224123004463?via%3Dihub
  - Quote: "IEC 60270 defines PD as “a localized electrical discharge that only partially bridges the insulation between conductors and which may or may not occur adjacent to a conductor"
- **IEEE review: partial discharges are the first indication of insulation degradation**
  - Source: A review of partial discharge detection, diagnosis techniques .... https://ieeexplore.ieee.org/document/8372608
  - Quote: "Partial discharges (PDs) are the first indication of insulation materials degradation"
- **Stone: PD in organic insulation, any PD is bad; in mica stator windings PD is mainly a symptom of ageing**
  - Source: Why PD interpretation is different for machines than other types of equipment. https://irispower.com/wp-content/uploads/2024/10/4.-Why-PD-interpretation-is-different-for-machines-Greg-Stone-Iris-Power-Canada.pdf
  - Quote: "Unlike other equipment, PD in stator winding insulation is mainly a symptom of aging by other stresses, rather than a cause of failure itself"
- **Stone: for organic insulation any PD is bad since electron bombardment enlarges the defect**
  - Source: Why PD interpretation is different for machines than other types of equipment. https://irispower.com/wp-content/uploads/2024/10/4.-Why-PD-interpretation-is-different-for-machines-Greg-Stone-Iris-Power-Canada.pdf
  - Quote: "Any PD is bad, since electron bombardment will increase volume of defect and eventually PD will cause failure"
- **Stone: PD tests on stator windings are comparative, not absolute**
  - Source: Why PD interpretation is different for machines than other types of equipment. https://irispower.com/wp-content/uploads/2024/10/4.-Why-PD-interpretation-is-different-for-machines-Greg-Stone-Iris-Power-Canada.pdf
  - Quote: "All PD tests on stator windings are comparative – not absolute"
- **BS EN IEC 60034-27-1: no absolute PD limits are given for machine windings**
  - Source: BS EN IEC 60034-27-1:2018 - TC. https://knowledge.bsigroup.com/products/rotating-electrical-machines-off-line-partial-discharge-measurements-on-the-winding-insulation
  - Quote: "Therefore, no absolute limits are given in the current version of BS EN IEC 60034-27-1"
- **ZVEI low-voltage PD guide: salt deposits offshore with moisture can cause PD; converter voltage pulses reflect at the motor**
  - Source: Measurement and diagnosis of partial discharges in low voltage applications ≤ 1000 volts. https://www.zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2017/Januar/Guideline_Measurement_and_diagnosis_of_partial_discharges_in_low_voltage/Partial_Discharge-Feb2017_EN.pdf **SECONDARY**
  - Quote: "Contamination of any kind, introduced either during production or during field operation, may also result in partial discharges. Such contamination incidents can be associated with conductive particles such as carbon particles, dust and salt deposits (offshore) that form conductive coatings, especially when combined with moisture. This can then lead to partial discharges and, at worst, even to electrical breakdown. Voltage pulses produced by a converter are another source of partial discharge"
- **Electronics Cooling: the rule was recognised from the start as a rough approximation**
  - Source: Does a 10°C Increase in Temperature Really Reduce the Life of Electronics by Half? | Electronics Cooling. https://www.electronics-cooling.com/2017/08/10c-increase-temperature-really-reduce-life-electronics-half
  - Quote: "This suggest that from its birth it was recognized that the ‘10C=1/2’ rule of thumb was a rough approximation and factors other than operating temperature could very much affect electronics reliability"
- **ZVEI: converter voltage pulses reflect at the motor and overshoot; steep edges trigger partial discharge**
  - Source: Measurement and diagnosis of partial discharges in low voltage applications ≤ 1000 volts. https://www.zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2017/Januar/Guideline_Measurement_and_diagnosis_of_partial_discharges_in_low_voltage/Partial_Discharge-Feb2017_EN.pdf **SECONDARY**
  - Quote: "One of the causes of damaging voltage overshoot is the superposition of the reflected voltage wave with the supply voltage due to the impedance difference between cable and machine. The square-wave operating voltage with high switching rates creates high peak levels and steep rising edges (du/dt), which together can trigger partial discharges and accelerated ageing of insulation systems"
- **ZVEI: dielectric strength falls as the insulation ages, at worst to the PD inception voltage**
  - Source: Measurement and diagnosis of partial discharges in low voltage applications ≤ 1000 volts. https://www.zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2017/Januar/Guideline_Measurement_and_diagnosis_of_partial_discharges_in_low_voltage/Partial_Discharge-Feb2017_EN.pdf **SECONDARY**
  - Quote: "The ageing of the insulating material is accompanied by decreasing dielectric strength. At worst, it may fall as low as the PD inception voltage limit, leading to continuous partial discharges and thus the failure of the insulation system"
- **ZVEI: PD needs three conditions: enough field, a start electron and a feedback mechanism**
  - Source: Measurement and diagnosis of partial discharges in low voltage applications ≤ 1000 volts. https://www.zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2017/Januar/Guideline_Measurement_and_diagnosis_of_partial_discharges_in_low_voltage/Partial_Discharge-Feb2017_EN.pdf **SECONDARY**
  - Quote: "The following three conditions must be fulfilled for generating partial discharges:  sufficiently high electrical field strength to produce ionization  availability of a start electron  feedback mechanism that maintains the avalanche effect"
- **ZVEI: causes of PD include voids, ageing and field inhomogeneity**
  - Source: Measurement and diagnosis of partial discharges in low voltage applications ≤ 1000 volts. https://www.zvei.org/fileadmin/user_upload/Presse_und_Medien/Publikationen/2017/Januar/Guideline_Measurement_and_diagnosis_of_partial_discharges_in_low_voltage/Partial_Discharge-Feb2017_EN.pdf **SECONDARY**
  - Quote: "Causes of partial discharges include the presence of voids (cavities) in insulation systems, the ageing of the insulation system or significant electrical field inhomogeneities due to the system configuration"

My reading: for organic insulation any partial discharge is a warning because it erodes the material where it
happens; in the mica-based winding of a large machine a source argues PD is mostly a symptom of other ageing, and
the machine standard gives no absolute limits, so PD readings are compared over time rather than judged against
a number. For a low-voltage drive the new cause is the converter: steep voltage pulses reflect at the motor and
overshoot. The marine twist is salt and moisture on insulation, which lowers insulation resistance and trends
downward as it ages. The contested split (what share of core or insulation loss is which mechanism) is a place to
say "depends" and leave it.

### 4.4 Cables
- **Cable construction summary for a fire-resistant marine power cable: class 2 copper, mica tape, halogen-free XLPE, SHF1 sheath**
  - Source: [PDF] Marine Cables - Prysmian. https://www.prysmian.com/sites/default/files/business_markets/markets/downloads/datasheets/GC-Marine-&-Navy-Catalogue-Europe_c.pdf
  - Quote: "CONDUCTOR: Copper, class 2 up to 1 mm 2 and class 5 from 1.5 mm 2 to IEC 60228. 2. MICA TAPE 3. INSULATION: Halogen-free cross linked polyethylene (XLPE). IEC 60092-360. Core identification: see page 21. 4. INNER COVERING: Halogen-free thermoplastic polyolefin (optional for big cross sections). 5. OUTER SHEATH: Halogen-free thermoplastic polyolefin (SHF 1"
- **UL: halogenated cable materials give acid smoke when mixed with water**
  - Source: CLEARING MISCONCEPTIONS ABOUT LOW-SMOKE, HALOGEN-FREE CABLES. https://code-authorities.ul.com/wp-content/uploads/sites/40/2017/10/CS10626_LSHF_FINAL-for-WEB.pdf
  - Quote: "Specifically, halogens released from exposure to fire react with normally-occurring hydrogen to form hydrogen halide. When mixed with water (for example, the water used to fight a fire), hydrogen halides form hydrochloric acid, hydrofluoric acid or hydrobromic acid. These acids can damage or destroy critical structures, components and equipment, and increase toxicity"
- **UL: low smoke and halogen free are two separate aspects of performance**
  - Source: CLEARING MISCONCEPTIONS ABOUT LOW-SMOKE, HALOGEN-FREE CABLES. https://code-authorities.ul.com/wp-content/uploads/sites/40/2017/10/CS10626_LSHF_FINAL-for-WEB.pdf
  - Quote: "The term “low-smoke, halogen-free” consists of two separate and distinct aspects of performance that must be considered in a cable evaluation. “Low-smoke” refers to the amount of smoke that a complete cable construction produces upon combustion. “Halogen-free” refers to the amount of individual halogen elements that are present in each combustible cable component. To be accurately considered LSHF, a cable must be evaluated for its performance against each of these criteria"
- **Actisense: LSZH does not make a cable fireproof, and halogen-free and fire resistant are different**
  - Source: What is LSZH cable and does your vessel need it? - Actisense. https://actisense.com/news/what-is-lszh-cable-and-does-your-vessel-need-it **SECONDARY**
  - Quote: "LSZH doesn’t make a cable fireproof, and it doesn’t make a fire harmless. Burning cable still produces some smoke and carbon monoxide. What it does is remove the worst of the secondary hazards and buy people time"
- **Actisense: SOLAS requires flame-retardant shipboard cables; halogen-free is set by class societies and vessel type**
  - Source: What is LSZH cable and does your vessel need it? - Actisense. https://actisense.com/news/what-is-lszh-cable-and-does-your-vessel-need-it **SECONDARY**
  - Quote: "SOLAS requires shipboard cables to be at least flame retardant and installed so they don’t lose those properties. It doesn’t blanket-mandate halogen-free cable for every ship"
- **Actisense: LSZH and fire-resistant are different things**
  - Source: What is LSZH cable and does your vessel need it? - Actisense. https://actisense.com/news/what-is-lszh-cable-and-does-your-vessel-need-it **SECONDARY**
  - Quote: "Note that LSZH and fire-resistant are different things. A cable can be LSZH without maintaining circuit integrity in a fire, so critical circuits usually need both"
- **Research paper: materials used for insulation (PVC, PE, XLPE, EPR, HEPR) and sheath on ships under IEC 60092-350**
  - Source: USE OF LOW SMOKE AND HALOGEN FREE CABLES FOR MARINE FIRE SAFETY DESIGN. https://upcommons.upc.edu/server/api/core/bitstreams/097b72f0-7e8a-449c-b1a6-17841c50f393/content
  - Quote: "Thermoplastic: Polyvinyl Chloride (PVC), Poly ethylene (PE) and LSOH thermoplastic material (SHF1) - Thermosetting: Cross Linked Poly Ethylene (XLPE), Etylene Propylene (EPR) and Hard grade etylene propylene (HEPR"
- **BS 7671 final temperatures: 160 degrees for 70 degree thermoplastic and 250 degrees for 90 degree thermosetting (k 115 and 143)**
  - Source: Thermoplastic (PVC) or Thermosetting (XLPE) SWA cable?. https://electrical.theiet.org/wiring-matters/years/2022/93-november-2022/thermoplastic-pvc-or-thermosetting-xlpe-swa-cable
  - Quote: "the final temperature for 90 °C thermosetting insulation is 250 °C (k =143), compared with 70 °C thermoplastic insulation which has a final temperature of 160 °C (k =115"
- **Prysmian: thermoplastics lose their form with continuous heat, thermosets keep it, so thermosets run hotter**
  - Source: [PDF] FIRE PERFORMANCE CABLE - Prysmian Group. https://asean.prysmian.com/sites/asean.prysmian.com/files/media/documents/241218%20-%20Prysmian%20Fire%20Performance%20Cables.pdf
  - Quote: "Thermoplastic materials tend to lose their form with continuous heating, while thermoset materials tend to maintain their form. This means that cables with thermoset materials can operate at higher temperatures than thermoplastic cables"
- **Prysmian: PE chains are held by weak bonds that break above 70 C; cross-linking makes a thermoset**
  - Source: [PDF] FIRE PERFORMANCE CABLE - Prysmian Group. https://asean.prysmian.com/sites/asean.prysmian.com/files/media/documents/241218%20-%20Prysmian%20Fire%20Performance%20Cables.pdf
  - Quote: "These weak molecular bonds break when subjected to temperature above 70°C, causing the individual molecules to slide over one another. The resultant PE polymer starts to change its shape and consistency and become soft and plastic-like in nature. For applications with operating temperatures higher than 70°C, cross-linked polyethylene (XLPE) is preferred"
- **Prysmian: XLPE continuous 90 C and short-circuit 250 C against PVC 70/160 and PE 70/200 (table)**
  - Source: [PDF] FIRE PERFORMANCE CABLE - Prysmian Group. https://asean.prysmian.com/sites/asean.prysmian.com/files/media/documents/241218%20-%20Prysmian%20Fire%20Performance%20Cables.pdf
  - Quote: "Max. Rated Temperature Normal °C 70 70 90 110 B Short Circuit °C 160 200 250 250"
- **Prysmian: halogen-free sheath, PVC dark and dense smoke, LSHF the least**
  - Source: [PDF] FIRE PERFORMANCE CABLE - Prysmian Group. https://asean.prysmian.com/sites/asean.prysmian.com/files/media/documents/241218%20-%20Prysmian%20Fire%20Performance%20Cables.pdf
  - Quote: "Halogen Free No Yes Yes Limiting Oxygen Index (LOI) >22 ≤22 >30 Smoke Generation Dark and dense Less Smoke Least Smoke"

My reading: three things to separate. (1) Thermoplastic against thermoset: PVC and PE soften with heat (70 degree
rating), cross-linking (XLPE, EPR) makes a thermoset that holds its form to 90 degrees and survives 250 degrees
short-circuit. (2) Fire behaviour is three different questions: flame retardant (does not carry the fire), low smoke
and halogen free (what comes off it), and fire resistant (the circuit keeps working, with mica tape or similar,
shown by the IEC 60331 test at 750 degrees for 90 minutes with voltage on). A halogen-free cable is not
automatically fire resistant. (3) The sheath is chosen for oil, UV and abrasion as well. Actisense (a marine
electronics maker) and cballast (a cable supplier) are makers or suppliers: **SECONDARY**.

### 4.5 Magnetic and semiconductor materials
- **IEEE: soft and hard magnetic materials by hysteresis loop; silicon steel in transformers**
  - Source: Magnetic materials | IEEE Technology Navigator. https://technav.ieee.org/area/magnetic-materials/
  - Quote: "Soft magnetic materials magnetize and demagnetize easily in response to applied fields, making them suitable for applications requiring rapid or repeated flux reversals. Key figures of merit include high saturation magnetization, high relative permeability, and low coercivity, so that the hysteresis loop is narrow and the energy dissipated per cycle is small. Silicon steel"
- **IEEE: hard magnetic materials resist demagnetisation, wide loops, high coercivity**
  - Source: Magnetic materials | IEEE Technology Navigator. https://technav.ieee.org/area/magnetic-materials/
  - Quote: "Hard magnetic materials resist demagnetization and retain a large remanent magnetization after an external field is removed. Their hysteresis loops are wide, with high coercivity and high remanence, yielding a large maximum energy product"
- **Amorphous alloys: at 50/60 Hz hysteresis is 60 to 80 per cent of core loss (a contested split: depends on material and frequency)**
  - Source: Modulation of Soft Magnetic Properties in Fe-Based Amorphous and Nanocrystalline Alloys for Power Transformers: A Review. https://pmc.ncbi.nlm.nih.gov/articles/PMC13706366
  - Quote: "At power frequencies (50/60 Hz), hysteresis loss generally accounts for 60–80% of the total loss, and reducing Hc is therefore the primary objective in optimizing distribution transformer cores"
- **OpenStax 12.7: ferromagnets have domains; hysteresis; iron stays magnetised**
  - Source: 12.7 Magnetism in Matter - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/12-7-magnetism-in-matter
  - Quote: "The magnetic field B produced in a ferromagnetic material by an applied field depends on the magnetic history of the material. This effect is called hysteresis , and the curve of Figure 12.26 is called a hysteresis loop. Notice that B does not disappear when (i.e., when the current in the solenoid is turned off). The iron stays magnetized, which means that it has become a permanent magnet"
- **OpenStax Vol 3 9.6: doping with donor (n-type) and acceptor (p-type) impurities**
  - Source: 9.6 Semiconductors and Doping - University Physics Volume 3 | OpenStax. https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping
  - Quote: "An impurity with an extra electron is known as a donor impurity , and the doped semiconductor is called an n -type semiconductor because the primary carriers of charge (electrons) are negative"
- **OpenStax Vol 3 9.6: acceptor impurity gives p-type, holes are the carriers**
  - Source: 9.6 Semiconductors and Doping - University Physics Volume 3 | OpenStax. https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping
  - Quote: "Such an impurity is known as an acceptor impurity , and the doped semiconductor is called a p -type semiconductor , because the primary carriers of charge (holes) are positive"
- **IEEE Technology Navigator: amorphous Fe-based alloys give distribution-transformer cores about three times lower loss than silicon steel**
  - Source: Magnetic materials | IEEE Technology Navigator. https://technav.ieee.org/area/magnetic-materials/
  - Quote: "identifies amorphous Fe-based alloys as key enablers of higher-efficiency distribution transformers, with core losses roughly three times lower than standard silicon steel"
- **IEEE Technology Navigator: silicon steel is 2 to 4 per cent silicon and dominates transformers and machines**
  - Source: Magnetic materials | IEEE Technology Navigator. https://technav.ieee.org/area/magnetic-materials/
  - Quote: "Silicon steel (Fe-Si alloys with 2–4 wt% silicon) is the dominant soft magnetic material in power transformers and rotating machines, where its grain-oriented variants channel flux efficiently along rolling directions"
- **IEEE Technology Navigator: amorphous ribbons have far lower eddy losses because their high resistivity limits induced currents**
  - Source: Magnetic materials | IEEE Technology Navigator. https://technav.ieee.org/area/magnetic-materials/
  - Quote: "far lower eddy-current losses at high frequencies, because the high electrical resistivity of the amorphous phase limits induced currents"
- **IEEE Technology Navigator: magnets lose coercivity at high temperature and corrode**
  - Source: Magnetic materials | IEEE Technology Navigator. https://technav.ieee.org/area/magnetic-materials/
  - Quote: "The trade-off is susceptibility to corrosion and a reduction of coercivity at elevated temperatures, which limits their use above roughly 150 °C without compositional modification"
- **MDPI Magnetism 2026 review: soft magnetic materials set the efficiency, size, thermal burden and reliability of machines; compare only with frequency, flux and temperature**
  - Source: Soft Magnetic Materials at the Cutting Edge: Powering Tomorrow’s Technologies. https://www.mdpi.com/2673-8724/6/3/26
  - Quote: "Soft magnetic materials determine the efficiency, size, thermal burden, and reliability of transformers, inductors, electrical machines, electromagnetic interference (EMI) components, and magnetic sensors. This review differs from property-by-property surveys by using a condition-aware, application-driven framework: magnetic performance is compared only together with frequency, peak magnetic flux density, temperature, waveform, direct current (DC) bias, geometry, and processing route"
- **MDPI review: electrical steel is either grain-oriented (about 3% silicon, for transformer cores) or non-oriented (for generators and motors)**
  - Source: Advancements in Electrical Steels: A Comprehensive Review of Microstructure, Loss Analysis, Magnetic Properties, Alloying Elements, and the Influence of Coatings. https://www.mdpi.com/2076-3417/13/18/10283
  - Quote: "These steel materials find diverse applications in transformer cores, generators, and motors, falling into two primary categories: grain-oriented electrical steel (GOES) and non-oriented electrical steel (NOES). GOES is cold-rolled steel containing 3% silicon, exhibiting grain orientations aligned in the rolling direction, and imparting excellent magnetic properties in that orientation. It is extensively used in transformer cores"

My reading: Transformers and magnetism already taught B-H, hysteresis, eddy currents and laminations, so this lesson
begins from there and asks "which material, and why": soft against hard (loop shape and coercivity), silicon steel
(a few per cent silicon raises resistance and so cuts eddy loss, but makes it brittle), grain-oriented for
transformer cores and non-oriented for rotating machines, amorphous alloys for lower loss in distribution
transformers. Electronics already taught the p-n junction, so the semiconductor part stops at what doping adds
(donors for n-type, acceptors for p-type) and what wide bandgap (SiC, GaN) buys: about three times silicon's bandgap,
higher field before breakdown, higher temperature. The 60 to 80 per cent hysteresis share at power frequency is one
paper's claim for amorphous cores, so it is contested by material and frequency. The wide-bandgap module is lab teaching material (SiC for high voltage and power, GaN for high frequency).

### 4.6 Contacts and corrosion
- **Deringer-Ney: arcs on closing melt and weld contacts; arcs on opening erode them**
  - Source: Arcing Contact Materials Selection - Deringer Ney. https://deringerney.com/arcing-contact-materials-selection
  - Quote: "Arcs that form during closing cause localized melting of the material that may cause the contacts to weld shut, making them more difficult to re-open. Opening arcs tend to last longer and cause more erosion to the contact surface eventually degrading the contact to the point where it can no longer achieve low contact resistance when closed"
- **Deringer-Ney: fine silver for conductivity and oxidation resistance; metal-oxide composites resist welding and erosion**
  - Source: Arcing Contact Materials Selection - Deringer Ney. https://deringerney.com/arcing-contact-materials-selection
  - Quote: "Fine Silver is used due to its high conductivity, ~108 %IACS, and its resistance to oxidation in air compared to copper. This combination of high conductivity and oxidation resistance"
- **Deringer-Ney: silver-oxide composites trade welding resistance for higher contact resistance**
  - Source: Arcing Contact Materials Selection - Deringer Ney. https://deringerney.com/arcing-contact-materials-selection
  - Quote: "The addition of metal oxides, historically cadmium oxide but more recently tin oxide, to the contact offers significantly decreased tendency to weld and increased resistance to arc erosion. The addition of the oxide phase makes these materials harder to process and fabricate into a final assembly. A fraction of non-conductive oxide on the surface also results in higher contact resistance"
- **Ag-SnO2 contacts are a cadmium-free alternative to Ag-CdO; switching causes arc erosion and material transfer**
  - Source: Asymmetric arc erosion and polarity-dependent chemical degradation in Ag–12SnO2 electrical contacts fabricated by stirred ball milling - ScienceDirect. https://www.sciencedirect.com/science/article/pii/S1044580326013203
  - Quote: "Ag–SnO 2 composites are an important cadmium-free alternative to conventional Ag–CdO contacts [2], [3], [4], [5]. However, repeated switching can cause arc erosion, material transfer, and changes in contact resistance, compromising contact reliability"
- **Galvanic corrosion needs three things: wet joint, metal-to-metal contact, different potentials**
  - Source: GALVANIC/DISSIMILAR METAL CORROSION What it is and how to avoid it. https://www.assda.asn.au/images/Resources/FAQs/Technical%20FAQ%201%20-%20Galvanic%20Dissimilar%20Metal%20Corrosion.pdf
  - Quote: "For galvanic or dissimilar or electrolytic corrosion to occur, three conditions must be met: • The metal join must be wet with a conductive liquid. • There must be metal-to-metal contact. • The metals must have sufficiently different potentials"
- **Galvanic effects are worse near the coast; evaporation makes crevice films more conductive**
  - Source: GALVANIC/DISSIMILAR METAL CORROSION What it is and how to avoid it. https://www.assda.asn.au/images/Resources/FAQs/Technical%20FAQ%201%20-%20Galvanic%20Dissimilar%20Metal%20Corrosion.pdf
  - Quote: "Salt or industrial pollution significantly increases the conductivity of water so galvanic effects are normally more severe near the coast or in heavy industrial areas. Low conductivity, pure rainwater will only cause slight galvanic effects. One complication is that during evaporation, water films become more conductive so initially benign water may cause quite active galvanic effects as the liquid in the crevice under a bolt or clamp becomes more concentrated"
- **NPL guide: bimetallic corrosion at sea-coast locations is usually more severe than urban or industrial**
  - Source: [PDF] Bimetallic Corrosion - NPL Publications. https://eprintspublications.npl.co.uk/8617/1/Corrosion%20Guide%20No.5.pdf
  - Quote: "Bimetallic corrosion at sea-coast locations is usually more severe than at industrial/urban locations, and the effect is similar to that experienced under fully-immersed conditions"
- **NPL guide: checklist to avoid bimetallic corrosion: similar metals, avoid small anode against large cathode, exclude electrolyte**
  - Source: [PDF] Bimetallic Corrosion - NPL Publications. https://eprintspublications.npl.co.uk/8617/1/Corrosion%20Guide%20No.5.pdf
  - Quote: "Avoid relatively small areas of the less noble metal and large areas of the more noble metal. Insulate the metals from each other or separate them with internally coated spool pieces. Exclude electrolyte from around the bimetallic junction"
- **Cu-Al: the gap is large, moisture is present, aluminium oxide insulates and swells**
  - Source: Can copper and aluminium touch? Galvanic corrosion | CUPAL.hu. https://cupal.hu/en/knowledge-base/galvanic-corrosion-prevention **SECONDARY**
  - Quote: "3. The aluminium oxide grows As the aluminium surface corrodes it forms aluminium oxide, an electrical insulator, and the joint's contact resistance rises. ### 4. Bolted joints loosen Aluminium oxide takes up more volume than the metal it came from, which physically loosens bolted joints"
- **Aluminium galvanic corrosion is worst with copper and nickel alloys in seawater (SINTEF)**
  - Source: Project Report. https://www.sintef.no/contentassets/adf31392734e496c805e9cbfad888c2f/report---corrosion-of-al-in-marine-environments.pdf
  - Quote: "Galvanic corrosion of aluminium occurs when the aluminum is in electric and electrolytic contact with a more noble metal or other effective cathode materials (e.g. graphite). Bolts and rivets used for joining aluminum are often made of stainless steels (material groups FE1 and FE2 in DIN 81249-2) to minimize galvanic corrosion. DIN 81249-3 deals especially with galvanic corrosion in sea water. Table 8 shows the risk of galvanic corrosion between the various groups of aluminum alloys (AL1 – AL6) with various other groups of metals and aluminium alloys. UE3 is thermally sprayed aluminium and aluminium-zinc alloys (TSA). The table shows the increase in corrosion rate when connecting the various aluminium alloys to different metals. Especially in combination with copper and nickel alloys"
- **Lysaght: galvanic current flows from the anodic to the cathodic metal; attack localised at the joint in air; conductive salts speed it**
  - Source: Dissimilar metals. https://cdn.dcs.lysaght.com/download/corrosion-technical-bulletin-ctb-12-dissimilar-metals
  - Quote: "If two different metals are placed in electrical contact and bridged by an electrolyte, a current flows through the solution from the anodic or more active metal to the cathodic or more noble metal. As a result, the cathodic metal tends to be protected but the anodic metal may suffer significant corrosion"
- **CUPAL: three conditions at once, two metals in contact, an electrolyte, a potential difference**
  - Source: Can copper and aluminium touch? Galvanic corrosion | CUPAL.hu. https://cupal.hu/en/knowledge-base/galvanic-corrosion-prevention **SECONDARY**
  - Quote: "Three conditions have to be met at once: two different metals in contact, an electrolyte connecting them, and a potential difference large enough to drive the current. Remove any one and the corrosion stops"
- **CUPAL: aluminium oxide is an insulator and takes more room than the metal, so bolted joints loosen**
  - Source: Can copper and aluminium touch? Galvanic corrosion | CUPAL.hu. https://cupal.hu/en/knowledge-base/galvanic-corrosion-prevention **SECONDARY**
  - Quote: "As the aluminium surface corrodes it forms aluminium oxide, an electrical insulator, and the joint's contact resistance rises. ### 4. Bolted joints loosen Aluminium oxide takes up more volume than the metal it came from, which physically loosens bolted joints"
- **CUPAL: the rising contact resistance heats the joint and the heat speeds the corrosion**
  - Source: Can copper and aluminium touch? Galvanic corrosion | CUPAL.hu. https://cupal.hu/en/knowledge-base/galvanic-corrosion-prevention **SECONDARY**
  - Quote: "The oxide layer and the corrosion products raise contact resistance. The joint heats up, and the heat speeds up the corrosion: a self-sustaining cycle"
- **CUPAL: antioxidant paste slows the reaction but does not remove the couple**
  - Source: Can copper and aluminium touch? Galvanic corrosion | CUPAL.hu. https://cupal.hu/en/knowledge-base/galvanic-corrosion-prevention **SECONDARY**
  - Quote: "Antioxidant paste slows the reaction but does not remove the couple, and it needs re-inspection"
- **CUPAL: a potential difference alone, in a dry joint, corrodes nothing (contact potential is not galvanic potential)**
  - Source: Can copper and aluminium touch? Galvanic corrosion | CUPAL.hu. https://cupal.hu/en/knowledge-base/galvanic-corrosion-prevention **SECONDARY**
  - Quote: "It exists in a perfectly dry joint, no current flows, and on its own it corrodes nothing"
- **ASSDA: a small area of less noble metal against a large area of noble metal corrodes quickly**
  - Source: GALVANIC/DISSIMILAR METAL CORROSION What it is and how to avoid it. https://www.assda.asn.au/images/Resources/FAQs/Technical%20FAQ%201%20-%20Galvanic%20Dissimilar%20Metal%20Corrosion.pdf
  - Quote: "If a noble metal like stainless steel has a large surface area in contact with the electrolyte while the sacrificial metal (such as aluminium) has a very small surface area in contact with the electrolyte, then the stainless steel will generate a large corrosion current which will be concentrated on a small area of sacrificial metal. The aluminium will corrode quickly, and so aluminium fasteners in stainless steel are not acceptable"

My reading: two stories. Contacts: arcs on closing weld, arcs on opening erode, so fine silver is chosen for
conductivity and oxidation resistance and silver with tin oxide (which replaced cadmium oxide) for welding and
erosion resistance, at the price of higher contact resistance. An IEEE contactor test that found silver tin oxide eroding more than cadmium oxide was seen only as a snippet,
so whether tin oxide is the better choice for every duty is **UNCONFIRMED**. Corrosion: three
conditions at once (wet joint, metal-to-metal contact, enough potential difference); worse at the coast; a
small anode against a large cathode is the worst case; copper to aluminium is the textbook trouble pair, because
aluminium oxide insulates, swells, and loosens bolts, heating the joint. The Cu-Al pages are made by a maker of
bimetal parts and are **SECONDARY**; the ASSDA, NPL and Lysaght pages are independent.

---

## 5. Prerequisites (what Dan has, and what to build on)

My reading, from the sources above and from the built courses:
- Resistance and resistivity, power and heat: Circuit analysis, DC and AC circuits. This course uses them, does not teach them.
- B-H curve, hysteresis, eddy currents, laminations: Transformers and magnetism. Start from them.
- The p-n junction: Electronics and power electronics. Start from it.
- Heat flow through insulation: the heat and fluids course. Use it for the thermal ageing lesson.
- Cell corrosion: the batteries course. Link it to galvanic corrosion of joints.
- Arc and chute: distribution and protection. Link it to contact erosion.
- BS 7671 cable sizing and the 70 and 90 degree columns, verification and insulation resistance test: Dan's own qualifications.
Brilliant's Circuits assumes no prior knowledge and Electricity and Magnetism assumes forces and energy (see 1.2
and 1.3), so nothing outside these is needed. Semiconductor doping and the atom are taught afresh only as far as
Pearson's HN unit expects.

---

## 6. Misconceptions and learning science

### 6.1 Resistance and the conductor-insulator split
- **Sixth-grade students think insulators have low resistance and conductors high**
  - Source: Determination of Middle School Students' Alternative Ideas in the "Conduction of Electricity" Unit through Score Analysis. http://dergipark.org.tr/en/download/article-file/4228050
  - Quote: "Specifically, students believe that "insulating materials have low resistance, while conductive materials have high resistance"
- **Students think thicker wires have greater resistance, and longer wire means lower resistance**
  - Source: Determination of Middle School Students' Alternative Ideas in the "Conduction of Electricity" Unit through Score Analysis. http://dergipark.org.tr/en/download/article-file/4228050
  - Quote: "that thicker wires have greater resistance than thinner ones of the same material; and that an increase in the length of a conductor leads to both greater brightness in bulbs and a decrease in electrical resistance"
- **The classification of materials is learned; the resistance ideas are the hard part**
  - Source: Determination of Middle School Students' Alternative Ideas in the "Conduction of Electricity" Unit through Score Analysis. http://dergipark.org.tr/en/download/article-file/4228050
  - Quote: "students exhibited relatively accurate knowledge concerning the classification of materials as conductors or insulators, they held several misconceptions related to the concept of resistance"

### 6.2 Metals, semiconductors, temperature and doping
- **Students think metals and semiconductors have the same temperature dependence, and mix up why**
  - Source: How Do Inorganic Students and Instructors Describe Conductivity in Solids?. https://pmc.ncbi.nlm.nih.gov/articles/PMC13674064
  - Quote: "Many students also do not understand how the conductivity of metals and semiconductors is affected by temperature. − ,, Students think that metals and semiconductors have the same temperature dependence , or that an increase in conductivity with increasing temperature is because electrons move faster at higher temperatures. ,,, Many students find it challenging to describe the temperature-dependent behavior of conductivity"
- **Students think doping lowers the band gap rather than adding carriers; mix up valence and conduction band**
  - Source: How Do Inorganic Students and Instructors Describe Conductivity in Solids?. https://pmc.ncbi.nlm.nih.gov/articles/PMC13674064
  - Quote: "Using the METCS concept inventory, Jelovica uncovered that students believe that doping decreases the band gap between the valence and conduction bands rather than increases the number of charge carriers"

### 6.3 Temperature and resistance
My reading: the one source I could verify for "resistance always rises with temperature is false" was cut short in
the tool result, so this is **UNCONFIRMED** as a quote. It is, however, shown by the OpenStax resistivity page in
4.1 (negative coefficient for semiconductors) and by the engineering-education paper I saw as a snippet, which has
first-year engineering students combine the temperature law with Ohm's law and power in a series-bulb prediction
task; that is a good shape for an interactive but I have no quote to show for it.

### 6.4 Current, resistance and insulators
- **Insulators can be charged; students think insulators cannot be charged by induction and that the field inside is zero**
  - Source: Effect of an inquiry-based learning method on students’ misconceptions about charging of conducting and insulating bodies - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6404/aac52a
  - Quote: "students believed that insulators could not be charged by induction, that neutral objects were uncharged, that the inner surfaces of conductive materials could be charged just like their outer surfaces and that the electric field inside insulators corresponded to zero. It was established at the end of the activities that almost all of these misconceptions had been dispelled"
- **Conductors and insulators are challenging at all levels; guided inquiry tutorial gave large gains**
  - Source: Investigating and Improving Student Understanding of Conductors and Insulators. https://www.mdpi.com/2227-7102/13/3/242
  - Quote: "Concepts involving conductors and insulators are challenging at all levels of instruction"

### 6.5 The 10 degree rule as a taught law
- **The 10 degree halving rule is often taught as a law; it is an Arrhenius approximation for a specific activation energy**
  - Source: Does a 10°C Increase in Temperature Really Reduce the Life of Electronics by Half? | Electronics Cooling. https://www.electronics-cooling.com/2017/08/10c-increase-temperature-really-reduce-life-electronics-half
  - Quote: "Four of those references described how the rule is used while two described why it is incorrect"

My reading: the strongest misconception sources are the sixth-grade study in which students think insulators have low resistance (a young group, so it shows where the ideas start, not what Dan holds), the thicker-wire-greater-resistance idea, the metal and semiconductor
temperature-dependence confusion (and doping thought to lower the band gap), and the engineering-education finding
that conductors and insulators are hard at all levels. The 10 degree rule is the misconception an electrician is
likely to hold already, from the trade side. A predict-then-play shape fits all of them: ask for the answer first
(does a thicker wire resist more? does the bulb get dimmer when it warms?), then let a slider show it.

---

## 7. Where an electrician going into marine engineering meets this

### 7.1 Insulation resistance on ships
- **Insulation resistance is recorded at regular intervals on ships so a downward trend is seen**
  - Source: Measuring insulation resistance on ships. Factors affecting Insulation Resistance | Marine Electrical Engineer. https://www.eto-engineer.com/2021/12/measuring-insulation-resistance-on-ships.html **SECONDARY**
  - Quote: "Insulation resistance (IR) should accordingly be measured and recorded at regular intervals, the recording being preferably on a separate log-sheet for each important machine or circuit, so that each fresh reading can be compared with previous values and any downward trend immediately observed"
- **Insulation resistance falls with temperature, humidity and contamination**
  - Source: Measuring insulation resistance on ships. Factors affecting Insulation Resistance | Marine Electrical Engineer. https://www.eto-engineer.com/2021/12/measuring-insulation-resistance-on-ships.html **SECONDARY**
  - Quote: "Temperature : + Insulation resistance decreases as temperature increases. Higher temperatures can cause the insulation material to become more conductive, reducing resistance"
- **Eto-engineer (marine): insulation resistance recorded at intervals, trends more important than single values**
  - Source: Measuring insulation resistance on ships. Factors affecting Insulation Resistance | Marine Electrical Engineer. https://www.eto-engineer.com/2021/12/measuring-insulation-resistance-on-ships.html **SECONDARY**
  - Quote: "trends are more important than actual values; a single value is of comparatively little significance"
- **Eto-engineer (marine): at 75 to 80 C in the tropics the resistance may be a tenth of its cold value**
  - Source: Measuring insulation resistance on ships. Factors affecting Insulation Resistance | Marine Electrical Engineer. https://www.eto-engineer.com/2021/12/measuring-insulation-resistance-on-ships.html **SECONDARY**
  - Quote: "Temperature has a considerable effect as the resistance varies inversely with temperatures. At 75-80° C. (the normal working temperature of a machine in the tropics) the resistance may be one-tenth of the value when cold"
- **Eto-engineer (marine): class A insulation reads lower than mica; vacuum-dried and impregnated reads higher**
  - Source: Measuring insulation resistance on ships. Factors affecting Insulation Resistance | Marine Electrical Engineer. https://www.eto-engineer.com/2021/12/measuring-insulation-resistance-on-ships.html **SECONDARY**
  - Quote: "The type of insulation also affects the results. For example, a machine insulated solely with Class A insulation will generally give lower readings than one insulated with mica, and if it is not vacuum-dried and impregnated it will have a lower IR than one so treated"
- **Eto-engineer (marine): salt deposits after immersion in sea water must be washed out first**
  - Source: Measuring insulation resistance on ships. Factors affecting Insulation Resistance | Marine Electrical Engineer. https://www.eto-engineer.com/2021/12/measuring-insulation-resistance-on-ships.html **SECONDARY**
  - Quote: "if the immersion is in sea water all salt deposits should first be washed out with plain water"
- **Eto-engineer (marine): measure while hot, since resistance is then at its lowest**
  - Source: Measuring insulation resistance on ships. Factors affecting Insulation Resistance | Marine Electrical Engineer. https://www.eto-engineer.com/2021/12/measuring-insulation-resistance-on-ships.html **SECONDARY**
  - Quote: "Whenever possible IR should be measured while machines are hot, i.e. immediately after shut-down. The insulation resistance is then probably at its lowest value and if satisfactory under this condition it will be even better when cold"

### 7.2 What marine cable has to put up with
- **Offshore and marine cables meet oil, UV, mechanical stress and need low smoke and fire retardance**
  - Source: MARINE & SHIPBOARD CABLE SOLUTIONS. https://de.prysmian.com/sites/de.prysmian.com/files/media/documents/Marine_Shipboard%20Catalogue_EN_.pdf
  - Quote: "On these environments, it is expected to have presence of Oil, UV /sunlight, mechanical stress and safety (low smoke, fire retardant), installed in platforms, ships, port and heavy structures related. We have LSZH or MUD jackets, with good resistance to oil/chemical compounds. Often requires certification from DNV/GL or ABS"

### 7.3 Dissimilar metals at sea
- **Marine corrosion: copper-aluminium couples at sea on masts, salt spray the harshest electrolyte**
  - Source: Can copper and aluminium touch? Galvanic corrosion | CUPAL.hu. https://cupal.hu/en/knowledge-base/galvanic-corrosion-prevention **SECONDARY**
  - Quote: "Salt spray is the harshest electrolyte this joint meets, and the 0.55 V copper-aluminium gap is almost four times the 0.15 V guidance for marine air"

### 7.4 Fire circuits
- **Cables on ships: fire pumps, steering and emergency lighting keep circuit integrity**
  - Source: Marine Cable Types — RFOU, BFOU and IEC 60092 Selection. https://cballast.com/documents/marine-shipboard-cable-types-iec-60092 **SECONDARY**
  - Quote: "Fire resistance is specified by consumer, not by habit. Fire pumps, emergency generators, steering gear, public address and general alarm, emergency lighting and watertight-door supplies keep BFOU-class circuit integrity; general power, lighting and most instrumentation run on RFOU-class cable. SOLAS and the class rules say which consumers are "services required to be operable under fire conditions"

My reading: three uses with sources. (a) Insulation resistance trended over time on ships, with temperature and
salt noted; (b) cable choice by oil, UV, flexing and fire behaviour; (c) copper-to-aluminium and other dissimilar
metal joints near salt spray, and fire-resisting circuits kept working by mica tape. None of this is a statement
about any navy's practice.

---

## 8. Size

My reading: six lessons is the right size, one per area, taking the six areas of section 4 in this order:
1. Conductors: why copper, and the aluminium trade (4.1).
2. Insulators and dielectrics, including moisture, salt and tracking (4.2).
3. Heat and ageing: thermal classes, the contested 10 degree rule, partial discharge (4.3).
4. Cables: thermoplastic against thermoset, fire behaviour, sheaths (4.4).
5. Magnetic and semiconductor materials, building on the two earlier courses (4.5).
6. Contacts and corrosion (4.6).
The core that supports six is lessons 1 to 4 (the cable and its insulation's life), which are the most standards-
backed and the nearest to Dan's BS 7671 work; lessons 5 and 6 are shorter because the earlier courses already did
half the work. Brilliant's Circuits is 31 lessons for a whole course, so six is small by comparison; a materials
course has no Brilliant benchmark at all (see 1.1).
- **Brilliant Circuits is 31 lessons in 7 levels**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "31 Lessons 394 Exercises"
