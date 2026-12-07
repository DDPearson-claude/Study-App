#!/usr/bin/env node
// Exports a ready-made course as one readable document (Dan, 7 Dec: "Give me a full export of the my
// university course so I can give it to gemini to analyse"): every screen of every lesson in order,
// as the lesson shows it (each demonstration's words and a description of its picture; each question
// with its answer, the answers it accepts, its hint, the wrong answers it recognises with what it
// says to each, and the worked answer), then the lesson's "Put it into practice" and its sources,
// and the course's formula sheet. The screens are read from the built lesson bodies in the app (so
// every computed number is the one Dan sees); the picture descriptions from the guides.
//
//   node tools/course/export.mjs --dir build/supplied/me180-prep --out <path without extension>
//        [--app tests/out/kit.html] [--ideas i1,i2] [--md-only] [--fresh]
// Writes <out>.md and <out>.pdf. Reads <dir>/out (assemble.mjs's output).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { openApp, readJson, ROOT } from '../harness/page.mjs';

function arg(name, dflt) { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : dflt; }
const DIR = arg('dir'), OUT = arg('out'), APP = arg('app', join(ROOT, 'tests', 'out', 'kit.html'));
if (!DIR || !OUT) { console.error('usage: export.mjs --dir <build dir> --out <path without extension> [--app f] [--ideas i1,i2]'); process.exit(2); }
const O = join(ROOT, DIR, 'out');
const J = (f) => JSON.parse(readFileSync(join(O, f), 'utf8'));
const topic = J('topic.json'), TID = topic.id;
const ideas = (arg('ideas') ? arg('ideas').split(',') : topic.ideas.map((x) => x.id));
const sheet = existsSync(join(O, 'sheet-main.json')) ? J('sheet-main.json') : null;

// ---------- read each lesson's screens in the app ----------
const db = { ['topics/' + TID]: topic };
const shelf = topic.readyMade && existsSync(join(ROOT, 'docs', 'shelves-' + topic.readyMade.shelf + '.json')) ? readJson('docs/shelves-' + topic.readyMade.shelf + '.json') : null;
if (shelf) db['shelves/' + topic.readyMade.shelf] = shelf;
const lessons = {}, guides = {};
// A refresher course's case file (its lessons read it in the frame).
if (existsSync(join(O, 'case.json'))) db[`topics/${TID}/case/file`] = J('case.json');
// --fresh: each lesson's working body (<iid>.body.final.html), so a reader sees an edit before it is assembled.
const fresh = process.argv.includes('--fresh');
// and its working texts (<iid>.lesson.verified.json, else .lesson.final.json: explanation, practice, what you're looking at).
const textOf = (i) => { if (!fresh) return null; for (const f of [`${i}.lesson.verified.json`, `${i}.lesson.final.json`]) if (existsSync(join(ROOT, DIR, f))) return JSON.parse(readFileSync(join(ROOT, DIR, f), 'utf8')); return null; };
const bodyOf = (i) => { const f = join(ROOT, DIR, `${i}.body.final.html`); return fresh && existsSync(f) ? readFileSync(f, 'utf8') : null; };
for (const i of ideas) { lessons[i] = J(`lesson-${i}.json`); if (bodyOf(i)) lessons[i] = Object.assign({}, lessons[i], { interactive: Object.assign({}, lessons[i].interactive, { html: bodyOf(i) }) }); if (textOf(i)) lessons[i] = Object.assign({}, lessons[i], { lesson: textOf(i) }); db[`topics/${TID}/lessons/${i}`] = lessons[i]; if (existsSync(join(O, `guide-${i}.json`))) { guides[i] = J(`guide-${i}.json`); db[`topics/${TID}/guide/${i}`] = guides[i]; } }
const app = await openApp({ width: 360, height: 800, file: APP, config: { db } });
const p = app.page;
await p.goto(app.url('#/'));
await app.booted();
const steps = {};
for (const i of ideas) {
  await p.goto(app.url(`#/t/${TID}/${i}`));
  await p.waitForSelector('iframe.kit-iframe', { timeout: 30000 });
  await p.waitForTimeout(1200);
  const fr = p.frames().find((f) => f !== p.mainFrame());
  steps[i] = await fr.evaluate(() => (typeof STEPS === 'undefined' ? null : STEPS.map((s) => {
    const opt = (o) => (o && typeof o === 'object' ? { t: o.t != null ? o.t : o.label != null ? o.label : JSON.stringify(o), right: !!o.right, hint: o.hint || '' } : { t: String(o), right: false, hint: '' });
    return { name: s.name || s.title || '', show: !!s.show || s.kind === 'show', kind: s.kind || (s.show ? 'show' : ''), text: s.text || s.say || '', read: s.read || '', task: s.task || s.q || s.prompt || '',
      opts: (Array.isArray(s.opts) ? s.opts : []).map(opt), want: s.want == null ? null : String(s.want), answer: s.answer == null ? null : String(s.answer), unit: s.unit || '',
      alabel: s.alabel || '', mark: s.mark || '', accept: (Array.isArray(s.accept) ? s.accept : s.accept != null ? [s.accept] : []).map(String), decimals: s.decimals, hint: s.hint || '', hints: s.hints || null,
      slips: (Array.isArray(s.slips) ? s.slips : s.slips && typeof s.slips === 'object' ? Object.keys(s.slips).map((k) => ({ value: k, hint: s.slips[k] })) : [])
        .map((x) => (x && typeof x === 'object' ? { value: String(x.value), hint: typeof x.hint === 'string' ? x.hint : '' } : { value: String(x), hint: '' })),
      why: s.why || '', written: s.written || null, review: !!s.review };
  })));
}
await app.close();

// ---------- the words ----------
const clean = (s) => String(s == null ? '' : s).replace(/\^\{([^}]+)\}/g, '^$1').replace(/`/g, '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
  .replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/_([^_\s][^_]*)_/g, '$1').replace(/\s+/g, ' ').trim();
const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const total = ideas.reduce((n, i) => n + (steps[i] ? steps[i].length : 0), 0);
const md = [];
md.push(`# ${topic.title}: the full course`);
md.push(`Exported from My University on ${date}. ${ideas.length} lessons, ${total} screens.`);
md.push('How a lesson works: each lesson is a run of screens. A demonstration screen explains one method in words and a moving picture. A question screen then asks Dan to use it. He types a number (or picks an option) and presses Check. A wrong first answer gets a hint (a named hint when it matches a usual slip). After a second wrong answer the worked answer is shown. Every lesson ends with Spot the slip: a worked answer with one wrong line to find. Below, each picture is described in words; a question\'s picture is described as it looks once solved (before he answers, it does not show the answer).');
md.push('## The course');
if (topic.hook) md.push(`**The question it sets out to answer:** ${clean(topic.hook)}`);
if (topic.oneBreath) md.push(`**In one breath:** ${clean(topic.oneBreath)}`);
md.push(topic.ideas.filter((x) => ideas.includes(x.id)).map((x, k) => `${k + 1}. **${clean(x.title)}**: ${clean(x.oneLine)}`).join('\n'));

for (const [k, i] of ideas.entries()) {
  const idea = topic.ideas.find((x) => x.id === i) || { title: i, oneLine: '' };
  const L = lessons[i].lesson || {}, list = steps[i] || [], g = guides[i];
  const alt = (name) => { const pg = g && g.pages.find((x) => x.name === name && x.alt); return pg ? clean(pg.alt) : ''; };
  md.push(`---\n## Lesson ${k + 1}: ${clean(idea.title)}`);
  md.push(`*${clean(idea.oneLine)}*`);
  list.forEach((s, n) => {
    const head = `### Screen ${n + 1} of ${list.length}: ${clean(s.name)}`;
    if (s.show) {
      md.push(`${head} (explanation)`);
      md.push(clean(s.text));
      const a = alt(s.name);
      if (a) md.push(`*Picture:* ${a}`);
      return;
    }
    // A refresher's Keep this card and its written (Section B) questions, from the lesson itself.
    if (s.kind === 'summary' && L.summary) {
      const sm = L.summary;
      md.push(`${head} (the Keep this card)`);
      md.push([sm.title && `**${clean(sm.title)}**`, sm.for && clean(sm.for), sm.rule && `**Rule:** ${clean(sm.rule)}`, sm.where && `**Where it lives:** ${clean(sm.where)}`].filter(Boolean).join('\n\n'));
      if ((sm.traps || []).length) md.push(sm.traps.map((t) => `- **Trap:** ${clean(typeof t === 'string' ? t : t.text)}`).join('\n'));
      return;
    }
    const wq = s.written && L.written ? L.written[typeof s.written === 'string' ? s.written : s.written.id] : null;
    if (wq) {
      md.push(`${head} (question, written answer marked by Claude)`);
      md.push(`**Question:** ${clean(wq.q)}`);
      md.push((wq.points || []).map((x) => `- **A point the answer should make:** ${clean(x.text)}`).join('\n') + (wq.model ? `\n- **Model answer:** ${clean(wq.model)}` : ''));
      return;
    }
    const kind = s.review ? 'question, Spot the slip' : s.kind === 'typed' ? 'question, typed answer' : s.kind === 'pick' ? 'question, pick one' : 'question';
    md.push(`${head} (${kind})`);
    md.push(`**Question:** ${clean(s.task)}`);
    // The guide keeps a question's picture as it is once answered (its answer showing).
    const a = alt(s.name);
    if (a) md.push(`*Picture once solved:* ${a}`);
    const out = [];
    if (s.kind === 'typed') {
      out.push(`- **Answer:** ${clean(s.want || (s.answer + (s.unit ? ' ' + s.unit : '')))}${s.alabel ? ` (the box: ${clean(s.alabel)}${s.unit ? ', in ' + s.unit : ''})` : ''}`);
      if (s.accept.length) out.push(`- **Also accepted:** ${s.accept.join(', ')}`);
    } else if (s.opts.length) {
      out.push(`- **Options:** ${s.opts.map((o) => clean(o.t)).join(' | ')}`);
      const right = s.want != null ? s.want : (s.opts.find((o) => o.right) || {}).t;
      out.push(`- **Right option:** ${clean(right)}`);
    }
    if (s.hint) out.push(`- **Hint (on a wrong first answer):** ${clean(s.hint)}`);
    s.slips.forEach((x) => out.push(`- **If he types ${x.value}:** ${clean(x.hint)}`));
    if (s.hints) Object.keys(s.hints).forEach((o) => out.push(`- **If he picks "${clean(o)}":** ${clean(s.hints[o])}`));
    s.opts.filter((o) => o.hint).forEach((o) => out.push(`- **If he picks "${clean(o.t)}":** ${clean(o.hint)}`));
    if (s.why) out.push(`- **Worked answer (shown after):** ${clean(s.why)}`);
    md.push(out.join('\n'));
  });
  if (L.practice && L.practice.text) { md.push('### Put it into practice'); md.push(String(L.practice.text).replace(/\*\*/g, '').trim()); }
  // The lesson's own texts outside its screens (his how-to book prints the explanation; Ask Claude
  // reads all of them), so a reader checks them against the screens too.
  if (L.explain && L.explain.text) { md.push('### The lesson\'s explanation (in his how-to book)'); md.push(String(L.explain.text).replace(/\*\*/g, '').trim()); }
  if (L.analogy && L.analogy.text) { md.push('### Think of it like this'); md.push(clean(L.analogy.text) + (L.analogy.breaks ? '\n\nWhere it breaks: ' + clean(L.analogy.breaks) : '')); }
  const it = L.interactive || {};
  if (it.whatAmILookingAt) { md.push('### What you\'re looking at'); md.push(String(it.whatAmILookingAt).replace(/\*\*/g, '').trim()); }
  if (it.ignores) { md.push('### What the pictures leave out'); md.push(clean(it.ignores)); }
  const src = (L.sources || []).filter((x) => x && (x.title || x.url));
  if (src.length) { md.push('### Sources'); md.push(src.map((x) => `- ${clean(x.title)}${x.url ? ' (' + x.url + ')' : ''}`).join('\n')); }
}
if (sheet && Array.isArray(sheet.sections)) {
  md.push('---\n## Formula sheet');
  sheet.sections.forEach((sx) => {
    md.push(`### ${clean(sx.title)}`);
    md.push((sx.rules || []).map((r) => `- **${clean(r.name)}:** ${clean(r.formula)}${r.symbols ? `. ${clean(r.symbols)}` : ''}${r.note ? `. ${clean(r.note)}` : ''}`).join('\n'));
    if ((sx.traps || []).length) md.push('Traps:\n' + sx.traps.map((t) => `- ${clean(typeof t === 'string' ? t : t.text)}`).join('\n'));
  });
}
const text = md.join('\n\n') + '\n';
writeFileSync(OUT + '.md', text);

// ---------- the PDF: the same words, laid out to read ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (s) => esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
const html = ['<!doctype html><meta charset="utf-8"><title>' + esc(topic.title) + '</title><style>',
  'body{font:11pt/1.5 Helvetica,Arial,sans-serif;color:#1d1f22;margin:0}h1{font-size:22pt;margin:0 0 6pt}h2{font-size:16pt;margin:18pt 0 4pt;page-break-after:avoid}',
  'h3{font-size:11.5pt;margin:12pt 0 3pt;page-break-after:avoid;color:#0b6a70}p{margin:4pt 0}ul,ol{margin:4pt 0 4pt 18pt;padding:0}li{margin:2pt 0}hr{border:0;border-top:1px solid #ccc;margin:16pt 0;page-break-after:always}em{color:#555}',
  '</style>'];
for (const block of md) {
  if (block.startsWith('---\n')) { html.push('<hr>'); md2(block.slice(4)); } else md2(block);
}
function md2(block) {
  if (/^# /.test(block)) html.push('<h1>' + inline(block.slice(2)) + '</h1>');
  else if (/^## /.test(block)) html.push('<h2>' + inline(block.slice(3)) + '</h2>');
  else if (/^### /.test(block)) html.push('<h3>' + inline(block.slice(4)) + '</h3>');
  else if (/^- /.test(block)) html.push('<ul>' + block.split('\n').map((l) => '<li>' + inline(l.replace(/^- /, '')) + '</li>').join('') + '</ul>');
  else if (/^\d+\. /.test(block)) html.push('<ol>' + block.split('\n').map((l) => '<li>' + inline(l.replace(/^\d+\. /, '')) + '</li>').join('') + '</ol>');
  else if (/\n- /.test(block)) { const [first, ...rest] = block.split('\n'); html.push('<p>' + inline(first) + '</p><ul>' + rest.map((l) => '<li>' + inline(l.replace(/^- /, '')) + '</li>').join('') + '</ul>'); }
  else html.push('<p>' + block.split('\n').map(inline).join('<br>') + '</p>');
}
if (process.argv.includes('--md-only')) { console.log(JSON.stringify({ md: OUT + '.md', lessons: ideas.length, screens: total, words: text.split(/\s+/).length })); process.exit(0); }
const pdfApp = await openApp({ width: 900, height: 1200, file: APP, config: { db: {} } });
await pdfApp.page.setContent(html.join('\n'), { waitUntil: 'load' });
await pdfApp.page.pdf({ path: OUT + '.pdf', format: 'A4', margin: { top: '16mm', bottom: '16mm', left: '16mm', right: '16mm' }, printBackground: true });
await pdfApp.close();
console.log(JSON.stringify({ md: OUT + '.md', pdf: OUT + '.pdf', lessons: ideas.length, screens: total, words: text.split(/\s+/).length }));
