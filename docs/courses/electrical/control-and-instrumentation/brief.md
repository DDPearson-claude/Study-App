# Module 14: Control systems and instrumentation (course brief)

Stage 4, Level 5, of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). Builds on Module 6 (bridges,
Thevenin), Module 11 (transistors), Module 12 (logic and flip-flops) and Module 13 (Laplace, transfer functions). Never
re-teach them; use them. The existing Measurement course and the paused Instrumentation and control course on the
Electrical shelf (docs/courses/electrical/measurement) have ideas to borrow; never copy their words.

## 1. The overall topic
How a machine measures what it is doing and corrects itself: op-amps, sensors and signal conditioning, open and closed
loops, how a loop responds in time and in frequency, PID control and tuning, and the PLC that runs the plant.

## 2. Lessons, in order (seven)
1. **Op-amps** (i1): the two golden rules (no current into the inputs; with negative feedback the output does whatever
   makes V+ equal V−); inverting, non-inverting, summing and differential amplifiers; integrator and differentiator.
2. **Sensors and signal conditioning** (i2): transducers; the Wheatstone bridge with a strain gauge or RTD; the 4–20 mA
   loop (why 4 mA is the live zero); filtering; ADCs and DACs (resolution in bits).
3. **Open and closed loops** (i3): open loop against feedback; block diagrams and reducing them; the closed-loop
   transfer function G ÷ (1 + GH) as a rule.
4. **How a loop responds** (i4): rise time, overshoot, settling time and steady-state error on a step response; a Bode
   plot read in words (gain and phase against frequency); stability in outline.
5. **PID control** (i5): cruise control as the picture: P reacts to the error now, I removes the steady sag on a hill, D
   damps the overshoot; what each does to the step response.
6. **Tuning a loop** (i6): practical tuning, Ziegler-Nichols as the sources give it; signs of a loop tuned too hard or
   too soft.
7. **PLCs** (i7): inputs, outputs and the scan cycle; ladder logic rungs read like the control circuits he wires; a
   start-stop latch rung; timers and counters.

## 3. Taught visually, through interaction
Card lessons, 8 to 12 steps each. Core canvas (blueprint): a live PID loop tuner and PLC ladder simulator: a closed-loop
step-response graph with Kp, Ki and Kd sliders on a simulated motor-speed plant, a ? identifying rise time or settling
time on a frozen response, and a power-rail ladder rung with start and stop buttons that energise the coil scan by scan.
Modes for an op-amp circuit with live node voltages and a 4–20 mA loop.

## 4. Examples from Dan's work
Temperature and pressure transmitters on 4–20 mA, a strain-gauge or RTD bridge, a motor-speed loop on a VFD, a level
control on a tank, PLC rungs that mirror his start-stop circuits. Never claim how a submarine or the Royal Navy does it.
Level 5: build every step from what he knows.
