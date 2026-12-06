# Maintenance and condition monitoring: research notes

Researched 6 Dec 2026 (RESEARCH-RUN condition-monitoring-2026-12-06) for the Maintenance and condition monitoring
course brief: the Electrical shelf, Testing and maintenance folder. Blurb: "Planned and condition-based
maintenance: insulation trends, thermal imaging, vibration and motor current analysis, catching faults before they
fail." Its sibling, built alongside, is Measurement and test instruments, which owns how the instruments measure,
safety categories and the oscilloscope. This course starts from a reading that is already taken and asks what it
means, how it moves over time and when to act. The brief itself is not written here; these notes are its evidence.

Every finding has its source title, URL and the exact words, copied from a saved tool result by script (the quotes
were not retyped into this file). All of them are listed in `quotes.json` beside this file and were checked with
`node tools/eval/sources.mjs --quotes ... --tools ...` (`failed: 0`). The tool files are in `tools/`.
Findings I could not confirm are marked **UNCONFIRMED**; where only a vendor, trade or republishing site said it,
**SECONDARY**. My own readings are marked "My reading" and are not quotes.

Dan's background (CLAUDE.md) is assumed throughout. He has BS 7671 design and verification, EAL periodic
inspection and in-service inspection and testing (PAT), and cable fault location. The course adds what a fault
trend, a thermal image or a vibration spectrum tells him, and what to do about it. No Royal Navy or boat-specific
claims are made anywhere. Where a source is marine, it is a public classification society or the MCA.

Not read, on purpose: SMQ books marked OFFICIAL. No leadership or management content is proposed.

---

## 1. Benchmark: Brilliant, and the nearest public courses

Brilliant has no course on this ground that I could find. The courses index I fetched lists learning paths only (Math, CS, Data Science and a Science path), so the claim "no condition monitoring course" is **UNCONFIRMED** at course level. The nearest public courses are university syllabi, quoted below, and Brilliant's own Circuits and Electricity and Magnetism courses are quoted for placement and for how a lesson list is paced.

### 1.1 Brilliant and the nearest public courses

- **Brilliant Circuits: 31 lessons, levels 1 to 7**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Circuits Explore the physics behind electricity. 31 Lessons 394 Exercises Level 1 Circuits Current Loops Short Circuits Choosing Bulbs Splitting Current Level Review Level 2 Current The Path of Least Resistance Bulb Brightness Changing Current Different Bulbs Conserving Current Level Review Level 3 Voltage Voltage Measuring Voltage Voltage Around Paths Branched Voltage Level Review Level 4 Power and Resistance Power and Brightness Deducing Power Resistance Solving for Resistance Level Review Level 5 Circuit Analysis Predicting Current Controlling Current Combining Resistance Dividing Resistance Total Resistance Voltage and Resistance Level 6 Comparing Power Resistance and Brightness Relative Resistance Sharing Amps and Volts Parallel Volt Shares Power and Bulb Pairs Level 7 Analyzing Voltage"
- **Brilliant Circuits description and topics**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "Build an intuitive understanding of how electric circuits work, and the underlying concepts of current, voltage, resistance and power. Topics covered * Current * Voltage * Resistance * Power * Series and Parallel Circuits"
- **Brilliant Electricity and Magnetism: 9 lessons and its prerequisites**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "Electricity and Magnetism Discover what powers the devices you use, from your toaster to your cell phone. 9 Lessons"
- **Brilliant Electricity and Magnetism prerequisites**
  - Source: Practice Electricity and Magnetism | Brilliant. https://brilliant.org/courses/electromagnetism
  - Quote: "Prerequisites * Classical Mechanics * Scientific Thinking"
- **Nearest public course: Nirma University Condition Monitoring of Electrical Machines, outcomes**
  - Source: https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2025/09/4EE103ME25-DE_IV.pdf. https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2025/09/4EE103ME25-DE_IV.pdf
  - Quote: "Course Title: Condition Monitoring of Electrical Machines Course Type: Department Elective-IV Year of Introduction: | 2025 —26 L | T | Practical Component | C LPW | PW wis 3 | 0 2 - -|-|4 Course Learning Outcomes (CLOs): At the end of the course, the students will be able to — 1. apply principles of time and frequency domain for condition monitoring of (BL3) electrical machines 2. distinguish the types of fault(s) in electrical machine 3. choose an appropriate non-destructive diagnostic technique to diagnose the (BL3) electrical machine 4. infer the results of non-destructive tests and take necessary precautions"
- **Nirma units 1 to 3 in order**
  - Source: https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2025/09/4EE103ME25-DE_IV.pdf. https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2025/09/4EE103ME25-DE_IV.pdf
  - Quote: "Maintenance and Condition Monitoring Importance and necessity of maintenance, Different maintenance strategies like Breakdown maintenance, planned maintenance, preventive maintenance and condition-based maintenance of transformer, induction motor and alternators, Insulation failure modes, Concept of condition monitoring of electrical equipment"
- **Nirma unit 2 test techniques**
  - Source: https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2025/09/4EE103ME25-DE_IV.pdf. https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2025/09/4EE103ME25-DE_IV.pdf
  - Quote: "Various Test Techniques Thermal test, acoustic test, vibration analysis, chemical analysis: dissolved gas analysis, Furan analysis, degree of polymerisation, electrical analysis: current signature analysis, insulation resistance test, loss angle test, partial discharge test, impulse test, frequency response analysis, wavelet transform, short time Fourier transform, power spectral density, International guidelines and standards for various test techniques"
- **Singapore Institute of Technology course aim**
  - Source: EEE6008 Condition Monitoring in Power Engineering | Singapore Institute of Technology. https://www.singaporetech.edu.sg/sitlearn/courses/engineering/eee6008-condition-monitoring-power-engineering
  - Quote: "This course provides in-depth knowledge of the deterioration and failure mechanisms of major power system equipment and assets, and how their health status and conditions can be monitored and assessed."

### 1.2 Strategy words and the P-F idea, as the sources define them

- **Class society guide: CBM is also called predictive maintenance**
  - Source: Guide for Surveys Based on Machinery Reliability and Maintenance Techniques. https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/survey_and_inspection/121-guide-for-surveys-based-on-machinery-reliability-and-maintenance-techniques/MRM_Guide_e-Jan23.pdf
  - Quote: "Condition based maintenance, also known as predictive maintenance, is a failure management strategy, with tasks conducted on a frequent or real-time basis, which is based on the use of Condition Monitoring (CM) to determine when corrective action or part replacement is required."
- **SAE JA1012: five criteria for an on-condition task** **SECONDARY** (a copy of SAE JA1012 hosted by a third party; the standard itself is a paid document)
  - Source: JA1012_200201.fm. https://ifmaindy.org/images/downloads/RCM/a_guide_to_the_rel_centered_maint_rcm_standard.pdf
  - Quote: "There shall exist a clearly defined potential failure. b. There shall exist an identifiable P-F interval (or failure development period). c. The task interval shall be less than the shortest likely P-F interval. d. It shall be physically possible to do the task at intervals less than the P-F interval. e. The shortest time between the discovery of the potential failure and the occurrence of the functional failure (the P-F interval minus the task interval) shall be long enough for predetermined action to be taken to avoid, eliminate or minimize the consequences of the failure mode."
- **SAE JA1012: check interval must be less than the P-F interval** **SECONDARY** (a copy of SAE JA1012 hosted by a third party; the standard itself is a paid document)
  - Source: JA1012_200201.fm. https://ifmaindy.org/images/downloads/RCM/a_guide_to_the_rel_centered_maint_rcm_standard.pdf
  - Quote: "The P-F interval governs how often on-condition tasks must be done. In order to detect the potential failure before it becomes a functional failure, the interval between checks must be less than the P-F interval."
- **SAE JA1012: too long a gap can miss it; too short wastes effort** **SECONDARY** (a copy of SAE JA1012 hosted by a third party; the standard itself is a paid document)
  - Source: JA1012_200201.fm. https://ifmaindy.org/images/downloads/RCM/a_guide_to_the_rel_centered_maint_rcm_standard.pdf
  - Quote: "Note that if an on-condition task is done at intervals that are longer than the P-F interval, there is a chance that the potential failure will be missed altogether. On the other hand, if the task is done at too small a fraction of the P-F interval, resources will be wasted on the checking process."
- **SAE JA1012: usual rule is half the P-F interval** **SECONDARY** (a copy of SAE JA1012 hosted by a third party; the standard itself is a paid document)
  - Source: JA1012_200201.fm. https://ifmaindy.org/images/downloads/RCM/a_guide_to_the_rel_centered_maint_rcm_standard.pdf
  - Quote: "In most cases, it is sufficient to select a task interval equal to half of this P-F interval."
- **SAE JA1012: net P-F interval and time to act** **SECONDARY** (a copy of SAE JA1012 hosted by a third party; the standard itself is a paid document)
  - Source: JA1012_200201.fm. https://ifmaindy.org/images/downloads/RCM/a_guide_to_the_rel_centered_maint_rcm_standard.pdf
  - Quote: "The net P-F interval governs the length of the period available to take whatever action is needed to reduce or eliminate the consequences of the failure mode. For an on-condition task to be technically feasible, the net P-F interval must be longer than the period required to avoid or reduce the consequences of failure mode. If the net P-F interval is too short for sensible action to be taken, then the on-condition task is not technically feasible."
- **Reactive maintenance defined** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Predictive Maintenance Basics for Process Safety Engineers | AIChE. https://www.aiche.org/resources/publications/cep/2023/may/predictive-maintenance-basics-process-safety-engineers
  - Quote: "refers to work done to repair and restore equipment in response to failures, breakdowns, and unplanned events."
- **Preventive maintenance defined as scheduled work** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Predictive Maintenance Basics for Process Safety Engineers | AIChE. https://www.aiche.org/resources/publications/cep/2023/may/predictive-maintenance-basics-process-safety-engineers
  - Quote: "refers to plans and procedures to perform parts replacements, inspections, and testing on equipment and components on pre-defined scheduled intervals. The intervals may be calendar-based or runtime-based."
- **Condition-based monitoring defined** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Predictive Maintenance Basics for Process Safety Engineers | AIChE. https://www.aiche.org/resources/publications/cep/2023/may/predictive-maintenance-basics-process-safety-engineers
  - Quote: "typically refers to a suite of technologies used to take measurements and make interpretations about equipment health. The data is taken from the equipment itself rather than from the process media. These data can indicate symptoms that an early-stage failure is progressing. The data is gathered on scheduled intervals or continuously."
- **Predictive maintenance as a type of condition-based**
  - Source: From Corrective to Predictive Maintenance—A Review of Maintenance Approaches for the Power Industry - PMC. https://pmc.ncbi.nlm.nih.gov/articles/PMC10346720
  - Quote: "In predictive maintenance, the servicing is carried out when it is required, usually shortly before a fault is expected. The essence of this approach is to predict the health of a machine based on repeated analysis or known characteristics. Therefore, predictive maintenance is a type of condition-based maintenance in which we predict future performance based on current and historical indicators."

**My reading.** There are two honest benchmarks. Brilliant Circuits (31 lessons in seven levels, no prior knowledge assumed) is the pacing Dan is already used to: one idea per lesson, a level check at the end. It stops at circuit analysis and power, so it is a placement marker, not a model for this course. The nearest public syllabus is Nirma University's Condition Monitoring of Electrical Machines: three units, 45 teaching hours, in the order maintenance strategies, then machine and insulation failure, then test techniques (thermal, acoustic, vibration, dissolved gas, current signature, insulation resistance, partial discharge and others). That is a list of topics, not a lesson design. Singapore Institute of Technology's course aim is deterioration and failure mechanisms, then how health is monitored. So the common order is strategy, then how things fail, then the tests. A course for Dan can keep that order but must keep each test to what a technician does with a reading, since he does not design the monitoring programme.

The strategy words are not used the same way everywhere. AIChE says predictive and condition-based are sometimes used for the same thing; the power-industry review calls predictive a type of condition-based; the class society guide calls condition-based "also known as predictive". The course should use "condition-based" and say once that predictive is the same idea in many texts.

**UNCONFIRMED:** that Brilliant offers nothing on maintenance (only the path-level index was returned; the Science path course list came back as navigation only). **UNCONFIRMED:** Nirma's unit 4 or any lab content (the text I saw gives three units).

---

## 2. Other courses and guides: their order, and the standards as titles

Order of teaching in the guides a technician actually reads. Standards (IEEE 43, NFPA 70B, IEC) appear as titles and single values only, because the standards themselves are paid documents I did not see. Where a value comes from a vendor guide, that is stated.

### 2.1 Insulation testing guides (Megger, Fluke)

- **Megger Insulation Testing Guide: chapter 1 order, from timed IR to choosing a maintenance schedule**
  - Source: Insulation Testing Guide | Megger. https://www.megger.com/en/Insulation_Testing_Guide
  - Quote: "Timed insulation resistance, timed IR (t) * Temperature correction of IR * Trending of values with respect to time * Choosing maintenance schedule"
- **Megger guide: core diagnostic values**
  - Source: Insulation Testing Guide | Megger. https://www.megger.com/en/Insulation_Testing_Guide
  - Quote: "Learn to apply timed IR, temperature correction, trending, PI, and DAR to reveal the true condition of your assets."
- **Megger Q and A: polarisation index definition and good value**
  - Source: Q and A: Insulation resistance testing | Megger. https://www.megger.com/en-us/et-online/june-2019/q-a-insulation-resistance-testing
  - Quote: "In a polarisation index test, the insulation resistance of the test object is measured continuously for a period of 10 minutes. The test set then automatically displays the ratio of the resistance measured after 10 minutes to the resistance measured after one minute. This ratio is the polarisation index. If the insulation is in good condition, the PI will be 2.0 or higher. If the result is lower than this – ratios of less than 1.0 are possible – this is indicative of a problem. This might be nothing worse than surface contamination, but all PI measurements of less than 2.0 suggest the need for further investigation."
- **Megger Q and A: DAR definition and typical good value**
  - Source: Q and A: Insulation resistance testing | Megger. https://www.megger.com/en-us/et-online/june-2019/q-a-insulation-resistance-testing
  - Quote: "The DAR test is a timed insulation test like the PI test, but the times involved are shorter. With a DAR test, the insulation is resistance is measured after the test voltage has been applied for 30 seconds, and again after it has been applied for 60 seconds. The DAR is the ratio of the two results. Since the test times are shorter, the DAR measurement is usually lower than the PI measurement. Typically, the DAR will be 1.4 or higher if the insulation being tested is in good condition."
- **Megger PI test: PI is a ratio of readings at one and ten minutes and is independent of temperature**
  - Source: Polarization index (PI) test | Megger. https://www.megger.com/en/PIpredictor
  - Quote: "The Polarization Index (PI) Test is the most well-known application of the time-resistance method. Readings are taken at one minute and at ten minutes. The one-minute reading is divided by the ten-minute reading to provide a ratio. The result is a single number and can be considered independent of temperature since the thermal mass of the equipment being tested tends to be so great that the overall cooling which takes place during the 10 minutes of the test is negligible."
- **Megger: PI near 1 on oil-filled equipment because liquid insulation behaves differently**
  - Source: Polarization index (PI) test | Megger. https://www.megger.com/en/PIpredictor
  - Quote: "Carrying out a test on these materials would then produce a result very close to 1. An example is oil filled transformers, because behaviour of liquid insulation is physically different from solid insulation."
- **Megger Stitch in Time: halve per 10 C rule**
  - Source: A Stitch in Time. https://megger.widen.net/s/wzw6pczpxk/a-stitch-in-time
  - Quote: "For every 10°C increase in temperature, halve the resistance; or, for every 10°C decrease, double the resistance._ For example, a two-megohm resistance at 20°C reduces to ¹ /2 megohm at 40°C."
- **Megger Stitch in Time: correct readings to a base temperature or read at the same temperature**
  - Source: A Stitch in Time. https://megger.widen.net/s/wzw6pczpxk/a-stitch-in-time
  - Quote: "If you want to make reliable comparisons between readings, you should correct the readings to a base temperature, such as 20°C, or take all your readings at approximately the same temperature (usually not difficult to do)."
- **Megger Stitch in Time: dielectric absorption ratio definition**
  - Source: A Stitch in Time. https://megger.widen.net/s/wzw6pczpxk/a-stitch-in-time
  - Quote: "The ratio of two time-resistance readings (such as a 60-second reading divided by a 30-second reading) is called a dielectric absorption ratio. It is useful in recording information about insulation. If the ratio is a 10-minute reading divided by a 1-minute reading, the value is called the polarization index."
- **Megger above 1 kV guide: spot readings are best used when trended**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "Unless the result is catastrophically low, it is best used when trended against previously obtained values."
- **Megger above 1 kV guide: insulation resistance is highly temperature dependent, correct to a standard temperature**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "However, insulation resistance is highly temperature dependent, and thus the results should be corrected to a standard temperature, usually 40º C. While temperature effects will be covered later, a good rule of thumb is that for every 10º C increase in temperature, the current doubles (resistance halves)."
- **Megger above 1 kV guide: consistent timekeeping, record keeping and trending**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "The key to making the spot reading test valuable is consistent timekeeping, effective record keeping, and trending of results."
- **Megger above 1 kV guide: record humidity because condensation can fool the reading**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "A record of the relative humidity near the equipment at the time of the test is helpful in evaluating the reading and trend as low temperatures and high humidity might suggest condensation on the surface of the insulation."
- **Fluke insulation guide: PI and DAR definitions**
  - Source: Guide to Insulation Resistance Testing | Fluke. https://www.fluke.com/en-us/learn/blog/insulation-testers/use-insulation-resistance-testing-data-to-avert-unexpected-downtime
  - Quote: "PI is the ratio of the 10-minute resistance value to the 1-minute resistance value * DAR is the ratio of the 60-second resistance value to the 30-second resistance value"
- **Megger: relative not absolute, trend matters**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "Insulation resistance readings should be considered relatively rather than absolutely. They can vary widely for one motor or machine tested three days in a row, yet not mean bad insulation. As mentioned, the important information is the trend in readings over a time period, showing lessening resistance and warning of coming problems."
- **Megger: the doctor analogy for recording and trending**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "However, if the doctor records the results of his examination and compares them with those from previous visits, then a trend might be apparent which could lead to medication being prescribed. Similarly, if insulation resistance readings are recorded and compared with previously obtained readings, it may be possible to see a trend and to prescribe remedial actions if such are called for."
- **Megger: a high reading with a worsening trend is worse than a low steady one**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "While Apparatus “A” has much higher absolute resistance values than Apparatus “B,” the trend is quite worrying. Apparatus “B” has a fairly consistent flat trend, indicating that the insulation quality is probably acceptable."
- **Megger: uncorrected readings mislead the trend**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "The readings taken create confusion if they are not corrected for temperature. When plotted, they produce a chart that is of limited use in determining a trend. If the same data is corrected for temperature and plotted, the graph begins to provide a valuable picture of the deterioration of the insulation."
- **Megger: PI is a ratio, independent of temperature**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "The result is a pure number and can normally be considered independent of temperature since the thermal mass of the equipment being tested is usually so great that the overall cooling which takes place during the 10 minutes of the test is negligible."
- **Megger: rule of thumb halve per 10 C**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "In lieu of detailed data, the “rule-of-thumb” is that for every 10º C increase in temperature, halve the resistance; or for every 10º C decrease in temperature, double the resistance. For example, a 100 GΩ resistance at 20º C becomes 25 GΩ at 40º C."
- **Megger: PI reveals moisture ingress**
  - Source: A guide to diagnostic insulation testing above 1 kV. https://www.megger.com/sites/g/files/utfabz201/files/dam/tprkwbbyv4/Above-1kV_InsulationGuide_br_en.pdf?changed=1793120576
  - Quote: "the Polarization Index test is particularly valuable in revealing moisture ingress, oil soaks, and similar pervasive contamination."

### 2.2 Thermography, vibration and motor-current notes (NETA, SKF, ABB)

- **Fluke thermal imaging app note: heating goes with the square of the current** **SECONDARY** (a vendor application note summarising NETA tables)
  - Source: APP NOTE: 3358415 Electrical inspections using thermal imaging. https://media.fluke.com/e5fe5900-3285-4e45-8896-b10600678538_original%20file.pdf
  - Quote: "Heating is generally related to the square of the current; therefore, the load"
- **Fluke thermal imaging app note: delta T from comparing similar components** **SECONDARY** (a vendor application note summarising NETA tables)
  - Source: APP NOTE: 3358415 Electrical inspections using thermal imaging. https://media.fluke.com/e5fe5900-3285-4e45-8896-b10600678538_original%20file.pdf
  - Quote: "These guidelines are based on differ- ences in temperature from one phase conductor or component to another."
- **SKF spectrum analysis guide covers misalignment, unbalance, looseness, bent shafts, bearing defects**
  - Source: CM5118 EN Spectrum Analysis 121712 - SKF. https://cdn.skfmediahub.skf.com/api/public/0901d1968024acef/pdf_preview_medium/0901d1968024acef_pdf_preview_medium.pdf
  - Quote: "Issues such as misalignment, unbalance, looseness, bent shafts and bearing defects are discussed."
- **ABB: MCSA began as a remote, non-intrusive way to read a motor** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: ELECTRICAL SIGNATURE ANALYSIS EXPLAINED. https://library.e.abb.com/public/44b2c31a5899434cac9f30feb86f1915/4MWA000076_ESA-explainer_ABB_EN_RevD_lowres.pdf?x-sign=Z2Nci2mdJOCGnGcPHHglSJpkO0pMOe3CiHuEM8zlUOhOc9TWkqKYwrbTvnnBRwK8
  - Quote: "In 1985, the Oak Ridge National Laboratory (ORNL) launched a project to assess the age of motor-operated valves in nuclear power plants, at the request of the US Nuclear Regulatory Commission. One focus of this work was to extract useful information from a motor’s running current, which had the advantage that it could be acquired remotely and non-intrusively."

### 2.3 Standards, as titles and single values only (IEEE 43, NFPA 70B)

- **IEEE 43-2013 title and scope**
  - Source: 43-2013 - IEEE Recommended Practice for Testing .... https://ieeexplore.ieee.org/document/6799983
  - Quote: "This document describes a recommended procedure for measuring insulation resistance of armature and field windings in rotating machines rated 750 W or greater."
- **NFPA 70B product page: structured electrical maintenance program**
  - Source: NFPA 70B, Standard for Electrical Equipment Maintenance (2023). https://www.nfpa.org/product/nfpa-70b-standard-for-electrical-equipment-maintenance/p0070bcode/nfpa-70b-standard-for-electrical-equipment-maintenance-2023/70b23
  - Quote: "Structured Electrical Maintenance Program Requirements: Establish an electrical maintenance program (EMP) with defined responsibilities, equipment surveys, maintenance priorities, documented procedures, inspections, servicing, testing, and record retention."
- **NFPA 70B: interval set by condition, criticality and environment, the highest one decides** **SECONDARY** (a vendor white paper on NFPA 70B)
  - Source: Understanding 2023 NFPA 70B - Standard for electrical equipment maintenance. https://www.eaton.com/content/dam/eaton/services/eess/eess-documents/eaton-nfpa-70b-white-paper-wp027024Xen.pdf
  - Quote: "The equipment condition assessment (ECA) is driven by the HIGHEST value of these three conditions."

### 2.4 HSE guidance

- **HSE: the Regulations do not specify what, by whom or how often**
  - Source: Maintaining portable electricla equipment. https://www.hse.gov.uk//pubns/priced/hsg107.pdf
  - Quote: "The Regulations do not specify what needs to be done, by whom or how frequently (for example, they do not make it a legal requirement to test all portable electrical appliances every year)."
- **HSE: maintenance means balancing the level of risk against the measures needed**
  - Source: Introduction to electrical safety - HSE. https://www.hse.gov.uk/electricity/introduction.htm
  - Quote: "You must make sure electrical equipment and installations are maintained to prevent danger, so far as reasonably practicable. This means balancing the level of risk against the measures needed to control the real risk in terms of money, time or trouble."

**My reading.** Megger's Insulation Testing Guide order is the best model for teaching insulation: timed readings, then correcting for temperature, then trending, then choosing the maintenance schedule. That is also the order Dan will meet them in: you cannot trust a trend until the readings are corrected, and you cannot choose a schedule until you have a trend. The Fluke note on thermal imaging adds the idea that matters most for a technician: compare similar parts under the same load (NETA's delta-T tables rest on that) and do not read one image as a verdict. Single values worth carrying as numbers: PI of 2.0 or more is good on solid insulation (Megger); DAR of 1.4 or more typically good (Megger); halve the resistance for each 10 C rise (Megger rule of thumb); at least 40 percent load for a thermal inspection (Fluke, and NFPA 70B as reported by EPRI); ISO 20816-3 treats a step of more than 25 percent of the zone B/C boundary as significant (Fabrico, SECONDARY). Each is a rule or a cited constant, not an invented number.

HSE is the only source in this section that says the quiet part: the Regulations do not say how often. Here the interval is a judgement set by condition and what is found. That is my reading, and the brief should not link it to any particular BS 7671 interval.

**UNCONFIRMED:** the content of IEEE 43-2013 and NFPA 70B beyond their titles, scope lines and the Eaton white paper (SECONDARY) on 70B. The NETA delta-T figures come from a Fluke application note on NETA's MTS tables (SECONDARY); I did not see NETA's own document.

---

## 3. Marine and trade use: STCW, MCA, Pearson HN, IfATE and Dan's EAL awards

What the marine and trade qualifications already cover, so the course does not repeat them. Dan's EAL awards (periodic inspection, in-service inspection and testing, fundamental inspection and testing) are about checking an installation or appliance against a pass mark. None of them is about a trend over years or about a motor's own health.

### 3.1 STCW, MCA notices and the ETO oral

- **STCW A-III/6 evaluation criteria for maintenance and repair** **SECONDARY** (a copy of the STCW table, text jumbled by extraction)
  - Source: STCW Code - Table A-III/6. https://www.edumaritime.net/images/docs/stcw-table-a-iii-6.pdf
  - Quote: "Selection and use of hand tools, equipment electrical equipment measuring instruments, and required before personnel .1 approved workshop testing equipment are are permitted to work on skills training appropriate and interpretation"
- **MCA MSN 1860 oral syllabus topic 1: machines theory, instrumentation, alarm and monitoring systems**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Electrical machines theory (construction, working principle and protection devices for Generator, Motor (including types and various starting methods) and Transformer); o Fundamentals of electronics and power electronics; o Electrical power distribution boards and electrical equipment; o Fundamentals of automation, automatic control systems; o Instrumentation , alarm and monitoring systems;"
- **MCA MSN 1860 oral syllabus: earthing systems and earth fault finding**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "knowledge of earthing systems and earth fault finding procedures."
- **MCA MIN 654: oral exam tests megger and monitoring systems, battery maintenance, earth monitoring**
  - Source: M Notice Template - MSF 5011 - GOV.UK. https://assets.publishing.service.gov.uk/media/69e78cff606c20d4121631df/MIN_654_Engineering_and_Electro-technical_Officer_Oral_Exam_Syllabus_-_Amendment_1__April_2026_.pdf
  - Quote: "Candidate is evaluated on construction and operation of electrical testing and measuring equipment like multimeter, megger etc. Knowledge and understanding of monitoring systems, auto control"
- **MCA MIN 720: experienced seafarers work towards an HNC or similar to show underpinning knowledge**
  - Source: MIN 720 (M) Amendment 1 - Transforming seafarer training: the UK’s modernised officer qualifications syllabus - GOV.UK. https://www.gov.uk/government/publications/min-720-m-amendment-1-transforming-seafarer-training-the-uks-modernised-officer-qualifications-syllabus/min-720-m-amendment-1-transforming-seafarer-training-the-uks-modernised-officer-qualifications-syllabus
  - Quote: "Experienced seafarers will work towards a recognised HNC/Cert HE/National Diploma qualification. This will be required to demonstrate the underpinning knowledge of an ETO CoC."
- **MSN 1860: HV tests in the ETO syllabus include PI and trending IR**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Polarisation Index test for HV transformers;  Trending HV IR tests."
- **MSN 1860: detect malfunctions and locate faults**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Detection of electric mal function, location of faults and measures to prevent damage;"
- **MSN 1860: function and performance tests of monitoring and protective devices**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "Function and performance tests of the following;  Monitoring system;  Automatic control system;  Protective devices."
- **MSN 1860: care when insulation testing equipment with electronics**
  - Source: MSN 1860 (M). https://assets.publishing.service.gov.uk/media/5df75bcce5274a08dacf0fe2/MSN1860.pdf
  - Quote: "The precautions while carrying out insulation test on equipment incorporated with electronic circuit and devices;"

### 3.2 Pearson HN, IfATE standards and Dan's EAL awards

- **Pearson HN Unit 4018: unit title, level and credits** **SECONDARY** (a copy of the Pearson unit descriptors hosted by a third party)
  - Source: Unit Descriptors for the Pearson BTEC Higher Nationals Engineering Suite (2024). https://unicourse.org/wp-content/uploads/2022/09/U4018.pdf
  - Quote: "Unit 4018: Maintenance Engineering Unit Code: D/651/0736 Level: 4 Credits: 15"
- **Pearson HN engineering suite 2024: Electrical Machines is a specialist mandatory unit in the HN in Electrical and Electronic Engineering**
  - Source: Pearson BTEC Higher National qualifications in Electrical and Electronic Engineering for England. https://qualifications.pearson.com/content/dam/pdf/BTEC-Higher-Nationals/electrical-electronic-engineering-for-england/2024/specification/9781292448480-btec-hn-l4-l5-electric-electron-engin-engl.pdf
  - Quote: "Specialist Mandatory Unit 4019: Electrical and Electronic Principles 15 4 Specialist Mandatory Unit 4021: Electrical Machines"
- **IfATE engineering technician standard (maritime electrical fitter option): condition monitoring knowledge**
  - Source: Engineering technician / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0457-v1-4
  - Quote: "understand condition monitoring methods and equipment used and understand how the information gained supports the planning of maintenance activities * understand how to minimise machinery downtime by implementing planned preventative maintenance programmes"
- **IfATE engineering technician standard: skill to carry out condition monitoring**
  - Source: Engineering technician / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0457-v1-4
  - Quote: "carry out condition monitoring of plant and equipment"
- **IfATE maritime electrical fitter role: fault diagnosis and maintenance of electrical systems on maritime vessels**
  - Source: Engineering technician / Skills England. https://skillsengland.education.gov.uk/apprenticeship-standards/st0457-v1-4
  - Quote: "The Electrical Fitter utilises engineering drawings, data and documentation in order to undertake the manufacture, installation, testing, commissioning, fault diagnosis, maintenance, overhaul and removal of electrical and data systems on maritime vessels."
- **IfATE marine electrician L3: checking, testing and diagnosing the condition of systems**
  - Source: Marine electrician (level 3) - apprenticeship training course. https://findapprenticeshiptraining.apprenticeships.education.gov.uk/courses/625?location=Camden%20Town%20with%20Primrose%20Hill%2C%20Greater%20London
  - Quote: "How to check, test, and diagnose the condition of different marine electrical and electronic systems."
- **EAL PAT qualification: units of measurement, equipment classes, procedures and documentation**
  - Source: Qualification Specification. https://assets-us-01.kc-usercontent.com/da3e2b8a-f498-0050-c097-1c7a05f428b8/76b4860d-d1dc-41a2-9489-2eec72e96597/EAL_QPAT3_QS_3.pdf
  - Quote: "Understand the procedures for the in-service inspection and testing of electrical equipment."
- **EAL Periodic Inspection award: condition reporting of single and three phase low voltage installations**
  - Source: EAL Level 3 Award in the Periodic Inspection, Testing and Certification of Electrical Installations. https://eal.org.uk/qualifications/eal-level-3-award-in-the-periodic-inspection-testing-and-certification-of-electrical-installations
  - Quote: "periodic inspection, testing and condition reporting of single and three phase low voltage electrical installations."
- **IfATE marine electrician: battery condition check**
  - Source: Marine electrician (level 3) - apprenticeship training course. https://findapprenticeshiptraining.apprenticeships.education.gov.uk/courses/625?location=Camden%20Town%20with%20Primrose%20Hill%2C%20Greater%20London
  - Quote: "Check, test, and diagnose battery condition and alternating current (ac) power systems and record results."
- **Pearson Unit 4018: maintenance programmes compared** **SECONDARY** (a copy of the Pearson unit descriptors hosted by a third party)
  - Source: Unit Descriptors for the Pearson BTEC Higher Nationals Engineering Suite (2024). https://unicourse.org/wp-content/uploads/2022/09/U4018.pdf
  - Quote: "Reactive, preventive, predictive and reliability centred maintenance Comparison of the presented maintenance programmes – for example, Total Productive Maintenance (TPM), Condition Based Maintenance (CBM), Run-to-Failure Maintenance (RTF), Mean Time Between Failure (MTBF); compare and adapt latest advances in maintenance programmes"
- **Pearson Unit 4018: in-service live maintenance** **SECONDARY** (a copy of the Pearson unit descriptors hosted by a third party)
  - Source: Unit Descriptors for the Pearson BTEC Higher Nationals Engineering Suite (2024). https://unicourse.org/wp-content/uploads/2022/09/U4018.pdf
  - Quote: "In-service (live) preventative maintenance e.g. thermographic survey, partial discharge inspection"

### 3.3 Class societies: condition-based maintenance at sea

- **Bureau Veritas naval rules: electrical switchboard survey includes the insulation resistance test**
  - Source: 483-NR_Consolidated_2026-12.pdf. https://rulesexplorer-docs.bureauveritas.com/documents/nr483/dec2026/483-NR_Consolidated_2026-12.pdf
  - Quote: "3.6 Electrical switchboard 3.6.1 The survey is to include: • the cleaning of the switchboard • the verification of the connection assemblies, locking device tightening and busbar tightening • the examination of the condition of the circuit-breakers, switches and fuses • the verification of the contacts and screens • the checking of the measuring instruments, which are to be re-calibrated or replaced, if inaccurate • the insulation resistance test."
- **Bureau Veritas naval rules: generators survey includes air gap clearances, bearings and insulation resistance**
  - Source: 483-NR_Consolidated_2026-12.pdf. https://rulesexplorer-docs.bureauveritas.com/documents/nr483/dec2026/483-NR_Consolidated_2026-12.pdf
  - Quote: "3.7 a.c. and d.c. generators 3.7.1 The survey is to include: • the removal of protection plates and brush carriers • the cleaning of field coils and armature windings • the verification of proper contact of brushes, which are to be renewed if excessively worn • the verification of commutators and sliprings • the measurement of air gap clearances • the checking of journals and bearings • the insulation resistance test."
- **Bureau Veritas: condition based maintenance notation needs a planned maintenance system and baseline readings**
  - Source: 483-NR_Consolidated_2025-12. https://rulesexplorer-docs.bureauveritas.com/documents/nr483/dec2025/483-NR_Consolidated_2025-12.pdf
  - Quote: "4.11.1 Condition based maintenance The additional service features CBM and [CBM] are assigned to ships where a Planned Maintenance Survey system for machinery (PMS) is implemented and on which at least one machinery item is to be surveyed under a Condition Based Maintenance scheme"
- **Bureau Veritas: condition monitoring equipment installed with a set of base line readings**
  - Source: 483-NR_Consolidated_2025-12. https://rulesexplorer-docs.bureauveritas.com/documents/nr483/dec2025/483-NR_Consolidated_2025-12.pdf
  - Quote: "3.1 Installation survey 3.1.1 Condition monitoring equipment is to be installed and surveyed in accordance with the Society’s rules, and a set of base line readings is to be taken."
- **Bureau Veritas: owner decides the extent of condition-based maintenance and the minimum parameters**
  - Source: 483-NR_Consolidated_2026-12.pdf. https://rulesexplorer-docs.bureauveritas.com/documents/nr483/dec2026/483-NR_Consolidated_2026-12.pdf
  - Quote: "6.1.1 The extent of condition-based maintenance and associated monitoring equipment to be included in the maintenance scheme is decided by the Owner. The minimum parameters to be checked in order to monitor the condition of the various machinery for which this type of maintenance is accepted are indicated in [6.1.2] to [6.1.5]."
- **DNV: condition based maintenance on ships**
  - Source: Condition Based Maintenance (CBM). https://dnv.com/services/offshore-classification/fleet-in-service/condition-based-maintenance
  - Quote: "survey arrangement based on a predictive maintenance approach that spot upcoming equipment failure so maintenance can be proactively scheduled when it is needed – and not before."
- **DNV: electrical systems integrity management**
  - Source: Electrical Systems Integrity Management (ESIM). https://dnv.com/services/offshore-classification/fleet-in-service/electrical-systems-integrity-management
  - Quote: "Performing inspection and testing the traditional way results in operational downtime and little flexibility to utilize opportunities in operation to perform testing and inspection."

**My reading.** STCW A-III/6 and the MCA's MSN 1860 oral syllabus already name this ground for an electro-technical officer: monitoring systems, megger testing, "Polarisation Index test for HV transformers" and "Trending HV IR tests", detecting faults and "measures to prevent damage", and function and performance tests of monitoring and protective devices. The syllabus lines are topics, not depth. So a lesson on PI and trending is well inside what a marine electrical qualification expects, and Dan's later college route (the Pearson HN Maintenance Engineering unit 4018 lists reactive, preventive, predictive and reliability-centred maintenance, and "in-service (live) preventative maintenance e.g. thermographic survey, partial discharge inspection") will meet it again.

Dan's EAL awards (periodic inspection and testing, in-service inspection and testing) give him the measuring and recording habits. They do not cover trending, thermography, vibration or MCSA, so none of this repeats them. The IfATE engineering technician standard (maritime electrical fitter option) has the skill "carry out condition monitoring of plant and equipment" and the knowledge "understand condition monitoring methods and equipment used"; the Marine electrician L3 standard has "how to check, test, and diagnose the condition of different marine electrical and electronic systems". The Marine electrician standard is titled level 3; both are public apprenticeship standards, which is what CLAUDE.md says to plan against. I did not find a public syllabus for the Navy leading-rate courses and I am not guessing one.

Class societies (Bureau Veritas, DNV) show the working form: a condition-based maintenance notation needs a planned-maintenance system plus baseline readings; the owner decides how much is monitored. That is marine and public, with nothing about any boat.

UNCONFIRMED: the EAL Level 2 Fundamental Inspection award page and the IfATE st1403 maritime electrical page both failed to fetch (403 and 404). What I say about Dan's L2 award rests on his own record in CLAUDE.md, not on a quote. The STCW table (edumaritime.net) is a copy and its text came out jumbled in extraction, so I leaned on MSN 1860 instead.

---

## 4. Scope: what the course teaches, topic by topic

Grouped as the seven planned lessons need them. Strategy and P-F first, then the three measurements a trend can be built on, then motor current analysis, then the other tests as outline only.

### 4.2 Insulation trends

- **Plant Engineering: surge test finds turn-to-turn, coil-to-coil and phase-to-phase shorts, only after IR is acceptable** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: How to field test 3-phase squirrel cage motors - Plant Engineering. https://www.plantengineering.com/how-to-field-test-3-phase-squirrel-cage-motors
  - Quote: "The surge test can detect turn-to-turn, coil-to-coil or phase-to-phase shorts. A common issue when surge testing an assembled motor is “rotor coupling” — a magnetic interaction between a squirrel cage rotor and the stator winding that can produce a dual trace of voltage as seen on the screen of a surge tester or an oscilloscope. Turning the rotor a few mechanical degrees will merge the traces, unless the winding has a fault or other defect (e.g., unbalanced winding circuits). Perform the surge test only if the winding has an acceptable IR value and, if applicable, an acceptable PI value."
- **Plant Engineering: insulation readings are temperature sensitive and corrected to 40 C** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: How to field test 3-phase squirrel cage motors - Plant Engineering. https://www.plantengineering.com/how-to-field-test-3-phase-squirrel-cage-motors
  - Quote: "IR readings are temperature sensitive, so to be meaningful they should be corrected to the standard temperature of 40° C (see Table 1)."
- **Partial discharge defined: localized dielectric breakdown in voids or at insulation surfaces**
  - Source: A Review of Electric Machine Stator Winding Insulation Diagnostic Signal Processing Methods and Metrics. https://www.mdpi.com/2075-1702/14/7/751
  - Quote: "Partial discharge (PD) is a localized dielectric breakdown that occurs within voids, delamination or at surfaces of the insulation system when the local electric field exceeds the breakdown strength of the gas within the defect"

### 4.3 Thermography

- **Thermography: NFPA 70B inspection at maximum load, at least 40 percent for reliable detection**
  - Source: Infrared THermography Guide. https://restservice.epri.com/publicdownload/000000003002012582/0/Product
  - Quote: "NFPA 70B [12] recommends that thermographic inspection be carried out at times of maximum electrical load, but when this is not possible, the load should be at least 40% of rated continuous capacity for reliable detection."
- **Thermography: any one severity table is not universal; different equipment has different criteria**
  - Source: Infrared THermography Guide. https://restservice.epri.com/publicdownload/000000003002012582/0/Product
  - Quote: "Each one of these pieces of equipment will have very different criteria for establishing the tolerance for allowable thermal pattern, temperature limit, or maximum temperature rise (above normal or above ambient). Some simple electrical connections might be tolerant of a temperature up to 75–90°C, whereas a small temperature rise of 5°C above normal could be indicative of a severe problem on an enclosed bus duct or bushings; any thermal indication on a lightning arrestor is an indication that it is in imminent failure."
- **Fluke: reflection equals one minus emissivity; bare metals cannot be measured accurately**
  - Source: Fixing Infrared Thermography Issues on Reflective Surfaces | Fluke. https://www.fluke.com/en/learn/blog/thermal-imaging/fixing-thermography-reflectivity
  - Quote: "Reflection (R) equals 1 minus E. We also need to correct for the temperature being reflected. With these two corrections the imager’s processor can provide an accurate radiometric temperature. There are two situations where this correction is not as accurate as we would like, such as when: 1. The surface being measured has an emissivity of less than 0.6. 2. The reflected temperature is extremely different than the surface temperature This limitation applies to all thermal imaging systems. It means that you cannot accurately measure the temperature of most bare metals."
- **ISA: emissivity scale and which electrical surfaces are reflective**
  - Source: Thermal imaging electrical maintenance application - ISA. https://www.isa.org/intech-home/2016/january-february/features/thermal-imaging-electrical-maintenance-application
  - Quote: "Most painted objects have a high emissivity of about 0.90 - 0.98. Ceramic, rubber, and most electrical tape and conductor insulation have relatively high emissivities as well. Aluminum bus, however, is very reflective, and so are copper and some kinds of stainless steel."
- **ISA: most electrical thermography is comparative: find a spot hotter than similar equipment under the same load**
  - Source: Thermal imaging electrical maintenance application - ISA. https://www.isa.org/intech-home/2016/january-february/features/thermal-imaging-electrical-maintenance-application
  - Quote: "The good news is that most thermal imaging performed for electrical inspection is a comparative, or qualitative, process. You do not usually need a specific temperature measurement. Instead, look for a spot that is hotter than similar equipment under the same load conditions that you do not expect."
- **Fluke preventive maintenance guide: not all problems are hot; a cold component can mean current is shunted away**
  - Source: Guide to Thermal Imaging in Preventive Maintenance Programs | Fluke. https://www.fluke.com/en-us/learn/blog/thermal-imaging/preventive-maintenance
  - Quote: "Not all problems are hot! Blown fuses and restricted flow in cooling systems are just two examples of situations where a problem is indicated by a cooler than normal signature. In other cases, a cold component is abnormal due to the current being shunted away from the high-resistance connection."
- **Fluke preventive maintenance guide: minimum 40 percent of load**
  - Source: Guide to Thermal Imaging in Preventive Maintenance Programs | Fluke. https://www.fluke.com/en-us/learn/blog/thermal-imaging/preventive-maintenance
  - Quote: "Verify that the target system is operating at a minimum 40% of load (lighter loads don’t produce much heat, making it hard to detect problems)."
- **Fluke preventive maintenance guide: wind and air currents cool the hot spot**
  - Source: Guide to Thermal Imaging in Preventive Maintenance Programs | Fluke. https://www.fluke.com/en-us/learn/blog/thermal-imaging/preventive-maintenance
  - Quote: "Account for wind and air currents. These powerful convective forces cool the abnormal hot spots, often below the threshold of detection."
- **Thermography: reflections from shiny surfaces**
  - Source: Guide to Thermal Imaging in Preventive Maintenance Programs | Fluke. https://www.fluke.com/en-us/learn/blog/thermal-imaging/preventive-maintenance
  - Quote: "Consider sources for reflective infrared radiation. Items that have shiny reflective surfaces and are emissive will reflect infrared energy from other nearby objects, including the sun."
- **Thermography: bare metal is hard to measure**
  - Source: Guide to Thermal Imaging in Preventive Maintenance Programs | Fluke. https://www.fluke.com/en-us/learn/blog/thermal-imaging/preventive-maintenance
  - Quote: "Unpainted metals are difficult to measure. To improve measurement accuracy and repeatability, consider affixing “targets,” typically paper stickers, electrical tape or painted spots, to such components."
- **Thermography: keep numbers and images, trend them**
  - Source: Guide to Thermal Imaging in Preventive Maintenance Programs | Fluke. https://www.fluke.com/en-us/learn/blog/thermal-imaging/preventive-maintenance
  - Quote: "Accumulate both numeric temperatures and thermal images, to facilitate long-term data analysis. Temperature trends will show you where to investigate more and where inspections can be less frequent."
- **Thermography: baseline images with alarm temperature**
  - Source: Guide to Thermal Imaging in Preventive Maintenance Programs | Fluke. https://www.fluke.com/en-us/learn/blog/thermal-imaging/preventive-maintenance
  - Quote: "Once you have a database of baseline images, associate an alarm temperature with each one. Upload the most recent version onto your camera before each inspection. If the alarm goes off when you take the new measurement, that indicates a significant change in temperature that needs to be investigated"
- **Thermography first, then other tools to find the cause**
  - Source: Guide to Thermal Imaging in Preventive Maintenance Programs | Fluke. https://www.fluke.com/en-us/learn/blog/thermal-imaging/preventive-maintenance
  - Quote: "If the temperature is noticeably different from previous readings, facilities can then use other maintenance technologies—vibration, motor circuit analysis, airborne ultrasound, and lube analysis—to investigate the source of the problem and determine the next course of action."

### 4.4 Vibration

- **SKF: 2x line frequency is where many electrical problems show up**
  - Source: CM5118 EN Spectrum Analysis 121712 - SKF. https://cdn.skfmediahub.skf.com/api/public/0901d1968024acef/pdf_preview_medium/0901d1968024acef_pdf_preview_medium.pdf
  - Quote: "Many issues associated with electrical problems are detected at 2x line frequency. In North America, line frequency is 60 Hz (3 600 CPM), and in Europe it is commonly 50 Hz (3 000 CPM)."
- **Iris Power: static eccentricity gives elevated 2x line frequency vibration; dynamic gives high 1x that resembles unbalance** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Induction Motor Vibration - Electrical Problems. https://irispower.com/wp-content/uploads/2023/07/Induction-Motor-Vibration-Electrical-Problems-Doyle-IRMC-2023.pdf
  - Quote: "Dynamic Eccentricity • Minimum airgap changes with rotor angle • High 1xTS vibration, resembles mechanical unbalance"
- **MRO Magazine: a motor fault can look like unbalance but balancing will not fix it** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Electric Motor Troubleshooting Using Vibration Analysis - MRO MagazineMRO Magazine. https://www.mromagazine.com/features/electric-motor-troubleshooting-using-vibration-analysis/
  - Quote: "The spectrum of this condition will appear as unbalance, but balancing the shaft and attached components will not solve the problem."
- **Machvory: ISO zones depend on machine group and foundation; change against the baseline often means more** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: MACHVORY | Motor Vibration Limits: ISO 10816 and 20816 Zone Table and Units. https://machvory.co.id/en/blog/standar-vibrasi-motor-listrik
  - Quote: "Change against the motor's own baseline is often more meaningful than the absolute zone, provided the point, direction, and load condition of the measurement are always the same."
- **Machvory: a rise from steady 1.6 to 2.6 in a month deserves more investigation than a steady 2.6** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: MACHVORY | Motor Vibration Limits: ISO 10816 and 20816 Zone Table and Units. https://machvory.co.id/en/blog/standar-vibrasi-motor-listrik
  - Quote: "A motor that sat steady at 1.6 mm/s RMS for two years and then rose to 2.6 mm/s RMS in one month deserves more investigation than a similar motor that has run at 2.6 mm/s RMS since installation"
- **Fabrico on ISO 20816-3: a step change over 25 percent of the zone B/C boundary is significant** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: ISO 20816 Vibration Limits: Zones A to D Chart in mm/s. https://www.fabrico.io/blog/iso-20816-vibration-severity-zones/
  - Quote: "ISO 20816-3 treats any step change, up or down, larger than 25 percent of the Zone B/C boundary as significant"
- **ISO 20816-3 scope: measurements on bearing housings in operation, steady running values and changes**
  - Source: ISO 20816-3:2026 - Mechanical vibration — Measurement and evaluation of machine vibration — Part 3: Industrial machines with operating speeds between 120 r/min and 30 000 r/min. https://www.iso.org/standard/89922.html
  - Quote: "The guidelines are presented in terms of both steady running vibration values and in terms of changes to vibration values which can occur in these steady values."
- **SiliconWit: a baseline is one point, one direction, good condition, stated speed and load** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Trending, Baselines and Alarm Limits | Vibration and Condition Monitoring. https://siliconwit.com/learn/vibration-condition-monitoring/trending-alarm-limits-baselines
  - Quote: "A baseline is the level of one measurement point, in one direction, when the machine is known to be in good condition, at a stated speed and load."
- **Load must be known or the signature is misread** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: ELECTRICAL SIGNATURE ANALYSIS EXPLAINED. https://library.e.abb.com/public/44b2c31a5899434cac9f30feb86f1915/4MWA000076_ESA-explainer_ABB_EN_RevD_lowres.pdf?x-sign=Z2Nci2mdJOCGnGcPHHglSJpkO0pMOe3CiHuEM8zlUOhOc9TWkqKYwrbTvnnBRwK8
  - Quote: "Note how much the signatures vary – if we didn’t know they represented different situations, we would either flag nonexistent damage (because behavior has visibly changed) or miss real damage (because our definition of “healthy behavior” is too broad)"
- **Static eccentricity shows at 2x line frequency, directional** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Induction Motor Vibration - Electrical Problems. https://irispower.com/wp-content/uploads/2023/07/Induction-Motor-Vibration-Electrical-Problems-Doyle-IRMC-2023.pdf
  - Quote: "Elevated 2xLF vibration, directional, may be caused by frame distortion due to “soft foot” condition, rotor bar/slot pass +/- 2xLF"
- **Dynamic eccentricity shows at running speed and resembles unbalance** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Induction Motor Vibration - Electrical Problems. https://irispower.com/wp-content/uploads/2023/07/Induction-Motor-Vibration-Electrical-Problems-Doyle-IRMC-2023.pdf
  - Quote: "High 1xTS vibration, resembles mechanical unbalance, rotor bar/slot pass +/- 2xLF • Caused by poor assembly, bent shaft, severely worn or damaged bearings"
- **Electrical vibration vanishes when power is cut; mechanical persists** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Induction Motor Vibration - Electrical Problems. https://irispower.com/wp-content/uploads/2023/07/Induction-Motor-Vibration-Electrical-Problems-Doyle-IRMC-2023.pdf
  - Quote: "vibration will vanish once power to motor is cut, while “mechanical” vibration will persist"
- **ISO 20816 zones A to D in words** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: ISO 20816 Vibration Limits: Zones A to D Chart in mm/s. https://www.fabrico.io/blog/iso-20816-vibration-severity-zones/
  - Quote: "Zone A : newly commissioned machines normally fall here. Baseline, as-new condition. * Zone B : acceptable for unrestricted long-term operation. * Zone C : unsatisfactory for continuous operation; the machine may run for a limited period until remedial action can be scheduled. * Zone D : severe enough to be considered likely to cause damage."
- **ISO 20816-3 alarm limit from the machine baseline** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: ISO 20816 Vibration Limits: Zones A to D Chart in mm/s. https://www.fabrico.io/blog/iso-20816-vibration-severity-zones/
  - Quote: "ISO 20816-3 gives a simple rule for alarms. Set the ALARM limit at your machine's own steady baseline plus 25 percent of the upper limit of Zone B, and do not normally let it exceed 1.25 times that Zone B limit."
- **ISO 20816-3 change criterion of 25 percent of the B/C boundary** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: ISO 20816 Vibration Limits: Zones A to D Chart in mm/s. https://www.fabrico.io/blog/iso-20816-vibration-severity-zones/
  - Quote: "A reading does not have to reach Zone C to need attention. ISO 20816-3 treats any step change, up or down, larger than 25 percent of the Zone B/C boundary as significant, which is 0.7 mm/s for Group 2 rigid and 1.1 mm/s for Group 1 rigid. When that happens, start a diagnostic check even if the zone has not changed."
- **Alarms compared with the baseline** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Severity, trends and alarm limits (Vibration Monitoring by the Numbers) | KEVOS®. https://kevos.com/reados/publications/vibration-monitoring-by-the-numbers/severity-trends-and-alarm-limits
  - Quote: "The simplest alarms compare each reading with the machine’s baseline. A common scheme sets an alert, which prompts closer attention, at a modest rise above the baseline, and a danger level, which prompts action, at a larger rise, both capped by the standard"
- **Reset the baseline after a repair** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Severity, trends and alarm limits (Vibration Monitoring by the Numbers) | KEVOS®. https://kevos.com/reados/publications/vibration-monitoring-by-the-numbers/severity-trends-and-alarm-limits
  - Quote: "Baselines and limits are reset after every repair that changes a machine’s vibration, because a machine with a new bearing or a freshly balanced rotor has a new normal."
- **Vibration: a reading means something beside its own history at the same speed and load** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Trending, Baselines and Alarm Limits | Vibration and Condition Monitoring. https://siliconwit.com/learn/vibration-condition-monitoring/trending-alarm-limits-baselines
  - Quote: "A reading has meaning only beside the machine’s own history, taken at the same speed and load."

### 4.5 Motor current analysis

- **IEEE C57.104-2019 title and scope: interpretation of gases in mineral oil-immersed transformers**
  - Source: IEEE SA - IEEE C57.104-2019. https://standards.ieee.org/ieee/C57.104/7476
  - Quote: "IEEE Guide for the Interpretation of Gases Generated in Mineral Oil-Immersed Transformers"
- **IEEE: MCSA is a noninvasive on-line technique for induction motor problems**
  - Source: Current Signature Analysis to Detect Induction Motor Faults. https://ieeexplore.ieee.org/document/930988
  - Quote: "MCSA is a noninvasive, on-line monitoring technique for the diagnosis of problems in induction motors."
- **IEEE: twice slip frequency sideband causes a torque pulsation and speed oscillation**
  - Source: Current Signature Analysis to Detect Induction Motor Faults. https://ieeexplore.ieee.org/document/930988
  - Quote: "This is referred to as a twice slip frequency sideband due to broken rotor bars. There is, therefore, a cyclic variation of current that causes a torque pulsation at twice slip frequency ( 2 s f 1 ) and a corresponding speed oscillation that is also a function of the drive inertia."
- **IEEE: the clip-on current transformer can be remote from the motor**
  - Source: Current Signature Analysis to Detect Induction Motor Faults. https://ieeexplore.ieee.org/document/930988
  - Quote: "Note that the sensor, a noninvasive clip on current transformer (CT), can be remote from the motor's operational environment."
- **IEEE: fault size in decibels depends on load, so the load must be allowed for**
  - Source: Current Signature Analysis to Detect Induction Motor Faults. https://ieeexplore.ieee.org/document/930988
  - Quote: "the magnitude (decibels) of the sidebands is a function of the load."
- **Thomson: twice slip sidebands cannot be seen at no load; need slip above 35 percent of full-load slip**
  - Source: MOTOR CURRENT SIGNATURE ANALYSIS TO DETECT FAULTS IN INDUCTION MOTOR DRIVES—FUNDAMENTALS, DATA INTERPRETATION, AND INDUSTRIAL CASE HISTORIES. https://oaktrust.library.tamu.edu/server/api/core/bitstreams/f1ab87ad-ad32-4190-892e-ceeff5c60f80/content
  - Quote: "The detection of the twice slip frequency sidebands on no-load is not possible since the current in the rotor bars is negligible. However, the author has found that it is possible to detect broken rotor bars if the load on the motor produces a slip of greater than 35 percent of the full-load slip"
- **Thomson: line resolution of 7.8 mHz gives 128 s analysis time for low slip motors**
  - Source: MOTOR CURRENT SIGNATURE ANALYSIS TO DETECT FAULTS IN INDUCTION MOTOR DRIVES—FUNDAMENTALS, DATA INTERPRETATION, AND INDUSTRIAL CASE HISTORIES. https://oaktrust.library.tamu.edu/server/api/core/bitstreams/f1ab87ad-ad32-4190-892e-ceeff5c60f80/content
  - Quote: "To cope with low full-load slips such as 0.55 percent or 0.0055 per unit (lowest that the author has encountered), then the fast Fourier transform (FFT) line resolution should be, for example: 7.8 milliHz/line (12,800 lines in a baseband mode of zero to 100 Hz). With this resolution, the analysis time t = 1/line resolution = 1/0.0078 = 128 sec."
- **ESA picks up electrical faults early, including broken rotor bars** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: ELECTRICAL SIGNATURE ANALYSIS EXPLAINED. https://library.e.abb.com/public/44b2c31a5899434cac9f30feb86f1915/4MWA000076_ESA-explainer_ABB_EN_RevD_lowres.pdf?x-sign=Z2Nci2mdJOCGnGcPHHglSJpkO0pMOe3CiHuEM8zlUOhOc9TWkqKYwrbTvnnBRwK8
  - Quote: "ESA systems will detect electrical faults earlier than many other online condition monitoring techniques. This includes broken rotor bars, bearing currents, stator faults and power quality issues."
- **MCSA works from a one-off measurement, 26 dB means serious fault**
  - Source: MOTOR CURRENT SIGNATURE ANALYSIS TO DETECT FAULTS IN INDUCTION MOTOR DRIVES—FUNDAMENTALS, DATA INTERPRETATION, AND INDUSTRIAL CASE HISTORIES. https://oaktrust.library.tamu.edu/server/api/core/bitstreams/f1ab87ad-ad32-4190-892e-ceeff5c60f80/content
  - Quote: "Please note that MCSA can be applied at any time and a previous result is not required for comparison. A dB difference of 26 dB from a one-off measurement, as shown in Figure 12, equates to a serious broken rotor bar problem."
- **MCSA needs only one current transformer on one phase** **SECONDARY** (a repository copy of Thomson and Culbert, Wiley, 2017)
  - Source: CURRENT SIGNATURE ANALYSIS FOR CONDITION MONITORING OF CAGE INDUCTION MOTORS. https://ndl.ethernet.edu.et/server/api/core/bitstreams/d9718521-e578-4f96-afdc-0bdf7fb30f20/content
  - Quote: "Only one current transformer (CT) is required to measure the current in any one of the three phases, since the rotating flux waves at _f_ (1 ± 2 _s_ ), due to cage winding defects, induce equal emfs and corresponding currents at these frequencies in each of the three stator windings."
- **MCSA cannot separate broken bars from a broken end ring or locate the bar** **SECONDARY** (a repository copy of Thomson and Culbert, Wiley, 2017)
  - Source: CURRENT SIGNATURE ANALYSIS FOR CONDITION MONITORING OF CAGE INDUCTION MOTORS. https://ndl.ethernet.edu.et/server/api/core/bitstreams/d9718521-e578-4f96-afdc-0bdf7fb30f20/content
  - Quote: "It is important to appreciate that MCSA _“cannot distinguish”_ between broken rotor bars and a broken end ring and it certainly cannot identify the position in the cage winding where there is a broken bar."

### 4.6 Other tests in outline

- **NIH technical bulletin: some gas is normal, rate of gassing is what to watch**
  - Source: Dissolved Gas Analysis of Power Transformer. https://orf.od.nih.gov/TechnicalResources/Documents/Technical%20Bulletins/17TB/Dissolved%20Gas%20Analysis%20June%202017%20-%20Technical%20Bulletin_508.pdf
  - Quote: "Some gas generation is expected from normal aging of the transformer insulation. Therefore, it is important to differentiate between normal and excessive gassing rates."
- **Plant Engineering: lead-to-lead resistance test finds high resistance joints** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: How to field test 3-phase squirrel cage motors - Plant Engineering. https://www.plantengineering.com/how-to-field-test-3-phase-squirrel-cage-motors
  - Quote: "Lead-to-lead resistance test. By comparing the phases or circuits in the winding, the lead-to-lead resistance test can detect high resistance joints in winding and lead connections. Per CSA C392 and ANSI/EASA AR100, the resistance unbalance limit for random windings should be 2% from the average, and 1% from the average for form coil windings."

**My reading.** What each topic needs, in teaching order.

**4.1 Strategies and the P-F curve** (its quotes sit in 1.2 and 7.1 above and below). Four words are enough: run to failure (a deliberate choice in RCM, not neglect), planned or preventive (on the calendar or hours run), condition-based (act on a measurement) and RCM as the method that picks between them. The P-F curve is the core picture: the point P where a fault first shows, the point F where it fails, the gap between them. Two controls fit it exactly: slide the check interval and watch the net warning shrink; slide the P-F interval and watch the rule "check at half" change. SAE JA1012 gives the rule (shorter than the shortest likely P-F interval, usually half). Def Stan 00-45 is said to ask for less than half where safety is at stake; I read that in the saved page, but the quote check could not confirm it (the saved text is cut in the app's view), so it is **UNCONFIRMED** and the brief should not rely on it. The 6-month P-F with monthly checks leaving 5 months (ABS guide) is a worked example Dan can predict before seeing.

**4.2 Insulation trends.** The teaching sequence is: spot reading, why it moves with temperature (halve per 10 C, a computed control from a shown rule), correct to a base temperature, then plot over years. PI and DAR as ratios that remove most of the temperature effect, with PI near 1 on oil-filled equipment as the case where a good number looks bad. The Megger "Apparatus A and B" figure is the model graph: a high but falling line is worse than a low flat one.

**4.3 Thermography.** Emissivity and reflection (shiny metal reads cool), load of at least 40 percent, compare like with like (delta-T), and "not all problems are hot". Thermography finds a connection that is overheating; it does not say why. NETA and NFPA thresholds are shown as titles and one table only.

**4.4 Vibration.** Four causes that a spectrum separates (unbalance, misalignment, looseness, bearing wear), the electrical causes that sit at twice line frequency (static eccentricity) and at running speed (dynamic eccentricity, which looks like unbalance), ISO 20816-3 zones A to D, a baseline per point and per load, and the change rule. This lesson should not teach spectrum analysis; it should teach reading the trend and the zones. The brief should say the instrument side stays with the Measurement and test instruments sibling.

**4.5 Motor current signature analysis.** Sidebands either side of line frequency at plus and minus twice slip times line frequency, worked from a shown rule (slip from nameplate speed). It needs load: no sidebands at no load, and the Thomson paper says detection works if slip is above about 35 percent of full-load slip. One CT on one phase, which can sit at the starter or motor control centre away from the motor. Its limits are real: it cannot separate broken bars from a broken end ring, and I read in the same book that certain rotor bar and pole-pair counts, or an oscillating load, can mimic broken bars. That false-positive point is **UNCONFIRMED** here because no passing quote kept it. This is "outline plus honest limits".

**4.6 Other tests in outline.** Winding resistance balance, surge test, partial discharge (PD) and dissolved gas analysis in oil (DGA). Surge testing finds turn-to-turn faults; PD is localized breakdown in voids; DGA reads the rate of gassing, not one number. Each is one paragraph and one trend picture. Numbers for DGA key gases and the winding resistance balance figures (2 percent random-wound, 1 percent form-wound) are in the saved tools but I did not keep a passing quote for them, so they are UNCONFIRMED here and the brief should not use them.

Points where I would not use a source's numbers: vibration alarm multiples (1.25 and 2 times baseline in one source, 1.6 and 2.5 in another, both stated as practice, not standard); fault-size tables in dB (rotor design changes them); any single NETA delta-T table for equipment other than the type it names.

---

## 5. Prerequisites

Prerequisites from the public courses. Mostly my own reading from section 1 and the Pearson unit list; there is little else to quote.

### 5.1 What the public courses assume

- **Brilliant Circuits assumes no prior knowledge, covering current, voltage, resistance and power**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "This course assumes no prior knowledge and teaches the key ideas needed to understand electricity and electric circuits, with some fun puzzles to solve along the way."
- **Pearson HN: the Electrical and Electronic Principles and Electrical Machines units sit beside maintenance**
  - Source: Pearson BTEC Higher National qualifications in Electrical and Electronic Engineering for England. https://qualifications.pearson.com/content/dam/pdf/BTEC-Higher-Nationals/electrical-electronic-engineering-for-england/2024/specification/9781292448480-btec-hn-l4-l5-electric-electron-engin-engl.pdf
  - Quote: "Specialist Mandatory Unit 4015: Automation, Robotics and Programmable Logic Controllers (PLCs) 15 4 Specialist Mandatory Unit 4017: Quality and Process Improvement 15 4 Specialist Mandatory Unit 4019: Electrical and Electronic Principles 15 4 Specialist Mandatory Unit 4021: Electrical Machines"
- **IEEE: MCSA needs a high resolution Fourier analysis of the supply current**
  - Source: Current Signature Analysis to Detect Induction Motor Faults. https://ieeexplore.ieee.org/document/930988
  - Quote: "The primary objective is to carry out a high resolution Fourier analysis of the supply current to the motor to identify the twice slip frequency sidebands."

**My reading.** The public courses assume little: Brilliant Circuits assumes no prior knowledge and covers current, voltage, resistance and power; Electricity and Magnetism lists Classical Mechanics and Scientific Thinking as prerequisites. For Dan, the prerequisites are already behind him: Ohm's law and resistance, power and heat (I squared R, the reason connections heat), insulation resistance as a measured quantity (EAL, BS 7671), reading a table and a straight-line graph, and induction motors in outline (slip and synchronous speed). The Pearson HN list puts Electrical and Electronic Principles and Electrical Machines in a separate unit each, which tells me an induction motor is not assumed knowledge for a reader of this course. So a short recall of slip and speed, on a slider, belongs inside the MCSA lesson. What Dan does not have, and the course must build from his electrician's knowledge: what a log scale does (insulation resistance across decades), what a baseline is, how to read a rate of change.

The sibling course owns how an insulation tester and a thermal camera work and how to use them safely; this course should link to it and not explain it. I did not see the sibling's brief.

---

## 6. Misconceptions and learning science

Misconceptions about maintenance itself, then about reading a graph over time, then what the learning science says about the planned lesson shape. Sources are examiner reports and education research, not insulation-specific studies, because I found none.

### 6.1 Misconceptions in reading graphs and trends

- **Examiners (Edexcel GCSE Statistics, 2024): candidates muddle trend and seasonal variation, and call a rise positive correlation** **SECONDARY** (a copy of an Edexcel examiners' report)
  - Source: Examiners’ Report Principal Examiner Feedback Summer 2024. https://files.revisely.com/documents/papers/gcse/statistics/edexcel/435684-june-2024-er-paper-1.pdf
  - Quote: "A few students did get muddled between ‘trend’ and ‘seasonal variation’, particularly interpreting trend using seasonal variation resulting in them repeating themselves for 6a and 6b. A few incorrectly described this as a positive correlation."
- **Susac et al. (2019): point-interval confusion when finding slope**
  - Source: Student understanding of graph slope and area under a curve: A replication study comparing first-year physics and economics students | Phys. Rev. Phys. Educ. Res.. https://journals.aps.org/prper/abstract/10.1103/PhysRevPhysEducRes.15.020116
  - Quote: "students oftentimes divide the coordinate (say, the position) by the coordinate (say, time) instead of considering appropriate intervals ( point-interval confusion"
- **PER 2024: graph-as-picture errors are the most common difficulty**
  - Source: Comparison and AI-based prediction of graph comprehension skills based on the visual strategies of first-year physics and medicine students | Phys. Rev. Phys. Educ. Res.. https://journals.aps.org/prper/abstract/10.1103/PhysRevPhysEducRes.20.020138
  - Quote: "The most common difficulties faced by students include interpreting a graph as a picture (graph-as-picture errors)"
- **Passmore six levels of reasoning with time-series data**
  - Source: Full article: Supporting Middle School Students’ Understanding of Time-Series Data With Graph Comparisons. https://www.tandfonline.com/doi/full/10.1080/26939169.2025.2560338
  - Quote: "Vertical reasoning—described by Passmore as “reading individual items of data from a time series graph”; 2. Horizontal reasoning"

### 6.2 Misconceptions about maintenance itself

- **Nowlan and Heap: only 4 percent of items fit the bathtub; 89 percent have no wear-out zone** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: The Six Failure Patterns: Nowlan and Heap Explained. https://reliamag.com/topics/guides/six-failure-patterns-nowlan-heap
  - Quote: "Some 89 percent of the items analyzed had no wearout zone, and after a certain age the conditional probability of failure continued at a constant rate across curves D, E, and F."
- **Reliabilityweb: most failures do not become more likely as equipment gets older** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Reliabilityweb Maintenance Management: A New Paradigm. https://reliabilityweb.com/en/articles/maintenance-management
  - Quote: "NEW Most failures are not more likely to occur as equipment gets older"
- **Reliabilityweb: fixed overhauls do little for complex items without a dominant age-related failure mode** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Reliabilityweb Maintenance Management: A New Paradigm. https://reliabilityweb.com/en/articles/maintenance-management
  - Quote: "Unless there is a dominant age-related failure mode, fixed interval overhauls or replacements do little or nothing to improve the reliability of complex items."
- **NASA RCM guide: the old assumption that more frequent overhaul means better protection**
  - Source: RELIABILITY-CENTERED MAINTENANCE GUIDE. https://www.nasa.gov/wp-content/uploads/2023/06/nasa-rcmguide.pdf
  - Quote: "It therefore followed that the more frequently equipment was overhauled, the better protected it was against the likelihood of failure."
- **Reliabilityweb: arbitrary time-based intrusive maintenance increases the risk of infant mortality failures** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Reliabilityweb RCM Failure Charts: Age Related or Random. https://reliabilityweb.com/en/articles/rcm-failure-modes-patterns
  - Quote: "Time-based intrusive maintenance doesn't apply very often and, in fact, if arbitrarily applied, increases the risk of infant mortality defects and failures by doing unnecessary tasks. It will also increase your maintenance costs."
- **SAE JA1012: people confuse component life with the P-F interval** **SECONDARY** (a copy of SAE JA1012 hosted by a third party; the standard itself is a paid document)
  - Source: JA1012_200201.fm. https://ifmaindy.org/images/downloads/RCM/a_guide_to_the_rel_centered_maint_rcm_standard.pdf
  - Quote: "When applying these principles for the first time, people often have difficulty in distinguishing between the “life” of a component and the P-F interval. This leads them to base on-condition task frequencies on the real or imagined “life” of the item. If it exists at all, this life is usually many times greater than the P-F interval, so the task achieves little or nothing."
- **Vibration: limits too tight teach staff to ignore alarms** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Trending, Baselines and Alarm Limits | Vibration and Condition Monitoring. https://siliconwit.com/learn/vibration-condition-monitoring/trending-alarm-limits-baselines
  - Quote: "The opposite failure is as common: limits set so tight that the alarm sounds every month, until the staff stop listening to it."
- **Vibration: two years of readings but no decision on what number means look** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Trending, Baselines and Alarm Limits | Vibration and Condition Monitoring. https://siliconwit.com/learn/vibration-condition-monitoring/trending-alarm-limits-baselines
  - Quote: "A site can hold two years of weekly vibration readings and still lose a motor without warning"

### 6.3 Learning science: retrieval, prediction, explaining

- **Roediger and Karpicke (2006): testing is a powerful tool to enhance learning**
  - Source: The Power of Testing Memory: Basic Research and Implications for Educational Practice - Henry L. Roediger, Jeffrey D. Karpicke, 2006. https://journals.sagepub.com/doi/full/10.1111/j.1745-6916.2006.00012.x
  - Quote: "Testing is a powerful tool to enhance learning. Many laboratory studies have demonstrated this point, and the few systematic applications in the classroom have been successful in improving performance. Of course, much remains to be learned, both about basic cognitive mechanisms that lead to the testing effect and about practical applications in classrooms at all levels of education."
- **Brod (2021): predicting before seeing the answer is a long-popular learning strategy**
  - Source: Predicting as a learning strategy | Psychonomic Bulletin & Review | Springer Nature Link. https://link.springer.com/article/10.3758/s13423-021-01904-1
  - Quote: "While asking students to generate a prediction before presenting the correct answer has long been a popular learning strategy, the exact mechanisms by which it improves learning are only beginning to be unraveled."
- **Rawson and Dunlosky review: practice testing is one of the best-established strategies**
  - Source: When Is Practice Testing Most Effective for Improving the Durability and Efficiency of Student Learning? | Educational Psychology Review | Springer Nature Link. https://link.springer.com/article/10.1007/s10648-012-9203-1
  - Quote: "practice testing is one of the most well-established strategies for improving student learning."
- **Harders (2026): self-explanation had no effect on factual learning against re-reading**
  - Source: No Causal Self‐Explanation Effect for Factual Knowledge - Harders - 2026 - Applied Cognitive Psychology - Wiley Online Library. https://onlinelibrary.wiley.com/doi/10.1002/acp.70174
  - Quote: "self-explanation itself had no effect on factual learning compared to re-reading, neither immediately nor after a delay."

**My reading.** The strongest misconception sources, in order of use to the brief:

1. SAE JA1012 says people "often have difficulty in distinguishing between the 'life' of a component and the P-F interval", so they set check frequencies from the age of the part and the task "achieves little or nothing". Teach this head-on: ask Dan to predict the check interval, then show the P-F interval is a different, much shorter number.
2. Nowlan and Heap (via reliamag, SECONDARY, which says NASA's RCM guide summarises three studies): only about 4 percent of items followed the bathtub curve and about 89 percent had no wear-out zone. Reliabilityweb adds that arbitrary intrusive maintenance can increase the risk of infant-mortality failures. The common belief that older means more likely to fail is wrong for most items; so fixed overhauls help little. Marked SECONDARY because the percentages come from a 1968 airline dataset as reported on a trade site, not a plant average. The brief must not say they apply to submarine equipment.
3. Megger: a high reading with a falling trend is worse than a low flat one; the doctor analogy that one reading means little. This is the insulation-specific version of the graph-reading misconceptions. No source I found names an insulation-specific student mistake.
4. Graph-reading research: point-interval confusion (dividing a value by time instead of using the interval), reading a graph as a picture, and muddling trend with seasonal variation. These are from physics education research and an examiner's report, not from electrical teaching, so they are supporting evidence only. Passmore's six levels of reasoning (reading one point is the lowest) fit the plan to move Dan from "what is the number" to "what is it doing".
5. SiliconWit: alarms set too tight teach staff to ignore them; two years of weekly readings and no agreed number for "look" gives no warning. SECONDARY (teaching site).

Learning science, for lesson shape: Roediger and Karpicke and Rawson and Dunlosky support retrieval practice (spaced recall of ratios and rules); Brod supports predicting before seeing the answer; Harders (2026) found self-explanation did not improve factual learning compared with re-reading. So "explain it back" should not carry the factual load: use quick checks and review for facts, and keep explanation for reasoning.

**UNCONFIRMED:** any study of insulation-test misconceptions in learners. I found none. The graph-reading evidence is from other subjects.

---

## 7. Where it is used

Where condition-based maintenance is used, in classification rules and in maintenance programmes, and how intervals are set and revised.

### 7.1 Where condition-based maintenance is used, and the warning period

- **ABS (Eagle) RCM guidance: hot spots, vibration and contaminants as warnings of failure on vessels**
  - Source: Guidance Notes on Reliability-Centered Maintenance 2018. https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/design_and_analysis/132_reliabilitycenteredmaintenance/rcm-gn-aug18.pdf
  - Quote: "In practice, there are many ways of determining whether failures are in the process of occurring (e.g., hot spots showing deterioration of furnace refractories or electrical insulation, vibrations indicating imminent bearing failure, increasing level of contaminants in lubricating oil)."
- **ABS (Eagle) RCM guidance: the P-F interval defined**
  - Source: Guidance Notes on Reliability-Centered Maintenance 2018. https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/design_and_analysis/132_reliabilitycenteredmaintenance/rcm-gn-aug18.pdf
  - Quote: "P-F Interval: The Potential Failure interval is the time interval between the point at which the onset of failure can be detected and the point at which functional failure occurs."
- **ABS (Eagle) RCM guidance: checking too rarely misses it, too often wastes resources**
  - Source: Guidance Notes on Reliability-Centered Maintenance 2018. https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/design_and_analysis/132_reliabilitycenteredmaintenance/rcm-gn-aug18.pdf
  - Quote: "If a condition-monitoring task is performed on intervals longer than the P-F interval, the potential failure may not be detected. On the other hand, if the condition-monitoring task is performed too frequently compared to the P-F interval, resources are wasted."
- **ABS (Eagle) RCM guidance: worked example of a monthly check on a six month P-F interval**
  - Source: Guidance Notes on Reliability-Centered Maintenance 2018. https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/design_and_analysis/132_reliabilitycenteredmaintenance/rcm-gn-aug18.pdf
  - Quote: "if the inspection interval is once per month and the P-F interval is six (6) months, the time between discovery of the potential failure and the occurrence of the functional failure is five (5) months. This is sometimes known as the available P-F interval."
- **ABS (Eagle) RCM guidance: available P-F interval must be longer than the time to act**
  - Source: Guidance Notes on Reliability-Centered Maintenance 2018. https://ww2.eagle.org/content/dam/eagle/rules-and-guides/current/design_and_analysis/132_reliabilitycenteredmaintenance/rcm-gn-aug18.pdf
  - Quote: "For a condition-monitoring task to be technically feasible, the available P-F interval must be longer than the time required to take action to prevent the functional failure (or minimize its effects)."
- **SAE JA1012 guide: potential failure and P-F interval defined** **SECONDARY** (a copy of SAE JA1012 hosted by a third party; the standard itself is a paid document)
  - Source: A Guide to the Reliability-Centered Maintenance (RCM) Standard. https://ifmaindy.org/images/downloads/RCM/a_guide_to_the_rel_centered_maint_rcm_standard.pdf
  - Quote: "3.26 P-F Interval— The interval between the point at which a potential failure becomes detectable and the point at which it degrades into a functional failure"
- **SAE JA1012: pick a task interval shorter than the shortest likely P-F interval** **SECONDARY** (a copy of SAE JA1012 hosted by a third party; the standard itself is a paid document)
  - Source: JA1012_200201.fm. https://ifmaindy.org/images/downloads/RCM/a_guide_to_the_rel_centered_maint_rcm_standard.pdf
  - Quote: "In these cases a task interval must be selected that is less than the shortest of the likely P-F intervals. This ensures a reasonable degree of certainty of detecting the potential failure before it becomes a functional failure."
- **Def Stan 00-45 Part 3: the seven RCM questions in order** **SECONDARY** (a copy of Defence Standard 00-45 Part 3 hosted by a training company)
  - Source: Defence Standard 00-45 Part 3 Issue 2. https://technicaltraining.atkinsglobal.com/wp-content/uploads/2021/04/Def-Stan-00-045-Pt-3-Guidance-on-the-Application-of-RCM.pdf
  - Quote: "The RCM methodology shall ensure that the following seven questions are answered adequately and in the order listed: a) What are the functions and required standard(s) of performance of the asset in its current operating context? b) In what ways can the asset fail to perform its function(s)? (These are the functional failures that represent the failed state). c) What causes each identified functional failure? (These are the failure modes relevant to the asset, including any that might be induced by human error). d) What happens to the asset, the system, the End Item and the surrounding environments when each identified failure mode occurs? (These are the failure effects at local, system and End Item levels). e) In what way do the failure effects of each failure mode matter? (These are the failure consequences in terms of hidden or evident, safety, environmental, operational or non-operational criteria). f) How can each functional failure be prevented or alleviated? (These are Preventive Maintenance (PM) tasks with associated task intervals). g) What should be done if a suitable PM task cannot be found?"
- **NASA RCM chapter: run-to-failure is a conscious decision in RCM**
  - Source: Chapter 7. Reliability Centered Maintenance - NODIS Library. https://nodis3.gsfc.nasa.gov/displayDir.cfm?Internal_ID=N_PR_8831_002F_&page_name=Chapter7
  - Quote: "In RCM, run-to-failure is a conscious decision and is acceptable for some equipment."
- **Review of power-industry maintenance: preventive maintenance purpose and how intervals are planned**
  - Source: From Corrective to Predictive Maintenance—A Review of Maintenance Approaches for the Power Industry - PMC. https://pmc.ncbi.nlm.nih.gov/articles/PMC10346720
  - Quote: "The purpose of preventive maintenance is to avoid unplanned downtime through scheduled periodic inspections and replacements. Typically scheduled tasks include lubrication, adjustments, oil changes or advanced diagnostics. Maintenance intervals can be planned on the basis of manufacturer recommendations, analysis of quality parameters such as MTBF (mean time between failure) and MTTF (mean time to failure)."
- **Reliabilityweb: operators and inspectors can detect about as many defects, later in the P-F interval** **SECONDARY** (vendor, trade or republished text, not the original document)
  - Source: Reliabilityweb RCM Failure Charts: Age Related or Random. https://reliabilityweb.com/en/articles/rcm-failure-modes-patterns
  - Quote: "The ability for humans to detect defects/failure comes much later in the P-F interval, but operator inspections/rounds are a must and should be done in combination with condition monitoring tasks."
- **Marine electrician: how to check, test and diagnose the condition of marine systems (IfATE L3)**
  - Source: Marine electrician (level 3) - apprenticeship training course. https://findapprenticeshiptraining.apprenticeships.education.gov.uk/courses/625?location=Camden%20Town%20with%20Primrose%20Hill%2C%20Greater%20London
  - Quote: "Necessary checks, tests and diagnostics and inspections undertaken when performing different marine electrical and electronic work operations and how these are undertaken for the different types of marine electrical and electronic work operation."

### 7.2 Setting intervals and keeping records (HSE, NFPA 70B)

- **HSE: extend or shorten intervals by the faults found**
  - Source: Maintaining portable electricla equipment. https://www.hse.gov.uk//pubns/priced/hsg107.pdf
  - Quote: "Over time, and with practical maintenance experience, it may be possible to extend maintenance intervals if results of checks, inspections or tests show that few faults are found. However, if faults are common it may be necessary to reduce intervals or take other action to improve maintenance and reduce risk."
- **HSE: low failure rate lengthens the interval, high shortens it**
  - Source: Maintaining portable electricla equipment. https://www.hse.gov.uk//pubns/priced/hsg107.pdf
  - Quote: "A low failure rate would indicate that the interval can be increased and a high failure rate that the interval should be shortened."
- **HSE: some faults cannot be seen by eye**
  - Source: Maintaining portable electricla equipment. https://www.hse.gov.uk//pubns/priced/hsg107.pdf
  - Quote: "some faults, such as loss of earth integrity (eg broken earth wire within a flexible cable), deterioration of insulation integrity, or contamination of internal and external surfaces, cannot be detected by visual examination alone. Such faults can only be reliably detected by a combined visual inspection and test."
- **HSE: frequency is a judgement based on risk**
  - Source: Maintaining portable electricla equipment. https://www.hse.gov.uk//pubns/priced/hsg107.pdf
  - Quote: "Determining the frequency of inspection and testing is a matter of judgement by the dutyholder, and should be based on an assessment of risk."
- **HSE: review the period in the light of experience**
  - Source: Maintaining portable electricla equipment. https://www.hse.gov.uk//pubns/priced/hsg107.pdf
  - Quote: "In all cases, however, the period between inspections should be reviewed in the light of experience."
- **NFPA 70B 2023: interval set by condition, criticality and environment** **SECONDARY** (a vendor white paper on NFPA 70B)
  - Source: Understanding 2023 NFPA 70B - Standard for electrical equipment maintenance. https://www.eaton.com/content/dam/eaton/services/eess/eess-documents/eaton-nfpa-70b-white-paper-wp027024Xen.pdf
  - Quote: "Changes were made to incorporate the electrical equipment physical condition, criticality and operating environment when determining the frequency of maintenance."
- **NFPA 70B 2023 allows monitoring to drive intervals** **SECONDARY** (a vendor white paper on NFPA 70B)
  - Source: Understanding 2023 NFPA 70B - Standard for electrical equipment maintenance. https://www.eaton.com/content/dam/eaton/services/eess/eess-documents/eaton-nfpa-70b-white-paper-wp027024Xen.pdf
  - Quote: "In the 2023 NFPA 70B standard, language was added to allow continuous monitoring and predictive techniques to drive maintenance intervals compared to the tables provided."

**My reading.** Where it is used, with sources: ABS and Bureau Veritas rules for ships (condition monitoring as a surveyed alternative to calendar surveys, with baseline readings taken at installation), DNV condition-based maintenance and electrical systems integrity management for offshore units, the SAE and Def Stan 00-45 RCM material (Def Stan is a UK defence standard, public), and NFPA 70B 2023 for electrical equipment on land (interval set by the worst of condition, criticality and environment; monitoring may drive intervals). HSE says to revise intervals from what is found: a low failure rate lengthens the interval, a high one shortens it. That is the plain-language rule for lesson 7.

Warning period in one line: the available warning is the P-F interval minus the check interval; the ABS guide's monthly check on a six-month P-F interval leaves five months. Human senses find faults late in the P-F interval, so rounds and measurements go together (Reliabilityweb, SECONDARY).

---

## 8. Size

Sizes of the benchmark courses and the shape of a seven-lesson core for Dan.

### 8.1 Sizes

- **Brilliant Circuits: 31 lessons across seven levels**
  - Source: Practice Circuits | Brilliant. https://brilliant.org/courses/circuits
  - Quote: "31 Lessons 394 Exercises"
- **Pearson HN Unit 4018: 15 credits at level 4** **SECONDARY** (a copy of the Pearson unit descriptors hosted by a third party)
  - Source: Unit Descriptors for the Pearson BTEC Higher Nationals Engineering Suite (2024). https://unicourse.org/wp-content/uploads/2022/09/U4018.pdf
  - Quote: "Level: 4 Credits: 15"
- **Nirma: 45 teaching hours in three units**
  - Source: https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2025/09/4EE103ME25-DE_IV.pdf. https://nirmawebsite.s3.ap-south-1.amazonaws.com/wp-content/uploads/sites/46/2025/09/4EE103ME25-DE_IV.pdf
  - Quote: "Teaching hours (Total 45)"

**My reading.** Benchmarks: Brilliant Circuits 31 lessons; Brilliant Electricity and Magnetism 9; Nirma 45 teaching hours in three units; Pearson Unit 4018 is 15 credits at level 4 (a whole unit on maintenance engineering, of which this course would be a part). A plan of seven lessons is small next to those, which is right: Dan needs the foundations, not the syllabus.

Which core supports 7 lessons for Dan (a guess, labelled as such):
1. Why check at all: strategies and the P-F curve (interactive: check interval against P-F interval).
2. Insulation readings that move: temperature, and halving per 10 C.
3. Insulation trends: PI, DAR, humidity and reading the graph (a high, falling line against a low, flat one).
4. Thermal images: emissivity, load, compare like with like, not all faults are hot.
5. Vibration: what the four causes look like, baselines and ISO zones.
6. Motor current analysis and the other tests in outline: sidebands from slip, why load matters, what each other test finds.
7. Making it a routine: baselines, records, interval set by condition, criticality and environment, and acting on the result.

Lessons 2 and 3 could be merged if the brief needs six; lesson 6 is the one most likely to be cut to outline. The brief should say that choice is a guess.
