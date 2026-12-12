# Building a Module 1 lesson card

You build the card (the middle column) for lessons of "DC theory and fundamentals" ($D = build/electrical/dc-theory, run
every command from /home/user/Study-App). The written lesson is done and fact-checked: `$D/I.lesson.verified.json`.
Its `explain.text` sits beside your card in the right-hand panel, part by part. Your card is the steps he works through.

Read first, in full: CLAUDE.md (How to explain; Always the easiest, simplest method; the triangles and "a triangle holds
three single values only"; Explain in your own words; colour meanings), docs/courses/electrical/CURRICULUM.md (the
blueprint's lesson format), app/kit/CARD.md (K.lessonCard and the step contract), your canvas's top comment block in
`$D/canvas/<name>.js` (its LESSON ranges and every state key; read the code too where the comment is not enough), the
demo cards `$D/demo-<canvas>.card.js` (working examples of every state key), and `$D/I.lesson.verified.json`.

## What you write: `$D/I.card.js`
First line `// canvas: loop` (or `ladder`, `energy`), then optionally `const LESSON = {...}` (slider ranges for the
lesson), then `const STEPS = [...]`. 8 to 12 steps:
- Rhythm (blueprint): intuition first (he drags and watches what the charges, the meter or the ladder do), then a quiz
  where he predicts on a frozen canvas (`ask` puts the ? where the answer goes), then the rule, then the worked example,
  then "now you" (a typed answer), then a synthesise step that puts it together (an overlay: graph, heat, meters), and a
  last question that mixes. At least three quiz steps, at least one typed. Never two quizzes in a row without a step
  between that teaches.
- Each step's `section` is the number of the explanation part it teaches (`**2. ...**` in explain.text is section 2),
  so the panel follows him. Every part is reached by at least one step, in order.
- `text` (explore, synthesise): 2 to 4 short sentences, about 60 words at most. Plain, warm, "you"; one idea a
  sentence; "just" where a thing really is simple. A worked example on the card may be short numbered lines, one action
  each with the expression written again ("1. Cover I: I = V ÷ R.\n2. Put in the numbers: I = 24 ÷ 480.\n3. I = 0.05 A,
  which is 50 mA."). `**bold**` for the result, `[[term]]` once for a key term, `` `V = IR` `` for a formula.
- `task`, `options`, `why` (quiz): 3 or 4 options; each wrong option's `why` names its own misconception in 2 to 3
  plain sentences, explaining the physics (never "try again"); the right option's `why` confirms in one or two; the
  step's `why` is the worked reason (Why? shows it). Typed: `answer: {value, unit, decimals}`, `slips` for the usual
  wrong figures each with its `why`, and a `hint` for any other figure. Answers in another prefix are accepted.
- `foot`: one line of real-world grounding or the assumption behind the numbers ("A 3 kW kettle on 230 V draws about
  13 A."; "The dots are a picture: real electrons are far too many and far too slow to draw."). Only facts the verified
  lesson states, its sources back, or that are computed from a rule it shows.
- `state`: the canvas keys. Show only the controls the step needs. Every quiz step sets `ask`.
- The same facts, figures and examples as the verified lesson. Nothing new that it does not say or that its sources do
  not back; any example value is named as one. Never narrate sources. Never claim how a submarine or the Navy does it.

Lesson notes from the fact-check: i1 never shows the 12 V 24 W lamp near 24 V as if healthy (keep a lamp at or under its
rating, or use the resistor); i5's explanation says "back to the puzzle" about the kettle (its flex stays cool while
its element boils the water): open i5's card on that puzzle so the line lands; i7's assumed meter figures (0.1 Ω,
10 MΩ, a 10 A fuse) are named as "say" values.

## Build and test (RUNBOOK section 5, with card.mjs in place of a model reply)
```
node tools/course/card.mjs --dir $D --idea I --attempt N        # writes $D/I.bodyN.html from canvas + card
node tools/course/attempt.mjs --dir $D --idea I --attempt N     # self-test, verdict, film; prints lookAt
node $D/sheet.mjs $D/I.bodyN.x.html $D/shots/I-aN-sheet.png --answer   # every step on one sheet, quiz answered
```
Read the pictures attempt.mjs names in lookAt and the one contact sheet, once each per attempt. What they must show:
each step's words and picture agree; the ? is on the asked quantity and nothing else gives the answer away; nothing
clipped, overlapping or too small; colour only for meaning. At most three attempts (CLAUDE.md); if the third fails,
stop and report what keeps failing. If attempt.mjs objects that the lesson's `interactive.controls` do not match the
page, update only `interactive.controls` (and, if its words no longer match the card, `interactive.whatAmILookingAt`)
in `$D/I.lesson.verified.json`, and say so in your reply.

When it passes: copy `$D/I.bodyN.x.html` to `$D/I.body.final.html`, `$D/I.aN.verdict.json` to `$D/I.verdict.final.json`,
write the attempt count to `$D/I.attempts.txt`, then make the still guide:
```
node tools/course/guide.mjs --dir $D --idea I --app dist/my-university.html
```
and read every warning it prints (RUNBOOK 6b): fix the card (a step's `read` or `still`), rebuild, and rerun until it
prints none.

Touch only your own lessons' files in $D. Do not commit, publish or change app/ or tools/. Reply, per lesson: the
steps (name, mode, section) in one line each, the attempts, the final verdict, guide warnings left, and anything you
changed in the verified lesson.
