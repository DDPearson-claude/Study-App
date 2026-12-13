# Module 13: Engineering mathematics (course brief)

Stage 4, Level 5 (Foundation degree), of Dan's electrical curriculum (docs/courses/electrical/CURRICULUM.md). The maths
behind everything in Stages 1 to 3, taught inside the electrical work it serves (Dan, 8 Dec: every maths idea "in an
electrical context"). Builds on Module 5 (impedance, j), Module 6 (mesh, nodal, transients) and Module 11 (drives). The
Maths shelf has courses to borrow ideas from (docs/courses/maths: complex-numbers, matrices, calculus-fundamentals,
differential-equations); never copy their words.

## 1. The overall topic
Complex numbers for AC, matrices for networks, calculus for changing currents and voltages, differential equations for
transients, Laplace transforms as the shortcut that turns those into algebra, and Fourier series for harmonics. Every
equation is introduced through the circuit it describes: j as a 90° turn, Laplace as a shortcut, harmonics as the
distortion a drive puts on a supply.

## 2. Lessons, in order (seven)
1. **Complex numbers for AC** (i1): j as a 90° anticlockwise turn; rectangular (a + jb) and polar (r∠θ) forms and moving
   between them; multiplying and dividing in polar; Euler's form named once; impedances added and divided.
2. **Matrices for networks** (i2): writing a three-mesh network as a matrix; determinants; Cramer's rule; the
   calculator's matrix mode as the everyday tool.
3. **Rates of change in circuits** (i3): the derivative as a rate; i = C × dv/dt and v = L × di/dt read in words; the
   gradient of a sine is a cosine (why C leads and L lags, shown as calculus).
4. **Integration in circuits** (i4): the integral as an area; the average and RMS of a sine derived; energy as the
   integral of power.
5. **Differential equations for transients** (i5): the RC and RL first-order equations and their exponential solutions;
   the RLC second-order equation and its three cases, joined to Module 6's damping ratio.
6. **Laplace transforms** (i6): the shortcut that turns calculus into algebra; R, sL and 1 ÷ sC as impedances; a
   transfer function; partial fractions and the table back to time, one worked transient.
7. **Fourier series and harmonics** (i7): any repeating wave as a sum of sines; odd harmonics (3rd, 5th, 7th) building a
   square wave; total harmonic distortion (THD); why drives distort a supply.

## 3. Taught visually, through interaction
Card lessons, 8 to 12 steps each. Core canvas (blueprint): an interactive Argand plane and Fourier harmonic synthesiser:
a draggable complex vector (a + jb ⇄ r∠θ) with a "× j" button that turns it 90°; a multi-slider harmonic builder with a
live THD%; plus modes for a rate-of-change tangent on a sine, the area under a curve, and an s-domain circuit with a ? on
the impedance of L (sL) or C (1 ÷ sC).

## 4. Examples from Dan's work
Impedances of motors and cables, a three-mesh distribution network, a capacitor's charging current, the RMS of the mains,
a contactor coil switching off, a drive's harmonics on a supply (on many ships the drives are a large share of the load:
only as sources say). Never claim how a submarine or the Royal Navy does it. Level 5: build every step from what he knows.
