// Splices frag-me-elec.js into a copy of app/src/js/56-drill.js (never the original) and adds the group.
// Run: node build/supplied/me180-prep/drill/test-me-elec/make.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..', '..', '..', '..', '..');
let src = readFileSync(join(root, 'app/src/js/56-drill.js'), 'utf8');
const frag = readFileSync(join(here, '..', 'frag-me-elec.js'), 'utf8');
const marker = '  // ---------- the menu ----------';
if (src.split(marker).length !== 2) throw new Error('menu marker');
src = src.replace(marker, frag + '\n' + marker);
const old = "['ac', 'AC and three-phase']];";
if (!src.includes(old)) throw new Error('GROUPS');
src = src.replace(old, "['ac', 'AC and three-phase'], ['me-elec', 'Electrical and electronic principles']];");
writeFileSync(join(here, '56-drill.js'), src);
console.log('spliced');
