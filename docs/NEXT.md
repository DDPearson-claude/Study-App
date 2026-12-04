# Next version: what is left

Release 49 (published 4 Dec 2026) is the live app: the Problem generator with its Ready for calculus set (below), the Library home, the
puzzle box hidden (U.flags.puzzleBox, since 25 Oct), the read-through fixes of release 46 (a part's
tag kept in one piece, a unit not said twice, long answers inside their border), and the quick wins
of release 45 from the audit of 13 Nov
(docs/review/audit-2026-11-13.md, which lists what is still open: a steps lesson resuming at its
step, a list of courses in progress, the laptop layouts, whether spaced review stays off, and the
content decisions). The notes below this line are older; where they say "not yet published",
it has been.

Release 49 (published 4 Dec 2026, version 49): the Problem generator's second set, Ready for calculus, five
topics drawn from its skills (Dan, 4 Dec: "build it with five topics"), and eight new skills: writing as
a power of x, expanding brackets (with (x + h)² and (x + h)³ − x³), taking out a common factor,
factorising quadratics, working out f(a), the slope between two close points, sine and cosine of
any angle, and reading a wave. Algebra answers are typed as algebra and read by the app's own code.
Not built: factorising quadratics whose x² has a number in front (2x² + 7x + 3), left for a later batch.

Release 48 (published 4 Dec 2026, version 48): the Problem generator takes tick boxes, topics and their skills, and mixes
problems from everything ticked (Dan, 4 Dec).

The Problem generator (release 47, 3 Dec 2026; docs/ARCHITECTURE.md section 9) has its first batch of
45 skills: maths and electrical principles. Still to add in later batches, each as generators in
56-drill.js with a second sum in tests/drill.test.mjs: engineering science (mechanics, energy, heat,
fluids, materials), logarithms and exponentials, areas and volumes, statistics, and the remaining
electrical courses (capacitors and time constants, batteries, machines). Only skills whose answer is
a figure. Not built, and Dan has not asked: keeping a record of each skill across sittings.

Reading drawings and schematics (Engineering science shelf, nine lessons, live 13 Nov 2026,
docs/courses/engineering/reading-drawings) has two points left open in lesson 7, both waiting on web
access, which was down when the course was finished. One: the lesson draws one valve symbol for
every valve and teaches that the tag or legend says which kind it is; the separate symbols for gate,
globe, ball and butterfly valves are not drawn anywhere in the course, though the scope asked for
them. Add a screen of them once a public source for each symbol is held. Two: the piping symbols
(non-return valve, strainer, heat exchanger, three-way valve with its actuator, instrument circle)
are common forms drawn from memory and are not yet checked against two makers' public symbol sheets
(i7.build.log.md lists them). The projection symbol in lesson 8 was redrawn on 13 Nov with the
cone's narrow end on the left, as sheets print it; ISO 5456-2 itself is not held.

Version 8 (published 6 Oct 2026, commit 1a777ee) shipped: the course dossier (field-journal
Library, chapters bound as ideas finish, kept on delete, save a copy), the fact-check step
(verify-lesson), quiz mode on target checks, the "Try this" lede, the run-2 panel's prompt
changes (de-overfit, research routing), the kit audit (sandbox heartbeat, legibility, K.drag,
a hands-on mechanism exemplar, history timelines) and the v8 lesson-screen and views fixes.

Version 9 (published 7 Oct 2026, commit e935fae): "Just teach me" courses, the intake questions,
"Put it into practice", and dossiers without test questions.
Version 10: course pictures through Dan's Hugging Face connector (Claude MCP, Z-Image Turbo).

The Library home (built 18 Oct 2026, phases 1 to 5 of docs/HANDOFF-build-library-home.md; not yet
published): tabs Library, Today, Book; the home with look-up, the course left open, the puzzle box
and the shelves (planned shelves and courses folded away); a picture on the lesson he is on and
the course's puzzles on its page; Today as the puzzle box with By course and Just these;
#/review?topic=. Learn's screen is unhooked, not deleted (V.learnScreen).

Phase 6, puzzles as review cards (built 20 Oct 2026 on Dan's yes; not yet published): finishing a
ready-made steps lesson by quizzing through it (never by "Just read it through") turns each
worked example of its guide into a `puzzle` card (typed when the answer is a figure, graded to the
course's rounding; picked from the lesson's own options otherwise; the solved picture and the why,
as Claude's note, after the answer) and each Section B question of a refresher lesson into a
`written` card (marked by Claude against its points, Dan's own ticks when Claude cannot be
reached). Lessons quizzed through before get theirs once, at the next open, spread over days
(half the daily limit of new puzzles a day). guide.mjs writes version 2 guides (how each example
is asked: `input`, `options`, `unit`; `written` on a written page; `--answers` adds them to an
existing guide without redrawing it), and assemble.mjs stamps `topic.guideV`. Every course's guide
in docs/courses has been brought to version 2 with `--answers`.

## The Library home: still open
- Phase 6 goes live in two steps, either order: publish the app; and re-run `assemble.mjs docs`
  for every built course and write its guide docs and topic doc (the topic doc now carries
  `guideV: 2`). Until a course's topic doc says `guideV: 2`, the app makes none of its puzzles
  (old guides cannot say how an example is asked) and the backfill reads none of its guides; a
  lesson quizzed in the meantime gets its written questions only, and the rest once guideV lands.
- Puzzle pictures are the guide's solved state, so they show only with the answer. A task that
  needs its picture to be answered ("What is this triangle's area?") is answered from its words
  alone; a version 3 guide could keep the unsolved picture for such examples (guides are near the
  250 KB limit, so only where the task needs it).
- Examples answered by dragging or colouring (no `input`) make no puzzle. (Complex numbers 2-8
  carry their answers since 13 Nov: guide.mjs reads an answer given as an option's index.)
- Deleting Learn's unhooked code (the ask box, intake, planning states, the welcome) and its
  CSS waits for Dan to confirm (docs/HANDOFF-redesign.md section 4).
- Look-up reads up to twelve lesson docs per search to say "ready to browse" or "coming soon". If
  that is slow, assemble.mjs could add `lessons: [{id, title, oneLine, live}]` to each shelf course.
- Today no longer shows "About n minutes" for the batch.

## Measure first
1. Eval round 3 with the three-judge panel on fresh topics with live research (tools/eval/
   RUNNER.md, now with the verify-lesson step a2). Compare with run 2's overall 3.13; the two
   fresh-topic mini-evals scored about 4 (seasons) and 3-4 (Roman Republic).

## Known small issues (release check and checkers)
2. Dossier: on a laptop a lone shelf book's caption sits at the far left; the answer loop in
   Field tests can cross the last letter of a long answer; at XL the "Chapter complete" stamp
   touches the key term; the bibliography's page-turn label wraps mid-word on a phone.
3. Review target card: after a wrong Check the readout still shows "?" while the hint gives the
   reading.
4. Today's Light day offers "Just 5 cards" when only 4 are due.
5. Learn it again across devices: a screen following another device's newer request has no
   timeout if that device never writes; a back-forward-cache tab copy's in-flight job keeps the
   old holder.
6. Learn/Today opened during a real outage: Learn's progress read is not retried after recovery;
   Today has no calm reconnecting state; a refused topic read says "Saving is not allowed".
7. Ask Claude: an intro line followed directly by a list (no blank line) renders as one
   paragraph with dashes.
8. Prompt craft: the write-lesson rules are about a third longer than before the panel; trim
   further once eval round 3 shows which rules earn their place.
9. Course pictures: the 'making' claim is a fresh read then a set, not an atomic lock (db
   `acquire`); two devices that take the same new course in the same second can each draw it
   (the later picture wins). Rare, and costs one extra picture.
10. Course pictures in the live viewer: confirm on Dan's phone that the data-URL pictures show
    inside the covers (the artifact's image policy was not testable here; the drawn cover stays
    underneath if they do not).

## Saturday (Dan's credits reset): build every ready-made Maths course
Dan: "Generate absolutely every single one of these as an entire course I can actively browse at
my leisure, fully built end to end as an off-the-shelf course." The shelf is the db doc
shelves/maths (docs/shelves-maths.json): 7 folders, 58 courses, each with a title and a one-line
blurb. The first version (7 Oct) had 6 folders and 39 courses; later that day Dan asked for every
Brilliant course to be listed, so the shelf gained Brilliant's remaining maths courses, an Everyday
maths folder, and three more shelves alongside it: shelves/science (docs/shelves-science.json),
shelves/computer-science (docs/shelves-computer-science.json) and shelves/data-analysis
(docs/shelves-data-analysis.json). Each course's `from` field names the Brilliant course it mirrors
and says "(retired)" when Brilliant no longer offers it. Dan decides which of these to build and
when; the Saturday order below is for the Maths shelf. For each course: plan it, research it, write and build every lesson
(the v12 rules: overall explanation, the key concept, the interactive, what cements it, a recap;
no word limits; his background as an electrician), save the topic and its lessons to the db as
'ready' (mode 'read' unless he says otherwise), then set that course's `tid` in shelves/maths so
it shows "Ready to browse". Order: folder by folder, as listed.

## Research (8 Oct): how to teach the pre-built courses
Dan: the off-the-shelf courses need not follow the organic lesson flow. Research only, no course
writing yet: how Brilliant structures and teaches a lesson; what the learning science says about
ordering explanation, examples, interactives, practice and review for adult self-study on a phone;
how Khan Academy, Math Academy, Duolingo, the Open University and MOOCs structure courses;
Gagne, Merrill, 4C/ID, Rosenshine and UK electrical training; and the app's own current flow and
limits, for contrast. Done 8 Oct: the report is docs/research/how-to-teach-pre-built-courses.md
(its notes in docs/research/pre-built-courses-notes/). Its recommendation, for Dan to accept or
change: levelled courses of short explain-first lessons (orient, one skippable prediction, named
rule with a worked example, a goal-wrapped interactive, faded practice feeding review, say it back,
recap), with a mixed closed-book Level Review after every 4-8 lessons. Nothing is built from it yet.

## Built (10 Oct): Fractions, the first ready-made course
shelves/maths course `fractions` -> topic `fractions-2c5b7`: 8 lessons, each fact-checked, each with a
tested interactive, mode read. Built with tools/course/RUNBOOK.md and tools/course/assemble.mjs; the
course files are in docs/courses/maths/fractions/. Two decisions from Dan that bind every later course:
the main picture of a fraction (and of any part-of-a-whole idea) is a shape cut into equal parts with
the parts shaded, as Brilliant draws it, with a number line beside it only where position is the
point; and the lean pipeline (one writer who drafts, critiques and rewrites, one fresh fact-checker,
one builder with three attempts) is the standard, about 2.2M tokens for the eight lessons. Then (10 Oct) Dan:
"far far far too much writing": every lesson cut to the minimal level (explanation 50-90 words,
practice at most 60, panel at most 35), interactives unchanged; the long versions are kept as
iN.lesson.verified.long.json. Each course now picks a writing level first (RUNBOOK section 0).

### Fractions v2 (10 Oct, evening)
Dan asked for the course to be rebuilt around what he will use: docs/courses/maths/fractions/brief.md
(8 skills-first lessons, every one a steps lesson). Live in the db: the new plan (topic version 2,
research topic and i1-i8 version 2), lesson i1 (version 7) and i2 (version 3); lessons i3-i8 were
deleted, so the app shows them as Coming soon and never writes them itself (readyMade). Build each
of i3-i8 with one builder agent modelled on i1/i2, run `assemble.mjs docs --partial`, then batch-set
the new lesson (no if_version: it is a create) plus anything else changed, pinned to the versions above.

### Release (10 Oct, night): D4, Claude's notes, soft motion, Fractions lessons 1-3
Published as version 17 of the live artifact. Live db: lessons i1 (version 8), i2 (version 4) and
i3 (version 1); the topic and research docs are unchanged (topic version 2, research version 2).
Lessons i4-i8 are still to build (Coming soon). The field-guide dossier (design 3) is being built in
the worktree /home/user/wt-dossier on branch dossier-field-guide and is not in this release.

### Overnight release (11 Oct, early hours): the field-guide dossier, Fractions complete
App version 18 (version id 1791677063-21bb; the previous one, 1791666730-ad04, is the evening
release to roll back to): the field-guide dossier merged from branch dossier-field-guide, and the
kit's animations resume after the page is hidden. Live db: Fractions lessons i1 (version 8), i2
(4), i3 (1), i4-i8 (1 each), all eight built, fact-checked, reviewed, fixed and confirmed, and all
eight self-test ok against the released code. Plans for Dan's review: docs/courses/maths/
negative-numbers/brief.md and docs/plans/foundational-maths-roadmap.md (measured costs: lean about
275k a lesson, full process about 1.65M a lesson).
