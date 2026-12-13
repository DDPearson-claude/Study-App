# The electrical curriculum rebuild (Dan, 12 Dec 2026)

Dan: "We are going to redo the electrical principles curriculum completely. I would like you to store what youve already
created and especially the diagrams and interactives as we may be able to reuse them saving us some tokens for the rebuild.
Read this pdf and understand what we are going to be turning it into, then focus only on one stage at a time. Once you have
compeleted a stage, push it live let me review it and then i will either request changes or green light you to move onto the
next stage. I love the 3 collumn layout we have at the moment so make sure that stays."

The specification is his "Electrical Engineering Master Curriculum Blueprint (v3, Staged Build Edition)", a 17-page PDF kept
privately in build/electrical/blueprint/ (gitignored). This file is our working summary of it. What is already built is
listed for reuse in REUSE.md beside this file; nothing in it is deleted or overwritten by the rebuild.

## What it becomes: 4 stages, 16 modules, Level 2 to Level 5

| Stage | Level | Modules (* = an existing course is reused and re-sequenced) |
|---|---|---|
| 1 Foundation DC and AC theory | 2 | 1 DC theory and fundamentals; 2 Resistive circuits and DC networks; 3 Electromagnetism and passive components; 4 Introduction to AC |
| 2 Core circuits and electrical science | 3 | 5 Single-phase AC and phasors*; 6 Circuit analysis and theorems*; 7 Three-phase AC systems; 8 Electrical materials and cables* |
| 3 Machines, transformers and electronics | 4 | 9 Transformers and magnetism*; 10 Electrical machines and drives; 11 Electronics and power electronics*; 12 Digital circuits and systems* |
| 4 Foundation degree (FdEng) | 5 | 13 Engineering mathematics; 14 Control systems and instrumentation; 15 Electrical power systems and distribution; 16 Engineering design and capstone |

Module 5 is single-phase only; everything three-phase (star, delta, neutral current, wattmeter methods) lives in Module 7.
Stage 1 uses no complex numbers or calculus. Starting at Level 2 is Dan's choice in the blueprint, newer than the
"pitch above his NVQ" rule; keep Stage 1 brisk and use his trade for examples.

## The lesson format (blueprint section 1 and appendix)

- Three columns, as now: left, the module's lessons with the open one expanded into its 8 to 12 steps and ticks; middle, the
  card; right, Explanation and Practice tabs (and the formula sheet), with Ask Claude at the foot.
- The card: a progress bar and "Step 3 of 10" on top; on the left 2 to 4 short sentences or a question with Check and Why?;
  on the right the live canvas and its controls; a one-line grounding footnote at the bottom (real-world scale or assumption).
- One canvas per lesson (one per module where it fits), changing mode per step: explore (he drags it live), quiz (frozen at a
  key state with a ? on the answer), synthesise (an overlay: a second graph, a meter, a load).
- Intuition before algebra: what the charge, field or wave is doing, then explore and predict, then the equation.
- Every quiz step has Check and Why?. Each wrong option names its own misconception in 2 to 3 plain sentences; Why? gives the
  summary. Never a bare "Incorrect, try again".
- Practice tab: parameterised drills with New numbers, answers accepted in any prefix (0.5 A or 500 mA), and a collapsible
  worked solution.
- Notation: j not i; angles in degrees (radians only inside sin(ωt + φ)); IEC 60617 symbols (rectangular resistors); UK terms
  (earthing, star, line and neutral, BS 7671, 50 Hz in the UK and 60 Hz on many ships).
- Voice: plain English first, algebra second; analogies with where they break; numbers anchored to real kit (a 3 kW kettle at
  230 V draws about 13 A; 440 V stepped down to 115 V; 60 Hz on many ships). CLAUDE.md's How to explain rules all apply.

## How it maps onto the app

- Each module is one course (topic) on the Electrical shelf, in a folder per stage. Lessons are ready-made steps lessons, so
  they open in the three columns (app/src/js/50-lesson-wide.js).
- The card is the kit's lesson engine, `K.lessonCard` (app/kit/CARD.md): the module's canvas plus each lesson's step data,
  written as the blueprint's contract (name, mode, words or quiz, canvas state, footnote, section).
- Practice drills are skills in the problem generator (app/src/js/56-drill.js), named by each lesson's `practiceSkills`,
  so they also appear in the generator (set "Electrical engineering", a topic per module) and count on the Strengths page.
  Answers in another prefix count (0.5 A or 500 mA) everywhere: in the card, the Practice tab and review.
- A module's canvas is written once (`$D/canvas/<name>.js`) and each lesson is its step data (`$D/<iid>.card.js`);
  `node tools/course/card.mjs --dir $D --idea iN --attempt N` joins them into the body attempt.mjs tests.
- Quiz steps become spaced-review cards through the lesson's guide (tools/course/guide.mjs), as other steps lessons do.

## Build order (blueprint A4) and review gates

1. Phase 0: the shell additions (lesson engine, Check / Why?, footnote, step counter, Practice drills, prefix-aware answers).
2. Pilot: Module 1, all lessons. Published for Dan's review: he asks for changes or green-lights the next part.
3. Modules 2 to 4 finish Stage 1; then Stage 2, Stage 3, Stage 4, one module per build, each stage reviewed before the next.

Status (12 Dec 2026): Phase 0 done. Dan green-lit the pilot ("Yeah finish stage 1"), and all of Stage 1 is published
in app version 58 under Stage 1 on the Electrical shelf (shelves/electrical version 24), for his review:
- Module 1, DC theory and fundamentals: 7 lessons, topic dc-theory-and-fundamentals-vm2s2 (steps over 650 px refitted).
- Module 2, Resistive circuits and DC networks: 6 lessons, topic resistive-circuits-and-dc-networks-4zbix.
- Module 3, Electromagnetism and passive components: 7 lessons, topic electromagnetism-and-passive-components-36w8z.
- Module 4, Introduction to AC: 5 lessons, topic introduction-to-ac-twukf.
Each went through research, writing, a fresh fact-check, canvases, cards, a fresh review, fixes and an independent
confirm (Module 3's lessons 6 and 7 had polish only). The kit gained: no empty strip under a step with no controls,
more units kept with their numbers, and formulas in the monospace face so l and I differ. Stage 2 waits for his
green light.

Module 1 was built as: research (Sonnet) → seven lessons written (Opus) → fresh fact-check → one shared canvas per
kind (`canvas/loop.js`, `ladder.js`, `energy.js`) → one card per lesson → fresh review of every screen → fixes →
an independent confirm. The briefs each stage used are in docs/courses/electrical/dc-theory (WRITE.md, CARDS.md,
REVIEW.md, FIX.md) and are the template for the next modules.

Stage 2 started 12 Dec (Dan: "Green light, move onto stage 2"). That night Dan: "just push on through all stages until
complete ill review in the morning", with plain, human language as the first rule (CLAUDE.md "Plain words, always"). So
Stages 2, 3 and 4 are built and published one after another without waiting for his review between them; he reviews them
all in the morning.

Stage 2 published 12 Dec, late (app version 59, shelves/electrical version 25), under "Stage 2: Core circuits and
electrical science" on the Electrical shelf:
- Module 5, Single-phase AC circuits and phasors: 7 lessons, topic single-phase-ac-circuits-and-phasors-6pdyg.
- Module 6, Circuit analysis and theorems: 8 lessons, topic circuit-analysis-and-theorems-6pbs5.
- Module 7, Three-phase AC systems: 6 lessons, topic three-phase-ac-systems-jfpxk.
- Module 8, Electrical materials and cables: 6 lessons, topic electrical-materials-and-cables-ufxmu.
Same pipeline as Stage 1 (research, writing, fresh fact-check, canvases, cards, fresh review, fixes, independent
confirm). Rules the checks held: 60 Hz is "many ships"; 115 V never a single-phase supply (440 V to 115 V only as a
three-phase step-down, or one unit of a three-phase bank); no source narration ("Textbooks add that…" rewritten as
plain statements); table figures named as examples. The kit gained: a typed answer names the nearest slip, and °C
stays on the line with its number. The older electrical courses stay on the shelf below the stages for reuse.

Stage 3 published 13 Dec, early (app version 60, shelves/electrical version 26), under "Stage 3: Machines, transformers
and electronics":
- Module 9, Transformers and magnetism: 7 lessons, topic transformers-and-magnetism-ebzmt.
- Module 10, Electrical machines and drives: 8 lessons, topic electrical-machines-and-drives-fnhsm.
- Module 11, Electronics and power electronics: 7 lessons, topic electronics-and-power-electronics-y4kw1.
- Module 12, Digital circuits and systems: 7 lessons, topic digital-circuits-and-systems-xwmrl.
Notes: the 440 V to 115 V transformer example is one unit of a three-phase bank; parts carrying current on the power
electronics pictures sit on a wide pale band (the kit's accent colour is the ink colour, so a heavier line alone did not
show); the alternator drill no longer asks about a synchroscope; new drills: thyristor and TRIAC conduction time.

Stage 4 published 13 Dec, early (app version 61, shelves/electrical version 27), under "Stage 4: Foundation degree":
- Module 13, Engineering mathematics: 7 lessons, topic engineering-mathematics-for-electrical-e-aq8ow.
- Module 14, Control systems and instrumentation: 7 lessons, topic control-systems-and-instrumentation-t7pbw.
- Module 15, Electrical power systems and distribution: 7 lessons, topic electrical-power-systems-and-distributio-texka.
- Module 16, Engineering design and capstone: 6 lessons, topic electrical-engineering-design-and-capsto-6uekg.
Notes: every maths idea sits inside electrical work, or says plainly when it is general maths; fault current is worked
as MVA ÷ (√3 × kV) with fault levels added first; breaking capacity is never judged "covered" from a plain-size
impedance sum; insulated systems are taught in general marine terms only, with insulated against earthed taught as
contested; cable-table figures are labelled examples ("use your own tables"); new drills: the second earth fault, and
grading reads the relay chart. All 16 modules of the blueprint are now built and on the shelf.
