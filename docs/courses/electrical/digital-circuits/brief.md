# Digital circuits: the course brief

Written 6 Dec 2026 for Dan, answering the course brief in tools/course/RUNBOOK.md section 0. It is
the fourth course in the Electrical shelf's Electrical principles folder: "Logic gates, and how
switches add up to a computer." The folder runs AC circuits, Circuit analysis, Electronics and power
electronics, Digital circuits, Transformers and magnetism, Electrical materials. Circuit analysis is
being built alongside this one and owns network theorems and transients; each place this course
stops short of that ground says so. You chose this course on 5 Dec and approved the build, so I have
taken the decisions for you and listed them below. Change any you like. Sources and quotes are in
`research-notes.md` beside this file (181 quotes, cut by script from the 56 saved tool results and
checked with `tools/eval/sources.mjs`, `failed: 0`). Section numbers below point there.

**What it is for.** You wire logic every day without calling it that. A start permissive is three
contacts in series; a reversing interlock is a normally closed contact; a seal-in is a memory. This
course takes that wiring and writes it as gates, then follows the gates all the way up: algebra to
shrink a circuit, a design method that turns words into gates, binary numbers, an adding machine,
memory, a counter and the converters at the edge of every digital meter. It is a digital electronics
course, not a controls course. No PID, no 4-20 mA loops, no sensors (you turned down Instrumentation
and control on 3 Nov). PLCs and alarm panels appear only as one-line examples.

## The short version
**Eight lessons**
1. Switches as logic (built first)
2. Gates and truth tables
3. Boolean algebra: fewer gates, same job
4. Designing from a truth table: the two-out-of-three vote
5. Binary and hexadecimal
6. Adding with gates
7. Memory: the latch and the flip-flop
8. Counters, registers and conversion

**The main pictures** (one per lesson, each moved with your finger, each showing the cause):
- **The rung and its table (lesson 1).** A ladder rung of contacts you tap open and shut, push
  buttons and a lamp. Every contact shows 1 or 0, and the path that carries current is drawn in bold
  ink. Each combination you try fills one row of a truth table beside it, and the table counts the
  rows still untried. A switch redraws the same rung as gates underneath, contact for gate.
- **The gate bench (lesson 2).** One gate with two or three input switches and an output lamp. A
  picker runs through AND, OR, NOT, NAND, NOR, XOR and XNOR, each drawn twice, in the common shape
  and as the IEC rectangle. The truth-table row for the inputs you have set lights up. A second card
  is a small circuit of two or three gates, every wire showing its 1 or 0 as you flip the inputs.
- **Two circuits, one table (lesson 3).** A long circuit on the left and a short one on the right,
  fed by the same inputs, with one truth table holding both outputs. Drag a bubble from a gate's
  output onto its inputs and the gate changes shape, AND to OR, while every row of the table still
  matches. Apply a rule and the right-hand circuit shrinks; the gate count falls, the table does not
  change.
- **The vote board (lesson 4).** Three channel switches, A, B and C, feeding a vote. The truth table
  sits on the left, the Karnaugh map on the right, with its columns in the order 00, 01, 11, 10. Tap a
  row and its cell lights. Draw loops round the 1s and each loop writes its term and builds its gate.
  Stick one channel at 1 or 0 and watch the vote carry on. A switch redraws the finished circuit in
  NAND gates alone.
- **The bit row and the number wheel (lesson 5).** A row of bit switches with each place's weight
  above it, 1, 2, 4, 8 and on. The value is the sum of the lit weights, and hex digits sit under each
  group of four. A slider adds bits and the count of patterns doubles each time. A "signed" switch
  turns the top weight negative, and a wheel of all the patterns shows where the numbers turn from
  most positive to most negative.
- **The adder chain (lesson 6).** Two rows of input bits feeding a chain of full adders. Press add
  and the carry walks from stage to stage, each one lighting in turn. The sum reads as unsigned and as
  signed, and an overflow lamp goes red when the signed answer cannot be right. Tap a full adder to
  open it into two half adders and an OR. A "subtract" switch flips the second number's bits and sets
  the first carry to 1.
- **The latch beside the seal-in (lesson 7).** Your start-stop rung on the left, two cross-fed NOR
  gates on the right. Press Start and S together, let go, and both stay on; press Stop and R, and
  both drop. The stored bit is always shown. Then a clock button you step, with a timing diagram that
  draws as you go: a D flip-flop takes its input only at the clock's edge.
- **The counter that measures (lesson 8).** A clock you step or run drives four flip-flops. Their
  lamps count in binary and their traces below halve in frequency stage by stage. Slow it right down
  to see a ripple counter pass through false counts. The count then drives a staircase voltage, one
  step per count, and a comparator stops the count when the staircase passes the input: a reading.
  A last card samples a moving wave at a rate you drag, and below twice its frequency the samples
  trace a slower wave that is not there, in red.

### Decisions taken for you (say if you want any changed)
- **Eight lessons in your order, with two small changes.** The scope you gave (5 Dec) maps one part
  to one lesson. Lesson 3 is titled for what it buys you, fewer gates. Lesson 4 is titled for its
  worked design, the vote. Brilliant's Digital Circuits is 32 lessons in seven levels (notes 1.1);
  its gates, circuit design and truth tables (levels 1 to 3) fold into lessons 1 and 2, its binary and
  computer addition (levels 4 and 5) into lessons 5 and 6, and its NAND and NOR (level 7) into lesson
  4 (notes 1.1, 8.1). Lessons 3, 4, 7 and 8 are what Brilliant lacks and the trade syllabuses add:
  Boolean algebra, Karnaugh maps, memory and counting (notes 1.1, 2.3). If you want nine, lesson 8
  splits into counters and registers, then conversion. If you want seven, lesson 5 merges into 6, the
  numbers taught as the adder needs them.
- **Logic first, numbers just before the adder.** All About Circuits starts with number systems
  (notes 2.1). Brilliant starts with gates and comes to binary only when it is about to add (notes
  1.1). This course follows Brilliant, because your way in is contacts, not counting, and because
  binary's first use here is the adder in lesson 6.
- **Lesson 1 is built first, then the rest without a pause.** You approved the build, so the others
  follow without waiting. Try lesson 1 on your phone as soon as it lands; if something is wrong, the
  rest will be changed before they are built.
- **Steps lessons, taught visually ("Yes", RUNBOOK section 0, item 3).** About 12 screens a lesson,
  SHOW then DO, short whole sentences, ending on two or three mixed puzzles. Every lesson carries
  `format: 'steps'`, with `read` and `still` entries for the read-through. Logic is the case the
  RUNBOOK names for "Yes": every idea is a switch you flip and an output you watch.
- **Each lesson runs puzzle, rule, then typed puzzles.** It opens with a puzzle you feel your way
  through on the picture, predicting before anything moves. Then the rule, in one screen. Then
  typed-answer puzzles you work on paper and type in, ending on mixed ones. Predicting beats checking
  afterwards, and the surprise when a prediction is wrong is part of what is learned (notes 6.2).
- **A recall opener only where an earlier course carries the lesson:** lesson 1 (Motor control lesson
  1, what keeps the contactor in after Start is let go), lesson 2 (Electronics lesson 4, a transistor
  with no base current), lesson 5 (Powers and roots lesson 1, 2⁵), lesson 6 (Negative numbers lesson
  3, adding a negative), lesson 7 (Motor control lesson 1, Stop pressed while Start is held) and
  lesson 8 (Statistics for engineers lesson 2, a display's resolution). A right answer says "Still
  there" and carries on.
- **Your wiring is never taught again, only renamed.** Motor control lessons 1 and 2 taught the
  seal-in, the normally closed stop, three-wire control and interlocks; Reading drawings lesson 3
  taught reading a ladder. Lesson 1 takes each rung you already know and writes it as gates. The
  seal-in is pointed out in lesson 1 as the one contact that feeds a coil's own state back, and it
  waits for lesson 7, where it becomes the latch (notes 4.1, 4.7, 7.1).
- **Two symbol sets, one drawn, both read.** The common distinctive shapes are defined in ANSI/IEEE
  Std 91; the rectangles with "&" and "≥1" inside are IEC 60617-12, BS EN 60617-12:1999 in the UK, and
  IEC does not forbid the shapes (SECONDARY, notes 2.6). Pearson's level 3 asks for BS, IEC and ANSI
  symbols (notes 2.3). The pictures draw the distinctive shapes, because lesson 3's bubble pushing
  changes a gate's shape, AND to OR, and a rectangle would hide that. Lesson 2 shows every gate both
  ways and its DO screens ask you to read both; after that, tapping any gate shows its rectangle.
  Reading drawings put the IEC form first for power symbols and left gate symbols out; this is where
  they arrive.
- **Notation.** AND is written A·B or AB, OR is A + B, NOT is a bar over the letter in pictures and
  A′ when typed, XOR is A ⊕ B. All About Circuits uses the same signs (notes 4.1, 4.3). A typed
  Boolean answer is checked by its truth table, so any correct form passes; where a puzzle asks for
  the simplest form, the number of terms is checked too.
- **D first, JK in one screen.** The state misconception paper suggests teaching only the D
  flip-flop, so the idea of stored state comes first (notes 6.1). Your scope and Pearson's level 3 name
  JK too (notes 2.3). So lesson 7 teaches the SR latch, the gated latch, the D latch and the D
  flip-flop in full, and JK in one SHOW and one DO screen, as the flip-flop with a toggle mode. Lesson
  8's counter uses that toggle, as All About Circuits' counters do (notes 4.8).
- **Three-input maps worked, four-input maps shown.** The majority vote is worked as a three-input
  map (notes 4.4). The four-input map gets one SHOW and two DO screens, with its wraparound edges,
  because Pearson's HN unit caps classroom design at four inputs and ten gates (SECONDARY, notes 2.4)
  and your scope names it. Don't-care cells get one line, pending a quote (gaps).
- **NAND-only by moving bubbles, NOR-only named.** "NAND and NOR gates possess a special property:
  they are universal" (AAC, notes 4.4). Lesson 4 turns the vote's AND-OR circuit into NAND-NAND by
  lesson 3's bubble pushing, so nothing new is taken on trust. NOR-only is the mirror, named.
- **The two-out-of-three vote is logic only.** The voting sources are safety-system and vendor pages
  (notes 7.3). The course uses the logic: two of three must agree, and one channel stuck still leaves
  a working vote. It teaches no safety integrity levels, no proof testing and no plant protection.
  It never touches reactor protection and never says how any boat or plant votes.
- **Examples are public and general.** A pump's start permissive (AAC, notes 7.1), a reversing
  interlock (Motor control lesson 2), a generator breaker's close condition written as an expression
  from the rules Generators lesson 5 and Switchboards lesson 6 taught, a two-out-of-three channel vote
  (notes 7.3), a running-hours counter (counters "applied as timers", Pearson HN, notes 2.4), a digital
  meter's resolution (notes 4.8) and a tamper latch from a real data sheet (TI, notes 7.2). Each is
  labelled as an example. Nothing claims how the Navy or a boat does a thing.
- **ADC steps: contested, settled and said so.** One source divides a range by 2ⁿ, giving 2.44 mV for
  12 bits on 10 V; All About Circuits counts 2ⁿ − 1 steps (notes 4.8). Lesson 8 uses range ÷ 2ⁿ, the
  rule your scope gives and the one the data sheet and lab manual use, and one screen shows the other
  count and how little it changes: about 0.1% at 10 bits (computed). It is taught as two conventions,
  not one right answer.
- **BCD is one line, pending a quote.** No page in the notes states what BCD is (UNCONFIRMED, notes
  4.5). Two saved tool results name it, one with the BCD to seven-segment decoder (gaps). The line is
  quoted at build or dropped.
- **Logic families and floating inputs, one screen each.** "What makes a family unique is not the
  list of available functions but their electrical characteristics" (TI, notes 2.5): lesson 2 says
  that and no more. The one practical rule from the same data sheet is yours to keep: "Do not leave
  standard CMOS inputs floating at any time during operation" (TI, notes 4.7). Logic voltage
  thresholds are left out until a source gives them (gaps).
- **Converters in outline only.** A DAC is the reverse of an ADC, in one screen (notes 4.8). The
  comparator in lesson 8's counting ADC is a block that answers "is the input above the staircase?",
  no more; op-amps stay out. The R-2R ladder is named, and solving it as a network belongs to Circuit
  analysis (my guess). How a meter's dual-slope converter works belongs to Measurement and test
  instruments (its blurb: "How meters ... really measure"); lesson 8 names it in one line (notes 2.3).
- **Colour as before.** Ink for wires, gates, contacts and controls. A wire at 1 is bold ink and a
  wire at 0 is pale ink, never a new colour. Amber for key terms. Teal for small labels (A, B, Q,
  CLK, bit weights, 0x). Red only for warnings and mistakes: the invalid latch state, a signed
  overflow, an aliased wave, a floating input, a K-map loop that breaks a rule. Green only for
  finished.
- **Your intake answers** (`intake.json`): to understand digital circuits and how to work with them;
  on the job and in everyday life; hands-on, with the why explained in full.
- **What the Electronics brief left here is taken up in one line.** It sent "the microcontroller
  logic that makes the PWM pattern" here (the Electronics brief's own words, resting on TI's "PWM
  signals generated from the microcontroller", Electronics notes 4.7). Lesson 8 says in one line that
  the controller timing those pulses is built from these counters and registers. Programming it is
  out.

## 1. The overall topic
A digital circuit carries every signal as one of two states, on and off, 1 and 0 (AAC, notes 2.1).
A contact is closed or open; a transistor is fully on or fully off (OpenStax, notes 2.7). Wire
contacts in series and the load runs only if all are closed: AND. In parallel, if any is closed: OR.
A normally closed contact turns a 1 into a 0: NOT (AAC, notes 4.1). Gates do the same with
transistors, and a truth table lists every input pattern with its output. Boolean algebra is the
arithmetic of those two values, where 1 + 1 = 1 (AAC, notes 4.3); its rules and De Morgan's laws
shrink a circuit to fewer gates. A Karnaugh map does the same by eye, and NAND gates alone can build
anything (notes 4.4). Numbers come next. A row of bits is a number in base 2, four bits make one hex
digit, and a negative weight on the top bit gives signed numbers (notes 4.5). Gates add them: a
half adder is an XOR and an AND, full adders chain into an adder, and an answer too big for its bits
overflows (notes 4.6). Feed a gate's output back to its input and it remembers: the latch, which is
your seal-in, then the flip-flop that moves only at a clock's edge (notes 4.7). Flip-flops in a
chain count and divide a frequency; a counter and a staircase of voltages turn a number into a
voltage and a voltage into a number (notes 4.8).

**It builds on:**
- **Your trade:** contacts, relays and contactors, push buttons, normally open and normally closed;
  control circuits you wire and fault-find.
- **Motor starting, control and protection:** three-wire control, the seal-in contact and the
  normally closed stop (lesson 1); interlocks and reversing (lesson 2).
- **Reading drawings and schematics:** reading a ladder, coils and contacts, cross-references
  (lesson 3).
- **Electronics and power electronics:** the transistor fully on or fully off, cut-off and
  saturation (lesson 4); the controller that makes a drive's PWM (lesson 7); harmonics as whole
  multiples of the supply (lesson 8).
- **Statistics for engineers:** a display's resolution as its smallest step (lesson 2); series as
  AND and parallel as OR for reliability (lesson 5). The chance meaning of AND and OR is not taught
  again (notes 4.3).
- **Powers and roots:** 2⁵ = 32, not 2 × 5 (lesson 1); 2⁰ = 1 (lesson 2). **Exponentials and
  logarithms:** growth by doubling (lesson 1); log₂ 8 = 3, the power you need (lesson 4).
- **Negative numbers:** adding a negative moves down (lesson 3); taking away (lessons 4 and 5).
- **Generators and paralleling, and Switchboards:** the conditions before a set closes onto a live
  board (Generators lesson 5); live to dead is a plain close, and shore and sets never meet
  (Switchboards lesson 6). Lesson 3 writes these as an expression; nothing about them is taught again.
- **AC circuits:** frequency and period (lesson 1), for lesson 8's dividing.

**Not taught again:** the seal-in, interlocks and three-wire control; reading a ladder; the
transistor as a switch; powers of two and logs; negative numbers; resolution as a display's smallest
step; reliability in series and parallel; synchronising. Each is used with a one-line reminder.

**Taught inline, because no built course has it** (notes 5.1, 9): logic levels as 1 and 0; the truth
table as the whole description of a circuit; the bubble as invert; Boolean algebra; Karnaugh maps;
base 2 and base 16; two's complement; feedback as memory; the clock and edge triggering; sampling and
aliasing.

**Edges.** In: contacts as logic; the seven gates and both symbol sets; truth tables of up to four
inputs; Boolean rules and De Morgan; sum of products, Karnaugh maps for three and four inputs, NAND
and NOR alone; binary, hex, two's complement, BCD in one line; half and full adders, ripple-carry,
overflow, subtraction; SR, gated and D latches, D and JK flip-flops, the clock; ripple and
synchronous counters, frequency division, a shift register; DAC and ADC in outline (resolution,
step size, sampling). Out: gate internals beyond one line (TTL and CMOS named); logic voltage
thresholds; multiplexers, decoders and encoders beyond a name; finite-state machine design;
memory chips and computers beyond the register; microcontroller and PLC programming, HDL; ADC
architectures beyond a name; everything instrumentation and control.

## 2. The lessons, in the order they build
The order is Brilliant's for the logic and the adder (gates, circuits, truth tables, binary
addition, adders, NAND and NOR; notes 1.1) and Pearson's level 3 for what Brilliant lacks: gates and
truth tables, then minimising with Karnaugh maps and De Morgan, then flip-flops, counters and shift
registers (notes 2.3). All About Circuits is the text behind most lessons and the only course that
starts from relay logic, the way an electrician already thinks (notes 2.1).

| # | Lesson | What it teaches |
|---|---|---|
| 1 | Switches as logic | Recall: what keeps the contactor in after Start is let go (Motor control lesson 1: the seal-in contact). Opening puzzle: a covered box with two push buttons and a lamp; press to find out whether they are in series or parallel. "Digital circuits have only two states: on and off, also referred to as 1 and 0" (AAC, notes 2.1). A contact is closed (1) or open (0); a lamp is lit (1) or dark (0). The rule: "Series contacts are equivalent to an AND gate", "Parallel contacts are equivalent to an OR gate", and "Normally-closed contacts are equivalent to a NOT gate (inverter" (AAC, notes 4.1). The truth table lists every pattern: two contacts give 4 rows, three give 8 (computed, 2ⁿ from Powers and roots lesson 1). A pump's start permissive is AND: "each permissive switch contact is wired in series, so that if any one of them detects an unsafe condition, the circuit will be opened" (AAC, notes 7.1); example contacts labelled. A reversing interlock is AND NOT: "The energization of one contactor prevents the energization of the other" (AAC, notes 7.1; Motor control lesson 2). A pressed Stop is a 1 that opens its contact, so the rung sees NOT Stop. A contact can invert only an input: "A relay must be used to invert the output of a logic gate function" (AAC, notes 4.1). The seal-in is flagged: its contact carries the coil's own state back, so the rung remembers; that waits for lesson 7. The same logic in silicon: in a digital circuit "a transistor behaves like an on-off switch" (OpenStax, notes 2.7), "similar to an open switch" in cut-off and "similar to a closed switch" in saturation (Analog Devices, notes 2.7), as Electronics lesson 4 showed. A digital signal "switches between two fixed voltage values" (OpenStax, notes 2.7); high is 1, "in positive logic" (TI, notes 2.5). One line: much relay logic now runs in a PLC (Motor control brief, AAC). Typed: rows for four contacts (16); the lamp output for a given rung and pattern. |
| 2 | Gates and truth tables | Recall: a transistor with no base current (Electronics lesson 4: off, an open switch). Opening puzzle: a mystery gate; flip its inputs, watch its lamp, name it. "Start by predicting the output of circuits with AND, OR and NOT gates, then design your own circuits" (Brilliant, notes 1.1). The seven gates: Pearson's "AND, OR, NOT, NAND, NOR, XOR" (notes 2.3) and XNOR. Each gate's truth table is its whole description; the output depends only on the inputs now. The bubble: "a small circle means invert", so NAND is AND with a bubble (logicgates.org, SECONDARY, notes 2.6) and "a NAND gate is an AND gate with a bubble on the output" (Dartmouth, notes 4.3). XOR is 1 when the inputs differ, XNOR when they agree (the latter's line is in a saved result, gaps); the IEC labels count: "& means every input, and = means all inputs are equal" (SECONDARY, notes 2.6). Both symbol sets: "In IEC 60617 every gate is the same rectangle, so the label inside carries the whole function" (SECONDARY, notes 2.6), adopted as "EN 60617-12:1999 in the United Kingdom" (SECONDARY, notes 2.6); the shapes from ANSI/IEEE Std 91 (SECONDARY, notes 2.6). Reading a circuit into a table: work each wire's value row by row, three inputs giving 8 rows (computed); and back, from a table to which gate. A real part: "This device contains four independent 2-input NAND Gates" (TI SN74HC00, notes 2.5). Families: "What makes a family unique is not the list of available functions but their electrical characteristics" (TI, notes 2.5); TTL and CMOS named (Pearson, notes 2.3). An unused input is neither 1 nor 0: "Do not leave standard CMOS inputs floating at any time during operation. Unused inputs must be terminated at VCC or GND" (TI, notes 4.7). Typed: a two-gate circuit's output column as a string of 0s and 1s; the gate a table describes. |
| 3 | Boolean algebra: fewer gates, same job | Opening puzzle: two circuits, one of five gates and one of two; do they ever disagree? Test every row. They never do: "The final expression, B(A + C), is much simpler than the original, yet performs the same function" (AAC, notes 4.3). Boolean arithmetic: "Boolean addition is equivalent to the OR logic function, as well as parallel switch contacts" (AAC, notes 4.1), multiplication AND, complement NOT. Only 0 and 1: "making possible such statements as 1 + 1 = 1, which would normally be considered absurd" (AAC), and "Boolean numbers are not the same as binary numbers" (AAC, notes 4.3). The rules, each shown as contacts and proved by a table: A + 0 = A, A + 1 = 1, A + A = A, A + A′ = 1, A·0 = 0, A·1 = A, A·A = A, A·A′ = 0, A″ = A, A + AB = A, and the distributive law (derived on screen; AAC's identities pages to be quoted, gaps). De Morgan as a picture first: "an AND gate with all inputs inverted (a Negative-AND gate) behaves the same as a NOR gate", and an OR with inverted inputs behaves as a NAND (AAC, notes 4.3); "An AND with both inputs bubbled behaves as a NOR, which is De Morgan's law drawn rather than written" (SECONDARY, notes 2.6). Then written: (AB)′ = A′ + B′ and (A + B)′ = A′B′, each checked by its table. Why simplify: "If equivalent function may be achieved with fewer components, the result will be increased reliability and decreased cost of manufacture" (AAC), with "higher operating speed (less delay time from input signal transition to output signal transition), less power consumption, less cost, and greater reliability" (AAC, notes 4.3). The same for relays: "simplest defined as requiring the fewest relay contacts to implement" (AAC, notes 4.3). Example: a generator breaker's close condition, close allowed = (bus dead + in sync)·(shore breaker closed)′, written from Generators lesson 5 and Switchboards lesson 6's rules and labelled an example, not any board's scheme. As a rung it is two contacts in parallel, in series with a normally closed contact from the shore breaker (derived on screen). Typed: simplify an expression; apply De Morgan; count the gates saved. |
| 4 | Designing from a truth table: the two-out-of-three vote | Opening puzzle: light the alarm when any two of three channels say trip; build it from a tray of gates by trial. Words to table to expression is the hard step: the concept inventory ranks converting a verbal specification to a Boolean expression among the most important and most difficult (notes 6.1). Sum of products: one AND term for each row that gives 1, ORed together (derived on the table). The map: "Karnaugh maps reduce logic functions more quickly and easily compared to Boolean algebra" (AAC); "At four input variables, Boolean algebra becomes tedious" (AAC, notes 4.4). Columns run 00, 01, 11, 10 so neighbours differ by one bit; "Note the jump when you go from input 011 to 100 ( most mistakes made here" (CSE 369, notes 4.4). Loops: powers of two, as big as possible, wrapping round the edges (saved tool results, gaps). The vote: F = AB + BC + AC (computed from the map). Lowest cost: "the lowest number of gates with the lowest number of inputs per gate" (AAC, notes 4.4). Where it is used: "2oo3 evaluation means that two out of three sensors have to trigger" (Siemens, notes 7.3); "In MooN notation, M is the number required and N is the number available" (SECONDARY, notes 7.3); it is "used to balance the need to detect a real demand against the risk of spurious trips" (SECONDARY, notes 7.3); Pearson names "majority voting" (SECONDARY, notes 2.4). One channel stuck at 1: F becomes A + B, a one-of-two; stuck at 0: F becomes AB, a two-of-two (both computed). The four-input map: 16 cells, corners that touch (one SHOW, two DO). Don't-cares in one line (gaps). NAND alone: "NAND and NOR gates possess a special property: they are universal" (AAC, notes 4.4); "The DeMorgan equivalent representations of NAND and NOR enable a sum of products" (Dartmouth, notes 4.4); the vote redrawn as NAND-NAND by moving lesson 3's bubbles, still four gates (computed). NOR alone named. Typed: the expression from a table; the simplest form from a map; the NAND count. |
| 5 | Binary and hexadecimal | Recall: 2⁵ (Powers and roots lesson 1: 32, not 10). Opening puzzle: how many patterns can four lamps show? Count them (16). Place value in base 2: each place is worth twice the one to its right, 1, 2, 4, 8, so 1011 is 8 + 2 + 1 = 11 (computed); each digit's worth comes from its place, not its face (the face-value idea, from a study of children, used only as a reminder, notes 6.1). n bits give 2ⁿ patterns, 0 to 2ⁿ − 1: 4 bits 16, 8 bits 256 (computed); the "range of n-bit numbers" is Pearson's line (SECONDARY, notes 2.4). Bits needed for N states is log₂ N rounded up: 1000 states need 10 bits (computed, Exponentials lesson 4). Hex: "with hexadecimal, the binary bits are grouped in four’s" because 2⁴ = 16 (AAC), and it is popular because "binary bit groupings in digital equipment are commonly multiples of eight" (AAC, notes 4.5). 0x3F = 0011 1111 = 63; 0xFF = 255 (computed). Signed numbers, weight first, recipe second: the top bit's weight is negative, "the negative weight bit being the fourth bit (place value of negative eight)" (AAC, notes 4.5), so 4 bits run from −8 to +7 and 1011 is −8 + 2 + 1 = −5 (computed). Then the recipe and why it works: "simply invert all the bits of that number ... and then add one" (AAC, notes 4.5). The same pattern, 1011, is 11 or −5: the bits do not say which; the reader does. BCD in one line, pending a quote (gaps). Typed: binary to decimal and back; hex to binary; the 8-bit pattern for −5 (11111011, computed); the range of 8 signed bits (−128 to +127, computed). |
| 6 | Adding with gates | Recall: 7 + (−5) (Negative numbers lesson 3: 2). Opening puzzle: add 0110 and 0111 on paper, column by column, carrying (1101, computed). The half adder: "The Σ column is our familiar XOR gate, while the C out column is the AND gate" (AAC, notes 4.6). It cannot take a carry in, so: "Our adder needs three inputs; a, b, and the carry from the previous sum" (AAC), built from two half adders, with a carry out when the first half adder carries or when its sum and the carry in are both 1 (AAC, notes 4.6). Chained: "4-bit adder made from 4 full-adder units each being combinations of half adder units made from discrete gates" (Pearson International, notes 2.3). The carry passes stage to stage, so the last bit waits for the first (shown; "ripple-carry" is the scope's name, its delay named, not timed). Overflow: an answer that "exceeds the magnitude which can be represented with the allotted number of bits" (AAC, notes 4.6). The surprise step: predict 17 + 19 in six bits; the answer "is actually equal to -28" and "not +36" (AAC, notes 4.6). On the wheel: two positives that land negative have overflowed (derived from lesson 5's wheel). 0110 + 0111 read as signed 4-bit is 6 + 7 giving −3, overflow (computed). Subtraction: "we can perform the operation of subtraction with the same technique simply by making one of the numbers negative" (AAC, notes 4.5): flip B's bits and set the first carry to 1. 7 − 5 is 0111 + 1011 = 1 0010; drop the carry, 2 (computed). Where it is used: "the centerpiece of the CPU is the ALU, or Arithmetic-Logic Unit" (Nand2Tetris, notes 2.2); adders "(half, full, n- bit)" in Pearson HN (SECONDARY, notes 2.4). Typed: a 4-bit sum; whether it overflows signed; a subtraction by complement. |
| 7 | Memory: the latch and the flip-flop | Recall: Stop pressed while Start is held (Motor control lesson 1: the coil drops; stop wins). Opening puzzle: a button that remembers; press and let go of S; what does the lamp do? Feedback: with an OR's output fed back to its input, "this circuit will “latch” in the 1 output state after any time that A is 1", and with A at 0 the output depends on "the circuit’s prior state" (AAC, notes 4.7). "It is called “bistable” because it can hold stable in one of two possible output states" (AAC, notes 4.7). The SR latch: "wire two NOR gates in such a way that the output of one feeds back to the input of another, and vice versa" (AAC); S sets, R resets, both 0 holds, and "having both S and R equal to 1 is called an invalid or illegal state" (AAC, notes 4.7). Your seal-in, side by side: "A practical application of an S-R latch circuit might be for starting and stopping a motor", and the seal-in circuit "performs much the same function as the S-R latch" (AAC, notes 4.7); "the word “seal” meaning essentially the same thing as the word latch" (AAC, notes 4.7). The rung lets Stop win; the NOR latch has no winner (derived from the two). A gate versus a latch: same inputs, one answer for the gate, two for the latch depending on history; "Some students believe that combinational logic has state" (notes 6.1). The gated latch: "a logic-low on E places the latch in its retain-the-previous-output mode" (AAC, notes 4.7). The D latch is "nothing more than a gated S-R latch with an inverter added to make R the complement (inverse) of S" (AAC), so no invalid state, and "An application for the D latch is a 1-bit memory circuit" (AAC, notes 4.7). Edge triggering: an edge-triggered D circuit is "a D flip-flop. The enable signal is renamed to be the clock signal" (AAC, notes 4.7); "On the rising edges of the clock signal, the data input is sampled and passed to the Q output" (AAC, notes 4.7). JK in one screen: Pearson's "JK including master-slave JK" (notes 2.3), with J = K = 1 toggling (AAC's "toggle" mode, notes 4.8). A register: "Eight D flip-flops controlled by the rising or falling edge of the same clock signal can function as a one-byte (8-bit) register" (AAC, notes 4.7), one state of 256 (computed). A real latch: TI's NAND chip "used to create an active-low SR latch" for a tamper alarm whose "output remains HIGH until the system controller addresses the event" (TI, notes 4.7, 7.2). Typed: Q after a sequence of S and R; Q after clock edges from a timing diagram; states for three flip-flops (8). |
| 8 | Counters, registers and conversion | Recall: a display's resolution (Statistics lesson 2: its smallest step). Opening puzzle: step a clock into four lamps; predict the next pattern; which lamp blinks slowest? A counter: "connect the clock input of each flip-flop to the Q output of the flip-flop before it" (AAC, notes 4.8), each in toggle mode, and binary counting is "the same divide-by-two frequency pattern" (AAC, notes 4.8). Four stages count 0 to 15 and divide the clock by 16: an example 1 kHz clock gives 62.5 Hz at the last stage (computed). The ripple: "the output bits will “ripple” in sequence from LSB to MSB" (AAC), so 0111 to 1000 passes through false counts, "ripple from 0111 to 0110 to 0100 to 0000 to 1000" (AAC, notes 4.8). A synchronous counter's bits "change state simultaneously, with no ripple" (AAC, notes 4.8). The four bits are one count, one state: "the system has only one composite state encoded by the flip-flops" (notes 6.1). A running-hours counter, as "counters applied as timers" (SECONDARY, notes 2.4): 16 bits reach 65,535 hours, about 7.5 years; 100,000 hours needs 17 bits (computed, example). A shift register moves every bit one place each clock, used for "shift registers applied to serial data transmission" (SECONDARY, notes 2.4; its working to be quoted, gaps). Conversion: a DAC turns a count into a voltage and "incrementing the code applied to a higher resolution DAC produces smaller step sizes in the analog output" (Analog Devices, notes 4.8). Resolution: "An n-bit ADC has a resolution of one part in 2 n", so a 12-bit ADC on 10 V steps "10 VDC/4096 = 0.00244 VDC = 2.44 mV" (Digilent, notes 4.8); "overall voltage measurement range divided by the number of discrete voltage intervals" (lab manual, notes 4.8). An 8-bit converter on 10 V steps 39 mV (computed). The other count: "10 bits gave us 1023 steps" (AAC, notes 4.8), contested and shown. A counting ADC: the counter drives the DAC until the staircase passes the input (AAC's digital ramp page, gaps). Sampling: the "Nyquist frequency , equal to one-half of the ADC’s sample frequency" (AAC); above it "the converter will output a digitized signal of falsely low frequency" (AAC, notes 4.8); in practice "sample rates must be (sometimes much) greater than twice the highest frequency" (Analog Devices, notes 4.8). To see a six-pulse drive's 13th harmonic at 50 Hz, 650 Hz, sample well above 1300 Hz (computed, Electronics lesson 8). A slow tank level needs only "a very slow sample frequency" (AAC, notes 4.8), one line. A digital meter: a "6-digit" voltmeter on 1 V steps "0.000001 V" (SECONDARY, notes 4.8); a meter uses a dual-slope converter, "dual slope, e.g. digital multimeter" (Pearson, notes 2.3), named. One line: Electronics lesson 7's PWM pulses are timed by counters like these. The last screens are a mixed set from the whole course. Typed: the frequency out of n stages; bits for a count; the step size for n bits and a range; the lowest safe sample rate. |

## 3. Can it be taught mostly visually, through interaction?
**Yes** (RUNBOOK section 0, item 3). Every idea here is a switch you flip and an output you watch:
a lamp, a table row, a carry, a stored bit, a trace. So these are steps lessons of about 12
screens, short SHOW screens and a DO screen after each, one main picture per lesson and still
drawings elsewhere. The typed puzzles carry the working on paper. The research supports three choices
for all eight pictures. Predict before you play, because generating a prediction beats judging an
answer afterwards, and the surprise when it is wrong is what is learned (notes 6.2). Fill the whole
table, because students are good with truth tables but weak at reasoning by exhausting the cases
(notes 6.1). And always show the stored values, because students skip a flip-flop's effect when a
timing diagram does not show it (notes 6.1). Every step has a `still` or `read` for the read-through
and your Book.

- **Lesson 1, the rung and its table.** A ladder rung between two rails, with a tray of contacts:
  normally open, normally closed, and push buttons that spring back. Drop contacts in series or in
  parallel; tap a contact to operate it. Each contact carries a teal 1 or 0, and the path that
  carries current is bold ink to a lamp or coil. Every new pattern you try writes its row in a truth
  table beside the rung, and a counter shows the rows not yet tried. A "show as gates" switch draws
  the matching gate circuit underneath: series becomes AND, parallel OR, a normally closed contact
  NOT. A preset loads a three-contact start permissive; another loads a reversing pair with its
  interlock contacts. The seal-in preset draws its contact with a dashed outline and a note: this one
  remembers, lesson 7. *Why:* the rule is AAC's own, "Series contacts are equivalent to an AND gate"
  and the rest (notes 4.1), and you wire it every day, so the picture is your rung with the gate
  drawn under it. The untried-rows counter answers the concept inventory's finding that students use
  tables but not "proof by exhaustion" (notes 6.1): a rung is AND only once all four rows say so.
- **Lesson 2, the gate bench.** One gate, two input switches (three for AND, OR, NAND and NOR
  in a three-input mode), an output lamp. A picker steps through the seven gates. Each is drawn twice, the
  distinctive shape and the IEC rectangle with its label (&, ≥1, =1, =, 1), and the truth table's row
  for the current inputs is lit. A bubble toggle on the output turns AND into NAND in front of you. An
  input can be set to "floating", and the lamp flickers red. A second card holds a small circuit of
  two or three gates; every wire shows its value as you flip the inputs, and you fill its table row
  by row. *Why:* Brilliant opens by "predicting the output of circuits" (notes 1.1), and a single gate
  you can flip is that prediction made physical. Drawing both symbols side by side answers Pearson's
  BS, IEC and ANSI line (notes 2.3). The bubble toggle is the convention "a small circle means invert"
  (SECONDARY, notes 2.6). Showing every wire's value applies the hidden-values finding (notes 6.1).
  The floating input is TI's rule (notes 4.7), shown as the one input state that is not a 1 or a 0.
- **Lesson 3, two circuits, one table.** AAC's five-gate circuit on the left and an empty bench on
  the right, the same inputs feeding both. One truth table shows both outputs, with a tick on each
  row where they match. Apply a rule from a card (A + AB = A, the distributive law, De Morgan) and
  the right-hand circuit redraws, the gate count falls, and the ticks stay. Drag a bubble from a
  gate's output back across it onto its inputs, and the gate changes shape, AND to OR. Two bubbles
  meeting on one wire cancel. A preset loads the generator breaker's close condition as gates.
  *Why:* the lesson's claim is that a shorter circuit "performs the same function" (AAC, notes 4.3),
  and a table of ticks shows that claim row by row, which is how the notes say De Morgan should be
  proved (notes 4.3). Moving bubbles is De Morgan "drawn rather than written" (SECONDARY, notes 2.6),
  and the gate count makes "fewer components" (AAC, notes 4.3) a number you watch fall.
- **Lesson 4, the vote board.** Three channel switches feed the board. On the left the truth table
  of the vote; on the right the Karnaugh map, columns 00, 01, 11, 10. Tap a row and its cell lights,
  with the 011 to 100 jump marked. Drag loops round 1s: a loop of 1, 2 or 4 cells is accepted, a loop
  of 3 or a diagonal pair turns red. Each loop writes its term and builds its AND gate, and the OR
  collects them. Flip the channels and the lamp follows. Stick a channel at 1 or at 0 and the board
  reports the vote that is left. A switch redraws the circuit in NAND gates alone. A four-input mode
  gives 16 cells, and a loop can wrap from one edge to the other. *Why:* the map's whole point is that
  neighbours differ by one bit, and the column order is where "most mistakes made here" (CSE 369,
  notes 4.4); lighting the cell for each row puts the jump under your finger. Red for an illegal loop
  catches the grouping rules (gaps). Sticking a channel shows the reason a two-out-of-three vote is
  chosen, "to balance the need to detect a real demand against the risk of spurious trips"
  (SECONDARY, notes 7.3), without any claim about a real system. The NAND redraw uses lesson 3's
  bubbles, so universality (AAC, notes 4.4) is seen, not told.
- **Lesson 5, the bit row and the number wheel.** A row of bit switches, a slider from 1 to 8 bits,
  each place's weight above it in teal. The value is the sum of the lit weights, written as a sum,
  and a hex digit sits under each group of four. A pattern counter shows 2ⁿ and doubles with each bit
  you add. A wheel of all the patterns sits beside it. The "signed" switch turns the top weight to its
  negative, −8 for four bits, and the wheel relabels: the patterns stay put, the numbers on the top
  half turn negative. A "negate" button runs invert-then-add-one, one step at a time, and lands on
  the opposite point of the wheel. *Why:* students convert well but "struggled to explain why
  conversion techniques worked", and recite invert and add one without knowing why (Illinois, notes
  6.1). So the weight comes first, shown as a sum, and the recipe second, as a move on the wheel
  (notes 4.5, 6.1). The wheel is also lesson 6's overflow, waiting.
- **Lesson 6, the adder chain.** Two rows of four input bits (a switch makes six, for AAC's
  example), four full adders in a chain from right to left, carries as wires between them. Press add:
  the carry wire into each stage lights in turn, slow enough to follow, and each sum bit appears as
  its stage settles. Readouts give the answer unsigned and signed, and lesson 5's wheel shows the
  jump. An overflow lamp goes red when the signed answer is wrong. Tap any full adder to open it: two
  half adders, each an XOR and an AND, and an OR for the carry. The "subtract" switch draws a NOT on
  each B input and sets the first carry to 1. *Why:* Brilliant and Pearson both build up from the half
  adder to the chain (notes 1.1, 2.3), and opening a block into its parts is that hierarchy under your
  finger. The walking carry shows why the last bit waits. The overflow lamp is the lesson's surprise:
  17 + 19 reading as −28 (AAC, notes 4.6), and surprise drives learning (notes 6.2).
- **Lesson 7, the latch beside the seal-in.** Left, your rung: Stop (normally closed), Start
  (normally open), the coil, and the seal-in contact. Right, two NOR gates, each output crossing to
  the other's input, S and R buttons, Q and Q̄ lamps. Press and release Start and S; both hold. Press
  Stop and R; both drop. Press both together: the rung's Stop wins, and the latch shows Q and Q̄ both 0
  in red. A box under each always shows the stored bit. Then the latch grows: an enable input, then
  an inverter that makes it a D latch, then a clock button you step. A timing diagram draws as you
  go, clock, D and Q, with each rising edge marked; change D between edges and Q waits. *Why:* AAC
  draws this exact comparison, "starting and stopping a motor" with a seal-in that "performs much the
  same function as the S-R latch" (notes 4.7), so the first minute rests on a circuit you already
  trust. The stored-bit box answers the hidden-values finding, and pressing the same inputs with
  different histories answers "combinational logic has state" (Illinois, notes 6.1). D first, as the
  state paper suggests (notes 6.1).
- **Lesson 8, the counter that measures.** A clock you step or run into four toggle flip-flops.
  Their lamps show the count in binary and decimal, and four traces below each run at half the
  frequency of the one above. A "slow motion" switch stretches each change so the ripple's false
  counts, 0110, 0100, 0000, flash before 1000; a synchronous switch makes them vanish. Then the count
  drives a staircase: each count adds one step of range ÷ 2ⁿ volts, with a bits slider and a step
  readout. Set an input voltage; a comparator stops the count when the staircase passes it, and the
  count is the reading. A last card: a sine you set the frequency of, sampled at a rate you drag. The
  samples join into the wave they suggest; below twice the sine's frequency that wave is slower than
  the real one and turns red. *Why:* binary counting is "the same divide-by-two frequency pattern"
  (AAC, notes 4.8), and stacked traces show it as one picture. The slow-motion ripple is AAC's own
  "0111 to 0110 to 0100 to 0000 to 1000" (notes 4.8). The staircase joins the counter to the
  converter, so resolution is the height of one step you can see (Digilent, notes 4.8). The sampling
  card makes "falsely low frequency" (AAC, notes 4.8) something you produce with a drag.

## 4. What else
- **Benchmark (notes 1, 2).**
  - **Brilliant's Digital Circuits:** 32 lessons, 375 exercises in seven levels: logic gates, circuit
    design, truth tables, binary addition, computer addition, logical statements, NAND and NOR
    (notes 1.1). It assumes no prior knowledge and ends with an adding machine. It teaches no Boolean
    algebra, no Karnaugh maps, no hex, no two's complement and no memory (notes 1.1). What happens
    inside each lesson is UNCONFIRMED; the page lists titles only (notes 1.1, 9). It sits in
    Brilliant's Technology, Logical Reasoning and Science paths (notes 1.2).
  - **All About Circuits, Volume IV:** 17 chapters, from numeration and binary arithmetic through
    gates, switches, relays and ladder logic, Boolean algebra, Karnaugh maps, combinational functions,
    multivibrators, counters, shift registers and conversion (SECONDARY catalogue for the chapter
    list, notes 2.1). It is the only source that puts ladder logic before Boolean algebra, and it
    carries most of this course's quotes.
  - **Pearson BTEC Level 3:** the six gates with BS, IEC and ANSI symbols, TTL and CMOS; minimising
    "at least three inputs and five gates" with Karnaugh maps and De Morgan; R-S, D and JK
    flip-flops, three-stage counters and a shift register (notes 2.3). Its delivery guide orders it
    gates, then minimisation, then sequential logic (notes 2.3). This is the best public line on
    level 3 and sets the depth here.
  - **Pearson HN Unit 20 and Unit 4067:** majority voting, binary and hex, the range of n-bit
    numbers, De Morgan and Karnaugh maps, SR latches from NAND or NOR, D and JK, counters, shift
    registers, timing diagrams; designs capped at four inputs and ten gates (SECONDARY college
    copies, notes 2.4). This course leaves you at or ahead of those lines, not past them.
  - **Nand2Tetris:** every gate from NAND, then adders and the ALU, then memory (notes 2.2). It is a
    computer science course; only its first three projects matter, and its pace assumes a simulator.

  What they lack that you need: the bridge from contacts you wire to gates (only All About Circuits
  has it), and the converters at the edge of a digital meter. Lesson 1 and lesson 8 add them.
- **His aim (notes 3).** You have no syllabus for the Navy courses ahead, so the course is planned
  against public standards, and where that is a guess it says so.
  - **ST0276, Maritime mechanical and electrical mechanic:** "testing, fault diagnosis and maintenance
    of electrical, mechanical and fluid power equipment on ships and submarines", including
    "electronic equipment including programmable logic controllers" (notes 3.1).
  - **ST0457, Engineering technician:** "general engineering/manufacturing mathematical and
    scientific principles" (notes 3.1). **ST0154:** "Diagnose and determine the cause of faults in
    electrical plant and equipment" (notes 3.1). **ST1426** puts PLCs with the control and
    instrumentation option, not the electrical one (notes 3.1), which is why they stay a one-line
    example here.
  - **STCW A-III/6 and MSN 1860 (electro-technical officer):** "Fundamentals of electronics and power
    electronics", "Fundamentals of automation", "Main features of data processing", and "Function and
    performance tests of" monitoring, control and protective devices (notes 3.4). Digital logic is not
    its own line; it is the base under all four. The US guideline's line on "logic diagrams" was not
    quoted (UNCONFIRMED, notes 3.4).
  - **My guess:** your Level 3 course will meet logic as diagrams to read and equipment to test:
    logic cards, alarm and monitoring panels, controllers. This course gives you what is inside them,
    so a logic diagram reads as rungs you already know and a fault reads as a row of a table.
- **Starting point (notes 5.1, 9).** Nothing below is taught again; each is used with a one-line
  reminder. The notes left the earlier lesson numbers UNCONFIRMED; I checked each against its brief.

  | Idea | Earlier lesson | Used here |
  |---|---|---|
  | Three-wire control, seal-in, normally closed stop | Motor control 1 | Lessons 1 and 7 |
  | Interlocks and reversing | Motor control 2 | Lesson 1 |
  | Reading a ladder, coils and contacts | Reading drawings 3 | Lesson 1 |
  | Transistor fully on or off | Electronics 4 | Lessons 1 and 2 |
  | Harmonics as multiples of the supply | Electronics 8 | Lesson 8's sample rate |
  | Series as AND, parallel as OR, for reliability | Statistics for engineers 5 | Lessons 1 and 3 (named only) |
  | Resolution as a display's smallest step | Statistics for engineers 2 | Lesson 8 |
  | 2ⁿ; 2⁰ = 1 | Powers and roots 1 and 2 | Lessons 1, 5 and 8 |
  | Doubling; log₂ as the power you need | Exponentials and logarithms 1 and 4 | Lessons 5 and 8 |
  | Adding a negative; taking away | Negative numbers 3 to 5 | Lessons 5 and 6 |
  | Closing a set onto a board; interlocked board | Generators 5; Switchboards 6 | Lesson 3's example |
  | Frequency and period | AC circuits 1 | Lesson 8's dividing |

  From your trade: contacts, relays, contactors and the control circuits you wire and fault-find.
- **Where it is used (each cited before a lesson uses it).** Public, general equipment only;
  nothing about any naval vessel (notes 3, 7).
  - **Contacts as logic (1):** permissives in series and interlocks (AAC, notes 7.1); PLCs among a
    ship's electronic equipment (ST0276, notes 3.1), one line.
  - **Gates (2):** the SN74HC00 NAND chip and its families (TI, notes 2.5); chips of "vast collections
    of transistors" (OpenStax, notes 2.7).
  - **Algebra (3):** fewer gates and fewer relay contacts for speed, power, cost and reliability
    (AAC, notes 4.3).
  - **Design (4):** two-out-of-three voting (Siemens, Kenexis, NI; Mangan and Tagsight SECONDARY,
    notes 7.3); majority voting in Pearson HN (SECONDARY, notes 2.4).
  - **Numbers (5):** hex for 8, 16, 32 and 64-bit groups (AAC, notes 4.5); data processing (MSN
    1860, notes 3.4).
  - **Adders (6):** the ALU at the heart of the CPU (Nand2Tetris, notes 2.2); adders in Pearson HN
    (SECONDARY, notes 2.4).
  - **Memory (7):** the motor start-stop seal-in (AAC, notes 4.7, 7.1); the tamper latch (TI, notes
    7.2); a byte register and a memory bank (AAC, notes 4.7).
  - **Counters and conversion (8):** counters as timers and shift registers for serial data
    (Pearson HN, SECONDARY, notes 2.4); the 12-bit ADC (Digilent, notes 4.8); the meter's dual-slope
    converter (Pearson, notes 2.3, 7.2); a slow tank level (AAC, notes 4.8), one line.
- **The mistakes to catch, each with a DO screen and its own hint.** Each is marked with how strong
  its source is.
  - **Lesson 1, judging a rung from two rows:** students are "proficient with the standard tools of the
    discipline (e.g., truth tables)" yet struggle with "proof by exhaustion" (Illinois concept inventory,
    notes 6.1). A DO screen: the
    lamp lit on both patterns you tried; is it AND? Not until all four rows are in.
  - **Lesson 1, a contact inverting an output:** "A relay must be used to invert the output of a logic
    gate function" (AAC, notes 4.1). A DO screen asks how to make a whole rung's result NOT. A
    textbook point, not a counted mistake.
  - **Lesson 1, a pressed Stop read as a closed contact:** my reading of AAC's normally closed NOT
    (notes 4.1). A DO screen asks for the rung's value with Stop pressed.
  - **Lesson 2, a floating input taken as 0:** TI's "Do not leave standard CMOS inputs floating"
    (notes 4.7). A maker's caution. A DO screen offers an unused input left open.
  - **Lesson 2, a gate that remembers:** "Some students believe that combinational logic has state"
    (Illinois, notes 6.1). A DO screen gives the same inputs after two different histories.
  - **Lesson 3, 1 + 1 = 2:** "Boolean numbers are not the same as binary numbers" (AAC, notes 4.3).
    A DO screen asks for 1 + 1 in Boolean.
  - **Lesson 3, a simplified circuit trusted without a check:** the proof-by-exhaustion finding
    again (notes 6.1). A DO screen shows a "simplified" circuit that differs on one row.
  - **Lesson 4, the axes in counting order:** "Note the jump when you go from input 011 to 100 ( most
    mistakes made here" (CSE 369, notes 4.4). A DO screen gives a map with 10 and 11 swapped.
  - **Lesson 4, from words to an expression:** ranked among the most important and most difficult
    skills (Illinois, notes 6.1). Two DO screens start from a sentence, not a table.
  - **Lesson 4, loops of three, diagonals, no wraparound:** in the saved tool results, not yet in
    the quotes (gaps). A DO screen per slip once quoted; until then taught as checks.
  - **Lesson 5, converting without knowing why:** students "struggled to explain why conversion
    techniques worked" (Illinois, notes 6.1). A DO screen asks why each place is worth twice the
    last.
  - **Lesson 5, invert and add one as a spell:** "When asked to explain why the conversion works,
    students were again at a loss" (Illinois), and "many students have extreme difficulty understanding
    how the 2’s complement system works" (CITRENZ, notes 6.1). A DO screen asks for −5 by weights
    before the recipe is shown.
  - **Lesson 5, a digit worth its face:** "many children apparently believe that each digit actually
    represents only its face value" (notes 6.1). A study of children, used only as a reminder, not as
    a claim about you. A DO screen reads 1000 in binary.
  - **Lesson 6, an overflowed answer trusted:** 17 + 19 "is actually equal to -28" (AAC, notes 4.6).
    The surprise screen: predict, then see it.
  - **Lesson 7, the number of states set by the inputs:** students "assert that the number of inputs
    or outputs of a circuit would affect how many states a sequential circuit might have" (Illinois,
    notes 6.1). A DO screen: three flip-flops with one input, how many states?
  - **Lesson 7, the stored bit skipped:** "Subjects routinely skipped over the effect of the
    flip-flops ... because the values of the flip-flops were not explicit in the timing diagrams"
    (Illinois state paper, notes 6.1). A DO screen hides Q and asks for it after three edges.
  - **Lesson 7, S and R both 1:** "called an invalid or illegal state" (AAC, notes 4.7). A DO screen
    offers it as a way to clear the latch.
  - **Lesson 8, each flip-flop as its own state:** "the system has only one composite state encoded by
    the flip-flops" (Illinois, notes 6.1). A DO screen asks how many states a four-bit counter has.
  - **Lesson 8, exactly twice is enough:** "sample rates must be (sometimes much) greater than twice
    the highest frequency" (Analog Devices, notes 4.8). A DO screen offers a sample rate of exactly
    twice.
  - **Lesson 8, an aliased reading trusted:** "falsely low frequency" (AAC, notes 4.8). A DO screen
    gives samples of a fast wave that look slow.
  - **Not stated as common:** no source counts these, so they are taught as checks, not as cited
    mistakes.
    - XOR read as OR when both inputs are 1.
    - De Morgan as (AB)′ = A′B′, keeping the operator.
    - 4 bits holding 16 as their largest number, not 15.
    - A half adder used where a carry comes in.
    - The carry out of an unsigned add mistaken for signed overflow.
    - A ripple counter's false counts mistaken for a fault.
    - A latch and a flip-flop treated as the same thing.
    - More bits mistaken for more accuracy rather than finer steps.
- **Size and cost.** 8 lessons of about 12 screens on the agreed settings (CLAUDE.md).
  - The last two courses measured about 11.0M and 11.1M tokens for eight lessons, about 1.4M a
    lesson (docs/plans/maths-queue.md). The pictures here are switch boards, gate circuits, tables,
    a map and timing traces: light to draw, but each needs a small logic simulator behind it. So I
    estimate about 1.1M to 1.35M a lesson.
  - That is about 8.8M to 10.8M for the course, plus about 0.3M for the plan and the research top-up
    (the gaps below). The research itself is done (181 quotes from 56 saved tool results).
  - The full process measured on Fractions lessons 4 to 8 was about 1.65M a lesson, about 13.2M for
    eight.
  - Each build's real cost is reported to you.
- **Lesson 1 first.** Lesson 1 is built and checked before the others (about 1.2M, plus the plan).
  Because you approved the build, the rest follow without waiting for you to try it.
- **Left for later courses, with a one-line look ahead where it fits:**
  - **Circuit analysis** (built alongside, Electrical principles): how fast a logic edge rises, as
    an RC transient; what a gate's input and output look like as a network; solving the R-2R ladder.
    Lesson 6 names propagation delay without timing it, and lesson 8 names the R-2R ladder; both say
    in one line that Circuit analysis owns the working.
  - **Measurement and test instruments** (Testing and maintenance, planned): how a meter's dual-slope
    converter and an oscilloscope's sampling work, and how far to trust a reading. Lesson 8 names the
    dual-slope converter only. Where it goes is my guess from its blurb.
  - **Your Level 3 course next year:** whatever logic panels and controllers it covers as equipment.
  - **Not deferred, left out:** instrumentation and control (sensors, transmitters, 4-20 mA, PID,
    filters, calibration), which you turned down; PLC and microcontroller programming and HDL
    (Pearson HN 4067 has them, notes 9); finite-state machine design; multiplexers, decoders and
    encoders beyond a name; memory chips; ADC types beyond a name (flash, successive approximation,
    named once, notes 2.1); octal; Gray code beyond the map's axes; safety integrity levels and any
    plant protection.
- **Gaps to close at build time.** None blocks lesson 1.
  - **In the saved tool results but not in `quotes.json`; quote before the screen goes in:** the
    Karnaugh grouping rules (powers of two, no diagonals, wraparound, Gray order) from Dartmouth's
    and Silicon Ages' pages (tool result 19); XNOR as "High when its two inputs agree" from
    logicgates.org (tool result 09); BCD, from AAC's seven-segment decoder line and Silicon Ages'
    don't-cares (tool results 03 and 19); AAC's digital ramp ADC, the counter and DAC with a
    comparator (tool result 03). If a quote cannot be made, the screen says less.
  - **Not found; fetch at build or derive on screen:** AAC's Boolean identities pages (lesson 3's
    rules are proved by tables meanwhile); AAC's shift register introduction (lesson 8); the JK
    flip-flop's table (AAC's J-K page; only its toggle mode is quoted, notes 4.8); a rule for
    detecting signed overflow (derived from the wheel); the alias frequency (computed from the
    samples on screen).
  - **Left out until a source gives them:** logic voltage thresholds (AAC's page title only, notes
    2.1); contact bounce and the latch that cures it (AAC's page title only, notes 2.1). Bounce would
    be a good screen in lesson 7 for an electrician; it goes in only with a quote.
  - **Symbols:** every symbol statement is SECONDARY (logicgates.org, Wikipedia); the texts of IEC
    60617 and IEEE 91 were not read (UNCONFIRMED, notes 2.6, 9).
  - **Lesson 4:** the Dartmouth line that NAND and NOR equivalents "enable a sum of products" stops
    before saying NAND-only (UNCONFIRMED, notes 4.4); universality is AAC's and the NAND redraw is
    derived from lesson 3. The API 670 voting text was cut off and is not used (UNCONFIRMED, notes
    7.3).
  - **Lesson 8:** the running-hours counter is an example built on Pearson's "counters applied as
    timers" (SECONDARY); no maker's hours meter is quoted. The 6-digit voltmeter is SECONDARY (notes
    4.8). The ADC step count is CONTESTED (notes 4.8) and taught as two conventions.
  - **Throughout:** the content of Brilliant's lessons, Nexperia's logic guide, the ST1403 and naval
    technician standards and the CACM description of Nand2Tetris are UNCONFIRMED (notes 9). The
    Pearson HN lines are from college copies (SECONDARY, notes 2.4).
  - **Nothing naval.** The 2015 Royal Navy apprenticeship standard is used only for the public
    wording of the job (notes 3.2). No naval or submarine source was used for content, and the SMQ
    books on your Drive were not read.
