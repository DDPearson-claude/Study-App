// Checks the me-mech fragment: every skill, every level, 150 seeds. The question reads, the checker
// marks its own key right, and the answer is worked out again here from p.g by separate sums.
// Run: node --test build/supplied/me180-prep/drill/test-me-mech/check.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, '..', '..', '..', '..', '..', 'app', 'src', 'js');
const ctx = { console, setTimeout, clearTimeout, Promise, Date, Math, JSON };
ctx.window = ctx;
vm.createContext(ctx);
for (const f of [join(src, '00-core.js'), join(src, '41-cards.js'), join(here, '56-drill.js')]) vm.runInContext(readFileSync(f, 'utf8'), ctx, { filename: f });
const D = ctx.U.drill;
const group = D.groups.find((g) => g.id === 'me-mech');
const SEEDS = 150;
import { againMech as again } from './again-me-mech.mjs';

test('me-mech: the group, its skills, and every problem at every level', () => {
  assert.ok(group, 'the group is on the menu');
  const counts = {};
  for (const s of group.skills) {
    assert.ok(again[s.id], 'a second sum for ' + s.id);
    for (let L = 1; L <= 3; L++) {
      const qs = new Set(), vs = new Set();
      for (let seed = 1; seed <= SEEDS; seed++) {
        const p = D.make(s.id, L, D.rng(seed * 7919 + L * 31));
        const at = `${s.id} L${L} seed ${seed}: ${p.q}`;
        const text = [p.q, p.answer, ...p.steps].join(' | ');
        assert.doesNotMatch(text, /undefined|NaN|\[object|Infinity|null|\.\./, at);
        assert.ok(/[.?]$/.test(p.q) && p.steps.every((x) => /\.$/.test(x)), at + ' full stops');
        assert.equal(p.kind, 'number', at);
        assert.equal(D.grade(p.key, p).state, 'right', at + ' key ' + p.key);
        assert.equal(D.grade(String(p.key).split(' ')[0], p).state, 'right', at + ' bare');
        assert.ok(Number.isFinite(p.value) && Math.abs(p.value) < 1e7, at);
        const want = again[s.id](p, p.g);
        assert.ok(Number.isFinite(want), at + ' recomputed');
        assert.ok(Math.abs(p.value - want) <= 0.5 * Math.pow(10, -p.dp) + 1e-7, `${at}: ${p.value} against ${want}`);
        if (p.unit) assert.ok(p.answer.endsWith(p.unit), at + ' unit shown');
        qs.add(p.q); vs.add(p.v);
        counts[s.id + ' L' + L] = (counts[s.id + ' L' + L] || 0) + 1;
      }
      assert.ok(qs.size >= 30, `${s.id} L${L}: ${qs.size} different questions`);
    }
  }
  console.log('skills: ' + group.skills.length + ', problems checked: ' + Object.values(counts).reduce((a, b) => a + b, 0));
});
