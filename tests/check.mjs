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
assert.equal(sacred.length,33);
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

// Reconstruct the nine triangles from actual lesson strokes (not a duplicate coordinate fixture).
const sri=data.find(l=>l.sriCore);
assert(sri);const sl=sri.ops.filter(o=>o.tool==='ruler'&&o.style==='result');
assert.equal(sl.length,27);
const triangles=Array.from({length:9},(_,i)=>[sl[i*3].a,sl[i*3].b,sl[i*3+1].b].map(p=>[(p[0]-450)/360,(p[1]-90)/360]));
const bases=triangles.map(t=>t[0][1]),apex=triangles.map(t=>t[2][1]),widths=triangles.map(t=>t[1][0]);
const epsilon=1e-8,near=(a,b)=>assert(Math.abs(a-b)<epsilon, a+' differs from '+b);
triangles.forEach((t,i)=>{near(t[0][0],-t[1][0]);near(t[0][1],t[1][1]);near(t[2][0],0);assert(i<5?apex[i]>bases[i]:apex[i]<bases[i]);if(i)assert(bases[i]>bases[i-1]);});
for(const [i,j] of [[8,1],[6,2],[9,3],[1,6],[5,7],[4,8],[2,9]])near(apex[i-1],bases[j-1]);
for(const i of [2,6])for(const p of triangles[i])near(Math.hypot(p[0],p[1]-.5),.5);
const xAt=(i,y)=>widths[i]*(y-apex[i])/(bases[i]-apex[i]);
for(const [i,j,k] of [[1,2,7],[2,3,7],[1,3,8],[1,4,6],[1,5,9],[4,6,9],[2,7,9],[3,7,8],[3,8,9],[4,4,8],[5,5,6],[2,6,6]]){const y=bases[j-1];near(xAt(i-1,y),xAt(k-1,y));assert(xAt(i-1,y)>0);}
const minus=(p,q)=>[p[0]-q[0],p[1]-q[1]],cross=(p,q)=>p[0]*q[1]-p[1]*q[0];
const segments=triangles.flatMap(t=>t.map((p,i)=>[p,t[(i+1)%3]]));
const vertices=[],adj=[];
function vertex(p){let i=vertices.findIndex(v=>Math.hypot(...minus(v,p))<epsilon);if(i<0){i=vertices.length;vertices.push(p);adj.push(new Set())}return i}
for(const [p,q] of segments){
 const d=minus(q,p),ts=[0,1];for(const [a,b] of segments){const e=minus(b,a),den=cross(d,e);if(Math.abs(den)<1e-12)continue;const t=cross(minus(a,p),e)/den,u=cross(minus(a,p),d)/den;if(t>=-epsilon&&t<=1+epsilon&&u>=-epsilon&&u<=1+epsilon)ts.push(Math.max(0,Math.min(1,t)));}
 const ids=ts.sort((a,b)=>a-b).map(t=>vertex([p[0]+t*d[0],p[1]+t*d[1]]));
 for(let i=1;i<ids.length;i++)if(ids[i-1]!==ids[i]){adj[ids[i-1]].add(ids[i]);adj[ids[i]].add(ids[i-1]);}
}
const neighbors=adj.map((s,i)=>[...s].sort((a,b)=>Math.atan2(vertices[a][1]-vertices[i][1],vertices[a][0]-vertices[i][0])-Math.atan2(vertices[b][1]-vertices[i][1],vertices[b][0]-vertices[i][0])));
const seen=new Set(),counts={};
for(let i=0;i<neighbors.length;i++)for(const j of neighbors[i]){
 if(seen.has(i+':'+j))continue;let u=i,v=j,face=[];
 while(!seen.has(u+':'+v)){seen.add(u+':'+v);face.push(vertices[u]);const n=neighbors[v],next=n[(n.indexOf(u)-1+n.length)%n.length];u=v;v=next;}
 const area=face.reduce((s,p,k)=>s+cross(p,face[(k+1)%face.length]),0)/2;if(area<1e-10)continue;
 const p=face.reduce((s,v)=>[s[0]+v[0]/face.length,s[1]+v[1]/face.length],[0,0]);
 const cover=triangles.filter(t=>{const c=t.map((a,k)=>cross(minus(t[(k+1)%3],a),minus(p,a)));return c.every(x=>x>=-1e-10)||c.every(x=>x<=1e-10)}).length;
 if(cover%2){const corners=face.filter((p,k)=>Math.abs(cross(minus(p,face[(k+face.length-1)%face.length]),minus(face[(k+1)%face.length],p)))>1e-10);assert.equal(corners.length,3,'Odd-coverage chamber must be triangular');counts[cover]=(counts[cover]||0)+1;}
}
assert.deepEqual(counts,{1:14,3:10,5:10,7:8,9:1});
console.log('Sri Yantra: 24 side concurrency conditions; 43 triangular chambers (14+10+10+8+1) verified from rendered geometry');
