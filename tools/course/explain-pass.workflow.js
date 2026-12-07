export const meta = {
  name: 'explain-pass',
  description: 'Rewrite built steps lessons the way CLAUDE.md "How to explain" says, re-test, confirm',
  phases: [
    { title: 'Rewrite', detail: 'per lesson: one idea a screen, plain rules, numbered worked steps; re-test (Opus, high)' },
    { title: 'Confirm', detail: 'per lesson: every screen meets How to explain and no answer changed (Sonnet, medium)' },
    { title: 'Fix', detail: 'only where Confirm left points open: fix and re-test (Opus, high)' },
  ],
}
// The explain pass (Dan, 7 Dec: "You know the tone now, so run a full pass given what you now know I
// want to read"): every screen of built steps lessons rewritten the way CLAUDE.md's "How to explain"
// says, the model being the five screens of lesson 1 already rewritten. args: {dir, course, ids,
// start (the first attempt number), before (the folder holding each lesson's body before the pass),
// note}. Each lesson is independent, so they run as a pipeline. Fix-stage model and effort (CLAUDE.md):
// Opus high; Confirm: Sonnet medium.
const A = args
const D = A.dir
const S = A.start || 30
const ECONOMY = 'Work in few, large turns: batch shell commands into one call where you can, and read only the pictures a tool\'s summary names. Every turn re-reads your whole context.'
const PLAIN = 'PLAIN WRITING (Dan, 20 Oct): your own words, as a good instructor would say them; never say where something comes from; one idea per sentence, mostly under 15 words; active voice; no asides in brackets; never talk about the course itself. A SHOW step whose words ask him to act ("Drag", "Turn") gets a read sentence saying what its finished picture shows (RUNBOOK 6b). A DO step\'s read only restates its question, never the answer.'
const MODEL = `THE MODEL TO COPY: lesson 1 already has five screens rewritten this way. In ${D}/i1.body.final.html read the STEPS named 'Zero, negative and half powers', 'Roots and negative powers', 'A log is an index', 'The power rule' and 'Logs worked to a number', and their drawings drawLadder, drawNeg, drawLogs, drawLogPow and drawLogWork (with frac()). Read them before you change anything.`
const S_ = {
  done: { type: 'object', properties: { ok: { type: 'boolean' }, changed: { type: 'array', items: { type: 'string' } }, screens: { type: 'number' }, lookAt: { type: 'array', items: { type: 'string' } }, notDone: { type: 'array', items: { type: 'string' } } }, required: ['ok', 'changed', 'screens', 'lookAt', 'notDone'] },
  confirmed: { type: 'object', properties: { confirmed: { type: 'boolean' }, answersKept: { type: 'boolean' }, open: { type: 'array', items: { type: 'string' } } }, required: ['confirmed', 'answersKept', 'open'] },
}
const results = await pipeline(A.ids,
  (IID) => agent(`EXPLAIN PASS on lesson ${IID} of "${A.course}" in ${D}. Dan (7 Dec) found a screen "written very poorly and hard to understand", preferred how Gemini broke the same topic down, and asked for a full pass so every lesson reads that way. CLAUDE.md's "How to explain" section is the brief: read it first, then tools/course/RUNBOOK.md sections 3, 5, 6 and 6b, and ${D}/brief.md for this lesson. ${A.note || ''}
${MODEL}${IID === 'i1' ? ' In this lesson those five screens are done: leave them exactly as they are and bring every other screen up to them.' : ''}
The screens are the STEPS in ${D}/${IID}.body.final.html (it passes its tests). Do this:
1. Read every screen's words in order, as Dan would, against "How to explain". Write ${D}/${IID}.explain.md: each screen, what is wrong with it (two or three ideas crammed together, a detour, a rule hidden inside a proof, a step done off the page, a symbol never read out in words, too long) and what you will do.
2. Demonstration (SHOW) screens: rewrite the words. One idea per screen: split a crowded screen into two or three, each with its own picture drawn with the lesson's own helpers, every number computed from the lesson's constants and never typed. A new idea starts as an everyday question, its symbols read out in words. A rule is stated plainly in one line, with at most one short sentence of why, then shown at once on the example's own terms. A worked example goes as named numbered steps: First / Next / Last in the words, and 1, 2, 3 with a short imperative label in the picture, the whole expression written again after each step. Tie each step to something he already knows: an earlier screen, his electrical work, "treat log p like x". At most about 80 words a screen; "you"; warm and direct; no hedging. Keep each screen's worked example and its numbers (they are computed and checked); change how it is told.
3. Question (DO) screens: never change the task, its numbers, the answer, accept, the slips' values, the options or the right option. Rewrite the hint (one or two short sentences pointing at the first step) and the why (the worked answer as First / Next / Last, each with its line of working) in the same style. Slip hints may be reworded but keep their meaning. Keep a demonstration screen straight before each question, and never put a question's answer on the screen before it (the body's own checks test both).
4. Keep every K.check passing and never weaken one; where a check names a step (IX('…')), keep that name. Each demonstration's dur stays 3 to 4.5 s (its parts arriving after 0.35 s and within dur), each question's rdur at most 2.5 s, and each vb holds its picture.
5. Re-test: copy the edited body to ${D}/${IID}.body${S}.html and run node tools/course/attempt.mjs --dir ${D} --idea ${IID} --attempt ${S} (then ${S + 1}, then ${S + 2}: at most three attempts; after the third, stop and say what failed). Look only at the passing attempt's contact sheets for the screens you changed (from its lookAt list; one contact sheet per check, never single frames). When an attempt N passes, copy ${D}/${IID}.body<N>.x.html to ${D}/${IID}.body.final.html and ${D}/${IID}.a<N>.verdict.json to ${D}/${IID}.verdict.final.json. Do not touch another lesson's files, ${D}/out or ${IID}.attempts.txt.
${ECONOMY}
Return ok (a passing attempt is now body.final.html), each screen you changed or added (one line each), the new screen count, the passing attempt's lookAt list and anything not done. ${PLAIN}`,
    { model: 'opus', effort: 'high', phase: 'Rewrite', label: `${IID} rewrite`, schema: S_.done }),
  (done, IID) => done && done.ok ? agent(`Independently check the explain pass on lesson ${IID} of "${A.course}" in ${D} against CLAUDE.md's "How to explain" section (read it first). Read the STEPS in ${D}/${IID}.body.final.html and ${D}/${IID}.explain.md. The lesson before the pass is ${A.before}/${IID}.body.final.html: check that no question's task, answer, accept, slip values, options or right option changed (answersKept). For each demonstration screen, say in one line whether it holds one idea, starts a new idea as an everyday question, states its rule plainly with no detour, works its example as numbered steps with the expression written again after each, and stays under about 90 words. Read each question's hint and why too. Look (Read tool) at no more than four of these contact sheets, choosing changed screens: ${JSON.stringify(done.lookAt)}. ${ECONOMY}
Return confirmed (every screen meets the section and answersKept), answersKept, and the open points, each naming its screen and what to change.`,
    { model: 'sonnet', effort: 'medium', phase: 'Confirm', label: `${IID} confirm`, schema: S_.confirmed }).then((c) => ({ done, confirm: c })) : ({ done, confirm: null }),
  (r, IID) => r && r.done && r.done.ok && r.confirm && !r.confirm.confirmed && r.confirm.open.length ? agent(`FIX the open points a reader found after the explain pass on lesson ${IID} of "${A.course}" in ${D} (CLAUDE.md's "How to explain" is the brief; ${D}/${IID}.explain.md says what the pass did):
${r.confirm.open.map((o) => '- ' + o).join('\n')}
${r.confirm.answersKept ? '' : 'A question\'s task, answer, accept, slips, options or right option changed: put each back exactly as it is in ' + A.before + '/' + IID + '.body.final.html.'}
Edit ${D}/${IID}.body.final.html, then re-test as before: copy it to ${D}/${IID}.body${S + 3}.html and run node tools/course/attempt.mjs --dir ${D} --idea ${IID} --attempt ${S + 3} (then ${S + 4}: at most two). When attempt N passes, copy ${D}/${IID}.body<N>.x.html to ${D}/${IID}.body.final.html and its verdict to ${D}/${IID}.verdict.final.json. Keep every K.check passing. ${ECONOMY}
Return ok, what you changed, the new screen count, the passing attempt's lookAt list and anything not done. ${PLAIN}`,
    { model: 'opus', effort: 'high', phase: 'Fix', label: `${IID} fix`, schema: S_.done }).then((f) => Object.assign({ IID, fix: f }, r)) : Object.assign({ IID, fix: null }, r || {}),
)
return { results, outputTokens: budget.spent() }
