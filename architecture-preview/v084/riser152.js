(()=>{'use strict';
// M401 RISER plan symbols: pair projected bounding extents between adjacent floors only.
// The two small point-like outlines may be shown with a dashed display-only connector.
// Elongated plan geometry is never extruded vertically.
const a=getGroup('RADIANT_2F').filter(o=>o.layer==='cad-rad-riser'),b=getGroup('RADIANT_3F').filter(o=>o.layer==='cad-rad-riser'),out=[],g=getGroup('RADIANT_2F'),dist=(x,y)=>Math.max(...[0,1,3,4].map(i=>Math.abs(x.box[i]-y.box[i]))),small=o=>Math.max(o.box[3]-o.box[0],o.box[4]-o.box[1])<=.35;
for(const hi of b){const hits=a.filter(lo=>dist(lo,hi)<=.04);if(hits.length!==1)continue;const lo=hits[0];if(b.filter(other=>dist(lo,other)<=.04).length!==1)continue;
 const gap=dist(lo,hi),point=small(lo)&&small(hi),row={lo:lo.id,hi:hi.id,gap,point,lower:'2F',upper:'3F',ref:null};
 if(point){const id='RISER152-'+lo.id.split('-').at(-1),v=[],ind=[],parts=[],mid=o=>[(o.box[0]+o.box[3])/2,(o.box[1]+o.box[4])/2,(o.box[2]+o.box[5])/2],p=mid(lo),q=mid(hi),h=.025;
  const note='M401 2F·3F RISER 기호 외곽 대조: 최대 XY 차이 '+(gap*1000).toFixed(1)+'mm. 점선은 두 CAD 기호의 층간 위치 대조용으로 실제 입상관·관경·접속·설치 높이 미확정.';
  for(let i=0;i<8;i++){const u=(i+.12)/8,w=(i+.78)/8,at=t=>p.map((x,j)=>x+(q[j]-x)*t),s=at(u),t=at(w),po=v.length,io=ind.length;for(const z of [s,t])v.push(z[0]-h,z[1]-h,z[2],z[0]+h,z[1]-h,z[2],z[0]+h,z[1]+h,z[2],z[0]-h,z[1]+h,z[2]);ind.push(0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7);parts.push([po,8,io,36,[.86,.48,.13]])}
  const box=[0,1,2].map(i=>Math.min(...v.filter((_,j)=>j%3===i))).concat([0,1,2].map(i=>Math.max(...v.filter((_,j)=>j%3===i))));
  const layer='cad-rad-riser-review152';labels[layer]='복사냉난방 층간 위치 대조 점선';P.subtypes[layer]=labels[layer];g.push({id,name:'복사냉난방 2F ↔ 3F 위치 대조 후보',layer,st:layer,cat:layer,room:'입상관 후보',rk:'',floor:'2F',group:'RADIANT_2F',src:lo.src+' ↔ '+hi.src,conf:'plan alignment candidate',status:'design-reference',scope:'cad-mep-reference',field:false,review:note,reviewAction:note,issue:note,gv:'V1.52-M401',box,v:new Float32Array(v),ind:new Uint16Array(ind),parts});row.ref=id;
 }out.push(row)
}
window.eco152Risers=out;
})();
