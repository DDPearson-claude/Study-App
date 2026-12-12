#!/usr/bin/env node
// A card lesson's page (the electrical curriculum's lesson format: docs/courses/electrical/CURRICULUM.md,
// K.lessonCard in app/kit/CARD.md) put together from its two parts, so a module's canvas is written once
// and every lesson reuses it:
//   <dir>/canvas/<name>.js   the module's canvas: defines `const CANVAS = { mount(card, lesson), show(state, step, index) }`
//                            mount draws into card.fig (an <svg id="scene"> first), card.controls and card.readouts,
//                            registers its K.model / K.update / K.check calls; show applies a step's state
//   <dir>/<iid>.card.js      the lesson: first line `// canvas: <name>`, then `const STEPS = [...]` (the blueprint's
//                            step contract) and, optionally, `const LESSON = {...}` (what the canvas shows in it)
//
//   node tools/course/card.mjs --dir build/electrical/dc-theory --idea i1 --attempt 1
// Writes <dir>/<iid>.body<attempt>.html, the body attempt.mjs (RUNBOOK section 5) then tests and films.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

function arg(name, dflt) { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : dflt; }
const dir = arg('dir'), iid = arg('idea'), n = Number(arg('attempt'));
if (!dir || !iid || !n) { console.error('usage: card.mjs --dir <build dir> --idea iN --attempt N'); process.exit(2); }
const cardFile = join(dir, iid + '.card.js');
if (!existsSync(cardFile)) { console.error('missing ' + cardFile); process.exit(2); }
const cardJs = readFileSync(cardFile, 'utf8');
const m = /^\s*\/\/\s*canvas:\s*([a-z0-9-]+)/i.exec(cardJs);
if (!m) { console.error(cardFile + ': its first line must be // canvas: <name>'); process.exit(2); }
const canvasFile = join(dir, 'canvas', m[1] + '.js');
if (!existsSync(canvasFile)) { console.error('missing ' + canvasFile); process.exit(2); }
const canvasJs = readFileSync(canvasFile, 'utf8');
if (!/\bconst\s+CANVAS\s*=/.test(canvasJs)) { console.error(canvasFile + ' must define const CANVAS = { mount, show }'); process.exit(2); }
if (!/\bconst\s+STEPS\s*=/.test(cardJs)) { console.error(cardFile + ' must define const STEPS = [...]'); process.exit(2); }
if (/<\/script/i.test(canvasJs + cardJs)) { console.error('a part holds </script>'); process.exit(2); }
const style = existsSync(join(dir, 'canvas', m[1] + '.css')) ? '<style>\n' + readFileSync(join(dir, 'canvas', m[1] + '.css'), 'utf8').trim() + '\n</style>\n' : '';
const body = `<!-- kind: card; canvas: ${m[1]} -->
${style}<div id="card"></div>
<script>
${canvasJs.trim()}

${cardJs.trim()}

const card = K.lessonCard({ into: '#card', steps: STEPS, show: function (state, step, i) { CANVAS.show(state, step, i); } });
CANVAS.mount(card, typeof LESSON === 'object' && LESSON ? LESSON : {});
K.ready();
</script>
`;
const out = join(dir, `${iid}.body${n}.html`);
writeFileSync(out, body);
console.log(`${out}: ${(body.length / 1024).toFixed(1)} KB (canvas ${m[1]}, ${(cardJs.match(/\bname\s*:/g) || []).length} steps named)`);
