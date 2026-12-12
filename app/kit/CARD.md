# The lesson card (the electrical curriculum)

The electrical curriculum's lessons (docs/courses/electrical/CURRICULUM.md) are one card with one
canvas and 8 to 12 steps. `K.lessonCard` draws the card; you draw the canvas:
```
const card = K.lessonCard({ into: '#card', steps: STEPS, show(state, step, i) { ... } });
// card.fig, card.controls, card.readouts: draw the <svg id="scene"> into card.fig, K.control into
// card.controls, K.readout into card.readouts. card.asking(): a question is open (draw its ? marker).
// card.state(): the step's state. card.index(), card.step(), card.answered(i?), card.go(i)
```
Each step: `{name, mode, section, foot, state, ...}`. `mode` 'explore' and 'synthesise' take `text`
(2 to 4 short sentences; a blank line starts a paragraph); 'quiz' takes `task`, `why` and either
`options: [{label, right?, why}]` (every wrong option's `why` names its own misconception in 2 to 3
sentences) or `answer: {value, unit, decimals?, accept?, slips: [{value, why}]}` with a `hint` for
any other figure. `foot` is the one-line grounding footnote (real-world scale or assumption).
`show` runs on each step change, before the redraw: set the canvas's controls there with
`c.set(v, true)`. While a question is open the canvas's controls are held and its readouts show ?;
a right answer or Why? lets them go. Words take `**bold**`, `[[key term]]` and `` `a formula` ``. A formula shows in the monospace face, where
l (a length) and I (a current) look different: write a lone `` `l` `` in backticks too.
`tools/course/card.mjs` builds the body from the module's `canvas/<name>.js` and the lesson's
`<iid>.card.js`. Typed answers accept the same unit in another prefix (0.5 A or 500 mA).
