# My University

A personal learning app for Dan. He types any topic; Claude, running inside a private claude.ai
artifact, maps it into ideas and teaches each one through a bespoke interactive he can play
with, then keeps what he learned alive with spaced review. Read `docs/ARCHITECTURE.md` before
changing code; it is the contract between modules.

## Product rules (from Dan's Design Brief v2)
- First principles, warm plain words, starting from what Dan already knows. Jargon only once earned, always explained.
- Faithful to sources: nothing invented; numbers are controls, computed from a shown rule, or cited constants.
  Contested points are taught as contested. Unsourced content is labelled as such, never dressed up.
- Explain in your own words (Dan, 20 Oct): the sources are for getting it right, not for showing. Never narrate
  where something comes from ("your slides say", "(p.16)", "one site warns"); footnotes sparingly, on figures he
  would look up on a job. Short sentences, one idea each, no bracketed asides, never talk about "the course".
- Learn by doing: every idea that can be manipulated gets an interactive. A visual earns its place by teaching.
- Learning that sticks: predict, play, explain, say it back, quick checks, spaced review of what he answered.
- Calm reading: narrow column, generous space, key terms highlighted in amber, colour only for meaning
  (ink = progress/controls, green = finished only, red = warnings/mistakes, teal = small labels,
  amber = what is due). The look is D4, "Claude's notes" (Dan's choice, 10 Oct): docs/ARCHITECTURE.md section 12.
- Light mode by default; dark mode and text size live in reading settings.
- Laptop first (Dan, 8 Dec: "I wont use my mobile for proper deep learning it will always be a laptop or a larger
  screen"): design every screen for a laptop, 1280 to 1440 px wide and about 800 to 900 px tall, and use the width
  for structure and for fuller explanations. The phone keeps only the daily review. Keep the D4 look; the layout and
  lesson structure change. Existing lessons are re-laid for the laptop as they are; courses are rebuilt in the laptop
  lesson format one at a time, starting with a pilot Dan approves (Number for electricians).
- Nothing ever gets in the way: today's study is one tap away; no guilt mechanics.

## How to explain: copy this breakdown (Dan, 7 Dec 2026)
Dan found a lesson screen hard to follow ("written very poorly") and preferred how Gemini broke the
same topic down. Use its tone and process for every explanation: lesson screens, hints, worked
answers, Ask Claude replies, and these chats. Its breakdown of a crammed logs screen went like this:
1. **Say plainly what was wrong first**, then fix it: "this jams two separate ideas together and
   explains the main rule in a needlessly roundabout way."
2. **Split the topic into a few numbered parts, one idea each, with a plain heading** that says what
   the part is for: "1. What a logarithm is", "2. The power rule (the rule the example actually
   uses)", "3. The worked example, step by step".
3. **Define a new idea as an everyday question**, then read each symbol out in words: "A logarithm is
   just a backwards way of asking: what power do I need?" "2³ = 8 says 2 to the power of 3 equals 8."
   "log₂ 8 = 3 asks: what power of 2 gives me 8? The answer is 3."
4. **Say what is needed and what is not**: flag background the question does not use.
5. **State the rule directly, as a rule to remember**, in one line and its general form
   (log(pᵃ) = a log p: "any exponent inside a log can drop down to the front and multiply"). No
   detours or proofs by substitution; at most one short sentence of why.
6. **Show the rule straight away on the example's own terms**: 6 log p² = 6 × 2 log p = 12 log p.
7. **Work an example as numbered steps, each one action with a short imperative name** ("Drop the
   powers to the front", "Combine like terms on the top", "Cancel log p"), and **write the whole
   expression again after every step**, so nothing happens off the page.
8. **Tie each step to something he already knows**: "treat log p like an x, so 12x − 6x = 6x".
9. **End on the result, then offer a similar problem to try.**
**Always the easiest, simplest method** (Dan, 8 Dec: "I always want the easiest, simplest method every time"):
before writing any working, ask whether a simpler well-known method gets the same answer in fewer steps,
and teach that one (rise over run for a straight-line law, never two equations and elimination; reading a
value off the graph; scaling a ratio; product over sum). A detour is a fault even when it is correct. When an
assignment names a harder method (simultaneous equations by elimination), teach the simple method first,
then show the named method once, as the same sum written another way.
**Shortcuts he loves** (Dan, 7 Dec: "I love that method its so simple"): teach a well-known memory shortcut
wherever one makes a method simpler, then use it in the worked steps. **Ohm's law is always the VIR
triangle**: V at the top, I and R side by side at the bottom; cover the one you want, then side by side
means multiply and one over the other means divide (never "do the same to both sides" for V = IR). The
same triangle serves any three-letter product (P = IV, Q = It, Q = CV, F = ma, W = Fd, E = Pt, F = pA,
m = ρV). **A triangle holds three single values only** (Dan, 8 Dec: "The triangle only makes sense if you've
got single unit values that you can cover"): each corner is one quantity, or one plain constant such as √2. A
formula with a product or power in a corner (P = √3 × UL × Ib × pf, pV = mRT, p1V1 = p2V2, B = μ0μrH, 2x = vt)
gets no triangle: state the rearranged rule in one line and work it as numbered steps. Others to use where they fit:
SOH CAH TOA as three triangles, CIVIL for phase (in a C, I leads V; V leads I in an L), Fleming's left
hand for motors and right hand for generators, product over sum for two in parallel, the prefix ladder
(each rung × 1000), the log laws in one line (× becomes +, ÷ becomes −, a power drops to the front),
"add 273" for kelvin, the power triangle (kW and kVAr as the sides, kVA the slope), and "star: the volts
get √3; delta: the amps do".
**Plain words, always** (Dan, 12 Dec: "Make sure the language you use to teach me is simple, readable and most importantly
understandable for a human. Sometimes you have a tendency to explain things in a way that make absolutely no sense."):
one idea a sentence, most 8 to 15 words and none over 20; everyday words first, a technical word explained the first time;
what happens, then why, one step at a time with no missing link; no clever phrasing, stacked metaphors or abstract nouns
doing the work; every number says what it is. If a tired electrician would read a sentence twice, rewrite it.
Tone: warm, direct and confident, talking to him as "you"; short sentences; "just" where a thing
really is simple; no hedging and no showing off. "First principles" (above) means starting from what
he knows, not proving every rule. In a lesson, one screen holds one of these parts; the picture
carries the numbered steps and the rewritten expression, and the words say the same in order.
**The laptop lesson format** (Dan, 8 Dec; courses rebuilt from now on): the frame is about 800 px wide
(680 to 1040) and shows a screen without scrolling in about 650 px of height; the kit puts the words on
the left and the picture, its controls and readouts on the right. So a screen holds its whole part: the
everyday question, the rule in one line read out in words, the worked steps (each one action, the
expression rewritten), the shortcut where one fits, and a "now you" question on that screen or the next;
up to about 120 words of explanation on a teaching screen. Pictures are drawn for the right column
(viewBox about 560 × 420, labels 14 to 16 units). Each STEPS entry names the explanation part it teaches
(`section: n`), so the outline and the explanation beside the lesson follow him.

## Dan's background (Dan, 18 Oct 2026)
Every course brief starts from this: never re-teach what these cover, pitch above it, and use it for examples.
- A submariner (Dan, 24 Oct: "Remember I'm a submariner"): "at sea" means a submarine, not a surface ship. Pick
  examples, priorities and courses for submarine electrical work (DC and battery systems, insulated systems and earth
  faults, confined spaces, a closed atmosphere). Teach only from public sources and never claim how the Royal Navy or a
  particular boat does it; a submarine's own systems are not public. The plant in outline, as Dan gave it (24 Oct)
  and as is public: a Rolls-Royce PWR2 pressurised water reactor, a 440 V nominal supply, AC and DC systems, diesel
  generator backup and a large main battery. There are many voltage systems, AC three-phase at several levels (440 V and
  115 V among them) and DC. So the electrical topics that matter most are 440 V distribution,
  AC/DC conversion, the main battery (charging, cells, hydrogen), insulated systems and earth faults, and diesel
  generators. Never ask him for more about his boat, and never put anything beyond this outline in a course.
  His Drive holds submarine qualification (SMQ) books marked OFFICIAL: never read them into a build, quote them
  or use them for content.
- What he wants from new content (Dan, 24 Oct): "The marine engineering course is general engineering first, then
  moves into submarine and nuclear propulsion later. I simply need foundational skills that can see me through any
  new topics I may encounter. I don't need you to remake the course, I'll already be doing it next year." So never
  build a course that re-teaches his Navy course (marine, submarine or nuclear propulsion systems). Build the
  foundations that make any new topic easy: maths, engineering science (mechanics, energy, heat, fluids, materials)
  and electrical and electronic principles, with marine and submarine examples only where they help.
- Why he joined (Dan, 8 Dec): "Ultimately, I'm in the Navy to be a better electrician." He wants every underlying
  principle "always taught in some sort of electrical context" ("if I'm learning ... mixed fractions ... in an
  electrical context? If I'm doing calculus ... calculus in an electrical context?"). So the Maths shelf has a path,
  Maths for the electrician (docs/courses/maths/electrician-path.md): each maths idea taught inside real electrical
  work at Level 3, reusing what is built. Where a topic has no honest electrical home, use installation work or say
  plainly it is general; never invent an electrical story.
- Electrician, now committed to the electrical and electrical engineering path in the Royal Navy. Next: leading rate
  engineering qualifications and a level 3 marine engineering qualification (at HMS Drake / HMS Collingwood).
  Educationally qualified for Upper Yardman and Senior Upper Yardman. No leadership or management content, ever
  (Dan, 3 Nov): never plan, suggest or build it.
- Electrical (EAL): NVQ L3 Electrical Installation; L3 18th Edition BS 7671:2018 (Feb 2025); L3 Building Regulations
  for Electrical Installations in Dwellings (May 2025); L3 Initial Verification and Certification, L3 Periodic
  Inspection, Testing and Certification, L3 In-Service Inspection and Testing (PAT) and L2 Fundamental Inspection,
  Testing and Initial Verification (all Oct 2025); L4 Design and Verification.
- Other: BTEC L3 Diploma in Advanced Manufacturing Engineering; City & Guilds Assured Subsea Cable Testing and Fault
  Location (Sept 2026); a Navy Advanced Apprenticeship with Maths and English proxies.
- So an electrical course assumes BS 7671 design and verification (cable sizing, voltage drop, earth fault loop
  impedance, protective devices, inspection and test) and cable fault location; it adds what marine and naval work
  needs beyond them. He has no syllabi for the Navy courses ahead (Dan, 24 Oct): don't ask for them; plan new
  content against the public apprenticeship standards for his path, and say where a choice is a guess.

## Code rules
- Plain JS, no frameworks, no dependencies in the shipped page. One global namespace `U`.
- Never put model-written text into `innerHTML`; use `U.h()` / `U.rich()`. Model-written HTML runs only
  inside the sandboxed iframe (`sandbox="allow-scripts"`, never `allow-same-origin`).
- The viewer blocks `alert/confirm/prompt`, downloads via links, `window.print`, blob: iframes.
- Prompt builders stay pure (no DOM at load) so evals can run them in Node. Every prompt's first line is `TASK: <name>`.
- Keep db documents under 256 KiB; writes go through `U.store` (serialised and coalesced).

## Commands
- Build: `node tools/build.mjs` -> `dist/my-university.html`
- Unit tests: `node --test tests/*.test.mjs`
- Browser tests: `node tests/e2e/run.mjs` (Playwright via the global install; uses `tools/harness/claude-stub.js`)
- Playwright import path: `/opt/node22/lib/node_modules/playwright/index.mjs` (or use `tools/harness/page.mjs`)

## Building ready-made courses: models and effort per stage
Dan approved this on 11 Oct 2026, so set each workflow agent's `model` and `effort` like this. Dan
does not switch models between stages; one workflow does them all. His own session runs Opus at
high with ultracode off; a course build runs as a workflow when he asks for one.

| Stage | Model | Effort |
|---|---|---|
| Research | Sonnet | high (the quote checker verifies every quote word for word) |
| Course brief and plan | Opus | high |
| Build | Opus | xhigh (Dan, 11 Oct) |
| Fact-check | Opus | high |
| Review (teaching and motion in one) | Opus | xhigh |
| Fix | Opus | high |
| Confirm | Sonnet | medium; skipped when only small polish points were found |

Build: at most three attempts per interactive, then stop and fix the brief before trying again
(Dan, 12 Oct; `tools/course/RUNBOOK.md` section 5).
Agents look at one contact sheet per check rather than many single frames. Report each build's
token cost to Dan, so the setup can be compared with the measured full process (about 1.65M tokens
a lesson for Fractions lessons 4-8). The process itself is in `tools/course/RUNBOOK.md`.

## Publishing
The live app is a private claude.ai artifact: https://claude.ai/artifact/XV69hX3x3kQfSUuCgyED2d
Publish `dist/my-university.html` with the Artifact tool, keeping that URL (see `docs/DEPLOY.md`). Capabilities: db, user, sample, downloads,
mcp (Parallel Search: web_search, web_fetch; Claude MCP: gr1_z_image_turbo_generate, for course pictures).
