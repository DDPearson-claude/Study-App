export const meta = {
  name: 'lesson-text',
  description: 'Bring a lesson\'s own texts (explanation, analogy, Put it into practice, what you\'re looking at, its numbers) in line with its screens, and fix any last picture points',
  phases: [
    { title: 'Text', detail: 'per lesson: last points on the screens, then the lesson\'s own texts rewritten to match them (Opus, high)' },
    { title: 'Confirm', detail: 'per lesson: the texts match the screens and the style (Sonnet, medium)' },
    { title: 'Fix', detail: 'only where Confirm left points open (Opus, high)' },
  ],
}
// The lesson text pass (7 Dec). A steps lesson's screens were rewritten twice (the explain and the
// shortcut passes) and reviewed, but the lesson's own texts, written when it was first built, were
// not: lesson.explain (the explanation, printed in his how-to book and given to Ask Claude),
// lesson.analogy, lesson.practice ("Put it into practice") and interactive.whatAmILookingAt, numbers
// and controls, which still walked through screens by their old numbers and taught the old methods
// (V = IR rearranged by "doing the same to both sides"). args: {dir, course, ids, start, out,
// nits ({iN: text}: last points on the screens)}. Models (CLAUDE.md): Fix Opus high, Confirm Sonnet medium.
const A = args
const D = A.dir
const S = A.start || 80
const OUT = A.out
const ECONOMY = 'Work in few, large turns: batch shell commands into one call where you can. Every turn re-reads your whole context.'
const PLAIN = 'PLAIN WRITING (Dan, 20 Oct): your own words, as a good instructor would say them; never say where something comes from ("your slides say", "(p.16)"); one idea per sentence, mostly under 15 words; active voice; no asides in brackets; never talk about "the course".'
const S_ = {
  done: { type: 'object', properties: { ok: { type: 'boolean' }, attempt: { type: 'number' }, changed: { type: 'array', items: { type: 'string' } }, notDone: { type: 'array', items: { type: 'string' } } }, required: ['ok', 'attempt', 'changed', 'notDone'] },
  confirmed: { type: 'object', properties: { confirmed: { type: 'boolean' }, open: { type: 'array', items: { type: 'string' } } }, required: ['confirmed', 'open'] },
}
const nit = (iid) => (A.nits && A.nits[iid] ? A.nits[iid] : '')
const results = await pipeline(A.ids,
  (IID) => agent(`LESSON TEXT PASS on lesson ${IID} of "${A.course}" in ${D}. The lesson's screens (the STEPS in ${D}/${IID}.body.final.html) have just been rewritten and reviewed. Its own texts were not, and Dan reads them too. Read CLAUDE.md's "How to explain", "Shortcuts he loves" and Product rules first.
${nit(IID) ? `FIRST, the last points on the screens: ${nit(IID)}
Fix them in ${D}/${IID}.body.final.html (never change a question's task, numbers, answer, accept, slips, options or right option; keep every K.check passing; each demonstration's dur 3 to 4.5 s with parts arriving after 0.35 s and by dur). Re-test: copy it to ${D}/${IID}.body${S}.html and run node tools/course/attempt.mjs --dir ${D} --idea ${IID} --attempt ${S} (then ${S + 1}, then ${S + 2}: at most three). When attempt N passes, copy ${D}/${IID}.body<N>.x.html to ${D}/${IID}.body.final.html and ${D}/${IID}.a<N>.verdict.json to ${D}/${IID}.verdict.final.json, then run python3 tools/course/endsheet.py --dir ${D} --idea ${IID} --attempt <N> --steps <the steps you changed> and read the sheets it prints.
THEN` : 'There are no points on the screens: do not touch the body. Then'} the lesson's own texts. Run node tools/course/export.mjs --dir ${D} --out ${OUT}/${IID}-text --app tests/out/kit.html --ideas ${IID} --md-only --fresh and read ${OUT}/${IID}-text.md: the screens as they are now, then the lesson's texts as they are. Edit ${D}/${IID}.lesson.verified.json (the file the course is assembled from), then copy the same fields into ${D}/${IID}.lesson.final.json:
- explain.text: the lesson's explanation, printed in his how-to book and given to Ask Claude as the lesson. Rewrite it the How to explain way: a few numbered parts with plain headings, one idea each, each new idea as an everyday question, each rule stated in one line, the methods and shortcuts the screens teach (the VIR triangle and the other formula triangles, the prefix ladder, SOH CAH TOA and the rest, exactly as the screens use them, never a method the screens replaced), worked examples as numbered steps that write their numbers, all on the screens' own numbers. Keep any footnote [^n] that marks a figure he would look up, and its source; drop the rest only if nothing then cites a listed source (the check below tells you).
- analogy.text and analogy.breaks: keep them if they still fit the lesson; otherwise make them fit, in the same style.
- practice.text ("Put it into practice", also printed in his how-to book): steps or a checklist he would use on the job, a rule of thumb, one worked example with every step's numbers, and the common mistakes, using the same shortcuts as the screens.
- interactive.whatAmILookingAt: what the lesson's frame is and how it works (short screens, each method shown then asked; the readouts; the controls), then the pictures it draws, named by what they show, never by screen number or count, each with the rule it shows in a clause. No screen numbers anywhere; no "Screen 12".
- interactive.ignores: true to the pictures as they are now.
- interactive.controls and interactive.numbers: the step control's max is the number of STEPS minus one; any number entry that names a screen count or a screen number matches the screens now (or goes); a label that names a renamed symbol follows it (for example l to L); numbers the new screens show are listed with their kind.
Every number you write must be one the screens use or compute. Then run node tools/course/assemble.mjs check --dir ${D} --idea ${IID}: it must print ok true with nothing in hard. ${ECONOMY}
Return ok, the passing attempt's number (0 if the body was not touched), one line for each field and each screen point you changed, and anything not done. ${PLAIN}`,
    { model: 'opus', effort: 'high', phase: 'Text', label: `${IID} text`, schema: S_.done }),
  (done, IID) => done && done.ok ? agent(`Check the lesson text pass on lesson ${IID} of "${A.course}" in ${D}. Read CLAUDE.md's "How to explain" and "Shortcuts he loves", then run node tools/course/export.mjs --dir ${D} --out ${OUT}/${IID}-textcheck --app tests/out/kit.html --ideas ${IID} --md-only --fresh and read ${OUT}/${IID}-textcheck.md. Check the lesson's own texts (the explanation, the analogy, Put it into practice, What you're looking at) against its screens: every method and shortcut matches what the screens teach (never "do the same to both sides" for a three-letter product, never a detour the screens replaced); every number matches a number the screens use; no screen numbers or screen counts; worked examples write each step's numbers; the style is plain and direct with one idea a sentence. ${nit(IID) ? 'The screen points that were to be fixed: ' + nit(IID) + ' The fixer reports: ' + JSON.stringify(done.changed) + '. Run python3 tools/course/endsheet.py --dir ' + D + ' --idea ' + IID + ' --attempt ' + done.attempt + ' --steps <the steps they name> and look.' : ''} ${ECONOMY}
Return confirmed (all of it holds) and the open points, each naming the field or screen and what to change.`,
    { model: 'sonnet', effort: 'medium', phase: 'Confirm', label: `${IID} confirm`, schema: S_.confirmed }).then((c) => ({ IID, done, confirm: c })) : ({ IID, done, confirm: null }),
  (r) => r.confirm && !r.confirm.confirmed && r.confirm.open.length ? agent(`FIX these open points on lesson ${r.IID} of "${A.course}" in ${D} (CLAUDE.md's "How to explain" and "Shortcuts he loves" are the brief):
${r.confirm.open.map((o) => '- ' + o).join('\n')}
Texts live in ${D}/${r.IID}.lesson.verified.json; copy each field you change into ${D}/${r.IID}.lesson.final.json too, then run node tools/course/assemble.mjs check --dir ${D} --idea ${r.IID} (ok true, nothing in hard). A point on the screens goes in ${D}/${r.IID}.body.final.html: re-test it as attempt ${S + 3} (then ${S + 4}) with node tools/course/attempt.mjs --dir ${D} --idea ${r.IID} --attempt <N>, and on a pass copy ${D}/${r.IID}.body<N>.x.html to ${D}/${r.IID}.body.final.html and its verdict to ${D}/${r.IID}.verdict.final.json; never change a question's answers. ${ECONOMY}
Return ok, the passing attempt's number (0 if the body was not touched), what you changed and anything not done. ${PLAIN}`,
    { model: 'opus', effort: 'high', phase: 'Fix', label: `${r.IID} fix`, schema: S_.done }).then((f) => Object.assign(r, { fix: f })) : Object.assign(r, { fix: null }),
)
return { results, outputTokens: budget.spent() }
