export const meta = {
  name: 'explain-audit',
  description: 'Audit each built course\'s explanations against CLAUDE.md "How to explain"; a verdict per course',
  phases: [
    { title: 'Audit', detail: 'one reader per course, calibrated on tools/course/explain-anchors.md' },
  ],
}
// The explanation audit (Dan, 7 Dec: "run an explanation audit for the entire course then give me a
// report on which courses need improved and which are fine as they are"). args: {courses: [{slug,
// title, md}]}: each course's full export (tools/course/export.mjs). Every reader gets the same
// standard (CLAUDE.md's "How to explain") and the same two anchors, so verdicts compare.
const A = args
const SCHEMA = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['fine', 'light', 'rewrite'] },
    scores: { type: 'object', properties: {
      oneIdea: { type: 'number' }, plainDefinitions: { type: 'number' }, rulesDirect: { type: 'number' },
      numberedSteps: { type: 'number' }, buildsOnKnown: { type: 'number' }, style: { type: 'number' }, hintsAndAnswers: { type: 'number' },
    }, required: ['oneIdea', 'plainDefinitions', 'rulesDirect', 'numberedSteps', 'buildsOnKnown', 'style', 'hintsAndAnswers'] },
    explanationScreens: { type: 'number' },
    problemScreens: { type: 'number' },
    worstLessons: { type: 'array', items: { type: 'string' } },
    worst: { type: 'array', items: { type: 'object', properties: { lesson: { type: 'string' }, screen: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['lesson', 'screen', 'problem', 'fix'] } },
    strengths: { type: 'array', items: { type: 'string' } },
    summary: { type: 'string' },
  },
  required: ['verdict', 'scores', 'explanationScreens', 'problemScreens', 'worstLessons', 'worst', 'strengths', 'summary'],
}
const results = await parallel(A.courses.map((c) => () => agent(`EXPLANATION AUDIT of the course "${c.title}". Read only what this says to read.
1. The standard: the "How to explain" section of CLAUDE.md, and its "Product rules" (plain words, short sentences, one idea each, never narrating sources, starting from what Dan knows; his background is in CLAUDE.md too: an electrician, BS 7671 design and verification, a submariner).
2. The calibration: tools/course/explain-anchors.md. Its first screen is what "needs improving" means; its three rewritten screens are what "fine" means. Judge every course against them, not against your own taste.
3. The course: ${c.md}, its whole export (every screen of every lesson in order: explanations with their pictures described, then questions with answer, hint, recognised slips and worked answer). Read all of it.
For every explanation screen, decide whether it has a real problem against the standard: two or three ideas crammed on one screen; a new idea stated bare instead of asked as an everyday question with its symbols read out; a rule reached by a detour or hidden in a proof; a worked example done in one go, or with steps happening off the page (the expression not written again); nothing tied to what he knows; long, tangled or hedged sentences; over about 90 words. Read the hints and worked answers too: does a hint point at the first step, and does a worked answer go step by step?
Score each criterion 1-5 (5 = as good as the anchor's rewrite throughout; 3 = mixed; 1 = like the anchor's bad screen throughout): oneIdea, plainDefinitions, rulesDirect, numberedSteps, buildsOnKnown, style, hintsAndAnswers.
Verdict: "fine" when every score is 4 or more and at most about 1 explanation screen in 10 has a real problem; "light" when no score is under 3 and the problems sit on a minority of screens (targeted fixes would do); "rewrite" when any score is 2 or less, or about 3 screens in 10 or more have a real problem.
Return the verdict, the scores, how many explanation screens there are and how many have a real problem, the lessons that need it most (by number and title, worst first, at most 4), the worst screens (at most 6: lesson, screen name, the problem in one sentence, the fix in one sentence), up to 3 strengths, and a two-sentence summary in plain words for Dan. Be honest and specific; do not soften a weak course or invent faults in a good one.`,
  { model: 'sonnet', effort: 'high', phase: 'Audit', label: c.slug, schema: SCHEMA }).then((r) => (r ? Object.assign({ slug: c.slug, title: c.title }, r) : { slug: c.slug, title: c.title, error: true }))))
return { results, outputTokens: budget.spent() }
