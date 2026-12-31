(()=>{'use strict';
// 2D CAD bands are rendered as 3D visibility envelopes; underlying XY and reference IDs are unchanged.
const isPipe=o=>['fs-spr-pipe','fs-hydrant-pipe'].includes(o.layer);
function pipeEnvelope(o){
 const v=[],ind=[],parts=[],color=o.layer==='fs-spr-pipe'?[.91,.12,.18]:[.95,.48,.08];
 for(const [po,pc,io,ic] of o.parts){
  if(pc%12!==0||ic%6!==0)return o;
  for(let n=0;n<pc;n+=12){
   const q=Array.from({length:4},(_,i)=>Array.from(o.v.subarray(po+n+i*3,po+n+i*3+3)));
   if(q.some(p=>p.length!==3||p.some(x=>!Number.isFinite(x))))return o;
   // Preserve exact plan outline; 0.14 m visual extrusion only, never a measured diameter.
   const base=v.length,ix=ind.length;
   for(const z of [-.07,.07])for(const p of q)v.push(p[0],p[1],p[2]+z);
   ind.push(0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7);
   parts.push([base,24,ix,36,color]);
  }
 }
 if(!parts.length)return o;
 return {...o,v:new Float32Array(v),ind:new Uint16Array(ind),parts,box:[...o.box.slice(0,2),o.box[2]-.07,...o.box.slice(3,5),o.box[5]+.07],reviewAction:(o.reviewAction||'')+' / 0.14m 표시용 두께(관경 아님). 기존 설계 XY 및 가상 Z 중심 유지.',displayExtrusion129:true};
}
const orig=getGroup;getGroup=function(k){const a=orig(k);if(k.startsWith('FIRE_')&&!a._pipe129){for(let i=0;i<a.length;i++)if(isPipe(a[i]))a[i]=pipeEnvelope(a[i]);Object.defineProperty(a,'_pipe129',{value:true})}return a};
const candidates=[
 ['T-101','CAD879-M008-5B7','B1','저수조','rectTank',[2,1.5,1.167],'machine'],
 ['CTRL-BV','CAD88-M701-1F8F5C','B1','우수 인입 버터플라이 밸브','butterfly',[.60,.42,.7],'설계 문자 위치'],
 ['CTRL-CO','CAD88-M701-1F8F56','B1','CO 농도 검출기','ambientSensor',[.42,.34,.46],'설계 문자 위치'],
 ['HEAT-TSK-01','CAD88-M601-2B5D8','4F','동파방지 온도조절기','levelController',[.42,.28,.48],'설계 문자 위치']
];
const by=new Map();
for(const [id,ref,floor,name,mesh,dim,room] of candidates){
 const a=getGroup('SYSTEM_'+floor),o=a.find(x=>x.id===ref);if(!o||!window.eco109Mesh)continue;
 const [w,d,h]=dim,x=(o.box[0]+o.box[3])/2,y=(o.box[1]+o.box[4])/2,z=id==='T-101'?-6.42:(o.box[2]+o.box[5])/2-h/2;
 const shape=window.eco109Mesh.make(mesh,w,d,h,[.56,.38,.76],x,y,z);
 const oid='EQ129-'+id,note='도면 문자 기준의 축소 참고 형상. 개별 설치 좌표·실측 치수·방향 미확정. '+(id==='T-101'?'설계 외곽 6×4.5×3.5m의 1/3 축소 표시. 2017 재질·용량 기록 별도 대조.':'표시 치수는 설명용이며 실제 제품 크기 아님.');
 const obj={...o,...shape,id:oid,name:id+' · '+name+' [문자 위치 후보]',room,rk:floor+'::'+room,layer:'equip-label-mech',st:'equip-label-mech',cat:'equipment-reference',scope:'equipment-label-reference',box:[x-w/2,y-d/2,z,x+w/2,y+d/2,z+h],src:o.src,review:note,reviewAction:note,gv:'V1.29-LABEL',status:'design-reference',field:false};
 a.push(obj);by.set(id,oid);
}
window.eco129Geometry={by,isPipe,pipeEnvelope};
})();