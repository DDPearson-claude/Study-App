// The ME180 maths skills in the spliced copy: every skill, every level, 150 seeds. A readable
// question, its own key marked right, and the answer worked out again from p.g (every level).
// Run: node build/supplied/me180-prep/drill/test-me-maths/check.mjs
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { wantOf } from './again-me-maths.mjs';
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..', '..', '..', '..', '..');
const ctx = { console, setTimeout, clearTimeout, Promise, Date, Math, JSON }; ctx.window = ctx; vm.createContext(ctx);
for (const f of [join(root, 'app/src/js/00-core.js'), join(root, 'app/src/js/41-cards.js'), join(here, '56-drill.js')]) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
const D = ctx.U.drill, group = D.groups.find((g) => g.id === 'me-maths');
let n = 0, fails = [], recomputed = 0;
const fail = (m) => { if (fails.length < 40) fails.push(m); else fails.length++; };
if (!group || group.title !== 'ME180 maths') fail('no ME180 maths group');
for (const s of group.skills) {
  if (!s.hint || !/^(Formula|Rule)$/.test(s.hint.label)) fail(s.id + ' hint');
  for (let L = 1; L <= 3; L++) {
    const qs = new Set();
    for (let seed = 1; seed <= 150; seed++) {
      const p = D.make(s.id, L, D.rng(seed * 7919 + L * 31)), at = `${s.id} L${L} seed ${seed}: ${p.q}`;
      n++; qs.add(p.q);
      const all = [p.q, p.answer, ...p.steps].join(' | ');
      if (/undefined|NaN|\[object|Infinity|null/.test(all)) fail('unreadable ' + at + ' || ' + all);
      if (/(^|[\s(=])-\d/.test(all)) fail('hyphen minus ' + at);
      if (!/[.?]$/.test(p.q) || !p.steps.every((x) => /\.$/.test(x))) fail('punctuation ' + at);
      if (p.kind !== 'number' || !Number.isFinite(p.value)) { fail('not a number ' + at); continue; }
      if (p.dp > 3) fail('dp ' + p.dp + ' ' + at);
      if (D.grade(p.key, p).state !== 'right') fail('own key not right ' + at + ' key ' + p.key);
      if (D.grade(String(p.key).split(' ')[0], p).state !== 'right') fail('bare key not right ' + at);
      if (!p.steps.join(' ').includes(p.answer.split(' ')[0])) fail('working misses answer ' + p.answer + ' ' + at);
      // Independent recompute: every level (the task asks at least level 3).
      const want = wantOf[s.id](p, p.g);
      if (!(Math.abs(p.value - want) <= 0.5 * Math.pow(10, -p.dp) + 1e-6)) fail(`wrong answer ${at}: ${p.value} against ${want}`);
      else recomputed++;
    }
    if (qs.size < 30) fail(`${s.id} L${L}: only ${qs.size} different questions in 150`);
  }
}
console.log(`${group.skills.length} skills, ${n} problems, ${recomputed} answers recomputed independently.`);
console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'all checks passed');
process.exit(fails.length ? 1 : 0);
