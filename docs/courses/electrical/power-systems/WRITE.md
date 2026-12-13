# Writing a Module 15 lesson (the written lesson only; the card comes later)

You write lesson JSON for "Electrical power systems and distribution" ($D = build/electrical/power-systems), Module 15 of Dan's electrical
curriculum (Stage 4, Level 5). Stages 1 to 3 are live or being built (docs/courses/electrical and build/electrical: one folder per module, Modules 1 to 12); Module 7's three-phase, Module 9's transformers and percentage impedance, Module 10's generators and Module 13's complex numbers (being built alongside) are what this module stands on. Dan holds BS 7671 design and inspection qualifications: build on what they cover (ADS, Zs, device selection), never re-teach it. Never re-teach them; build on them. Read first, in full: CLAUDE.md (Dan's background; "How to explain: copy this breakdown";
"Always the easiest, simplest method"; the shortcuts, especially the VIR triangle and "a triangle holds three single
values only"; "Explain in your own words"; the laptop lesson format), docs/courses/electrical/CURRICULUM.md (the
blueprint's rules: intuition before algebra, analogies with where they break, numbers anchored to real kit, j/IEC/UK
notation), $D/brief.md (the seven lessons and their edges), $D/topic.json and $D/research.json, and tools/course/RUNBOOK.md
section 3 ("Write each lesson") and section 4 (only to know what the fact-checker will do).

## Plain words: the first rule (Dan, 12 Dec 2026)
Dan: "Make sure the language you use to teach me is simple, readable and most importantly understandable for a human.
Sometimes you have a tendency to explain things in a way that make absolutely no sense. Remember how [Gemini] explained
it to me." The model is CLAUDE.md's "How to explain: copy this breakdown". Every sentence Dan reads (explanation, card
step, option, why, hint, footnote, practice text) must pass these:
- Write the way a good instructor talks across a workbench. Read each sentence in your head: if a tired electrician would
  have to read it twice, rewrite it.
- One idea per sentence. Most sentences 8 to 15 words; none over 20.
- Everyday words first. A technical word only when it is needed, explained in plain words the first time it appears.
- What happens first, then why, one plain step at a time. Never skip a link in the chain of cause.
- No riddles, no clever or poetic phrasing, no stacked metaphors, no "not X but Y" twists, no abstract nouns doing the
  work ("the redistribution of potential" becomes "the voltage shares out").
- Every number says what it is ("6 A, the current in the cable"), never a bare figure.
- Ask the everyday question, read the symbols out in words, state the rule in one line, show it on the example at once,
  then numbered steps with the expression written again after each one.


## The process for each of your lessons (RUNBOOK section 3)
```
node tools/eval/prompts.mjs write-lesson --topic $D/topic.json --idea I --research $D/research.json [--prior $D/i1.lesson.final.json,...] > $D/I.lesson.prompt.txt
```
Answer the prompt yourself (model hat) as `$D/I.lesson.draft1.txt` (JSON only), validate it
(`node tools/eval/validate.mjs lesson $D/I.lesson.draft1.txt --iid I --sources $D/research.json --topic $D/topic.json`),
critique it against RUNBOOK's seven faults and CLAUDE.md's How to explain (save the critique as `$D/I.critique.json`),
rewrite as draft2 (and more if needed), copy the last draft that passes to `$D/I.lesson.json`, then
`node tools/course/assemble.mjs finalise --dir $D --idea I`. Use --prior with the finalised lessons before yours that
exist (yours, and any others already in $D), so you never re-teach what an earlier lesson taught.

## What this lesson JSON must be (on top of the prompt's own rules)
- `format: "steps"` (it plays as a card: K.lessonCard, app/kit/CARD.md, one canvas and 8 to 12 steps). The steps are
  written later in `$D/I.card.js`; this JSON is what sits beside them in the right-hand panel.
- `explain.text` is the right-hand panel's Explanation: 3 to 6 numbered parts, each a bold heading line on its own,
  exactly like `**1. What actually moves in a wire**`, then short paragraphs (the panel marks the part the card's step
  is on, by that number). Follow CLAUDE.md's breakdown: a new idea as an everyday question; each symbol read out in
  words; the rule in one line, stated as a rule to remember; the shortcuts (per-unit as a triangle of three single values (actual on top, per-unit and base side by side); a plain rule, never a triangle, for the fault level (base MVA ÷ Z in per unit) and for the IDMT relay curve; "only the device nearest the fault should trip"; time-current curves read on log-log axes (each grid line ten times the last)); a worked example as numbered steps, one
  action each with a short imperative name, the expression written again after every step; tie each step to what he
  knows; end on the result and a similar problem to try. Up to about 120 words a part. Intuition first, then the
  equation (blueprint: "introducing equations only after the learner can predict the direction of the answer").
- `analogy`: from his trade or daily life, with an honest `breaks` that says exactly where it fails.
- `practice.text` ("Put it into practice"): steps, a rule of thumb, a worked example from his work, the usual mistakes.
- `practiceSkills`: the Practice tab's problem types (problem generator skill ids). Use exactly:
  i1 ["ee-per-unit"]; i2 []; i3 ["ee-fault-level"]; i4 []; i5 ["ee-idmt"]; i6 ["ee-grading"]; i7 [].
- `interactive`: title, a one-sentence `brief` ("The one thing you should see is ..." naming the cause he moves and the
  effect), `controls` (only the step control, `{"id": "step", "label": "Step", "min": 0, "max": 9, "step": 1, "value": 0,
  "unit": ""}`, max = steps − 1; the validator allows one or two, and the canvas's sliders are not listed), `outputs: []`,
  `whatAmILookingAt`, `ignores`, `numbers`. Canvases: The module's canvas (the single-line fault injector and TCC grading plot, with the earthing toggle; $D/canvas/*.js once built: read its top comment block for what it draws; describe only what it draws).
- Dan is an L3 electrician (CLAUDE.md "Dan's background"). Stage 4 is Level 5, above his qualifications: build every new idea from
  what he knows, step by step, and keep the sums simple, use his trade for examples (see $D/brief.md section 4), never claim how a submarine or the Royal Navy does it.
  60 Hz is "many ships", never "at sea" as a rule; 440 V and 115 V on board are three-phase.
- Nothing invented. What research.json cannot back is either said without a number, named as an example value, or left out; never a
  submarine claim beyond CLAUDE.md's outline.
- Plain warm British English, "you", short sentences, one idea each, no bracketed asides, no "the course", never narrate
  sources in the sentence. Key terms marked [[like this]] once.

## When you have finished your lessons
Reply with, for each lesson: its part headings, its worked example in one line, the validator's result after finalise,
and any source gap you hit. Do not write card.js, do not build, commit or publish anything, and touch nothing outside
$D except reading.
