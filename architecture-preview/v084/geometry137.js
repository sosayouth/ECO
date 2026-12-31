(()=>{'use strict';
// A-102 plan callout ends and graphic centres, relative fit against existing B1 envelope.
// Exact source dimensions describe design only; vertical datum is a viewer reference.
const group='CADHVAC_B1',g=getGroup(group),layers={'cad-a102-sump':'A-102 집수정 설계 외형','cad-a102-room':'A-102 전력실 지시점','cad-a102-tank':'A-102 저수조 대안 외곽'};
for(const [k,v] of Object.entries(layers)){labels[k]=v;P.subtypes[k]=v}
const R=[
 {id:'CAD137-A102-SUMP1000',name:'집수정 1000×1000×1000 · A-102',layer:'cad-a102-sump',room:'machine',xy:[239.44,108.01],leader:[239.45,108.09],size:[1,1,1],z:-6.42,kind:'pit',color:[.05,.55,.64],asset:null,source:'A-102 집수정 문자·지시선 및 X 기호',note:'기계실 인접 집수정. P-102·103·104·105 중 어느 펌프가 연결되는지 미확정.'},
 {id:'CAD137-A102-SUMP1500',name:'집수정 1500×1500×1000 · A-102',layer:'cad-a102-sump',room:'electric',xy:[243.615,106.475],leader:[243.63,106.49],size:[1.5,1.5,1],z:-5.42,kind:'pit',color:[.08,.42,.72],asset:null,source:'A-102 B118 인접 집수정 문자·지시선 및 X 기호',note:'B118 인접 동측 구역. 기존 건축 전기실 통합 구역 좌표 참조; 실제 바닥 높이·펌프 미확정.'},
 {id:'CAD137-A102-B117',name:'B117 발전기실 · A-102 지시점',layer:'cad-a102-room',room:'electric',xy:[244.58,106.64],leader:[244.58,106.64],size:[.7,.7,.7],z:-4.8,kind:'marker',color:[.88,.58,.12],asset:'GEN-E201',source:'A-102 B117 발전기실 지시선 끝점 / E201 비상발전기 설계',note:'공간 명칭과 설계장비 용도의 대응 후보. 발전기 중심·설치 위치·크기·외함은 확정하지 않음.'},
 {id:'CAD137-A102-B116',name:'B116 전기실 · A-102 지시점',layer:'cad-a102-room',room:'electric',xy:[244.18,108.14],leader:[244.18,108.14],size:[.7,.7,.7],z:-4.8,kind:'marker',color:[.58,.43,.23],asset:'TR-E201',source:'A-102 B116 전기실 지시선 끝점 / E201 변압기 계통',note:'공간 기준 검토 후보. TR#1·TR#2 개별 위치나 외함 형상 아님. 전기실 기기 배치를 단정하지 않음.'},
 {id:'CAD137-A102-T101-ALT',name:'A-102 저수조 62 Ton · 5×5m 대안 평면 외곽',layer:'cad-a102-tank',room:'machine',xy:[239.95,107.61],size:[5,5,3.2],z:-6.35,kind:'outline',color:[.20,.55,.65],asset:'T-101',source:'A-102 저수조 62 Ton / 5000×5000×3200H',note:'A-102 설계 평면 대안. 기존 M003/M801 6000×4500×3500·94.5/74t와 다른 원본 근거. 별도 저수조 추가 등록이 아님.'}
];
for(const r of R){
 const x=-.47+(r.xy[0]-239.35)*5.22,y=-10.753-(r.xy[1]-107.06)*5.22,z=r.z,[w,d,h]=r.size; r.xyz=[x,y,z];
 const v=[],ind=[],parts=[],pts=[];
 function cub(x0,y0,z0,x1,y1,z1,c=r.color){
  const pv=v.length,pi=ind.length,p=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
  v.push(...p.flat());pts.push(...p);ind.push(0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7);parts.push([pv,8,pi,36,c]);
 }
 const a=x-w/2,b=y-d/2,c=x+w/2,f=y+d/2;
 if(r.kind==='pit'){
  // Open top. Wall thickness is an illustrative display value, not a design quantity.
  const t=.09; cub(a,b,z-h,c,f,z-h+t);cub(a,b,z-h+t,a+t,f,z);cub(c-t,b,z-h+t,c,f,z);cub(a+t,b,z-h+t,c-t,b+t,z);cub(a+t,f-t,z-h+t,c-t,f,z);
 }else if(r.kind==='outline'){
  const t=.06; cub(a,b,z,c,b+t,z+t);cub(a,f-t,z,c,f,z+t);cub(a,b+t,z,a+t,f-t,z+t);cub(c-t,b+t,z,c,f-t,z+t);
 }else{
  const dx=w/2,dy=d/2,dz=h/2,p=[[x-dx,y,z],[x,y-dy,z],[x+dx,y,z],[x,y+dy,z],[x,y,z+dz],[x,y,z-dz]];
  pts.push(...p);v.push(...p.flat());ind.push(0,1,4,1,2,4,2,3,4,3,0,4,1,0,5,2,1,5,3,2,5,0,3,5);parts.push([0,6,0,24,r.color]);
 }
 const box=[0,1,2].map(i=>Math.min(...pts.map(p=>p[i]))).concat([0,1,2].map(i=>Math.max(...pts.map(p=>p[i]))));
 const note=r.note+' A-102 도면 기호·지시점의 XY를 기존 건축 외곽에 상대 맞춤. Z와 벽 두께·마커 크기는 시각화용; 현장 실측 아님.';
 g.push({id:r.id,name:r.name,layer:r.layer,st:r.layer,cat:r.layer,room:r.room,rk:'B1::'+r.room,floor:'B1',group,src:r.source,conf:'A-102 design graphic reference',status:'design-reference',scope:'cad-mep-reference',field:false,review:r.note,reviewAction:note,issue:note,gv:'V1.37-A102',parts,box,v:new Float32Array(v),ind:new Uint16Array(ind)});
}
window.eco137Data=R;
})();
