# Module 12: Digital circuits and systems (course brief)

Stage 3, Level 4, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 11
(transistors as switches). Never re-teach it; use it. The existing Digital circuits course
(docs/courses/electrical/digital-circuits) has pictures to borrow ideas from; never copy its words.

## 1. The overall topic
How switches become logic, logic becomes arithmetic and memory, and those scale into a processor, built from the bottom
up so there is no magic inside a CPU: number systems, gates, Boolean algebra and Karnaugh maps, combinational circuits,
flip-flops and clocked circuits, and the parts of a computer. Combinational outputs depend only on the inputs now;
sequential circuits remember, and change on a clock edge.

## 2. Lessons, in order (seven)
1. **Numbers in binary** (i1): binary, octal, hexadecimal and BCD; converting; two's complement for negative numbers;
   why a machine counts in twos.
2. **Gates from switches** (i2): AND, OR, NOT, NAND, NOR, XOR, XNOR from transistor switches and contacts he knows; truth
   tables; NAND as the gate that can build every other.
3. **Boolean algebra** (i3): the rules that let fewer gates do the same job; De Morgan's theorems read out in words.
4. **Karnaugh maps** (i4): grouping ones to find the simplest expression, for 3 and 4 variables; a two-out-of-three vote
   or an interlock as the example.
5. **Combinational circuits** (i5): half and full adders, multiplexers, demultiplexers, encoders and decoders; four full
   adders chained into a 4-bit adder.
6. **Flip-flops and clocks** (i6): SR, JK and D-type flip-flops; the rising clock edge; timing diagrams; a start-stop
   latch he knows as the analogue.
7. **Registers, counters and processors** (i7): registers and counters stepped by the clock; the ALU, memory (RAM and
   ROM) and buses; how the switches of lesson 2 scale into a processor.

## 3. Taught visually, through interaction
Card lessons (K.lessonCard), 8 to 12 steps each. Core canvas (blueprint): a live logic gate, K-map and clocked timing
sandbox. A gate canvas with lit 0/1 signal lines and an auto-updating truth table, a 3- and 4-variable K-map, and a
stepped clock-edge timing diagram. Explore, quiz, synthesise: toggle the inputs of a half or full adder; freeze a D-type
just before a rising edge with a ? predicting Q; step the clock pulse by pulse to watch a 4-bit counter count.

## 4. Examples from Dan's work
Relay and contactor logic (a start-stop latch, interlocks), a PLC's inputs as bits, a fire or gas alarm's two-out-of-three
vote, a digital meter's display. Never claim how a submarine or the Royal Navy does it. Level 4.
