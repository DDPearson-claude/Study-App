# Circuit analysis: research notes

Researched 6 Dec 2026 (run RESEARCH-RUN circuit-analysis-2026-12-06) for the Circuit analysis course brief, the
Electrical shelf's Electrical principles folder. The brief itself is not written here; these notes are its evidence.
Dan is an electrician and a submariner on the electrical engineering path, with a Level 3 marine engineering
qualification next year. He has already built: Matrices (elimination, three unknowns, three loops), Linear systems
(Kirchhoff's laws, two loops), Complex numbers (impedance Z = R + jX, Ohm's law with j, series and parallel),
Differential equations (decay, steady state plus a dying transient, the spring and the circuit), AC circuits (rms, RL, RC, RLC,
power, power factor, three-phase star and delta), and the electrical courses on Transformers, Generators, Motors,
Insulated systems and Batteries.

Every quote below was copied by script from a saved tool result into `quotes.json` beside this file, and all
152 were checked with `node tools/eval/sources.mjs --quotes ... --tools ...` (`failed: 0`, 70 distinct pages). The tool files
are in `tools/`. Findings I could not confirm are marked **UNCONFIRMED**; where only a republisher or a third-party copy said it,
**SECONDARY**. My own readings are marked "My reading" and are not quotes. Nothing here comes from Dan's SMQ books, and
nothing says how the Royal Navy or any particular boat does it.

---

## 1. Benchmark: Brilliant Circuits and MIT 6.002 or Khan Academy

### 1.1 Brilliant: Circuits
The page is `brilliant.org/courses/circuits/`. It is a bulb-and-battery course. Its one unit called Circuit Analysis stops at
combining resistance.

- **Brilliant's Circuits course: what it is**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits/
  - Quote: "Explore the physics behind electricity."
- **Brilliant's Circuits course size**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits/
  - Quote: "31 Concepts 394 Exercises"
- **Brilliant Circuits description: bulbs and basic quantities**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits/
  - Quote: "Build an intuitive understanding of how electric circuits work, and the underlying concepts of current, voltage, resistance and power."
- **Brilliant Circuits assumes no prior knowledge**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits/
  - Quote: "This course assumes no prior knowledge and teaches the key ideas needed to understand electricity and electric circuits, with some fun puzzles to solve along the way."
- **Brilliant Circuits unit 5 'Circuit Analysis' is only resistance combining**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits/
  - Quote: "Unit 5 Circuit Analysis Predicting Current Controlling Current Combining Resistance Dividing Resistance Total Resistance Voltage and Resistance"
- **Brilliant Circuits units 1 to 4**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits/
  - Quote: "Unit 3 Voltage Voltage Measuring Voltage Voltage Around Paths Branched Voltage Unit Review"

My reading: Brilliant's course is far below what Dan needs. It never reaches Kirchhoff's laws as a method, mesh or nodal
analysis, or any theorem. It is useful for one thing only: it shows what Dan has already finished, and it is a
benchmark for how an interactive course for beginners is chunked (31 concepts in seven units).
**UNCONFIRMED:** where Circuits sits in Brilliant's own path (what comes before and after it). The courses page would
not give me that, so I do not cite a path.

### 1.2 MIT 6.002 (Spring 2007): the order a university uses
- **MIT 6.002 order: KVL/KCL, nodal, then superposition and Thevenin**
  - Source: Calendar | Circuits and Electronics | Electrical Engineering and Computer Science | MIT OpenCourseWare. https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/calendar/
  - Quote: "L2 | KVL, KCL example, nodal analysis"
- **MIT 6.002 lecture 3 topics**
  - Source: Calendar | Circuits and Electronics | Electrical Engineering and Computer Science | MIT OpenCourseWare. https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/calendar/
  - Quote: "L3 | Linearity, superposition, Thevenin’s equivalences"
- **MIT 6.002 first-order circuits come after amplifiers**
  - Source: Calendar | Circuits and Electronics | Electrical Engineering and Computer Science | MIT OpenCourseWare. https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/calendar/
  - Quote: "L13 | Capacitors, first order circuits, examples"
- **MIT 6.002 impedance methods come late**
  - Source: Calendar | Circuits and Electronics | Electrical Engineering and Computer Science | MIT OpenCourseWare. https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/calendar/
  - Quote: "L19 | Impedance methods"
- **MIT 6.002 outcome on DC analysis**
  - Source: Syllabus | Circuits and Electronics | Electrical Engineering and Computer Science | MIT OpenCourseWare. https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/syllabus
  - Quote: "analyze circuits containing resistors and independent sources using techniques such as the node method, superposition and the Thevenin method."
- **MIT 6.002 outcome on first-order and second-order time behaviour**
  - Source: Syllabus | Circuits and Electronics | Electrical Engineering and Computer Science | MIT OpenCourseWare. https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/syllabus
  - Quote: "Calculate the time behavior of first order and second order circuits containing resistors, capacitors and inductors."
- **MIT 6.002 lecturer: when to reach for superposition**
  - Source: MITOCW | L06-6002. https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/6dc096a3fab89219046cb6226f023a15_OGtElTMJidE.pdf
  - Quote: "Whenever you see, if you see a circuit containing multiple voltage sources or two or more voltage sources or current sources, as a first step think superposition."

My reading: the order is KVL and KCL, then the node method, then linearity, superposition and Thevenin and Norton, then
(much later, after amplifiers) capacitors and first-order circuits, then impedance methods. A full semester course
puts transients and AC after the DC methods and spends only about one lecture and one recitation on Thevenin and
Norton together.
**UNCONFIRMED:** the lecturer's line that the node method is "the workhorse" of the course. I saw it in a lecture
transcript, but the checker's window does not show it, so it is not in `quotes.json`.

### 1.3 Khan Academy: Electrical engineering, Unit 2, Circuit analysis
- **Khan Academy unit 2: what circuit analysis is**
  - Source: Circuit analysis | Electrical engineering | Science | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-ac-analysis
  - Quote: "Circuit analysis is the process of finding all the currents and voltages in a network of connected components."
- **Khan Academy DC circuit analysis lesson order**
  - Source: Circuit analysis overview (article) | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-circuit-analysis-overview
  - Quote: "Circuit analysis overview Kirchhoff's current law Kirchhoff's voltage law Learn and try: Kirchhoff's laws Labeling voltages Application of the fundamental laws (setup) Application of the fundamental laws (solve) Application of the fundamental laws Node voltage method (steps 1 to 4) Node voltage method (step 5) Node voltage method Mesh current method (steps 1 to 3) Mesh current method (step 4) Mesh current method Loop current method Number of required equations Linearity Superposition"
- **Khan Academy: why node and mesh methods exist**
  - Source: Circuit analysis overview (article) | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-circuit-analysis-overview
  - Quote: "These are general-purpose step-by-step recipes to solve a circuit."
- **Khan Academy: choosing between node and mesh**
  - Source: Mesh current method (article) | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-mesh-current-method
  - Quote: "To choose between the two methods, count the number of meshes in the circuit and compare that to the number of nodes."
- **Khan Academy: how to suppress sources for superposition**
  - Source: Superposition (article) | Circuit analysis | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-superposition
  - Quote: "To suppress a voltage source, replace it with a short circuit."
- **Khan Academy: superposition needs linearity**
  - Source: Superposition (article) | Circuit analysis | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-superposition
  - Quote: "Circuits that are not linear ( non-linear circuits) don't have this property, and superposition cannot be applied."

My reading: Khan's order inside DC circuit analysis is KCL, KVL, the fundamental laws applied (set up, solve), node
voltage, mesh current, loop current, number of equations, linearity, superposition. Then natural response (RC, RL, LC,
RLC), then AC circuit analysis. That is the order the planned scope follows, with Thevenin, Norton and power transfer
added after superposition (as MIT, Kuphaldt and Bird do).

---

## 2. Other courses' order

### 2.1 All About Circuits (Kuphaldt, Lessons in Electric Circuits), DC volume chapter 10, then AC chapter 5 and DC chapter 16
- **All About Circuits network analysis: why series-parallel is not enough**
  - Source: What is Network Analysis? | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/what-is-network-analysis
  - Quote: "Although it might not be apparent at this point, the main problem is the existence of multiple unknown quantities."
- **All About Circuits: theorems follow the fundamental laws**
  - Source: Introduction to Network Theorems for Circuit Analysis | DC Network Analysis | Electronics Textbook. http://www.allaboutcircuits.com/textbook/direct-current/chpt-10/introduction-network-theorems
  - Quote: "In electric network analysis, the fundamental rules are Ohm’s law , Kirchhoff’s voltage law (KVL) , and Kirchhoff’s current law (KCL) ."
- **All About Circuits: the six theorems of its chapter**
  - Source: Introduction to Network Theorems for Circuit Analysis | DC Network Analysis | Electronics Textbook. http://www.allaboutcircuits.com/textbook/direct-current/chpt-10/introduction-network-theorems
  - Quote: "Superposition Theorem * Thevenin’s Theorem * Norton’s Theorem * Millman’s Theorem * Maximum Power Transfer Theorem * Δ-Y and Y-Δ Conversions"
- **All About Circuits: chapter order (branch current, mesh, node, then theorems)**
  - Source: Introduction to Network Theorems for Circuit Analysis | DC Network Analysis | Electronics Textbook. http://www.allaboutcircuits.com/textbook/direct-current/chpt-10/introduction-network-theorems
  - Quote: "Branch Current Method Analysis * Mesh Current Method (Loop Current Method) * Solving Unbalanced Wheatstone Bridge Circuits Via Mesh Current Method * Node Voltage Method"
- **All About Circuits branch current method: assumed directions can be wrong**
  - Source: Branch Current Method Analysis | DC Network Analysis | Electronics Textbook. http://www.allaboutcircuits.com/textbook/direct-current/chpt-10/branch-current-method
  - Quote: "A negative current and resistance simply mean the current flows opposite to the direction of our initial guess."
- **All About Circuits mesh method needs fewer equations**
  - Source: Mesh Current Method (Loop Current Method) | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/%20/chpt-10/mesh-current-method
  - Quote: "it is usually able to solve a circuit with fewer unknown variables and fewer simultaneous equations."
- **Fundamentals of Electric Circuits: a current source cuts the mesh equations** (added for i2's current-source screens)
  - Source: Fundamentals of Electric Circuits, sixth edition - Celka. https://celka.fr/ocw/electronic/bases-elec1/pdf/Fundamentals.pdf
  - Quote: "But it is actually much easier than what we encountered in the previous section, because the presence of the current sources reduces the number of equations."
- **All About Circuits node method uses conductance**
  - Source: Node Voltage Method | DC Network Analysis | Electronics Textbook. http://www.allaboutcircuits.com/textbook/direct-current/chpt-10/node-voltage-method
  - Quote: "Additionally, resistor values in ohms are replaced by equivalent conductances (G = 1/R) with units of siemens (S)."
- **All About Circuits node method: what it is**
  - Source: Node Voltage Method | DC Network Analysis | Electronics Textbook. http://www.allaboutcircuits.com/textbook/direct-current/chpt-10/node-voltage-method
  - Quote: "The node voltage method of DC network analysis solves for unknown voltages at circuit nodes in terms of a system of Kirchhoff’s current law (KCL) equations."
- **All About Circuits superposition statement**
  - Source: Superposition Theorem | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/superposition-theorem/
  - Quote: "The superposition theorem states that any linear circuit with more than one power source can be analyzed by summing the currents and voltages from each individual power source."
- **All About Circuits Thevenin statement**
  - Source: How to Use Thevenin’s Theorem | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/thevenins-theorem
  - Quote: "Thevenin’s theorem states that any linear circuit, no matter how complex, can be simplified to an equivalent circuit consisting of a single voltage source with a series resistance connected to a load."
- **All About Circuits Thevenin: replacing sources**
  - Source: How to Use Thevenin’s Theorem | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/thevenins-theorem
  - Quote: "All voltage sources are replaced with short circuits, and all current sources are replaced with open circuits."
- **All About Circuits Thevenin in power systems**
  - Source: How to Use Thevenin’s Theorem | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/thevenins-theorem
  - Quote: "Converting the power system circuit to its Thevenin equivalent can greatly simplify this analysis."
- **All About Circuits Norton statement**
  - Source: What is Norton’s Theorem and the Norton Equivalent Circuit? | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/nortons-theorem
  - Quote: "Norton’s theorem states that all linear circuits can be simplified to an equivalent circuit with a single current source in parallel with a single resistor connected to a load."
- **All About Circuits: Norton current is found by a short**
  - Source: What is Norton’s Theorem and the Norton Equivalent Circuit? | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/nortons-theorem
  - Quote: "To find the Norton current (for the current source in the Norton equivalent circuit), place a direct wire (short circuit) connection between the load points and determine the resultant current"
- **All About Circuits maximum power transfer statement**
  - Source: Maximum Power Transfer Theorem | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/maximum-power-transfer-theorem/
  - Quote: "the maximum amount of power will be dissipated by a load resistance when that load resistance is equal to the Thevenin / Norton resistance of the network supplying the power."

My reading: Kuphaldt's chapter runs branch current, mesh, an unbalanced Wheatstone bridge, node voltage, an
introduction to theorems, Millman, superposition, Thevenin, Norton, converting between them, Millman revisited,
maximum power transfer, delta-Y. He teaches branch current first, as the plain way, and then shows mesh needs fewer
equations. A course for Dan can skip branch current as a method of its own because Linear systems already did two-loop
Kirchhoff. Millman and the Wheatstone bridge are not in the scope; delta-Y matters only as a way into a delta load.

### 2.2 Bird, Electrical Circuit Theory and Technology (Routledge)
- **Bird's chapter order: network analysis, mesh and nodal, superposition, Thevenin and Norton, delta-star, maximum power**
  - Source: Bird's Electrical Circuit Theory and Technology - 7th Edition - John B. https://www.routledge.com/Birds-Electrical-Circuit-Theory-and-Technology/Bird/p/book/9780367672225
  - Quote: "Introduction to network analysis 34. Mesh-current and nodal analysis 35. The superposition theorem 36. Thévenin’s and Norton’s theorems 37. Delta-star and star-delta transformations 38. Maximum power transfer theorems and impedance matching"
- **Bird's: complex numbers applied to parallel AC networks**
  - Source: Electrical Circuit Theory and Technology | John Bird | Taylor & Franci. https://www.taylorfrancis.com/books/mono/10.4324/9780080962153/electrical-circuit-theory-technology-john-bird
  - Quote: "Application of complex numbers to parallel a.c. networks"
- **Bird's: transients with Laplace transforms in the same book**
  - Source: Electrical Circuit Theory and Technology, 5th ed | John Bird | Taylor . https://www.taylorfrancis.com/books/mono/10.4324/9781315883342/electrical-circuit-theory-technology-5th-ed-john-bird
  - Quote: "Transients and Laplace transforms"

My reading: Bird's chapters 33 to 38 are network analysis, mesh and nodal, superposition, Thevenin and Norton,
delta-star, maximum power transfer: six short chapters. Its AC treatment is complex numbers applied to parallel
networks; transients are in the book, but in a Laplace form that Dan will meet later.
**UNCONFIRMED:** the contents of Hughes' Electrical and Electronic Technology. I could not reach a contents page.

### 2.3 OpenStax University Physics, Volume 2, chapter 10
- **OpenStax University Physics 2: Kirchhoff's rules chapter order**
  - Source: University Physics Volume 2. https://assets.openstax.org/oscms-prodcms/media/documents/university-physics-volume-2_-_WEB.pdf
  - Quote: "10.1 Electromotive Force 406 10.2 Resistors in Series and Parallel 413 10.3 Kirchhoff's Rules 425 10.4 Electrical Measuring Instruments 437 10.5 RC Circuits 440"
- **OpenStax: junction rule**
  - Source: 10.3 Kirchhoff's Rules - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules
  - Quote: "Kirchhoff’s first rule—the junction rule. The sum of all currents entering a junction must equal the sum of all currents leaving the junction"
- **OpenStax: loop rule**
  - Source: 10.3 Kirchhoff's Rules - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules
  - Quote: "Kirchhoff’s second rule—the loop rule. The algebraic sum of changes in potential around any closed circuit path (loop) must be zero"
- **OpenStax: counting equations against unknowns**
  - Source: 10.3 Kirchhoff's Rules - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules
  - Quote: "If there are as many independent equations as unknowns, then the problem can be solved."
- **OpenStax: Kirchhoff covers every circuit, series-parallel is a special case**
  - Source: Ch. 10 Summary - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/10-summary
  - Quote: "Kirchhoff’s rules can be used to analyze any circuit, simple or complex. The simpler series and parallel connection rules are special cases of Kirchhoff’s rules."
- **OpenStax: a battery's emf and internal resistance**
  - Source: Ch. 10 Summary - University Physics Volume 2 | OpenStax. https://openstax.org/books/university-physics-volume-2/pages/10-summary
  - Quote: "The internal resistance r of a voltage source affects the output voltage when a current flows."

My reading: OpenStax teaches Kirchhoff's rules as the general tool and series-parallel as the special case, with
equation counting. That is the right framing for lesson 1.
**UNCONFIRMED:** OpenStax's power balance wording (that one source supplies power and the other consumes it). I saw it
in the worked example, but the checker's window does not show it, so it is not in `quotes.json`.

---

## 3. What a marine electrical engineer uses

### 3.1 Pearson BTEC Higher Nationals (the level of the courses Dan is heading towards)
Unit 4019 is the 2024 Level 4 unit Electrical and Electronic Principles. Unit 5019 is the Level 5 follow-up. The older
HN suite's Level 5 Unit 5 (the document is dated 2014 in the tool result) is the best public wording of the transient outcome.
- **Pearson HN 4019 (2024): LO1 wording** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf
  - Quote: "LO1 Apply an understanding of fundamental electrical quantities to analyse circuits with constant voltages and currents"
- **Pearson HN 4019 (2024): the circuit-laws line** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf
  - Quote: "Kirchhoff’s laws, Thevenin’s theorem, Norton’s theorem, superposition."
- **Pearson HN 4019 (2024): maximum power transfer and power analysis** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf
  - Quote: "Maximum power transfer theorem"
- **Pearson HN 4019 (2024): pass criterion for DC circuits** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf
  - Quote: "P1 Apply the principles of circuit theory to simple circuits with constant sources, to explain the operation of that circuit."
- **Pearson HN 4019 (2024): distinction criterion for DC circuits** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf
  - Quote: "D1 Examine the operation of a range of circuits with constant sources, including power analysis, using relevant circuit theories."
- **Pearson HN 4019 (2024): LO2 sinusoidal circuits, complex notation** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf
  - Quote: "Rotating phasors and the phasor diagram. Complex notation applied to represent magnitude and phase."
- **Pearson HN 5019 (2024): mesh and nodal with determinants** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 5019: Further Electrical, Electronic and Digital Principles. https://unicourse.org/wp-content/uploads/2020/04/Further-Electrical-Electronic-and-Digital-Principles.pdf
  - Quote: "Determinants, mesh analysis and nodal analysis (and their comparison)"
- **Pearson HN 5019 (2024): theorems in AC form** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 5019: Further Electrical, Electronic and Digital Principles. https://unicourse.org/wp-content/uploads/2020/04/Further-Electrical-Electronic-and-Digital-Principles.pdf
  - Quote: "Application of fundamental electrical circuit theorems (e.g. complex numbers, reactance, impedance, Kirchhoff’s laws, Norton and Thevenin’s theorems, superposition)"
- **Pearson HN 5019 (2024): LO2 three-phase network problems** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 5019: Further Electrical, Electronic and Digital Principles. https://unicourse.org/wp-content/uploads/2020/04/Further-Electrical-Electronic-and-Digital-Principles.pdf
  - Quote: "LO2 Apply appropriate methods to analyse and solve three-phase network problems"
- **Pearson HN 5019 (2024): unbalanced loads with an unconnected neutral** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 5019: Further Electrical, Electronic and Digital Principles. https://unicourse.org/wp-content/uploads/2020/04/Further-Electrical-Electronic-and-Digital-Principles.pdf
  - Quote: "Complex notation applied to three-phase, unbalanced loads, unconnected neutral point"
- **Pearson HN 5019 (2024): AC and DC analysis compared** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 5019: Further Electrical, Electronic and Digital Principles. https://unicourse.org/wp-content/uploads/2020/04/Further-Electrical-Electronic-and-Digital-Principles.pdf
  - Quote: "AC and DC analysis similarities and differences."
- **Pearson HN Level 5 Unit 5 (2010 suite): transients outcome (older suite)**
  - Source: Microsoft Word - BH023332 HNCD L45 in Engineering units.doc. https://hnglobal.highernationals.com/sites/default/files/specification/Electrical%20and%20Electronic%20Principles%20(Level%205).pdf
  - Quote: "4 Be able to apply transients in R-L-C circuits."
- **Pearson HN Level 5 Unit 5 (2010 suite): step-input assessment criterion**
  - Source: Microsoft Word - BH023332 HNCD L45 in Engineering units.doc. https://hnglobal.highernationals.com/sites/default/files/specification/Electrical%20and%20Electronic%20Principles%20(Level%205).pdf
  - Quote: "calculate circuit responses to a step input in practical situations."
- **Pearson HN Level 5 Unit 5 (2010 suite): maximum power, mesh, nodal, superposition**
  - Source: Microsoft Word - BH023332 HNCD L45 in Engineering units.doc. https://hnglobal.highernationals.com/sites/default/files/specification/Electrical%20and%20Electronic%20Principles%20(Level%205).pdf
  - Quote: "Circuit theory : maximum power transfer conditions for resistive and complex circuits; mesh and nodal analysis; the principle of superposition"

My reading: Level 4 asks for DC network theorems (Kirchhoff, Thevenin, Norton, superposition, maximum power transfer,
power analysis) and complex notation for sinusoids. It has no mesh, nodal or transient outcome. Level 5 adds
determinants, mesh and nodal analysis and their comparison, theorems in complex form, and unbalanced three-phase loads
with an unconnected neutral. The older Level 5 unit adds transients in R-L-C circuits, solved there by Laplace transforms, with a step input. So Dan's Level 4
and 5 route needs, in this order: the laws, the theorems, mesh and nodal as matrices, complex form, unbalanced
three-phase, and transients. That is the scope.
**UNCONFIRMED:** whether the 2024 Unit 5019 lists transients. Its descriptor excerpt did not show them. The pass line
of the 2024 Unit 4019 (P2, the sinusoidal criterion) did not display either, so it is not cited. I also saw the 2017
HNCD Engineering Science (Unit 4003) outcome that names Thevenin, Norton and superposition, but could not confirm its
exact words in the checker, so it is not cited.

### 3.2 STCW Table A-III/6 and the MCA's MSN 1860
- **STCW Table A-III/6: knowledge list** (SECONDARY: a republisher or third-party copy)
  - Source: STCW Code - Table A-III/6. https://www.edumaritime.net/images/docs/stcw-table-a-iii-6.pdf
  - Quote: "Electro-technology and electrical machines theory"
- **STCW Table A-III/6: electronics and power electronics** (SECONDARY: a republisher or third-party copy)
  - Source: STCW Code - Table A-III/6. https://www.edumaritime.net/images/docs/stcw-table-a-iii-6.pdf
  - Quote: "Fundamentals of electronics and power electronics"
- **STCW A-III/6: testing equipment and interpreting results**
  - Source: Novelties in the Development of the Qualification Standards for Electro-Technical Officers under STCW Convention Requirements. https://www.transnav.eu/files/Novelties_in_the_Development_of_the_Qualification_Standards_for_ElectroTechnical_Officers_under_STCW_Convention_Requirements,211.pdf
  - Quote: "Selection and use of test equipment is appropriate and interpretation of results is accurate"
- **MSN 1860: oral syllabus knowledge of earthing and earth faults**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "knowledge of earthing systems and earth fault finding procedures."
- **MSN 1860: the oral exam must show the Table A-III/6 tasks**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "In the examination every candidate must prove the ability to undertake the tasks, duties and responsibilities listed in the column 1 of table A-III/6 of STCW Code."

My reading: Table A-III/6 names the theory a marine electrical officer must know (electro-technology and electrical
machines theory, electronics and power electronics, power distribution boards) and the skill it examines (test equipment
chosen and used properly, results read correctly). MSN 1860's oral syllabus names earthing and earth fault finding.
Neither names a network theorem. So the syllabus lines give the reason for the course (fault finding, readings read
correctly) and not the list of topics. I looked for a named line on Thevenin, Norton or superposition in the public
syllabus and did not find one.

### 3.3 Institute for Apprenticeships and Technical Education, engineering technician (maritime electrical fitter)
- **Engineering technician standard (maritime electrical fitter): maths techniques**
  - Source: Engineering technician - Maritime Electrical Fitter / Skills England. https://skillsengland.education.gov.uk/occupations/OCC0457F
  - Quote: "K22 : understand the specific mathematical techniques, formula and calculation in a maritime electrical/electronic environment"
- **Engineering technician standard (maritime electrical fitter): principles**
  - Source: Engineering technician - Maritime Electrical Fitter / Skills England. https://skillsengland.education.gov.uk/occupations/OCC0457F
  - Quote: "K23 : understand maritime electrical/electronic engineering technology and principles in the design, equipment build, operation and maintenance of maritime vessels."
- **Engineering technician standard: diagnostics**
  - Source: Engineering technician - Maritime Electrical Fitter / Skills England. https://skillsengland.education.gov.uk/occupations/OCC0457F
  - Quote: "K5 : understanding approved diagnostic methods and techniques used to help solve engineering/manufacturing problems"

My reading: K22 asks for "the specific mathematical techniques, formula and calculation" in a maritime electrical
environment and K23 for the principles. That is a general statement. It supports teaching analysis methods as the
mathematics a marine electrical person uses, and it does not list theorems.
**UNCONFIRMED:** the text of ST1403 (the Level 3 maritime electrical fitter standard that replaced it) and of ST0276
(maritime mechanical and electrical mechanic). I could not confirm their wording in the checker's window.
**UNCONFIRMED and SECONDARY:** a private academy's entrance syllabus for electro-technical officers listing KCL, KVL,
node and mesh analysis, transient response, Thevenin, Norton, superposition, maximum power transfer and three-phase
circuits. I saw it, but it is not an official source and is not in `quotes.json`.

### 3.4 What Dan's own qualifications and the built courses already cover (My reading, no quotes)
- BS 7671 design and verification (cable sizing, voltage drop, earth fault loop impedance, protective devices) is
  already his. So voltage drop in a cable is a known calculation. Circuit analysis uses it as a worked example of a cable
  as a resistance in series with a supply, and does not teach it.
- AC circuits has built impedance, power, power factor and three-phase star and delta. Its brief shows the neutral current
  growing when a load is unbalanced, with no sums, and lists "no unbalanced three-phase sums" among what it leaves out. So
  this course owns the unbalanced sums. Complex numbers has built Z and
  series and parallel in complex form. So the AC lesson in this course is theorems and the network methods in
  complex form, not impedance itself, and the three-phase lesson starts where balanced three-phase stopped.
- Matrices built elimination for three unknowns and three loops, and Linear systems built two-loop Kirchhoff. So mesh as a
  matrix is the same elimination, now used on purpose, and the course should say what a solver does and not re-teach
  Gauss.
- Differential equations built decay, steady state plus a dying transient, and the spring and the circuit. So the
  transient lesson is initial and final values, the resistance a capacitor or inductor sees, and the inductive kick. It
  does not solve a differential equation.
- Batteries, Insulated systems, Generators, Transformers and Motors are built. Circuit analysis uses a battery or a
  generator as a source with a Thevenin resistance, and an insulated three-phase system as the setting for the
  unbalanced lesson. It does not re-teach them.

---

## 4. Scope, point by point

### 4.1 KCL and KVL applied systematically, with a power-balance check
- **Systematic review: direction of mesh currents is a misconception**
  - Source: A Systematic Literature Review of Misconceptions in Linear Circuit Analysis. https://peer.asee.org/a-systematic-literature-review-of-misconceptions-in-linear-circuit-analysis.pdf
  - Quote: "Direction of mesh currents matter in mesh analysis"
- **Branch current: current directions can be assumed freely**
  - Source: Branch Current Method Analysis | DC Network Analysis | Electronics Textbook. http://www.allaboutcircuits.com/textbook/direct-current/chpt-10/branch-current-method
  - Quote: "The important thing to remember here is to base all your resistor polarities and subsequent calculations on the directions of currents initially assumed."
- **Khan Academy: any direction around a KVL loop**
  - Source: Learn and try: Kirchhoff's laws (article) | Khan Academy. https://www.khanacademy.org/electrical-engineering/ee-circuit-analysis/a/ee-kirchhoffs-laws
  - Quote: "Kirchhoff's Voltage Law: The sum of voltages around a loop is zero."
- **Khan Academy: KVL alternative statement for the sign check**
  - Source: Learn and try: Kirchhoff's laws (article) | Khan Academy. https://www.khanacademy.org/electrical-engineering/ee-circuit-analysis/a/ee-kirchhoffs-laws
  - Quote: "You can also state Kirchhoff's Voltage Law another way: The sum of voltage rises equals the sum of voltage drops around a loop."
- **Khan Academy: choose node or mesh by counting**
  - Source: Mesh current method (article) | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-mesh-current-method
  - Quote: "It is usually best to choose the method that generates fewer simultaneous equations."
- **Khan Academy node method: KVL is built in**
  - Source: Node voltage method (article) | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-node-voltage-method
  - Quote: "With the Node Voltage Method, the KVL equations are written implicitly on the schematic."
- **Khan Academy: mesh currents add by superposition**
  - Source: Mesh current method (article) | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-mesh-current-method
  - Quote: "Superposition is a fancy word for add ."

My reading: what changes from a first meeting with Kirchhoff is method. Mark every current arrow and every sign before writing,
count independent equations against unknowns, and finish with a check. The systematic review lists the sign and
direction problems as misconceptions (section 6), and Khan makes "scribble on the schematic" a named skill. Power
balance (the power delivered by sources equals the power taken by resistors) is my own proposal as a check, not a
sourced finding; it is a consequence of KVL times current and works as a self-marking check in an interactive.

### 4.2 Thevenin and Norton, by calculation and by test, and what they say about a supply's stiffness
- **Kuphaldt: Thevenin by calculation, remove the load and find the open-circuit voltage**
  - Source: How to Use Thevenin’s Theorem | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/thevenins-theorem
  - Quote: "Step 1: Remove the load resistor and replace it with an open circuit."
- **Thevenin by test: a loaded supply gives the resistance (MIT 2.004 notes)** (SECONDARY: a republisher or third-party copy)
  - Source: 2.004 Dynamics and Control II. https://opencw.aprende.org/courses/mechanical-engineering/2-004-dynamics-and-control-ii-spring-2008/lecture-notes/lecture_08.pdf
  - Quote: "Measurements on an industrial dc power supply showed it to have an open-circuit voltage of 200 v, but when 10 Ω resistor is connected, the voltage drops to 133v."
- **Thevenin equivalent seen from two terminals, box test**
  - Source: 3.5 Thevenin Equivalence – Applied Electrical Engineering Fundamentals. https://openbooks.library.umass.edu/funee/chapter/3-5
  - Quote: "one would not be able to tell the circuits apart by making measurements at the output terminals."
- **A real battery is a Thevenin source**
  - Source: 3.5 Thevenin Equivalence – Applied Electrical Engineering Fundamentals. https://openbooks.library.umass.edu/funee/chapter/3-5
  - Quote: "We can model a real battery as an ideal battery in series with a resistor."
- **Car battery internal resistance value**
  - Source: 3.5 Thevenin Equivalence – Applied Electrical Engineering Fundamentals. https://openbooks.library.umass.edu/funee/chapter/3-5
  - Quote: "Such batteries typically have a small, but non-negligible internal resistance of ~ 0.05Ω."
- **A standard's battery model for fault current**
  - Source: NUREG/CR-XXXX. https://www.osti.gov/servlets/purl/1188216
  - Quote: "the series combination of the internal resistance (RA) of the battery, the resistance (RC) of the conductor that connects the cells together, the inductance (LC) of the conductors, and the battery internal voltage (EB)."
- **Battery internal resistance depends on temperature, age and state of charge**
  - Source: NUREG/CR-XXXX. https://www.osti.gov/servlets/purl/1188216
  - Quote: "The value of internal cell resistance is a variable quantity that is significantly influenced by many factors; e.g., the temperature, the age, and the state of charge of the cell."

My reading: the "by test" route is the open-circuit voltage and the short-circuit current (or one loaded reading). The
MIT 2.004 note shows the loaded-reading route on a power supply: an open-circuit voltage, a loaded voltage, and the
resistance that follows. A supply's "stiffness" is its Thevenin resistance: a low one keeps the terminal voltage
near its open-circuit value as the load changes. A battery with a few tens of milliohms is stiff; its short-circuit
current is E divided by that resistance (plus the cable). A short-circuit test on a real battery is a hazard, so the
interactive should do it as a calculation and say so; the standard-based quotes (the battery model and the fault
current) are the public reason.

### 4.3 Superposition and maximum power transfer, and why power systems do not run at the matched load
- **Superposition: only for linear circuits, not for power**
  - Source: Superposition (article) | Circuit analysis | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-superposition
  - Quote: "If a circuit is made of linear elements, we can use superposition to simplify the analysis."
- **Maximum power: load voltage and current are half of their maximums** (SECONDARY: a republisher or third-party copy)
  - Source: 6.6: Maximum Power Transfer Theorem. https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/DC_Electrical_Circuit_Analysis_-_A_Practical_Approach_(Fiore)/06%3A_Analysis_Theorems_and_Techniques/6.6%3A_Maximum_Power_Transfer_Theorem
  - Quote: "In fact, this condition produces a load voltage and a load current that are half of their maximums."
- **Maximum power: efficiency is only 50%** (SECONDARY: a republisher or third-party copy)
  - Source: 6.6: Maximum Power Transfer Theorem. https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/DC_Electrical_Circuit_Analysis_-_A_Practical_Approach_(Fiore)/06%3A_Analysis_Theorems_and_Techniques/6.6%3A_Maximum_Power_Transfer_Theorem
  - Quote: "Further, efficiency at maximum load power is only 50% (i.e., only half of all generated power goes to the load with the other half being wasted internally)."
- **Maximum power: AC distribution has a low source impedance on purpose** (SECONDARY: a republisher or third-party copy)
  - Source: 10.12: Maximum Power Transfer Theorem - Workforce LibreTexts. https://workforce.libretexts.org/Bookshelves/Electronics_Technology/Electric_Circuits_I_-_Direct_Current_%28Kuphaldt%29/10%3A_DC_Network_Analysis/10.12%3A_Maximum_Power_Transfer_Theorem
  - Quote: "The goal of high efficiency is more important for AC power distribution, which dictates a relatively low generator impedance compared to the load impedance."
- **Maximum power: a history note, the 50% limit was once misread** (SECONDARY: a republisher or third-party copy)
  - Source: Maximum power transfer theorem - Wikipedia. https://en.wikipedia.org/wiki/Maximum_power_transfer_theorem
  - Quote: "In 1880 this assumption was shown to be false by either Edison or his colleague Francis Robbins Upton, who realized that maximum efficiency was not the same as maximum power transfer."
- **Maximum power in AC: complex conjugate (SECONDARY: LibreTexts copy of Fiore)** (SECONDARY: a republisher or third-party copy)
  - Source: 5.5: Maximum Power Transfer Theorem - Engineering LibreTexts. https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/AC_Electrical_Circuit_Analysis%3A_A_Practical_Approach_(Fiore)/05%3A_Analysis_Theorems_and_Techniques/5.5%3A_Maximum_Power_Transfer_Theorem
  - Quote: "In sum, we have verified that the resistive portions of the source and load impedance must be identical and that the reactive portions must be of the same magnitude but of opposite sign."

My reading: superposition is for voltages and currents only. It does not add powers, so the power check from
lesson 1 is the cleanest way to show why (the squares do not add). Maximum power transfer is a design theorem for a
source with a fixed Thevenin resistance: it gives half the power to the load and half to the source's own
resistance. A power system keeps the source resistance low on purpose so the load gets most of the power and the
voltage holds. The history note is about how people once read the 50 percent limit.

### 4.4 AC networks in complex form
- **AC: the DC laws still hold with complex numbers**
  - Source: R, L and C Summary | Reactance and Impedance—R, L, And C | Electronics Textbook. https://www.allaboutcircuits.com/textbook/alternating-current/chpt-5/r-l-and-c-summary
  - Quote: "Ohm’s Law , Kirchhoff’s Laws , and even the network theorems learned in DC still hold true for AC when voltage, current, and impedance are all expressed with complex numbers."
- **AC: first step is to convert components to impedances**
  - Source: R, L and C Summary | Reactance and Impedance—R, L, And C | Electronics Textbook. https://www.allaboutcircuits.com/textbook/alternating-current/chpt-5/r-l-and-c-summary
  - Quote: "When faced with analyzing an AC circuit, the first step in the analysis is to convert all resistor, inductor, and capacitor component values into impedances (Z), based on the frequency of the power source."
- **AC series-parallel: nothing new going on except complex numbers**
  - Source: Series-parallel R, L, and C | Reactance and Impedance—R, L, And C | Electronics Textbook. https://www.allaboutcircuits.com/textbook/alternating-current/chpt-5/series-parallel-r-l-and-c
  - Quote: "it must be emphasized that there is nothing really new going on here besides the use of complex numbers."
- **AC series-parallel: there is nothing really new besides complex numbers, and the same care is needed**
  - Source: Series-parallel R, L, and C | Reactance and Impedance—R, L, And C | Electronics Textbook. https://www.allaboutcircuits.com/textbook/alternating-current/chpt-5/series-parallel-r-l-and-c
  - Quote: "As daunting a task as series-parallel AC circuit analysis may appear, it must be emphasized that there is nothing really new going on here besides the use of complex numbers."
- **AC parallel: reciprocals of complex numbers are heavy work**
  - Source: Parallel R, L, and C | Reactance and Impedance—R, L, And C | Electronics Textbook. http://www.allaboutcircuits.com/textbook/alternating-current/chpt-5/parallel-r-l-and-c
  - Quote: "However, working through the parallel impedance equation with complex numbers is no easy task, with all the reciprocations (1/Z)."

My reading: the rule is "convert every component to an impedance, then use the same DC methods with complex numbers", so the
lesson can reuse mesh and nodal and Thevenin unchanged. Admittance is the conductance of AC (the nodal method's
natural form); this is my reading and I did not quote a source for it. The reciprocal of a complex number is the hard
part by hand, which is why the course should lean on a solver and a phasor diagram. Power is the one thing that does
not carry over unchanged (kept from AC circuits).

### 4.5 Unbalanced three-phase loads
- **Unbalanced loads: what makes a three-phase system unbalanced**
  - Source: Three-Phase Circuits. https://engineering.uodiyala.edu.iq/uploads/%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%82%D8%B3%D8%A7%D9%85/%D9%82%D8%B3%D9%85%20%D8%A7%D9%84%D8%A7%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D9%83/%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA/%D8%A7%D9%84%D9%85%D8%B1%D8%AD%D9%84%D8%A9%20%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%D8%A9/02_ElectricalCircuits/ELECTRICAL%20CIRCUITS1.pdf
  - Quote: "An unbalanced system is caused by two possible situations: (1) the source voltages are not equal in magnitude and/or differ in phase by angles that are unequal. (2) load impedances are unequal."
- **Unbalanced loads: solved by mesh and nodal analysis**
  - Source: Three-Phase Circuits. https://engineering.uodiyala.edu.iq/uploads/%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%82%D8%B3%D8%A7%D9%85/%D9%82%D8%B3%D9%85%20%D8%A7%D9%84%D8%A7%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D9%83/%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA/%D8%A7%D9%84%D9%85%D8%B1%D8%AD%D9%84%D8%A9%20%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%D8%A9/02_ElectricalCircuits/ELECTRICAL%20CIRCUITS1.pdf
  - Quote: "Unbalanced three-phase systems are solved by direct application of mesh and nodal analysis."
- **Unbalanced loads: neutral wire carries the unbalance**
  - Source: Three-Phase Circuits. https://engineering.uodiyala.edu.iq/uploads/%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%82%D8%B3%D8%A7%D9%85/%D9%82%D8%B3%D9%85%20%D8%A7%D9%84%D8%A7%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D9%83/%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA/%D8%A7%D9%84%D9%85%D8%B1%D8%AD%D9%84%D8%A9%20%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%D8%A9/02_ElectricalCircuits/ELECTRICAL%20CIRCUITS1.pdf
  - Quote: "This set of unbalanced line currents produces current in the neutral line, which is not zero as in a balanced system."
- **Unbalanced loads: total power is the sum of the phases**
  - Source: Three-Phase Circuits. https://engineering.uodiyala.edu.iq/uploads/%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D8%A7%D9%82%D8%B3%D8%A7%D9%85/%D9%82%D8%B3%D9%85%20%D8%A7%D9%84%D8%A7%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D9%83/%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%D8%A7%D8%AA/%D8%A7%D9%84%D9%85%D8%B1%D8%AD%D9%84%D8%A9%20%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A%D8%A9/02_ElectricalCircuits/ELECTRICAL%20CIRCUITS1.pdf
  - Quote: "The total power is not simply three times the power in one phase but the sum of the powers in the three phases."
- **Unbalanced loads: three wires, no neutral, floating star point** (SECONDARY: a republisher or third-party copy)
  - Source: UNIT – II THREE PHASE BALANCED AND UNBALANCED CIRCUITS. https://lbrce.ac.in/eee/eee_materials/Theory%20Subjects/NETWORK%20THEORY/NT-II%20UNIT-II%20NOTES.pdf
  - Quote: "In a three-phase, four-wire system if the connection between supply neutral and load neutral is broken, it would result in an unbalanced three-wire star-load."
- **Unbalanced loads: four-wire star holds phase voltage fixed** (SECONDARY: a republisher or third-party copy)
  - Source: Three Phase Unbalanced Load | Four-Wire Star-Connected Unbalanced Loads. https://www.eeeguide.com/three-phase-unbalanced-load/
  - Quote: "Since the neutral wire has negligible resistance, supply neutral N and load neutral N’ will be at the same potential."
- **Unbalanced delta: the voltage across each phase is fixed** (SECONDARY: a republisher or third-party copy)
  - Source: Unbalanced Three Phase Circuit Analysis | Types of Unbalanced Loads. https://www.eeeguide.com/unbalanced-three-phase-circuit-analysis/
  - Quote: "The unbalanced delta-connected load supplied from a balanced three-phase supply does not present any new problems because the voltage across the load phase is fixed."
- **Unbalanced delta: line current is the phasor difference of phase currents** (SECONDARY: a republisher or third-party copy)
  - Source: Unbalanced Three Phase Circuit Analysis | Types of Unbalanced Loads. https://www.eeeguide.com/unbalanced-three-phase-circuit-analysis/
  - Quote: "The line current will be the phasor difference of the corresponding phase currents"

My reading: four cases hold the topic: star with a neutral (each phase voltage is fixed by the supply, the neutral carries the phasor sum
of the line currents), star without a neutral (the load's star point floats, so the phase voltages shift: nodal analysis
or Millman), delta (each phase has the line voltage across it, line current is a phasor difference), and power (the sum
of the three phases, not three times one). Ships' three-wire insulated 440 V systems are public as general practice (section 7), so the setting
is a three-wire insulated supply feeding an unbalanced load; the course must not state how any particular boat does
this. The three-wire case is the one with a floating neutral, which is what makes the nodal method earn its place.

### 4.6 Transients (RC and RL)
- **Transients: time constants for RC and RL, and the 63 percent rule** (SECONDARY: a republisher or third-party copy)
  - Source: RC and RL time constants: charging, discharging, and transients | ElectroDesignForge. https://electrodesignforge.com/en/documentation/rc-rl-time-constants
  - Quote: "For RC, τ = R × C ; for RL, τ = L / R . After 1τ , the response has travelled 63.2% of the way to its final value; after 5τ , only about 0.67% of that difference remains."
- **Transients: inductor current is continuous when a switch opens** (SECONDARY: a republisher or third-party copy)
  - Source: RC and RL time constants: charging, discharging, and transients | ElectroDesignForge. https://electrodesignforge.com/en/documentation/rc-rl-time-constants
  - Quote: "When a switch opens, inductor current must remain continuous."
- **Transients: the inductive kick and a freewheel path** (SECONDARY: a republisher or third-party copy)
  - Source: RC and RL time constants: charging, discharging, and transients | ElectroDesignForge. https://electrodesignforge.com/en/documentation/rc-rl-time-constants
  - Quote: "The coil generates the voltage needed to find a path; without a freewheel path, it may damage a transistor, switch, or insulation."
- **Transients: opening a switch in series with an inductor draws an arc**
  - Source: Lesson 7. Inductors and Capacitors and Their Uses. https://engineering.louisville.edu/raise/EE220/L7.html
  - Quote: "if you have current flowing through an inductor in series with a toggle switch, and you open the toggle switch, a high voltage will be developed across the switch contacts causing an arc as the current rapidly decreases to zero."
- **Transients: starting and final values, and what a long time means**
  - Source: Voltage and Current Calculations | RC and L/R Time Constants  | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-16/voltage-current-calculations/
  - Quote: "The final value for this quantity is whatever that quantity will be after an infinite amount of time."
- **Transients: how long a time constant is**
  - Source: Voltage and Current Calculations | RC and L/R Time Constants  | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-16/voltage-current-calculations/
  - Quote: "the amount of time it takes for voltage or current values to change approximately 63 percent from their starting values to their final values in a transient situation."
- **Transients: capacitors open, inductors short at the final state**
  - Source: Voltage and Current Calculations | RC and L/R Time Constants  | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-16/voltage-current-calculations/
  - Quote: "This can be determined by analyzing a capacitive circuit as though the capacitor was an open-circuit, and an inductive circuit as though the inductor was a short-circuit"
- **Transients: the resistance in the time constant is the Thevenin resistance**
  - Source: Response of First Order RL and RC Circuits. https://courses.egr.uh.edu/ECE/ECE2202/Trombetta%20Lecture%20Notes/Notes.SingleTimeConstantCircuits.pdf
  - Quote: "That resistance should be interpreted as the equivalent Thevenin equivalent resistance seen by the capacitor."
- **Transients: course objective to formulate the differential equations**
  - Source: Syllabus | Circuits and Electronics | Electrical Engineering and Computer Science | MIT OpenCourseWare. https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/syllabus
  - Quote: "Formulate and solve differential equations describing the time behavior of circuits containing energy storage elements."

My reading: the lesson is a method, not a differential equation: find the starting value (a capacitor's voltage and an inductor's
current cannot jump), find the final value (a capacitor is an open circuit and an inductor a short at the end), find
the time constant from the resistance the capacitor or inductor sees (the Thevenin resistance, which ties this lesson to
Thevenin), then use the "63 percent per time constant, settled by five" rule. The inductive kick is the practical
point: opening a switch in series with a coil forces the current to find a path, so there is an arc or a high voltage
unless a freewheel path exists. That is worth a lesson in a marine setting (relay coils, contactor coils, field
windings).

### 4.7 Examples from supplies, battery chargers, cables as resistances and motor windings
Examples draw on section 7. Use only public, general equipment (a lead-acid battery with an internal resistance, a charger, a
cable as a series resistance, a winding as R in series with L). No part of the course states a Royal Navy or boat
practice.

---

## 5. Prerequisites
- **AC series RLC in complex form is the AC circuits course's ground**
  - Source: Series R, L, and C | Reactance and Impedance—R, L, And C | Electronics Textbook. https://www.allaboutcircuits.com/textbook/alternating-current/chpt-5/series-r-l-and-c
  - Quote: "All rules and laws of DC circuits apply to AC circuits, so long as values are expressed in complex form rather than a scalar."
- **AAC AC volume has a complex numbers chapter before impedance**
  - Source: Alternating Current (AC) - Electronics Textbook. https://www.allaboutcircuits.com/textbook/alt
  - Quote: "2 Complex Numbers"
- **Kuphaldt: series-parallel reduction first, then network methods**
  - Source: What is Network Analysis? | DC Network Analysis | Electronics Textbook. https://www.allaboutcircuits.com/textbook/direct-current/chpt-10/what-is-network-analysis
  - Quote: "The basic application of Ohm’s law to combinations of series and parallel circuits can solve many network problems."

My reading: Dan needs, before this course: Ohm's law, series and parallel (built), solving two and three linear equations (Linear
systems and Matrices, built), complex numbers in rectangular and polar form and Z = R + jX (Complex numbers, built), the
idea of a decaying exponential (Differential equations, built), and the AC quantities (AC circuits, built). Nothing
else is needed. The course should state in lesson 1 what it assumes and not re-teach it.

---

## 6. Misconceptions and learning science

### 6.1 Current, voltage and resistance (the concept layer under the methods)
- **Systematic review of misconceptions in linear circuit analysis: current is used up**
  - Source: A Systematic Literature Review of Misconceptions in Linear Circuit Analysis. https://peer.asee.org/a-systematic-literature-review-of-misconceptions-in-linear-circuit-analysis.pdf
  - Quote: "Charge is used up in a circuit [10]; current is used up in a circuit [23][24][26]; voltage is used up in a circuit [23]"
- **Systematic review: Kirchhoff misapplied**
  - Source: A Systematic Literature Review of Misconceptions in Linear Circuit Analysis. https://peer.asee.org/a-systematic-literature-review-of-misconceptions-in-linear-circuit-analysis.pdf
  - Quote: "Misapplication of Kirchoff's circuit laws"
- **Systematic review: Ohm's law applied blindly**
  - Source: A Systematic Literature Review of Misconceptions in Linear Circuit Analysis. https://peer.asee.org/a-systematic-literature-review-of-misconceptions-in-linear-circuit-analysis.pdf
  - Quote: "Inappropriate application or blind reliance of Ohm's Law"
- **Systematic review: failing to consider the whole circuit**
  - Source: A Systematic Literature Review of Misconceptions in Linear Circuit Analysis. https://peer.asee.org/a-systematic-literature-review-of-misconceptions-in-linear-circuit-analysis.pdf
  - Quote: "General failure to consider local changes in context of entire circuit"
- **McDermott and Shaffer: the battery as a constant source of current**
  - Source: Student conceptual resources for understanding electric circuits  |  Phys. Rev. Phys. Educ. Res.. https://link.aps.org/doi/10.1103/PhysRevPhysEducRes.20.020128
  - Quote: "Perhaps the most pervasive and persistent difficulty that students have with dc circuits is the belief that the battery is a constant source of current (i.e., the current through a battery always has the same value)."
- **Local reasoning defined**
  - Source: Student conceptual resources for understanding electric circuits  |  Phys. Rev. Phys. Educ. Res.. https://link.aps.org/doi/10.1103/PhysRevPhysEducRes.20.020128
  - Quote: "“Local reasoning” is characterized by a difficulty in recognizing that a change in one part of a circuit affects global variables."
- **Local reasoning example: adding a parallel resistor**
  - Source: Student conceptual resources for understanding electric circuits  |  Phys. Rev. Phys. Educ. Res.. https://link.aps.org/doi/10.1103/PhysRevPhysEducRes.20.020128
  - Quote: "a student using local reasoning may not realize that adding a resistor in parallel will lower the equivalent resistance of the circuit and in turn increase the current."
- **Engelhardt and Beichner (2004): confusing current, voltage and resistance**
  - Source: Students’ understanding of direct current resistive electrical circuits | American Journal of Physics | AIP Publishing. https://pubs.aip.org/aapt/ajp/article/72/1/98/1056015/Students-understanding-of-direct-current-resistive
  - Quote: "Students tended to focus on the current in solving problems and to confuse terms, often assigning the properties of current to voltage and/or resistance."
- **Engelhardt and Beichner (2004): multiple misconceptions persist after instruction**
  - Source: Students’ understanding of direct current resistive electrical circuits | American Journal of Physics | AIP Publishing. https://pubs.aip.org/aapt/ajp/article/72/1/98/1056015/Students-understanding-of-direct-current-resistive
  - Quote: "The analysis indicates that students, especially females, tend to hold multiple misconceptions, even after instruction."
- **Engelhardt and Beichner (2004): the constant-current battery idea**
  - Source: Students’ understanding of direct current resistive electrical circuits | American Journal of Physics | AIP Publishing. https://pubs.aip.org/aapt/ajp/article/72/1/98/1056015/Students-understanding-of-direct-current-resistive
  - Quote: "During interviews, the idea that the battery is a constant source of current was used most often in answering the questions."

### 6.2 Misconceptions measured in a recent large study
- **Prevalence study 2026: current is used up**
  - Source: Prevalence and consistency of student ideas on simple dc circuits: A comparison between high school and undergraduate students. https://journals.aps.org/prper/pdf/10.1103/z1dd-kvk1
  - Quote: "Students believe that current is consumed (in part) by light bulbs."
- **Prevalence study 2026: battery current set by the battery, not by resistance**
  - Source: Prevalence and consistency of student ideas on simple dc circuits: A comparison between high school and undergraduate students. https://journals.aps.org/prper/pdf/10.1103/z1dd-kvk1
  - Quote: "Students believe that the current in an electric circuit is determined by the battery, not by the total resistance of the circuit."
- **Prevalence study 2026: more resistance means more current**
  - Source: Prevalence and consistency of student ideas on simple dc circuits: A comparison between high school and undergraduate students. https://journals.aps.org/prper/pdf/10.1103/z1dd-kvk1
  - Quote: "Students believe that the greater the (total) resistance, the greater the current intensity."
- **Prevalence study 2026: current is the same in every branch of a parallel circuit**
  - Source: Prevalence and consistency of student ideas on simple dc circuits: A comparison between high school and undergraduate students. https://journals.aps.org/prper/pdf/10.1103/z1dd-kvk1
  - Quote: "Students believe that the current is the same in all the branches of a parallel circuit"

### 6.3 Engineering students' mistakes in the methods themselves
- **Engineering students: persistent problems writing KVL and KCL and applying nodal, mesh and superposition (Queen's University paper)**
  - Source: ojs.library.queensu.ca. https://ojs.library.queensu.ca/index.php/PCEEA/article/download/15974/10406
  - Quote: "persistent problems in writing KVL and KCL equations and applying nodal analysis, superposition theorem, voltage divider, and mesh analysis."
- **Engineering students: the common nodal-analysis mistakes**
  - Source: ojs.library.queensu.ca. https://ojs.library.queensu.ca/index.php/PCEEA/article/download/15974/10406
  - Quote: "(iv) inconsistent signs for currents entering and leaving, and (v) not including all currents at a node."
- **Engineering students: nodal analysis with a dangling branch**
  - Source: ojs.library.queensu.ca. https://ojs.library.queensu.ca/index.php/PCEEA/article/download/15974/10406
  - Quote: "since mostly in nodal analysis, students are used to the direction of current going in the ground, a lot of students used the direction of base current as going inside the ground."

### 6.4 Transients: two continuity rules that are easy to swap
- **Capacitor voltage cannot jump (initial condition)**
  - Source: PrntFile text. https://my.ece.utah.edu/~ece2210/ECE22xx_Week05_F20.pdf
  - Quote: "Capacitor voltage cannot change instantaneously, vC(0+) = vC(0-)."
- **Do not mix up the two continuity rules**
  - Source: PrntFile text. https://my.ece.utah.edu/~ece2210/ECE22xx_Week05_F20.pdf
  - Quote: "Do not mix these two concepts up. Capacitor current and inductor voltage can both change instantly with no problem at all."

### 6.5 Learning science for these skills
- **Worked examples help novices (circuits troubleshooting study)**
  - Source: Effects of worked examples, example-problem, and problem-example pairs on novices’ learning - ScienceDirect. https://www.sciencedirect.com/science/article/pii/S0361476X1000055X
  - Quote: "Examples only or example-problem pairs were more effective than problems only."
- **Problem-example pairs were not better than problems only**
  - Source: Effects of worked examples, example-problem, and problem-example pairs on novices’ learning - ScienceDirect. https://www.sciencedirect.com/science/article/pii/S0361476X1000055X
  - Quote: "Problem-example pairs were not more effective than problems only."
- **Expertise reversal in circuit analysis: examples first for low prior knowledge**
  - Source: Encountering the expertise reversal effect with a computer-based environment on electrical circuit analysis - ScienceDirect. https://www.sciencedirect.com/science/article/pii/S0959475206000132
  - Quote: "low prior knowledge learners benefited most from traditional example–problem pairs while their high prior knowledge counterparts benefited most from problem–example pairs."
- **Worked examples need active processing: self-explanation** (SECONDARY: a republisher or third-party copy)
  - Source: WIP: Effectiveness of Worked Examples and Fading in Introductory Electrical Circuit Analysis for Learners of Different Ability Levels. https://faculty.engineering.asu.edu/mre/wp-content/uploads/sites/31/2020/02/1124_final.pdf
  - Quote: "the learners need to actively process the worked examples, which is commonly achieved by self-explanation of the worked solution steps"
- **Self-explanation and analogical comparison improve synthesis problems**
  - Source: What works with worked examples: Extending self-explanation and analogical comparison to synthesis problems  |  Phys. Rev. Phys. Educ. Res.. https://journals.aps.org/prper/abstract/10.1103/PhysRevPhysEducRes.13.020112
  - Quote: "both self-explanation and certain kinds of analogical comparison of worked examples significantly improved student performance on a target synthesis problem"
- **Simulation inquiry needs guidance for the discovery process**
  - Source: A comparison of students' conceptual understanding of electric circuits in simulation only and simulation‐laboratory contexts - Jaakkola - 2011 - Journal of Research in Science Teaching - Wiley Online Library. https://onlinelibrary.wiley.com/doi/10.1002/tea.20386
  - Quote: "pure procedural guidance (SI) was insufficient to promote conceptual understanding, but when the students were given more guidance for the discovery process (SE) they were able to gain significant amount of subject knowledge."
- **Predict questions turned into explain questions draw out more reasoning**
  - Source: Student conceptual resources for understanding electric circuits  |  Phys. Rev. Phys. Educ. Res.. https://link.aps.org/doi/10.1103/PhysRevPhysEducRes.20.020128
  - Quote: "transforming “predict” questions that ask students to make predictions about a particular scenario into “explain” questions that describe an outcome or phenomenon and ask students why that outcome makes sense to them."

My reading, per skill:
- KCL and KVL, signs: show the sign rule once and make the check the learner's own (Khan teaches two equivalent sign rules and says to pick one and keep to it). The
  sign errors in the Queen's paper (inconsistent signs, missing a current at a node) are the ones to build a "spot the
  error" for.
- Mesh and nodal: the worked-example effect favours example-problem pairs for people who are new to the method. Dan is not new to
  simultaneous equations, so after one worked example the next should be a problem with the steps faded (the expertise
  reversal result). Choosing mesh or nodal by counting is a decision skill, so give two circuits and ask which is shorter.
- Thevenin and Norton (My reading; I found no study that measured these two slips): the two likely confusions are "the equivalent is the circuit" (it is only the same at the two
  terminals) and "the resistance with the sources off" (what turns off a voltage source and a current source differs). A
  predict-then-explain question fits: the PRPER 2024 paper, citing Goodhew, says turning "predict" questions into "explain" questions draws out more detailed and varied reasoning.
- Superposition (My reading; no study found): learners may expect it to add everything, including power. A short prediction ("will the powers add?")
  followed by the numbers is the fix.
- Unbalanced three-phase: the local-reasoning idea (changing one phase changes the whole star point) is the hard
  one, and a simulator with real numbers shows it. The simulation-inquiry study found pure procedural guidance was not enough and more guidance for the
  discovery process helped, so the interactive should guide the exploring and say clearly what a simulator hides.
- Transients: the swap between the two continuity rules is sourced (6.4). The slip of using the resistor in series with the
  capacitor as the time-constant resistance is My reading (the UH notes say it is the Thevenin resistance). Ask for the initial value before any formula.

---

## 7. Marine uses, each with a quote
- **Ships: a three-phase three-wire 440 V insulated-neutral system** (SECONDARY: a republisher or third-party copy)
  - Source: Marine Electrical Knowledge. https://dl.icdst.org/pdfs/files/0309b023f2fa7a4ab585cf0a8e52e732.pdf
  - Quote: "Most ships have a 3-phase A.C., 3-wire, 440V insulated-neutral system."
- **Ships: single-phase supplies come off the 440 V system** (SECONDARY: a republisher or third-party copy)
  - Source: Marine Electrical Knowledge. https://dl.icdst.org/pdfs/files/0309b023f2fa7a4ab585cf0a8e52e732.pdf
  - Quote: "Lighting and low power single-phase supplies usually operate at 220 V."
- **Ships: the engineer must learn the power diagrams** (SECONDARY: a republisher or third-party copy)
  - Source: Marine Electrical Knowledge. https://dl.icdst.org/pdfs/files/0309b023f2fa7a4ab585cf0a8e52e732.pdf
  - Quote: "The only way to aquire this knowledge is to study the ship’s power diagrams."
- **Ships: three-wire neutral-insulated systems are allowed by class societies**
  - Source: Shore-Side Electricity - Europa. https://emsa.europa.eu/electrification/sse/download/7272/4799/23.html
  - Quote: "the system allowed for ships in this case is three-phase, three-wire neutral insulated system"
- **Ships: an insulation monitoring device raises an alarm** (SECONDARY: a republisher or third-party copy)
  - Source: EMSA Guidance on Shore-Side Electricity to Port Authorities and Administrations — Part 2 — August 2022. https://www.gov.br/mme/pt-br/assuntos/secretarias/petroleo-gas-natural-e-biocombustiveis/gt-rcnpe-10-2024/subgrupos/subgt05/emsa-guidance-on-sse_part2_version-2-clia.pdf
  - Quote: "an appropriate device (IMD, Insulation Monitoring Device) providing an audible or visual alarm"
- **Ships: unbalance limit on user equipment (a US standard, public; not a UK or submarine statement)**
  - Source: Electrical Distribution System Power Characteristics. http://doerry.org/norbert/MarineElectricalPowerSystems/documents/D_000050/20260920%20power%20characteristics.pdf
  - Quote: "User equipment that is three-phase or comprised of a combination of single-phase and three-phase loads shall have a resulting input three-phase line current unbalance not exceeding 5 percent"
- **Ships: cable voltage drop to a load can take it out of standard**
  - Source: Power Distribution. http://doerry.org/norbert/MarineElectricalPowerSystems/documents/D_000013/20251030%20Power%20Distribution.pdf
  - Quote: "If a cable is too long, even if the ampacity of the cable is not exceeded, the voltage drop from its connection to a switchboard, load center, or power panel to a served load may result in the voltage at the load to be outside of interface standard requirements."
- **Ships: parallel cables when one cannot carry the current**
  - Source: Power Distribution. http://doerry.org/norbert/MarineElectricalPowerSystems/documents/D_000013/20251030%20Power%20Distribution.pdf
  - Quote: "To achieve higher currents than a single cable can safely handle, multiple cables are connected in parallel."
- **Marine battery charger: cable drop means a lower voltage at the battery**
  - Source: Manual - Orion XS 12/12-50A DC-DC battery charger. https://www.victronenergy.com/upload/documents/Orion_XS_12-12-50A_DC-DC_battery_charger/124067-Orion_XS_DC-DC_battery_charger-pdf-en.pdf
  - Quote: "If there is a voltage drop over the battery cables, the Orion XS will output the correct voltage, but the batteries will receive a lower voltage."
- **Marine battery charger: causes of a voltage drop in battery cables**
  - Source: Manual - Orion XS 12/12-50A DC-DC battery charger. https://www.victronenergy.com/upload/documents/Orion_XS_12-12-50A_DC-DC_battery_charger/124067-Orion_XS_DC-DC_battery_charger-pdf-en.pdf
  - Quote: "Battery cables with insufficient cross-sectional area"
- **Ships: neutral-insulated systems and the second fault** (SECONDARY: a republisher or third-party copy)
  - Source: Shipboard Electrical Power Systems. https://rexresearch1.com/BoatShipBuildingLibrary/Shipboardelectricalpowersystems.pdf
  - Quote: "Ungrounded 3-phase system is single-fault tolerant (second line to ground fault causes high current)"
- **Test equipment and fault finding for an ETO**
  - Source: Novelties in the Development of the Qualification Standards for Electro-Technical Officers under STCW Convention Requirements. https://www.transnav.eu/files/Novelties_in_the_Development_of_the_Qualification_Standards_for_ElectroTechnical_Officers_under_STCW_Convention_Requirements,211.pdf
  - Quote: "Use hand tools, electrical and electronic meas- urement equipment for fault finding, maintenance and repair operations"

My reading: these give the setting for examples. A three-wire insulated 440 V system with 220 V single-phase supplies off a transformer is public as
general ship practice (the icdst text is SECONDARY and is a training document, so the course says "ships generally" and
never "the boat"). The unbalanced lesson can use a three-wire supply with a single-phase load across two lines. The
cable-drop lessons can use any cable as a resistance. The charger example (Victron) shows a charger that senses a lower
voltage at the battery than at its own terminals because of cable resistance: a clean use of Thevenin and of a series
resistance. The US standard on unbalance (Doerry) is public but is not a UK or a submarine standard; use it only as an
example of a limit and say so. A system that stays working after one earth fault is the reason an insulated system is
used; the course should connect it to Dan's Insulated systems course and not repeat it.

---

## 8. Size: how many lessons the benchmarks spend, and which core supports 8 lessons
- **Khan Academy: DC circuit analysis is one lesson in the unit**
  - Source: Circuit analysis overview (article) | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-dc-circuit-analysis/a/ee-circuit-analysis-overview
  - Quote: "Lesson 3: DC circuit analysis"
- **Khan Academy: unit includes AC circuit analysis after DC and natural response**
  - Source: Circuit analysis | Electrical engineering | Science | Khan Academy. https://www.khanacademy.org/science/electrical-engineering/ee-circuit-analysis-topic/ee-ac-analysis
  - Quote: "AC circuit analysis Learn * AC analysis intro 1"
- **MIT: Thevenin and superposition get one lecture and one recitation**
  - Source: Calendar | Circuits and Electronics | Electrical Engineering and Computer Science | MIT OpenCourseWare. https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/calendar/
  - Quote: "R3 | Thevenin and Norton equivalences"
- **Pearson 4019 is one unit of the Level 4 suite** (SECONDARY: a republisher or third-party copy)
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf
  - Quote: "Unit 4019: Electrical and Electronic Principles"

My reading: the benchmarks spend about this much on the same topics.
- Brilliant: 31 concepts and 394 exercises for the whole course, and the Circuit Analysis unit inside it is one of
  seven; it does not reach network methods.
- Khan: one lesson on DC circuit analysis (a run of articles and videos from KCL to superposition), with natural
  response and AC as separate lessons in the same unit.
- MIT 6.002: about three lectures and two recitations for KVL, KCL, node method, linearity, superposition and Thevenin
  and Norton; one lecture on first-order circuits; one lecture on impedance methods.
- Kuphaldt: about thirteen short pages for the DC methods and theorems, plus a section in the AC chapter and a
  separate chapter on RC and L/R time constants.
- Bird: six chapters for the same DC set.
- Pearson: one Level 4 unit holds DC theorems and sinusoids; the mesh, nodal, three-phase unbalanced and
  transient material is at Level 5.

Which core supports eight lessons: eight lessons fits when the core is the Level 4 and Level 5 route in section 3.1 with
Dan's built courses taken out. I propose:
1. KCL and KVL applied systematically, with a power-balance check.
2. Mesh analysis as a matrix.
3. Nodal analysis with conductance, and when nodal beats mesh.
4. Thevenin and Norton, by calculation and by test.
5. Superposition and maximum power transfer.
6. AC networks in complex form.
7. Unbalanced three-phase loads.
8. Transients: initial value, final value, time constant, and the inductive kick.

A merge is available if the brief wants seven: superposition and maximum power transfer sit together in the benchmarks,
and the Level 4 pass criterion groups them with Thevenin and Norton; moving superposition into lesson 4 and giving lesson 5
to maximum power and "why power systems do not run matched" is the other split. Lessons 7 and 8 have the thinnest
benchmark support (they are university-note and Level 5 material), but they are the two with the most marine use, so I
keep them. Any split into more than eight would need to subdivide lesson 6 or lesson 7, and the sources do not support
that much more.

---

## 9. What I did not find
- **UNCONFIRMED:** Brilliant's path placement; Hughes' contents; any public syllabus line naming a network theorem in STCW
  Table A-III/6 or MSN 1860; the ST1403 and ST0276 text; the 2024 Unit 5019 transients; the 2017 HNCD Unit 4003 wording.
- A named public source on "stiffness" as a word. I use it as My reading for a low Thevenin resistance; the sources say
  "internal resistance" and "output voltage".
- A named source for admittance as the nodal method's natural form in AC. My reading only.
- Sources for how any navy does any of this. None sought, none used.
