// Existing M210–214 CAD positions only; conceptual ERV body, not installed dimensions.
(()=>{'use strict';
const ids=[];
for(const f of ['B1','1F','2F','3F','4F'])for(const o of getGroup('CADHVAC_'+f)){
 if(o.layer!=='cad-erv-unit'||!/^ERV(350-500|800-1000)$/.test(o.review||''))continue;
 const [x,y,z,X,Y,Z]=o.box, w=X-x,d=Y-y,h=Z-z;if(!(w>0&&d>0&&h>0))continue;
 const v=[],ind=[],parts=[];
 const b=(a,c,e,A,C,E,color)=>{const p=v.length,io=ind.length;for(const [i,j,k] of [[a,c,e],[A,c,e],[A,C,e],[a,C,e],[a,c,E],[A,c,E],[A,C,E],[a,C,E]])v.push(x+i*w,y+j*d,z+k*h);ind.push(0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7);parts.push([p,8,io,ind.length-io,color])};
 const c=o.review==='ERV350-500'?[.19,.65,.69]:[.17,.47,.78];
 b(.13,.10,0,.87,.90,.86,c);
 b(.19,.16,.86,.81,.84,.99,[.72,.81,.85]);
 for(const i of [.18,.56]){b(0,i,.23,.13,i+.24,.65,[.26,.36,.42]);b(.87,i,.23,1,i+.24,.65,[.26,.36,.42]);}
 o.v=v;o.ind=ind;o.parts=parts;o.issue=(o.issue||'')+' / V1.57 전열교환기 구분용 형상 · 기존 CAD XY 유지 · 포트 방향과 실물 치수 미확정';ids.push(o.id);
}
window.eco157Geometry={ids};
})();
