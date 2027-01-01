(()=>{'use strict';
const group='CADHVAC_B1',g=getGroup(group),mesh=window.eco109Mesh;if(!mesh)return;
const layer='cad-water-fixture',unmatched='cad-water-fixture-unmatched';labels[unmatched]='M309 WC-1 · 일람표 코드 불일치';P.subtypes[unmatched]=labels[unmatched];
const rows=[["SS-1", "D23", -3.826599, 13.735167333333333, "cleanSink", "core"], ["WC-1", "S6", 3.3186990000000005, 11.566689333333333, "wc", "wc"], ["WC-1", "S7", 2.3986990000000006, 11.566689333333333, "wc", "wc"], ["WC-1", "S8", 1.4786990000000007, 11.566689333333333, "wc", "wc"], ["WC-1", "S9", 0.5586990000000007, 11.566689333333333, "wc", "wc"], ["WC-1", "S48", 2.298699000000001, 10.456979333333333, "wc", "wc"], ["WC-1", "S49", 3.3186990000000005, 10.456979333333333, "wc", "wc"]],out=[];
for(const [asset,fid,x,y,kind,room] of rows){const matched=asset==='SS-1',l=matched?layer:unmatched,id='CAD147-M309-'+fid,z=-4;
 const m=mesh.make(kind,.48,.45,.46,matched?[.29,.67,.73]:[.86,.50,.13],x,y,z),p=Array.from(m.v),box=[0,1,2].map(i=>Math.min(...p.filter((_,j)=>j%3===i))).concat([0,1,2].map(i=>Math.max(...p.filter((_,j)=>j%3===i))));
 const note='M309 확대배관도 명칭 및 배수·오수 접속점 대조. CAD XY 위치, 표시 형상 및 Z는 열람용. '+(matched?'SS-1 청소 씽크 일람표 대응.':'WC-1 도면 명칭에 해당하는 M003 관리카드 없음. WC-2/3에 합산하지 않음. 실물 수량·기종 미확정.');
 g.push({id,name:asset+' · '+(matched?'청소 씽크 배수 접속점':'양변기 오수 접속점 · 코드 불일치'),layer:l,st:l,cat:l,room,rk:'B1::'+room,floor:'B1',group,src:'M309~310 확대배관도 / '+fid,conf:'CAD connection reference',status:'design-reference',scope:'cad-mep-reference',field:false,review:note,reviewAction:note,issue:note,gv:'V1.47-M309',shape146:true,box,...m});out.push({id,asset:matched?asset:null});
}
window.eco147Geometry=out;
})();
