(()=>{'use strict';
const group='CADHVAC_B1',g=getGroup(group),layer='cad-water-fixture',mesh=window.eco109Mesh;if(!mesh)return;
labels[layer]='M309 위생기구 배수 접속점';P.subtypes[layer]=labels[layer];
const rows=[["WC-2", "S18", 12802.544, -7799.656, "wc"], ["WC-2", "S29", 12849.684, -11972.836, "wc"], ["LAV-2", "D31", 13339.717, -8773.541, "lavSquare"], ["LAV-2", "D81", 13339.717, -11023.667, "lavSquare"], ["LAV-1", "D8", 16159.051, -6264.342, "lavRound"], ["LAV-1", "D10", 16839.051, -6264.342, "lavRound"], ["LAV-1", "D68", 13836.551, -12437.676, "lavRound"], ["LAV-1", "D70", 14600.551, -12437.676, "lavRound"], ["UR-2", "D0", 15684.051, -12417.987, "urinal"], ["UR-1", "D1", 16634.051, -12417.987, "urinal"]],out=[];
for(const [asset,fid,u,v,kind] of rows){
 const x=u/1000-13.33565,y=v/1000+20.312843333333333,z=-4,id='CAD146-M309-'+fid;
 const m=mesh.make(kind,.48,.45,.46,[.29,.67,.73],x,y,z),p=Array.from(m.v),box=[0,1,2].map(i=>Math.min(...p.filter((_,j)=>j%3===i))).concat([0,1,2].map(i=>Math.max(...p.filter((_,j)=>j%3===i))));
 const note='M309 확대배관도 위생기구 명칭과 S/D 배관 접속점 대조. XY는 CAD 접속점, 높이와 형상은 표시용이며 실물 중심·설치수량 미확정.'+(asset==='LAV-2'?' M003 일람표 수량 공란과 불일치: 실물 수량으로 집계하지 않음.':'');
 g.push({id,name:asset+' · 위생기구 배수 접속점 참고',layer,st:layer,cat:layer,room:'wc',rk:'B1::wc',floor:'B1',group,src:'M309~310 확대배관도 / '+fid,conf:'CAD drain connection reference',status:'design-reference',scope:'cad-mep-reference',field:false,review:note,reviewAction:note,issue:note,gv:'V1.46-M309',shape146:true,box,...m});out.push({id,asset});
}
window.eco146Geometry=out;
})();
