# Digital circuits: research notes

Researched 6 Dec 2026 for the Digital circuits course brief (Electrical shelf, Electrical principles folder; blurb "Logic gates, and how
switches add up to a computer."; benchmark "Brilliant: Digital Circuits"). The brief itself is not written here; these notes are its evidence.
Dan is an electrician and a Royal Navy submariner on the electrical engineering path. He wants foundations, not a remake of his Navy course, so
the course teaches the logic that sits under electronics, controllers, adders and memory, and none of the Navy's own systems.

Every finding has its source title, URL and the exact words, copied from a saved tool result by script (the quotes were not retyped into this
file). All of them are listed in `quotes.json` beside this file and were checked with `node tools/eval/sources.mjs --quotes ... --tools ...`
(`failed: 0`). The tool files are in `tools/`. Findings I could not confirm are marked **UNCONFIRMED**; where only a non-original site said
it, **SECONDARY**. My own readings are marked "My reading" and are not quotes. **A GUESS** marks a choice that no source makes for us.

Scope limits that apply to every line below (from Dan): nothing about how the Royal Navy or a particular boat does anything; no instrumentation or control content
(PID, 4-20 mA, sensors), with PLCs and alarm panels as one-line examples only; no leadership content; nothing already built is taught again.

---

## 1. Benchmark: Brilliant's Digital Circuits

### 1.1 The course itself

- **Brilliant Digital Circuits: 32 lessons, 375 exercises**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits/
  - Quote: "Build simple computers out of logic gates. 32 Lessons 375 Exercises"
- **Levels 1 to 3: logic gates, circuit design, truth tables**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits/
  - Quote: "Level 1 Logic Gates AND Gates OR Gates Combining Gates NOT Gates Level Review ## Level 2 Circuit Design Choosing Components Reversing Outputs Building Circuits Crossing and Connecting Level Review ## Level 3 Truth Tables Truth Tables Building the Truth Multiple Outputs The Missing Circuits Exclusive OR Equivalent Circuits"
- **Levels 4 and 5: binary addition, then computer addition (half adder to full adder)**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits/
  - Quote: "Level 4 Binary Addition Bits and Digits Adding Binary Carrying Over Level Review ## Level 5 Computer Addition A Half Adder Adding Larger Numbers Adding 1s Carrying The Two A Full Adder Combining Adders"
- **Levels 6 and 7: logical statements, then NAND and NOR**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits/
  - Quote: "Level 6 Logical Statements Expressing Logic Logical Statements Combining Statements Building Statements Statements of Truth Level Review ## Level 7 NAND and NOR NAND Gates Using Only NAND NOR Gates Using NAND and NOR"
- **Brilliant description: predict first, then design, then an adding machine**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits/
  - Quote: "Start by predicting the output of circuits with AND, OR and NOT gates, then design your own circuits. Apply your understanding of logic gates to build an adding machine"
- **Brilliant topics covered**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits/
  - Quote: "AND, OR, NOT and XOR gates * Binary Arithmetic * Truth Tables * Half and Full Adder Circuits"
- **Brilliant prerequisite line: none**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits/
  - Quote: "This course assumes no prior knowledge. Ideas from this course are helpful in understanding logic, computer science and technology"

My reading of the order: the course goes gates (1), then building circuits from them (2), then truth tables (3), then binary
addition and the adders (4, 5), then logical statements (6), then NAND and NOR (7). It is a course about *building up* from AND, OR
and NOT; the computer arrives at the end as an adding machine. It teaches no Boolean algebra, no Karnaugh maps, no hexadecimal, no
two's complement and no memory (no latch, no flip-flop, no counter). Those are exactly what the trade syllabuses below add. The page
gives titles only, so the pictures and interactives inside each lesson are **UNCONFIRMED** (I did not see a lesson). It needs no
prior knowledge, so Dan's gates will be revision at his pace: one lesson for AND, OR, NOT, NAND, NOR, XOR together is plausible
(this is a guess).

### 1.2 Where it sits in Brilliant's paths, and a naming change

- **Brilliant lists Digital Circuits in its Technology path (after How AI Works, before How Technology Works)**
  - Source: Courses | Brilliant. https://brilliant.org/courses/computer-science-fundamentals
  - Quote: "Deepen your knowledge of how things work Deepen your knowledge of how things work How AI Works How AI Works Digital Circuits Digital Circuits How Technology Works"
- **Brilliant also lists it in Logical Reasoning, after Truth and Lies**
  - Source: Courses | Brilliant. https://brilliant.org/courses/computer-science-fundamentals
  - Quote: "Sharpen your reasoning skills Sharpen your reasoning skills ALL AGES Logic Logic Truth and Lies Truth and Lies Digital Circuits Digital Circuits Reasoning with Logic"
- **Brilliant also lists it in its Science path, straight after Circuits**
  - Source: Courses | Brilliant. https://brilliant.org/courses/computer-science-fundamentals
  - Quote: "Scientific Thinking Scientific Thinking Circuits Circuits Digital Circuits Digital Circuits Kurzgesagt"
- **Brilliant renamed courses, levels and lessons (topics, units, concepts): pages move**
  - Source: What are Learning Paths? | Brilliant. http://brilliant.org/help/features/what-are-learning-paths
  - Quote: "Still seeing courses, levels, and lessons? We're updating names across Brilliant: courses are now topics, levels are units, and lessons are concepts"
- **Brilliant Logic course (the course before it in Logical Reasoning): topics**
  - Source: Practice Logic | Brilliant. https://brilliant.org/courses/logic-deduction/
  - Quote: "Logical Operators * Quantifiers * Order Logic * Deduction * Set Relations"

My reading: Brilliant puts Digital Circuits in three paths, which tells us who it is for: people learning how technology works
(Technology), people sharpening reasoning (Logical Reasoning, after Truth and Lies) and people studying science (Science, straight
after Circuits). The logic course before it teaches operators and deduction, so the *reasoning* side (if, only if, not) is Brilliant's;
for Dan the electrical side (switches, relays, contacts) is the better start. Brilliant now calls courses topics, levels units and
lessons concepts; the notes keep the old words because the course page still shows them. The size is 32 lessons in 7 levels, four times
Dan's eight.

## 2. Other courses' order

### 2.1 All About Circuits, Volume IV (Digital)

- **AAC Volume IV opening line: two states, the backbone of computers**
  - Source: Digital Circuits - Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital
  - Quote: "Digital circuits have only two states: on and off, also referred to as 1 and 0. This is opposed to analog circuits, which support a continuous range of values. Digital circuits and the associated mathematics of Boolean algebra are the backbones of smartphones, computers, Wi-Fi, and the Internet"
- **AAC Volume IV has 17 chapters, listed in order** (SECONDARY: a catalogue entry listing the All About Circuits book, not the book)
  - Source: ATE Central - All About Circuits - Volume 4: Digital Circuits. https://atecentral.net/r8151/all_about_circuits_-_volume_4_digital
  - Quote: "This book covers digital circuits and includes 17 chapters: Numeration Systems, Binary Arithmetic, Logic Gates, Switches, Electromecahnical Relays, Ladder Logic, Boolean Algebra, Karnaugh Mapping, Combinational Logic Functions, Multivibrators, Sequential Circuits, Shift Registers, Digital-Analog Conversion, Digital Communication, Digital Storage (Memory), Principles of Digital Computing, and Contributor List"
- **AAC Binary Arithmetic chapter pages (negative numbers, subtraction, overflow)**
  - Source: Digital Circuits - Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital
  - Quote: "2 Binary Arithmetic Pages * Numbers versus Numeration * Binary Addition * Negative Binary Numbers * Binary Subtraction * Binary Overflow * Bit Grouping"
- **AAC Logic Gates chapter pages (gate universality, voltage levels)**
  - Source: Digital Circuits - Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital
  - Quote: "3 Logic Gates Pages * Digital Signals and Gates * The NOT Gate * The “Buffer” Gate * Multiple-input Gates * TTL NAND and AND gates * TTL NOR and OR gates * CMOS Gate Circuitry * Special-output Gates * Gate Universality * Logic Signal Voltage Levels * DIP Gate Packaging"
- **AAC Ladder Logic chapter pages (digital logic functions, permissive and interlock circuits, motor control, fail-safe)**
  - Source: Digital Circuits - Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital
  - Quote: "6 Ladder Logic Pages * “Ladder” Diagrams * Digital Logic Functions * Permissive and Interlock Circuits * Motor Control Circuits * Fail-safe Design * Programmable Logic Controllers (PLC"
- **AAC Boolean Algebra chapter pages**
  - Source: Digital Circuits - Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital
  - Quote: "7 Boolean Algebra Pages * Introduction to Boolean Algebra * Boolean Arithmetic * Boolean Algebraic Identities * Boolean Algebraic Properties * Boolean Rules for Simplification * Circuit Simplification Examples * The Exclusive-OR Function: The XOR Gate * DeMorgan’s Theorems * Converting Truth Tables into Boolean Expressions"
- **AAC Karnaugh Mapping chapter pages**
  - Source: Digital Circuits - Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital
  - Quote: "8 Karnaugh Mapping Pages * Introduction to Karnaugh Mapping * Venn Diagrams and Sets * Boolean Relationships on Venn Diagrams * Making a Venn Diagram Look Like a Karnaugh Map * Karnaugh Maps, Truth Tables, and Boolean Expressions * Logic Simplification With Karnaugh Maps * Larger 4-variable Karnaugh Maps * Minterm vs Maxterm Solution * Sum and Product Notation * Don’t Care Cells in the Karnaugh Map * Larger 5 & 6-variable Karnaugh Maps"
- **AAC Combinational Logic Functions and Multivibrators chapter pages**
  - Source: Digital Circuits - Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital
  - Quote: "9 Combinational Logic Functions Pages * Introduction to Combinational Logic Functions * Half-Adder * Full-Adder * Decoder * Encoder * Demultiplexers * Multiplexers * Using Multiple Combinational Circuits * 10 Multivibrators Pages * Digital Logic With Feedback * The S-R Latch * The Gated S-R Latch * The D Latch * Edge-triggered Latches: Flip-Flops * The J-K Flip-Flop * Asynchronous Flip-Flop Inputs * Monostable Multivibrators"
- **AAC Sequential Circuits, Shift Registers and Digital-Analog Conversion pages**
  - Source: Digital Circuits - Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital
  - Quote: "11 Sequential Circuits Pages * Binary Count Sequence * Asynchronous Counters * Synchronous Counters * Counter Modulus * Finite State Machines * 12 Shift Registers Pages * Introduction to Shift Registers * Shift Registers: Serial-in, Serial-out * Shift Registers: Parallel-in, Serial-out (PISO) Conversion * Shift Registers: Serial-in, Parallel-out (SIPO) Conversion * Universal Shift Registers: Parallel-in, Parallel-out * Ring Counters * 13 Digital-Analog Conversion Pages * Introduction to Digital-Analog Conversion * The R/2nR DAC: Binary-Weighted-Input Digital-to-Analog Converter * The R/2R DAC (Digital-to-Analog Converter) * Flash ADC * Digital Ramp ADC * Successive Approximation ADC * Tracking ADC * Slope (integrating) ADC * Delta-Sigma ADC * Practical Considerations of ADC Circuits"

My reading of the order: numbers first (1, 2), then gates (3), then switches and relays and ladder logic (4 to 6), then Boolean
algebra and Karnaugh maps (7, 8), then combinational functions such as adders (9), then multivibrators, counters, registers, conversion,
storage and computing. It is the only source here that starts from *relay logic* and puts ladder logic before Boolean algebra, which is
the way an electrician already thinks. The chapter titles come from a catalogue entry (SECONDARY); the page lists come from the book itself.

### 2.2 Nand2Tetris

- **Nand2Tetris: 12 projects in two parts; Project 1 Boolean Logic, 2 Boolean Arithmetic, 3 Memory**
  - Source: Projects | nand2tetris. https://www.nand2tetris.org/course
  - Quote: "The complete Nand to Tetris journey spans 12 projects, divided into two parts. Each project consists of project guidelines and lecture slides. Some projects link to book chapters, mostly from the book's 1st edition. Part I: Hardware Project 1: Boolean Logic Project 01 Project 3: Memory"
- **Nand2Tetris Project 1: build every gate from primitive Nand**
  - Source: Project 01 | nand2tetris. https://www.nand2tetris.org/project01
  - Quote: "Build all the logic gates described in Chapter 1 (see list below), yielding a basic chip-set. The only building blocks that you can use in this project are primitive Nand gates and the composite gates that you will gradually build on top of them"
- **Nand2Tetris Project 2: half adder, full adder, 16-bit adder, then the ALU**
  - Source: Project 02 | nand2tetris. https://www.nand2tetris.org/project02
  - Quote: "The centerpiece of the computer's architecture is the CPU, or Central Processing Unit, and the centerpiece of the CPU is the ALU, or Arithmetic-Logic Unit."
- **Nand2Tetris Project 3: storing bits with gate logic, then addressing**
  - Source: Project 03 | nand2tetris. https://www.nand2tetris.org/project03
  - Quote: "The computer's main memory, also called Random Access Memory, or RAM, is an addressable sequence of n-bit registers, each designed to hold an n-bit value."

My reading: it starts from one gate, NAND, and builds every other gate from it (project 1), then adders and the ALU (2), then
memory (3). This is the cleanest argument for teaching NAND-only design: everything else can be built from it. It is a computer-science course
(it goes on to assemblers and compilers), so only projects 1 to 3 matter here. It assumes the learner can download its tools and use a
hardware simulator, so it is not a model for the pace; the CACM description of the course was not readable in the window (**UNCONFIRMED**).

### 2.3 Pearson BTEC Level 3 (National and International)

- **Pearson BTEC L3 National: B1 gate types, symbols, truth tables, logic families**
  - Source: Specification-Pearson BTEC Level 3 National Diploma in Engineering. https://qualifications.pearson.com/content/dam/pdf/BTEC-Nationals/Engineering/2016/specification-and-sample-assessments/spec-btec-nat-eng-dip.pdf
  - Quote: "Types of logic gate: AND, OR, NOT, NAND, NOR, XOR. • Gate symbols, British Standard (BS), International Electrotechnical Commission (IEC), American National Standards Institute (ANSI) or other relevant international equivalents. • Truth tables for standard logic gates. • Types of logic family: o transistor-transistor logic (TTL) o complementary metal oxide semiconductor (CMOS). • Characteristics of logic families: supply voltage, input and output operating voltages, input and output impedance, propagation delay, power"
- **Pearson BTEC L3 National: B2 combinational logic, Karnaugh maps for at least three inputs, De Morgan**
  - Source: Specification-Pearson BTEC Level 3 National Diploma in Engineering. https://qualifications.pearson.com/content/dam/pdf/BTEC-Nationals/Engineering/2016/specification-and-sample-assessments/spec-btec-nat-eng-dip.pdf
  - Quote: "minimisation of combinational logic circuits containing at least three inputs and five gates: o Karnaugh maps for minimisation circuits with at least three inputs o De Morgan’s theorem"
- **Pearson BTEC L3 National: B3 sequential logic (flip-flops, three-stage counters and register)**
  - Source: Specification-Pearson BTEC Level 3 National Diploma in Engineering. https://qualifications.pearson.com/content/dam/pdf/BTEC-Nationals/Engineering/2016/specification-and-sample-assessments/spec-btec-nat-eng-dip.pdf
  - Quote: "Bi-stable devices (flip-flops), including R-S, D type including clocked D type and JK including master-slave JK. • Types of sequential logic circuit, including: o three-stage asynchronous counter o three-stage synchronous counter o three-stage shift register"
- **Pearson BTEC L3 International unit 19: hierarchical design, a 4-bit adder from full adders from half adders**
  - Source: Pearson BTEC International Level 3 in Engineering. http://qualifications.pearson.com/content/dam/pdf/btec-international-level-3/engineering/specification-and-sample-assessments/btecint-eng-specification.pdf
  - Quote: "hierarchical design, e.g. 4-bit adder made from 4 full-adder units each being combinations of half adder units made from discrete gates, 4-bit shift register using a mixture of discrete gates and flip-flops"
- **Pearson BTEC International L3 delivery guide: teach the six gate types and truth tables first**
  - Source: Unit 19: Electronic Devices and Circuits. https://qualifications.pearson.com/content/dam/pdf/btec-international-level-3/engineering/teaching-and-learning-materials/btec-int-l3-engineering-delivery-guide-unit-19.pdf
  - Quote: "Initially, you should introduce learners to the six main types of logic gates that form the building blocks of logic circuits. For each of these, you should give learners the opportunity to develop their understanding of the relevant truth tables for each type of gate"
- **Delivery guide: then logic families (TTL, CMOS), then Boolean algebra, then minimising with Karnaugh maps and De Morgan**
  - Source: Unit 19: Electronic Devices and Circuits. https://qualifications.pearson.com/content/dam/pdf/btec-international-level-3/engineering/teaching-and-learning-materials/btec-int-l3-engineering-delivery-guide-unit-19.pdf
  - Quote: "You could then progress to explain to learners the methods that can be applied to minimise combinational logic gates, with reference to both Karnaugh maps and De Morgan’s theorem"
- **Delivery guide: sequential logic comes last (flip-flops, counters, shift registers), built on a prototyping board**
  - Source: Unit 19: Electronic Devices and Circuits. https://qualifications.pearson.com/content/dam/pdf/btec-international-level-3/engineering/teaching-and-learning-materials/btec-int-l3-engineering-delivery-guide-unit-19.pdf
  - Quote: "This knowledge should then be expanded upon by introducing learners to a range of sequential logic circuits, including flip-flops, counter circuits and shift registers"
- **Pearson BTEC L3 unit 23: digital and analogue systems end with ADC types, including dual slope in a digital multimeter**
  - Source: Specification - Pearson BTEC Level 3 National Extended Diploma in Engineering. https://qualifications.pearson.com/content/dam/pdf/BTEC-Nationals/Engineering/2016/specification-and-sample-assessments/spec-btec-nat-eng-extdip.pdf
  - Quote: "dual slope, e.g. digital multimeter o successive approximation (trial and fit method) o flash ADC o commercial (integrated circuit) ADCs"

My reading: the same order as All About Circuits, in the order a college teaches it: the six gates with symbols and truth tables;
then logic families (TTL, CMOS); then Boolean algebra, sum of products and truth tables; then minimising with Karnaugh maps and De Morgan;
then flip-flops, counters and shift registers, built on a prototyping board. Requirements are small: minimisation of circuits with at
least three inputs and five gates, flip-flops (R-S, D, JK), and three-stage counters and registers. This is the best public line on what
a level 3 course expects, and it matches Dan's level. The International unit's hierarchical-design example (a 4-bit adder from full
adders from half adders) is the natural end of lesson 6. Unit 23 lists the converter types, with dual slope as in a digital multimeter.

### 2.4 Pearson Higher National units (HNC level)

- **Pearson HN Unit 20 Digital Principles: combinational logic, majority voting, binary and hex, range of n-bit numbers** (SECONDARY: a college's copy of the Pearson specification)
  - Source: Unit 20 Digital Principles. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-20-Digital-Principles.pdf
  - Quote: "Circuits built from AND, OR, NAND, NOR, XOR gates to achieve logic functions, e.g. majority voting, simple logical controls, adders _Number systems, and binary arithmetic:_ Binary, Decimal, Hexadecimal number representation, converting between, applications and relative advantages. Addition and subtraction in binary, range of _n_ -bit numbers"
- **Pearson HN Unit 20: the unit is about analysing with truth tables, Boolean algebra, Karnaugh maps and timing diagrams** (SECONDARY: a college's copy of the Pearson specification)
  - Source: Unit 20 Digital Principles. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-20-Digital-Principles.pdf
  - Quote: "The techniques by which such circuits are analysed, introduced and applied, including Truth Tables, Boolean Algebra, Karnaugh Maps, and Timing Diagrams"
- **Pearson HN Unit 20: analysis of logic circuits with De Morgan and Karnaugh maps** (SECONDARY: a college's copy of the Pearson specification)
  - Source: Unit 20 Digital Principles. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-20-Digital-Principles.pdf
  - Quote: "Truth Tables, Boolean Algebra, de Morgan’s theorem, Karnaugh Maps Simplification and optimisation of circuits using these techniques"
- **Pearson HN Unit 20: subsystems built from adders (half, full, n-bit), multiplexers, counters, shift registers, parts of the ALU** (SECONDARY: a college's copy of the Pearson specification)
  - Source: Unit 20 Digital Principles. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-20-Digital-Principles.pdf
  - Quote: "Examples to be drawn from adders (half, full, _n-_ bit), multiplexers and demultiplexers, coders and decoders, counters applied as timers, shift registers applied to serial data transmission, elements of the ALU (Arithmetic Logic Unit"
- **Pearson HN Unit 20 outcomes: analyse combinational circuits, sequential circuits, the technologies, and subsystems** (SECONDARY: a college's copy of the Pearson specification)
  - Source: Unit 20 Digital Principles. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-20-Digital-Principles.pdf
  - Quote: "Explain and analyse simple combinational logic circuits. 2. Explain and analyse simple sequential logic circuits. 3. Describe and evaluate the technologies used to implement digital electronic circuits. 4. Describe and analyse a range of digital subsystems"
- **Pearson HN Unit 20: sequential logic (SR latch from NAND or NOR, D and JK, shift registers and counters, timing diagrams)** (SECONDARY: a college's copy of the Pearson specification)
  - Source: Unit 20 Digital Principles. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-20-Digital-Principles.pdf
  - Quote: "SR latch built from NAND or NOR gates Clocked and edge-triggered bistables, D and JK types Simple sequential circuits, including shift registers and counters Timing Diagrams"
- **Pearson HN Unit 4067 Digital Devices and Systems: combinational design limited to up to 4 inputs** (SECONDARY: a training provider's copy of the Pearson unit)
  - Source: Unit 4067: Digital Devices and Systems. https://unicourse.org/wp-content/uploads/2024/07/Digital-Devices-and-Systems.pdf
  - Quote: "Combinational logic circuits involving up to 4 inputs and a maximum of 10 gates before minimisation Optimisation of combinational logic circuits"
- **Pearson HN Unit 4067: sequential circuits up to and including 4 bits, state diagrams** (SECONDARY: a training provider's copy of the Pearson unit)
  - Source: Unit 4067: Digital Devices and Systems. https://unicourse.org/wp-content/uploads/2024/07/Digital-Devices-and-Systems.pdf
  - Quote: "Suitable sequential circuits built from D or JK flip-flops to include shift registers, synchronous counters, and sequence generators (up to and including 4 bits"
- **Pearson HN Unit 19 Electrical and Electronic Principles LO4: digital concepts built from switches or relays** (SECONDARY: a college's copy of the Pearson specification)
  - Source: BTEC HNCD Engineering. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-19-Electrical-and-Electronic-Principles.pdf
  - Quote: "Logic circuits implemented with switches or relays Use of voltages to represent logic 0 and 1, binary counting Logic Gates (AND, OR, NAND, NOR) to create simple combinational logic functions ### Truth Tables"
- **Pearson HN Unit 19 (electrical and electronic principles): the digital part is a short end section, logic values and simple gate circuits** (SECONDARY: a college's copy of the Pearson specification)
  - Source: BTEC HNCD Engineering. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-19-Electrical-and-Electronic-Principles.pdf
  - Quote: "Under digital electronics, voltages are applied as logic values, and simple circuits made from logic gates are considered"

My reading: the HN unit is the same ladder again, a level higher: majority voting named as an example circuit, binary and hex,
range of n-bit numbers, truth tables, Boolean algebra, de Morgan, K-maps; then SR latch from NAND or NOR, clocked and edge-triggered D
and JK, shift registers, counters, timing diagrams; then adders, multiplexers, decoders, counters as timers and parts of the ALU.
The Digital Devices and Systems unit caps combinational design at four inputs and ten gates before minimisation, which is a sensible
limit for a K-map lesson, and caps sequential circuits at four bits. Unit 19 (Electrical and Electronic Principles) shows how small the
digital part is when it is one of several topics: logic values, binary counting, and simple gate circuits. Dan will meet more
at the next level; this course should leave him ahead of that unit, not at it. The HN pages are college copies of Pearson's text
(SECONDARY).

### 2.5 Chip makers: TI (and Nexperia, not reachable)

- **TI SN74HC00 data sheet: a gate is a Boolean function, and its listed applications include an S-R latch**
  - Source: SNx4HC00 Quadruple 2-Input NAND Gates datasheet (Rev. H). https://www.ti.com/lit/ds/symlink/sn74hc00.pdf
  - Quote: "This device contains four independent 2-input NAND Gates. Each gate performs the Boolean function Y = A ● B in positive logic"
- **TI SN74HC00 data sheet applications: alarm and tamper detect, S-R latch**
  - Source: SNx4HC00 Quadruple 2-Input NAND Gates datasheet (Rev. H). https://www.ti.com/lit/ds/symlink/sn74hc00.pdf
  - Quote: "Alarm / tamper detect circuit • S-R latch"
- **TI: a logic family is set by electrical characteristics, not by which functions it offers**
  - Source: SSZTC76 Technical article | TI.com. https://www.ti.com/document-viewer/lit/html/SSZTC76
  - Quote: "A logic family is a group of unique logic devices that operate on a particular technology. For example, the HC family comprises many parts, including negative-AND (NAND) ( SN74HC00 ) gates. You can find NAND gates in practically every logic family we make. For a couple of examples, take a look at the LV family ( SN74LV00A ) and the AUC family ( SN74AUC00 ). What makes a family unique is not the list of available functions but their electrical characteristics"

My reading: a real data sheet shows a gate as a Boolean function with a part number, and lists an S-R latch as an application of
the same four NAND gates. A logic family is a set of electrical characteristics (supply voltage, speed, drive), not a set of
functions: the same NAND appears in every family. That is enough for one paragraph in lesson 2 and no more. Nexperia's pages did not
come back in the window (**UNCONFIRMED**), so nothing is claimed from them.

### 2.6 Symbols: IEC 60617, IEEE 91 and the bubble

- **IEC 60617: every gate is one rectangle and the label inside names the function (&, ≥1, =1, =, 1)** (SECONDARY: a teaching site, not the standard)
  - Source: Logic Gate Symbols Chart: ANSI, IEC and Truth Tables. https://logicgates.org/logic-gate-symbols
  - Quote: "In IEC 60617 every gate is the same rectangle, so the label inside carries the whole function. Most labels are a count of how many inputs must be 1 for the output to be 1 (≥1, =1, 2k+1); & means every input, and = means all inputs are equal. A handful of short labels covers every gate"
- **IEC labels: & is AND, ≥1 is OR, =1 exclusive OR, = identity (XNOR), 1 buffer** (SECONDARY: a teaching site, not the standard)
  - Source: Logic Gate Symbols Chart: ANSI, IEC and Truth Tables. https://logicgates.org/logic-gate-symbols
  - Quote: "Most labels are a count of how many inputs must be 1 for the output to be 1 (≥1, =1, 2k+1); & means every input, and = means all inputs are equal"
- **The distinctive shapes are defined in ANSI/IEEE Std 91-1984; the rectangles are IEC 60617** (SECONDARY: a teaching site, not the standard)
  - Source: Logic Gate Symbols Chart: ANSI, IEC and Truth Tables. https://logicgates.org/logic-gate-symbols
  - Quote: "The distinctive shapes are often called the ANSI, IEEE or American symbols; they are defined in ANSI/IEEE Std 91-1984. The rectangles are the IEC 60617 symbols, often called the European symbols"
- **IEC 60617-12 adopted as BS EN 60617-12:1999 in the UK** (SECONDARY: an encyclopedia summary of the standard, not the standard)
  - Source: Logic gate - Wikipedia. https://en.wikipedia.org/wiki/Electronic_logic_gate
  - Quote: "EN 60617-12:1999 in the United Kingdom"
- **Wikipedia: the rectangular IEC set shows every gate as a rectangle; IEC does not prohibit the distinctive shapes** (SECONDARY: an encyclopedia summary of the standard, not the standard)
  - Source: Logic gate - Wikipedia. https://en.wikipedia.org/wiki/Electronic_logic_gate
  - Quote: "IEC 617-12 and its renumbered successor IEC 60617-12 do not explicitly show the \"distinctive shape\" symbols, but do not prohibit them"
- **Wikipedia: the two symbol sets in common use, both defined in ANSI/IEEE Std 91-1984** (SECONDARY: an encyclopedia summary of the standard, not the standard)
  - Source: Logic gate - Wikipedia. https://en.wikipedia.org/wiki/Electronic_logic_gate
  - Quote: "There are two sets of symbols for elementary logic gates in common use, both defined in ANSI / IEEE Std 91-1984 and its supplement ANSI/IEEE Std 91a-1991"
- **The bubble means invert: on an output it negates the gate; on an input the pin is active low** (SECONDARY: a teaching site, not the standard)
  - Source: Logic Gate Symbols Chart: ANSI, IEC and Truth Tables. https://logicgates.org/logic-gate-symbols
  - Quote: "One convention carries most of the meaning on a schematic: a small circle means invert. * On the output , it negates the gate. AND becomes NAND , OR becomes NOR , and the NOT triangle is really just a buffer with a bubble. * On an input , it means that pin is active low: the signal is inverted before the gate sees it. An AND with both inputs bubbled behaves as a NOR, which is De Morgan's law drawn rather than written. * On a clock pin of a flip-flop , a bubble in front of the edge triangle means the part triggers on the falling edge rather than the rising one. This is why experienced engineers redraw gates with bubbles moved around: pushing bubbles through a gate swaps AND for OR and often makes a schematic read more directly"

My reading: two symbol sets are in use. The distinctive shapes (the curved AND, OR, NAND shapes) are defined in ANSI/IEEE Std 91;
the rectangular set (with "&" and "≥1" labels) is IEC 60617-12, adopted in the UK as BS EN 60617-12:1999. The IEC standard does not
forbid the distinctive shapes. The UK Pearson spec asks learners to know BS, IEC and ANSI gate symbols. So teach the distinctive shapes
for drawing and the rectangular labels for reading, and say plainly which standard each comes from. The text of IEC 60617 and IEEE 91
themselves is behind a paywall and was not read (**UNCONFIRMED**); every symbol statement here is SECONDARY (logicgates.org, Wikipedia).

### 2.7 The transistor as a switch (for lesson 1)

- **LibreTexts: a BJT in cutoff has no base current, so no collector current; in saturation it completes the circuit like a switch**
  - Source: 4.7: BJT Switching and Driver Applications - Engineering LibreTexts. https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Semiconductor_Devices_-_Theory_and_Application_(Fiore)/04:_Bipolar_Junction_Transistors_(BJTs)/4.7:_BJT_Switching_and_Driver_Applications
  - Quote: "If the logic input voltage is zero, there will be no base current. This means that there will be no collector current and therefore the LED will be off. At this point the BJT is in cutoff. In contrast, when the logic level goes high, all of the logic voltage drops across \(R_B\), with the exception of \(V_{BE}\). This creates \(I_B\). If properly designed, this current will be sufficient to put the BJT into saturation. The BJT acts as a switch, completing the circuit between the DC supply, the LED and the current limiting resistor, \(R_C"
- **Analog Devices wiki: in cutoff a BJT is like an open switch; in saturation like a closed switch**
  - Source: Activity: BJT device as a switch [Analog Devices Wiki]. https://wiki.analog.com/university/courses/eps/bjt-switch
  - Quote: "V CE = V CC and I C = 0 A This state is similar to an open switch"
- **Analog Devices wiki: saturated, V CE near 0 and a closed switch**
  - Source: Activity: BJT device as a switch [Analog Devices Wiki]. https://wiki.analog.com/university/courses/eps/bjt-switch
  - Quote: "V CE ˜ 0V and I Csat = V CC /R C This state is similar to a closed switch connecting the bottom of R C to ground"
- **AAC: a transistor works as a switch when biased in saturation and cut-off**
  - Source: The Bipolar Junction Transistor (BJT) as a Switch | Bipolar Junction Transistors | Electronics Textbook. https://www.allaboutcircuits.com/TEXTBOOK/semiconductors/chpt-4/transistor-switch-bjt
  - Quote: "The transistor can be used as a switch if biased in the saturation and cut-off regions. This allows current to flow (or not) in other parts of a circuit"
- **OpenStax University Physics Vol 3: in digital circuits a transistor behaves like an on-off switch, holding ones and zeroes**
  - Source: 9.7 Semiconductor Devices - University Physics Volume 3 | OpenStax. https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices
  - Quote: "An analog signal varies continuously, whereas a digital signal switches between two fixed voltage values, such as plus 1 volt and zero volts. In digital circuits like those found in computers, a transistor behaves like an on-off switch. The transistor is either on, meaning the valve is completely open, or it is off, meaning the valve is completely closed. Integrated circuits contain vast collections of transistors on a single piece of silicon. They are designed to handle digital signals that represent ones and zeroes, which is also known as binary code"
- **UMass: a BJT is off in cutoff and fully on in saturation**
  - Source: Chapter 5. Transistors – Applied Electrical Engineering Fundamentals. https://openbooks.library.umass.edu/funee/part/5-0/
  - Quote: "saturation mode_ in which the transistor is fully-on. In this mode, current flows freely between the collector and the emitter, and the voltage drop between the collector and emitter is nearly zero"

My reading: three independent sources say the same thing: a BJT in cutoff is an open switch (no base current, no collector
current), and in saturation is a closed switch (a small voltage across it). OpenStax has no digital electronics book; its one line
(University Physics Vol. 3, section 9.7) says a transistor in a digital circuit behaves as an on-off switch. Dan already has this from
the built Electronics course (lesson 4), so lesson 1 recalls it in one step and does not teach it again.

## 3. What a marine or naval electrical technician uses

### 3.1 Current public standards (Skills England)

- **Engineering technician ST0457: products and systems may be mechanical, electrical, electronic, electromechanical and fluid power**
  - Source: Engineering technician / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0457
  - Quote: "Engineered and manufactured products and systems that Engineering Technicians work on could involve mechanical, electrical, electronic, electromechanical and fluid power components/systems"
- **ST0457 core knowledge: general engineering mathematical and scientific principles, symbols and calculations**
  - Source: Engineering technician / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0457
  - Quote: "understanding of general engineering/manufacturing mathematical and scientific principles, methods, techniques, graphical expressions, symbols formulae and calculations used by engineering technicians"
- **ST0457: the Maritime Electrical Fitter option was retired on 25 April 2025**
  - Source: Engineering technician / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0457
  - Quote: "5. Maritime Electrical Fitter - retired 25th April 2025"
- **Maritime mechanical and electrical mechanic ST0276 (Level 2, current): testing, fault diagnosis and maintenance on ships and submarines**
  - Source: Maritime mechanical and electrical mechanic / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0276-v1-1
  - Quote: "Undertaking the testing, fault diagnosis and maintenance of electrical, mechanical and fluid power equipment on ships and submarines"
- **ST0276 occupational profile: electronic equipment including programmable logic controllers, power generation and distribution**
  - Source: Maritime mechanical and electrical mechanic / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0276-v1-1
  - Quote: "This can include propulsion machinery, weapons, sensors, reactors and auxiliary systems (such as water, air conditioning, electronic equipment including programmable logic controllers, power generation and distribution"
- **ST0276 knowledge line: electrical, mechanical, pneumatic and fluid power technology and principles**
  - Source: Maritime mechanical and electrical mechanic / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0276-v1-1
  - Quote: "2. Electrical, mechanical, pneumatic and fluid power engineering technology and principles"
- **Occupational map: the mechanic role is employed in the Royal Navy and Merchant Navy**
  - Source: Maritime mechanical and electrical mechanic. https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC0276
  - Quote: "Maritime mechanical and electrical mechanic are employed in the Royal Navy and Merchant Navy"
- **Maintenance and operations engineering technician ST0154: seven roles including electrical technician and control and instrumentation technician**
  - Source: END-POINT ASSESSMENT PLAN. https://skillsengland.education.gov.uk/media/plaplyns/st0154-maintenance-and-operations-engineering-technician-level-3-ap-for-publication-17112025.pdf
  - Quote: "Maintenance and operations engineering technician covers 7 roles: electrical technician, mechanical technician, control and instrumentation technician, wind turbine technician, electrical system and process control technician, electromechanical technician, and plant operations technician"
- **ST0154 electrical technician specific skill: diagnose and determine the cause of faults in electrical plant**
  - Source: END-POINT ASSESSMENT PLAN. https://skillsengland.education.gov.uk/media/plaplyns/st0154-maintenance-and-operations-engineering-technician-level-3-ap-for-publication-17112025.pdf
  - Quote: "Diagnose and determine the cause of faults in electrical plant and equipment"
- **Engineering maintenance technician (single discipline) ST1426: electrical option focuses on motors, power supplies and distribution**
  - Source: Engineering maintenance technician - single discipline - Electrical engineering maintenance technician / Skills England. https://skillsengland.education.gov.uk/occupations/OCC1426B-v1-0
  - Quote: "Electrical engineering maintenance technicians' work focuses on electrical aspects of plant, equipment and systems. For example, motors, single-phase and three-phase, power supplies, and low voltage or high-voltage electrical distribution"
- **ST1426: programmable logic controllers sit with the control and instrumentation option**
  - Source: Engineering maintenance technician - single discipline - Electrical engineering maintenance technician / Skills England. https://skillsengland.education.gov.uk/occupations/OCC1426B-v1-0
  - Quote: "Control and instrumentation engineering maintenance technicians' work focuses on the control and instrumentation aspects of plant, equipment and systems. For example, programmable logic controllers, flow meters, heat exchangers and safety controls"

My reading: no standard names "digital circuits" as a topic. What they name is the general base: "mathematical and scientific
principles" (ST0457), "electrical, mechanical, pneumatic and fluid power engineering technology and principles" (ST0276), and fault
diagnosis on electrical plant (ST0154), with programmable logic controllers named once, as an example of electronic equipment on ships and
submarines. ST0276 (Level 2) is the one that names "ships and submarines" and the Royal Navy. The Maritime Electrical Fitter option of
ST0457 retired on 25 April 2025 and is replaced by ST1403, which that page names; I did not reach the ST1403 page, so its content is
**UNCONFIRMED**. The single-discipline maintenance standard (ST1426) puts PLCs with the control and instrumentation option, not the
electrical one; that is a boundary: PLCs are a one-line example here, not a topic. No "naval engineering technician" standard page was reached
(**UNCONFIRMED**). **A GUESS:** Dan has no Navy syllabus ahead, so I take these standards as the public floor for the electrical path.

### 3.2 The earlier standards (2015), now retired or replaced

- **The retired Maritime Electrical Fitter standard: electrical and data systems on vessels, including electronic equipment with PLCs**
  - Source: Apprenticeship Standard for: Maritime Electrical Fitter. https://dera.ioe.ac.uk/id/eprint/24083/1/MARITIME_DEFENCE_Maritime_Electrical_Fitter.pdf
  - Quote: "The Electrical Fitter utilises engineering drawings, data and documentation in order to undertake the manufacture, installation, testing, commissioning, fault diagnosis, maintenance, overhaul and removal of electrical and data systems on maritime vessels. This covers propulsion machinery, weapons, sensors, reactor and auxiliary systems (such as water, air conditioning, electronic equipment including programmable logic controllers, power generation and distribution"
- **The retired Maritime Electrical Fitter knowledge line: maritime electrical and electronic technology and principles**
  - Source: Apprenticeship Standard for: Maritime Electrical Fitter. https://dera.ioe.ac.uk/id/eprint/24083/1/MARITIME_DEFENCE_Maritime_Electrical_Fitter.pdf
  - Quote: "An understanding of maritime electrical/electronic engineering technology and principles applied in the design, equipment build, operation and maintenance of maritime vessels"
- **The earlier Royal Navy standard (2015): fault diagnosis on naval ships and submarines, electronic equipment with PLCs**
  - Source: Apprenticeship Standard for: Military (Royal Naval) Electrical / Mechanical Mechanic. https://dera.ioe.ac.uk/id/eprint/24078/1/MARITIME_DEFENCE_Military__Royal_Navy__Electrical_Mechanical_Mechanic.pdf
  - Quote: "The Electrical / Mechanical Mechanic role involves working from engineering drawings, data and documentation in order to undertake the testing, fault diagnosis and maintenance of electrical, mechanical and fluid power equipment on naval ships and submarines. This can include propulsion machinery, weapons, sensors, reactor and auxiliary systems (such as water, air conditioning, electronic equipment including programmable logic controllers, power generation and distribution"

My reading: the 2015 Royal Navy and Maritime Electrical Fitter wording is the closest public description of electrical work on ships and
submarines: testing, fault diagnosis and maintenance, electrical and data systems, "electronic equipment including programmable logic
controllers". Both are now historical (the Fitter retired 25 April 2025); I use them for the wording of the job, not as a current
requirement. The sentence says what the work includes; it does not say how the Navy or a boat does it, and nothing in the course should.

### 3.3 Marine electrician (Level 3, Skills England)

- **Skills England, Marine electrician (Level 3): installing PLC systems and monitoring marine batteries and charging**
  - Source: Marine electrician. https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC0808
  - Quote: "Install Programmable Logic Controller (PLC) systems and networking and other relevant systems in accordance with required specification and industry standards"
- **Marine electrician: understand alarm and monitoring systems, ac and dc distribution and power generation**
  - Source: Marine electrician. https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC0808
  - Quote: "They need to understand navigation systems, radar, radio and communications, helm control systems, alarm and monitoring systems, boat communication systems and interface protocols, including alternating current (ac) and direct currents (dc) distribution and loadings and power generation"
- **Marine electrician knowledge: operation principles of electrical and electronic systems; check, test and diagnose**
  - Source: Marine electrician. https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC0808
  - Quote: "K18: Operation principles of different electrical and electronic systems"

My reading: this is the civil marine (yachts and workboats) standard, so it is not the Navy, and I use it only as a second public
view of marine electrical work. It names installing PLC systems, alarm and monitoring systems, and the operating principles of
electrical and electronic systems. Nothing in it asks for gate-level design: it asks for reading, installing, testing and
diagnosing.

### 3.4 Merchant ship electro-technical officer (STCW A-III/6, UK MSN 1860)

- **STCW A-III/6 (electro-technical officer), knowledge: fundamentals of electronics and power electronics; fundamentals of automation**
  - Source: Guidelines for Qualifications for STCW Endorsements As Electro-Technical Officer on Vessels Powered by Main Propulsion Machinery of 750 kW/1000 HP or More. https://media.defense.gov/2017/Jul/14/2001777751/-1/-1/0/NVIC-23-14.PDF
  - Quote: "Knowledge of: Electro-technology and electrical machines theory Fundamentals of electronics and power electronics Electrical power distribution boards and electrical equipment Fundamentals of automation, automatic control systems and technology"
- **STCW A-III/6 also lists instrumentation, alarm and monitoring systems, electrical drives, electro-hydraulic and electro-pneumatic control**
  - Source: Guidelines for Qualifications for STCW Endorsements As Electro-Technical Officer on Vessels Powered by Main Propulsion Machinery of 750 kW/1000 HP or More. https://media.defense.gov/2017/Jul/14/2001777751/-1/-1/0/NVIC-23-14.PDF
  - Quote: "Instrumentation, alarm and monitoring systems Electrical drives Technology of electrical materials Electro-hydraulic and electro-pneumatic control systems"
- **UK MCA oral syllabus (ETO), operate computers and computer networks: main features of data processing**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Operate Computers and Computer Networks on Ships Have understanding of: Main features of data processing"
- **UK MCA oral syllabus for the ETO: fundamentals of electronics and power electronics and electrical drives (converters)**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Fundamentals of electronics and power electronics; o Electrical power distribution boards and electrical equipment; o Fundamentals of automation, automatic control systems; o Instrumentation , alarm and monitoring systems; o Electrical drives (including control unit and power modulator - converters (ac to dc, ac regulators, choppers or dc-dc converters, inverters, cycloconverters"
- **UK MCA oral syllabus (ETO): function and performance tests of monitoring systems, automatic control systems and protective devices**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Function and performance tests of the following;  Monitoring system;  Automatic control system;  Protective devices"

My reading: A-III/6 lists "fundamentals of electronics and power electronics", "fundamentals of automation", "instrumentation, alarm
and monitoring systems" and the main features of data processing, and the UK oral syllabus adds function and performance tests of
monitoring, automatic control and protective devices. This is the strongest public list of what an electrical officer at sea is
expected to *know*. Digital logic is not a separate line: it is the base under "electronics", "automation" and "computers". The US assessment
guideline (NVIC 23-14) also asks the candidate to interpret "logic diagrams", but that line was beyond the window and is not quoted
(**UNCONFIRMED**). **A GUESS:** reading a logic diagram and knowing how a majority vote or a latch behaves is the useful foundation;
instrumentation, alarms and control loops belong to the existing Instrumentation and control course.

## 4. Scope: the eight lessons

This is my proposal and is marked as a choice, not a finding. Each lesson names the quotes that support it. Where the supporting text was not seen, it is marked **UNCONFIRMED**.

### 4.1 Lesson 1: Switches as logic

- **Boolean addition is OR (parallel contacts); multiplication is AND (series); complement is NOT (normally closed)**
  - Source: Boolean Arithmetic | Boolean Algebra | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-7/boolean-arithmetic
  - Quote: "Boolean addition is equivalent to the _OR_ logic function, as well as parallel switch contacts. * Boolean multiplication is equivalent to the _AND_ logic function, as well as series switch contacts. * Boolean complementation is equivalent to the _NOT_ logic function, as well as _normally-closed_ relay contacts"
- **Ladder logic: parallel contacts are OR, series are AND, normally closed is NOT**
  - Source: Digital Logic Functions | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/digital-logic-functions/
  - Quote: "Parallel contacts are equivalent to an OR gate. * Series contacts are equivalent to an AND gate. * Normally-closed contacts are equivalent to a NOT gate (inverter"
- **A relay inverts a gate's output, a normally closed contact only an input**
  - Source: Digital Logic Functions | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/digital-logic-functions/
  - Quote: "A relay must be used to invert the _output_ of a logic gate function, while simple normally-closed switch contacts are sufficient to represent inverted gate"
- **Two-state signals: the transistor is either on or off, and chips hold vast numbers of transistors**
  - Source: 9.7 Semiconductor Devices - University Physics Volume 3 | OpenStax. https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices
  - Quote: "The transistor is either on, meaning the valve is completely open, or it is off, meaning the valve is completely closed"

Series contacts are AND, parallel contacts are OR, a normally closed contact is NOT; a relay can invert an output but a contact
inverts only an input. Dan already reads a ladder (built Motor control course) and has the transistor as a switch (built Electronics
course), so this lesson is the bridge: *the same wiring, now written as gates*. It follows the All About Circuits order (relays before algebra).
Everything here is a rewording of what he can already do with his hands, which is the point (**a choice**).

### 4.2 Lesson 2: Gates and truth tables


AND, OR, NOT, NAND, NOR, XOR; symbols (distinctive and rectangular); a truth table as the complete description of a gate;
predict, then play. Support is in 1.1 (Brilliant levels 1 and 3), 2.3 (Pearson B1) and 2.6 (symbols), and 2.5 (a real NAND
chip). The one idea per screen: the output is a function of the inputs, nothing more. **A choice:** truth tables of two and three
inputs only; four-input tables arrive in lesson 4 where they are needed.

### 4.3 Lesson 3: Boolean algebra and De Morgan

- **Boolean numbers are not binary numbers: 1 + 1 = 1 in Boolean**
  - Source: Introduction to Boolean Algebra | Boolean Algebra | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-7/introduction-boolean-algebra
  - Quote: "making possible such statements as 1 + 1 = 1, which would normally be considered absurd"
- **Boolean quantities are one bit; binary numbers are many bits in place-weighted form**
  - Source: Introduction to Boolean Algebra | Boolean Algebra | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-7/introduction-boolean-algebra
  - Quote: "It should be clearly understood that Boolean numbers are not the same as _binary_ numbers. Whereas Boolean numbers represent an entirely different system of mathematics from real numbers, binary is nothing more than an alternative notation for real numbers"
- **Simplification gives fewer components, so more reliability and lower cost**
  - Source: Boolean Rules for Simplification | Boolean Algebra | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-7/boolean-rules-for-simplification/
  - Quote: "If equivalent function may be achieved with fewer components, the result will be increased reliability and decreased cost of manufacture"
- **A worked simplification: five gates down to two, B(A + C)**
  - Source: Circuit Simplification Examples | Boolean Algebra | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-7/circuit-simplification-examples
  - Quote: "The final expression, B(A + C), is much simpler than the original, yet performs the same function"
- **Fewer gates means faster, less power, cheaper and more reliable**
  - Source: Circuit Simplification Examples | Boolean Algebra | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-7/circuit-simplification-examples
  - Quote: "Such component reduction results in higher operating speed (less delay time from input signal transition to output signal transition), less power consumption, less cost, and greater reliability"
- **Boolean simplification is a switch-contact idea too: fewest relay contacts**
  - Source: Circuit Simplification Examples | Boolean Algebra | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-7/circuit-simplification-examples
  - Quote: "simplest defined as requiring the fewest relay contacts to implement"
- **De Morgan, as the gate picture: inverting a gate's inputs swaps AND and OR**
  - Source: DeMorgan’s Theorems | Boolean Algebra | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-7/demorgans-theorems
  - Quote: "So, an OR gate with all inputs inverted (a Negative-OR gate) behaves the same as a NAND gate, and an AND gate with all inputs inverted (a Negative-AND gate) behaves the same as a NOR gate"
- **De Morgan equivalents: a NAND is an AND with a bubble on the output; a NOR is an OR with a bubble on the output**
  - Source: DeMorgan’s Rules. https://www.ewhansen.host.dartmouth.edu/engs31book/section-DeMorgan.html
  - Quote: "Thus, a NAND gate is an AND gate with a bubble on the output, and a NOR gate is an OR gate with a bubble on the output"

Boolean numbers are not binary numbers: one bit, 1 + 1 = 1, only values 0 and 1. Boolean addition is OR, multiplication is AND. A worked
simplification, five gates to two (B(A + C)), gives fewer parts, less delay, less power, less cost and more reliability; the same rule
reduces relay contacts. De Morgan's theorem as a picture: invert the inputs of an AND and you have a NOR. My reading: teach De Morgan by
*moving the bubble*, not by algebra first, and prove each step with a truth table the learner fills in. The statistics lesson already in
the app uses AND and OR for reliability, so the probability meaning of AND and OR is not taught here again.

### 4.4 Lesson 4: Design from a truth table, K-maps, NAND-only, a 2-out-of-3 majority vote

- **Truth tables, Boolean algebra and Karnaugh maps are three views of one function (AAC)**
  - Source: Karnaugh Maps, Truth Tables, and Boolean Expressions | Karnaugh Mapping | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-8/karnaugh-maps-truth-tables-boolean-expressions
  - Quote: "Karnaugh maps reduce logic functions more quickly and easily compared to Boolean algebra. By reduce we mean simplify, reducing the number of gates and inputs"
- **Boolean algebra is quicker for two or fewer variables, usable at three, tedious at four; K-maps work to six**
  - Source: Introduction to Karnaugh Mapping | Karnaugh Mapping | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-8/introduction-to-karnaugh-mapping
  - Quote: "Boolean simplification is actually faster than the Karnaugh map for a task involving two or fewer Boolean variables. It is still quite usable at three variables, but a bit slower. At four input variables, Boolean algebra becomes tedious"
- **K-maps work well for up to six variables; beyond that, software**
  - Source: Introduction to Karnaugh Mapping | Karnaugh Mapping | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-8/introduction-to-karnaugh-mapping
  - Quote: "Karnaugh maps work well for up to six input variables, are usable for up to eight variables. For more than six to eight variables, simplification should be by _CAD_ (computer automated design"
- **Lowest cost means fewest gates with fewest inputs per gate**
  - Source: Karnaugh Maps, Truth Tables, and Boolean Expressions | Karnaugh Mapping | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-8/karnaugh-maps-truth-tables-boolean-expressions
  - Quote: "We like to simplify logic to a lowest cost form to save costs by elimination of components. We define lowest cost as being the lowest number of gates with the lowest number of inputs per gate"
- **Majority circuit worked as a K-map; the jump in Gray order is where most mistakes are made**
  - Source: CSE 369 Lec3 - Karnaugh Maps. https://courses.cs.washington.edu/courses/cse369/24wi/lectures/03/CSE369-Wi24-03-Kmaps.pdf
  - Quote: "Note the jump when you go from input 011 to 100 ( most mistakes made here"
- **NAND and NOR are universal**
  - Source: Gate Universality | Logic Gates | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-3/gate-universality/
  - Quote: "NAND and NOR gates possess a special property: they are universal. That is, given enough gates, either type of gate is able to mimic the operation of any other gate type"
- **Dartmouth: NAND and NOR De Morgan equivalents enable a sum of products (the excerpt cuts off before saying NAND-only: UNCONFIRMED)**
  - Source: DeMorgan’s Rules. https://www.ewhansen.host.dartmouth.edu/engs31book/section-DeMorgan.html
  - Quote: "The DeMorgan equivalent representations of NAND and NOR enable a sum of products"

Method: read the truth table, write the sum of products, simplify, build; or draw the K-map. Boolean algebra is quicker up to two
variables, usable at three, tedious at four; K-maps are good up to six and need software past that. The majority circuit (output is 1 when
two or more of three inputs are 1) is a standard worked K-map, and the place where most mistakes are made is the jump in order (011 to 100).
Pearson names "majority voting" as the example. NAND and NOR are universal (any gate can be built from them). My reading: do this
lesson with three variables only, one K-map, one majority circuit, and show the NAND-only version by redrawing the same circuit. The Dartmouth
text says De Morgan's equivalents "enable a sum of products" but the excerpt cuts off before saying "NAND-only" (**UNCONFIRMED** from that
page); universality (s7) is confirmed on All About Circuits. The K-map rules in detail (Gray order, group sizes, wraparound) were seen only as
the one line above; the rest is **UNCONFIRMED** here and should be taken from the All About Circuits K-map chapter when the brief is written.

### 4.5 Lesson 5: Binary, hex, two's complement, BCD

- **Hexadecimal groups binary bits in fours because 2^4 = 16**
  - Source: Octal and Hexadecimal Numeration | Numeration Systems | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-1/octal-and-hexadecimal-numeration/
  - Quote: "With octal, the binary bits are grouped in three’s (because 2 3 = 8), and with hexadecimal, the binary bits are grouped in four’s (because 2 4 = 16"
- **Hex is popular because common bit groupings (8, 16, 32, 64) are multiples of four**
  - Source: Octal and Hexadecimal Numeration | Numeration Systems | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-1/octal-and-hexadecimal-numeration/
  - Quote: "hexadecimal notation is more popular, because binary bit groupings in digital equipment are commonly multiples of eight (8, 16, 32, 64, and 128 bit), which are also multiples of 4"
- **Subtraction by two's complement: add the negative**
  - Source: Negative Binary Numbers | Binary Arithmetic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-2/negative-binary-numbers
  - Quote: "With addition being easily accomplished, we can perform the operation of subtraction with the same technique simply by making one of the numbers negative. For example, the subtraction problem of 7 - 5"
- **Two's complement recipe: invert all bits, then add one**
  - Source: Negative Binary Numbers | Binary Arithmetic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-2/negative-binary-numbers
  - Quote: "simply invert all the bits of that number, changing all 1’s to 0’s and vice versa (to arrive at what is called the one’s complement) and then add one"
- **Two's complement: the leftmost bit has negative weight, so the 4-bit field runs from -8 to +7**
  - Source: Negative Binary Numbers | Binary Arithmetic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-2/negative-binary-numbers
  - Quote: "In this case, with the negative weight bit being the fourth bit (place value of negative eight), the two’s complement for any positive number will be whatever value is needed to add to negative eight to make that positive value’s negative equivalent"

Hex groups bits in fours because 2^4 = 16, and is common because bit groups are multiples of eight. Two's complement: the leftmost bit has a
negative weight; invert and add one; subtraction is adding a negative. **BCD:** no page in this research states what BCD is, so
the line in the scope is **UNCONFIRMED** (take it from the All About Circuits "Bit Grouping" page in the build, or leave BCD out).
Dan's Negative numbers and Powers and roots courses (briefs exist in the maths folder) carry the ideas of negative numbers and powers of two, so this lesson is about
*bit patterns*, not arithmetic.

### 4.6 Lesson 6: Adders and overflow

- **Half adder: the sum is an XOR and the carry is an AND**
  - Source: Half-Adder | Combinational Logic Functions | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-9/half-adder/
  - Quote: "The Σ column is our familiar XOR gate, while the C out column is the AND gate"
- **Full adder: three inputs (a, b and the carry in), built from half adders**
  - Source: Full-Adder | Combinational Logic Functions | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-9/full-adder/
  - Quote: "Our adder needs three inputs; a, b, and the carry from the previous sum, and we can use our two-input adder to build a three input adder"
- **Full adder carry: C1 OR (sum1 AND Cin)**
  - Source: Full-Adder | Combinational Logic Functions | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-9/full-adder/
  - Quote: "We will have a carry when C ₁ OR (Σ ₁ AND C in"
- **Overflow: the sum exceeds what the allotted bits can hold**
  - Source: Binary Overflow | Binary Arithmetic | Electronics Textbook. http://www.allaboutcircuits.com/textbook/digital/chpt-2/binary-overflow
  - Quote: "where the answer to an addition or subtraction problem exceeds the magnitude which can be represented with the allotted number of bits"
- **Overflow worked: 17 + 19 in six bits reads as -28, not +36**
  - Source: Binary Overflow | Binary Arithmetic | Electronics Textbook. http://www.allaboutcircuits.com/textbook/digital/chpt-2/binary-overflow
  - Quote: "The answer (100100 2 ), interpreted with the sixth bit as the -32 10 place, is actually equal to -28 10 , not +36 10 as we should get with +17 10 and +19 10 added together"

The half adder is an XOR (sum) and an AND (carry); the full adder takes three inputs (a, b, carry in) and is built from two half adders;
overflow happens when the answer does not fit the allotted bits, and 17 + 19 in six bits reads as -28. My reading: the overflow case is the
"surprise" step (see 6.2): predict the sum of 17 + 19, then see -28. It ends with a 4-bit adder from four full adders, as the Pearson International
unit does.

### 4.7 Lesson 7: Memory: SR latch, D latch, flip-flop, clock

- **Feedback makes memory: an OR gate with its output fed back latches at 1**
  - Source: Digital Logic With Feedback | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/digital-logic-with-feedback
  - Quote: "Since the output feeds back to one of the OR gate’s inputs, and we know that any 1 input to an OR gates makes the output 1, this circuit will “latch” in the 1 output state after any time that A is 1. When A is 0, the output could be either 0 or 1, _depending on the circuit’s prior state"
- **Any digital circuit with feedback is a multivibrator; a bistable holds one of two states**
  - Source: Digital Logic With Feedback | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/digital-logic-with-feedback
  - Quote: "Any digital circuit employing feedback is called a _multivibrator_ . The example we just explored with the OR gate was a very simple example of what is called a _bistable_ multivibrator. It is called “bistable” because it can hold stable in one of _two_ possible output states, either 0 or 1"
- **SR latch from two cross-fed NOR gates**
  - Source: The S-R Latch | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/s-r-latch
  - Quote: "To create an S-R latch, we can wire two NOR gates in such a way that the output of one feeds back to the input of another, and vice versa, like this"
- **SR latch states: set, reset, hold at 0 0, invalid at 1 1**
  - Source: The S-R Latch | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/s-r-latch
  - Quote: "making both the S and R inputs equal to 1 results in both Q and not-Q being 0. For this reason, having both S and R equal to 1 is called an invalid or illegal state for the S-R multivibrator. Otherwise, making S=1 and R=0 “sets” the multivibrator so that Q=1 and not-Q=0. Conversely, making R=1 and S=0 “resets” the multivibrator in the opposite state. When S and R are both equal to 0, the multivibrator’s outputs “latch” in their prior states"
- **The seal-in contact does what the SR latch does: start sets, stop resets (motor start/stop)**
  - Source: The S-R Latch | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/s-r-latch/
  - Quote: "A practical application of an S-R latch circuit might be for starting and stopping a motor, using normally-open, momentary pushbutton switch contacts for both _start_ (S) and _stop_ (R) switches, then energizing a motor contactor with either a CR ₁ or CR"
- **Seal-in contact: latches control relay after start is released; stop breaks the seal**
  - Source: The S-R Latch | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/s-r-latch/
  - Quote: "In the above motor start/stop circuit, the CR ₁ contact in parallel with the _start_ switch contact is referred to as a “seal-in” contact, because it “seals” or latches control relay CR ₁ in the energized state after the _start_ switch has been released. To break the “seal,” or to “unlatch” or “reset” the circuit, the _stop_ pushbutton is pressed, which de-energizes CR ₁ and restores the seal-in contact to its normally open status. Notice, however, that this circuit performs much the same function as the S-R latch"
- **Seal-in means the same as latch**
  - Source: Motor Control Circuits | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/motor-control-circuits/
  - Quote: "These parallel auxiliary contacts are sometimes referred to as _seal-in_ contacts, the word “seal” meaning essentially the same thing as the word _latch"
- **Gated latch: an enable input makes the latch ignore S and R when low**
  - Source: Circuit and Operation of a D Flip-Flop - Technical Articles. http://www.allaboutcircuits.com/technical-articles/circuit-and-operation-of-a-d-flip-flop
  - Quote: "With this addition, we now have a level-triggered latch—when E is low, the latch acts as though S and R are low. In other words, a logic-low on E places the latch in its retain-the-previous-output mode, regardless of the true state of the S and R inputs"
- **D latch: a gated SR latch with an inverter, so no invalid state; a 1-bit memory**
  - Source: The D Latch | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/d-latch
  - Quote: "The D latch is nothing more than a gated S-R latch with an inverter added to make R the complement (inverse) of S"
- **D latch use: a one-bit memory, written while enabled, held when not**
  - Source: The D Latch | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/d-latch
  - Quote: "An application for the D latch is a 1-bit memory circuit. You can “write” (store) a 0 or 1 bit in this latch circuit by making the enable input high (1) and setting D to whatever you want the stored bit to be. When the enable input is made low (0), the latch ignores the status of the D input and merrily holds the stored bit value"
- **Edge triggering turns a latch into a flip-flop; the enable becomes the clock**
  - Source: Edge-triggered Latches: Flip-Flops | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/edge-triggered-latches-flip-flops
  - Quote: "Whenever we enable a multivibrator circuit on the transitional edge of a square-wave enable signal, we call it a _flip-flop_ instead of a _latch_ . Consequently, and edge-triggered S-R circuit is more properly known as an S-R flip-flop, and an edge-triggered D circuit as a D flip-flop. The enable signal is renamed to be the _clock_ signal"
- **D flip-flop: the data input is sampled at the rising edge and passed to Q**
  - Source: Circuit and Operation of a D Flip-Flop - Technical Articles. http://www.allaboutcircuits.com/technical-articles/circuit-and-operation-of-a-d-flip-flop
  - Quote: "On the rising edges of the clock signal, the data input is sampled and passed to the Q output"
- **Eight D flip-flops on one clock make a byte register; with decoding, a memory bank**
  - Source: Circuit and Operation of a D Flip-Flop - Technical Articles. http://www.allaboutcircuits.com/technical-articles/circuit-and-operation-of-a-d-flip-flop
  - Quote: "Eight D flip-flops controlled by the rising or falling edge of the same clock signal can function as a one-byte (8-bit) register. When combined with decoding circuitry, a collection of one-byte registers functions as a memory bank"
- **Edge triggering: the clock transition makes the flip-flop respond for only a brief moment**
  - Source: Edge-triggered Latches: Flip-Flops | Multivibrators | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-10/edge-triggered-latches-flip-flops
  - Quote: "One method of enabling a multivibrator circuit is called _edge triggering_ , where the circuit’s data inputs have control only during the time that the enable input is _transitioning_ from one state to another"
- **D flip-flop and S-R latch: the SN74HC00 data sheet lists S-R latch as an application of four NAND gates**
  - Source: SNx4HC00 Quadruple 2-Input NAND Gates datasheet (Rev. H). https://www.ti.com/lit/ds/symlink/sn74hc00.pdf
  - Quote: "In this application, the SN74HC00 is used to create an active-low SR latch"
- **Tamper-latch example: output stays high until the controller resets it**
  - Source: SNx4HC00 Quadruple 2-Input NAND Gates datasheet (Rev. H). https://www.ti.com/lit/ds/symlink/sn74hc00.pdf
  - Quote: "This output remains HIGH until the system controller addresses the event and sends a LOW signal to the R input which returns the Q output back to LOW"
- **CMOS gates: unused inputs must be tied to VCC or ground, never left floating**
  - Source: SNx4HC00 Quadruple 2-Input NAND Gates datasheet (Rev. H). https://www.ti.com/lit/ds/symlink/sn74hc00.pdf
  - Quote: "Do not leave standard CMOS inputs floating at any time during operation. Unused inputs must be terminated at VCC or GND"

Feedback makes memory: an OR with its output fed back holds a 1. A bistable has two stable states; an SR latch is two NORs cross-fed; 1 1
is invalid; the motor start/stop seal-in is the same circuit, with the start button setting and the stop button resetting. A gated latch,
then the D latch (no invalid state, a one-bit memory), then edge triggering turns a latch into a flip-flop and the enable becomes the clock;
eight D flip-flops make a byte register. My reading: connect the seal-in contact Dan already knows (built Motor control) to the SR latch in the first
minute, then teach D only (the Illinois authors suggest teaching only D-type flip-flops, 6.1). JK is the "also exists" line. The data sheet
quotes (s57, s58, s59) give a real tamper-latch example and one practical rule: tie unused CMOS inputs.

### 4.8 Lesson 8: Counters, registers, DAC and ADC in outline

- **Asynchronous counter: clock each flip-flop from the Q of the one before (negative-edge triggered)**
  - Source: Asynchronous Counters | Sequential Circuits | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-11/asynchronous-counters
  - Quote: "we could simply connect the clock input of each flip-flop to the Q output of the flip-flop before it, so that when the bit before it changes from a 1 to a 0, the “falling edge” of that signal would “clock” the next flip-flop to toggle the next bit"
- **Counting in binary is repeated divide-by-two (toggle mode)**
  - Source: Synchronous Counters | Sequential Circuits | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-11/synchronous-counters/
  - Quote: "We know that we still have to maintain the same divide-by-two frequency pattern in order to count in a binary sequence, and that this pattern is best achieved utilizing the “toggle” mode of the flip-flop"
- **Synchronous counter: all bits change together with no ripple**
  - Source: Synchronous Counters | Sequential Circuits | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-11/synchronous-counters/
  - Quote: "A _synchronous counter_ , in contrast to an _asynchronous counter_ , is one whose output bits change state simultaneously, with no ripple"
- **Ripple counter: bits change one after another with a small propagation delay**
  - Source: Asynchronous Counters | Sequential Circuits | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-11/asynchronous-counters
  - Quote: "the output bits will “ripple” in sequence from LSB to MSB"
- **Ripple counter: false counts between some steps, so 0111 to 1000 passes through 0110, 0100, 0000**
  - Source: Asynchronous Counters | Sequential Circuits | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-11/asynchronous-counters
  - Quote: "the counter circuit will very quickly ripple from 0111 to 0110 to 0100 to 0000 to 1000"
- **ADC resolution: an n-bit ADC resolves one part in 2^n; a 12-bit ADC on 10 V steps 2.44 mV**
  - Source: Analog to Digital Conversion. https://files.digilent.com/datasheets/Analog-to-Digital.pdf
  - Quote: "An n-bit ADC has a resolution of one part in 2 n . For example, a 12-bit ADC has a resolution of one part in 4,096, where 2 12 = 4,096. Thus, a 12-bit ADC with a maximum input of 10 VDC can resolve the measurement into 10 VDC/4096 = 0.00244 VDC = 2.44 mV"
- **ADC voltage resolution equals the full-scale range divided by the number of intervals**
  - Source: Hybrid Electronics Laboratory. https://virtual-labs.github.io/exp-digital-analog-converter-coep/images/Lab%20Manual%20ExpAD.pdf
  - Quote: "The voltage resolution of an ADC is equal to its overall voltage measurement range divided by the number of discrete voltage intervals"
- **An ADC with a 10-bit output has 1024 states; an 11-bit ADC twice as many**
  - Source: Practical Considerations of ADC Circuits | Digital-Analog Conversion | Electronics Textbook. http://www.allaboutcircuits.com/textbook/digital/chpt-13/practical-considerations-adc-circuits
  - Quote: "For example, an ADC with a 10-bit output can represent up to 1024 (2 ¹⁰ ) unique conditions of signal measurement. Over the range of measurement from 0% to 100%, there will be exactly 1024 unique binary numbers output by the converter (from 0000000000 to 1111111111, inclusive). An 11-bit ADC will have twice as many states to its output (2048, or 2"
- **CONTESTED: AAC counts 2^n minus 1 steps between codes (1023 steps for 10 bits)**
  - Source: Practical Considerations of ADC Circuits | Digital-Analog Conversion | Electronics Textbook. http://www.allaboutcircuits.com/textbook/digital/chpt-13/practical-considerations-adc-circuits
  - Quote: "10 bits gave us 1023 steps, and we knew this by calculating 2 to the power of 10 (2 ¹⁰ = 1024) and then subtracting one"
- **A digital voltmeter resolves in decimal digits: a 6-digit meter on a 1 V scale steps 0.000001 V** (SECONDARY: a mirror of a handbook chapter)
  - Source: Analog-to-Digital Converters. http://autex.spb.ru/download/wavelet/books/sensor/CH85.PDF
  - Quote: "A “6-digit” voltmeter on a 1 V scale measures from –0.999999 V to +0.999999 V in 0.000001 V steps; it resolves one part in 2 000 000"
- **Sampling: the Nyquist frequency is half the sample frequency; above it, aliasing**
  - Source: Practical Considerations of ADC Circuits | Digital-Analog Conversion | Electronics Textbook. http://www.allaboutcircuits.com/textbook/digital/chpt-13/practical-considerations-adc-circuits
  - Quote: "In data acquisition terminology, the highest-frequency waveform that an ADC can theoretically capture is the so-called _Nyquist frequency_ , equal to one-half of the ADC’s sample frequency. Therefore, if an ADC circuit has a sample frequency of 5000 Hz, the highest-frequency waveform it can successfully resolve will be the Nyquist frequency of 2500 Hz"
- **Aliasing: a signal above the Nyquist frequency comes out as a falsely low frequency**
  - Source: Practical Considerations of ADC Circuits | Digital-Analog Conversion | Electronics Textbook. http://www.allaboutcircuits.com/textbook/digital/chpt-13/practical-considerations-adc-circuits
  - Quote: "If an ADC is subjected to an analog input signal whose frequency exceeds the Nyquist frequency for that ADC, the converter will output a digitized signal of falsely low frequency. This phenomenon is known as _aliasing"
- **In practice the sample rate must be (sometimes much) more than twice the highest frequency**
  - Source: Sampling Rate | Analog Devices. https://www.analog.com/en/resources/glossary/sampling-rate.html
  - Quote: "The Nyquist criterion sets a theoretical lower limit, and in practice, sample rates must be (sometimes much) greater than twice the highest frequency to be sampled for the signal to be accurately converted"
- **A slow signal such as tank level needs only a slow sample rate**
  - Source: Practical Considerations of ADC Circuits | Digital-Analog Conversion | Electronics Textbook. http://www.allaboutcircuits.com/textbook/digital/chpt-13/practical-considerations-adc-circuits
  - Quote: "If the converter is being used to measure slow-changing signals such as level in a water storage tank, it could probably have a very slow sample frequency and still perform adequately"
- **Digital-to-analogue: incrementing the code on a higher-resolution DAC gives smaller steps**
  - Source: Types of ADCs and DACs | Analog Devices. https://www.analog.com/en/resources/technical-articles/types-of-adcs-and-dacs.html
  - Quote: "For DACs, resolution is similar but reversed—incrementing the code applied to a higher resolution DAC produces smaller step sizes in the analog output"

Counting is repeated divide-by-two: each bit toggles at half the rate of the one before. A ripple counter clocks each flip-flop from the previous
one; the bits change one after another, so 0111 to 1000 briefly passes through 0110, 0100 and 0000. A synchronous counter changes all bits together.
The converter part is an outline: an n-bit ADC resolves one part in 2^n; the sample rate must be more than twice the highest frequency (the Nyquist
limit), and in practice well above it; a signal above it is read as a falsely low frequency (aliasing); a DAC with more bits has smaller steps.
**CONTESTED, the brief must settle it:** how many steps an n-bit ADC has. One source divides the range by 2^n (a 12-bit ADC on 10 V gives
2.44 mV); All About Circuits divides by 2^n minus 1 (10 bits "gave us 1023 steps"). The difference matters little when n is large, but a
learner can compute either, and the lesson should say which it uses and why. Keep this lesson to the digital side. Sensors, transmitters,
4-20 mA, filters and calibration belong to Instrumentation and control, so s47 and s51 (a meter's digits, a slow tank level) are used as one-line
examples only. **A choice:** DAC as the reverse of ADC in one screen.

## 5. Prerequisites

### 5.1 What the sources assume

- **Brilliant: no prior knowledge assumed**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits/
  - Quote: "This course assumes no prior knowledge"
- **Pearson HN Unit 19: before digital comes diodes, transistors as switches, then logic as voltages** (SECONDARY: a college's copy of the Pearson specification)
  - Source: BTEC HNCD Engineering. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-19-Electrical-and-Electronic-Principles.pdf
  - Quote: "Transistors: switches and signal amplifiers"
- **AAC: students who know relay logic can use contacts as gates (series is AND, parallel is OR)**
  - Source: Boolean Arithmetic | Boolean Algebra | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-7/boolean-arithmetic
  - Quote: "Boolean addition is equivalent to the _OR_ logic function, as well as parallel switch contacts"
- **Nand2Tetris Project 1 states its own prerequisite: read chapter 1 and the simulator tutorial first**
  - Source: Project 01 | nand2tetris. https://www.nand2tetris.org/project01
  - Quote: "Prerequisite: If you haven't done it yet, download the Nand2Tetris Software Suite from the Software section of this website to your computer. Read Chapter 1 and Appendix 2 (not including A2.4), and go through parts I-II-III of the Hardware Simulator"

My reading: Brilliant assumes none; Pearson's HN unit 19 puts transistors-as-switches and simple logic at the end of an electrical
course; All About Circuits uses relay logic as the stepping stone; Nand2Tetris asks you to read its first chapter and learn the simulator first. For
Dan: he assumes an electrician's circuits, switches and relays, a transistor as a switch (built Electronics course, lesson 4), the seal-in and
interlock and ladder reading (built Motor control course: "not taught again: the seal-in contact, the normally closed stop, the overload contact and
no-volt protection; reading a ladder"), negative numbers and powers (maths briefs exist; whether built is not checked here), and AND/OR for reliability (Statistics for engineers). I read these
built briefs by search, not line by line, so the exact lesson numbers are **UNCONFIRMED** here.

## 6. Misconceptions and learning science

### 6.1 What students get wrong in digital logic

- **Students can use truth tables but struggle with the ideas underneath (proof by exhaustion, if-then)**
  - Source: THE DEVELOPMENT OF A DIGITAL LOGIC CONCEPT INVENTORY. https://www.ideals.illinois.edu/items/101666/bitstreams/361613/data.pdf
  - Quote: "The results of our research show that digital logic students have some ability to reason using formal logic and they are proficient with the standard tools of the discipline (e.g., truth tables), yet they struggle to use important un­ derlying concepts such as proof by exhaustion"
- **Students believe combinational logic has state, or that the number of inputs sets the number of states**
  - Source: THE DEVELOPMENT OF A DIGITAL LOGIC CONCEPT INVENTORY. https://www.ideals.illinois.edu/items/101666/bitstreams/361613/data.pdf
  - Quote: "Some students believe that combinational logic has state, and other students assert that the number of inputs or outputs of a circuit would affect how many states a sequential circuit might have"
- **The system has one composite state encoded by all the flip-flops together**
  - Source: THE DEVELOPMENT OF A DIGITAL LOGIC CONCEPT INVENTORY. https://www.ideals.illinois.edu/items/101666/bitstreams/361613/data.pdf
  - Quote: "students know that each flip-flop in a system has a state, but they have difficulty with abstracting flip-flop states to system state: the system has only one composite state encoded by the flip-flops"
- **Concept inventory: the hard ones are going from words to state diagrams and Boolean expressions**
  - Source: THE DEVELOPMENT OF A DIGITAL LOGIC CONCEPT INVENTORY. https://www.ideals.illinois.edu/items/101666/bitstreams/361613/data.pdf
  - Quote: "Converting Verbal Specifications to State Diagrams 9.8 8.3 2 State Transitions 9.8 7.5 3 Functionality of MSI 9.6 5.9 4 Converting Verbal Specifications to Boolean Expressions"
- **Sixteen misconceptions about state; teach only D-type flip-flops so that the idea of stored state comes first**
  - Source: http://zilles.cs.illinois.edu/papers/2012-ToE-State-misconceptions.pdf. http://zilles.cs.illinois.edu/papers/2012-ToE-State-misconceptions.pdf
  - Quote: "This paper revealed 16 misconceptions about what state is and how it is encoded"
- **The authors suggest teaching only D-type flip-flops**
  - Source: http://zilles.cs.illinois.edu/papers/2012-ToE-State-misconceptions.pdf. http://zilles.cs.illinois.edu/papers/2012-ToE-State-misconceptions.pdf
  - Quote: "The authors suggest that only D-type flip-flops be used; other types of flip-flops should HERMAN et al. : FLIP-FLOPS IN STUDENTS’ CONCEPTIONS OF STATE 97 not be introduced"
- **Students skip hidden values (the flip-flop contents) when the diagram does not show them**
  - Source: http://zilles.cs.illinois.edu/papers/2012-ToE-State-misconceptions.pdf. http://zilles.cs.illinois.edu/papers/2012-ToE-State-misconceptions.pdf
  - Quote: "Subjects routinely skipped over the effect of the flip-flops in Questions 6 and 15 because the values of the flip-flops were not explicit in the timing diagrams"
- **Students convert numbers well but cannot say why the method works**
  - Source: How do engineering students misunderstand number ... - Illinois. http://publish.illinois.edu/glherman/files/2016/03/2010-FIE-Number-misconceptions.pdf
  - Quote: "The exams and interviews showed that students are generally adept at converting numbers between common bases. While students could convert numbers well, they struggled to explain why conversion techniques worked"
- **Two's complement: students recite complement-and-add-one but cannot say why it works**
  - Source: How do engineering students misunderstand number ... - Illinois. http://publish.illinois.edu/glherman/files/2016/03/2010-FIE-Number-misconceptions.pdf
  - Quote: "many would simply cite the operation of converting a positive number into a negative number in two’s complement representation (i.e., complement the bits and add one). When asked to explain why the conversion works, students were again at a loss"
- **Knowledge of numbers is grounded in operations more than in conceptions**
  - Source: How do engineering students misunderstand number ... - Illinois. http://publish.illinois.edu/glherman/files/2016/03/2010-FIE-Number-misconceptions.pdf
  - Quote: "We believe that much of student knowledge of numbers and bases is grounded much more in operations than in conceptions. Students do not understand numbers despite their ability to manipulate them"
- **Two's complement is hard because students only know sign-and-magnitude from decimal**
  - Source: https://citrenz.org.nz/citrenz/conferences/2000/grimsey133.pdf. https://citrenz.org.nz/citrenz/conferences/2000/grimsey133.pdf
  - Quote: "The author has found that many students have extreme difficulty understanding how the 2’s complement system works"
- **Place value: the face-value misconception, each digit read as only its own value**
  - Source: if. https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/1997%20Annual%20Conference%20Proceedings/RP_Price_1_1997.pdf
  - Quote: "many children apparently believe that each digit actually represents only its face value"

My reading, for the brief:
- **Truth tables are easy; the ideas under them are not.** Students use tables well but struggle with if-then and with reasoning by exhausting the
  cases (m1). So every lesson asks "which rows?" and has the learner fill the table.
- **State.** Students think combinational logic has state, or that the number of inputs sets the number of states; they have trouble seeing that the
  flip-flops together hold one state (m2, m3, m5). Lesson 7 should show one state for a whole register, and the difference between a gate and a latch with
  the same inputs.
- **Hidden values.** Students skip the effect of flip-flops when a timing diagram does not show their value (m7). Always show the stored bit.
- **D first.** The authors suggest teaching only D flip-flops (m6).
- **Numbers.** Students can convert between bases but cannot say why it works, and recite "invert and add one" without knowing why (m8, m9, m10, m11). So lesson 5
  teaches the negative weight first and the recipe second. The place-value paper is about children (m12); it is used only for the reminder that each digit's value
  depends on its place.
- The concept inventory's top-ten table ranks converting a verbal specification to a state diagram and to a Boolean expression among the most important and the most
  difficult (m4); put the practice time where the difficulty is.

### 6.2 Learning science: predict, retrieve, be surprised

- **Predicting before seeing the answer improves learning more than checking afterwards**
  - Source: When generating a prediction boosts learning: The element of surprise - ScienceDirect. https://www.sciencedirect.com/science/article/pii/S0959475217303468
  - Quote: "Data from the first task revealed that asking participants to generate predictions, as compared to making post hoc evaluations, facilitated acquisition of geography knowledge"
- **The surprise when a prediction is wrong is what is learned from: the stronger the surprise, the more learned**
  - Source: When generating a prediction boosts learning: The element of surprise - ScienceDirect. https://www.sciencedirect.com/science/article/pii/S0959475217303468
  - Quote: "the strength of this response was positively related to the amount of learning"
- **Retrieval practice helps in real classrooms: 57% of effect sizes showed medium or large benefits**
  - Source: Retrieval Practice Consistently Benefits Student Learning: a Systematic Review of Applied Research in Schools and Classrooms | Educational Psychology Review | Springer Nature Link. https://link.springer.com/article/10.1007/s10648-021-09595-9
  - Quote: "the majority of which (57%) revealed medium or large benefits from retrieval practice"
- **Predicting is a retrieval-based strategy: the learner attempts to retrieve before the answer is shown**
  - Source: Predicting as a learning strategy | Psychonomic Bulletin & Review | Springer Nature Link. https://link.springer.com/article/10.3758/s13423-021-01904-1
  - Quote: "Collectively, I will call this subgroup retrieval-based learning strategies because they entail that learners have to attempt to retrieve information from memory in order to generate a response, which is typically followed by presentation of the correct answer"

My reading: predicting before seeing the result beats checking afterwards (m13), and the surprise when you are wrong is part of why it works (m14). Retrieval
practice gave medium or large gains in 57% of the effect sizes in a review of classroom studies (m15) and predicting is one of the retrieval-based strategies (m16). This is what the
app already does (predict, play, say it back, spaced review). These are research papers on school and university students, not on Dan, and the geography result
is not about logic, so the claim is "supports the app's design", not "proves a gain".

## 7. Where it is used

### 7.1 Relay and ladder logic in control circuits

- **AAC: a permissive is a process condition wired in series; if any is unsafe the circuit opens (AND logic in a control circuit)**
  - Source: Permissive and Interlock Circuits | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/permissive-interlock-circuits/
  - Quote: "Each process condition is called a _permissive_ , and each permissive switch contact is wired in series, so that if any one of them detects an unsafe condition, the circuit will be opened"
- **AAC: interlocking prevents two contactors being energised together; wiring both would short two phases**
  - Source: Permissive and Interlock Circuits | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/permissive-interlock-circuits/
  - Quote: "The energization of one contactor prevents the energization of the other"
- **AAC: a seal-in contact holds the contactor on once start is released**
  - Source: Motor Control Circuits | Ladder Logic | Electronics Textbook. https://www.allaboutcircuits.com/textbook/digital/chpt-6/motor-control-circuits/
  - Quote: "Continuous motor operation with a momentary “start” switch is possible if a normally-open “seal-in” contact from the contactor is connected in parallel with the start switch so that once the contactor is energized it maintains power to itself and keeps itself “latched” on"

My reading: permissives are series contacts (AND), interlocks are a normally closed contact from the other contactor, and the seal-in is a latch. All three are
already taught in the built Motor control course, so this course reuses them as the *gate version*, not a new topic.

### 7.2 A latch in a chip: the tamper circuit

- **TI: an S-R latch from NAND gates is a standard tamper-alarm circuit (latches and holds until a controller resets it)**
  - Source: SNx4HC00 Quadruple 2-Input NAND Gates datasheet (Rev. H). https://www.ti.com/lit/ds/symlink/sn74hc00.pdf
  - Quote: "Alarm / tamper detect circuit • S-R latch"
- **TI: logic gate chips come in families; the same NAND appears in practically every family**
  - Source: SSZTC76 Technical article | TI.com. https://www.ti.com/document-viewer/lit/html/SSZTC76
  - Quote: "You can find NAND gates in practically every logic family we make"
- **Marine electrician standard: PLC installation and battery monitoring are named duties**
  - Source: Marine electrician. https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC0808
  - Quote: "Monitor marine batteries, charging and ancillary alternating current (ac) or direct current (dc) supply charging systems"
- **A digital multimeter uses a dual-slope ADC (Pearson L3 unit 23 list of ADC types)**
  - Source: Specification - Pearson BTEC Level 3 National Extended Diploma in Engineering. https://qualifications.pearson.com/content/dam/pdf/BTEC-Nationals/Engineering/2016/specification-and-sample-assessments/spec-btec-nat-eng-extdip.pdf
  - Quote: "dual slope, e.g. digital multimeter"

My reading: the data sheet's own application is an S-R latch that holds an alarm until a controller resets it. The family quote and the marine electrician standard
(monitoring batteries and charging) show where small logic sits in real equipment; the digital multimeter is a dual-slope ADC (Pearson unit 23).

### 7.3 Two-out-of-three voting

- **Majority voting is named by Pearson (HN Unit 20) as a standard combinational circuit example** (SECONDARY: a college's copy of the Pearson specification)
  - Source: Unit 20 Digital Principles. https://www.colchester.ac.uk/wp-content/uploads/2022/12/Unit-20-Digital-Principles.pdf
  - Quote: "Circuits built from AND, OR, NAND, NOR, XOR gates to achieve logic functions, e.g. majority voting"
- **MooN notation: M is the number required and N the number available** (SECONDARY: a vendor explainer)
  - Source: SIS Voting Architecture: 1oo1, 1oo2, 2oo3 | Mangan SIS. https://mangansis.com/voting-architecture
  - Quote: "In MooN notation, M is the number required and N is the number available"
- **Kenexis: the first number is the devices that must vote to cause a trip**
  - Source: Comparison of Voting Arrangements in SIS. https://www.kenexis.com/wp-content/uploads/2018/11/Comparison-of-2oo3-voting-and-2oo2-voting.pdf
  - Quote: "There are two parts to the voting arrangement description. The first number is the number of devices that must “vote” to cause a trip"
- **Siemens: 2oo3 means two out of three sensors have to trigger, and the third raises availability**
  - Source: Wiring and Voting Architectures for failsafe Analog Input Modules (F-AI) of the ET 200M. https://cache.industry.siemens.com/dl/files/377/24690377/att_937280/v3/24690377_Wiring_Voting_AI_V33_en.pdf
  - Quote: "2oo3 evaluation means that two out of three sensors have to trigger"
- **Siemens: two of three must indicate a trigger for the safety logic to trigger**
  - Source: Wiring and Voting Architectures for failsafe Analog Input Modules (F-AI) of the ET 200M. https://cache.industry.siemens.com/dl/files/377/24690377/att_937280/v3/24690377_Wiring_Voting_AI_V33_en.pdf
  - Quote: "If at least two sensors indicate a trigger condition, the safety logic is triggered"
- **NI: a 2oo3 module compares channel pairs, 0 and 1, 1 and 2, 0 and 2**
  - Source: Voting in Triple Input (2oo3) Safety Architectures - NI. https://www.ni.com/docs/en-US/bundle/c-series-functional-safety-module/page/voting-2oo3.html
  - Quote: "The module FPGA employs a pessimistic voting strategy to compare the current regions between each pair of channels: 0 and 1, 1 and 2, 0 and 2"
- **2oo3: used to balance detecting a real demand against the risk of spurious trips** (SECONDARY: a vendor explainer)
  - Source: What is 1oo2 / 2oo3 voting architecture? MooN ... - Tagsight. https://tagsight.io/learn/what-is-1oo2-voting
  - Quote: "2oo3 means two of three channels must vote, used to balance the need to detect a real demand against the risk of spurious trips"

My reading: "2oo3" is the majority circuit of lesson 4 in the field: two of three channels must agree. M is the number required and N the number available. It is
used to balance catching a real demand against false trips. **Care:** these pages are about safety instrumented systems and a vendor's safety module. The
course may use the *logic* (a majority vote, why it tolerates one wrong input) and must not teach safety integrity levels, proof testing or any plant protection,
and must not say how a boat or reactor does it. The API 670 ballot draft (machinery protection) appeared in search but its text is cut off, so it is **UNCONFIRMED**
and unquoted. Practical: this is the real-world hook for the lesson 4 majority circuit.

## 8. Size, and which core supports eight lessons

### 8.1 How big the sources are

- **Brilliant: 32 lessons, 7 levels**
  - Source: Practice Digital Circuits | Brilliant. https://brilliant.org/courses/digital-circuits/
  - Quote: "32 Lessons 375 Exercises"
- **AAC Vol IV is 17 chapters** (SECONDARY: a catalogue entry listing the All About Circuits book, not the book)
  - Source: ATE Central - All About Circuits - Volume 4: Digital Circuits. https://atecentral.net/r8151/all_about_circuits_-_volume_4_digital
  - Quote: "This book covers digital circuits and includes 17 chapters"
- **Nand2Tetris: 12 projects in two parts**
  - Source: Projects | nand2tetris. https://www.nand2tetris.org/course
  - Quote: "The complete Nand to Tetris journey spans 12 projects, divided into two parts"
- **Pearson HN Unit 4067: up to 4 inputs and 10 gates before minimisation (the size of a classroom design exercise)** (SECONDARY: a training provider's copy of the Pearson unit)
  - Source: Unit 4067: Digital Devices and Systems. https://unicourse.org/wp-content/uploads/2024/07/Digital-Devices-and-Systems.pdf
  - Quote: "Combinational logic circuits involving up to 4 inputs and a maximum of 10 gates before minimisation"
- **Pearson L3: at least three inputs and five gates for minimisation**
  - Source: Pearson BTEC International Level 3 in Engineering. http://qualifications.pearson.com/content/dam/pdf/btec-international-level-3/engineering/specification-and-sample-assessments/btecint-eng-specification.pdf
  - Quote: "minimisation of combinational logic circuits containing at least three inputs and five gates"

My reading: Brilliant 32 lessons (7 levels), All About Circuits 17 chapters, Nand2Tetris 12 projects (3 of them relevant). The Pearson limits (three
inputs and five gates at L3, four inputs and ten gates at HN) set the size of a classroom K-map and design exercise. **A choice:** the
core that best supports eight lessons for Dan is the Pearson BTEC Level 3 unit's three learning strands (gates and Boolean algebra; combinational logic with
minimisation; sequential logic) for scope and order, All About Circuits as the text behind each lesson, and Brilliant's levels 1 to 5 and 7 for the
opening, adders and NAND-only steps. The eight lessons keep Brilliant's first five levels at one lesson each (gates, circuit design with truth tables, adders)
and spend the rest on what Brilliant has none of: algebra and De Morgan, K-maps and voting, number formats, memory and counting. Four lessons would drop memory; ten
would add FSMs and shift registers (both named in Pearson HN) which is out of scope. The split is a guess.

---

## 9. Already built, and what stays out

- **Already built (not taught again):** the transistor as a switch (Electronics, lesson 4); the seal-in contact, the normally closed stop, interlocks,
  permissives and reading a ladder (Motor control); negative numbers and powers (maths briefs exist, status not checked); AND and OR for reliability (Statistics for engineers brief). The built Electronics brief
  lists logic as "out" to this course.
- **Stays out (other courses or Dan's rules):** op-amps, sensors, transmitters, 4-20 mA, PID, filtering and calibration (Instrumentation and control); PLC
  programming (a one-line example only); microcontroller programming and HDL (Pearson HN unit 4067 has them, so it is not copied); finite-state machine design and
  shift-register design beyond a one-screen mention; safety integrity levels; anything about how the Royal Navy or a boat does things; leadership.
- **Unconfirmed in this research, and what to do:** the content of each Brilliant lesson; BCD; the full K-map grouping rules; the text of IEC 60617 and IEEE 91; the
  ST1403 and naval engineering technician standards; Nexperia's logic guide; the CACM description of Nand2Tetris; the NVIC logic-diagram line; the NAND-only sum-of-products line
  in the Dartmouth excerpt; the API 670 voting text. The brief should either fetch them again or leave them out.
- **Contested:** steps in an n-bit ADC (4.8).
