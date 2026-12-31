(()=>{'use strict';
// M-009 annotation origins (mm); common building translation checked against west wall,
// north wall and D.A. exterior corners. Markers represent lettering, NOT fan centres.
const group='CADHVAC_B1',g=getGroup(group);
const layers={'cad-m009-sa':'M-009 급기팬 명칭 지시','cad-m009-ea':'M-009 배기팬 명칭 지시'};
for(const [k,v] of Object.entries(layers)){labels[k]=v;P.subtypes[k]=v}
const R=[
 ['SF-101','급기팬',12521.275,12109.632,'machine'],
 ['EF-101','배기팬',16001.169,12108.971,'machine'],
 ['SF-102','급기팬',32028.552,13727.213,'electric'],
 ['EF-102','배기팬',32901.620,10227.904,'electric'],
 ['EF-103','배기팬',32653.149,17723.580,'electric']
].map(([asset,kind,u,v,room])=>({id:'CAD138-M009-'+asset,asset,name:asset+' '+kind+' · CAD 명칭 위치',room,layer:'cad-m009-'+(asset.startsWith('SF')?'sa':'ea'),xyz:[u/1000-5.44,v/1000-27.56,room==='machine'?-3.9:-3.2],source:'M-009 기계실 확대덕트 평면도 / M-201 공조·환기덕트 계통도',note:'M-009 개별 명칭의 문자 삽입점 XY를 건축 외곽 기준으로 상대 정합. 설비 설치 중심·외함·덕트 경로 아님. Z는 열람용. '+(asset==='EF-103'?'동측 도면 문자 위치와 주차장 배기 용도를 구별합니다.':'실제 설치 위치·높이는 별도 확인.')}));
for(const r of R){
 const [x,y,z]=r.xyz,w=.25,h=.32,v=new Float32Array([x-w,y,z,x,y-w,z,x+w,y,z,x,y+w,z,x,y,z+h,x,y,z-h]),ind=new Uint16Array([0,1,4,1,2,4,2,3,4,3,0,4,1,0,5,2,1,5,3,2,5,0,3,5]);
 const color=r.layer==='cad-m009-sa'?[.12,.45,.87]:[.90,.35,.10];
 g.push({id:r.id,name:r.name,layer:r.layer,st:r.layer,cat:r.layer,room:r.room,rk:'B1::'+r.room,floor:'B1',group,src:r.source,conf:'CAD annotation anchor only',status:'design-reference',scope:'cad-mep-reference',field:false,review:r.note,reviewAction:r.note,issue:r.note,gv:'V1.38-M009',parts:[[0,6,0,24,color]],box:[x-w,y-w,z-h,x+w,y+w,z+h],v,ind});
}
window.eco138Data=R;
})();
