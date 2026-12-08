export const meta = {
  name: 'shortcut-pass',
  description: 'Work the memory shortcuts Dan loves into built steps lessons where each fits, re-test, confirm',
  phases: [
    { title: 'Shortcuts', detail: 'per lesson: add the shortcut where its method is taught and use it in the steps, hints and answers (Opus, high)' },
    { title: 'Confirm', detail: 'per lesson: each shortcut fits, is right and is used; no answer changed (Sonnet, medium)' },
  ],
}
// The shortcut pass (Dan, 7 Dec: "I love that method its so simple. If you know of other similar easy
// shortcuts like that for other subjects etc please let me know", then "Yes" to working them into the
// lessons). CLAUDE.md's "Shortcuts he loves" is the brief; lesson 1's VIR triangle screens are the
// model. args: {dir, course, ids, start, before}. Fix-stage model and effort (CLAUDE.md): Opus high;
// Confirm: Sonnet medium.
const A = args
const D = A.dir
const S = A.start || 50
const ECONOMY = 'Work in few, large turns: batch shell commands into one call where you can, and read only the pictures a tool\'s summary names. Every turn re-reads your whole context.'
const SCHEMA = {
  done: { type: 'object', properties: { ok: { type: 'boolean' }, added: { type: 'array', items: { type: 'string' } }, screens: { type: 'number' }, lookAt: { type: 'array', items: { type: 'string' } }, notDone: { type: 'array', items: { type: 'string' } } }, required: ['ok', 'added', 'screens', 'lookAt', 'notDone'] },
  confirmed: { type: 'object', properties: { confirmed: { type: 'boolean' }, answersKept: { type: 'boolean' }, open: { type: 'array', items: { type: 'string' } } }, required: ['confirmed', 'answersKept', 'open'] },
}
const results = await pipeline(A.ids,
  (IID) => agent(`SHORTCUT PASS on lesson ${IID} of "${A.course}" in ${D}. Dan loved the VIR triangle ("I love that method its so simple") and asked for every similar easy shortcut to be worked into the lessons where it fits. CLAUDE.md's "How to explain" section, and its "Shortcuts he loves" paragraph above all, is the brief: read it first, then tools/course/RUNBOOK.md sections 3, 5 and 6b.
THE MODEL: lesson 1's screens 'The VIR triangle' and 'Use the triangle' in ${D}/i1.body.final.html, with their drawings (triangle(), drawTri, drawRearr). Read them first; copy triangle() into this lesson when you need a formula triangle (with its .tri and .cover styles).
The lesson is the STEPS in ${D}/${IID}.body.final.html (it passes its tests). Do this:
1. List every method this lesson teaches that one of the listed shortcuts fits. A formula triangle fits only a formula of three single quantities where one is the other two multiplied (P = IV, Q = It, Q = CV, F = ma, W = Fd, E = Pt, F = pA, m = ρV, d = st, stress = F ÷ A, and the like); never one with a product or power in a corner (CLAUDE.md, Dan 8 Dec). The others fit where their topic is taught: SOH CAH TOA, CIVIL, Fleming's hands, product over sum, the prefix ladder, the log laws in one line, add 273 for kelvin, the power triangle, star and delta, transformer ratios, Kirchhoff's two laws, SUVAT. Only where it truly fits and is right; never force one in. Write the list to ${D}/${IID}.shortcuts.md, with the screens each goes on.
2. Where the method is first taught, give the shortcut in the words (one or two short sentences, in the How to explain style) and, where it helps, in the picture (a small triangle with the covered letter, or a short labelled line), every number computed from the lesson's constants. Then use it in that screen's worked steps ("First, cover I in the triangle: I = Q ÷ t."), and in the hint and the why of each question that uses the method. A screen that grows past about 90 words or two ideas gets split, as before. A new screen only where a shortcut needs one.
3. Never change a question's task, its numbers, the answer, accept, the slips' values, the options or the right option. Keep a demonstration straight before each question, never show a question's answer before it, keep every K.check passing (never weaken one, keep any step name a check uses), each demonstration's dur 3 to 4.5 s and each question's rdur at most 2.5 s.
4. Re-test: copy the edited body to ${D}/${IID}.body${S}.html and run node tools/course/attempt.mjs --dir ${D} --idea ${IID} --attempt ${S} (then ${S + 1}, then ${S + 2}: at most three; after the third, stop and say what failed). Look only at the passing attempt's contact sheets for the screens you changed. When attempt N passes, copy ${D}/${IID}.body<N>.x.html to ${D}/${IID}.body.final.html and ${D}/${IID}.a<N>.verdict.json to ${D}/${IID}.verdict.final.json. Touch no other lesson's files, ${D}/out or ${IID}.attempts.txt.
ALSO, in every screen you touch and every worked example in this lesson: each step must write its numbers and the expression, never just name the step ("First, work out the bracket" alone is not enough: write 100π × 0.002 + 0.785 = 1.413 rad). ${(A.notes && A.notes[IID]) ? 'An audit of this lesson found these to fix too: ' + A.notes[IID] : ''}
If no shortcut fits this lesson and nothing above needs fixing, change nothing and say so (ok true, nothing added).
${ECONOMY}
Return ok, each shortcut you added (one line: which, on which screens, and where it is used in questions), the new screen count, the passing attempt's lookAt list, and anything not done.`,
    { model: 'opus', effort: 'high', phase: 'Shortcuts', label: `${IID} shortcuts`, schema: SCHEMA.done }),
  (done, IID) => done && done.ok && (done.added.length || (A.notes && A.notes[IID])) ? agent(`Check the shortcut pass on lesson ${IID} of "${A.course}" in ${D} against CLAUDE.md's "Shortcuts he loves" and "How to explain". Read ${D}/${IID}.shortcuts.md and the STEPS in ${D}/${IID}.body.final.html. Check too that every worked step writes its numbers and expression (never just names the step)${(A.notes && A.notes[IID]) ? ', and that these audit points are fixed: ' + A.notes[IID] : ''}. For each shortcut added: is it right (a triangle's letter on top really is the other two multiplied; a mnemonic says what is true), does it fit, is it taught before a question needs it, and is it used in the worked steps, hints and answers? The lesson before is ${A.before}/${IID}.body.final.html: check that no question's task, answer, accept, slip values, options or right option changed (answersKept). Look at no more than three of these contact sheets: ${JSON.stringify(done.lookAt)}. ${ECONOMY}
Return confirmed (every shortcut right, fitting and used, and answersKept), answersKept, and the open points, each naming its screen.`,
    { model: 'sonnet', effort: 'medium', phase: 'Confirm', label: `${IID} confirm`, schema: SCHEMA.confirmed }).then((c) => ({ IID, done, confirm: c })) : ({ IID, done, confirm: null }),
)
return { results, outputTokens: budget.spent() }
