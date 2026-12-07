#!/usr/bin/env python3
"""Tiles a passing attempt's finished frames (attempt.mjs films each step and keeps its last frame as
<idea>.a<N>.film-s<K>-end.png) four to a sheet, so a reviewer reads the finished screens at phone size
on a few sheets rather than many single frames (CLAUDE.md: one contact sheet per check).

  python3 tools/course/endsheet.py --dir build/supplied/me180-prep --idea i9 --attempt 61 [--steps 0,2,5]

Writes <idea>.a<N>.ends-<k>.png and prints their paths with the steps on each.
"""
import argparse, os, re, sys
from PIL import Image, ImageDraw, ImageFont

p = argparse.ArgumentParser()
p.add_argument('--dir', required=True)
p.add_argument('--idea', required=True)
p.add_argument('--attempt', required=True)
p.add_argument('--steps', default='')
p.add_argument('--per', type=int, default=4)
a = p.parse_args()

pre = os.path.join(a.dir, '%s.a%s.film-s' % (a.idea, a.attempt))
have = {}
for f in os.listdir(a.dir):
    m = re.match(r'%s\.a%s\.film-s(\d+)-end\.png$' % (re.escape(a.idea), re.escape(a.attempt)), f)
    if m:
        have[int(m.group(1))] = os.path.join(a.dir, f)
if not have:
    sys.exit('no finished frames for %s attempt %s (run attempt.mjs first)' % (a.idea, a.attempt))
steps = [int(s) for s in a.steps.split(',') if s.strip()] if a.steps else sorted(have)
missing = [s for s in steps if s not in have]
if missing:
    sys.exit('no finished frame for steps %s' % missing)

GAP, HEAD = 16, 52
try:
    FONT = ImageFont.load_default(size=30)
except TypeError:
    FONT = ImageFont.load_default()
out = []
for k in range(0, len(steps), a.per):
    group = steps[k:k + a.per]
    ims = [Image.open(have[s]).convert('RGB') for s in group]
    w = max(i.width for i in ims)
    h = max(i.height for i in ims)
    sheet = Image.new('RGB', (len(ims) * w + (len(ims) + 1) * GAP, h + HEAD + GAP), 'white')
    d = ImageDraw.Draw(sheet)
    for n, (s, im) in enumerate(zip(group, ims)):
        x = GAP + n * (w + GAP)
        d.text((x, 10), 'step %d, finished' % s, fill='black', font=FONT)
        sheet.paste(im, (x, HEAD))
        d.rectangle([x - 1, HEAD - 1, x + im.width, HEAD + im.height], outline='#bbbbbb')
    path = os.path.join(a.dir, '%s.a%s.ends-%d.png' % (a.idea, a.attempt, k // a.per))
    sheet.save(path)
    out.append((path, group))
for path, group in out:
    print(path, 'steps', ','.join(map(str, group)))
