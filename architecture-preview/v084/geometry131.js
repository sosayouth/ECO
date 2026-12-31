(()=>{'use strict';
// V1.31: existing CAD markers + reviewed 2017 schematic. No original DWG or fabricated alignment.
const riserLayer='fs-riser-candidate131', floors=['B1','1F','2F','3F','4F'];
labels[riserLayer]='소화전 입상관 대조 후보';P.subtypes[riserLayer]=labels[riserLayer];
const ids=['CAD80-MF005-63536','CAD80-MF006-3A9C','CAD80-MF007-419A','CAD80-MF008-2383','CAD80-MF009-1CF6'];
const loc=ids.map((id,i)=>getGroup('FIRE_'+floors[i]).find(o=>o.id===id&&o.review==='PIPFRPT'));
const center=o=>o.box.slice(0,3).map((v,i)=>(v+o.box[i+3])/2);
const geometry=new Map(), erv=new Map(), risers=[];
function dash(a,b,r=.075){
 const v=[],ind=[],parts=[];const dist=Math.hypot(...a.map((v,i)=>v-b[i])),count=Math.ceil(dist/.48);
 for(let k=0;k<count;k++){const base=v.length,io=ind.length;for(const t of [k/count,Math.min(1,(k+.65)/count)])for(let j=0;j<10;j++){let ang=j*Math.PI/5;v.push(a[0]+(b[0]-a[0])*t+r*Math.cos(ang),a[1]+(b[1]-a[1])*t+r*Math.sin(ang),a[2]+(b[2]-a[2])*t)}
 for(let j=0;j<10;j++){let n=(j+1)%10;ind.push(j,n,10+n,j,10+n,10+j)}parts.push([base,60,io,60,[.69,.30,.85]])}
 return {v:new Float32Array(v),ind:new Uint16Array(ind),parts,box:[Math.min(a[0],b[0])-r,Math.min(a[1],b[1])-r,Math.min(a[2],b[2]),Math.max(a[0],b[0])+r,Math.max(a[1],b[1])+r,Math.max(a[2],b[2])]};
}
if(loc.every(Boolean))for(let i=0;i<loc.length-1;i++){
 const a=center(loc[i]),b=center(loc[i+1]),delta=Math.hypot(a[0]-b[0],a[1]-b[1]);if(delta>.03||b[2]<=a[2])continue;
 const id='RISER131-'+floors[i]+'-'+floors[i+1],note='MF-003 준공 계통도 및 MF-005~009 동일 PIPFRPT 기호 대조. XY 편차 '+(delta*1000).toFixed(1)+'mm(모델 변환 좌표). 점선은 후보 연결이며 실제 관경·설치 높이·물리 연결 미확정.';
 const o={...loc[i],...dash(a,b),id,name:'소화전 입상관 검토 후보 '+floors[i]+' → '+floors[i+1],layer:riserLayer,st:riserLayer,src:loc[i].src+' → '+loc[i+1].src+' / 2017 소방 준공도 p.4 MF-003',review:note,reviewAction:note,issue:note,gv:'V1.31-RISER-CANDIDATE',status:'design-reference',scope:'cad-mep-reference',sourceLayer:'PIPFRPT 층간 대조',field:false};
 getGroup('FIRE_'+floors[i]).push(o);risers.push({id,from:floors[i],to:floors[i+1],delta,refs:[ids[i],ids[i+1]]});
}
// Preserve original CAD object ID and coordinate center. Use an illustrative enclosure, not a product dimension.
for(const f of floors){const a=getGroup('CADHVAC_'+f);for(let i=0;i<a.length;i++){
 const o=a[i];if(o.layer!=='cad-erv-unit'||!['ERV350-500','ERV800-1000'].includes(o.review))continue;
 const [x,y,z]=center(o),[w,d,h]=[o.box[3]-o.box[0],o.box[4]-o.box[1],o.box[5]-o.box[2]];
 const family=o.review==='ERV350-500'?['ERV-101','ERV-102']:['ERV-103','ERV-104'];
 const note='원 CAD 블록 중심과 기존 표시 외곽 유지. '+o.review+' 형식 범위에 해당. 실제 외함 크기·개별 장비번호·설치 높이 미확정.';
 a[i]={...o,...window.eco109Mesh.make('erv',w,d,h,[.43,.66,.70],x,y,z-h/2),name:'전열교환기 '+o.review.replace('ERV','')+' CMH · '+o.id.split('-').pop(),reviewAction:(o.reviewAction||'')+' / '+note,gv:'V1.31-ERV',issue:note};erv.set(o.id,family)
}}
window.eco131={risers,erv,riserLayer,geometry};
})();