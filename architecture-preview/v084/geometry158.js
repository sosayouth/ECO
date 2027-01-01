// Original E701/E801 CAD positions and referenced display bounds are unchanged.
// LTG and P block identifiers are not a product model or installation count.
(()=>{'use strict';
const ids=[],all=[];
const colors={'3-LTG':[.76,.52,.14],'11-LTG':[.92,.69,.20],'12-LTG':[.94,.82,.39],'112-LTG':[.85,.59,.29],'13-LTG':[.68,.48,.18],'P-09':[.83,.62,.28],'P-10':[.63,.45,.22]};
for(const f of ['B1','1F','2F','3F','4F'])for(const o of getGroup('ELECTRIC_'+f)){
 const light=o.layer==='el-light-symbol'&&String(o.src).startsWith('E701 / '),power=o.layer==='el-outlet-symbol'&&String(o.src).startsWith('E801 / ');if(!light&&!power)continue;
 const code=String(o.review||'미분류'),known=light?/-LTG$/.test(code):/^P-(09|10)$/.test(code);
 o.name=(light?(known?'조명 CAD 블록':'조명도면 기타 CAD 블록'):'전열 CAD 블록')+' · '+code+' · '+o.id.split('-').at(-1);
 o.issue=(o.issue||'')+' / V1.58 원본 블록 '+code+' · 계약 형식·실제 기기 대응 미확정';all.push(o.id);
 if(!known||!colors[code])continue;
 const [x,y,z,X,Y,Z]=o.box,w=X-x,d=Y-y,h=Z-z;if(!(w>0&&d>0&&h>0))continue;
 const v=[],ind=[],parts=[],c=colors[code],pale=[.94,.93,.87],dark=[.32,.28,.22];
 const b=(a,c,e,A,C,E,color)=>{const p=v.length,io=ind.length;for(const [i,j,k] of [[a,c,e],[A,c,e],[A,C,e],[a,C,e],[a,c,E],[A,c,E],[A,C,E],[a,C,E]])v.push(x+i*w,y+j*d,z+k*h);ind.push(0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7);parts.push([p,8,io,ind.length-io,color])};
 if(light){b(.06,.14,.12,.94,.86,.52,c);b(.15,.24,.52,.85,.76,.76,pale);b(.12,.19,.76,.24,.81,.90,c)}
 else {b(.12,.12,0,.88,.88,.45,dark);b(.08,.08,.45,.92,.92,.84,c);b(.20,.20,.84,.80,.80,.98,pale)}
 o.v=v;o.ind=ind;o.parts=parts;o.issue+=' · 구분용 표시 형상(실물 치수·방향·콘센트 구수 아님)';ids.push(o.id);
}
window.eco158Geometry={ids,all};
})();
