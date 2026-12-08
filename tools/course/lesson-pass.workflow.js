export const meta = {
  name: 'lesson-pass',
  description: 'Bring built steps lessons up to "How to explain" with the shortcuts, then an independent review of every screen and its finished picture, fix, confirm',
  phases: [
    { title: 'Rewrite', detail: 'per lesson, when asked: every screen the How to explain way, with the shortcuts and every step written out; re-test (Opus, high)' },
    { title: 'Review', detail: 'per lesson: a fresh reader checks every screen, hint, worked answer and finished picture (Opus, xhigh)' },
    { title: 'Fix', detail: 'per lesson: fix everything the review found; re-test (Opus, high)' },
    { title: 'Confirm', detail: 'per lesson: each point fixed, answers kept, pictures clean (Sonnet, medium)' },
    { title: 'Fix again', detail: 'only where Confirm left points open (Opus, high)' },
    { title: 'Sheet', detail: 'the formula sheet fact-checked (Opus, high)' },
  ],
}
// The lesson pass (Dan, 7 Dec: "Make sure ME180 is perfect then move onto the electrical section").
// One pipeline per lesson: an optional rewrite (the explain and shortcut passes in one, for a course
// that has had neither), then a review by a reader who did not write it, who reads the lesson's
// export and looks at every finished screen (tools/course/endsheet.py), then a fix, a confirm and,
// if needed, a second fix. CLAUDE.md's models and efforts: Build/Fix Opus high, Review Opus xhigh,
// Confirm Sonnet medium, Fact-check Opus high.
// args: {dir, course, ids, before (each lesson's body before this pass), start (first attempt number),
//   rewrite (bool), attempts ({iN: N}: the passing attempt that matches body.final.html, when there is
//   no rewrite), notes ({iN: text}: points already known), out (a folder for reading copies), sheet (bool)}
const A = args
const D = A.dir
const S = A.start || 70
const OUT = A.out
const ECONOMY = 'Work in few, large turns: batch shell commands into one call where you can, and read only the pictures named here. Every turn re-reads your whole context.'
const PLAIN = 'PLAIN WRITING (Dan, 20 Oct): your own words, as a good instructor would say them; never say where something comes from; one idea per sentence, mostly under 15 words; active voice; no asides in brackets; never talk about the course itself. A SHOW step whose words ask him to act ("Drag", "Turn") gets a read sentence saying what its finished picture shows (RUNBOOK 6b), and no sentence starts "Try it", "Pick" or "Tap" (the guide drops those). A DO step\'s read only restates its question, never the answer.'
const KEEP = `Never change a question's task, its numbers, the answer, accept, the slips' values, the options or the right option. Keep a demonstration screen straight before each question and never show a question's answer before it. Keep every K.check passing and never weaken one; where a check names a step (IX('…')), keep the name, and update a screen-count check only by the screens you add. Each demonstration's dur stays 3 to 4.5 s with every part arriving after 0.35 s and by dur; each question's rdur at most 2.5 s; each vb holds its picture.`
const MODEL = 'THE MODEL TO COPY is build/supplied/me180-prep: in i1.body.final.html the STEPS \'The VIR triangle\', \'Use the triangle\', \'A log is an index\', \'The power rule\' and \'Logs worked to a number\' with their drawings (triangle(), drawTri, drawLogs, drawLogPow, drawLogWork), and in i9.body.final.html \'Two in parallel\', \'Current from the total\' and \'Collect the terms\'. Read them before you change anything; copy triangle() and its .tri and .cover styles when you need a formula triangle.'
const retest = (iid, first, n) => `Re-test: copy the edited body to ${D}/${iid}.body${first}.html and run node tools/course/attempt.mjs --dir ${D} --idea ${iid} --attempt ${first} (then ${first + 1}${n > 2 ? ', then ' + (first + 2) : ''}: at most ${n}; after the last, stop and say what failed). When attempt N passes, copy ${D}/${iid}.body<N>.x.html to ${D}/${iid}.body.final.html and ${D}/${iid}.a<N>.verdict.json to ${D}/${iid}.verdict.final.json, then run python3 tools/course/endsheet.py --dir ${D} --idea ${iid} --attempt <N> --steps <the steps you changed> and read those sheets (they show each finished screen at phone size). Touch no other lesson's files, ${D}/out or ${iid}.attempts.txt.`
const S_ = {
  done: { type: 'object', properties: { ok: { type: 'boolean' }, attempt: { type: 'number' }, changed: { type: 'array', items: { type: 'string' } }, changedSteps: { type: 'array', items: { type: 'number' } }, screens: { type: 'number' }, notDone: { type: 'array', items: { type: 'string' } } }, required: ['ok', 'attempt', 'changed', 'changedSteps', 'screens', 'notDone'] },
  review: { type: 'object', properties: { perfect: { type: 'boolean' }, problems: { type: 'array', items: { type: 'object', properties: { step: { type: 'number' }, screen: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['step', 'screen', 'problem', 'fix'] } }, strengths: { type: 'array', items: { type: 'string' } } }, required: ['perfect', 'problems', 'strengths'] },
  confirmed: { type: 'object', properties: { confirmed: { type: 'boolean' }, answersKept: { type: 'boolean' }, open: { type: 'array', items: { type: 'string' } } }, required: ['confirmed', 'answersKept', 'open'] },
  sheet: { type: 'object', properties: { ok: { type: 'boolean' }, errors: { type: 'array', items: { type: 'object', properties: { section: { type: 'number' }, rule: { type: 'number' }, field: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['section', 'rule', 'field', 'problem', 'fix'] } } }, required: ['ok', 'errors'] },
}
const note = (iid) => (A.notes && A.notes[iid] ? A.notes[iid] : '')
const FAITHFUL = 'FAITHFUL (Product rules): add no fact, figure or claim that the lesson, its sources (the lesson JSON\'s sources) or ' + D + '/research.json do not already support. A shortcut is a way of working, not a new fact. Every number is computed from the lesson\'s constants or the case file, never typed.'
const REFRESHER = A.refresher ? `REFRESHER COURSE (tools/course/RUNBOOK.md section 8, app/kit/REFRESHER.md): keep its pieces exactly in place and order: the recall opener ("Do you still have it?") with its slip feedback and its two buttons, the Section A parts (K.scenario, K.carried, K.answer and their ids), Section B (K.written), the changed-numbers item and Keep this (K.summary, then K.complete()). Name figures by their case-file id (K.figure, K.carried), never retype them, and never change ${D}/case.json. Never narrate where a worked example or a figure comes from ("from your slides", "the slide cuts it short", "p.18"): Dan (20 Oct) wants it explained in your own words. Keep C&G question wording ("Determine…") in Section A tasks.` : ''
const TEXTS = (iid) => `THE LESSON'S OWN TEXTS live in ${D}/${iid}.lesson.verified.json (the file the course is assembled from); copy every field you change into ${D}/${iid}.lesson.final.json too. They must match the screens and read the How to explain way: explain.text (printed in his how-to book and given to Ask Claude: a few numbered parts with plain headings, one idea each, each new idea as an everyday question, each rule in one line, the screens' methods and shortcuts and never a method they replaced, worked examples as numbered steps that write their numbers, on the screens' own numbers; keep a footnote [^n] only on a figure he would look up on a job), analogy.text and breaks (keep if they still fit), practice.text ("Put it into practice": a checklist he would use on the job, a rule of thumb, one worked example with every step's numbers, the common mistakes), interactive.whatAmILookingAt (what the frame is and how it works, then the pictures named by what they show, each with its rule in a clause; no screen numbers or counts), interactive.ignores (true to the pictures), interactive.controls (the step control's max is the number of STEPS minus one) and interactive.numbers (no screen counts or numbers; a renamed symbol renamed; new screens' numbers listed with their kind)${A.refresher ? ', and the Keep this card (summary: rule, traps, where) and each Section B question\'s model answer (written.<id>.model): reword only for plainness, keep every point, trap and cite exactly' : ''}. Then run node tools/course/assemble.mjs check --dir ${D} --idea ${iid}: ok true with nothing in hard.`

const rewrite = (IID) => agent(`LESSON PASS, REWRITE, on lesson ${IID} of "${A.course}" in ${D}. Dan (7 Dec) found a screen "written very poorly and hard to understand" and asked for every lesson to read the way CLAUDE.md's "How to explain" says, with the memory shortcuts he loves ("I love that method its so simple"). CLAUDE.md's "How to explain" section and its "Shortcuts he loves" paragraph are the brief, with his background (an electrician with BS 7671 design and verification; a submariner): read them first, then tools/course/RUNBOOK.md sections 3, 5, 6 and 6b, and ${D}/brief.md for this lesson.
${MODEL}
The screens are the STEPS in ${D}/${IID}.body.final.html (it passes its tests). Do this:
1. Read every screen in order as Dan would. Write ${D}/${IID}.explain.md: each screen, what is wrong (ideas crammed together, a detour, a rule hidden in a proof, a step done off the page, a symbol never read out, too long) and what you will do; then the shortcuts that truly fit this lesson's methods (a formula triangle only for a formula of three single quantities, never one with a product or power in a corner (CLAUDE.md, Dan 8 Dec), SOH CAH TOA, CIVIL, Fleming's hands, product over sum, the prefix ladder, the log laws in one line, add 273, the power triangle, star and delta, transformer ratios, Kirchhoff's two laws) and the screens each goes on. Never force one in.
2. Demonstration (SHOW) screens: one idea per screen; split a crowded screen into two or three, each with its own picture drawn with the lesson's helpers, every number computed from the lesson's constants. A new idea starts as an everyday question, its symbols read out in words. A rule is stated plainly in one line with at most one short sentence of why, then shown at once on the example's own terms. A worked example goes as numbered steps: First / Next / Last in the words, and 1, 2, 3 with a short imperative label in the picture, the whole expression written again after each step, every step writing its numbers (never just naming the step). Where a shortcut fits, teach it where the method is first taught (in the words and, where it helps, a small triangle with the covered letter in the picture) and use it in the worked steps. Tie each step to what he knows. At most about 80 words a screen; "you"; warm and direct; no hedging. Keep each worked example's numbers; change how it is told.
3. Question (DO) screens: rewrite the hint (one or two sentences pointing at the first step, naming the shortcut where one fits) and the why (First / Next / Last, each with its line of working). Slip hints may be reworded, keeping their meaning.
4. ${KEEP}
${REFRESHER}
${FAITHFUL}
5. ${retest(IID, S, 3)}
6. ${TEXTS(IID)}
${note(IID) ? 'Known points to fix too: ' + note(IID) : ''}
${ECONOMY}
Return ok (a passing attempt is now body.final.html), its attempt number, each screen you changed or added (one line each), the step indices you changed, the new screen count and anything not done. ${PLAIN}`,
  { model: 'opus', effort: 'high', phase: 'Rewrite', label: `${IID} rewrite`, schema: S_.done })

const review = (IID, attempt) => agent(`LESSON PASS, REVIEW of lesson ${IID} of "${A.course}" in ${D}. You did not write it. Dan wants it perfect: he should read every screen without stumbling, and every picture should be clean at phone size.
1. The standard: CLAUDE.md's "How to explain" (all nine points and the tone), its "Shortcuts he loves", its Product rules (plain words, faithful to sources, numbers computed or cited) and Dan's background. The calibration: tools/course/explain-anchors.md (its first screen is what "needs improving" means; its rewrite is what "fine" means).
2. The words: run node tools/course/export.mjs --dir ${D} --out ${OUT}/${IID}-review --app tests/out/kit.html --ideas ${IID} --md-only --fresh and read ${OUT}/${IID}-review.md: every screen in order, explanations with their pictures described, then questions with answer, hint, slips and worked answer. Check the STEPS in ${D}/${IID}.body.final.html where you need the source. After the screens it prints the lesson's own texts (Put it into practice, the explanation, the analogy, What you're looking at, what the pictures leave out): read them too. They must match the screens (the same methods and shortcuts, the same numbers, no screen numbers or counts) and read the same way.${A.refresher ? ' This is a refresher course (tools/course/RUNBOOK.md section 8): also read the Keep this card and each Section B question with its points and model answer, and flag any sentence that narrates where something comes from ("from your slides", "p.18").' : ''} ${FAITHFUL}
3. The pictures: run python3 tools/course/endsheet.py --dir ${D} --idea ${IID} --attempt ${attempt} and read every sheet it prints (each finished screen at 360 px, four to a sheet). Look for labels that overlap, crowd, clip or are too small to read; a formula triangle with the wrong letter on top or the wrong cell covered; working rows that disagree with the words; colour used against the rules (ink for progress and controls, green finished only, red warnings and mistakes, teal small labels, amber what is due and key terms).
For every screen, decide whether it has a real problem: ideas crammed together; a new idea stated bare instead of asked as an everyday question with its symbols read out; a rule reached by a detour; a worked step that names the step without writing its numbers, or happens off the page; a shortcut that fits but is missing, wrong or not used in the steps, hint and worked answer; nothing tied to what he knows; long, tangled or hedged sentences, asides in brackets, narrated sources; over about 90 words; a hint that does not point at the first step; a worked answer not step by step; a wrong number or claim; a picture fault. ${note(IID) ? 'Known points, to check and include if still true: ' + note(IID) : ''}
Be strict but honest: list every real problem, and none that is only taste. Each problem names its step index (0-based, as in the sheets), the screen, what is wrong in one sentence, and the fix in one sentence. ${ECONOMY}
Return perfect (no real problem anywhere), the problems, and up to three strengths.`,
  { model: 'opus', effort: 'xhigh', phase: 'Review', label: `${IID} review`, schema: S_.review })

const fix = (IID, problems, first, n, phase, label) => agent(`LESSON PASS, FIX on lesson ${IID} of "${A.course}" in ${D}. A reader checked every screen against CLAUDE.md's "How to explain" and "Shortcuts he loves" (read both first) and found these:
${problems.map((p) => '- ' + p).join('\n')}
${MODEL}
Fix every point. A point on the screens goes in ${D}/${IID}.body.final.html: splitting a crowded screen is fine, giving each new screen its own picture drawn with the lesson's helpers, every number computed from its constants. ${KEEP} ${REFRESHER} ${FAITHFUL}
A point on the lesson's own texts: ${TEXTS(IID)}
${retest(IID, first, n)}
${ECONOMY}
Return ok, the passing attempt's number, what you changed (one line a point, saying how), the step indices you changed (in the new numbering), the new screen count and anything not done (with why). ${PLAIN}`,
  { model: 'opus', effort: 'high', phase, label: `${IID} ${label}`, schema: S_.done })

const confirm = (IID, problems, done) => agent(`Check the fix on lesson ${IID} of "${A.course}" in ${D}. These points were to be fixed:
${problems.map((p) => '- ' + p).join('\n')}
The fixer reports: ${JSON.stringify(done.changed)}. Run node tools/course/export.mjs --dir ${D} --out ${OUT}/${IID}-confirm --app tests/out/kit.html --ideas ${IID} --md-only --fresh and read ${OUT}/${IID}-confirm.md (the screens, then the lesson's own texts). Check each point there and in the STEPS of ${D}/${IID}.body.final.html, against CLAUDE.md's "How to explain" and "Shortcuts he loves". The lesson before this pass is ${A.before}/${IID}.body.final.html: check that no question's task, answer, accept, slip values, options or right option changed (answersKept). Run python3 tools/course/endsheet.py --dir ${D} --idea ${IID} --attempt ${done.attempt} --steps ${(done.changedSteps || []).join(',') || '0'} and read the sheets it prints: the changed screens must be clean at phone size. ${ECONOMY}
Return confirmed (every point fixed, the changed screens clean, and answersKept), answersKept, and the open points, each naming its screen and what to change.`,
  { model: 'sonnet', effort: 'medium', phase: 'Confirm', label: `${IID} confirm`, schema: S_.confirmed })

const lessons = pipeline(A.ids,
  (IID) => (A.rewrite ? rewrite(IID) : Promise.resolve({ ok: true, attempt: A.attempts[IID], changed: [], changedSteps: [], screens: 0, notDone: [] })),
  (rw, IID) => (rw && rw.ok ? review(IID, rw.attempt).then((rv) => ({ rw, rv })) : { rw, rv: null }),
  (r, IID) => (r.rv && !r.rv.perfect && r.rv.problems.length
    ? fix(IID, r.rv.problems.map((p) => `Step ${p.step}, '${p.screen}': ${p.problem} Fix: ${p.fix}`), S + 3, 3, 'Fix', 'fix').then((fx) => Object.assign(r, { fx }))
    : Object.assign(r, { fx: null })),
  (r, IID) => (r.fx && r.fx.ok
    ? confirm(IID, r.rv.problems.map((p) => `Step ${p.step}, '${p.screen}': ${p.problem} Fix: ${p.fix}`), r.fx).then((cf) => Object.assign(r, { cf }))
    : Object.assign(r, { cf: null })),
  (r, IID) => (r.cf && !r.cf.confirmed && r.cf.open.length
    ? fix(IID, r.cf.open.concat(r.cf.answersKept ? [] : ['A question\'s task, answer, accept, slips, options or right option changed: put each back exactly as in ' + A.before + '/' + IID + '.body.final.html.']), S + 6, 2, 'Fix again', 'fix again').then((f2) => Object.assign(r, { IID, f2 }))
    : Object.assign(r, { IID, f2: null })),
)
const sheet = A.sheet ? agent(`FACT-CHECK the formula sheet of "${A.course}": ${D}/sheet.json (sections, each with rules: name, formula, note). Check every rule: the formula is right and complete, its symbols and units are right, and the note is right and plainly worded (CLAUDE.md's Product rules and "How to explain"). Notes that give a memory shortcut must give it right: a formula triangle has on top the quantity that is the product of the two below; a mnemonic says what is true. Use your own knowledge of engineering science and maths; where you are unsure, say so rather than guess. ${ECONOMY}
Return ok (no errors) and each error: section index, rule index (0-based), the field, the problem and the corrected text.`,
  { model: 'opus', effort: 'high', phase: 'Sheet', label: 'sheet', schema: S_.sheet }) : Promise.resolve(null)
const [results, sheetCheck] = await Promise.all([lessons, sheet])
return { results, sheetCheck, outputTokens: budget.spent() }
