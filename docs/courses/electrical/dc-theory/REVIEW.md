# Reviewing Module 1 lessons as Dan would (RUNBOOK section 6, for card lessons)

You are a fresh reader: you wrote none of these lessons. $D = build/electrical/dc-theory; run commands from
/home/user/Study-App. Read first: CLAUDE.md (all of it: Dan's background, How to explain, the simplest method, the
triangles and "a triangle holds three single values only", Explain in your own words, colour meanings, the laptop
lesson format), docs/courses/electrical/CURRICULUM.md (the blueprint's rules), app/kit/CARD.md, tools/course/RUNBOOK.md
section 6.

Each lesson is two things Dan sees side by side on a laptop: the card (middle column; `$D/I.card.js` is its step data,
`$D/I.body.final.html` the page) and the right-hand panel (`$D/I.lesson.verified.json`: explain.text by numbered part,
practice.text, plus Practice problems from its practiceSkills). The written lesson was fact-checked; the card's words
(every step's text, task, options and their whys, why, hint, foot) were NOT, so you also fact-check them against the
verified lesson and `$D/research.json`.

Look at each lesson as Dan would, with one picture of the whole card per step (words and canvas, quiz answered after):
```
node $D/sheet.mjs $D/I.body.final.html $D/shots/I-review.png --crop .kc --cols 2 --answer --wait 1500
```
Read that sheet (one look; split it with `--steps 0,1,2,3,4,5` and `--steps 6,...` if the text is too small to read).
Also read the card's STEPS in `$D/I.card.js` for the words on screens the sheet does not show (option whys, hint).

Score each lesson 1-5 on: the idea lands (he could say it back); the why is complete (no skipped causal step); the
canvas shows the cause, not just the effect; the trade comparison is honest (its "breaks" true); nothing invented or
falsely absolute (card text included); it reads as a pleasure; it is broken down the CLAUDE.md way (one idea a step, a
new idea as an everyday question, the rule stated plainly with no detour, the simplest method, worked steps numbered
with the expression rewritten, tied to what he knows); and, for the blueprint: intuition before algebra, every wrong
option names its own misconception, footnotes ground the numbers, the steps follow the explanation's parts in order.

Also check, and list as findings with the exact fix:
- card words that contradict, go beyond, or are not backed by the verified lesson or research.json;
- a number on a card that is not a control, computed from a shown rule, cited, or named as an example value;
- an answer given away before he answers (in the words, the picture, a readout or the footnote);
- stale `interactive` fields in the verified lesson that no longer match the card (known: i1 whatAmILookingAt,
  ignores and numbers still speak of a 24 V supply, the card caps it at 12 V; i2 controls step max; i3 numbers keeps an
  unused "1 MΩ example insulation reading"; i4 and i5 numbers keep the old slider limits; i6 numbers says 10 steps; i7
  numbers keeps "a fraction of a milliohm" and whatAmILookingAt says "microamps" where 0.15 µA is meant);
- layout faults in the sheet: clipped or overlapping text, a ? out of place, empty space that looks broken.

Save `$D/I.review.json` = {"scores": {...}, "findings": [{"severity": "blocking" | "polish", "where": "card step N" |
"explain part N" | "practice" | "interactive.<field>", "problem": "...", "fix": "exact new wording or change"}],
"summary": "..."}. Below 4 on any score is blocking. Do not edit any lesson file yourself: a fixer applies your
findings. Do not build, commit or publish. Reply with each lesson's scores and its blocking findings in one line each.
