# Fixing Module 1 lessons after review

You apply a fresh reviewer's findings to Module 1 lessons ($D = build/electrical/dc-theory; run commands from
/home/user/Study-App). Read CLAUDE.md, app/kit/CARD.md, $D/CARDS.md (how a card is written, built and tested), the
canvas comment blocks you need (`$D/canvas/<name>.js`), and for each of your lessons `$D/I.review.json`, `$D/I.card.js`
and `$D/I.lesson.verified.json`.

Apply every blocking finding, and every polish finding that is cheap and clearly right. Where you disagree with a
finding, say why in your reply instead of applying it.

Already fixed for every lesson by the main session (do not redo them):
- The card now shows each question's options in an order of its own (the kit shuffles them), so "the right answer is
  first" findings need no change.
- The loop canvas has a `triangle` state key: `triangle: 'VIR'` (or 'QIt', 'WQV', 'PVI'), with `cover: 'I'` to hide
  the letter he wants and read out the rule left (I = V ÷ R, one over: divide). It draws on the right when no graph
  or pipe is shown. Use it wherever a step teaches or works a triangle rule: CLAUDE.md says Ohm's law is always the
  VIR triangle, drawn, not just described.
- The loop canvas's charge counter now shows the asked count at once after the answer.
- Answers in pounds accept £2, £2.00 or 2; write such answers with `unit: '£'`.
- Module 1's practice problems keep to DC and single-phase supplies (12, 24, 48, 110, 230 V).

You may edit: your lessons' `I.card.js`; in `I.lesson.verified.json` only what a finding names (an `interactive` field,
`practice.text`, or a sentence of `explain.text` a finding quotes; then run
`node tools/course/assemble.mjs check --dir $D --idea I`, which must say ok). Never edit `canvas/loop.js` (others
share it): if a finding needs it, say so in your reply. The fixer of i6 may edit `canvas/energy.js` (only i6 uses it).

Keep each card within a laptop screen: about 650 px tall at the laptop width. Measure with
`node $D/sheet.mjs $D/I.bodyN.x.html $D/shots/I-fixN.png --crop .kc --cols 2 --answer --wait 1500` and trim words,
not facts, where a step runs long.

Then rebuild as CARDS.md says: `card.mjs` and `attempt.mjs` with the next attempt number, read the lookAt pictures
and one whole-card sheet, promote the passing attempt (body.final, verdict.final, attempts.txt with a note line
"fixes after review"), and rerun `guide.mjs ... --app dist/my-university.html` until it prints no warnings.

Do not commit or publish. Reply per lesson: each blocking finding and what you did, the polish you applied or skipped,
the attempt that passed, guide warnings left, and any loop.js change you need.
