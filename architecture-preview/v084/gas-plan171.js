// 2018.11.22 3F outdoor gas extension work: only the blue line over the floor plan.
// No spatial interpretation of the detached isometric schematic, branches or equipment links.
(()=>{'use strict';
const layer='cad-gas-2018',group='CADHVAC_3F',id='GAS2018-3F-PLAN-01';
const target=getGroup(group);if(target.some(o=>o.id===id))return;
labels[layer]='도시가스 배관 · 공사 평면 참고';P.subtypes[layer]=labels[layer];
const pixels=[[415,969],[546,969],[546,979],[806,979],[806,951]];
const xy=pixels.map(([x,y])=>[42.83639233-.04793542*x,-31.61710092+.04871841*y]);
const z=8.66,r=.065,n=12,v=[],ind=[],parts=[],box=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];
const color=[.87,.55,.10];
function vertex(p){v.push(...p);for(let j=0;j<3;j++){box[j]=Math.min(box[j],p[j]);box[j+3]=Math.max(box[j+3],p[j])}}
for(let i=1;i<xy.length;i++){
 const a=xy[i-1],b=xy[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L,po=v.length,io=ind.length;
 for(const p of [a,b])for(let j=0;j<n;j++){const t=j*Math.PI*2/n;vertex([p[0]+nx*r*Math.cos(t),p[1]+ny*r*Math.cos(t),z+r*Math.sin(t)])}
 vertex([...a,z]);vertex([...b,z]);
 for(let j=0;j<n;j++){const k=(j+1)%n;ind.push(j,k,n+k,j,n+k,n+j,2*n,k,j,2*n+1,n+j,n+k)}
 parts.push([po,(2*n+2)*3,io,ind.length-io,color]);
}
const note='2018.11.22 도시가스 배관 연장 공사 문서 p.4 전체계통도 중 3층 평면 위 파란 선만 추적. p.6~7 사진으로 옥외 구역 배관 공사 확인. A105 기존 건축 벽 기준 상대 XY 대조(독립 검증 오차 약 0.54m 이내, 418개 샘플 바닥 투영 내). 축척 없음·실측 아님. SPPG 50A 표기 참고, 관형 지름 130mm·Z 8.66m는 표시용. 실제 연결·관경·현황 및 위치 세부 미확정. 별도 계통도 구간과 개별 GHP 접속은 모델링하지 않음.';
target.push({id,name:'3층 도시가스배관 · 2018 공사 평면 참고',layer,st:layer,cat:'cad-mep-reference',room:'roof-perimeter',rk:'3F::roof-perimeter',floor:'3F',group,src:'2018.11.22 도시가스 배관 연장 공사 p.4, p.6~7 · A105 건축 기준',conf:'historical-plan-relative-xy',status:'design-reference',scope:'cad-mep-reference',field:false,review:'축척 없는 공사 평면 참고 · 위치 정밀도 미확정',reviewAction:note,issue:note,gv:'V1.71-GAS2018',sourceLayer:'SPPG 50A',box,parts,v:Float32Array.from(v),ind:Uint16Array.from(ind)});
window.eco171Gas={id,pixels,xy,segments:parts.length,kind:'historical-plan-reference'};
})();
