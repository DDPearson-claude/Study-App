export const meta = {
  name: 'teach-pass',
  description: 'Add a worked-example explanation before every question that lacks one, in built steps lessons, then re-test and confirm',
  phases: [
    { title: 'Teach', detail: 'per lesson: find each question without its own worked explanation, add SHOW screens, re-test (Opus, high)' },
    { title: 'Confirm', detail: 'per lesson: every question now has its explanation first (Sonnet, medium)' },
  ],
}
// A teaching pass over built steps lessons (Dan, 6 Dec: "Are you sure there's sufficient explanation before giving me
// the questions to work out?"). args: {dir, course, ids: ['i1', ...], teach, note}. Each lesson is independent, so they
// run as a pipeline. Fix-stage model and effort (CLAUDE.md): Opus high; confirm: Sonnet medium.
const A = args
const ROOT = '/home/user/Study-App'
const D = A.dir
const ECONOMY = 'Work in few, large turns: batch shell commands into one call where you can, and read only the pictures a tool\'s summary names. Every turn re-reads your whole context.'
const PLAIN = 'PLAIN WRITING (Dan, 20 Oct; and 7 Dec: break it down as CLAUDE.md "How to explain" says): teach in your own words as a good instructor would; never say where something comes from; one idea per sentence, mostly under 20 words; active voice; no asides in brackets; never talk about the course itself. Every SHOW screen is at most about 90 words. A SHOW step whose words ask him to act ("Drag", "Turn") gets a read sentence saying what its finished picture shows (RUNBOOK 6b). A DO step\'s read only restates its question, never the answer.'
const S = {
  taught: { type: 'object', properties: { ok: { type: 'boolean' }, added: { type: 'array', items: { type: 'string' } }, screens: { type: 'number' }, lookAt: { type: 'array', items: { type: 'string' } }, notDone: { type: 'array', items: { type: 'string' } } }, required: ['ok', 'added', 'screens', 'lookAt', 'notDone'] },
  confirmed: { type: 'object', properties: { confirmed: { type: 'boolean' }, open: { type: 'array', items: { type: 'string' } } }, required: ['confirmed', 'open'] },
}
const results = await pipeline(A.ids,
  (IID) => agent(`TEACHING PASS on lesson ${IID} of "${A.course}" in ${D} (read tools/course/RUNBOOK.md sections 3, 5 and 6b first, and ${D}/brief.md for what this lesson covers). ${A.note || ''}
${A.teach}
The lesson's words are ${D}/${IID}.lesson.verified.json (keep ${IID}.lesson.final.json in step for anything it also holds); its screens are the STEPS in ${D}/${IID}.body.final.html, which passed its tests. Do this:
1. List every DO screen in order. For each, name the method it needs, and the earlier SHOW screen that teaches that method with a worked example on different numbers. Write the list to ${D}/${IID}.teach.md.
2. For each DO screen with no such SHOW screen, or whose SHOW screen crams two or three methods together, add a SHOW screen just before it (or split the crowded one): the rule in plain words, then a worked example on numbers different from the question's, step by step, ending on its answer, with a picture that shows it (reuse the lesson's own drawing helpers; every number on it computed from the rule, never typed). Never change a DO screen's question, numbers, answer, slips or hints, and never give a DO's answer away on the screen before it.
3. Re-test: cp ${D}/${IID}.body.final.html ${D}/${IID}.body10.html after editing it, then node tools/course/attempt.mjs --dir ${D} --idea ${IID} --attempt 10 (then 11 if it fails; at most two attempts). Read only the pictures its lookAt names for the screens you added. The verdict must be ok; then copy ${D}/${IID}.bodyN.x.html to ${D}/${IID}.body.final.html and ${D}/${IID}.aN.verdict.json to ${D}/${IID}.verdict.final.json. Do not touch ${IID}.attempts.txt.
4. If you changed the lesson's words: node tools/eval/validate.mjs lesson ${D}/${IID}.lesson.verified.json --iid ${IID} --sources ${D}/research.json --topic ${D}/topic.json --final must pass.
${ECONOMY}
Return ok (the body passes and the lesson validates), the screens you added (one line each: "before screen N: what it teaches"), the new screen count, the passing attempt's lookAt list, and anything not done. ${PLAIN}`,
    { model: 'opus', effort: 'high', phase: 'Teach', label: `${IID} teach`, schema: S.taught }),
  (taught, IID) => taught && taught.ok ? agent(`Independently confirm the teaching pass on lesson ${IID} of "${A.course}" in ${D}. ${A.teach}
Read ${D}/${IID}.body.final.html (its STEPS) and ${D}/${IID}.teach.md. For every DO screen, say in one line which earlier SHOW screen teaches its method with a worked example on different numbers, or that none does. Check that no SHOW screen gives the next question's answer away, and that each added SHOW screen is at most about 90 words. Look (Read tool) at no more than four of these pictures, choosing ones that show added screens: ${JSON.stringify(taught.lookAt)}. ${ECONOMY}
Return whether every DO screen is now covered, and the still-open points.`,
    { model: 'sonnet', effort: 'medium', phase: 'Confirm', label: `${IID} confirm`, schema: S.confirmed }).then((c) => ({ IID, taught, confirm: c })) : ({ IID, taught, confirm: null }),
)
return { results, outputTokens: budget.spent() }
