(()=>{'use strict';
// M207 two-sheet alignment checked against roof core walls; XY design glyphs only.
// Translation between sheets +49.068032 m X / -0.128108 m Y.
// Roof plan registration residual at core edges approx 0.10 m X, 0.006 m Y.
const group='RF',g=getGroup(group),out=[];
const xy=(x,y)=>[x/1000-49.068032-706.570172,y/1000+.128108-133.520925];
function add(id,name,layer,pts,z,h,color,asset){
 const p=pts.map(a=>xy(...a)),v=[],ind=[],n=p.length;
 for(const zz of [z,z+h])for(const [x,y] of p)v.push(x,y,zz);
 for(let i=1;i<n-1;i++)ind.push(0,i+1,i,n,n+i,n+i+1);
 for(let i=0;i<n;i++){const j=(i+1)%n;ind.push(i,j,n+j,i,n+j,n+i)}
 const box=[0,1,2].map(i=>Math.min(...v.filter((_,j)=>j%3===i))).concat([0,1,2].map(i=>Math.max(...v.filter((_,j)=>j%3===i))));
 const note='M207 옥탑 지붕 환기 평면 EA 기호·M003 장비일람표 대조. 계단 코어 벽체 기준 XY 좌표 정합(가로 약 0.10m 잔차). Z 및 기호 입체 높이는 열람용이며 실제 팬 외함·장착 위치·덕트 연결·실물 수량 미확정.';
 labels[layer]=layer==='cad-duct-roof-fan'?'옥탑 배기팬 설계 기호':'옥탑 배기 덕트 설계 선형';P.subtypes[layer]=labels[layer];
 g.push({id,name,layer,st:layer,cat:layer,room:'옥탑 지붕',rk:'RF::penthouse-roof',floor:'RF',group,src:'M207 옥탑 지붕 환기 평면 / EA · M003 EF-104',conf:'CAD plan reference',status:'design-reference',scope:'cad-mep-reference',field:false,review:note,reviewAction:note,issue:note,gv:'V1.49-M207',shape149:true,box,v:new Float32Array(v),ind:new Uint16Array(ind),parts:[[0,2*n,0,ind.length,color]]});
 out.push({id,asset});
}
add('CAD149-M207-EF104','EF-104 배기팬 · CAD 평면 기호','cad-duct-roof-fan',[[750607.204,146942.817],[751007.204,146942.817],[751007.204,147542.817],[750607.204,147542.817]],18.50,.38,[.15,.50,.65],'EF-104');
add('CAD149-M207-EA','EA 600×400 · 배기 덕트 전이부','cad-duct-roof-ea',[[751007.204,146942.817],[751246.429,146942.817],[751433.934,147074.817],[751483.934,147074.817],[751483.934,147410.817],[751433.934,147410.817],[751246.429,147542.817],[751007.204,147542.817]],18.50,.40,[.18,.64,.65],null);
window.eco149Geometry=out;
})();
