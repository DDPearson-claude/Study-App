# Writing a Module 1 lesson (the written lesson only; the card comes later)

You write lesson JSON for "DC theory and fundamentals" ($D = build/electrical/dc-theory), the pilot module of Dan's
new electrical curriculum. Read first, in full: CLAUDE.md (Dan's background; "How to explain: copy this breakdown";
"Always the easiest, simplest method"; the shortcuts, especially the VIR triangle and "a triangle holds three single
values only"; "Explain in your own words"; the laptop lesson format), docs/courses/electrical/CURRICULUM.md (the
blueprint's rules: intuition before algebra, analogies with where they break, numbers anchored to real kit, j/IEC/UK
notation), $D/brief.md (the seven lessons and their edges), $D/topic.json and $D/research.json, and tools/course/RUNBOOK.md
section 3 ("Write each lesson") and section 4 (only to know what the fact-checker will do).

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
  words; the rule in one line, stated as a rule to remember; the shortcut (the triangle for Q = It, W = QV, V = IR,
  P = VI, E = Pt; a plain rule, never a triangle, for P = I²R and P = V²/R); a worked example as numbered steps, one
  action each with a short imperative name, the expression written again after every step; tie each step to what he
  knows; end on the result and a similar problem to try. Up to about 120 words a part. Intuition first, then the
  equation (blueprint: "introducing equations only after the learner can predict the direction of the answer").
- `analogy`: from his trade or daily life, with an honest `breaks`. Lesson i2 uses the water pipe (pressure is voltage,
  flow is current, a narrow pipe is resistance) and says exactly where it breaks (an open wire does not leak; the charge
  is in the wire all along, the push travels).
- `practice.text` ("Put it into practice"): steps, a rule of thumb, a worked example from his work, the usual mistakes.
- `practiceSkills`: the Practice tab's problem types (problem generator skill ids). Use exactly:
  i1 ["ee-charge"]; i2 ["ee-volt", "ee-cond"]; i3 ["ee-prefix", "pow-sci"]; i4 ["ee-ohm"]; i5 ["ee-power"];
  i6 ["ee-kwh", "ee-eff"]; i7 ["ee-ohm", "ee-power"]. (Run `node -e` on app/src/js/56-drill.js if you want to see them.)
- `interactive`: title, a one-sentence `brief` ("The one thing you should see is ..." naming the cause he moves and the
  effect), `controls` (at least `{"id": "step", "label": "Step", ...}`, the canvas controls are added at build),
  `whatAmILookingAt`, `ignores`, `numbers`. Canvases: i1, i2, i4, i5, i7 use "the live loop" (a closed circuit with a
  battery, a resistor or lamp or diode, an ammeter, charges drifting round at a speed set by the current, a heat glow,
  an I–V graph, a multimeter with probes; an ammeter across the supply blows its fuse); i3 the prefix ladder; i6 an
  energy meter (kWh counting, cost at a price per kWh, power in splitting into useful power out and heat).
- Dan is an L3 electrician (CLAUDE.md "Dan's background"). Stage 1 is below his level by his own choice: keep it brisk,
  use his trade for examples (a 3 kW kettle at 230 V draws about 13 A, worked from P = VI; a 5 V USB charger; a 24 V DC
  control circuit; 440 V and 60 Hz at sea where it helps), never claim how a submarine or the Royal Navy does it.
- Nothing invented. What research.json cannot back: say no number for electron drift speed; a price per kWh is a
  practice price named as one; the diode's turn-on is "about 0.7 V for silicon" (sourced); the ammeter-across-a-supply
  fuse is backed by the Fluke and OpenStax notes together (the ohele page is weak: never lean on it alone).
- Plain warm British English, "you", short sentences, one idea each, no bracketed asides, no "the course", never narrate
  sources in the sentence. Key terms marked [[like this]] once.

## When you have finished your lessons
Reply with, for each lesson: its part headings, its worked example in one line, the validator's result after finalise,
and any source gap you hit. Do not write card.js, do not build, commit or publish anything, and touch nothing outside
$D except reading.
