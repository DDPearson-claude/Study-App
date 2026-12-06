# Maintenance and condition monitoring: the course brief

Written 6 Dec 2026 for Dan, answering the course brief in tools/course/RUNBOOK.md section 0. It is
the second course in the Electrical shelf's Testing and maintenance folder: "Planned and
condition-based maintenance: insulation trends, thermal imaging, vibration and motor current
analysis, catching faults before they fail." Measurement and test instruments is the first course in
the folder and is being built alongside this one. It owns how the instruments measure, how far to
trust them, safety categories and the oscilloscope, so this course starts from a reading that has
already been taken and asks what it means, how it moves over time and when to act. You chose this
course on 5 Dec and approved the build, so I have taken the decisions for you and listed them below.
Change any you like. Sources and quotes are in `research-notes.md` beside this file (163 quotes, cut
by script from the 42 saved tool results and checked with `tools/eval/sources.mjs`, `ok: 163,
failed: 0`, re-run for this brief). Section numbers below point there.

## The short version
**Seven lessons**
1. Why check at all: strategies and the P-F curve (built first)
2. Insulation over the years: correct it, then trend it
3. Thermal imaging: reading heat honestly
4. Vibration on electrical machines: levels, baselines and simple spectra
5. Motor current signature analysis: the sidebands of a broken bar
6. The other tests, in outline
7. Making it a routine: baselines, intervals, records and when to act

**The main pictures** (one per lesson, each moved with your finger, each showing the cause):
- **The P-F curve (lesson 1).** A machine's condition against time, sliding down from healthy. P is
  where a fault first shows to a test, F is where it fails. Inspection ticks sit along the time axis.
  Drag the check interval and the ticks spread out; the first tick after P lights, and a bar shows
  the warning left between that tick and F. Drag the P-F interval and the time you need to act. When
  the warning left is shorter than the time to act, the bar goes red.
- **The winding's logbook (lesson 2).** Eight years of insulation readings on one motor, plotted on a
  log scale, each with the winding temperature it was taken at. Raw, the points zigzag with the
  seasons. Tap "correct to 40 °C" and they line up. Drag any reading's temperature: its raw point
  jumps, its corrected point stays put. A damp slider pulls both the corrected line and the PI
  track beneath it down. A second card sets a high, falling line beside a low, flat one.
- **The board through the camera (lesson 3).** Three breaker lugs, phases A, B and C, seen in
  visible light or through a thermal camera. Drag the load and one lug's joint resistance: that lug
  warms with the current squared, and the temperature difference to its neighbours is read out
  against a severity table. Change the surface from painted to bare copper, swing a hot lamp behind
  you, turn on a draught or blow a fuse, and watch what the camera gets wrong.
- **The motor on its feet (lesson 4).** A motor and pump on a bedplate, a velocity readout, a zone
  gauge and a simple spectrum beneath. Add a heavy spot, offset the coupling, wear a bearing, or push
  the rotor off centre in its air gap. Each puts its own line on the spectrum. Press "cut the power":
  the electrical lines vanish at once, the mechanical ones die away as the motor coasts down.
- **The current's sidebands (lesson 5).** A cage rotor turning inside its stator, a clip-on CT at the
  starter far up the cable, and the current traced against time with its spectrum beside it. Tap a
  bar to break it. The current's height starts to swell and fade, and two small peaks rise either side
  of 50 Hz. Drag the load: the peaks slide out and grow with the slip. At no load they sink into the
  main peak.
- **The fault and the test that sees it (lesson 6).** A motor winding and a transformer drawn open.
  Drag a defect into place: a loose lead joint, a short between turns, a void in the insulation, damp
  windings, gas forming in the oil. A row of test tiles lights the ones that can see it, and greys
  out the ones that are blind to it.
- **The round (lesson 7).** One motor's three records running together over two years: corrected
  insulation, vibration and a lug's temperature difference. A fault starts at a time you do not know.
  Set the check interval and drag each alert line. Run the clock. Count the false alarms, and see
  whether the fault was caught early enough to act.

### Decisions taken for you (say if you want any changed)
- **Seven lessons, one per part of your scope, in your order.** The common order in the public
  courses is strategy, then how things fail, then the tests (Nirma, Singapore Institute of
  Technology, notes 1.1), and Megger's guide orders insulation the same way the lessons do: timed
  readings, temperature correction, trending, then choosing a schedule (notes 2.1). The notes
  suggest a different seven, splitting insulation in two and merging motor current with the other
  tests (notes 8.1). I kept your split because two built courses already carry the parts that would
  fill a second insulation lesson: Statistics lesson 4 taught temperature correction and the log
  scale, and HV Subsea Cable Testing lesson 3 taught PI, DAR and the three currents behind them.
  Motor current analysis is the newest idea here and keeps its own lesson. If you want eight, lesson
  6 splits into "tests on a machine" and "tests on a transformer". If you want six, lessons 5 and 6
  merge, as the notes suggest.
- **Lesson 1 is built first, then the rest without a pause.** You approved the build, so the others
  follow without waiting. Try lesson 1 on your phone as soon as it lands; if something is wrong, the
  rest will be changed before they are built.
- **Steps lessons, with a little more explaining ("Partly", RUNBOOK section 0, item 3).** About 12
  screens each, SHOW then DO, ending on two or three mixed puzzles. SHOW screens may carry a short
  paragraph, at most about 90 words (your 21 Oct note on Motors lesson 1). Every lesson has one
  picture you move, and it asks you to predict before you play (section 3).
- **A recall opener in every lesson, because an earlier course carries each one:** lesson 1
  (Statistics lesson 5, the bathtub's three stretches), lesson 2 (Statistics lesson 4, 400 MΩ at
  30 °C read at 20 °C), lesson 3 (Motor starting lesson 6, 1.2 times the current makes 1.44 times the
  copper loss), lesson 4 (Mechanics and materials lesson 8, a heavy spot's pull at twice the speed),
  lesson 5 (Motors lesson 1, the slip of a four-pole motor at 1437 rev/min), lesson 6 (HV Subsea
  lesson 2, why a low resistance needs four wires) and lesson 7 (Statistics lesson 3, how often an
  honest reading lands outside two standard deviations). A right answer says "Still there" and
  carries on.
- **One idea runs through the whole course: a reading only means something beside its own
  history, taken the same way.** "A reading has meaning only beside the machine's own history, taken
  at the same speed and load" (SiliconWit, SECONDARY, notes 4.4). Megger says the same of insulation:
  "the important information is the trend in readings over a time period" (notes 2.1). ISA says it of
  thermal images: "look for a spot that is hotter than similar equipment under the same load
  conditions" (notes 4.3). So every lesson's picture has the same two things: the history, and the
  condition the reading was taken in (temperature, load, the measuring point). The second idea is the
  P-F window from lesson 1: every test in lessons 2 to 6 is a way to see P sooner, and lesson 7 sets
  the checks to fit the window.
- **One word, "condition-based", with "predictive" named once.** The sources use the words
  differently: a class society calls condition-based "also known as predictive maintenance"; a
  power-industry review calls predictive "a type of condition-based maintenance" (notes 1.2). Lesson 1
  says once that many texts mean the same thing by both, then sticks to one word (notes 1.2).
- **The split with Measurement and test instruments.** That course owns how each instrument works:
  the insulation tester's circuit, the thermal camera's detector, lens and spot size, the vibration
  sensor, the clamp CT, the spectrum analyser's settings and the oscilloscope, and how to use them
  safely. This course owns what the reading means. Emissivity and reflections sit here, because
  they are why a correct camera gives a wrong reading in the field (Fluke, ISA, notes 4.3). The
  capture time a motor current spectrum needs is one screen here, because it decides whether the
  sidebands can be seen at all (Thomson, notes 4.5). I have not seen the sibling's brief; it should
  not teach trending or interpretation. Its own research notes are beside it in
  `build/electrical/measurement/`.
- **Temperature correction and PI are recalls, not new lessons.** Statistics lesson 4 taught Megger's
  halve-per-10 °C rule and the log scale; HV Subsea lesson 3 taught PI and DAR, the three currents and
  the ratio upside down as a slip. Lesson 2 uses both by name and teaches what is new: the base
  temperature, PI as nearly free of temperature, PI near 1 on oil-filled equipment, the humidity
  record, and a high falling line against a low flat one (Megger, notes 2.1). The base temperature is
  taught as varying by guide: Megger's older booklet uses 20 °C, its HV guide "usually 40º C", and a
  trade article "the standard temperature of 40° C" (notes 2.1, 4.2). What matters is one base for the
  whole record. The good values differ by maker too: Megger's "DAR will be 1.4 or higher" against your
  subsea notes' 1.25 to 1.6 "satisfactory" band (notes 2.1; HV Subsea lesson 3). Both are shown as
  makers' guidance, never as a constant.
- **One Megger sentence is never quoted.** Megger's PI predictor page says "The one-minute reading is
  divided by the ten-minute reading" (notes 2.1). That is upside down. Megger's own Q and A says "the
  ratio of the resistance measured after 10 minutes to the resistance measured after one minute", and
  Fluke agrees (notes 2.1). The lessons quote those, and that page only for "independent of
  temperature" and the oil-filled point.
- **Thermography severity is taught as contested, with NETA's table as one example.** EPRI says each
  kind of equipment has "very different criteria", from connections "tolerant of a temperature up to
  75–90°C" to a bus duct where "a small temperature rise of 5°C above normal could be indicative of a
  severe problem" (notes 4.3). NETA's bands (1 to 3 °C between similar parts investigate, 4 to 15 °C
  repair as time permits, over 15 °C repair at once) are in two saved search results but not in
  `quotes.json` (tool 02, SECONDARY, a gap below). Lesson 3 shows them as one association's
  suggested actions, beside EPRI's warning, and the maker's limit for the equipment wins over any
  table (tool 02's vendor page, to quote). A second table in the same saved page is left out.
- **The load rule is computed, and labelled.** At least 40% load is NFPA 70B's, reported by EPRI,
  and Fluke's (notes 4.3). How a hot spot grows with load comes from Heat and fluids lesson 2: the
  steady rise is the losses times the thermal resistance, and the losses go with the current squared
  (Fluke: "Heating is generally related to the square of the current", notes 2.2). So a lug 6 °C above
  its neighbours at 40% load would be about 37.5 °C above them at full load (computed, × (1 ÷ 0.4)²).
  The lesson calls this a rough estimate. Cooling is not quite linear and the joint changes as it
  heats.
- **Vibration goes beyond Mechanics and materials, not over it.** Mechanics lesson 8 taught the heavy
  spot's pull, m r ω², resonance and balancing, and named the causes condition monitoring finds
  (its brief). Lesson 4 here adds what a technician reads: velocity in mm/s against zones, a baseline
  per point and load, the change rule, and four lines on a spectrum. The spectrum is not new: it is
  Electronics lesson 8's bar chart of how much there is at each frequency, here for shaking instead
  of current. The FFT and the analyser stay with Measurement and test instruments.
- **The ISO 20816-3 numbers are SECONDARY and few.** The standard is paid and was not seen. Its zones
  A to D in words, the change rule and the alarm rule come from a vendor's summary (Fabrico,
  SECONDARY, notes 4.4). The zone B/C boundaries are worked back from that page's "0.7 mm/s for Group
  2 rigid and 1.1 mm/s for Group 1 rigid" as 25% of each: 2.8 and about 4.5 mm/s (computed). The
  lessons say so. Alarm multiples from other sources (1.25 and 2 times, 1.6 and 2.5 times) are left
  out, as practice and not standard (notes 4.6's reading).
- **Motor current analysis is worked from your Motors slip.** The sidebands sit at f (1 ± 2s): "the
  rotating flux waves at f (1 ± 2 s), due to cage winding defects" (Thomson and Culbert, SECONDARY,
  notes 4.5), with s from Motors lesson 1. A four-pole motor at 1470 rev/min on 50 Hz has s = 0.02, so
  the sidebands sit at 48 and 52 Hz (computed). The size of the sideband is shown as a gap in decibels
  below the main peak, with Exponentials lesson 5's decibels. Thomson's "A dB difference of 26 dB from
  a one-off measurement ... equates to a serious broken rotor bar problem" (notes 4.5) is one author's
  case, shown as that, not as a table: severity tables in dB are left out (notes 4.6's reading).
  26 dB is a current ratio of about 20 (computed, 10^(26 ÷ 20)).
- **Eccentricity in the current is named, not worked.** Your scope asks for it. The notes show only
  that motor current analysis also diagnoses "unacceptable levels of airgap eccentricity" and needs a
  finer analysis to see it (Thomson, tools 05 and 31, not in `quotes.json`). Its frequency rule is not
  quoted. So lesson 5 names it as the second thing the method finds, and lesson 4 carries the uneven
  air gap in full through vibration, where the notes support it (Iris Power, SKF, notes 4.4).
- **The other tests are one SHOW and one DO each.** Winding resistance balance, surge comparison,
  partial discharge, transformer oil and gas, and battery condition (your scope, notes 4.6). No
  procedures and no test settings. Battery condition is one line pointing to Batteries lesson 7,
  which "teaches battery trending fully" (its brief). Loss angle (tan delta) is named once from
  Nirma's list (notes 1.1). Key-gas figures for oil are left out: no passing quote kept them (notes
  4.6).
- **The winding resistance figures can be used after all.** The notes' reading calls the 2% and 1%
  limits unconfirmed (notes 4.6), but the Plant Engineering quote in the same section carries them:
  "the resistance unbalance limit for random windings should be 2% from the average, and 1% from the
  average for form coil windings", "Per CSA C392 and ANSI/EASA AR100" (SECONDARY, notes 4.6). Lesson 6
  uses them with that source named.
- **RCM in outline, and no management.** Reliability-centred maintenance gets one SHOW screen: the
  method that asks, failure mode by failure mode, which strategy fits (SAE JA1012, Def Stan 00-45's
  seven questions named, SECONDARY copies, notes 1.2, 7.1), and that "run-to-failure is a conscious
  decision" (NASA, notes 7.1). You do not design the programme, so the course stays with what a
  technician does: take the reading the same way, read the trend, set the interval from the P-F
  window, act in time. No budgets, staffing, KPIs or maintenance programme comparisons (Pearson 4018's
  TPM and MTBF comparison, notes 3.2, is left out). Def Stan 00-45 is a public UK defence standard;
  it is quoted for the RCM method only, never as how any navy works.
- **The failure-pattern study is shown with its age and source.** Nowlan and Heap found that "Some 89
  percent of the items analyzed had no wearout zone" (reliamag, SECONDARY, notes 6.2), from airline
  items in their 1978 report (tool 28; the notes' "1968" is a slip). Lesson 1 uses it only for the
  general point that older does not always mean likelier to fail, beside Statistics lesson 5's
  bathtub, and never as a claim about any ship's or boat's plant.
- **Class rules are used only for what any class society asks.** Bureau Veritas' quoted lines come
  from its public rules for naval ships (NR483, notes 3.3). They are used for the general points that
  every class society makes (baseline readings at installation, a survey that includes the insulation
  test, the air gap and the bearings) and never as how any navy or boat does it. ABS and DNV are
  merchant and offshore class (notes 3.3, 7.1).
- **Examples are public, general marine and industrial equipment.** A 440 V switchboard, as in the
  public outline in CLAUDE.md; a seawater pump motor, a ventilation fan, a ship's service transformer,
  a diesel generator's alternator, a battery charger. Frequencies are 50 Hz with 60 Hz named where a
  source uses it. Nothing is said about how the Royal Navy or any submarine maintains its plant. No
  naval source was used for any practice, and the SMQ books on your Drive were not read (notes,
  header). Process instrumentation, control loops and PLCs are left out (you turned down
  Instrumentation and control on 3 Nov); "monitoring system" appears only as a place readings go.
- **Colour as before.** Ink for machines, curves, traces, spectra and controls; a second record or a
  baseline is dashed ink, never a new colour. Amber for key terms and for what is due (the next
  check on the P-F picture). Teal for small labels (P, F, PI, °C, mm/s, Hz, dB, 1×, 2×LF). Red only
  for warnings and mistakes: a warning window shorter than the time to act, a reading in zone D, a
  hot spot in the "repair at once" band, a missed failure. Green only for finished. The thermal
  camera's view is a single-hue heat scale in shades of ink, not a rainbow, and it is labelled as
  a heat scale.
- **Your intake answers** (`intake.json`): to understand maintenance and condition monitoring and how
  to work with them; on the job and in everyday life; hands-on, with the why explained in full.

## 1. The overall topic
Plant can be looked after in three ways. Run it until it breaks, and mend it then. Service or replace
it on the calendar or on hours run. Or watch it, and act when a measurement says a fault has started.
Most faults give warning. There is a point P where a test can first see the fault coming, and a point
F where the machine fails. The gap between them is the P-F interval, and it sets how often a check
must be done: more often than the gap, usually about half of it, and with enough warning left to get
the spare and the outage. Reliability-centred maintenance is the method that picks one of the three
for each way a machine can fail. Running to failure is then a choice, not neglect.

The checks themselves are a handful of readings, each with its own trap. Insulation resistance moves
with temperature and damp, so it is corrected to one base temperature and plotted over years; PI and
DAR help because a ratio taken minutes apart cancels most of the temperature. A high reading that is
falling is worse than a low one that is flat. A thermal camera reads the infrared a surface gives
off, so a shiny surface lies and a light load hides a bad joint; it is read by comparing like with
like under the same load, against a severity table that differs by equipment. Vibration is read in
mm/s against zones and against the machine's own baseline at the same point and load, and its
spectrum separates a heavy spot, a misaligned coupling, a worn bearing and an uneven air gap, the
last of which vanishes the instant the power is cut. Motor current analysis finds broken rotor bars
from the starter, through one clip-on CT, as two small peaks either side of the supply frequency, but
only when the motor is loaded. Then a few tests in outline: winding resistance balance, surge
comparison, partial discharge, oil and gas, and the battery tests Batteries taught. Last, the
routine: a baseline when the plant is known good, an interval from the P-F window, a record kept the
same way every time, and alert levels set so they warn without crying wolf.

**It builds on:**
- **Your trade:** insulation resistance as a measured quantity and its BS 7671 minimums; periodic
  inspection and condition reporting; in-service inspection and testing and its records (EAL awards,
  notes 3.2). Those check a reading against a pass mark at one time. This course reads the same kind
  of reading as a trend over years, and adds heat, vibration and current (notes 3.3's reading).
- **Statistics for engineers:** drift or noise, temperature correction and the log scale (lesson 4);
  honest readings outside the limits (lesson 3); the bathtub and failure rate (lesson 5).
- **HV Subsea Cable Testing:** the four-wire measurement (lesson 2); IR, DAR and PI over ten minutes
  (lesson 3); an impedance spectrum read for a fault (lesson 7).
- **Insulated systems:** the insulation monitor's live reading of the whole system (lesson 5).
- **Motors:** slip and synchronous speed (lesson 1). **Motor starting:** copper loss with current
  squared and insulation life halving per 10 °C (lesson 6). **Transformers:** the CT (lesson 8). **Batteries:** cell testing and trending
  (lesson 7). **Switchboards:** the switchboard's joints and breakers (lessons 1 and 2).
- **Mechanics and materials:** the heavy spot, resonance and balancing (lesson 8); couplings and
  alignment (lesson 7). **Heat and fluids:** rise = losses × thermal resistance (lesson 2).
- **Electronics:** a spectrum as a bar chart of harmonics (lesson 8). **Exponentials and logarithms:**
  the log scale and decibels (lessons 4 and 5). **Straight-line graphs, Percentages:** slopes, rates
  and per cent of a limit.

**Not taught again:** the halve-per-10 °C rule and the log scale; IR, DAR, PI and the three
currents; the four-wire measurement; slip; I²R heating; m r ω², resonance and balancing; the
spectrum as a bar chart; decibels; drift against noise; the bathtub and failure rate; the CT. Each is
used with a one-line reminder, and only what is new is taught.

**Taught inline, because you have not met them** (notes 5): the strategy words and the P-F interval;
what a baseline is; a rate of change read from an interval, not a point; emissivity and reflection;
velocity in mm/s and the vibration zones; twice line frequency and running speed as spectrum lines;
sidebands.

**Edges.** In: run to failure, planned and condition-based maintenance; RCM in outline; the P-F
curve and the interval rules; insulation trends with temperature correction, PI, DAR and humidity;
thermography's emissivity, reflections, load, comparison and severity; vibration levels, zones,
baselines and four spectrum lines, with the electrical causes; motor current sidebands, their need
for load and their limits; winding resistance, surge comparison, partial discharge and oil gas in
outline; baselines, intervals, records and alert levels. Out (section 4 lists them): how the
instruments work and their safety; permanent online monitoring systems beyond a name; airborne
ultrasound and lubricating oil analysis beyond a name; frequency response analysis, furan and
degree of polymerisation; bearing defect frequency formulas; designing a maintenance programme;
process instrumentation, control loops and PLCs; how insulation ages chemically.

## 2. The lessons, in the order they build
The order is the public courses' (strategy, then the tests, notes 1.1) and Megger's for insulation
(timed readings, correction, trending, then the schedule, notes 2.1), with the tests ordered from the
one you know best (insulation) to the newest (motor current), then the outline tests, then the
routine that ties them together (notes 8.1).

| # | Lesson | What it teaches |
|---|---|---|
| 1 | Why check at all: strategies and the P-F curve | Recall: Statistics lesson 5's bathtub, its three stretches (early failures, a long flat middle, wear-out). Three ways to look after plant. Reactive: "work done to repair and restore equipment in response to failures" (AIChE, SECONDARY, notes 1.2). Preventive: work "on pre-defined scheduled intervals. The intervals may be calendar-based or runtime-based" (AIChE, notes 1.2). Condition-based: "based on the use of Condition Monitoring (CM) to determine when corrective action or part replacement is required" (ABS, notes 1.2); predictive named as the same idea in many texts (notes 1.2). Why the calendar is not enough: the old belief was that "the more frequently equipment was overhauled, the better protected it was" (NASA, notes 6.2); in Nowlan and Heap's airline study only 4 percent of items followed the bathtub and "89 percent of the items analyzed had no wearout zone" (reliamag, SECONDARY, notes 6.2); "Unless there is a dominant age-related failure mode, fixed interval overhauls or replacements do little or nothing" (Reliabilityweb, SECONDARY, notes 6.2), and arbitrary intrusive work "increases the risk of infant mortality defects" (Reliabilityweb, notes 6.2), the bathtub's early heap, caused by the work. The P-F interval, inline (notes 5): "the time interval between the point at which the onset of failure can be detected and the point at which functional failure occurs" (ABS, notes 7.1). The rules: "the interval between checks must be less than the P-F interval" (SAE JA1012, SECONDARY, notes 1.2), "less than the shortest of the likely P-F intervals" (SAE, notes 7.1), and "In most cases, it is sufficient to select a task interval equal to half of this P-F interval" (SAE, notes 1.2). Too rare misses it, too often "resources are wasted" (ABS, notes 7.1). The warning left: "if the inspection interval is once per month and the P-F interval is six (6) months, the time between discovery ... and ... functional failure is five (5) months" (ABS, notes 7.1), and it "must be longer than the time required to take action" (ABS, notes 7.1). Example: a 6-month P-F checked every 3 months leaves at least 3 months; checked every 5 months, as little as 1 month, short of a 6-week wait for a rewind (computed, example values). Your senses find faults "much later in the P-F interval", so rounds and measurements go together (Reliabilityweb, SECONDARY, notes 7.1). RCM in one screen: the method that asks, failure by failure, which strategy fits; Def Stan 00-45's seven questions named, from "What are the functions" to "What should be done if a suitable PM task cannot be found?" (SECONDARY copy, notes 7.1); "In RCM, run-to-failure is a conscious decision and is acceptable for some equipment" (NASA, notes 7.1). Last screen: where the course goes. |
| 2 | Insulation over the years: correct it, then trend it | Recall: 400 MΩ at 30 °C; what at 20 °C? (Statistics lesson 4: 800 MΩ, Megger's halve-per-10 °C rule.) One reading means little: "Unless the result is catastrophically low, it is best used when trended against previously obtained values" (Megger, notes 2.1), and readings "can vary widely for one motor or machine tested three days in a row, yet not mean bad insulation" (Megger, notes 2.1). The doctor who compares visits (Megger, notes 2.1). Correction, used by name: "for every 10º C increase in temperature, halve the resistance", a "rule-of-thumb" used "In lieu of detailed data" (Megger, notes 2.1); "a 100 GΩ resistance at 20º C becomes 25 GΩ at 40º C" (Megger, notes 2.1). The base: "a base temperature, such as 20°C" or "take all your readings at approximately the same temperature" (Megger, notes 2.1); "usually 40º C" (Megger HV guide), "the standard temperature of 40° C" (Plant Engineering, SECONDARY, notes 4.2). Example: 800 MΩ at a 30 °C winding is 400 MΩ at 40 °C; 300 MΩ at 50 °C is 600 MΩ at 40 °C, so the lower raw reading was the healthier winding (computed, example values). Uncorrected, a plot is "of limited use in determining a trend"; corrected, it "begins to provide a valuable picture of the deterioration" (Megger, notes 2.1). Taught inline: the rate of fall from an interval, not a point (Susac, notes 6.1): 600 MΩ to 300 MΩ in two years is a halving every two years (computed, example values), read forward only inside the data (Statistics lesson 4). PI, used by name from HV Subsea lesson 3: "the ratio of the resistance measured after 10 minutes to the resistance measured after one minute", "2.0 or higher" if good, and below that "the need for further investigation" (Megger, notes 2.1); DAR "1.4 or higher" (Megger, notes 2.1) against your subsea notes' bands (decision above). What is new about PI here: it "can normally be considered independent of temperature" because the machine barely cools in ten minutes (Megger, notes 2.1); it "is particularly valuable in revealing moisture ingress, oil soaks, and similar pervasive contamination" (Megger, notes 2.1); and on oil-filled transformers it reads "very close to 1" because "behaviour of liquid insulation is physically different from solid insulation" (Megger, notes 2.1): a good transformer that looks bad. Humidity: "low temperatures and high humidity might suggest condensation on the surface", so record it (Megger, notes 2.1). The key picture: "While Apparatus “A” has much higher absolute resistance values than Apparatus “B,” the trend is quite worrying" and B's "fairly consistent flat trend" is "probably acceptable" (Megger, notes 2.1). Your BS 7671 minimum is a pass mark at one time; the trend is a different question (notes 3.3's reading). Insulated systems lesson 5's monitor gives the whole system's reading live; the offline test gives it one machine at a time (my reading). Before testing anything with electronics in it, "The precautions while carrying out insulation test on equipment incorporated with electronic circuit" are an ETO syllabus line (MSN 1860, notes 3.1); how to take them is Measurement and test instruments'. |
| 3 | Thermal imaging: reading heat honestly | Recall: 1.2 times the current; how much copper loss? (Motor starting lesson 6: 1.44 times.) A bad joint has extra resistance, so it makes extra I²R heat (your trade), and "Heating is generally related to the square of the current" (Fluke, SECONDARY, notes 2.2). What the camera sees, taught inline: the infrared the surface gives off and the infrared it reflects. "Reflection (R) equals 1 minus E", and below an emissivity of 0.6 the correction fails, so "you cannot accurately measure the temperature of most bare metals" (Fluke, notes 4.3). "Most painted objects have a high emissivity of about 0.90 - 0.98", and so do "most electrical tape and conductor insulation"; "Aluminum bus, however, is very reflective, and so are copper and some kinds of stainless steel" (ISA, notes 4.3). Shiny surfaces "will reflect infrared energy from other nearby objects, including the sun" (Fluke, notes 4.3). The fix: "affixing “targets,” typically paper stickers, electrical tape or painted spots" (Fluke, notes 4.3). Load: inspect "at times of maximum electrical load", and at least "40% of rated continuous capacity for reliable detection" (NFPA 70B via EPRI, notes 4.3); "lighter loads don’t produce much heat, making it hard to detect problems" (Fluke, notes 4.3). Computed from Heat and fluids lesson 2: a lug 6 °C above its neighbours at 40% load is about 37.5 °C above them at full load (decision above). Draughts: "These powerful convective forces cool the abnormal hot spots, often below the threshold of detection" (Fluke, notes 4.3). Compare like with like: "most thermal imaging performed for electrical inspection is a comparative, or qualitative, process", so look for "a spot that is hotter than similar equipment under the same load conditions" (ISA, notes 4.3); NETA's guidelines "are based on differences in temperature from one phase conductor or component to another" (Fluke, SECONDARY, notes 2.2). Severity: NETA's bands as one example (tool 02, to quote), against EPRI's "very different criteria" by equipment (notes 4.3). Worked: a 440 V breaker at 70% load with lugs at 41, 68 and 43 °C in 30 °C air is 27 °C above the coolest similar lug, NETA's "repair immediately", but 38 °C above ambient, only its "monitor" band; act on the like-for-like comparison (computed, example values; the vendor's rule, tool 02, to quote). Not all faults are hot: "Blown fuses and restricted flow in cooling systems" read cool, and "a cold component is abnormal due to the current being shunted away" (Fluke, notes 4.3). What a camera cannot do: find the cause. "If the temperature is noticeably different from previous readings", other technologies "investigate the source of the problem" (Fluke, notes 4.3). Keep "both numeric temperatures and thermal images" and "associate an alarm temperature" with each baseline image (Fluke, notes 4.3), lesson 7's thread. Breakers: a hot terminal is a connection; a moulded-case breaker terminal "over 110 °C" hotter is Fluke's own example (tool 30, to quote). |
| 4 | Vibration on electrical machines: levels, baselines and simple spectra | Recall: a heavy spot's pull at 1500 and at 3000 rev/min (Mechanics lesson 8: four times, 24.7 N to 98.7 N for 10 g at 0.1 m). What is read: velocity in mm/s RMS at the bearing housings (ISO 20816-3's scope, "steady running vibration values and ... changes", notes 4.4; the sensor is Measurement and test instruments'). The zones, inline (notes 5): "Zone A : newly commissioned machines", "Zone B : acceptable for unrestricted long-term operation", "Zone C : unsatisfactory for continuous operation", "Zone D : severe enough to be considered likely to cause damage" (Fabrico on ISO 20816-3, SECONDARY, notes 4.4); the limits depend on machine group and foundation (Machvory, SECONDARY, notes 4.4). Change beats the zone: "Change against the motor's own baseline is often more meaningful than the absolute zone, provided the point, direction, and load condition of the measurement are always the same" (Machvory, notes 4.4). "A motor that sat steady at 1.6 mm/s RMS for two years and then rose to 2.6 mm/s RMS in one month deserves more investigation than a similar motor that has run at 2.6 mm/s RMS since installation" (Machvory, notes 4.4). The rule: "any step change, up or down, larger than 25 percent of the Zone B/C boundary" is significant, "0.7 mm/s for Group 2 rigid" (Fabrico, notes 4.4); so on a Group 2 rigid machine Machvory's 1.0 mm/s rise matters while it is still in zone B, below 2.8 mm/s (computed, decision above). A baseline, inline: "the level of one measurement point, in one direction, when the machine is known to be in good condition, at a stated speed and load" (SiliconWit, SECONDARY, notes 4.4). The spectrum, used by name from Electronics lesson 8: how much shaking at each frequency. Four causes: unbalance at once per turn (Mechanics lesson 8); misalignment, looseness and bearing defects "discussed" by SKF (notes 2.2), with misalignment's 2× line and the bearing band to quote (gap). The electrical causes: "Many issues associated with electrical problems are detected at 2x line frequency", 3000 CPM at 50 Hz (SKF, notes 4.4), so 100 Hz on a 50 Hz supply (computed). Static eccentricity, an air gap narrower on one side: "Elevated 2xLF vibration, directional", from "frame distortion due to “soft foot”" (Iris Power, SECONDARY, notes 4.4). Dynamic eccentricity, a gap whose narrow side turns with the rotor: "High 1xTS vibration, resembles mechanical unbalance", from "poor assembly, bent shaft, severely worn or damaged bearings" (Iris, notes 4.4), and "balancing the shaft and attached components will not solve the problem" (MRO Magazine, SECONDARY, notes 4.4). The test that splits them: electrical vibration "will vanish once power to motor is cut, while “mechanical” vibration will persist" (Iris, notes 4.4). Example: a two-pole motor at 2970 rev/min on 50 Hz runs at 49.5 Hz, so its 2× line sits at 99 Hz, 1 Hz from 2× line at 100 Hz (computed): cut the power to tell them apart. Class surveys of generators include "the measurement of air gap clearances" and "the checking of journals and bearings" (Bureau Veritas, notes 3.3). |
| 5 | Motor current signature analysis: the sidebands of a broken bar | Recall: a four-pole motor on 50 Hz at 1437 rev/min; what is its slip? (Motors lesson 1: 4.2%.) The method: "MCSA is a noninvasive, on-line monitoring technique for the diagnosis of problems in induction motors" (IEEE, notes 4.5), "a high resolution Fourier analysis of the supply current" (IEEE, notes 5.1). The cause: a broken bar leaves the rotor's field lopsided; "There is, therefore, a cyclic variation of current that causes a torque pulsation at twice slip frequency (2 s f1) and a corresponding speed oscillation" (IEEE, notes 4.5). In the current trace that is a swell and fade at 2sf; on the spectrum it is two sidebands at f (1 ± 2s) (Thomson and Culbert, SECONDARY, notes 4.5), taught inline (notes 5). Example: 1470 rev/min, s = 0.02, sidebands at 48 and 52 Hz; at 1485 rev/min, s = 0.01, at 49 and 51 Hz (computed, example values). Load: "The detection of the twice slip frequency sidebands on no-load is not possible since the current in the rotor bars is negligible", but it works "if the load on the motor produces a slip of greater than 35 percent of the full-load slip" (Thomson, notes 4.5): 0.007 for this motor, about 1489.5 rev/min (computed); and "the magnitude (decibels) of the sidebands is a function of the load" (IEEE, notes 4.5). Why from the starter: "Only one current transformer (CT) is required to measure the current in any one of the three phases" (Thomson and Culbert, notes 4.5), and "the sensor, a noninvasive clip on current transformer (CT), can be remote from the motor's operational environment" (IEEE, notes 4.5): the starter or motor control centre, with Transformers lesson 8's CT clipped round one phase. No history needed: "MCSA can be applied at any time and a previous result is not required for comparison" (Thomson, notes 4.5), the one test in the course that reads well alone. How big: the gap in dB, with Thomson's 26 dB as one case (decision above). Capture time: sidebands a fraction of a hertz from a 50 Hz peak need fine lines; for a 0.55% slip motor, "7.8 milliHz/line" and "t = 1/line resolution = 1/0.0078 = 128 sec" (Thomson, notes 4.5); how to set it is Measurement and test instruments'. Limits: it "“cannot distinguish” between broken rotor bars and a broken end ring and it certainly cannot identify the position" (Thomson and Culbert, notes 4.5); false positives exist (tool 39, to quote; UNCONFIRMED in the notes). What else it sees: "broken rotor bars, bearing currents, stator faults and power quality issues" (ABB, SECONDARY, notes 4.5), and airgap eccentricity named (decision above). Where it began: a 1985 Oak Ridge project to read motors "remotely and non-intrusively" (ABB, notes 2.2). |
| 6 | The other tests, in outline | Recall: why a low resistance needs four wires (HV Subsea lesson 2: the leads' own resistance leaves the reading). Each test sees one kind of fault; none sees them all (my reading of the list, notes 4.6). Winding resistance balance: "By comparing the phases or circuits in the winding, the lead-to-lead resistance test can detect high resistance joints", with "2% from the average" for random windings and "1% from the average for form coil windings" (Plant Engineering, SECONDARY, notes 4.6). Example: 1.200, 1.212 and 1.236 Ω average 1.216 Ω, and the worst is 1.6% from it: inside 2%, outside 1% (computed, example values); the three phases sit at one temperature, so the comparison needs no correction (my reading). Surge comparison: it "can detect turn-to-turn, coil-to-coil or phase-to-phase shorts", which IR cannot, and should be done "only if the winding has an acceptable IR value and, if applicable, an acceptable PI value" (Plant Engineering, notes 4.2); a doubled trace from "rotor coupling" merges when the rotor is turned "a few mechanical degrees" unless there is a fault (notes 4.2). Partial discharge: "a localized dielectric breakdown that occurs within voids, delamination or at surfaces of the insulation system when the local electric field exceeds the breakdown strength of the gas within the defect" (MDPI, notes 4.2); Pearson lists "partial discharge inspection" as in-service work (notes 3.2). Oil and gas: "Some gas generation is expected from normal aging of the transformer insulation. Therefore, it is important to differentiate between normal and excessive gassing rates" (NIH, notes 4.6): a trend again, read by a guide titled "Interpretation of Gases Generated in Mineral Oil-Immersed Transformers" (IEEE C57.104, notes 4.5). Battery condition: "Check, test, and diagnose battery condition" (IfATE marine electrician, notes 3.2), Batteries lesson 7's tests and trend, by name only. Loss angle named once (Nirma, notes 1.1). Ordering: insulation first, surge after (Plant Engineering, notes 4.2). The last screens are a mixed set from lessons 2 to 6: which test for which fault. |
| 7 | Making it a routine: baselines, intervals, records and when to act | Recall: about how often does an honest reading land outside two standard deviations? (Statistics lesson 3: about 1 in 20.) That is why an alarm line too close to normal rings for nothing. The baseline: a class society asks for "a set of base line readings" when monitoring equipment is installed (Bureau Veritas, notes 3.3); lesson 4's definition again (SiliconWit, notes 4.4); "Baselines and limits are reset after every repair that changes a machine’s vibration, because a machine with a new bearing or a freshly balanced rotor has a new normal" (KEVOS, SECONDARY, notes 4.4). Intervals: lesson 1's P-F rules first; then "Determining the frequency of inspection and testing is a matter of judgement ... based on an assessment of risk" (HSE, notes 7.2); "A low failure rate would indicate that the interval can be increased and a high failure rate that the interval should be shortened" (HSE, notes 7.2); "the period between inspections should be reviewed in the light of experience" (HSE, notes 7.2). NFPA 70B weighs "physical condition, criticality and operating environment" and the "HIGHEST value of these three conditions" decides (Eaton, SECONDARY, notes 2.3, 7.2), and lets "continuous monitoring and predictive techniques ... drive maintenance intervals" (Eaton, notes 7.2). The trap: basing intervals on "the real or imagined “life” of the item", which "is usually many times greater than the P-F interval, so the task achieves little or nothing" (SAE JA1012, SECONDARY, notes 6.2). Records: "The key to making the spot reading test valuable is consistent timekeeping, effective record keeping, and trending of results" (Megger, notes 2.1); record the load, the temperature and the humidity with each reading (Megger, notes 2.1; lesson 3); "Accumulate both numeric temperatures and thermal images" (Fluke, notes 4.3). Deciding when to act: an alert at "a modest rise above the baseline" and a danger level "at a larger rise, both capped by the standard" (KEVOS, notes 4.4); ISO 20816-3's alarm "at your machine's own steady baseline plus 25 percent of the upper limit of Zone B", not over "1.25 times that Zone B limit" (Fabrico, notes 4.4). Example: a Group 2 rigid motor with a 1.2 mm/s baseline alarms at 1.9 mm/s, under the 3.5 mm/s cap (computed). Both failures: "limits set so tight that the alarm sounds every month, until the staff stop listening" (SiliconWit, notes 6.2), and "two years of weekly vibration readings" that "still lose a motor without warning" because no number meant "look" (SiliconWit, notes 6.2). Act in time: the warning left must beat the time to act (ABS, notes 7.1). A planned task list for contrast: a class survey of a switchboard includes cleaning, "busbar tightening", the breakers' condition, recalibrating instruments and "the insulation resistance test" (Bureau Veritas, notes 3.3). The last screens are a mixed set from the whole course. As built (review fix, Dec 2026): only the last screen reaches back, to lesson 2's temperature correction; spaced review carries the rest of the mix (thermal imaging, vibration spectra, current sidebands, the choice of test). NFPA 70B's three factors and the switchboard survey list are not on the screens, to keep the lesson to fourteen. |

## 3. Can it be taught mostly visually, through interaction?
**Partly** (RUNBOOK section 0, item 3). Every lesson is a steps lesson of about 12 screens, SHOW then
DO, ending on two or three mixed puzzles. SHOW screens can carry a short paragraph where the idea
needs words, at most about 90 words: why a calendar overhaul can make things worse, why a lower raw
reading can be the healthier winding, why a shiny lug reads cool, why an electrical vibration
vanishes when the power goes, why the sidebands need load. Each lesson has one main picture you move
with your finger, chosen because it shows the cause, not just the answer. Predict before you play:
asking for a prediction before the answer "has long been a popular learning strategy", though "the
exact mechanisms ... are only beginning to be unraveled" (Brod, notes 6.3), so every picture opens on
a prediction screen. Quick checks and spaced review carry the facts: "practice testing is one of the
most well-established strategies" (Rawson and Dunlosky, notes 6.3), and testing "is a powerful tool
to enhance learning" (Roediger and Karpicke, notes 6.3). Saying it back is kept for reasoning, not
facts: one 2026 study found "self-explanation itself had no effect on factual learning compared to
re-reading" (Harders, notes 6.3). Graphs are read for what they do, not for one point: reading
"individual items of data from a time series graph" is the lowest of Passmore's levels (notes 6.1),
and "interpreting a graph as a picture" is the commonest graph difficulty (PER 2024, notes 6.1).
Every step has a `still` or `read` for the read-through and your Book.

- **Lesson 1, the P-F curve.** Condition on the up axis, time along. The curve runs flat, bends down
  at P and drops to F. Inspection ticks every check interval; the first tick after P is ringed and a
  bar runs from it to F, "warning left". A second bar is "time to act" (spare and outage), set by a
  slider. Drag the check interval, the P-F interval and the time to act. A dashed "half" marker at half
  the P-F interval shows SAE's rule; when the warning left is shorter than the time to act,
  the bar goes red. A switch sets the strategy. Run to failure: no ticks, and F arrives. Planned
  overhaul: a fixed replacement age, and a small heap of early failures after each overhaul. A dot
  for "your senses" sits late on the curve. *Why:* the P-F interval is the cause of every interval
  rule, "the interval between checks must be less than the P-F interval" (SAE, notes 1.2), and the
  ABS worked case (monthly, six months, five left, notes 7.1) is one drag of the picture. The planned
  setting shows Reliabilityweb's infant-mortality point (notes 6.2) as something you see happen. The
  life-for-P-F mistake (SAE, notes 6.2) is answered by setting the interval from life and watching
  the ticks step over the whole window.
- **Lesson 2, the winding's logbook.** One motor's insulation resistance, eight yearly readings, on
  Statistics lesson 4's log scale, each point labelled with its winding temperature and humidity.
  Raw, they zigzag: high in a cold winter, low in a warm summer. Tap "correct to 40 °C" (or 20 °C) and
  each point slides by Megger's rule, and the zigzag becomes a line. Drag any reading's temperature:
  the raw point moves, the corrected point does not. A PI track runs beneath. A damp slider pulls
  the corrected line and the PI down together; a high-humidity reading flags itself. A switch makes
  it an oil-filled transformer, and the PI sits near 1 on a healthy unit. The second card is Megger's
  A and B: drag A's yearly fall and B's level, and decide which to open up. *Why:* temperature is the
  cause of the zigzag and correction removes it, "If the same data is corrected for temperature and
  plotted, the graph begins to provide a valuable picture" (Megger, notes 2.1). Megger's A and B
  figure is the model (notes 2.1). The season-shaped zigzag is the Edexcel trend-against-seasonal
  muddle (notes 6.1), met on a motor.
- **Lesson 3, the board through the camera.** A breaker's three line lugs. A switch flips visible
  light and the thermal view, on a single-hue heat scale in shades of ink. Drag the load from 0 to 100% and one
  lug's joint resistance. Each lug's temperature comes from its I²R through a thermal resistance
  (Heat and fluids lesson 2's model), so the bad lug warms with the current squared. Readouts give
  ΔT to the coolest similar lug and to ambient, each against NETA's bands. Then the traps: a surface
  picker (painted, tape target, bare copper, bare aluminium) and an emissivity setting on the camera;
  a hot lamp you can swing behind you, whose reflection lands on the shiny lug; a draught; a blown
  fuse that leaves its phase cold. *Why:* the cause of the hot spot is the extra resistance carrying
  load current, so load is a control and the 40% line sits on it (EPRI, Fluke, notes 4.3). The
  camera's error comes from the surface, "Reflection (R) equals 1 minus E" (Fluke, notes 4.3), so the
  surface is a control, and the reading slides towards the reflected temperature as the emissivity
  falls. Comparing three lugs of one breaker is ISA's comparative method (notes 4.3). How the reading
  is mixed from emitted and reflected heat is a simplification, labelled (gap below).
- **Lesson 4, the motor on its feet.** A motor coupled to a pump on a bedplate, seen side-on, with
  the air gap drawn large in an end view. A velocity readout in mm/s, a zone gauge A to D with the
  baseline marked, and a spectrum with lines labelled 1×, 2×, 2×LF and a bearing band. Controls: a
  heavy spot (1× grows), a coupling offset (2× grows, once quoted), bearing wear (the bearing band
  rises), the rotor pushed off centre and fixed there (static: 2×LF, in one direction) or whirling
  (dynamic: 1×, which looks like the heavy spot). The air gap's narrow side pulls harder, and its
  pull is drawn as an arrow that pulses twice per supply cycle. A "cut the power" button: the 2×LF
  line drops at once, the 1× line falls only as the speed does. A trend strip below collects the
  monthly readings and marks a step of more than 25% of the zone B/C limit. *Why:* each cause makes
  its own frequency, and the uneven gap's pull is the cause of the electrical line (Iris, SKF, notes
  4.4). The power cut is Iris's test (notes 4.4), and the dynamic case is MRO's "will appear as
  unbalance" (notes 4.4) made visible: balance it and the line stays.
- **Lesson 5, the current's sidebands.** A cage rotor, bars drawn, turning inside the stator; the
  starter at the top of the screen with a clip-on CT on one phase. Two traces: the current against
  time over a few seconds, and its spectrum around 50 Hz in dB. Tap a bar to break it, then a second.
  The current's height starts to swell and fade, and the speed readout wobbles with it, at twice the
  slip frequency; on the spectrum two peaks rise at f (1 ± 2s), the dB gap below the main peak shown.
  Drag the load: slip grows, the sidebands move out and grow; at no load they merge into the main
  peak and vanish. A capture-time slider coarsens the spectrum, and too short a capture smears the
  sidebands into the main peak. Move the CT from the motor terminals to the starter: nothing changes.
  *Why:* the cause is the "cyclic variation of current" at 2sf from the broken bar (IEEE, notes 4.5),
  so the time trace shows it as a swelling before the spectrum names it. Load and capture time are
  the two conditions the notes say decide whether it can be seen (Thomson, IEEE, notes 4.5), and the
  CT move is IEEE's "can be remote" (notes 4.5).
- **Lesson 6, the fault and the test that sees it.** Two cutaways: a motor's stator winding with its
  leads, and an oil-filled transformer. A tray of defects to drag in: a loose lead joint, a short
  between two turns, a void in the slot insulation, a damp winding, a broken rotor bar, gas forming
  in the oil. A row of test tiles: IR and PI, winding resistance, surge comparison, partial
  discharge, motor current, thermal imaging, oil gas. Drop a defect and each tile lights in ink if it
  can see it, with one line saying how, or greys out if it is blind. Tap a lit tile for its trace: the
  three resistances with one high, two surge traces that part, a gas trend climbing. *Why:* each test
  drives its stress or measurement along one path, so it sees faults on that path and nothing else
  (my reading of notes 4.2, 4.6): the turn short that passes IR but fails surge is Plant
  Engineering's point (notes 4.2). The order rule, insulation before surge, is a tile that refuses
  until IR is done (Plant Engineering, notes 4.2).
- **Lesson 7, the round.** One motor, three records over two years: corrected IR, vibration in mm/s
  and one lug's ΔT. Each record wanders with honest noise (Statistics lesson 3). A fault begins at a
  random time, showing first in one record. Set the check interval and drag an alert line on each
  record. Press run: readings drop in at your interval; false alarms count up in red when a line is
  crossed by noise; the fault is caught (with the warning left shown) or missed at F. A "repair"
  button mid-run resets the vibration baseline, or forgets to. *Why:* the two failures the notes name,
  alarms that ring "every month" and readings with no number that means "look" (SiliconWit, notes
  6.2), are both settings of this picture, and the interval-against-P-F rule from lesson 1 decides
  whether the catch comes in time (ABS, notes 7.1). The repair button is KEVOS's "new normal"
  (notes 4.4).

## 4. What else
- **Benchmark (notes 1, 2, 8).**
  - **Brilliant:** no maintenance or condition monitoring course found; only learning paths came back
    from the index, so this is UNCONFIRMED at course level (notes 1). Circuits (31 lessons in seven
    levels) and Electricity and Magnetism (9 lessons) are placement markers only (notes 1.1, 8.1).
  - **Nirma University, Condition Monitoring of Electrical Machines:** three units, 45 teaching
    hours: maintenance strategies ("Breakdown maintenance, planned maintenance, preventive maintenance
    and condition-based maintenance"), insulation failure, then test techniques, from "Thermal test"
    and "vibration analysis" through "dissolved gas analysis", "current signature analysis",
    "insulation resistance test", "loss angle test" and "partial discharge test" (notes 1.1, 8.1). Its
    unit 4 and labs are UNCONFIRMED (notes 1.2). Lessons 1 to 6 follow its order.
  - **Singapore Institute of Technology:** "deterioration and failure mechanisms", then "how their
    health status and conditions can be monitored and assessed" (notes 1.1).
  - **Megger's Insulation Testing Guide:** "Timed insulation resistance", "Temperature correction of
    IR", "Trending of values with respect to time", "Choosing maintenance schedule" (notes 2.1).
    Lesson 2 then lesson 7 follow it.
  - **Pearson HN Unit 4018 Maintenance Engineering** (level 4, 15 credits): "Reactive, preventive,
    predictive and reliability centred maintenance" and "In-service (live) preventative maintenance
    e.g. thermographic survey, partial discharge inspection" (SECONDARY copy, notes 3.2, 8.1).

  What they lack that you need: the syllabi are topic lists, not lesson designs, and they teach the
  tests one by one. None of them makes the P-F window the reason for the intervals, or reads each test
  against its own history under the same conditions. Lessons 1 and 7 tie the tests to both (SAE, ABS,
  SiliconWit, notes 1.2, 7.1, 4.4).
- **His aim (notes 3).** You have no syllabus for the Navy courses ahead, so the course is planned
  against public standards and the marine syllabi, and where that is a guess it says so.
  - **IfATE engineering technician standard** (maritime electrical fitter option): "understand
    condition monitoring methods and equipment used and understand how the information gained
    supports the planning of maintenance activities", and the skill "carry out condition monitoring
    of plant and equipment" (notes 3.2).
  - **IfATE marine electrician, level 3:** "How to check, test, and diagnose the condition of
    different marine electrical and electronic systems" and "Check, test, and diagnose battery
    condition ... and record results" (notes 3.2).
  - **MCA MSN 1860** (ETO oral): "Polarisation Index test for HV transformers;  Trending HV IR
    tests", "Detection of electric mal function, location of faults and measures to prevent damage",
    and "Function and performance tests of the following;  Monitoring system" (notes 3.1).
    **MIN 654:** "construction and operation of electrical testing and measuring equipment like
    multimeter, megger etc. Knowledge and understanding of monitoring systems" (notes 3.1).
  - **Class societies:** a condition-based maintenance notation needs "a Planned Maintenance Survey
    system" and "base line readings" (Bureau Veritas, notes 3.3); DNV's "predictive maintenance
    approach that spot upcoming equipment failure" (notes 3.3).
  - **The STCW A-III/6 copy** came out jumbled in extraction, so MSN 1860 stands in for it (notes 3.1).
    The EAL Level 2 Fundamental Inspection page and IfATE's st1403 page failed to fetch (UNCONFIRMED,
    notes 3.3).
  - **My guess:** your Level 3 marine engineering course will have you take insulation readings and
    log machinery readings on rounds, and your college route later meets maintenance engineering as a
    unit (Pearson 4018). This course gives you why each reading is taken the way it is and what its
    trend means, at the depth of the IfATE and MSN 1860 lines, so any monitoring system or test kit you
    meet reads as the same few ideas.
- **Starting point (notes 3.2, 5).** Nothing below is taught again; each is used with a one-line
  reminder.

  | Idea | Earlier lesson | Used here |
  |---|---|---|
  | The bathtub; failure rate | Statistics 5 | Lesson 1's recall and the failure patterns |
  | Drift or noise; halve per 10 °C; the log scale for IR | Statistics 4 | Lesson 2's recall and correction |
  | Honest readings outside 2 SD; control limits | Statistics 3 | Lesson 7's recall and false alarms |
  | IR, DAR, PI and the three currents; the ratio upside down | HV Subsea 3 | Lesson 2's PI |
  | The four-wire measurement | HV Subsea 2 | Lesson 6's recall and winding resistance |
  | Reading a spectrum for a fault | HV Subsea 7; Electronics 8 | Lessons 4 and 5's spectra |
  | The insulation monitor's live reading | Insulated systems 5 | Lesson 2, online against offline |
  | Slip and synchronous speed | Motors 1 | Lesson 5's recall and sidebands; lesson 4's 2× and 2×LF |
  | Copper loss with current squared; insulation life halves per 10 °C | Motor starting 6 | Lesson 3's recall and load |
  | The current transformer | Transformers 8 | Lesson 5's clip-on CT |
  | Battery tests and trend | Batteries 7 | Lesson 6, named only |
  | The heavy spot, m r ω²; resonance; balancing | Mechanics and materials 8 | Lesson 4's recall and 1× |
  | Couplings and alignment | Mechanics and materials 7 | Lesson 4's misalignment |
  | Rise = losses × thermal resistance | Heat and fluids 2 | Lesson 3's load estimate |
  | Decibels; the log scale | Exponentials and logarithms 5 | Lesson 5's dB gap; lesson 2's axis |
  | Insulation resistance minimums; periodic inspection; PAT records | Your trade | Lessons 2 and 7 |

  From your trade: you have tested insulation against a pass mark and written condition reports
  (EAL, notes 3.2). Here the same reading becomes one point on a line.
- **Where it is used (each cited before a lesson uses it).** Public, general marine and industrial
  equipment only; nothing about any naval vessel's practice (notes 3, 7).
  - **Strategies and the P-F curve (1):** ABS's RCM guidance for vessels, "hot spots showing
    deterioration of ... electrical insulation, vibrations indicating imminent bearing failure" (notes
    7.1); Bureau Veritas's condition-based notation (notes 3.3); DNV's condition-based maintenance
    (notes 3.3); Pearson 4018's maintenance programmes (notes 3.2); IfATE ST0457's "supports the
    planning of maintenance activities" (notes 3.2).
  - **Insulation trends (2):** MSN 1860's "Polarisation Index test for HV transformers; Trending HV
    IR tests" (notes 3.1); class surveys of switchboards and generators that include "the insulation
    resistance test" (Bureau Veritas, notes 3.3); IEEE 43 for "armature and field windings in rotating
    machines rated 750 W or greater" (notes 2.3); MIN 654's megger (notes 3.1).
  - **Thermal imaging (3):** Pearson 4018's "thermographic survey" (notes 3.2); NFPA 70B's load rule
    (EPRI, notes 4.3); Fluke's baseline images with alarm temperatures (notes 4.3); ABS's hot spots
    (notes 7.1).
  - **Vibration (4):** ISO 20816-3 for "Industrial machines with operating speeds between 120 r/min
    and 30 000 r/min" (notes 4.4); ABS's "vibrations indicating imminent bearing failure" (notes 7.1);
    class surveys measuring "air gap clearances" (Bureau Veritas, notes 3.3); SKF's spectrum guide
    (notes 2.2).
  - **Motor current (5):** IEEE's on-line technique (notes 4.5); ABB's electrical signature analysis
    (notes 4.5); Oak Ridge's remote, non-intrusive start (notes 2.2); Thomson's industrial case
    histories (tool 05, to quote).
  - **Other tests (6):** Plant Engineering's field tests of three-phase cage motors (notes 4.2, 4.6);
    Pearson's "partial discharge inspection" (notes 3.2); IEEE C57.104 and the NIH's gas bulletin
    (notes 4.5, 4.6); IfATE's battery condition (notes 3.2).
  - **The routine (7):** Bureau Veritas's base line readings (notes 3.3); NFPA 70B's maintenance
    programme and intervals (notes 2.3, 7.2); HSE on intervals (notes 7.2); ISO 20816-3's change and
    alarm rules (Fabrico, notes 4.4).
- **The mistakes to catch, each with a DO screen and its own hint.** No study of learners' mistakes
  in insulation testing or condition monitoring was found (UNCONFIRMED, notes 6.2). What exists is a
  standard naming a common confusion (SAE), a reliability study and trade sites on the age belief,
  makers' cautions, and graph-reading research from other subjects (notes 6). Each is marked with how
  strong its source is.
  - **Lesson 1, setting the check from the part's life:** "people often have difficulty in
    distinguishing between the “life” of a component and the P-F interval" (SAE JA1012, SECONDARY,
    notes 6.2). A standard naming it. A prediction screen: a bearing "lasts five years"; how often do
    you check it? (Example values.)
  - **Lesson 1, older is likelier to fail, so overhaul more often:** NASA's "the more frequently
    equipment was overhauled, the better protected it was" as the old assumption (notes 6.2);
    Nowlan and Heap's 89% (reliamag, SECONDARY, notes 6.2). A DO screen on the planned-overhaul
    setting.
  - **Lesson 1, checking more often is always better:** "resources are wasted" (ABS, notes 7.1). A DO
    screen: weekly, monthly or quarterly on a six-month P-F.
  - **Lesson 2, one good reading means healthy:** "it is best used when trended" (Megger, notes 2.1).
    A DO screen: a reading well above the minimum, falling for three years.
  - **Lesson 2, high and falling is better than low and flat:** Megger's A and B (notes 2.1). A maker's
    figure. A DO screen on the second card.
  - **Lesson 2, comparing uncorrected readings:** "The readings taken create confusion if they are not
    corrected for temperature" (Megger, notes 2.1). A DO screen: 800 MΩ at 30 °C against 300 MΩ at
    50 °C.
  - **Lesson 2, a PI near 1 always means bad:** oil-filled equipment reads "very close to 1"
    (Megger, notes 2.1). A DO screen on the transformer switch.
  - **Lesson 2, a rate read from one point:** point-interval confusion, students "divide the
    coordinate ... by the coordinate ... instead of considering appropriate intervals" (Susac, notes
    6.1). Physics research, supporting only. A DO screen asks for the fall per year.
  - **Lesson 3, a shiny lug reading cool is cool:** "you cannot accurately measure the temperature of
    most bare metals" (Fluke, notes 4.3). A maker's caution. A DO screen with a bare copper bar beside
    a taped one.
  - **Lesson 3, a clean image at light load means healthy:** "lighter loads don’t produce much heat"
    (Fluke, notes 4.3). A prediction screen before the load slider moves from 20% to 80%.
  - **Lesson 3, every fault is hot:** "Not all problems are hot!" (Fluke, notes 4.3). A DO screen: one
    phase of a fused switch reads cooler than the others.
  - **Lesson 3, one severity table fits everything:** EPRI's "very different criteria" (notes 4.3). A
    DO screen: 5 °C above normal on a bus duct joint.
  - **Lesson 3, judging by ambient when a twin is there:** the vendor's rule to act on the valid
    component comparison (tool 02, SECONDARY, to quote). A DO screen on the worked breaker.
  - **Lesson 4, a reading still in zone B is fine:** Machvory's 1.6 to 2.6 mm/s (notes 4.4); the 25%
    change rule (Fabrico, notes 4.4). Vendor summaries. A DO screen with both motors.
  - **Lesson 4, balance it because it looks like unbalance:** "balancing the shaft and attached
    components will not solve the problem" (MRO Magazine, SECONDARY, notes 4.4). A DO screen: 1× high,
    balanced last month, still high.
  - **Lesson 4, mixing loads in one baseline:** a baseline is at "a stated speed and load"
    (SiliconWit, notes 4.4); ABB's warning that a broad "healthy" band misses real damage (notes 4.4).
    A DO screen with readings at two loads.
  - **Lesson 5, it works on an idling motor:** "The detection of the twice slip frequency sidebands on
    no-load is not possible" (Thomson, notes 4.5). An author's finding. A prediction screen before the
    load slider.
  - **Lesson 5, the CT has to be at the motor:** "can be remote from the motor's operational
    environment" (IEEE, notes 4.5). A DO screen: the pump motor is in a hot, cramped machinery space and
    its starter is in the switchboard room; where do you clamp?
  - **Lesson 5, it tells you which bar:** it "certainly cannot identify the position" (Thomson and
    Culbert, notes 4.5). A DO screen offering "bar 14" as an answer.
  - **Lesson 6, surge test first:** "Perform the surge test only if the winding has an acceptable IR
    value" (Plant Engineering, notes 4.2). A DO screen on the order of tests.
  - **Lesson 6, a doubled surge trace is always a fault:** "Turning the rotor a few mechanical degrees
    will merge the traces, unless the winding has a fault" (Plant Engineering, notes 4.2). A DO screen.
  - **Lesson 6, any gas in the oil means a fault:** "Some gas generation is expected from normal
    aging" (NIH, notes 4.6). A DO screen: two gas records, one level, one climbing.
  - **Lesson 7, alarms set tight to be safe:** "until the staff stop listening to it" (SiliconWit,
    SECONDARY, notes 6.2). A DO screen on the round.
  - **Lesson 7, keeping the old baseline after a repair:** "a new normal" (KEVOS, SECONDARY, notes
    4.4). A DO screen with the repair button.
  - **Lesson 7, readings without a decision number:** "still lose a motor without warning"
    (SiliconWit, notes 6.2). A DO screen: two years of readings and no alert line.
  - **Not stated as common:** no source counts these, so they are taught as checks, not cited
    mistakes.
    - Treating "condition-based" and "predictive" as two different strategies.
    - Reading the thermal camera's absolute number as the verdict.
    - Confusing 2× running speed with 2× line frequency on a two-pole motor.
    - Expecting motor current analysis to need an earlier result.
    - Trending readings taken at different test voltages or durations.
- **Size and cost.** 7 lessons of about 12 screens on the agreed settings (CLAUDE.md).
  - Generators, Transformers and Motor starting were estimated at about 1.1M to 1.3M a lesson, and AC
    circuits measured about 1.09M all in. The pictures here are of the same kind (curves with
    sliders, traces against time, a spectrum, a camera view), and lessons 3, 4 and 7 have several
    controls each, so I estimate about 1.1M to 1.3M a lesson.
  - That is about 7.7M to 9.1M for the course, plus about 0.3M for the plan. The research is done
    (163 quotes from 42 saved tool results).
  - The full process measured on Fractions lessons 4 to 8 was about 1.65M a lesson, about 11.6M for
    seven.
  - Each build's real cost is reported to you.
- **Lesson 1 first.** Lesson 1 is built and checked before the others (about 1.2M, plus the plan).
  Because you approved the build, the rest follow without waiting for you to try it.
- **Where the edges go.**
  - **Measurement and test instruments** (same folder, built alongside): how the insulation tester,
    thermal camera, vibration sensor, clamp CT and spectrum analyser work; capture settings; safety
    categories and live working near open panels; the precautions for insulation testing near
    electronics; the oscilloscope. Lessons 2, 3, 4 and 5 each say in one line that it lives there.
  - **Electrical materials** (Electrical principles folder, being built alongside, brief not seen):
    why insulation ages, what moisture and heat do to it. Lesson 2 says only what a falling trend
    points to. Where it goes is my guess.
  - **Fault-finding: from symptom to cause** (planned, hidden): the step from "this trend is falling"
    to the proven fix. Each lesson ends at the decision to investigate.
  - **Already built, used by name:** insulation monitoring (Insulated systems 5); PI and DAR
    (HV Subsea 3); battery tests and trending (Batteries 7); trending and temperature correction
    (Statistics 4); vibration, resonance and balance (Mechanics and materials 8); overload heating
    (Motor starting 6).
  - **Handed to this course by other briefs, and where each lands:** IR trending and PI on
    transformers (Transformers) and insulation trends (Insulated systems) in lesson 2; thermal
    imaging of boards (Switchboards) in lesson 3; motor insulation tests, winding resistance, thermal
    imaging, vibration and motor current (Motor starting) in lessons 2 to 6. Switchboards also handed
    "breaker maintenance" and MSN 1860's permit to work, switching plans and pressure tests of a
    breaker. The notes carry only a class survey's switchboard list (notes 3.3), so lesson 7 uses it
    as the planned-task contrast. Permits, switching plans and breaker pressure tests are left out:
    they are site procedure, not in the notes.
  - **One line here:** predictive as a word (lesson 1); Def Stan's seven questions (lesson 1); loss
    angle (lesson 6); airborne ultrasound and lubricating oil analysis, from Fluke's list (lesson 3);
    permanent online monitoring (lesson 7).
  - **Left out:** frequency response analysis, furan and degree of polymerisation, wavelets and
    short-time Fourier transforms (Nirma's list, notes 1.1); bearing defect frequency formulas;
    eccentricity's current frequency rule; oil key-gas figures; IEEE 43's minimum values (not in the
    notes); maintenance programme comparisons, TPM and MTBF targets; process instrumentation, control
    loops and PLCs.
- **Gaps to close at build time.** None blocks the build.
  - **Lesson 1:** Def Stan 00-45's "less than half" for safety is UNCONFIRMED (notes 4.1's reading)
    and is not used. Where each technique sits along the P-F curve is not quoted, beyond your senses
    coming "much later" (Reliabilityweb, notes 7.1); the picture shows only that dot. The 6-week
    rewind is an example value. Nowlan and Heap's report year is 1978 (tool 28), not 1968 as the notes
    say.
  - **Lesson 2:** what a falling trend is caused by is quoted only through PI's "moisture ingress, oil
    soaks, and similar pervasive contamination" (Megger, notes 2.1); say no more without a quote. The
    online-against-offline line is my reading. IEEE 43's minimums are not in the notes and are not
    used.
  - **Lesson 3:** NETA's bands and the vendor's "act on the component comparison" rule are in tool 02
    (an Infraspection Institute copy and a vendor page, SECONDARY) but not in `quotes.json`; quote
    them before the lesson shows them. Fluke's moulded-case breaker example "over 110 °C" is in tool
    30; quote it or drop it. The worked breaker's 41, 68 and 43 °C are example values. How a camera
    mixes emitted and reflected heat (radiated power goes with the fourth power of absolute
    temperature) is not in the notes: quote it, or show the reading sliding towards the reflected
    temperature as emissivity falls, labelled as a simplification. Hot breaker bodies, as against
    terminals, are not in the notes.
  - **Lesson 4:** misalignment at 2× and the bearing band are in tool 27's illustrative band table
    (SiliconWit, SECONDARY), "Around 2× and 3× ... misalignment, looseness" and "Bearing defect
    frequencies and harmonics"; quote them before the picture puts lines there. Iris's "2xLF ~= #poles
    xTS + Slip" (tool 27) would back the two-pole example; add it. The zone B/C boundaries are
    computed from Fabrico's 25% figures. Broken bars also show in vibration as "1 x RPM with 2 x slip
    frequency sidebands" (tool 08, SECONDARY); quote it if lesson 5 links back.
  - **Lesson 5:** false positives are in tool 39 ("there are no broken rotor bars but the test data
    indicate that there are"), which the notes missed; quote it or keep the limits to the end ring
    line. Eccentricity is named from tools 05 and 31 only. The rotor's lopsided field as the cause is
    my reading of IEEE's "cyclic variation" (notes 4.5). Thomson's case history range (127 kW to
    10,160 kW, tool 05) is to quote before it is used. Slip roughly halving at half load is my reading
    of Motors lesson 1's torque-slip line, labelled.
  - **Lesson 6:** how two surge traces differ at a turn fault is not quoted (tool 16 has surge
    comparison; quote it). "Each test sees one kind of fault" is my reading of the list. The three
    resistances are example values.
  - **Lesson 7:** the three-record round is a model with example noise and an example fault, labelled.
    NFPA 70B's own tables were not seen (Eaton's white paper only, SECONDARY, notes 2.3).
  - **No examiner reports** exist for this subject at this level (UNCONFIRMED, notes 6). Brilliant's
    lack of a course is UNCONFIRMED (notes 1).
  - **Nothing naval.** No naval or submarine source was used for practice; the Bureau Veritas naval
    rules are used only for points every class society makes; nothing is said about any boat beyond
    the public 440 V in CLAUDE.md; the SMQ books on your Drive were not read (notes, header).
