// M309 enlarged plumbing plan: explicit text + arrowhead tip, not installed device center.
(()=>{'use strict';
const group='CADHVAC_B1',g=getGroup(group),layer='cad-water-drain-access154';
labels[layer]='청소구·바닥배수구 도면 지시점';P.subtypes[layer]=labels[layer];
const rows=[
 [26,0,[0],[13645.589,-8064],100,'C.O','S',14,37.6,1],
 [27,1,[1,2],[15060,-6760.636],50,'C.O','D',17,37.6,1],
 [28,2,[3,4],[16520.781,-6604.644],50,'F.D','D',13,136,1],
 [29,3,[5],[16876.639,-6798.225],50,'C.O','D',4,37.6,1],
 [30,4,[6],[15097.589,-8214],50,'C.O','D',25,37.6,1],
 [31,5,[7],[16739.078,-8664],100,'C.O','S',0,37.6,1],
 [161,6,[44],[16671.639,-11605.847],100,'C.O','S',38,37.6,2]
],out=[];
for(const [fid,arrow,leader,xy,diam,kind,pipe,pfid,gap,count] of rows){
 const [x,y]=[xy[0]/1000-13.33565,xy[1]/1000+20.312843333333333],z=-.85,id='CAD154-M309-T'+fid,v=[],ind=[],parts=[],r=.11,h=.10,n=12;
 const add=(z0,z1,rad,color)=>{const po=v.length,io=ind.length;for(const zz of [z0,z1])for(let i=0;i<n;i++){const a=i*2*Math.PI/n;v.push(x+rad*Math.cos(a),y+rad*Math.sin(a),zz)}v.push(x,y,z0,x,y,z1);for(let i=0;i<n;i++){const j=(i+1)%n;ind.push(2*n,j,i,2*n+1,n+i,n+j,i,j,n+j,i,n+j,n+i)}parts.push([po,2*n+2,io,ind.length-io,color])};
 add(z-h/2,z+h/2,r,kind==='F.D'?[.12,.56,.72]:[.45,.26,.68]);add(z+h/2,z+h/2+.025,r*.66,[.91,.91,.92]);
 const name=(kind==='F.D'?'바닥배수구 F.D':'청소구 C.O')+' Ø'+diam+(count===2?' ×2 도면 문자':'')+' · 지시점';
 const note='M309 TEXT '+fid+' / MA '+arrow+' / m-etc '+leader.join(',')+' 지시선 끝점. Ø'+diam+'는 도면 문자 표기; 표식 크기·높이는 표시용. '+(count===2?'×2 표기이나 하나의 지시점이며 두 번째 개별 위치는 미확정. ':'')+'인접 '+pipe+' 선형과 도면 XY 거리 '+gap+' mm; 실제 연결 및 설치 위치 미확정.';
 const box=[x-r,y-r,z-h/2,x+r,y+r,z+h/2+.025];
 g.push({id,name,layer,st:layer,cat:layer,room:'wc',rk:'B1::wc',floor:'B1',group,src:'M309 확대배관도 TEXT '+fid+' · MA '+arrow+' · 지시선 '+leader.join(',')+' · Ø'+diam,conf:'CAD annotation leader reference',status:'design-reference',scope:'cad-mep-reference',field:false,review:note,reviewAction:note,issue:note,gv:'V1.54-M309',box,v:new Float32Array(v),ind:new Uint16Array(ind),parts});
 out.push({id,fid,diam,kind,count,pipe,pfid,gap,near:'CAD134-M309-'+pipe+'-'+pfid,xy});
}
window.eco154Annotations=out;
})();
