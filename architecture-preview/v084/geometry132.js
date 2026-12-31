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

(()=>{'use strict';
// V1.32: directly annotated 2017 mechanical fire plan segments; preserve original IDs and XY.
const rows={
 '1F':{sheet:'MF-006',page:7,hydrants:3,dn:{'3A98':50,'3A99':80,'3A9A':50}},
 '2F':{sheet:'MF-007',page:8,hydrants:2,dn:{'4193':50,'4194':50,'4195':50,'4196':80,'4197':80,'4198':65}},
 '3F':{sheet:'MF-008',page:9,hydrants:2,dn:{'237B':50,'237D':50,'237E':50,'237F':65,'2380':65,'2381':65}},
 '4F':{sheet:'MF-009',page:10,hydrants:3,dn:{'1CED':50,'1CEF':50,'1CF0':50,'1CF1':50,'1CF2':80,'1CF3':80,'1CF4':65}}
};
const known=new Map(),tubes=new Map();
function tube(o){ // only original simple planar axis-aligned strips; not reconstructed routes.
 const [x0,y0,zLo,x1,y1,zHi]=o.box,dx=x1-x0,dy=y1-y0,z0=(zLo+zHi)/2;
 if(Math.min(dx,dy)>.081||Math.max(dx,dy)<.09||o.parts.length!==1)return;
 const flat=Math.abs(zHi-zLo)<1e-4&&o.parts[0][1]===12,extruded=o.displayExtrusion129&&Math.abs(zHi-zLo-.14)<1e-4&&o.parts[0][1]===24;if(!flat&&!extruded)return;
 const alongX=dx>dy,r=.07,cy=(y0+y1)/2,cx=(x0+x1)/2;
 // width perpendicular is .08; long axis bounds are original endpoints.
 const a=alongX?[x0,cy,z0]:[cx,y0,z0],b=alongX?[x1,cy,z0]:[cx,y1,z0];
 const n=12,v=[],ix=[];
 for(const t of [a,b])for(let j=0;j<n;j++){let q=j*2*Math.PI/n;v.push(t[0]+(alongX?0:r*Math.cos(q)),t[1]+(alongX?r*Math.cos(q):0),t[2]+r*Math.sin(q))}
 for(let j=0;j<n;j++){const k=(j+1)%n;if(alongX)ix.push(j,k,j+n,k,k+n,j+n);else ix.push(j,j+n,k,k,j+n,k+n)}
 for(let j=1;j<n-1;j++){if(alongX)ix.push(0,j+1,j,n,n+j,n+j+1);else ix.push(0,j,j+1,n,n+j+1,n+j)}
 return {v:new Float32Array(v),ind:new Uint16Array(ix),parts:[[0,v.length,0,ix.length,o.parts[0][4]]],box:[alongX?x0:cx-r,alongX?cy-r:y0,z0-r,alongX?x1:cx+r,alongX?cy+r:y1,z0+r]};
}
for(const [f,row] of Object.entries(rows)){const group=getGroup('FIRE_'+f);for(let i=0;i<group.length;i++){
 const o=group[i];if(o.layer!=='fs-hydrant-pipe'||!o.id.startsWith('CAD80-'+row.sheet.replace('-','')+'-'))continue;
 const suffix=o.id.split('-').pop(),dn=row.dn[suffix],m=tube(o);
 if(dn)known.set(o.id,{dn,floor:f,sheet:row.sheet,page:row.page});
 if(!m)continue;
 const note=(dn?'2017 준공 '+row.sheet+' 표시 호칭경 '+dn+'A(직접 대응 선형). ':'개별 관경 표기 미대응. ')+'기존 CAD XY 중심선 유지, 표시 외경 0.14m·가상 Z. 실측 관경·실제 설치 높이 아님.';
 group[i]={...o,...m,name:'소화전 배관 '+(dn?dn+'A · ':'관경 미확정 · ')+suffix,gv:'V1.32-PIPE',issue:note,reviewAction:note};tubes.set(o.id,{floor:f,dn:dn||null});
 }}
window.eco132={known,tubes,rows};
})();
