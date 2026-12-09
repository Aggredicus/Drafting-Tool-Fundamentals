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
assert.equal(data.length,34);
assert.equal(data.reduce((sum,l)=>sum+l.ops.length,0),295);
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
console.log('34 lessons and 295 operations: construction checks passed');
