// 2017 fire electrical CAD reference markers: retained coordinates and source IDs.
// Display-only forms; neither actual size, orientation, height nor product model.
(()=>{'use strict';
const settings={
 'fs-smoke':{type:'smoke',color:[.32,.65,.91]},
 'fs-heat-diff':{type:'diff',color:[.62,.32,.85]},
 'fs-heat-fixed':{type:'fixed',color:[.85,.32,.68]},
 'fs-exit':{type:'exit',color:[.13,.72,.43]},
 'fs-visual':{type:'visual',color:[.15,.73,.86]}
},ids=[];
for(const f of ['B1','1F','2F','3F','4F','RF'])for(const o of getGroup('FIRE_'+f)){
 const s=settings[o.layer];if(!s||!/^EF[234]0[1-6] \/ /.test(o.src||''))continue;
 const [x0,y0,z0,x1,y1,z1]=o.box,x=(x0+x1)/2,y=(y0+y1)/2,w=x1-x0,d=y1-y0,h=z1-z0;
 if(!(w>0&&d>0&&h>0))continue;
 const v=[],ind=[],parts=[],c=s.color,white=[.92,.94,.95],dark=[.19,.25,.29];
 const box=(a,b,k,A,B,K,color)=>{const p=v.length,io=ind.length;v.push(x+a*w,y+b*d,z0+k*h,x+A*w,y+b*d,z0+k*h,x+A*w,y+B*d,z0+k*h,x+a*w,y+B*d,z0+k*h,x+a*w,y+b*d,z0+K*h,x+A*w,y+b*d,z0+K*h,x+A*w,y+B*d,z0+K*h,x+a*w,y+B*d,z0+K*h);ind.push(0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7);parts.push([p,8,io,ind.length-io,color])};
 const cyl=(r,a,b,color,n=8)=>{const p=v.length,io=ind.length;for(const z of [a,b])for(let i=0;i<n;i++){let t=i*2*Math.PI/n;v.push(x+r*w*Math.cos(t),y+r*d*Math.sin(t),z0+z*h)}v.push(x,y,z0+a*h,x,y,z0+b*h);for(let i=0;i<n;i++){let j=(i+1)%n;ind.push(2*n,j,i,2*n+1,n+i,n+j,i,j,n+j,i,n+j,n+i)}parts.push([p,2*n+2,io,ind.length-io,color])};
 if(s.type==='smoke'){cyl(.48,0,.32,c);cyl(.37,.32,.78,white);cyl(.19,.78,1,c)}
 if(s.type==='diff'){cyl(.48,0,.30,c);cyl(.32,.30,.72,white);cyl(.13,.72,1,c)}
 if(s.type==='fixed'){cyl(.48,0,.30,c);cyl(.33,.30,.67,c);cyl(.22,.67,1,white)}
 if(s.type==='exit'){box(-.48,-.30,0,.48,.30,.64,c);box(-.38,-.21,.64,.38,.21,.85,white);box(-.28,-.07,.85,.17,.07,1,c);box(.10,-.17,.85,.28,.17,1,c)}
 if(s.type==='visual'){box(-.39,-.39,0,.39,.39,.32,dark);box(-.48,-.48,.32,.48,.48,.76,c);cyl(.26,.76,1,white)}
 o.v=v;o.ind=ind;o.parts=parts;o.issue=(o.issue||'')+' / V1.56 구분용 형상 · CAD XY 및 기존 표시 범위 유지 · 실물 치수·방향 아님';ids.push(o.id);
}
window.eco156Geometry={ids};
})();
