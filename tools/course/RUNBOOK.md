# Building a ready-made course, with care

A ready-made course on a shelf (docs/shelves-*.json) is built here, in Claude Code, with the app's
own prompts, validators and self-tests, then written to the live db so it shows "Ready to browse".
Dan (10 Oct): "Every single individual lesson needs to be crafted with love, thought and care. No
expense spared: these lessons are going to remain with me forever." So every step below takes the
time the page never has: more than one draft, a critic, a fresh fact-check, a built and tested
interactive that someone has actually looked at.

Work in `/home/user/Study-App`. The build folder is `build/<shelf>/<course>/` (`$D` below; ignored
by git until the course is copied into `docs/courses/`). Commands are run from the repo root.

Lessons are built by one workflow per batch: per lesson a build, a fresh fact-check, one combined
teaching-and-motion review, a fix and (unless only polish was found) an independent confirm. Each
stage's model and effort is set in CLAUDE.md ("Building ready-made courses"), as Dan approved on
11 Oct; report each batch's token cost to him.

## The two hats
- **Model hat** (writing a reply): you are the in-page model. Answer the prompt text you were given,
  in exactly the format it demands (JSON only / HTML body only), obeying every rule in it. Take
  the time to do it well: this is a pre-built lesson, not a five-second reply.
- **Operator hat**: run the commands, read the validator's output, look at the screenshots, fix.

## Files (per course, per idea `I` = i1, i2, …)
```
$D/intake.json              Dan's answers to the intake (what he wants the course for)
$D/plan.prompt.txt          the app's plan prompt; $D/topic.json the plan + query, level, mode, intake
$D/research.prompt.txt      the app's research prompt; $D/tools/NN-*.json every tool call; $D/research.json kept sources
$D/I.lesson.prompt.txt      the write-lesson prompt (with --prior: the earlier lessons)
$D/I.lesson.draft1.txt …    drafts (JSON); $D/I.critique.json the critic's findings
$D/I.lesson.json            the validated written lesson (the last draft that passed)
$D/I.lesson.final.json      finalised (assemble.mjs finalise): what the app fact-checks and saves
$D/I.verify.prompt.txt      the fact-check prompt; $D/I.verify.reply.txt its reply
$D/I.lesson.verified.json   the lesson with the fact-check's fixes applied; $D/I.verify.result.json {status, applied, notes}
$D/I.build.prompt.txt       the build prompt; $D/I.bodyN.html each attempt as replied; $D/I.bodyN.x.html extracted
$D/I.aN-report.json + PNGs  render.mjs self-test and screenshots per attempt; $D/I.aN.verdict.json the builder's verdict
$D/I.body.final.html        the body that passed; $D/I.verdict.final.json its verdict; $D/I.attempts.txt how many attempts
$D/I.review.json            the reader's review of the whole lesson (text + screenshots)
$D/out/                     assemble.mjs docs: the db documents and manifest.json
$D/tid.txt                  the topic id, made once
$D/case.json                a refresher course's case file (section 8): givens, assumptions, figures by lesson
```

## 0. The course brief (before anything is planned or built)
Dan set this process (10 Oct). Answer it in a short brief, saved as `$D/brief.md`, and agree it
with him before planning. It is cheap; building the wrong course is not.

1. **What is the overall topic?** One paragraph: what it covers and where its edges are.
2. **What is actually useful to teach?** The skills Dan will use at work and in life, in the order
   they build on each other. Concepts only where a skill needs them, folded into the first lesson.
   (Fractions: what a fraction is, equivalents, simplifying, comparing, adding and taking away,
   mixed numbers, multiplying, dividing.)
3. **Can it be taught mostly visually, through interaction?** This sets the lesson format and how
   much writing there is.
   - **Yes** (most maths, logic, data): steps lessons (`format: 'steps'`). Each lesson is one
     sequence of SHOW screens (one to three plain sentences and a picture that demonstrates, often
     animated) and DO screens (a puzzle with Check, a one-line hint when wrong, Why?, Continue),
     alternating so he is shown and then does it, ending with two or three mixed puzzles. About 12
     screens. Minimal writing: short whole sentences, no colons chaining clauses.
     Every lesson of such a course must carry `format: 'steps'`: without it the app plays the lesson as
     a long reading lesson (Trigonometry 3-8 and Linear systems 5-6 shipped that way until 18 Oct).
     `assemble.mjs docs` refuses a lesson with a still guide but no steps format, and a course that mixes
     the two. Every steps lesson is also read through, as stills with its words (section 6b), so its
     STEPS entries must read as plain sense off the screen: a SHOW step whose words ask him to act
     ("Drag…", "Tap a row…") gets `read`, saying what its finished picture shows; a DO step's `read`
     only restates its question, never the answer; a step whose picture needs his moves gets `still`
     (`{control: value}` or a function that sets the state its sentence ends on), or `still: false`.
     Keep a picture's own pieces (cards, tiles) out of `K.button`: kit buttons are controls and are
     left out of the still. Details: `app/kit/REFRESHER.md`, STEPS entries.
   - **Partly** (calculus, probability, vectors): steps lessons whose SHOW screens carry a little
     more explanation, up to a short paragraph: at most about 90 words a screen (Dan, 21 Oct, on
     Motors lesson 1's 120 to 240-word screens: "a bit too much text after the diagrams").
   - **No** (how things work, science mechanisms, history, AI): reading lessons with a mechanism
     interactive, written as long as the idea needs and no longer.
   Pictures: anything part-of-a-whole is a shape cut into equal parts with the parts shaded, as
   Brilliant draws it, with a number line beside it only where position is the point.
4. **What else (Claude's additions):**
   - **Benchmark.** Look up Brilliant's course on the topic (its levels and lesson order) and any
     other strong course; follow the progression and add what it lacks that Dan needs (Brilliant's
     Fractions has no dividing).
   - **Starting point.** What Dan already knows, from his trade and earlier courses, so nothing is
     taught twice; examples from the job where they fit naturally, never forced.
   - **His aim.** Dan is preparing to go back to college for marine engineering (an HNC/HND route:
     engineering maths, applied mechanics, applied heat, electro-technology). Within each course,
     weight the skills that course will need (rearranging formulas, powers of ten, graphs) and draw
     examples from engines, ships and electrics where they fit.

Course order (Dan, 10 Oct): follow the shelf's order, folder by folder, because it builds the maths
step by step (algebra before calculus). After Fractions comes Negative numbers.
   - **The mistakes to catch.** The common misconceptions for each skill, each one caught by at
     least one DO screen with its own hint.
   - **Where it is used.** One real use per skill, which the examples draw on.
   - **Size and cost.** Lessons, screens per lesson and a rough token estimate, agreed first.
   - **Pilot first.** Build lesson 1, Dan tries it on his phone, then build the rest.

`tools/course/patch_text.py` cuts a built reading lesson's words without touching its interactive.

## 1. Plan (once per course)
```
node tools/eval/prompts.mjs plan-topic --query "<course title>" --level some --mode read --intake $D/intake.json > $D/plan.prompt.txt
node tools/eval/validate.mjs plan $D/plan.reply.txt
```
Several candidate plans, judged, refined; the final one validated and saved as `$D/topic.json` with
`"query"`, `"level"`, `"mode"` and `"intake"` added, as the app stores them.

## 2. Research (once per course)
```
node tools/eval/prompts.mjs research --topic $D/topic.json > $D/research.prompt.txt
node tools/eval/sources.mjs --reply $D/research.reply.txt --tools $D/tools --topic $D/topic.json --out $D/research.json
```
Every tool call saved verbatim as `$D/tools/NN-<tool>.json` = `{"tool", "input", "output"}`; every
quote copied word for word from a tool result; sources.mjs keeps only sources the tools returned
with their quote on the page. Aim for 10-14 kept sources and notes for every idea.
`research.json` is generated: a later source or note goes at the end of `research.reply.txt` and
sources.mjs is run again, never into `research.json` by hand. (24 Oct: lesson 10's top-up rebuilt
research.json and dropped the 11 A4 sources added there by hand on 20 Oct; they were restored.)
The same holds for a course's `case.json` when a `case.make.py` builds it.

The researcher never retypes a result into a file (Percentages lost every source that way, 11 Oct).
Its prompt carries a unique marker line, and the tool files are harvested from its own transcript:
```
node tools/course/harvest.mjs --marker "RESEARCH-RUN <course>-<date>" --out $D/tools   # or --agent <id>
```
It copies each Parallel Search call and the connector's payload exactly, numbers on from the files
already there and skips results it already has, so it can be re-run after more searches. The
researcher runs it and then sources.mjs itself, and fixes every dropped source before it finishes.

**Dan's own course materials** (a refresher course: his slides, flowchart, formula sheet, learner
pack, project guide, drawings, practice papers) are sources too. Before any search, turn every
material into tool files, one per page, in the same `tools/` folder:
```
node tools/course/material.mjs --file <dir>/source/<file>.pdf --title "<title as Dan knows it>" --slug <short-name> --out $D/tools
node tools/eval/sources.mjs --show $D/tools/material-<slug>-p016.json      # read a page as the checker holds it
```
(a .pptx is read from its PDF in `pptx-pdf/`; `empty` lists pages with no words, which cannot be
quoted). A source from one has the page's locator as its url, `"url": "material:<slug>#p16"`, its
title ("EAL Level 4 Design and Verification: course slides") and a quote copied from that page's
text; sources.mjs keeps it only when the quote is on that very page. Quote the materials for
everything the course states from them, and search the web only for what they lack (the delta
rule, line current = √3 × phase current, is in none of them), still with a quote. Lessons cite a
material with `[^n]` like any source and name it in words ("your course slides, p.16"); the app
shows it as its title and "Your course materials, p.16", never as a link.

**Scanned materials** (his BS 7671 and On-Site Guide pages, the C&G papers) are read by OCR
(`input.method: "ocr"`; the page number is the book's own), and OCR misreads digits in faint table
rows. Before quoting a figure from such a page, look at its page image (`input.image`, Read tool)
and confirm every digit. Where the OCR line you need is garbled, correct that line in the tool file's
`output` from the image, and add it to `input.corrected` (`[{"line": "<corrected text>", "by": "<stage>"}]`),
so the quote is on the page and the change is on record. Correct only what the image shows. BS 7671
and the OSG are copyright: quote the one value or rule a lesson needs, never a table.

A course brief's research works the same way: notes plus a `quotes.json` list of
`{section, claim, title, url, quote}`, harvested into `docs/courses/<shelf>/<course>/tools/` and
checked with `node tools/eval/sources.mjs --quotes <dir>/quotes.json --tools <dir>/tools` until
it reports `failed: 0`. The build's research can start from those tool files.

## 3. Write each lesson (in order: i1 first, each later one with --prior)
**How it reads (Dan, 20 Oct).** Teach in your own words, as a good instructor talks to a qualified
electrician. Never tell him where something comes from in the sentence (no "your slides say", "(p.16)",
"pack p.4", "one forum contributor"): the sources are fact-checked behind the scenes, and a footnote
goes only on a figure or rule he would look up on a job, never more than one in a sentence. One idea
per sentence, mostly under 20 words, active voice, no semicolon chains or bracketed asides, and
never talk about "the course" ("the course's reasoning"): state an assumption once, plainly, then use
it. A practice value is still named as one, simply. A refresher's Section B points and Keep this card
read the same way: their `cite` fields stay as data, and the words do not mention sources.

```
node tools/eval/prompts.mjs write-lesson --topic $D/topic.json --idea I --research $D/research.json --prior $D/i1.lesson.final.json,$D/i2.lesson.final.json > $D/I.lesson.prompt.txt
node tools/eval/validate.mjs lesson $D/I.lesson.draftN.txt --iid I --sources $D/research.json --topic $D/topic.json
node tools/course/assemble.mjs finalise --dir $D --idea I
```
Craft rules, on top of the prompt's own:
- Draft, then critique, then rewrite. The critic reads the draft against the seven faults the eval
  panel found in nearly every generated lesson: the explanation skipping the causal step; false
  absolutes ("always", "never", "the only"); an interactive brief that shows only the effect, not
  the cause; checks that test recall (not in read mode); thin or decorative research; unreadable
  labels; and text that talks about the idea instead of teaching it. Also against the lesson
  template the research report recommends (docs/research/how-to-teach-pre-built-courses.md,
  "Recommended shape"): the idea named in one line up front; the rule stated in words; one fully
  worked example with real numbers computed from the rule; the common misconception shown failing;
  the analogy from Dan's trade with where it breaks; "Put it into practice" with steps, a rule of
  thumb, a worked example and the mistakes; a recap he could say back.
- Plain, warm British English. No word limits, but no padding: as long as Dan needs to understand
  it, and no longer. Jargon only once earned, always explained. Key terms marked [[like this]] once.
- Nothing invented: every number is a control, computed from a shown rule, or cited; every claim
  that needs a source has one ([^n]). Unsourced content is said to be unsourced.
- Dan is an electrician: build on volts, amps, cable sizes, loads, ratios on a drawing by name;
  never teach him his own trade.

## 4. Fact-check each lesson (a fresh reader, never the writer)
A figure quoted from a scanned material page (`input.method: "ocr"`) is checked against its page
image (`input.image`), not only its text.
```
node tools/eval/prompts.mjs verify-lesson --topic $D/topic.json --idea I --lesson $D/I.lesson.final.json --research $D/research.json > $D/I.verify.prompt.txt
node tools/eval/validate.mjs verify $D/I.verify.reply.txt --lesson $D/I.lesson.final.json --out $D/I.lesson.verified.json
```
Save the printed `applied` and `notes` as `$D/I.verify.result.json` = `{"status": "done", "applied": [...], "notes": [...]}`.
A finalised or verified lesson is checked with `validate.mjs lesson $D/I.lesson.verified.json --iid I
--sources $D/research.json --topic $D/topic.json --final`: its sources are renumbered in citation
order, so without `--final` every source "differs". Sources stay numbered 1..n with no gaps; a
source added later goes at the end of `research.json` (never renumber what other lessons cite).
If hard problems remain after one repair, copy the final lesson to the verified file and record
`{"status": "failed", "applied": [], "notes": []}`, as the app would.

With lesson i1's fact-check, the same fresh reader also checks the course's hook and In one breath
(`$D/topic.json`) against `$D/research.json` and the lesson, and saves `$D/overview.check.json` =
`{"status": "done", "by": "<who>", "at": "<date>", "notes": ["..."]}` (`"failed"`, with what was
wrong, if anything was). assemble then stamps the topic `overviewChecked`, and the topic page says
the overview was checked instead of calling it Claude's unchecked overview.

## 5. Build and test each interactive
```
node tools/eval/prompts.mjs build-interactive --topic $D/topic.json --idea I --lesson $D/I.lesson.verified.json --typed > $D/I.build.prompt.txt
# model hat: answer it as $D/I.body1.html, then one command per attempt:
node tools/course/attempt.mjs --dir $D --idea I --attempt N
```
`attempt.mjs` (13 Oct) does the whole check in one turn: extracts the body (`I.bodyN.x.html`),
self-tests and screenshots it (`I.aN-*.png`, `I.aN-report.json`), adds the app's own checks
(`I.aN.verdict.json`), films every step's motion (`I.aN.film-s<K>.png`, one contact sheet per step)
and, when it fails, writes `I.aN.report-only.json` and the repair prompt `I.repairN.prompt.txt`.
The repair prompt does not quote the body back (you wrote it a moment ago and still have it;
`--with-body` if you need it). Answer the repair prompt (model hat) as `I.bodyN+1.html` and run the
command again with the next attempt number. Its summary's `lookAt` list is the pictures to read,
once each: the moved and end states at 360 light, dark moved, the laptop end state and one contact
sheet per step that moves. Read nothing else (CLAUDE.md: one contact sheet per check, not single
frames); the builder who read 18 pictures and ran 48 commands for a two-attempt build cost more
than the attempts did. The old separate commands (render.mjs, prompts.mjs verdict and
repair-interactive, filmstrip.mjs) still exist for a single step.
At most three attempts (Dan, 12 Oct): a body that
fails three times has the wrong brief, not bad luck, and each further try costs about as much as a
whole research stage. Stop, say in one sentence what keeps going wrong, fix the lesson's
`interactive.brief` (step 3) when that is the cause, and start the count again from the new brief;
`attempts.txt` then records both counts ("3 + 2") on its first line; notes go in `I.build.log.md`,
never under the count (assemble reads the first line).
What the `lookAt` pictures must show: the opening state alive and showing the thing to be moved;
the moved state showing the cause and the effect; sentences and labels reading right at the
extremes; nothing clipped, overlapping or too small on a phone; each filmed step settling without
anything popping in. Rows of three or more readouts or buttons must be free to wrap at 360 px
(`repeat(auto-fit, minmax(6rem, 1fr))`): the kit sizes each readout tile, so a forced single row
splits words like "stopped" or "satisfactory" mid-word. Two builds (subsea i3, Motors i2, 21 Oct)
spent all three attempts on this; a brief never asks for "one row". Anything wrong is a problem for one more repair, written into a report-only
JSON by hand (`{"ok": false, "errors": ["what is wrong, in one sentence"], "sweep": {"ok": false, "problems": []}}`)
and turned into a prompt with `prompts.mjs repair-interactive --typed --no-body`.

**Typed answers** (Dan, 28 Oct: he works every puzzle on paper, then types it). `--typed` puts
app/kit/TYPED.md in the build and repair prompts: a puzzle whose answer is a figure is a K.answer
field, its wrong options become slips with hints; options stay for words, directions, expressions,
orders, or where choosing is the skill. The app then asks the same figures in the lesson's problem set.
When it passes: copy the body to `$D/I.body.final.html`, the verdict to `$D/I.verdict.final.json`,
and write the attempt count to `$D/I.attempts.txt`. The reviewer (section 6) reads that attempt's
pictures and contact sheets; it does not film again.

## 6. Read it as Dan would
A reader who wrote none of it reads `$D/I.lesson.verified.json` with the passing attempt's pictures
(its `lookAt` set: the moved and end states, dark, the laptop end state, and that attempt's
`I.aN.film-s<K>.png` contact sheets for the steps that move; never single frames, never a fresh
film) and
scores the lesson 1-5 on: the idea lands (he could say it back); the why is complete (no skipped
step); the interactive shows the cause; the trade comparison is honest (its "breaks" is true);
nothing invented or absolute; it reads as a pleasure; it is broken down the way CLAUDE.md's "How to
explain" says (Dan, 7 Dec: one idea a screen, a new idea as an everyday question, the rule stated
plainly with no detour, worked examples as numbered steps with the expression written again after
each, tied to what he knows). Below 4 on any count, one more rewrite
round (steps 3-5 for what changed). Saved as `$D/I.review.json`.

## 6b. The dossier's still guide (steps lessons)
```
node tools/course/guide.mjs --dir $D            # writes $D/iN.guide.json for every built lesson
```
Each demonstration's finished picture and sentence, and each puzzle as a worked example (its
question, its choices, the answer with its unit, why); assemble writes them as
`topics/{tid}/guide/{iid}`, and the read-through (`#/t/:tid/:iid/read`) and the Book draw them.
Re-run it whenever a lesson body changes. A step drawn in HTML (a panel, worked lines, a Section A
scenario) is kept as still HTML, finished (every "Show…" pressed, the puzzle answered right, the
step's `still` applied) without its controls, its choices or quiz-only words, laid out at 328 px
(a 360 px phone's column) and measured (`h`); the app draws it in a frame that runs no script and
scales it like a picture. The guide holds the lesson's styles once (`style`). Its summary line
prints how many and how many bytes; the doc must stay under 250 KB.
**Read every warning it prints** and fix the lesson, not the guide: "gives the answer" (a DO step's
`read`), "empty box" and "choices nobody chose" (give the step a `still`), "quiz-only words left
out" (give the step a `read`), "do not read as words" (markup, ids or code in a page). Then look
at the read-through at 360 px, one contact sheet, as Dan would: every picture shows something, no
sentence asks him to tap or drag, no example lacks its question (section 8, STEPS entries).

## 7. Assemble, write to the db, mark the shelf
```
node tools/course/assemble.mjs docs --dir $D
```
Writes `$D/out/` and `manifest.json`. Then, in the Claude Code session, one ArtifactData batch to
the live artifact (docs/DEPLOY.md has its URL): a `set` per manifest entry (`file_path` = its file;
no `if_version`: they are new documents). Then read `shelves/<sid>`, set the course's `tid` in its
JSON (docs/shelves-<sid>.json too), and `set` it back with `if_version`. If the shelf, the
course's folder or the course itself is marked `hidden: true`, remove that flag in the same write,
or Dan cannot see the course (the Science shelf was hidden on 27 Oct and hid Scientific thinking). Finally copy `$D` (without
`tools/` and the PNGs) into `docs/courses/<shelf>/<course>/` and commit.

A course built straight from Dan's own learning material (his course files, notes or documents, not
a researched topic) goes on the Supplied Material Courses shelf (Dan, 6 Dec): `shelves/supplied`,
docs/shelves-supplied.json, with `{"shelf": "supplied", ...}` in `$D/shelf.json` so the topic's
`readyMade` names it. Design and verification, HV Subsea Cable Testing and Motors moved there from
Electrical on 6 Dec; their files stay under docs/courses/electrical/.

## 8. Refresher lessons (a course Dan has done before: Design and verification)
The design is `docs/courses/<shelf>/<course>/format/refresher.md`; it changes what a lesson holds,
not the stages above. Each lesson is still a steps lesson (`format: 'steps'`, read mode), built and
reviewed as in sections 3 to 6, with four pieces the app plays (`app/kit/REFRESHER.md`, which
`prompts.mjs build-interactive` adds to the build prompt by itself for these lessons).

**The case file, once per course: `$D/case.json`** `{title, scenario: {title, text, source},
givens: [{id, label, value, unit, text, cite}], assumptions: [{id, text}], figures: [{id, lesson,
part, label, value, unit, text, work}]}`. Every given is cited to his materials; the course's own
assumptions say so; every worked figure names the lesson that works it out and, for a Section A
part, its part ("1b"), printed as `text` ("13.33 A"). A page names figures by id (`K.figure`,
`K.carried`), never retypes them. `node tools/eval/validate.mjs case $D/case.json`.

**Sources**: his materials first (section 2: `material.mjs` over every file in `source/`, cited by
page), the web only for what they lack; the fact-checker reads a cited page with `sources.mjs --show`.

**The lesson JSON adds two fields**, written with the lesson and fact-checked with it (the check
may fix their words, never a citation):
- `written: {b1: {q, points: [{text, cite}], need, model}}`: each Section B question, three to
  five points taken from his slides, sheet, pack or guide, or a researched quote, each with where it
  comes from ("Slides p.18"); `need` says how many make a full answer ("any three"); the model
  answer is written from the points.
- `summary: {title, for, rule, traps: [{text, cite}], where, figures: ['1a', '1b']}`: the Keep this
  card. `rule` is one formula a line, a blank line, then the notes; every trap cited; figures by
  case-file id.
Validate with `--case $D/case.json` added to `validate.mjs lesson`: a point or trap without its
citation is a hard problem.

**Screens, in order** (refresher.md section 2 is lesson 1's): the recall opener, "Do you still
have it?", a choice whose wrong options are the usual slips, each with its own feedback; right
gives "Still there", the working, and two buttons, **Refresh the why** (on to step 2) and **Skip to
the practice** (straight to the first Section A step); wrong names the slip and carries on. What it
is for, and what goes wrong if it is skipped. The why, with its interactive. A check. The worked
example from his slides, line by line, noting where a slide's figure is cut short. **Section A**:
each part a step with `K.scenario`, `K.carried({parts})` for the earlier parts (always at the course's
figures; a part missed on this page says it is carried forward), the part's question in C&G words
("Determine…") and `K.answer({id: '<part>', unit, answer, accept, slips})`: two wrong tries, then the
working and `reveal()`. **Section B**: `K.written({id: 'b1'})`; Continue once `answered()`. One
changed-numbers item (a typed answer). **Keep this**: `K.summary()`, then Finish (`K.complete()`).
STEPS entries name these for the Book: `want` on a typed step, `{kind: 'written', written: 'b1'}`,
`{kind: 'summary'}`. Give a SHOW step whose words ask him to do something ("Work each step yourself
first…") a `read` sentence for the read-through and the Book, saying what its finished picture
shows; a DO step keeps its task as the question (a `read` there restates the question, never the
answer). Give a step whose picture needs his moves a `still` (`app/kit/REFRESHER.md`, STEPS
entries): Dan read lesson 2's phase cards as empty lanes under "Drag a card…" (20 Oct). No timers,
marks or grades anywhere.

**Numbers**: each line is worked from the rounded figures shown before it (2 places unless the
material shows more), so the answer is the printed figure; the figure from unrounded working goes in
`accept`. Put both in a `K.check`, with the rule.

**Build, guide, assemble**: `attempt.mjs` gives the page `$D/case.json` and the lesson's
`written` and `summary` (as the app does), and fails a typed answer the self-test refuses (its own
figure, an accepted one, a slip that is too close, a near miss let through). `guide.mjs` writes the
summary card as the guide's first page (the Book's chapter opens on it) and each written question
as an example with its model answer. `assemble.mjs docs` checks the case file and writes it as
`topics/{tid}/case/file`, keeps `written` and `summary` in the lesson doc, and refuses a lesson whose
typed answers the passing verdict did not self-test, whose written questions are not on the page,
or whose guide does not open on its summary.
