import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const code = fs.readFileSync(new URL('../workshop.js', import.meta.url), 'utf8');
const start = code.indexOf('function fitLesson');
assert(start > 0, 'Lesson boundary missing');
const context = vm.createContext({});
// Evaluate only the pure construction definitions, not the DOM runtime.
const boundary = code.slice(0,start);
const lessons = vm.runInContext(boundary + '\nJSON.stringify(lessons)', context);
const data = JSON.parse(lessons);
const original=data.filter(l=>!l.sacred), sacred=data.filter(l=>l.sacred);
assert.equal(original.length,34);
assert.equal(original.reduce((sum,l)=>sum+l.ops.length,0),295);
assert.equal(sacred.length,31);
assert.equal(new Set(data.map(l=>l.title)).size,data.length);
for(const l of sacred){assert(l.ops.some(o=>o.style==='result'),l.title);for(const o of l.ops){assert(o.marks.every(m=>m.p.every(Number.isFinite)),l.title);if(o.ref)assert(Math.abs(Math.hypot(o.ref[0][0]-o.ref[1][0],o.ref[0][1]-o.ref[1][1])-o.r)<1e-6,l.title);}}
const find=name=>sacred.find(l=>l.title.startsWith(name));
for(const [name,n] of [['Seed of Life',7],['Flower of Life',19],['Extended Flower',37],['Fruit of Life',13]])assert.equal(find(name).ops.filter(o=>o.tool==='compass'&&o.style==='result').length,n,name);
assert.equal(find('Metatron').ops.filter(o=>o.tool==='ruler'&&o.style==='result').length,78);
assert.equal(find('Pentagram').ops.filter(o=>o.style==='result').length,5);
console.log(sacred.length+' sacred patterns, '+sacred.reduce((n,l)=>n+l.ops.length,0)+' new construction operations');
const finite = p => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite);
for (const l of data) for(const o of l.ops) {
  assert(finite(o.a) && finite(o.b), l.title);
  if(o.tool === 'compass') assert(Number.isFinite(o.r) && o.r > 0,l.title);
  if(o.tool === 'square') {
    assert(finite(o.base), l.title);
    const u=o.base.map((x,i)=>x-o.a[i]), v=o.b.map((x,i)=>x-o.a[i]);
    assert(Math.abs(u[0]*v[0]+u[1]*v[1]) < 1e-6*Math.hypot(...u)*Math.hypot(...v),l.title);
  }
}
console.log('Original 34 lessons and 295 operations preserved; all lesson geometry checks passed');
