(()=>{'use strict';
// A-102 text centres fitted to the already registered B1 rain-room envelope.
// Marker only, not a tank body, measured point or validated interconnection.
const layer='cad-rain-label', group='CADHVAC_B1';
labels[layer]='빗물시설 명칭 위치 후보';P.subtypes[layer]='빗물시설 명칭 위치 후보';
const records=[
 {id:'CAD136-A102-V301',asset:'V-301',name:'빗물저류조',pdf:[239.0721,107.44345],color:'#16978d'},
 {id:'CAD136-A102-V302',asset:'V-302',name:'빗물저장조',pdf:[238.3921,107.31345],color:'#2168c4'}
];
const target=getGroup(group);if(!target)return;
for(const r of records){
 const x=-.47+(r.pdf[0]-239.35)*5.22,y=-10.753-(r.pdf[1]-107.06)*5.22,z=-5.7,d=.24;
 r.xyz=[x,y,z];const v=[x-d,y,z,x,y-d,z,x+d,y,z,x,y+d,z,x,y,z+d,x,y,z-d],ind=[0,1,4,1,2,4,2,3,4,3,0,4,1,0,5,2,1,5,3,2,5,0,3,5];
 const note='A-102 건축 평면도 문자 중심을 기존 빗물 하부 공간 외곽에 상대 맞춤한 위치 후보. Z=-5.70m와 마커 크기는 표시용. 설비 중심·외곽·구획·연결관·실측 설치 위치 아님.';
 target.push({id:r.id,name:r.name+' '+r.asset+' · A-102 명칭 위치 후보',layer,st:layer,cat:layer,room:'rain',rk:'B1::rain',floor:'B1',group,src:'A-102 지하 1층 건축 평면도 · 명칭',conf:'document-label-reference',status:'design-reference',scope:'cad-mep-reference',field:false,review:'명칭 대응만 확인',reviewAction:note,issue:note,gv:'V1.36-A102-LABEL',parts:[[0,6,0,24,r.color.match(/[0-9a-f]{2}/g).map(h=>parseInt(h,16)/255)]],box:[x-d,y-d,z-d,x+d,y+d,z+d],v:new Float32Array(v),ind:new Uint16Array(ind)});
}
window.eco136Data=records;
})();
