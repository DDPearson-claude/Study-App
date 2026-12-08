#!/usr/bin/env node
// A steps lesson as a still guide to re-read, for its dossier chapter (Dan, 11 Oct: "a re-read guide
// with visuals, not a test to move on"). Mounts the lesson as the app does (light, reduced motion, so
// every demonstration opens finished) and walks its STEPS:
//   SHOW step -> {kind: 'show', text, svg, alt, section?}: its sentence and its finished picture (section: the
//                number of the explanation's part it teaches, from the step's `section`, laptop format);
//   DO step   -> {kind: 'example', task, answer, why, svg?, alt?, input?, options?, unit?}: the puzzle
//                as a worked example. When its answer is a button on screen (or a typed answer,
//                K.answer, typed into its field), the tool presses it and Check, and keeps the solved
//                picture; otherwise the example is words only. Version 2 (20 Oct, puzzles in the
//                app's review box): how the lesson asks it, `input` 'pick' with `options` (the
//                buttons he chose from, in screen order, the answer among them) or 'typed' (with the
//                field's `unit`); none for a drag or a colouring. A written step's page carries
//                `written` (its lesson.written id).
// A refresher lesson (lesson.summary, lesson.written; app/kit/REFRESHER.md) also gets its Keep this
// card as the guide's FIRST page, {kind: 'summary', title, for, rule, traps, where, figures:
// [{label, value}]} (case-file figures written out from <dir>/case.json), which the dossier's
// chapter opens on. Its Keep this step (kind 'summary') is left out of the walk, and a written
// step (kind 'written', written: id) becomes an example: the question and its model answer.
// The lesson is <dir>/<iid>.lesson.verified.json (else .lesson.final.json); its page is mounted with
// the lesson's written questions, summary and the case file, as the app mounts it.
// Pictures are the lesson's own <svg id="scene">, cloned with every computed style inlined, so they
// draw the same as a plain image (no script, no lesson CSS). Lesson markup *term* becomes [[term]].
// A step that shows more than its scene (drawn in HTML: a panel, a worked example's lines, a recall
// question's options, a Section A scenario and the parts carried forward) is kept as still HTML
// instead ({html}; alt: the words it shows): a copy of the step's area as it looks finished (a
// worked example's lines all shown, a demonstration at its end, a puzzle answered right), with its
// controls, inputs and its own sentence left out, no script and no handler, a canvas as its picture.
// The app draws it in a sandboxed frame on the kit's styles (53-read.js), in light, so it reads
// like the lesson and scales with the text size. A step whose STEPS entry has `read` (a sentence for
// reading it through, when its own words ask him to do something) takes that as its text.
//   node tools/course/guide.mjs --dir build/maths/fractions [--idea i3] [--app tests/out/kit-d4.html] [--answers]
// Writes <dir>/<iid>.guide.json for each idea with a body.final.html (or just --idea). --answers adds
// version 2's answers (each example's answer and how it is asked) to the guides already there and
// changes nothing else (mergeAnswers).
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { openApp } from '../harness/page.mjs';

function arg(name, dflt) { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : dflt; }
// A line drawn point by point (M then L, as plotted curves are) rewritten with relative steps to a
// tenth of a unit: each point is rounded first and the steps taken between rounded points, so the
// error never adds up. A path with any other command is left as it is.
function compactPath(d) {
  if (!/^\s*M[-\d.\s,eL]*$/.test(d)) return d;
  const toks = d.match(/[ML]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  const num = (v) => {
    let s = (Math.round(v * 10) / 10).toFixed(1).replace(/\.?0+$/, '');
    if (s === '-0' || s === '') s = '0';
    return s.replace(/^(-?)0\./, '$1.');
  };
  let out = '', cmd = null, mode = null, px = 0, py = 0;
  for (let i = 0; i < toks.length;) {
    if (toks[i] === 'M' || toks[i] === 'L') { cmd = toks[i++]; continue; }
    if (i + 1 >= toks.length || !cmd) return d;
    const x = Math.round(+toks[i] * 10) / 10, y = Math.round(+toks[i + 1] * 10) / 10; i += 2;
    const pair = (a, b) => { const sa = num(a), sb = num(b); return sa + (sb[0] === '-' ? '' : ' ') + sb; };
    if (cmd === 'M') { out += 'M' + pair(x, y); mode = 'M'; cmd = 'L'; }
    else { const p = pair(x - px, y - py); out += mode === 'l' ? (p[0] === '-' ? '' : ' ') + p : 'l' + p; mode = 'l'; }
    px = x; py = y;
  }
  return out;
}
// A plotted curve sampled every fraction of a pixel (a polyline of hundreds of points): each point
// that lies within 0.2 px of the straight line through the points kept either side of it is left
// out (Ramer-Douglas-Peucker), and the rest are written to a tenth. Nothing visible changes.
function compactPoints(pts) {
  const nums = (pts.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
  if (nums.length < 8 || nums.length % 2 || nums.some((v) => !isFinite(v))) return pts;
  const P = [];
  for (let i = 0; i < nums.length; i += 2) P.push([nums[i], nums[i + 1]]);
  const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1;
  const stack = [[0, P.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = P[a], [bx, by] = P[b], dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
    let far = -1, fd = 0.2;
    for (let i = a + 1; i < b; i++) {
      const d = len ? Math.abs(dy * (P[i][0] - ax) - dx * (P[i][1] - ay)) / len : Math.hypot(P[i][0] - ax, P[i][1] - ay);
      if (d > fd) { fd = d; far = i; }
    }
    if (far > 0) { keep[far] = 1; stack.push([a, far], [far, b]); }
  }
  const num = (v) => { let s = (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, ''); return s === '-0' ? '0' : s; };
  return P.filter((p, i) => keep[i]).map((p) => num(p[0]) + ',' + num(p[1])).join(' ');
}
function compactSvg(svg) {
  const hex = (n) => Number(n).toString(16).padStart(2, '0');
  return svg
    .replace(/ d="([^"]*)"/g, (m, d) => ' d="' + compactPath(d) + '"')
    .replace(/(<polyline\b[^>]*?) points="([^"]*)"/g, (m, tag, pts) => tag + ' points="' + compactPoints(pts) + '"')
    .replace(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/g, (m, r, g, b) => {
      const h = hex(r) + hex(g) + hex(b);
      return '#' + (h[0] === h[1] && h[2] === h[3] && h[4] === h[5] ? h[0] + h[2] + h[4] : h);
    })
    .replace(/>\s+</g, '><')
    .replace(/^(<svg\b[^>]*>)([\s\S]*)$/, (m, open, rest) => {
      // Each style used more than once becomes a class in one <style> inside the picture.
      const seen = {};
      rest.replace(/ style="([^"]*)"/g, (x, st) => { seen[st] = (seen[st] || 0) + 1; return x; });
      const names = {}, css = [];
      Object.keys(seen).filter((st) => seen[st] > 1).forEach((st, k) => { names[st] = 's' + k.toString(36); css.push('.' + names[st] + '{' + st + '}'); });
      if (!css.length) return m;
      const body = rest.replace(/(<[a-zA-Z][^>]*?) style="([^"]*)"/g, (x, tag, st) => (names[st] && !/\sclass="/.test(tag) ? tag + ' class="' + names[st] + '"' : x));
      return open + '<style>' + css.join('').replace(/&quot;/g, '"') + '</style>' + body;
    });
}
const dir = arg('dir');
if (!dir) { console.error('usage: guide.mjs --dir <build dir> [--idea iN] [--app kit.html]'); process.exit(2); }
const appFile = resolve(arg('app', 'tests/out/kit-d4.html'));
const ideas = arg('idea') ? [arg('idea')] : readdirSync(dir).filter((f) => /^i\d+\.body\.final\.html$/.test(f)).map((f) => f.split('.')[0]).sort((a, b) => +a.slice(1) - +b.slice(1));
const terms = (s) => String(s || '').replace(/\*\*([^*\n]+)\*\*/g, '\u0000$1\u0001').replace(/\*([^*\n]+)\*/g, '[[$1]]').replace(/\u0000([^\u0001]*)\u0001/g, '**$1**');
// Words that only make sense in the quiz, never in a guide (Dan, 20 Oct): a sentence that tells him
// to act on the screen ("Drag a card…", "Tap a row to read why.", "Work each step yourself first,
// then show it…"), or one that names a quiz control or its rules ("Skip to the practice", "two
// wrong tries", "on to screen 2"). The same patterns take them out of a still (CAPTURE).
const QUIZ_SENTENCE = /^(drag|tap|press|click|choose|pick|slide|swipe|touch|try (it|again|another|a different)|work (each|it|out)(?!\s*:|\s+(?:(?:is|was|equals)\b|=))|check yours|have a go|move (the|a|either|one))\b/i;
const QUIZ_ANYWHERE = /\b(skip to the practice|refresh the why|two wrong tries|on to (screen|step) \d+|(press|tap|click) (check|show|why|continue|next)|drag (the|a|either|one|it)\b)/i;
// A guide page's words without them, reporting what went (the lesson's own words should say it in a
// `read` sentence instead).
const dropped = [];
function clean(s, where) {
  const text = String(s || '');
  // Sentences end at . ! or ? before a space or the end, so "p.10" and "8.22 A" stay whole.
  const parts = (text.match(/[^]*?(?:[.!?]+["')\]]?(?=\s|$)|$)\s*/g) || [text]).filter(Boolean);
  const kept = parts.filter((x) => { const bad = QUIZ_SENTENCE.test(x.trim()) || QUIZ_ANYWHERE.test(x); if (bad) dropped.push(where + ': "' + x.trim() + '"'); return !bad; });
  const out = kept.join('').trim();
  // Never a page with no words: a task that is all instruction stays, and the build is told.
  if (!out && text.trim()) { dropped.push(where + ': kept, as it is all its words'); return text.trim(); }
  return out;
}
// Leftovers a reader should never see: lesson markup, ids, code, entities, unfinished figures.
function lint(p) {
  const words = [p.text, p.task, p.answer, p.why, p.title, p.for, p.rule, p.where].concat((p.traps || []).map((t) => t.text)).filter(Boolean).join(' \n ');
  const found = [];
  if (/\bundefined\b|\bNaN\b|\[object Object\]/.test(words)) found.push('"undefined" or "NaN"');
  if (/(^|[^*])\*[^*\s][^*\n]*\*(?!\*)/.test(words.replace(/\*\*[^*\n]+\*\*/g, ''))) found.push('lesson *markup*');
  if (/&[a-z]+;|&#\d+;/i.test(words)) found.push('an HTML entity');
  if (/<\/?[a-z][^>]*>/i.test(words)) found.push('HTML');
  if (/\bK\.[a-z]+\(|\{\s*"|\bl\d+\.[A-Za-z]\.[\w.]+/.test(words)) found.push('code, JSON or a figure id');
  return found;
}
// An example's question. A DO step's `read` sentence stands in for its task only when it is a
// question for reading (its task asks him to act on the screen); one that gives the answer away is
// not a question, so the task stays (and the build is told).
function exampleTask(d, answer) {
  const flat = (x) => String(x || '').replace(/\s+/g, ' ').trim().toLowerCase();
  if (d.read && answer && flat(d.read).includes(flat(answer))) {
    console.warn('  ' + d.name + ': its read sentence gives the answer (' + answer + '); the task is kept as the question');
    return terms(clean(d.task, d.name));
  }
  return terms(clean(d.read || d.task, d.name));
}
const readJson = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
const lessonIn = (x) => (x && x.lesson && typeof x.lesson === 'object' && 'status' in x ? x.lesson : x);
const caseFile = readJson(join(dir, 'case.json'));
// The summary card as the guide's first page: figures named by case-file id written out.
function summaryPage(sum) {
  if (!sum || typeof sum !== 'object' || !sum.title) return null;
  const all = caseFile ? [].concat(caseFile.givens || [], caseFile.figures || []) : [];
  const figures = (Array.isArray(sum.figures) ? sum.figures : []).map((f) => {
    if (typeof f !== 'string') return { label: String(f.label || ''), value: String(f.text || f.value || '') };
    const c = all.find((x) => x && x.id === f);
    if (!c) throw new Error('summary figure "' + f + '" is not in ' + join(dir, 'case.json'));
    return { label: String(c.label), value: c.text ? String(c.text) : String(c.value) + (c.unit ? ' ' + c.unit : '') };
  });
  const out = { kind: 'summary', title: sum.title, for: sum.for || '', rule: sum.rule || '', traps: (sum.traps || []).map((t) => ({ text: t.text, cite: t.cite || '' })), where: sum.where || '', figures };
  if (sum.figuresLabel || (caseFile && caseFile.title && figures.length)) out.figuresLabel = sum.figuresLabel || caseFile.title + ' so far';
  return out;
}

// Runs in the lesson frame: the scene as a standalone SVG string with computed styles inlined.
const SNAP = `(() => {
  // The step's picture: the lesson's <svg id="scene"> (or the pictures inside a #scene that wraps
  // them), with every other picture the step shows beside it (a trace, a dial, a plot under a
  // circuit: Dan's read-through lost them when only the largest was kept, 1 Nov). Small ones (a
  // legend's swatch, an icon) and anything in a button are left out. Several are laid out as on
  // screen, in one picture.
  const vis = (s) => { const r = s.getBoundingClientRect(), cs = getComputedStyle(s); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity !== 0 && !s.closest('button, [hidden]') && !(s.parentElement && s.parentElement.closest('svg')); };
  const big = (s) => { const r = s.getBoundingClientRect(); return r.width >= 60 && r.height >= 40 && r.width * r.height >= 4000; };
  const scene = document.getElementById('scene');
  let list = [...document.querySelectorAll('svg')].filter((s) => vis(s) && big(s));
  // A hidden scene gives way to the pictures the step does show (complex numbers i3, i4: 2 Nov).
  if (scene && scene.tagName.toLowerCase() === 'svg') { if (vis(scene) && !list.includes(scene)) list.unshift(scene); }
  else if (scene && !scene.querySelector('svg')) list = [];
  if (!list.length) return null;
  // In page order, top to bottom, then left to right.
  list.sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return ra.top - rb.top || ra.left - rb.left; });
  const props = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'font-family', 'font-size', 'font-weight', 'font-style', 'letter-spacing', 'text-anchor', 'dominant-baseline', 'paint-order', 'visibility', 'display'];
  const keep = { 'fill-opacity': '1', 'stroke-opacity': '1', opacity: '1', 'font-style': 'normal', 'letter-spacing': 'normal', 'stroke-linecap': 'butt', 'stroke-linejoin': 'miter', 'stroke-dasharray': 'none', 'paint-order': 'normal', visibility: 'visible', 'dominant-baseline': 'auto' };
  // One picture, its computed styles inlined; its viewBox widened a little (at most 40 units a
  // side) where its own drawing runs past it, so a label at the edge is not cut off in the image.
  function prep(src) {
    const copy = src.cloneNode(true), a = [src].concat([...src.querySelectorAll('*')]), b = [copy].concat([...copy.querySelectorAll('*')]);
    a.forEach((el, i) => {
      const cs = getComputedStyle(el), out = b[i];
      // A pattern, gradient, clip or marker is never drawn itself, so it is kept whatever its style says.
      const def = el !== src && el.closest('defs, pattern, clipPath, mask, marker, linearGradient, radialGradient, symbol, filter');
      if (!def && (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0)) { out.remove(); return; }
      // Inherited settings are written only where they differ from the parent's, which keeps a picture small.
      const pcs = el === src ? null : getComputedStyle(el.parentElement);
      const style = props.filter((p) => p !== 'display' && p !== 'visibility').map((p) => [p, cs.getPropertyValue(p)])
        .filter(([p, v]) => v && keep[p] !== v && !(pcs && p !== 'opacity' && pcs.getPropertyValue(p) === v))
        .map(([p, v]) => p + ':' + v.replace(/url\\("?[^#")]*#([^")]+)"?\\)/g, 'url(#$1)').replace(/(\\d+\\.\\d{2})\\d+/g, '$1')).join(';');
      if (out.id) out.setAttribute('data-keep-id', out.id);
      ['class', 'style', 'tabindex', 'role', 'aria-pressed', 'aria-label', 'id', 'focusable'].forEach((k) => out.removeAttribute(k));
      if (style) out.setAttribute('style', style);
    });
    // Ids go, except those a fill, stroke, clip, mask, marker or use points at (a hatch pattern, a
    // ruler's window): without them the picture lost its hatching and clipping (2 Nov).
    const used = new Set();
    b.forEach((n) => { if (!n.attributes) return; [...n.attributes].forEach((at) => { const re = /url\\(#([^)]+)\\)|^#(.+)$/g; let m; while ((m = re.exec(at.value))) used.add(m[1] || m[2]); }); });
    b.forEach((n) => { if (n.getAttribute && n.hasAttribute('data-keep-id')) { if (used.has(n.getAttribute('data-keep-id'))) n.setAttribute('id', n.getAttribute('data-keep-id')); n.removeAttribute('data-keep-id'); } });
    const r = src.getBoundingClientRect();
    const v0 = src.viewBox && src.viewBox.baseVal && src.viewBox.baseVal.width ? src.viewBox.baseVal : { x: 0, y: 0, width: r.width, height: r.height };
    let x0 = v0.x, y0 = v0.y, x1 = v0.x + v0.width, y1 = v0.y + v0.height;
    try {
      // Only what is drawn counts: hit areas and see-through shapes are left out of the measure.
      let bx = null;
      [...src.querySelectorAll('text, path, line, rect, circle, ellipse, polyline, polygon, use, image')].forEach((el) => {
        if (el.closest('defs, clipPath, mask, marker, pattern, symbol') || el.matches('rect.hit, [fill="transparent"]')) return;
        const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return;
        if (el.closest('[clip-path]')) return;
        const rm = src.getScreenCTM && src.getScreenCTM(); if (!rm || !el.getScreenCTM()) return;
        const bb = el.getBBox(), inv = rm.inverse().multiply(el.getScreenCTM());
        [[bb.x, bb.y], [bb.x + bb.width, bb.y], [bb.x, bb.y + bb.height], [bb.x + bb.width, bb.y + bb.height]].forEach(([px, py]) => {
          const q = new DOMPoint(px, py).matrixTransform(inv), ux = q.x, uy = q.y;   // in the picture's own units
          bx = bx ? { x0: Math.min(bx.x0, ux), y0: Math.min(bx.y0, uy), x1: Math.max(bx.x1, ux), y1: Math.max(bx.y1, uy) } : { x0: ux, y0: uy, x1: ux, y1: uy };
        });
      });
      const PAD = 3, MAX = 40;
      if (bx) {
        if (bx.x0 < x0 && x0 - bx.x0 <= MAX) x0 = Math.floor(bx.x0 - PAD);
        if (bx.y0 < y0 && y0 - bx.y0 <= MAX) y0 = Math.floor(bx.y0 - PAD);
        if (bx.x1 > x1 && bx.x1 - x1 <= MAX) x1 = Math.ceil(bx.x1 + PAD);
        if (bx.y1 > y1 && bx.y1 - y1 <= MAX) y1 = Math.ceil(bx.y1 + PAD);
      }
    } catch (e) { /* measured as it is */ }
    const vb = { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
    copy.removeAttribute('xmlns');
    try { copy.removeAttributeNS('http://www.w3.org/2000/xmlns/', 'xmlns'); } catch (e) { /* none */ }
    copy.setAttribute('viewBox', [vb.x, vb.y, vb.width, vb.height].join(' '));
    copy.querySelectorAll('rect.hit, [fill="transparent"]').forEach((n) => n.remove());
    // Where it sits on screen once widened, in px.
    const k = r.width / v0.width;
    return { copy, vb, rect: { x: r.left + (vb.x - v0.x) * k, y: r.top + (vb.y - v0.y) * (r.height / v0.height), w: vb.width * k, h: vb.height * (r.height / v0.height) }, alt: src.getAttribute('aria-label') || '' };
  }
  const parts = list.map(prep).filter((p) => p.copy.querySelector('path, rect, circle, ellipse, line, polyline, polygon, text, image, use'));
  // Nothing left to see (a step whose picture is all HTML, as a refresher's recall question is): no picture.
  if (!parts.length) return null;
  let out;
  if (parts.length === 1) {
    out = parts[0].copy;
    out.setAttribute('width', parts[0].vb.width); out.setAttribute('height', parts[0].vb.height);
  } else {
    // Words that sat between the pictures on screen are not in the image: a gap they leave is
    // closed to 16 px, so the pictures read as one figure. Side-by-side pictures keep their places.
    let bottom = -Infinity, shift = 0;
    parts.forEach((p) => { const gap = p.rect.y - shift - bottom; if (bottom > -Infinity && gap > 16) shift += gap - 16; p.rect.y -= shift; bottom = Math.max(bottom, p.rect.y + p.rect.h); });
    const X = Math.min(...parts.map((p) => p.rect.x)), Y = Math.min(...parts.map((p) => p.rect.y));
    const W = Math.max(...parts.map((p) => p.rect.x + p.rect.w)) - X, H = Math.max(...parts.map((p) => p.rect.y + p.rect.h)) - Y;
    out = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const f = (n) => Math.round(n * 10) / 10;
    out.setAttribute('viewBox', '0 0 ' + f(W) + ' ' + f(H)); out.setAttribute('width', f(W)); out.setAttribute('height', f(H));
    const font = getComputedStyle(parts[0].copy.ownerDocument.body).fontFamily;
    if (font) out.setAttribute('style', 'font-family:' + font);
    parts.forEach((p) => { p.copy.setAttribute('x', f(p.rect.x - X)); p.copy.setAttribute('y', f(p.rect.y - Y)); p.copy.setAttribute('width', f(p.rect.w)); p.copy.setAttribute('height', f(p.rect.h)); out.appendChild(p.copy); });
  }
  // XMLSerializer, not outerHTML: outerHTML writes &nbsp;, which a standalone SVG image cannot parse.
  // Numbers are shortened to two places only inside attributes (coordinates, sizes), never in the
  // words drawn: a label of 0.7071 stays 0.7071 (it read 0.70 until 1 Nov).
  let svg = new XMLSerializer().serializeToString(out).replace(/\\s{2,}/g, ' ').replace(/="([^"]*)"/g, (m, v) => '="' + v.replace(/(\\d+\\.\\d{2})\\d+/g, '$1') + '"');
  if (!/^<svg[^>]*\\sxmlns="/.test(svg)) svg = svg.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  const bad = new DOMParser().parseFromString(svg, 'image/svg+xml').querySelector('parsererror');
  if (bad) throw new Error('picture is not valid SVG: ' + bad.textContent.slice(0, 120));
  return { svg, alt: parts.map((p) => p.alt).filter(Boolean).join(' ') };
})()`;

// Runs in the lesson frame (after the step is set and finished): hides what is not to be read
// (controls, inputs, the step's own words, a choice's options, which the read-through lists itself,
// and the scenario once an earlier page has shown it), takes out words that only make sense in the
// quiz (an instruction to drag or tap, a "Right." or "Still there." verdict), and says whether the
// step shows anything beyond its scene, and where. A step left with an empty box (a lane whose
// cards were never placed, a panel waiting for a move) is not kept as a still at all: it would read
// as a blank picture (Dan, 20 Oct). -> {need, empty, rect: {x, y, width, height} in the frame, html,
// alt}. __gRestore() undoes it.
const CAPTURE = `(([texts, show, sceneEmpty, o]) => {
  const norm = (x) => String(x || '').replace(/\\*\\*?|\\[\\[|\\]\\]/g, '').replace(/\\s+/g, ' ').trim().toLowerCase();
  const own = texts.map(norm).filter(Boolean);
  const options = (o.options || []).map(norm);
  const CTRL = /^(check|why\\??|hide why|back|continue|next|replay|play|pause|carry on|spin|start again|done|finish( the lesson)?|show me|refresh the why|skip to the practice|another go|model answer|check my answer|show the next step|show the next line|reset|try again)$/i;
  const gone = [], edited = [];
  const hide = (el) => { if (!el || el.dataset.gHid) return; el.dataset.gHid = el.style.getPropertyValue('display') || '-'; el.style.setProperty('display', 'none', 'important'); gone.push(el); };
  window.__gRestore = () => {
    edited.forEach(([n, t]) => { n.textContent = t; });
    gone.forEach((el) => { const v = el.dataset.gHid; delete el.dataset.gHid; if (v === '-') el.style.removeProperty('display'); else el.style.setProperty('display', v); });
  };
  const seen = (el) => !!el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden';
  document.querySelectorAll('.k-stepper, .k-field, .k-controls, .k-answer, .k-written, .k-summary, .k-kept, input, textarea, select, .caption, .lead').forEach(hide);
  if (o.scenarioSeen) document.querySelectorAll('.k-scen').forEach(hide);
  // Buttons: the kit's own (K.button: a control, never part of the picture) on a demonstration,
  // a choice's options, and anything that reads as a control. A lesson's own drawn pieces (cards
  // placed in lanes) stay: they are the picture.
  document.querySelectorAll('button').forEach((b) => {
    const t = norm(b.textContent), said = window.__gSaid ? norm(window.__gSaid(b)) : t;
    if (CTRL.test(t) || options.includes(t) || options.includes(said) || (show && b.classList.contains('k-btn'))) hide(b);
  });
  // The step's own words are the guide page's text; a step counter is the read-through's own.
  [...document.body.querySelectorAll('*')].forEach((el) => {
    if (!seen(el) || el.closest('svg')) return;
    const t = norm(el.textContent);
    // (Its words as they read, too: a stacked fraction is 5/8 in the step's text, "58" in textContent.)
    if (t && (own.includes(t) || /^(step|lesson|screen) \\d+ of \\d+\\b/.test(t) || (window.__gSaid && own.includes(norm(window.__gSaid(el)))))) hide(el);
  });
  // Words only for the quiz: an instruction ("Drag a card…", "Tap a row to read why."), a verdict
  // ("Right.", "That's it:", "Still there."). Edited in place (restored after), so the copy below
  // and its alt never carry them; an element left with no words and nothing drawn goes.
  const QUIZ = new RegExp(${JSON.stringify(QUIZ_SENTENCE.source)}, 'i'), QUIZ_ANY = new RegExp(${JSON.stringify(QUIZ_ANYWHERE.source)}, 'i');
  const VERDICT = /^(right|correct|that's it|that is it|still there|spot on|exactly|well done|yes)\\s*([.!:,]|—|-)\\s*/i;
  const bare = (el) => !el.textContent.trim() && !el.querySelector('svg, img, canvas');
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), nodes = [];
  for (let n = tw.nextNode(); n; n = tw.nextNode()) if (n.parentElement && !n.parentElement.closest('script, style') && n.textContent.trim()) nodes.push(n);
  nodes.forEach((n) => {
    const was = n.textContent;
    const parts = (was.match(/[^]*?(?:[.!?]+["')\\]]?(?=\\s|$)|$)\\s*/g) || [was]).filter(Boolean);
    let now = parts.filter((x) => !QUIZ.test(x.trim()) && !QUIZ_ANY.test(x)).join('');
    if (VERDICT.test(now.trim()) && !n.parentElement.closest('svg')) { now = now.trim().replace(VERDICT, ''); now = now.charAt(0).toUpperCase() + now.slice(1); }
    if (/^(right|correct|that's it|still there|spot on|exactly|well done)$/i.test(now.trim())) now = '';
    if (now === was) return;
    edited.push([n, was]); n.textContent = now;
    if (now.trim()) return;
    let el = n.parentElement;
    if (!el || el === document.body || el.closest('svg') || !bare(el)) return;
    while (el.parentElement && el.parentElement !== document.body && bare(el.parentElement)) el = el.parentElement;
    hide(el);
  });
  // A row of controls left empty goes too, so no blank band is kept.
  document.querySelectorAll('.row, .k-anim').forEach((el) => { if (seen(el) && ![...el.querySelectorAll('*')].some((x) => seen(x) && (x.children.length === 0 ? (x.textContent.trim() || /^(svg|img|canvas)$/i.test(x.tagName)) : false))) hide(el); });
  // An empty box: one drawn (a fill or a border), at least 40 px each way, with no words and
  // nothing drawn inside it. The still would show it blank, so the step is not kept as one.
  const filled = (cs) => (cs.backgroundColor && !/rgba\\(0, 0, 0, 0\\)|transparent/.test(cs.backgroundColor)) || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0;
  const empty = [...document.body.querySelectorAll('*')].some((el) => {
    if (el.closest('svg') || !seen(el) || /^(svg|img|canvas|button|input|textarea|select)$/i.test(el.tagName)) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 40 || r.height < 40 || !filled(getComputedStyle(el))) return false;
    return ![...el.querySelectorAll('svg, img, canvas')].some(seen) && !el.innerText.trim();
  });
  const scene = document.getElementById('scene') || [...document.querySelectorAll('svg')].filter((s) => { const r = s.getBoundingClientRect(), cs = getComputedStyle(s); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden' && !s.closest('button') && !(s.parentElement && s.parentElement.closest('svg')); }).sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return rb.width * rb.height - ra.width * ra.height; })[0];
  let extra = false, any = false, box = null;
  const add = (r) => { if (!r.width || !r.height) return; box = box ? { l: Math.min(box.l, r.left), t: Math.min(box.t, r.top), r: Math.max(box.r, r.right), b: Math.max(box.b, r.bottom) } : { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const el = n.parentElement;
    if (!n.textContent.trim() || !el || !seen(el) || el.closest('script, style')) continue;
    if (el.closest('svg') && scene && scene.contains(el)) continue;
    const range = document.createRange(); range.selectNodeContents(n);
    [...range.getClientRects()].forEach(add);
    any = true;
    if (!el.closest('[aria-live], .why, button')) extra = true;
  }
  // Pictures and panels: graphics other than an empty scene, and boxes with a fill or a border.
  [...document.body.querySelectorAll('*')].forEach((el) => {
    if (!seen(el) || el.closest('script, style')) return;
    if (/^(svg|img|canvas)$/i.test(el.tagName) && !el.closest('svg svg')) { if (!(el === scene && sceneEmpty)) { add(el.getBoundingClientRect()); if (el !== scene && !(scene && scene.contains(el))) extra = true; } return; }
    const cs = getComputedStyle(el);
    if (el.closest('svg')) return;
    if ((cs.backgroundColor && !/rgba\\(0, 0, 0, 0\\)|transparent/.test(cs.backgroundColor) && el !== document.body) || parseFloat(cs.borderTopWidth) > 0) add(el.getBoundingClientRect());
  });
  const need = !empty && !!box && (sceneEmpty ? any : extra);
  const W = document.documentElement.clientWidth, pad = 8;
  const rect = box ? { x: Math.max(0, box.l - pad), y: Math.max(0, box.t - pad), width: Math.min(W, box.r + pad) - Math.max(0, box.l - pad), height: box.b - box.t + 2 * pad } : null;
  let html = '';
  if (need) {
    // The step as still HTML: a copy of what is shown, nothing else (another step's parts, what was
    // hidden above), no script and no handler; a canvas becomes its picture. The app draws it in a
    // sandboxed frame on the kit's styles (53-read.js), never in its own page.
    const src = [document.body].concat([...document.body.querySelectorAll('*')]);
    const copy = document.body.cloneNode(true), dst = [copy].concat([...copy.querySelectorAll('*')]), drop = [];
    src.forEach((el, i) => {
      const out = dst[i], tag = el.tagName.toLowerCase();
      if (tag === 'script' || tag === 'noscript' || tag === 'template' || tag === 'iframe' || tag === 'style') { drop.push(out); return; }
      if (el !== document.body && !el.closest('svg') && !el.getClientRects().length) { drop.push(out); return; }
      if (tag === 'canvas') {
        try {
          const r = el.getBoundingClientRect(), im = document.createElement('img');
          im.src = el.toDataURL('image/png'); im.alt = el.getAttribute('aria-label') || '';
          im.setAttribute('style', 'display:block;width:' + Math.round(r.width) + 'px;height:' + Math.round(r.height) + 'px;max-width:100%');
          drop.push([out, im]);
        } catch (e) { drop.push(out); }
        return;
      }
      [...out.attributes].forEach((a) => { const n = a.name.toLowerCase(); if (n.indexOf('on') === 0 || n === 'tabindex' || n === 'data-g-hid' || n === 'contenteditable' || n === 'href') out.removeAttribute(a.name); });
      if (tag === 'button' || tag === 'a') out.setAttribute('tabindex', '-1');
    });
    drop.forEach((x) => { if (Array.isArray(x)) x[0].replaceWith(x[1]); else x.remove(); });
    html = copy.innerHTML.replace(/<!--[\\s\\S]*?-->/g, '').replace(/>\\s+</g, '><').trim();
  }
  // The alt says what the still shows, cut at a sentence end, never mid-word.
  const words = need ? document.body.innerText.replace(/\\s+/g, ' ').trim() : '';
  let alt = words;
  if (alt.length > 600) { const cut = alt.slice(0, 600), end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; ')); alt = end > 200 ? cut.slice(0, end + 1) : cut.replace(/\\s+\\S*$/, '') + '…'; }
  // Choices on the screen that nobody chose (a second question on the step, answered before or
  // after its main one): the still would show them as if waiting for him. Reported, so the step's
  // \`still\` can answer them.
  const open = [];
  document.querySelectorAll('button').forEach((b) => {
    if (!seen(b) || b.closest('svg') || !b.classList.contains('k-btn')) return;
    const row = [...b.parentElement.querySelectorAll(':scope > button.k-btn')].filter(seen);
    if (row.length >= 2 && row[0] === b && !row.some((x) => x.getAttribute('aria-pressed') === 'true')) open.push(row.map((x) => (window.__gSaid ? window.__gSaid(x) : x.textContent).replace(/\s+/g, ' ').trim()).join(' | '));
  });
  return { need, empty, rect, html, alt, words, open };
})`;
// Runs in the lesson frame, once a lesson is mounted: window.__gSaid(el), an element's words as they
// read on screen. Its text, except that a fraction drawn stacked (two short pieces of maths, one
// above the other, with no "/" between them: the fractions lessons build 5/8 from two spans) reads
// "5/8", set off by a space from a whole number or word beside it ("5 1/3", "1/2 inch"). Read by
// textContent alone the bar was lost, and 5/8 read "58" (13 Nov). Anything else reads as textContent.
const SAID = `(() => {
  const MATH = /^[\\w.,()+\\-−×·²³√π ]{1,12}$/;
  const piece = (el) => { const t = el.textContent.trim(); return MATH.test(t) && !/[A-Za-z]{3,}/.test(t); };
  const stacked = (a, b) => {
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    return ra.height > 0 && rb.height > 0 && rb.top >= ra.top + ra.height / 2 && rb.left < ra.right && rb.right > ra.left;
  };
  const read = (el) => {
    let out = '';
    el.childNodes.forEach((c) => {
      if (c.nodeType === 3) { out += c.textContent; return; }
      if (c.nodeType !== 1) return;
      const kids = [...c.children].filter((k) => k.textContent.trim());
      const loose = [...c.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (kids.length === 2 && !loose && !c.textContent.includes('/') && kids.every(piece) && stacked(kids[0], kids[1])) out += '\\u0001' + kids[0].textContent.trim() + '/' + kids[1].textContent.trim() + '\\u0002';
      else out += read(c);
    });
    return out;
  };
  window.__gSaid = (el) => read(el).replace(/\\u0002\\u0001/g, ' ').replace(/([0-9A-Za-z])\\u0001/g, '$1 ').replace(/\\u0002([0-9A-Za-z])/g, ' $1').replace(/[\\u0001\\u0002]/g, '');
})()`;
// A step finished as the lesson shows it at its end: every "Show…" button pressed until none is left.
const FINISH = `(async () => {
  for (let k = 0; k < 24; k++) {
    const b = [...document.querySelectorAll('button')].find((x) => x.offsetParent !== null && !x.disabled && /^(show|reveal)\\b/i.test(x.textContent.trim()) && !/^show me$/i.test(x.textContent.trim()));
    if (!b) break;
    b.click();
    await new Promise((r) => setTimeout(r, 120));
  }
})()`;

// --answers: an existing guide gets only each example's answer and how it is asked (input, options,
// unit), and each written page its question's id, as version 2 (or the version it has); nothing
// else in it changes, so a course's guides can be brought up to date without drawing their
// pictures again.
const onlyAnswers = process.argv.includes('--answers');
function mergeAnswers(iid, found) {
  const file = join(dir, iid + '.guide.json');
  if (!existsSync(file)) { console.error(iid, 'no guide to add answers to:', file); process.exitCode = 1; return; }
  const text = readFileSync(file, 'utf8'), guide = JSON.parse(text);
  const have = guide.pages.filter((p) => p && p.kind === 'example'), now = found.filter((p) => p.kind === 'example');
  // The same examples: as many, named the same, in the same order, each asking the same question.
  // A question the guide words more fully counts as the same (its task, which this never changes,
  // kept a sentence such as "Work out `10 ÷ (3 + j4)`." that clean() now takes for a quiz
  // instruction: complex numbers 2, 3, 4, 6 and 8, 13 Nov).
  const flat = (x) => String(x || '').replace(/\s+/g, ' ').trim();
  const same = (p, q) => (p.name || '') === (q.name || '') && (p.task === q.task || (!!flat(q.task) && flat(p.task).includes(flat(q.task))));
  if (have.length !== now.length || have.some((p, k) => !same(p, now[k]))) {
    const k = have.length !== now.length ? -1 : have.findIndex((p, j) => !same(p, now[j]));
    console.error(iid, 'the guide\'s worked examples are not the lesson\'s any more: run guide.mjs without --answers' + (k < 0 ? ' (' + have.length + ' examples, the lesson has ' + now.length + ')' : ' (' + (have[k].name || 'example ' + (k + 1)) + ': "' + have[k].task + '" is now "' + now[k].task + '")')); process.exitCode = 1; return;
  }
  have.forEach((p, k) => {
    // Its answer too, when the lesson now gives one (an option's index read as its words: 13 Nov);
    // an answer is never blanked.
    if (now[k].answer) p.answer = now[k].answer;
    for (const key of ['input', 'options', 'unit', 'written']) delete p[key];
    for (const key of ['input', 'options', 'unit', 'written']) if (now[k][key] != null) p[key] = now[k][key];
  });
  guide.v = Math.max(2, Number(guide.v) || 1);
  const out = JSON.stringify(guide) + '\n';
  if (Buffer.byteLength(out) > 250 * 1024) { console.error(iid, 'guide over 250 KB with its answers'); process.exitCode = 1; return; }
  writeFileSync(file, out);
  console.log(iid, 'examples', have.length, 'typed', have.filter((p) => p.input === 'typed').length, 'picked', have.filter((p) => p.input === 'pick').length, 'written', have.filter((p) => p.written).length);
}
// Stills are laid out at the width a 360 px phone gives the read-through's column (328 px; 16 px
// gutters), and the app scales them from there like a picture (53-read.js still()).
const STILL_W = 328;
const app = await openApp({ width: 390, height: 900, file: appFile });
await app.page.emulateMedia({ reducedMotion: 'reduce' });
await app.page.goto(app.url('#/__eval'));
for (const iid of ideas) {
  const body = readFileSync(join(dir, iid + '.body.final.html'), 'utf8');
  const lesson = lessonIn(readJson(join(dir, iid + '.lesson.verified.json')) || readJson(join(dir, iid + '.lesson.final.json')) || {});
  const ctx = { kase: caseFile, lesson: lesson.written || lesson.summary ? { written: lesson.written || null, summary: lesson.summary || null } : null };
  await app.page.evaluate(async ([html, c]) => {
    await U.rt.ready;
    document.documentElement.dataset.muTheme = 'light';
    const shell = document.getElementById('app'); if (shell) shell.style.display = 'none';
    document.querySelectorAll('.guide-host').forEach((n) => n.remove());
    const box = document.createElement('div'); box.className = 'guide-host'; box.style.cssText = 'width:' + (c.stillW + 2) + 'px;margin:0 auto';
    document.body.appendChild(box);
    window.__g = U.sandbox.mount(box, { html, kase: c.kase, lesson: c.lesson });
    await Promise.race([window.__g.ready, new Promise((r) => setTimeout(r, 8000))]);
  }, [body, { ...ctx, stillW: STILL_W }]);
  const frame = () => app.page.frames().find((f) => f !== app.page.mainFrame());
  await frame().evaluate(SAID);
  // A puzzle names its answer as `want` (the right option's words, or the order a set of cards goes
  // in), or by the right option's place in button order: `opts`, a list of option keys with 'right'
  // marking the answer (the calculus lessons' way, where the words are worked out at render time),
  // `ok`, the right option's index (complex numbers), or a `want` that is a number indexing `opts`
  // and is none of them itself (linear systems 4-5, quadratics 2: their options are pairs or
  // equations drawn from `opts`). The index's button's words are then the answer.
  const steps = await frame().evaluate(() => STEPS.map((d) => {
    const opts = Array.isArray(d.opts) ? d.opts : null;
    const wantAt = opts && Number.isInteger(d.want) && d.want >= 0 && d.want < opts.length && !opts.some((o) => String(o) === String(d.want));
    const rightIndex = opts && opts.indexOf('right') >= 0 ? opts.indexOf('right') : Number.isInteger(d.ok) && d.ok >= 0 ? d.ok : wantAt ? d.want : -1;
    return { show: !!d.show, text: d.text || '', task: d.task || d.ask || '', part: d.part || '', section: Number.isInteger(d.section) && d.section > 0 ? d.section : null, why: d.why || '', want: wantAt ? undefined : d.want, opts: opts && opts.every((o) => typeof o === 'string' || typeof o === 'number') ? opts : null, name: d.name || '', rightIndex, kind: d.kind || '', written: d.written || '', read: typeof d.read === 'string' ? d.read : '',
      still: d.still === false ? false : typeof d.still === 'function' ? 'fn' : d.still && typeof d.still === 'object' ? d.still : null };
  }));
  // Kept as an image when the step shows more than its scene (see CAPTURE).
  let scenarioSeen = false;
  async function capture(d, show, sceneEmpty, options) {
    const c = await frame().evaluate(CAPTURE + '(' + JSON.stringify([[d.text, d.task, d.read, d.part], show, sceneEmpty, { options: options || [], scenarioSeen }]) + ')');
    await frame().evaluate(() => window.__gRestore && window.__gRestore());
    if (c.need && c.open && c.open.length) console.warn('  ' + d.name + ': its still shows choices nobody chose (' + c.open.join('; ') + '): give its STEPS entry a `still` that answers them');
    if (c.empty) console.warn('  ' + d.name + ': its still would show an empty box, so it is left out (give its STEPS entry a `still` that sets the finished state)');
    if (!c.need || !c.html || !c.rect || c.rect.height < 12) return null;
    if (/class="[^"]*\bk-scen\b/.test(c.html)) scenarioSeen = true;
    if (/<script|\son[a-z]+=/i.test(c.html)) throw new Error(d.name + ': its still HTML kept a script or a handler');
    return { html: c.html, alt: c.alt, words: c.words };
  }
  const pages = [];
  const sp = summaryPage(lesson.summary);
  if (sp) pages.push(sp);
  for (let i = 0; i < steps.length; i++) {
    const d = steps[i];
    // A refresher lesson's Keep this step is the summary page above; a written step is its
    // question with the model answer, in words.
    if (d.kind === 'summary') continue;
    if (d.kind === 'written' || d.written) {
      const w = (lesson.written || {})[d.written];
      if (w) pages.push({ kind: 'example', name: d.name, task: terms(clean(w.q, d.name)), answer: '', why: terms('A model answer: ' + w.model), svg: null, alt: '', written: d.written, ...(d.section ? { section: d.section } : {}) });
      continue;
    }
    if (d.show && onlyAnswers) continue;
    await app.page.evaluate((v) => window.__g.set('step', v), i);
    await app.page.waitForTimeout(400);
    // A step's `still`: the state its picture shows, when the step's end needs his moves (cards
    // placed, a slider where the sentence says): {control id: value} set as he would, or a
    // function the page runs; false: no picture at all, words only.
    async function finishStill() {
      if (d.still === 'fn') await frame().evaluate(async (k) => { await STEPS[k].still(); }, i);
      else if (d.still && typeof d.still === 'object') for (const [id, v] of Object.entries(d.still)) {
        // Only controls can be set; a key that is not one (a drawing's own state) is left to the
        // step's end state, which the page has already applied, and named so the lesson can drop it.
        try { await app.page.evaluate(([a, b]) => window.__g.set(a, b), [id, v]); } catch (e) { console.warn('  ' + d.name + ': its still sets "' + id + '", which is not a control (left to the end state)'); }
      }
      if (d.still) await app.page.waitForTimeout(400);
    }
    if (d.show) {
      await frame().evaluate(FINISH);
      await app.page.waitForTimeout(300);
      await finishStill();
      const snap = d.still === false ? null : await frame().evaluate(SNAP), shot = d.still === false ? null : await capture(d, true, !snap);
      const page = { kind: 'show', name: d.name, text: terms(clean(d.read || d.text, d.name)), svg: shot ? null : snap && snap.svg, alt: shot ? shot.alt : snap ? snap.alt : '', ...(d.section ? { section: d.section } : {}) };
      if (shot) page.html = shot.html;
      pages.push(page);
      continue;
    }
    let answer = typeof d.want === 'string' || typeof d.want === 'number' ? String(d.want) : '';
    // An order to put cards in (`want` a list, fractions 4's "Three in order"): the order is the
    // answer, in words; it is not asked again as a puzzle, and no button says it.
    // A list of numbers is a list of the options' places when the options are not those numbers.
    const order = Array.isArray(d.want) && d.want.length > 1;
    if (order) {
      const o = d.opts || [], at = o.length && d.want.every((x) => Number.isInteger(x) && x >= 0 && x < o.length && !o.some((y) => String(y) === String(x)));
      const said = d.want.map((x) => (at ? o[x] : x));
      answer = said.every((x) => typeof x === 'string' || typeof x === 'number') ? said.map(String).join(', ') : '';
    }
    let snap = null, asked = null;
    if (!order && (answer || d.rightIndex >= 0)) {
      // Press the button that says the answer (or the right one by position), then Check, and keep
      // the solved picture; the button's words become the example's answer.
      const f = frame();
      const got = await f.evaluate(([ans, idx]) => {
        const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
        // A button's words as they read (a stacked fraction as 5/8: SAID).
        const words = (b) => (window.__gSaid ? window.__gSaid(b) : b.textContent);
        const CTRL = /^(Check|Why\?|Back|Continue|Play again|Start again|Done|Finish|Show me|Replay|Play|Pause|Next)$/;
        const all = [...document.querySelectorAll('button')].filter((b) => b.offsetParent !== null);
        let btn = ans ? all.find((b) => norm(words(b)) === norm(ans) || norm(b.getAttribute('aria-label') || '') === norm(ans)) : null;
        const picks = [...document.querySelectorAll('#picks button')].filter((b) => b.offsetParent !== null);
        if (!btn && idx >= 0) {
          const pool = picks.length ? picks : all.filter((b) => !CTRL.test(norm(words(b))));
          btn = pool[idx] || null;
        }
        // A typed answer (K.answer): the answer typed into its field, then Check.
        const field = !btn && ans ? [...document.querySelectorAll('.k-answer-input')].find((x) => x.offsetParent !== null) : null;
        if (field) {
          // The number alone: a unit of two words ("1.25 per unit", "6.5 × rated") would leave half a unit behind.
          const num = String(ans).replace(/[\u00a0\u202f]/g, ' ').match(/^\s*[−+-]?\d[\d ,]*(?:\.\d+)?/);
          field.value = num ? num[0].trim().replace(/^−/, '-') : String(ans).replace(/\s*[A-Za-zΩ°%²³µμ·/]+$/, '');
          field.dispatchEvent(new Event('input', { bubbles: true }));
          const check = all.find((b) => norm(b.textContent) === 'Check');
          if (check) check.click();
          const u = field.closest('.k-answer') && field.closest('.k-answer').querySelector('.k-answer-unit');
          return { text: norm(ans), input: 'typed', unit: u ? norm(u.textContent) : '' };
        }
        if (!btn) return null;
        // The options he chose from: the lesson's pick buttons (#picks), else the pressed button's
        // row, in screen order, without the lesson's own controls.
        const row = picks.length && picks.includes(btn) ? picks : [...btn.parentElement.querySelectorAll('button')].filter((b) => b.offsetParent !== null && !CTRL.test(norm(words(b))));
        const options = row.map((b) => norm(words(b))).filter(Boolean);
        btn.click();
        const check = all.find((b) => norm(b.textContent) === 'Check');
        if (check) check.click();
        return { text: norm(words(btn)), input: 'pick', options };
      }, [answer, d.rightIndex]);
      const pressed = got && got.text;
      // How the lesson asks it, so the app can ask it again as a puzzle (version 2): typed into a
      // K.answer field (and its unit), or picked from two or more options that include the answer.
      if (got && got.input === 'typed') asked = { input: 'typed', unit: got.unit || undefined };
      if (got && got.input === 'pick' && got.options.length >= 2 && got.options.length <= 8 && got.options.includes(got.text) && new Set(got.options).size === got.options.length) asked = { input: 'pick', options: got.options };
      if (pressed && !answer) answer = pressed;
      // Only a picture the lesson itself marked right (S[i].res, or S[i].got in the statistics lessons): an answer that needed more than a
      // button (colouring first, say) stays an example in words.
      if (pressed) {
        await app.page.waitForTimeout(500);
        // null: the page keeps no S where the guide can see it (a refresher's typed answers, a lesson
        // whose state is not global, or whose S is something else, such as a drawing helper): its own
        // check stands, and its picture is kept.
        const right = await f.evaluate((k) => { try { return typeof S !== 'object' || !S ? null : !!(S[k] && (S[k].res === 'right' || S[k].got === 'right')); } catch (e) { return null; } }, i);
        if (right === false) { asked = null; console.warn('  ' + d.name + ': the lesson did not mark "' + pressed + '" right'); }
        if (right !== false && !onlyAnswers) snap = await f.evaluate(SNAP);
      }
    }
    if (onlyAnswers) { pages.push({ kind: 'example', name: d.name, task: exampleTask(d, answer), answer, ...(asked || {}), ...(d.section ? { section: d.section } : {}) }); continue; }
    await finishStill();
    if (d.still === false) snap = null;
    const shot = d.still === false ? null : await capture(d, false, !snap, asked && asked.options);
    const ex = { kind: 'example', name: d.name, task: exampleTask(d, answer), answer, why: terms(clean(d.why, d.name)), svg: shot ? null : snap && snap.svg, alt: shot ? shot.alt : snap ? snap.alt : '', ...(d.section ? { section: d.section } : {}) };
    if (asked) Object.assign(ex, asked);
    if (shot) {
      ex.html = shot.html;
      // The lesson's own feedback already says why (it is in the still): not said twice.
      const flat = (x) => String(x || '').replace(/\[\[|\]\]|\*/g, '').replace(/[.,;:]+(\s|$)/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      if (ex.why && flat(shot.words).includes(flat(ex.why))) ex.why = '';
    }
    pages.push(ex);
  }
  // The pictures carry the page's computed styles inline: the same colours in rgb() on every label.
  // Written as hex, with no spaces between tags, a guide stays under the db's document limit
  // (assemble.mjs: 250 KB) without changing what is drawn; plotted curves are written as short relative steps.
  if (onlyAnswers) { mergeAnswers(iid, pages); continue; }
  for (const p of pages) if (p.svg) p.svg = compactSvg(p.svg);
  // A page must read as words: a figure the lesson looked up but never got prints as undefined or NaN.
  // A page must read as words: a figure the lesson looked up but never got prints as undefined or
  // NaN, and lesson markup, ids, code or HTML must never reach him.
  const broken = pages.map((p) => [p, lint(p)]).filter((x) => x[1].length);
  if (broken.length) { console.error(iid, 'pages that do not read as words:', broken.map((x) => (x[0].name || x[0].kind) + ' (' + x[1].join(', ') + ')').join('; ')); process.exitCode = 1; }
  if (dropped.length) { console.warn(iid, 'quiz-only words left out of the guide (give the step a read sentence):\n  ' + dropped.join('\n  ')); dropped.length = 0; }
  // The lesson's own styles, once for every page kept as still HTML.
  const style = pages.some((p) => p.html) ? await frame().evaluate(() => [...document.body.querySelectorAll('style')].map((x) => x.textContent).join('\n').replace(/\s+/g, ' ').trim()) : '';
  // Each still's height at STILL_W, drawn exactly as the app draws it (U.readThrough.stillDoc: no
  // script), so the app sizes it before it paints. Version 3 (20 Oct): stills carry their size, and
  // tasks are questions (exampleTask).
  if (pages.some((p) => p.html)) {
    const measure = await app.context.newPage();
    await measure.setViewportSize({ width: STILL_W, height: 40 });   // short, so the page's height is its content's
    for (const p of pages.filter((x) => x.html)) {
      const doc = await app.page.evaluate(([h, st]) => (U.readThrough && U.readThrough.stillDoc ? U.readThrough.stillDoc(h, st) : false), [p.html, style]);
      if (doc === false) throw new Error('the app file has no U.readThrough.stillDoc: build it with 53-read.js (node tools/build.mjs --out tests/out/kit.html)');
      if (!doc) throw new Error(p.name + ': its still HTML is refused by U.readThrough.stillDoc');
      await measure.setContent(doc);
      const m = await measure.evaluate(() => ({ h: (() => { const b = document.body, r = b.getBoundingClientRect(); return Math.ceil(Math.max(r.bottom, r.top + b.scrollHeight) - document.documentElement.getBoundingClientRect().top + (parseFloat(getComputedStyle(b).marginBottom) || 0)); })(), words: document.body.innerText.replace(/\s+/g, ' ').trim().length, drawn: document.querySelectorAll('svg, img').length }));
      if (!m.words && !m.drawn) { console.warn('  ' + p.name + ': its still draws nothing, so it is left out'); delete p.html; continue; }
      p.h = m.h;
    }
    await measure.close();
  }
  const guide = { v: 3, iid, ...(pages.some((p) => p.html) ? { stillW: STILL_W } : {}), ...(style ? { style } : {}), pages };
  const bytes = Buffer.byteLength(JSON.stringify(guide));
  writeFileSync(join(dir, iid + '.guide.json'), JSON.stringify(guide) + '\n');
  console.log(iid, 'still HTML', pages.filter((p) => p.html).length, 'bytes', pages.reduce((a, p) => a + (p.html ? p.html.length : 0), 0), 'pages', pages.length, 'summary', pages.filter((p) => p.kind === 'summary').length, 'show', pages.filter((p) => p.kind === 'show').length, 'examples with pictures', pages.filter((p) => p.kind === 'example' && p.svg).length, 'of', pages.filter((p) => p.kind === 'example').length, 'bytes', bytes);
}
if (app.errors.length) console.log('page errors:', app.errors.slice(0, 5).join('\n'));
await app.close();
