// V1.70: cylindrical display meshes from original planar CAD ribbons; no new routes or as-built dimensions.
(()=>{'use strict';
const mapping={'fs-spr-pipe':'sprinkler','fs-hydrant-pipe':'hydrant','cad-hvac-refrigerant':'refrigerant','cad-hvac-drain':'drain'};
const floors=['B1','1F','2F','3F','4F','RF'],records=[],converted=new Map(),EPS=.0003;
const prefixFire=l=>l.startsWith('fs-');
function analyze(o){
 const segs=[];
 for(const [off,len,io,ic,color] of o.parts){
  if(!len||len%12||ic!==len/12*6||off+len>o.v.length||io+ic>o.ind.length)return null;
  for(let k=0;k<len;k+=12){
   const p=Array.from({length:4},(_,i)=>Array.from(o.v.slice(off+k+i*3,off+k+i*3+3)));
   if(p.flat().some(x=>!Number.isFinite(x))||p.some(q=>Math.abs(q[2]-p[0][2])>EPS))return null;
   const ix=Array.from(o.ind.slice(io+k/2,io+k/2+6));if(new Set(ix).size!==4||ix.some(i=>i<k/3||i>=k/3+4))return null;
   const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
   const e=p.map((a,i)=>dist(a,p[(i+1)%4]));
   const narrow=[.08,.13].filter(w=>mapping[o.layer]==='sprinkler'||mapping[o.layer]==='hydrant'?w===.08:true);
   const fire=prefixFire(o.layer),minLength=fire?.10:.002;
   let pairs=[0,1].filter(i=>narrow.some(w=>Math.abs(e[i]-w)<EPS&&Math.abs(e[i+2]-w)<EPS)&&Math.abs(e[1-i]-e[3-i])<EPS&&Math.min(e[1-i],e[3-i])>minLength);
   if(pairs.length>1){const long=pairs.filter(i=>Math.min(e[1-i],e[3-i])>Math.max(e[i],e[i+2])+.02);if(long.length===1)pairs=long;}
   if(pairs.length!==1)return null;
   const i=pairs[0],mid=(a,b)=>a.map((x,j)=>(x+b[j])/2),a=mid(p[i],p[(i+1)%4]),b=mid(p[(i+2)%4],p[(i+3)%4]),radius=(e[i]+e[i+2])/4,L=dist(a,b),nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;
   // Verify recovered endpoints and normal reconstruct ribbon vertices, rejecting nonrectangular/skewed quads.
   const err=(q,c)=>Math.min(dist(q,[c[0]+nx*radius,c[1]+ny*radius]),dist(q,[c[0]-nx*radius,c[1]-ny*radius]));
   if(!Number.isFinite(L)||L<=minLength||[p[i],p[(i+1)%4]].some(q=>err(q,a)>EPS)||[p[(i+2)%4],p[(i+3)%4]].some(q=>err(q,b)>EPS))return null;
   segs.push({a,b,radius,nx,ny,color});
  }
 }
 return segs.length?segs:null;
}
function mesh(segs){
 const v=[],ind=[],parts=[],box=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity],n=8;
 const point=(x,y,z)=>{v.push(x,y,z);[x,y,z].forEach((q,j)=>{box[j]=Math.min(box[j],q);box[j+3]=Math.max(box[j+3],q)})};
 for(const {a,b,radius,nx,ny,color} of segs){
  const po=v.length,io=ind.length;
  for(const p of [a,b])for(let j=0;j<n;j++){const t=j*2*Math.PI/n;point(p[0]+nx*radius*Math.cos(t),p[1]+ny*radius*Math.cos(t),p[2]+radius*Math.sin(t))}
  point(...a);point(...b);
  for(let j=0;j<n;j++){const k=(j+1)%n;ind.push(j,k,n+k,j,n+k,n+j,2*n,k,j,2*n+1,n+j,n+k)}
  parts.push([po,(2*n+2)*3,io,ind.length-io,color]);
 }
 return {v:Float32Array.from(v),ind:Uint16Array.from(ind),parts,box};
}
for(const f of floors)for(const prefix of ['FIRE_','CADHVAC_']){
 if(!P.groups[prefix+f])continue;
 const group=getGroup(prefix+f),raw=P.groups[prefix+f],source=prefix==='FIRE_'&&raw.items?new Map(raw.items.map(o=>[o.id,o])):null,rv=source?new Float32Array(decode(raw.positions)):null,ri=source?new Uint16Array(decode(raw.indices)):null;
 for(const o of group){
  const kind=mapping[o.layer];if(!kind)continue;
  const r={id:o.id,floor:f,kind,count:0};
  if(window.eco132?.tubes?.has(o.id)){r.already=true;records.push(r);continue;}
  const original=source?.get(o.id),input=original?{...original,v:rv,ind:ri}:o,segs=analyze(input);
  if(segs){
   const m=mesh(segs);
   // Keep prior XY footprint and source reference, no extrapolated routes.
   if([0,1,3,4].every(j=>Math.abs(m.box[j]-input.box[j])<.001)){
    Object.assign(o,m);o.pipeShape170='원본 CAD 표시 띠 중심선 기반 입체 관형 · 표시 폭 80/130 mm · 실제 관경·높이·연결 미확정';
    if(o.displayExtrusion129){o.reviewAction=(o.reviewAction||'').replace(/ \/ 0\.14m 표시용 두께\(관경 아님\)\. 기존 설계 XY 및 가상 Z 중심 유지\.$/,'');o.displayExtrusion129=false;}
    o.issue=(o.issue?o.issue+' / ':'')+o.pipeShape170;r.count=segs.length;r.widths=[...new Set(segs.map(s=>Math.round(s.radius*2000)))];converted.set(o.id,r);
   }
  }
  records.push(r);
 }
}
window.eco170Pipe={records,converted,summary:()=>Object.keys(mapping).map(l=>{const kind=mapping[l],all=records.filter(r=>r.kind===kind),ok=all.filter(r=>r.count);return {kind,total:all.length,converted:ok.length,already:all.filter(r=>r.already).length,retained:all.filter(r=>!r.count&&!r.already).length,segments:ok.reduce((n,r)=>n+r.count,0)}})};
})();
