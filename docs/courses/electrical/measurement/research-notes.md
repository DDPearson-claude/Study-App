# Measurement and test instruments: research notes

Research stage RESEARCH-RUN measurement-2026-12-06. Shelf: Electrical, folder Testing and maintenance. Reader: Dan, an electrician and Royal Navy submariner going into marine engineering. Every quote below was copied by script from a Parallel Search result and passes `tools/eval/sources.mjs --quotes`. Flags: UNCONFIRMED means I could not get the exact words, so there is no quote and the brief should treat the point as a guess. SECONDARY means a trade site, blog or reseller, not the maker or the regulator. VENDOR means a maker's own note: it is right about its own instruments and may be silent about others.

Public sources only. Nothing here says how the Royal Navy or any boat does anything. Process instrumentation, control loops and PLCs are left out (Dan, 3 Nov), and named only where a sentence needs them. Insulation trending, polarisation index, thermography, vibration and motor current analysis are left to Maintenance and condition monitoring. Thevenin and transients are left to Circuit analysis.

## 1. Benchmark

### 1.1 Brilliant

I found no Brilliant course on electrical measurement. Circuits is the nearest: a first course with no prior knowledge, 31 lessons, 7 levels. Level 3 has one lesson called Measuring Voltage. Electromagnetism and Digital Circuits also turned up in search, and I did not read them. The search and fetch results can show what is there but not that nothing else exists, so UNCONFIRMED that no Brilliant course covers meters.

- **Brilliant Circuits: what the course is and its size** (1.1)
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits [VENDOR]
  - Quote: "Explore the physics behind electricity. 31 Lessons 394 Exercises"
- **Brilliant Circuits: the seven levels and their lessons in order** (1.2)
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits [VENDOR]
  - Quote: "Level 1 Circuits Current Loops Short Circuits Choosing Bulbs Splitting Current Level Review Level 2 Current The Path of Least Resistance Bulb Brightness Changing Current Different Bulbs Conserving Current Level Review Level 3 Voltage Voltage Measuring Voltage Voltage Around Paths Branched Voltage Level Review Level 4 Power and Resistance Power and Brightness Deducing Power Resistance Solving for Resistance Level Review Level 5 Circuit Analysis Predicting Current Controlling Current Combining Resistance Dividing Resistance Total Resistance Voltage and Resistance Level 6 Comparing Power Resistance and Brightness Relative Resistance Sharing Amps and Volts Parallel Volt Shares Power and Bulb Pairs Level 7 Analyzing Voltage Subtracting Volts Comparing Points Bulbs with Voltage"
- **Brilliant Circuits: course description** (1.3)
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits [VENDOR]
  - Quote: "Build an intuitive understanding of how electric circuits work, and the underlying concepts of current, voltage, resistance and power."
- **Brilliant Circuits: where it sits (no prior knowledge, no next step named)** (1.4)
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits [VENDOR]
  - Quote: "This course assumes no prior knowledge and teaches the key ideas needed to understand electricity and electric circuits, with some fun puzzles to solve along the way."

My reading: the Circuits level plan is current, then voltage, then power and resistance, then circuit analysis, then comparing power, then voltages. Lessons are short and puzzle-led. It sits at the very start of its path and assumes nothing, so it is far below Dan. It is a model for shape (small steps, a review at the end of each level) and not for content. I did not read its Measuring Voltage lesson, so whether it treats the meter as ideal is UNCONFIRMED.

### 1.2 The nearest public course on measurement

An undergraduate course is the nearest thing I found. NPTEL's Measurement and Instrumentation runs 12 weeks. It starts with the idea of measurement, then spends weeks 2 to 6 on analog meters, then transducers, then signal conditioning, then a last pair of weeks on digital meters, scopes and analysers.

- **Nearest public measurement course (NPTEL, 12 weeks): opening weeks** (1.5)
  - Source: Measurement and Instrumentation - Course. https://onlinecourses.nptel.ac.in/noc26_ee01/preview
  - Quote: "Week 1: Fundamental of Measurement Systems * Types of Measurement Systems * Characteristics of Measurement systems * Static and dynamic system * Measurement uncertainty * Loading effect"
- **NPTEL measurement course: closing weeks (scopes and signal analysers)** (1.6)
  - Source: Measurement and Instrumentation - Course. https://onlinecourses.nptel.ac.in/noc26_ee01/preview
  - Quote: "Week 11: Data Acquisition Systems * Digital meters * Analog and Digital oscilloscopes * Signal analyzers Week 12: Data Acquisition Systems * Harmonic distortion * Spectrum and logic analyzers * Programmable logic controller"

A university unit list shows the same shape. Concepts and errors come first. True rms is one item inside a long unit of instruments.

- **Undergraduate unit list: concepts and errors first** (1.8)
  - Source: NIRMA UNIVERSITY. https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2026/09/2EE501CC26.pdf
  - Quote: "Unit-1 Concepts of Measurements and Instrumentation Introduction to measurement and instrumentation, Static and dynamic characteristics of instruments and instrumentation, errors in measurement"
- **Undergraduate unit list: true rms voltmeter sits inside a long instrument unit** (1.9)
  - Source: NIRMA UNIVERSITY. https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2026/09/2EE501CC26.pdf
  - Quote: "true r.m.s. reading voltmeter, vector voltmeter, electronic multimeter"

The free textbook Lessons in Electric Circuits puts meters in volume 1 after the series, parallel and divider chapters. It has a section on voltmeter impact on the circuit and another on ammeter impact (the same idea as loading and burden).

- **Textbook: chapter on DC meters, voltmeter impact** (1.11)
  - Source: Lessons In Electric Circuits -- Volume I (DC) - Table of Contents. http://www.ibiblio.org/kuphaldt/electricCircuits/DC
  - Quote: "Chapter 3: ELECTRICAL SAFETY * Chapter 4: SCIENTIFIC NOTATION AND METRIC PREFIXES * Chapter 5: SERIES AND PARALLEL CIRCUITS * Chapter 6: DIVIDER CIRCUITS AND KIRCHHOFF'S LAWS * Chapter 7: SERIES-PARALLEL COMBINATION CIRCUITS * Chapter 8: DC"
- **Textbook: voltmeter impact on the measured circuit** (1.13)
  - Source: "Lessons In Electric Circuits, Volume I -- DC". https://fenix.ciencias.ulisboa.pt/downloadFile/1407512322509240/Lessons%20in%20circuits%20Vol1.pdf
  - Quote: "8.3 Voltmeter impact on measured circuit"
- **Textbook: ammeter impact on the measured circuit** (1.14)
  - Source: "Lessons In Electric Circuits, Volume I -- DC". https://fenix.ciencias.ulisboa.pt/downloadFile/1407512322509240/Lessons%20in%20circuits%20Vol1.pdf
  - Quote: "8.5 Ammeter impact on measured circuit"

My reading: no public course is aimed at an electrician who already holds inspection and testing. They spend their time on how analog movements work (moving coil, moving iron, dynamometer), bridges and transducers. A foundation for Dan skips all of that and starts from the digital meter and scope in his hand.

## 2. Other courses' order for the same ground

### 2.1 Fluke: true rms, crest factor, category ratings, clamp meters

Fluke's notes go from the waveform to the meter. Distorted waves first, then why an average-responding meter reads wrong, then crest factor and bandwidth as the limits of a true-rms meter. The category note is separate and starts from a misconception.

- **Fluke: average-responding meters read low on distorted waves** (2.1)
  - Source: Troubleshooting Power Harmonics: Basic Troubleshooting Using Multimeters and Current Clamps | Fluke. https://www.fluke.com/en/learn/blog/power-quality/troubleshooting-power-harmonics [VENDOR]
  - Quote: "The vast majority of low-cost, portable meters are average responding. These instruments give correct readings for pure sine waves only and will typically read low by as much as 50 percent when confronted with a distorted current waveform."
- **Fluke: crest factor defined** (2.2)
  - Source: Troubleshooting Power Harmonics: Basic Troubleshooting Using Multimeters and Current Clamps | Fluke. https://www.fluke.com/en/learn/blog/power-quality/troubleshooting-power-harmonics [VENDOR]
  - Quote: "The crest factor of a waveform is the ratio of the peak value to the rms value. For a sine wave, the crest factor is 1.414."
- **Fluke: true-rms limits are crest factor and bandwidth** (2.3)
  - Source: Troubleshooting Power Harmonics: Basic Troubleshooting Using Multimeters and Current Clamps | Fluke. https://www.fluke.com/en/learn/blog/power-quality/troubleshooting-power-harmonics [VENDOR]
  - Quote: "True-rms meters give correct readings for any wave shape within the instrument's crest factor and bandwidth specifications."

- **Fluke: CAT III 1000 V beats CAT III 600 V, but CAT II 1000 V does not beat CAT III 600 V** (2.4)
  - Source: APP NOTE: 6004961 Test Tool Selection Safety Checklist. https://media.fluke.com/26017a07-f3af-49c9-9a95-b1060068a09d_original%20file.pdf [VENDOR]
  - Quote: "For example, a CAT III 1000 V meter offers superior protection to a CAT III 600 V rated meter, but a CAT II 1000 V rated meter is not superior to a CAT III 600 V rated meter"
- **Fluke: why (impulse transient and source impedance enter the test)** (2.5)
  - Source: APP NOTE: 6004961 Test Tool Selection Safety Checklist. https://media.fluke.com/26017a07-f3af-49c9-9a95-b1060068a09d_original%20file.pdf [VENDOR]
  - Quote: "That is because in calculating the voltage-withstand ratings, IEC 61010-1 test procedures take into account steady-state voltage, peak impulse tran- sient voltage, and source"
- **Fluke: voltage rating alone is a misconception** (2.6)
  - Source: APP NOTE: 6004961 Test Tool Selection Safety Checklist. https://media.fluke.com/26017a07-f3af-49c9-9a95-b1060068a09d_original%20file.pdf [VENDOR]
  - Quote: "A common misconception is that as long as you choose a multimeter with a high enough volt- age rating, you’re covered."
- **Fluke: leads must match the meter category** (2.7)
  - Source: APP NOTE: 6004961 Test Tool Selection Safety Checklist. https://media.fluke.com/26017a07-f3af-49c9-9a95-b1060068a09d_original%20file.pdf [VENDOR]
  - Quote: "Multimeters that are not CAT rated should never be used in high energy, three-phase electrical work environments. Be sure that the test leads you use with the meter have an equal or greater CAT rating as well."

The clamp primer starts from the transformer.

- **Fluke clamp primer: clamp meter works by transformer action** (2.8)
  - Source: APP NOTE: 2562791 Clamp Meter ABC's - Fluke Corporation. https://media.fluke.com/258d9551-a68c-4af8-9e5e-b10600670163_original%20file.pdf [VENDOR]
  - Quote: "The transformer action The ability of clamp meters to measure large ac currents is based on simple transformer action."
- **Fluke clamp primer: 1,000-turn secondary** (2.9)
  - Source: 2100101 Rev A. https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/3/7/Why-true-rms.pdf [VENDOR]
  - Quote: "The secondary coil has 1,000 turns which divides the measured current by 1,000"

My reading: the ordering is waveform, then meter, then limits. Where the sources give percentage errors they differ with the waveform (see 4.1), so the numbers in a lesson have to be computed from a shown waveform.

### 2.2 Megger: insulation testing

Megger's note on how the test works goes: the instrument is an ohmmeter with a generator, then the several currents that flow, then the guard terminal that removes the surface one. The long guide lists guard, test voltage and limits, and puts trending after them. Test voltage is its own page.

- **Megger: an insulation tester is a high-range ohmmeter with a built-in dc generator** (2.10)
  - Source: How insulation resistance is measured | Megger. https://www.megger.com/en/blog/Oct-2024/IRTblog2 [VENDOR]
  - Quote: "The Megger insulation tester is essentially a high-range resistance meter (ohmmeter) with a built-in dc generator."
- **Megger: guard terminal removes surface leakage** (2.12)
  - Source: How insulation resistance is measured | Megger. https://www.megger.com/en/blog/Oct-2024/IRTblog2 [VENDOR]
  - Quote: "Note that it includes surface leakage, which can be reduced or eliminated by the use of the guard terminal."
- **Megger: why a guard terminal** (2.13)
  - Source: The importance of the guard terminal in insulation testing | Megger. https://www.megger.com/en-us/et-online/April-2019/The-importance-of-the-guard-terminal-in-insulation-testing [VENDOR]
  - Quote: "Insulation resistance measurement is one of the most widely used tests for power assets but, to achieve dependable results, it’s universally accepted that it’s essential to use a test set with a guard terminal."
- **Megger: surface current gives a falsely low reading** (2.14)
  - Source: The importance of the guard terminal in insulation testing | Megger. https://www.megger.com/en-us/et-online/April-2019/The-importance-of-the-guard-terminal-in-insulation-testing [VENDOR]
  - Quote: "The instrument measures the combined current and will therefore provide a falsely low insulation resistance value."

- **Megger: guide contents (guard, test voltage, limits)** (2.15)
  - Source: Insulation Testing Guide | Megger. https://www.megger.com/en/Insulation_Testing_Guide [VENDOR]
  - Quote: "Guard terminal – guarded IR measurement * Ratio between two IR values IR (t2) / IR (t1) * Capacitance measurement * Insulation resistance graph profiling * Test voltage amplitude and minimum recommended IR readings * Polarity of DC test voltage – electroosmosis * Limitations of fundamental IR tests"
- **Megger: building wiring is tested at 500 V** (2.16)
  - Source: How do I select test voltage for an insulation test? | Megger. https://www.megger.com/en/blog/august-2018/select-test-voltage [VENDOR]
  - Quote: "Building wiring, and the equipment that runs off of it, can almost universally be tested at 500V."

My reading: the order that builds is: test current, what the instrument measures, the surface path, the guard, the voltage. Trending and PI come after, and belong to Maintenance and condition monitoring.

### 2.3 Tektronix and Keysight: oscilloscopes, probes, floating measurements

Tektronix starts with the three settings (vertical, horizontal, trigger), then volts per division, then probes, then compensating them, then floating.

- **Tektronix: three settings of every scope** (2.17)
  - Source: XYZs of Oscilloscopes. https://download.tek.com/document/XYZs-of-Oscilloscopes_Primer_03W-8605-8.pdf [VENDOR]
  - Quote: "When using an oscilloscope, you need to adjust three basic settings to accommodate an incoming signal: Vertical: The attenuation or amplification of the signal. Use the volts/div control to adjust the amplitude of the signal to the desired measurement range. Horizontal: The time base. Use the sec/div control to set the amount of time per division represented horizontally across the screen. Trigger: The triggering of the oscilloscope. Use the trigger level to stabilize a repeating signal, or to trigger on a single event."
- **Tektronix: volts per division sets what the screen can show** (2.18)
  - Source: XYZs of Oscilloscopes. https://download.tek.com/document/XYZs-of-Oscilloscopes_Primer_03W-8605-8.pdf [VENDOR]
  - Quote: "The volts-per-division setting (usually written as volts/div) is a scaling factor that varies the size of the waveform on the screen. If the volts/div setting is 5 volts, then each of the eight vertical divisions represents 5 volts and the entire screen can display 40 volts from bottom to top, assuming a graticule with eight major divisions. If the setting is 0.5 volts/div, the screen can display 4 volts from bottom to top, and so on. The maximum voltage you can display on the screen is the volts/ div setting multiplied by the number of vertical divisions."
- **Tektronix: divide by the probe attenuation** (2.19)
  - Source: Oscilloscope Systems and Controls: Functions & Triggering Explained. https://www.tek.com/en/documents/primer/oscilloscope-systems-and-controls [VENDOR]
  - Quote: "Note that the probe you use, 1X or 10X, also influences the scale factor. You must divide the volts/div scale by the attenuation factor of the probe if the oscilloscope does not do it for you."
- **Tektronix: compensate the probe every set-up** (2.20)
  - Source: How to use an Oscilloscope | Tektronix. https://www.tek.com/en/documents/primer/how-to-use-an-oscilloscope [VENDOR]
  - Quote: "You should get into the habit of compensating the probe every time you set up your oscilloscope. A poorly adjusted probe can make your measurements less accurate."

Keysight's order puts loading next: the probe becomes part of the circuit. Its five-times rule is for capacitive loading.

- **Keysight: probe loading** (2.22)
  - Source: Basic Oscilloscope Fundamentals. https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/1/7/keysight_basic_oscilloscope_fundamentals.pdf [VENDOR]
  - Quote: "No probe is able to perfectly reproduce your signal, because when you connect a probe to a circuit, the probe becomes part of that circuit."
- **Keysight: five times the bandwidth rule** (2.23)
  - Source: Basic Oscilloscope Fundamentals. https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/1/7/keysight_basic_oscilloscope_fundamentals.pdf [VENDOR]
  - Quote: "To reduce capacitive loading, choose a probe with at least five times the bandwidth of your signal."
- **Back-to-basics seminar: the 10X probe is 9 megohm in series with 1 megohm** (2.24)
  - Source: Back to Basics: Oscilloscopes. https://tjr-lab.mit.edu/wp-content/uploads/2025/03/Oscilloscopes-Back-to-Basics-Seminar-February-2025.pdf?x26146
  - Quote: "Simplifies to a 9-MΩ resistor in series with the scope’s 1-MΩ input termination."

On floating measurements Tektronix is firm that defeating the scope's earth is the dangerous procedure, and that the safe routes are a differential or isolated probe or an isolated scope.

- **Tektronix: floating a scope is the dangerous procedure** (2.21)
  - Source: Floating Measurements. https://www.tek.com/en/datasheet/floating-measurements-selection-guide [VENDOR]
  - Quote: "For safe and accurate operation, an oscilloscope must be referenced to ground. "Floating" a scope by defeating the scope's protective grounding system not only presents a danger to the operator because of high voltage shock hazard on the entire scope"

My reading: scopes are normally taught as a tour of the controls. This course should teach them as a measurement that changes the circuit (probe loading), with the controls as the means. The safe-measurement part (floating, drives) is where an electrician's mains habits mislead, because a scope lead is earthed.

### 2.4 HSE GS38

GS38 (fourth edition) is the UK guide on probes, leads and clips. Dan has it already from his inspection and testing awards, so the course should use it and not re-teach it.

- **HSE GS38: probes and leads carry a CAT mark** (2.25)
  - Source: Electrical test equipment for use by electricians GS38. https://www.hse.gov.uk/PUBNS/priced/gs38.pdf
  - Quote: "be marked with the rated installation category – CAT II, III, or IV"
- **HSE GS38: exposed tip length** (2.26)
  - Source: Electrical test equipment for use by electricians GS38. https://www.hse.gov.uk/PUBNS/priced/gs38.pdf
  - Quote: "are insulated to leave an exposed metal tip not exceeding 4 mm measured across any surface of the tip. Where practicable it is strongly recommended that this is reduced to 2 mm or less, or that spring- loaded retractable screened probes are used"
- **HSE GS38: fuses with a multimeter** (2.27)
  - Source: Electrical test equipment for use by electricians GS38. https://www.hse.gov.uk/PUBNS/priced/gs38.pdf
  - Quote: "when used with a multimeter, should have suitable high-breaking capacity (hbc), sometimes known as hrc, fuse, or fuses, † with a suitable current rating (usually not exceeding 500 mA"
- **HSE GS38: work dead where possible** (2.28)
  - Source: Electrical test equipment for use on low voltage electrical systems - HSE. https://www.hse.gov.uk/PUBNS/books/gs38.htm
  - Quote: "Wherever possible, all work on electrical systems should be carried out with the system dead. This includes electrical testing where dead tests are often as effective as live measurements."
- **NICEIC: wrong range on a multimeter** (2.29)
  - Source: When is it necessary to use fused test leads?. https://niceic.com/newsletter/fused-test-leads
  - Quote: "In the case of a multimeter, an incorrect range setting could be selected inadvertently, allowing an excessive current to pass through the instrument and leads."

My reading: this course goes beyond GS38 into categories, clamp use and non-mains measurement. A two-pole detector and fused leads are GS38 and already his.

### 2.5 IEC 61010 as a titled description

I could not get the IEC's own description. The IEC webstore page for IEC 61010-1:2010 returned a sign-in page, so a quote of the IEC's own title text is UNCONFIRMED. What I have is two descriptions of it. The Fluke catalogue page describes IEC 61010-1 as the standard that sets overvoltage categories by distance from the source. A SECONDARY guide says the measurement categories are in part 2-030, which is the point to be careful about.

- **Fluke catalogue: IEC 61010-1 categories by distance from the source** (2.31)
  - Source: Fluke TTC-2015 | English. https://content.fluke.com/pdf/catalog/catalog-eng/files/assets/basic-html/page-12.html [VENDOR]
  - Quote: "IEC61010-1 specifies categories of overvoltage based on the distance the piece of equipment is from the power source (see Fig. 1 and Table 1) and the natural damping of transient energy that occurs in an electrical distribution system. Higher categories are closer to the power source and require more protection."
- **IEC 61010 measurement categories are defined in part 2-030** (2.30)
  - Source: IEC 61010: safety of laboratory and measurement equipment | spilma. https://www.spilma.com/en/guides/iec-61010-laboratory-measurement-safety [SECONDARY]
  - Quote: "Measurement categories are defined in IEC 61010-2-030"
- **Fluke: CAT III 600 V at a 480 V feeder** (2.32)
  - Source: Guide to Digital Multimeter Safety | Fluke. https://www.fluke.com/en-us/learn/blog/safety/multimeter-guide [VENDOR]
  - Quote: "if you’re preparing to measure a 480-V electrical distribution feeder panel, you need to use a meter that’s at least CAT III-600 V rated. Meaning a CAT III-1000 V or CAT IV-600 V could also work for this situation."

My reading: teach the category as a single idea, how much energy is behind a transient at that point of the supply, with one value per example. Do not put the standard's tables into a lesson (single values only, as the task said).

### 2.6 Textbook chapter lists

See 1.2 for the university list and the free textbook. 
## 3. Marine electrical use

### 3.1 STCW Table A-III/6 and the MCA's guidance

The STCW table for electro-technical officers has a maintenance and repair function. The exact words about instruments are copied below from the MCA's own oral syllabus (MIN 654), which repeats the table line, and from MSN 1860's syllabus. The table itself came back with its columns interleaved, so I do not quote its measuring-instrument line. I quote the USCG assessment guideline for the same line.

- **STCW A-III/6 (Table): maintenance and repair function** (3.11)
  - Source: STCW Code - Table A-III/6. https://www.edumaritime.net/images/docs/stcw-table-a-iii-6.pdf
  - Quote: "Table A-III/6 Function: Maintenance and repair at the operational level"
- **MIN 654 oral syllabus: tools, instruments, testing equipment** (3.9)
  - Source: M Notice Template - MSF 5011 - GOV.UK. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Selection and use of hand tools, measuring instruments, and testing equipment"
- **MIN 654 oral syllabus: fault detection** (3.10)
  - Source: M Notice Template - MSF 5011 - GOV.UK. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Detection of electric malfunction, location of faults and measures to prevent damage"
- **STCW A-III/6 assessment guidelines: what to demonstrate** (3.12)
  - Source: Assessment Guidelines for STCW Code TABLE A-III/6 Electro-Technical Officer. https://downloads.regulations.gov/USCG-2012-0980-0003/attachment_1.pdf
  - Quote: "Demonstrate an understanding of testing and measuring equipment. Operate test and measuring equipment in accordance with mfg. manuals and safety procedures."

MSN 1860 (the original, which carries the full syllabus) lists, under Maintenance and Repair of Electrical and Electronic Equipment, the lines this course serves.

- **MSN 1860 syllabus: testing and measuring equipment** (3.1)
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Construction and operation of electrical testing and measuring equipment"
- **MSN 1860 syllabus: insulation test with electronic circuits** (3.2)
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "The precautions while carrying out insulation test on equipment incorporated with electronic circuit and devices"
- **MSN 1860 syllabus: measuring and calibrating instruments** (3.3)
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "The use of measuring and calibrating instruments"
- **MSN 1860 syllabus: tools and PPE for testing** (3.4)
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "The appropriate PPE and tools used for the maintenance, testing and repair of electrical equipment and systems"
- **MSN 1860 syllabus: fault detection** (3.5)
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Detection of electric mal function, location of faults and measures to prevent damage"
- **MSN 1860 syllabus: battery room safety** (3.7)
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "The Battery room safety, safe maintenance and working procedures on batteries"

The same syllabus has HV lines that belong to the later course.

- **MSN 1860 syllabus: HV insulation trending and PI (left to the later course)** (3.6)
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Polarisation Index test for HV transformers;  Trending HV IR tests."

MSN 1860 Amendment 1 replaces it. The part I read lists the STCW functions only. I did not see the Amendment's syllabus lines on measuring equipment, so what the amended notice says on them is UNCONFIRMED. MIN 654 (Amendment 1, April 2026) carries the current oral syllabus line.

- **MSN 1860 Amendment 1: ETO functions** (3.8)
  - Source: Merchant Shipping Notice 1860 (M) Amendment 1 — Maritime and Coastguard Agency Training & Certification Guidance. https://assets.publishing.service.gov.uk/media/62729c548fa8f57a3eca5d82/Merchant_Shipping_Notice_1860__Amendment_1_.pdf
  - Quote: "Electrical, electronic and control engineering (function 5); • Maintenance and repair (function 6)."

My reading: "construction and operation of electrical testing and measuring equipment" is the line to build to. It asks for how the instrument works inside, which is what the course teaches: how a clamp reads current, how a tester makes its test, how a scope samples. "Calibrating instruments" is in the same syllabus, which supports the accuracy lesson.

### 3.2 Pearson BTEC Higher National 2024

Pearson's Electrical and Electronic Engineering for England (2024) is aligned to Skills England occupational standards. Its unit 4019 (Electrical and Electronic Principles) has four learning outcomes and none of them is measurement.

- **Pearson HN electrical and electronic: aligned to Skills England standards** (3.16)
  - Source: Electrical and Electronic Engineering for England (2024) | BTEC Higher Nationals | Pearson qualifications. https://qualifications.pearson.com/en/qualifications/btec-higher-nationals/electrical-electronic-engineering-for-england-2024.html
  - Quote: "Both the Higher National Certificate at Level 4 and Higher National Diploma at Level 5 have been aligned to Skills England occupational standards."
- **Pearson HN unit 4019: outcomes (no measurement outcome)** (3.14)
  - Source: Unit 4019: Electrical and Electronic Principles. https://unicourse.org/wp-content/uploads/2020/04/Electrical-and-Electronic-Principles-1.pdf
  - Quote: "LO1 Apply an understanding of fundamental electrical quantities to analyse circuits with constant voltages and currents LO2 Analyse circuits with sinusoidal voltages and currents LO3 Describe the basis of semiconductor action, and its application to simple electronic devices LO4 Explain the difference between digital and analogue electronics"
- **Pearson HN: a separate Instrumentation and Control Systems unit exists** (3.15)
  - Source: Unit Descriptors for the Pearson BTEC Higher Nationals Engineering Suite (2024). https://qualifications.pearson.com/content/dam/pdf/BTEC-Higher-Nationals/engineering-for-england/2024/unitdescriptors/btec-hncd-unit-descriptor-engineering-suite-2024.pdf
  - Quote: "Unit 4016: Instrumentation and Control Systems"

I did not read a Pearson unit descriptor that covers instruments and measurement as its main topic. The suite has Unit 4016, Instrumentation and Control Systems, but that is process instrumentation, which Dan turned down, and I did not read it. UNCONFIRMED whether any HN unit lists oscilloscope or multimeter outcomes.

My reading: the HN does not teach this ground as its own unit, so the course fills a gap that his path does not fill elsewhere.

### 3.3 Apprenticeship standards

The maritime electrical fitter standards are the public ones nearest Dan's path. ST0276 is a level 2 mechanic. ST1403 is the level 3 maritime electrical fitter, and the page I read is headed "Standard in development", so its lines may change. ST0457 is the engineering technician standard, with a maritime electrical fitter option.

- **ST0276 (L2 maritime mechanical and electrical mechanic): role** (3.17)
  - Source: Maritime mechanical and electrical mechanic / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0276-v1-1
  - Quote: "Undertaking the testing, fault diagnosis and maintenance of electrical, mechanical and fluid power equipment on ships and submarines."
- **ST0276: test equipment knowledge line** (3.18)
  - Source: Maritime mechanical and electrical mechanic / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0276-v1-1
  - Quote: "Correct selection and use of electrical and mechanical hand tools and test equipment."

- **ST1403 (L3 maritime electrical fitter, in development): duty** (3.19)
  - Source: Standard in development L3: Maritime electrical fitter. https://skillsengland.education.gov.uk/media/o5npn24d/st1403-maritime-electrical-fitter-l3-standard.pdf
  - Quote: "Use a range of testing and measuring equipment to carry out the task and to aid in fault diagnosis."
- **ST1403: knowledge line** (3.20)
  - Source: Standard in development L3: Maritime electrical fitter. https://skillsengland.education.gov.uk/media/o5npn24d/st1403-maritime-electrical-fitter-l3-standard.pdf
  - Quote: "How to correctly select and use hand, electrical, mechanical tools and test equipment used in the maritime industry."
- **ST1403: skill line** (3.21)
  - Source: Standard in development L3: Maritime electrical fitter. https://skillsengland.education.gov.uk/media/o5npn24d/st1403-maritime-electrical-fitter-l3-standard.pdf
  - Quote: "Undertake testing, inspection and diagnostic activities in a maritime environment. Make adjustments where applicable."

- **ST0457 maritime electrical fitter option: skill line** (3.22)
  - Source: Engineering technician / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0457-v1-4
  - Quote: "undertake testing, inspection and diagnostic activities on components, equipment and systems on maritime vessels"
- **ST0457 maritime electrical fitter option: tools and test equipment** (3.23)
  - Source: Engineering technician / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0457-v1-4
  - Quote: "understand how to correctly select and use hand, electrical, mechanical tools and test equipment used in the Maritime Industry."

My reading: all three say "select and use test equipment" and "testing and diagnostic activities", and none names an instrument or a test. This course supplies the principle that sits underneath those lines. I do not know what Dan's future leading rate and level 3 marine engineering courses contain; this is a guess from the public standards.

### 3.4 What Dan's inspection and testing qualifications already cover

His EAL level 3 inspection awards cover, in EAL's words:

- **EAL L3 inspection and testing awards: scope** (3.24)
  - Source: Qualification Specification. https://assets-us-01.kc-usercontent.com/da3e2b8a-f498-0050-c097-1c7a05f428b8/f01390d2-92c3-4283-b32f-87f78bb59d57/EAL_IT3_QS_5.pdf
  - Quote: "This includes learning outcomes about safe isolation, inspection, safe testing, pre-energised and energised tests, documentation, and the practical use of test equipment."

BS 7671 requires the instruments themselves to be to BS EN 61557, which requires BS EN 61010 safety, and the guide says calibration is not itself required by the regulation. The IET's own notes give the test voltage and the rule on disconnecting SPDs.

- **Electrical Safety First guide: BS 7671 requires instruments to BS EN 61557** (3.25)
  - Source: TEST INSTRUMENTS FOR ELECTRICAL INSTALLATIONS. https://www.electricalsafetyfirst.org.uk/media/1ctagxqn/best_practice-guide-7_issue-22.pdf
  - Quote: "test instruments must be selected according to the relevant parts of BS EN 61557 or, if not, they must provide an equivalent level of performance. BS EN 61557 requires compliance with the safety requirements of BS EN 61010 . Test instruments must be of a category appropriate to the overvoltages likely to be encountered."
- **Electrical Safety First guide: BS 7671 does not require regular calibration** (3.26)
  - Source: TEST INSTRUMENTS FOR ELECTRICAL INSTALLATIONS. https://www.electricalsafetyfirst.org.uk/media/1ctagxqn/best_practice-guide-7_issue-22.pdf
  - Quote: "BS 7671 does not require regular calibration of test instruments."
- **BS 7671 test voltages for insulation resistance (IET FAQ)** (3.27)
  - Source: Inspection and Testing FAQs - IET BS 7671 guidance. https://electrical.theiet.org/bs-7671-18th-edition-wiring-regulations/faqs/inspection-and-testing-faqs
  - Quote: "For a circuit with a nominal voltage up to and including 500 V, with the exception of SELV and PELV systems, it requires a test voltage of 500 V DC."
- **BS 7671: disconnect SPDs and electronics before the insulation test (IET FAQ)** (3.28)
  - Source: Inspection and Testing FAQs - IET BS 7671 guidance. https://electrical.theiet.org/bs-7671-18th-edition-wiring-regulations/faqs/inspection-and-testing-faqs
  - Quote: "Where Surge Protective Devices (SPDs) or other equipment are likely to influence the verification test or be damaged, such equipment shall be disconnected before carrying out the insulation resistance test. Where it is not reasonably practicable to disconnect such equipment (e.g. fixed socket-outlet incorporating an SPD), the test voltage for the particular circuit may be reduced to 250 V DC, but the insulation resistance shall have a value of at least 1 MΩ."

My reading: Dan already knows how to use a multifunction tester to do the BS 7671 tests, the test voltages, and safe isolation. He has not been given: why a meter reads what it reads, what a clamp can mislead on, what the category rating means, a scope, or how to read a specification.

### 3.5 Marine guidance on test equipment

The MCA's guidance note on accidents with electrical test equipment is the clearest public statement of why this matters at sea.

- **MGN 177: key points on test equipment at sea** (3.29)
  - Source: Marine Guidance Note MGN 177 (M + F) — Accidents Involving Electrical Test Equipment. https://assets.publishing.service.gov.uk/media/5a7b8bf7ed915d131105ff4e/mgn177.pdf
  - Quote: "Test equipment should be examined and calibrated regularly. • Test instruments should be rated for the circuit under test."
- **MGN 177: accident, meter not rated for the voltage** (3.30)
  - Source: Marine Guidance Note MGN 177 (M + F) — Accidents Involving Electrical Test Equipment. https://assets.publishing.service.gov.uk/media/5a7b8bf7ed915d131105ff4e/mgn177.pdf
  - Quote: "The test meter in use was not rated for the voltage to which it was being applied."
- **MGN 177: prove the test circuit before reading** (3.31)
  - Source: Marine Guidance Note MGN 177 (M + F) — Accidents Involving Electrical Test Equipment. https://assets.publishing.service.gov.uk/media/5a7b8bf7ed915d131105ff4e/mgn177.pdf
  - Quote: "The testing circuit was not proved to be complete, which could have been done by using a simple resistance check between the probe tips, prior to switching the meter to measure the voltage and taking the reading."

## 4. The scope, part by part

### 4.1 True rms against average-responding, and crest factor

The sources agree on the cause: average-responding meters scale the rectified average to read the rms of a sine and are wrong on anything else. They disagree on how wrong. One Fluke page says "as much as 50 percent" low (the harmonics note, 2.1), another says up to 40 percent low or 10 percent high, one example reads 32 percent low, and a trade article shows an average-responding meter reading about 30 percent high on a drive output. The size depends on the waveform, so a lesson must compute it from the waveform it shows, not quote a figure.

- **Average-responding scale factors hold only for sine waves** (4.1.1)
  - Source: Making Accurate RMS Measurements With a DMM | Electronic Design. https://www.electronicdesign.com/home/article/21201643/making-accurate-rms-measurements-with-a-dmm [SECONDARY]
  - Quote: "These scaling factors apply only to pure sine waves. The result will be misleading answers for every other type of signal."
- **Averaging meters on distorted waves** (4.1.2)
  - Source: What is true-RMS? | Fluke. https://www.fluke.com/en/learn/blog/electrical/what-is-true-rms [VENDOR]
  - Quote: "An averaging meter attempting to measure distorted waves can be up to 40% low or 10% high in its calculations."
- **Drive load: clamp reads 32 percent low** (4.1.3)
  - Source: 2100101 Rev A. https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/3/7/Why-true-rms.pdf [VENDOR]
  - Quote: "The branch circuit above feeds a non-linear load with distorted current. The true-rms clamp on the right reads correctly but the average responding clamp reads low by 32 percent."
- **Drive output: average-responding reads about 30 percent high** (4.1.4)
  - Source: Tips for Getting the Most Out of Your Digital Multimeter | EC&M. https://www.ecmweb.com/test-measurement/article/55269493/tips-for-getting-the-most-out-of-your-digital-multimeter [SECONDARY]
  - Quote: "Notice the average-responding DMM on the left reads 298.8VAC — approximately 30% higher than the true-rms DMM on the right."

On a drive the problem has a second cause. A true-rms meter reads the heating of the whole pulse-width-modulated wave, and the drive shows the fundamental. The cause is bandwidth and shielding, and the answer in these notes is a low-pass filter setting.

- **PWM drive output: true rms reads heating, drive shows fundamental** (4.1.5)
  - Source: Multimeter Measurements on Adjustable Speed Drives | Fluke. https://www.fluke.com/en/learn/blog/motors-drives-pumps-compressors/multimeter-measurements-on-adjustable-speed-drives-utilizing-the-new-fluke-87v-dmm [VENDOR]
  - Quote: "A True RMS DMM reads the heating effect of the non-sinusoidal voltage applied to the motor, while the motor controller's output voltage reading only displays the rms value of the fundamental component"
- **PWM drive output: bandwidth is the cause** (4.1.6)
  - Source: Multimeter Measurements on Adjustable Speed Drives | Fluke. https://www.fluke.com/en/learn/blog/motors-drives-pumps-compressors/multimeter-measurements-on-adjustable-speed-drives-utilizing-the-new-fluke-87v-dmm [VENDOR]
  - Quote: "The causes of this discrepancy are bandwidth and shielding."

My reading: the "1.11" form factor between rectified average and rms for a sine is arithmetic I know, not a quoted number; the lesson computes it from the shown wave (0.637 of peak against 0.707 of peak). AC circuits lesson 2 (the heater test) gives Dan the rms idea, so this lesson starts from there.

### 4.2 Loading, burden voltage, ghost voltage and LoZ

A meter is a component. On voltage ranges its input resistance forms a divider with the circuit. On current ranges it adds a small resistance and drops a burden voltage. Ghost voltage is a high-impedance meter reading a voltage coupled through capacitance from a neighbouring live conductor. A low-impedance (LoZ) setting loads it away.

- **Ghost voltage confuses; low-Z inputs are not susceptible** (4.2.1)
  - Source: APP NOTE: 6002580 What you need to know about input impedance. https://media.fluke.com/0238c8d1-3347-4558-8405-b106006866be_original%20file.pdf [VENDOR]
  - Quote: "Ghost voltage can con- fuse a technician as to whether a circuit is energized or not. The main advantage of low impedance input test tools is that they are not susceptible to ghost voltage."
- **Low-Z tools only on power circuits** (4.2.2)
  - Source: APP NOTE: 6002580 What you need to know about input impedance. https://media.fluke.com/0238c8d1-3347-4558-8405-b106006866be_original%20file.pdf [VENDOR]
  - Quote: "Low Z tools should only be used for testing power circuits or other circuits where low imped- ance will not negatively impact or alter circuit performance."
- **Stray voltage appears even on high-impedance meters** (4.2.3)
  - Source: APP NOTE: 2514193 How stray voltage affects multimeter measurements. https://media.fluke.com/0e76ffe6-557c-474e-beb5-b1060066e152_original%20file.pdf [VENDOR]
  - Quote: "However, even with a high impedance multimeter, there’s still one confusing measurement situation that can occur in facili- ties or manufacturing plants. It’s called stray or ghost voltage"

- **Burden voltage: ideal ammeter drops zero** (4.2.4)
  - Source: Electrical performance tests for hand-held digital multimeters. https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir88-4021.pdf
  - Quote: "A current meter should, ideally, have a zero voltage drop. In practice, the voltage drop across the digital multimeter in the current measurement mode is on the order of tens to hundreds of millivolts, depending on the range, sensitivity, and design of the meter."
- **Burden voltage changes the current being measured** (4.2.5)
  - Source: Electrical performance tests for hand-held digital multimeters. https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir88-4021.pdf
  - Quote: "The uncertainty results because insertion of the multimeter in the circuit changes the total circuit impedance and, therefore, the current to be measured."
- **Burden voltage defined** (4.2.6)
  - Source: Measuring Low Current Consumption with a Digital Multimeter. https://www.keysight.com/content/dam/keysight/en/doc/gate/white-papers/5992-3352.pdf [VENDOR]
  - Quote: "Burden voltage is the change in potential created when current flows through the shunt resistor of a DMM."
- **You cannot measure without changing it** (4.2.7)
  - Source: Can you live with the burden? | Fluke. https://www.fluke.com/en-us/learn/blog/electrical/can-you-live-with-the-burden [VENDOR]
  - Quote: "One of the realities of electrical testing is that you can't measure something without changing it in some way."
- **LoZ found stray voltage** (4.2.9)
  - Source: VFD Troubleshooting at a Water-Quality Plant | Fluke. https://www.fluke.com/en-us/learn/blog/digital-multimeters/vfd-troubleshooting-at-a-water-quality-plant [VENDOR]
  - Quote: "None of his previous meters had come with the LoZ feature, and tracking down the stray voltage would have been a real challenge"

My reading: do not name Thevenin. Teach loading as "two resistors in series share the voltage" with the meter's input resistance as the second one, and let the slider show how the reading drops. Circuit analysis owns Thevenin. The dangerous direction for an electrician is LoZ: it can load a control circuit and, on some meters, trip an RCD or a sensitive input. I did not find a source that quantifies that, so that point is UNCONFIRMED.

### 4.3 Clamp meters

A clamp meter for AC is a current transformer with a 1,000-turn secondary. It cannot read DC. A Hall-effect clamp reads AC and DC but needs zeroing, and the sources give it a modest accuracy. A leakage clamp is built to read milliamps and its jaw faces matter. Conductor position and a jaw air gap spoil all of them.

- **AC current transformers: constant frequency, no dc** (4.3.1)
  - Source: Precision Current Measurement: A Comprehensive Guide. https://cdn.tmi.yokogawa.com/1/9275/files/Precision_Current_Measurement_Comprehensive_Guide_Yokogawa_Test_Measurement_AN-T-20250109-01.pdf [VENDOR]
  - Quote: "Purely AC current transformers are typically used in line power or constant frequency applications where the voltage waveform is of a static frequency and DC components or transient phenomena are not of concern."
- **Hall-effect clamps: ac and dc, accuracy not the aim** (4.3.2)
  - Source: Precision Current Measurement: A Comprehensive Guide. https://cdn.tmi.yokogawa.com/1/9275/files/Precision_Current_Measurement_Comprehensive_Guide_Yokogawa_Test_Measurement_AN-T-20250109-01.pdf [VENDOR]
  - Quote: "Hall-effect current clamps are typically used when convenience is important, obtaining a general wave shape for any type of AC or DC signal is desired, and high accuracy is not a concern (error =>1%)."
- **Rogowski coils: conductor position error** (4.3.3)
  - Source: Precision Current Measurement: A Comprehensive Guide. https://cdn.tmi.yokogawa.com/1/9275/files/Precision_Current_Measurement_Comprehensive_Guide_Yokogawa_Test_Measurement_AN-T-20250109-01.pdf [VENDOR]
  - Quote: "Rogowski coils are very sensitive to conductor position; this error alone can contribute up to 2% of total error excluding other sources (error >1%)."
- **Hall clamps measure ac and dc** (4.3.4)
  - Source: What are Hall Effect (ac, dc) clamp meters? | Fluke. https://www.fluke.com/en-us/learn/blog/clamps/inside-hall-effect-clamp-meters [VENDOR]
  - Quote: "Hall Effect clamp meters can measure both ac and dc current up to the kilohertz (1000 Hz) range."
- **Hioki: zero a dc clamp** (4.3.5)
  - Source: How to Use Clamp Meters | HIOKI. https://www.hioki.com/in-en/learning/how-to/u-clamp-meters.html [VENDOR]
  - Quote: "If measuring a DC current, don't forget to perform zero-adjustment."

- **Fluke leakage clamps: low-current performance** (4.3.6)
  - Source: Leakage Current Measurement Basics | Fluke. https://www.fluke.com/en/learn/blog/clamps/leakage-current-measurement-basics [VENDOR]
  - Quote: "deliver significantly better performance when measuring currents below 5 mA. Most clamp meters simply won't register such low currents."
- **Fluke leakage clamps: jaw faces and air gap** (4.3.7)
  - Source: Leakage Current Measurement Basics | Fluke. https://www.fluke.com/en/learn/blog/clamps/leakage-current-measurement-basics [VENDOR]
  - Quote: "it is essential that the mating faces of the jaws are protected from damage, are kept clean and are closed completely together without an air gap when testing."
- **Fluke leakage: the insulation tester uses dc and ignores capacitance** (4.3.8)
  - Source: Leakage Current Measurement Basics | Fluke. https://www.fluke.com/en/learn/blog/clamps/leakage-current-measurement-basics [VENDOR]
  - Quote: "This is because the insulation tester uses a dc voltage for testing, which does not take the capacitive effect into consideration."

My reading: "where they mislead" has four sources in this note: a CT clamp on a DC component or a distorted wave, a Hall clamp left unzeroed, a clamp round both conductors (zero reading), and a leakage clamp that reads capacitive current on a drive or filter. Only the first three have a quote. The "both conductors" case is common knowledge in the trade and I did not retrieve a sentence for it, so it is UNCONFIRMED.

### 4.4 Measurement categories and safe instruments, beyond GS38

The category note from Fluke is the clearest on the surprising point: a CAT II 1000 V meter is not better than a CAT III 600 V meter. The reason it gives is the impulse transient and the source behind it. The leads need the same rating as the meter. The category is defined in the standard for measuring equipment, and the voltage rating is only part of the story.

See 2.4, 2.5, 2.6, 2.7 and 2.31 above. GS38's marking rule is 2.25.

My reading: I did not retrieve the source impedance figures (2 ohm and 12 ohm in the test circuit) for CAT III against CAT II as a quote, so the explanation that a CAT III 600 V instrument is built to survive a stiffer transient than a CAT II 1000 V one rests on Fluke's sentence "test procedures take into account steady-state voltage, peak impulse transient voltage, and source" (2.5), and the specific ohm values are UNCONFIRMED. Transients themselves belong to Circuit analysis.

### 4.5 Insulation testers

The tester is a high-range ohmmeter with its own generator. Several currents flow, and the surface one is removed by the guard. The instrument has to be able to deliver at least 1 mA at the lowest resistance the test allows for its voltage. The test voltage follows the circuit, and electronics, drives and surge protection are disconnected first. A long cable keeps its charge after the test.

- **Insulation tester output: 1 mA at the minimum allowed resistance** (4.5.1)
  - Source: 8.7 - Test instrument requirements. https://www.tlc-direct.co.uk/Book/8.7.1.htm [SECONDARY]
  - Quote: "Must be capable of delivering a current of 1 mA at the minimum allowable resistance level"
- **Insulation test voltages by circuit** (4.5.2)
  - Source: 8.7 - Test instrument requirements. https://www.tlc-direct.co.uk/Book/8.7.1.htm [SECONDARY]
  - Quote: "250 V for extra-low voltage circuits 500 V for other circuits supplied at up to 500 V 1000 V for circuits rated between 500 V and 1000 V."
- **Fluke: disconnect electronics before an insulation test** (4.5.3)
  - Source: Insulation resistance testing family brochure - Fluke. https://media.fluke.com/65fa5ad6-0558-44f6-aa44-b10600819aef_original%20file.pdf [VENDOR]
  - Quote: "Disconnect any electronic devices like motor drives, PLC’s, transmitters, etc. before performing insulation testing. Electronics can be damaged by applying higher than normal voltage."
- **Capacitive charge stays after a test** (4.5.7)
  - Source: What Is a Megger Test? Insulation Resistance Testing Explained. https://krmyacht.com/blog/megger-test [SECONDARY]
  - Quote: "Long cables and capacitive equipment can hold a dangerous charge after the test."

The marine notice for small craft has the same cautions, with a limit of twice the rated voltage on low-voltage systems.

- **Marine notice: megger testing damages voltage-sensitive equipment** (4.5.4)
  - Source: Marine Notice No. 18 of 2023. https://assets.gov.ie/static/documents/electrical-systems-in-small-pleasure-fishing-and-other-craft.pdf
  - Quote: "Irreparable damage can be done to voltage sensitive items of equipment by megger testing."
- **Marine notice: low-voltage test limit** (4.5.5)
  - Source: Marine Notice No. 18 of 2023. https://assets.gov.ie/static/documents/electrical-systems-in-small-pleasure-fishing-and-other-craft.pdf
  - Quote: "The test voltage for systems rated less than 230 V should be limited to twice the rated voltage of the equipment being tested."

My reading: the three-terminal guard idea is where this course adds something. Dan's inspection and testing course covers the test voltages and disconnecting devices already. This course teaches why a dirty cable reads falsely low and how the guard fixes it, with the hull as the "earth" the surface path leaks to. Timed readings, PI, DAR and temperature correction are left to Maintenance and condition monitoring.

### 4.6 Oscilloscopes

Three systems: vertical, horizontal and trigger. Volts per division sets the range; the largest voltage shown is volts per division times the number of divisions; a 10X probe divides the signal and the scale must follow. The 10X probe is a 9 megohm resistor in series with the scope's 1 megohm input. Floating circuits, including motor drives, need differential or isolated probes. A 480 V drive has a DC bus near 680 V.

- **Scope: three systems** (4.6.1)
  - Source: How to use an Oscilloscope | Tektronix. https://www.tek.com/en/documents/primer/how-to-use-an-oscilloscope [VENDOR]
  - Quote: "A basic oscilloscope consists of three different systems – the vertical system, horizontal system, and trigger system."
- **Scope: all voltage measurements are differential** (4.6.5)
  - Source: Tips and Tricks for Optimizing Low Power Measurements. https://www.tek.com/en/documents/technical-brief/tips-and-tricks-optimizing-low-power-measurements [VENDOR]
  - Quote: "First, remember that all voltage measurements are differential - the measured voltage is always made relative to a reference voltage."

- **Scope: floating circuits and passive probes** (4.6.2)
  - Source: Make Safe and Accurate Measurements with High-Voltage Probes | Tektronix. https://www.tek.com/en/documents/application-note/make-safe-and-accurate-measurements-high-voltage-probes [VENDOR]
  - Quote: "line powered scopes with passive single ended probes offer no safe means of measuring the voltage across the diode in this situation."
- **Scope on drives: DC bus around 680 V on a 480 V drive** (4.6.3)
  - Source: Measurements on 3-Phase Motor Drives with an Oscilloscope. https://www.tek.com/en/documents/primer/making-measurements-on-3-phase-motor-drives-with-an-oscilloscope [VENDOR]
  - Quote: "For example, the DC bus voltage in a 480 Vac three-phase motor drive is typically around 680 Vdc."
- **Scope on drives: ground-referenced probes on phase-to-neutral** (4.6.4)
  - Source: Measurements on 3-Phase Motor Drives with an Oscilloscope. https://www.tek.com/en/documents/primer/making-measurements-on-3-phase-motor-drives-with-an-oscilloscope [VENDOR]
  - Quote: "Ground-referenced passive probes should not be used to measure phase-to-neutral voltages. The neutral terminal is robably not at ground potential, causing significant currents to flow through the probe and oscilloscope earth ground. This is dangerous and may result in shock or damage to the DUT or scope."
- **Scope: do not lift the earth at the plug** (4.6.6)
  - Source: Differential and floating voltage measurements. https://www.picotech.com/library/articles/application-note/differential-and-floating-voltage-measurements [VENDOR]
  - Quote: "It can be tempting to take the direct approach and disconnect the ground lead at the mains plug."

My reading: "never defeat the earth" is the safety rule. Three safe routes are in the sources: a differential probe, an isolated probe, an isolated or battery scope. The five-times rule (2.23) is given for capacitive loading. I did not retrieve a source sentence for bandwidth as a definition (the usual -3 dB point), for sampling or for aliasing, so those are UNCONFIRMED and the brief should keep them to a sentence each or find a source.

### 4.7 Accuracy and uncertainty

A multimeter specification takes the form plus or minus (a percentage of the reading plus a number of digits). Resolution is not accuracy. The last digits can be error. Specifications carry conditions (temperature, time since calibration). Calibration is traceable by a chain back to national standards, and BS 7671 does not require calibration of its instruments (3.4).

- **Spec form: percent of reading plus digits** (4.7.1)
  - Source: Electrical performance tests for hand-held digital multimeters. https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nistir88-4021.pdf
  - Quote: "A common method used to specify the accuracy of hand-held digital multimeter is as follows: ±(percent of reading + number of digits)."
- **Resolution is not accuracy** (4.7.2)
  - Source: How do I calculate the accuracy of a multimeter? - Technical Support Knowledge Center Open. https://docs.keysight.com/kkbopen/how-do-i-calculate-the-accuracy-of-a-multimeter-577940567.html [VENDOR]
  - Quote: "If the accuracy is worse than the measurement resolution, the resolution has no effect on the accuracy."
- **Last digits carry error** (4.7.3)
  - Source: How do I calculate the accuracy of a multimeter? - Technical Support Knowledge Center Open. https://docs.keysight.com/kkbopen/how-do-i-calculate-the-accuracy-of-a-multimeter-577940567.html [VENDOR]
  - Quote: "The last two digits of the measured value include the error."
- **Spec pitfalls** (4.7.4)
  - Source: APP NOTE: Understanding Specifications for Precision Multimeters. https://media.fluke.com/fba43ba5-dfca-4aa2-b111-b1060066fec1_original%20file.pdf [VENDOR]
  - Quote: "Top three pitfalls of using DMM specs 1. Using only the percent of reading as a shortcut 2. Applying specs to DMM’s that fall outside of their calibration cycle 3. Using a DMM outside its temperature range without de-rating"
- **Traceability chain** (4.7.5)
  - Source: APP NOTE: Understanding Specifications for Precision Multimeters. https://media.fluke.com/fba43ba5-dfca-4aa2-b111-b1060066fec1_original%20file.pdf [VENDOR]
  - Quote: "Traceability is the path from your DMM back to national standards."

- **Resolution defined** (4.7.6)
  - Source: APP NOTE: 1260898 2100079 ABCs of DMMs Multimeter features and functions explained. https://media.fluke.com/ade6b718-4577-4b57-903b-b10600664c67_original%20file.pdf [VENDOR]
  - Quote: "A meter’s resolution represents the ability to see small changes in the measured signals."
- **Calibration and traceability under BS 7671 guidance (secondary)** (4.7.7)
  - Source: Multifunction Tester Buying Guide UK 2026 | Best MFTs for .... https://www.elec-mate.com/guides/multifunction-tester-buying-guide [SECONDARY]
  - Quote: "Instruments used for inspection and testing shall be calibrated periodically — or, as appropriate, checked against reference parameters under known conditions — following the manufacturer's procedures and recommended interval, and the calibration shall be traceable to National Standards."

Statistics for engineers owns the idea of an uncertainty of a mean. Its brief (lesson 2) states a result as a mean plus or minus 2 s over root n, and it leaves measurement uncertainty and the uncertainty budget out on purpose. This course should name that course and keep to the instrument's own limit.

My reading: the conversion from a manufacturer's limit to a standard uncertainty (treating the limit as a uniform spread, dividing by root 3) is taught in the physics-laboratory literature (Allie and colleagues) but I did not retrieve the sentence, so it is UNCONFIRMED and the brief should not put it in unless a source is added. Students' ideas about a single "exact" value are in 4.7.8 to 4.7.10 below and in section 6.

- **Students expect a single exact value** (4.7.8)
  - Source: Teaching Measurement in the Introductory Physics Laboratory. https://science.uct.ac.za/sites/default/files/content_migration/science_uct_ac_za/2535/files/Allie%2520tpt%25202003.pdf
  - Quote: "a large proportion of stu- dents view the ideal outcome of a single measurement as an"
- **Point paradigm** (4.7.9)
  - Source: The development of first year physics students' ideas about measurement in terms of point and set paradigms: International Journal of Science Education: Vol 23, No 11. https://www.tandfonline.com/doi/abs/10.1080/09500690110039567
  - Quote: "At the heart of the point paradigm is that both action and reasoning are based solely on individual measurements in a data set."
- **Set paradigm** (4.7.10)
  - Source: The development of first year physics students' ideas about measurement in terms of point and set paradigms: International Journal of Science Education: Vol 23, No 11. https://www.tandfonline.com/doi/abs/10.1080/09500690110039567
  - Quote: "subscribing to the set paradigm implies an understanding that a series of measurements are to be viewed as a collective that can be modelled by theoretical constructs, such as the mean and standard deviation."

## 5. Prerequisites

This is read from the briefs in docs/courses and the commit log, not from the built lessons, so I could not check what each lesson actually does on screen. The brief writer should check against the built lessons.

What Dan has, by course:

- AC circuits lesson 2 (the heater test) gives the effective-value idea: the AC wave that heats as much as a DC level, 0.707 of the peak for a sine. Lesson 6 has voltmeters on a series R and L. Lesson 10 has star and delta.
- Electronics lessons 2 and 8 give rectifiers and the six-pulse current taken apart, so a distorted current is already shown to him.
- Inspection and testing gives isolation (prove, test, prove), continuity with nulled leads, insulation resistance with Table 64, devices out and SPDs, and the live tests.
- Insulated systems gives the insulation monitor and clamping feeders to find a fault.
- Fault-finding has the meter-reading test loop and mentions GS38 and clamps.
- Batteries lesson 7 trends impedance readings cell by cell (Megger is there as a source for the method, not a test Dan has done).
- Statistics for engineers gives repeat readings, offset, spread and the mean with its uncertainty.
- Distribution and protection and Motor control give the circuits and loads whose currents and voltages are being measured. I did not check whether current transformers are taught there, so the clamp lesson should not assume it.

What must be taught inline, in my reading:

- The meter's input resistance and burden resistance as part of the circuit (no Thevenin).
- Ghost voltage as a capacitor divider (he has capacitors from AC circuits lesson 5).
- Crest factor and the average-responding scale factor.
- How a clamp works (transformer action; Hall effect).
- The idea of a category and why transients differ with distance (no transient maths).
- Why the guard terminal takes the surface path out.
- Scope controls, probe divider and a floating measurement.
- How to read a specification.

## 6. Misconceptions and learning science

The strongest source is the physics-education paper on multimeters. It says students "fail to treat meters as circuit elements", that standard textbooks and lab manuals do not fix this, and that textbook diagrams may reinforce the belief the lab will behave like the model.

- **Students fail to treat meters as circuit elements** (6.1)
  - Source: Highlighting considerations in experimental design: the case of multimeters - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ac35b1
  - Quote: "In particular, students fail to treat meters as circuit elements, and do not regard the ammeter and voltmeter as instruments that should be connected such that they do not affect the current or voltage to be measured."
- **Textbooks do not fix it** (6.2)
  - Source: Highlighting considerations in experimental design: the case of multimeters - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ac35b1
  - Quote: "These issues are not successfully addressed by standard textbooks or traditional lab manuals"
- **Textbook diagrams reinforce the ideal-circuit belief** (6.3)
  - Source: Highlighting considerations in experimental design: the case of multimeters - IOPscience. https://iopscience.iop.org/article/10.1088/1361-6552/ac35b1
  - Quote: "Standard textbook representations may even reinforce the belief that the experimental circuit in the lab will behave exactly like the model circuit presented in the textbook."

A second study of learners' ideas about ammeters and voltmeters found that most held a misconception, and only about a quarter gave a correct account. The ammeter is seen as an invisible component.

- **Ammeter seen as an invisible component** (6.4)
  - Source: Open Access proceedings Journal of Physics: Conference series. https://events.saip.org.za/event/7/contributions/4904/attachments/1727/2342/papersaip2011RTM.pdf
  - Quote: "To an educator an ammeter does not change the characteristics of a circuit; it is therefore an invisible component."
- **Only 24% gave an acceptable account of the ammeter** (6.5)
  - Source: Open Access proceedings Journal of Physics: Conference series. https://events.saip.org.za/event/7/contributions/4904/attachments/1727/2342/papersaip2011RTM.pdf
  - Quote: "Only 24% presented scientifically acceptable responses."

RMS is confused with average and with instantaneous values.

- **RMS is confused with average and instantaneous values** (6.6)
  - Source: A historical study to understand students’ current difficulties about RMS values - IOPscience. https://iopscience.iop.org/article/10.1088/0031-9120/51/4/045004/meta
  - Quote: "They find it difficult to give meaning to root mean square (RMS; or effective) values, which are not understood as average values and are confused with instantaneous values."

On scopes, novices attend to the instrument and not the circuit.

- **Novices attend to the scope and not the circuit** (6.7)
  - Source: A tool to see with or just something to manipulate?. https://www.sefi.be/wp-content/uploads/2017/09/54813-BERNHARD.pdf
  - Quote: "For the first year students the oscilloscope itself was the focus of attention and little connection were made to the actual circuit and its physical behaviour and the concepts involved."

On how to teach it, misconceptions are hard to shift by lecture and go unrecognised by students; one study cut them with an interactive simulation; and poor conceptual scores after traditional teaching are typical.

- **Misconceptions persist and go unrecognised** (6.8)
  - Source: Kasuari: Physics Education Journal (KPEJ) Universitas Papua. https://journalfkipunipa.org/index.php/kpej/article/download/947/579
  - Quote: "Such incorrect beliefs are not only difficult to correct through conventional lectures, but are also often unrecognized by students themselves"
- **Simulation-assisted learning cut misconceptions on AC** (6.9)
  - Source: Kasuari: Physics Education Journal (KPEJ) Universitas Papua. https://journalfkipunipa.org/index.php/kpej/article/download/947/579
  - Quote: "This study aimed to reduce the number of students experiencing misconceptions on AC topics through PhET-assisted learning."
- **Poor conceptual scores after traditional teaching are typical** (6.10)
  - Source: Addressing student misconceptions of phasors and AC resonance. https://opus.lib.uts.edu.au/bitstream/10453/153842/2/Daniel_2012_Addressing%20student%20misconceptions.pdf
  - Quote: "Such poor performance on a conceptual test, even after traditional instruction, is unfortunately all too typical"

My reading: the evidence supports the course's plan. Put a meter on the screen as a component whose resistance can be dragged. Ask for a prediction before the reading. Use the set-of-readings idea (4.7.9, 4.7.10) so Dan reads a spread, not a point.

## 7. Where it is used by an electrician going into marine engineering

Each of these is a public source, with no claim about how a particular boat does it.

A crew member set a multimeter to resistance on an energised system (Transport Canada's bulletin).

- **Ship crew set a multimeter to resistance on an energised system** (7.1)
  - Source: Bulletin No.: 10/1994. https://tc.canada.ca/en/marine-transportation/marine-safety/ship-safety-bulletins/bulletin-no-10-1994
  - Quote: "In this incident it appears a member of the ship's crew was attempting to measure voltage on an energized system while the multimeter, which he was using, was mistakenly set to the resistance"

The MCA's accident note: meter not rated, no proving of the circuit, and home-made leads (3.5 above, 3.29 to 3.31).

Drive and charger measurements need a true-rms meter, and a drive's output needs the filter (4.1).

- **Drive troubleshooting: true rms needed on drive supplies and chargers** (7.3)
  - Source: Tips for Getting the Most Out of Your Digital Multimeter | EC&M. https://www.ecmweb.com/test-measurement/article/55269493/tips-for-getting-the-most-out-of-your-digital-multimeter [SECONDARY]
  - Quote: "Reading voltage values in electronic circuits, such as variable-frequency drives (VFDs), uninterruptible power supply (UPS) systems, battery chargers, and any distribution system supplying significant electronic loads, requires the use of a “true-rms” meter rather than an “average-responding” DMM."

Insulation testing on a vessel has to account for electronics, drives, chargers and surge protection.

- **Megger test on a vessel: disconnect electronics and drives** (7.4)
  - Source: What Is a Megger Test? Insulation Resistance Testing Explained. https://krmyacht.com/blog/megger-test [SECONDARY]
  - Quote: "Disconnect sensitive equipment such as electronics, drives, chargers, surge protection and control modules, following the equipment maker’s instructions. This stops the test voltage damaging them or distorting the reading."

Syllabus and standards lines above (3.1 to 3.3) show the same duties in the Merchant Navy ETO syllabus and the maritime electrical fitter standards. For the Navy's own courses Dan has no syllabi and I did not look for them.

## 8. Size and the core for 7 lessons

How many lessons the benchmarks spend: Brilliant Circuits has 31 lessons in seven levels, and its measurement content is one lesson (Measuring Voltage). The NPTEL measurement course is 12 weeks for a whole undergraduate subject. Nothing I found gives a single focused course on electrical test instruments for a technician, so there is no like-for-like count.

My reading, and a guess: seven lessons fit, one per part of the scope, in this order:

1. The meter is part of the circuit: loading, burden voltage, ghost voltage and LoZ (4.2). Put first because the sources say it is the misconception that blocks the rest.
2. True rms and crest factor, including drive outputs and the low-pass setting (4.1).
3. Clamp meters: CT, Hall, leakage, and where they mislead (4.3).
4. Categories and safe instruments beyond GS38 (4.4).
5. Insulation testers: test current, the guard and the voltage (4.5).
6. Oscilloscopes: timebase, volts per division, trigger, probes, floating (4.6).
7. Accuracy: the specification, resolution and calibration (4.7).

If the brief wants fewer, lessons 3 and 4 are the pair to merge, since both are about instruments that are safe and not misleading. If more, lesson 6 splits into the controls and the safe measurement on drives.

## Unconfirmed, in one list

- That Brilliant has no measurement course (absence).
- IEC's own titled description of IEC 61010-1 (the page was a sign-in page).
- MSN 1860 Amendment 1 syllabus lines on measuring equipment (original MSN 1860 and MIN 654 read instead).
- Any Pearson HN unit on instruments (4019 has none; 4016 not read).
- The 2 ohm and 12 ohm transient source figures for categories.
- The uniform-distribution conversion from a spec limit to a standard uncertainty.
- That a clamp round both conductors reads zero (common knowledge, no sentence retrieved).
- That LoZ can trip an RCD or load a control input.
- ST1403 is a standard in development and may change.
- Which earlier courses are built, as against briefed.
