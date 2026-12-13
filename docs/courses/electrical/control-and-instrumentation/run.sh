#!/bin/sh
# node tools/... from the repo root: sh build/electrical/control-and-instrumentation/run.sh demo-loop
cd /home/user/Study-App
D=build/electrical/control-and-instrumentation
node tools/course/card.mjs --dir $D --idea $1 --attempt 1 || exit 1
node tools/eval/render.mjs $D/$1.body1.html --out $D/shots/$1 > $D/shots/$1.out.json 2>&1
node -e "
const j=require('/home/user/Study-App/$D/shots/$1-report.json'), r=j.report;
console.log('ok',r.ok,'| errors',JSON.stringify(r.errors),'| overflow',r.overflow, r.overflowDetail||'');
console.log('clipped',JSON.stringify(r.clipped,null,1));
console.log('checks',r.checks.map(c=>(c.ok?'ok ':'FAIL ')+c.label).join('\n  '));
console.log('sweep',JSON.stringify(r.sweep,null,1));
console.log('warnings',JSON.stringify(r.warnings,null,1));
console.log('hostErrors',JSON.stringify(r.hostErrors||[]));
console.log('moved',JSON.stringify(j.moved));
"
