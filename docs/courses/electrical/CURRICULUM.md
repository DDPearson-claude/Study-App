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

Status (12 Dec 2026): Phase 0 done. Module 1 (DC theory and fundamentals, 7 lessons, topic
dc-theory-and-fundamentals-vm2s2) published in app version 57 under Stage 1 on the Electrical shelf, for Dan's review.
Modules 2 to 4 are listed there as coming; nothing else is built until he green-lights the pilot.

Module 1 was built as: research (Sonnet) → seven lessons written (Opus) → fresh fact-check → one shared canvas per
kind (`canvas/loop.js`, `ladder.js`, `energy.js`) → one card per lesson → fresh review of every screen → fixes →
an independent confirm. The briefs each stage used are in docs/courses/electrical/dc-theory (WRITE.md, CARDS.md,
REVIEW.md, FIX.md) and are the template for the next modules.
