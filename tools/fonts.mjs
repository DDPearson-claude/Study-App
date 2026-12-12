#!/usr/bin/env node
// The app's four web fonts, for the offline copies (Dan, 12 Dec: an offline folder that works
// "100%"). Online the app loads them from Google Fonts (app/src/head.html); an offline copy can't,
// so it carries the font files itself. They live in the db as fonts/* documents (the live app
// reads them when it saves a copy), and here in docs/fonts/ as their source.
//
//   node tools/fonts.mjs fetch            download them from Google Fonts into docs/fonts/
//                                         (latin, latin-ext and greek, the sets the app's text uses)
//   node tools/fonts.mjs docs [--out f]   the db documents (default build/fonts-docs.json):
//                                         fonts/faces {v, faces: [{family, style, weight, range, file}], licence}
//                                         and one fonts/<file stem> {file, b64} per font file
//
// The fonts are under the SIL Open Font License 1.1 (docs/fonts/OFL.txt), which lets them travel
// with the copy. Contract: docs/ARCHITECTURE.md section 13.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'docs', 'fonts');
// The same families, styles and weights as app/src/head.html.
const CSS = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Barlow:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Barlow+Semi+Condensed:wght@500;600&family=JetBrains+Mono:wght@400;500&display=swap';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const KEEP = new Set(['latin', 'latin-ext', 'greek']);
const LICENCES = ['atkinsonhyperlegible', 'barlow', 'barlowsemicondensed', 'jetbrainsmono'];
const MAX_DOC = 256 * 1024;

function curl(url, binary) {
  const r = spawnSync('curl', ['-sfL', '-A', UA, url], { encoding: binary ? 'buffer' : 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.status !== 0) throw new Error('could not fetch ' + url);
  return r.stdout;
}
const arg = (name, dflt) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : dflt; };
const cmd = process.argv[2];

if (cmd === 'fetch') {
  mkdirSync(DIR, { recursive: true });
  const css = curl(CSS);
  const faces = [], byHash = new Map();
  for (const m of css.matchAll(/\/\* ([a-z-]+) \*\/\s*@font-face \{([^}]*)\}/g)) {
    if (!KEEP.has(m[1])) continue;
    const body = m[2];
    const family = body.match(/font-family: '([^']+)'/)[1];
    const style = body.match(/font-style: (\w+)/)[1];
    const weight = body.match(/font-weight: (\d+)/)[1];
    const url = body.match(/url\((https:[^)]+)\)/)[1];
    const range = body.match(/unicode-range: ([^;]+);/)[1].trim();
    const data = curl(url, true);
    const hash = createHash('sha256').update(data).digest('hex');
    // One file where Google serves the same one for two weights (a variable font).
    let file = byHash.get(hash);
    if (!file) {
      file = family.toLowerCase().replace(/\s+/g, '-') + '-' + weight + (style === 'italic' ? '-italic' : '') + '-' + m[1] + '.woff2';
      writeFileSync(join(DIR, file), data);
      byHash.set(hash, file);
    }
    faces.push({ family, style, weight: +weight, range, file });
  }
  const licence = LICENCES.map((f) => curl('https://raw.githubusercontent.com/google/fonts/main/ofl/' + f + '/OFL.txt').trim()).join('\n\n' + '-'.repeat(72) + '\n\n') + '\n';
  writeFileSync(join(DIR, 'OFL.txt'), licence);
  writeFileSync(join(DIR, 'fonts.json'), JSON.stringify({ v: 1, source: CSS, faces }, null, 2) + '\n');
  console.log(`docs/fonts: ${faces.length} faces in ${byHash.size} files`);
} else if (cmd === 'docs') {
  if (!existsSync(join(DIR, 'fonts.json'))) { console.error('run: node tools/fonts.mjs fetch'); process.exit(1); }
  const man = JSON.parse(readFileSync(join(DIR, 'fonts.json'), 'utf8'));
  const docs = { 'fonts/faces': { v: 1, faces: man.faces, licence: readFileSync(join(DIR, 'OFL.txt'), 'utf8') } };
  for (const file of [...new Set(man.faces.map((f) => f.file))]) {
    const doc = { file, b64: readFileSync(join(DIR, file)).toString('base64') };
    if (JSON.stringify(doc).length > MAX_DOC) throw new Error(file + ' is over 256 KiB as a document');
    docs['fonts/' + file.replace(/\.woff2$/, '')] = doc;
  }
  if (JSON.stringify(docs['fonts/faces']).length > MAX_DOC) throw new Error('fonts/faces is over 256 KiB');
  const out = arg('out', join(ROOT, 'build', 'fonts-docs.json'));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(docs) + '\n');
  console.log(`${out}: ${Object.keys(docs).length} documents, ${Math.round(JSON.stringify(docs).length / 1024)} KB`);
} else {
  console.error('usage: node tools/fonts.mjs fetch | docs [--out file]');
  process.exit(2);
}
