(()=>{'use strict';
const api=window.eco91,lib=window.eco109,mesh=window.eco109Mesh;
if(!api||!lib?.descriptorFor||!mesh)return;
const e=(t,v,cls)=>{const n=document.createElement(t);if(v!==undefined)n.textContent=String(v);if(cls)n.className=cls;return n},b=(t,f)=>{const n=e('button',t);n.type='button';n.onclick=f;return n};
const specRows=JSON.parse(document.getElementById('specData876').textContent),specById=new Map(specRows.map(x=>[x.id,x]));
// Dimensions are explicitly documented design dimensions, never installed-object measurements.
const dim={
 'T-101':[6000,4500,3500],'BT-101':[750,750,1000],'ET-101':[400,400,690],
 'CTRL-DDC-1':[700,250,1300],'CTRL-DDC-2':[700,250,1300],'CTRL-FP-1':[400,250,600],'CTRL-FP-OA':[300,400,400]
};
const shapeCache=new Map();
function shapes(id){if(!shapeCache.has(id))shapeCache.set(id,lib.descriptorFor(id));return shapeCache.get(id)}
function tag(s){
 if(/미확정|미확인|미기록|확인 필요|참조|대조|표기 상이/.test(s))return '자료 대조';
 if(/MCCB|ELB|ACB|ATS|SPD|\b\d+AF\b|\b\d+AT\b|kA\b/i.test(s))return '차단기·전기 보호';
 if(/kcal\/h|냉방|난방|냉온수/i.test(s)&&/kW|kcal/i.test(s))return '냉난방 능력';
 if(/CMH|m³\/h|m3\/h|L\/min|풍량/i.test(s))return '유량·풍량';
 if(/양정|^\d+(?:\.\d+)?\s*m$/i.test(s))return '양정';
 if(/\d\s*(?:kW|HP|W)\b/i.test(s)&&!/\d\s*W\s*[×x]/i.test(s))return '전력·출력 표기';
 if(/kVA/i.test(s))return '피상전력·출력 표기';
 if(/V(?:AC|DC)?\b|Hz|φ|Φ|^[123]\/\d+\/\d+|mADC/i.test(s))return '전원·전기 신호';
 if(/R-\d{3}/i.test(s))return '냉매';
 if(/STS\d+|SS400|PES|MOLD TYPE/i.test(s))return '재질·형식';
 if(/mm|Ø|\d+\s*A\b/i.test(s))return '규격·접속구 표기';
 if(/\d\s*(?:L|t|Ton|kg|m³|L\/day)\b/i.test(s))return '용량·중량';
 if(/°C|ppm|%RH|kPa|mbar/i.test(s))return '측정·정격 범위';
 return '기타 원문 사양';
}
const groups=['냉난방 능력','유량·풍량','양정','전력·출력 표기','피상전력·출력 표기','전원·전기 신호','차단기·전기 보호','냉매','용량·중량','규격·접속구 표기','재질·형식','측정·정격 범위','기타 원문 사양','자료 대조'];
function profile(c){
 const raw=specById.get(c.id),source=String(c.spec||''),by=new Map();
 if(c.type==='design'&&source)for(const s of source.split(/\s+·\s+/).filter(Boolean)){const k=tag(s);if(!by.has(k))by.set(k,[]);by.get(k).push(s)}
 return {id:c.id,raw:source,fields:c.type==='ledger'?[['대장 모델 표기',source||'미기록']]:c.type==='duct'?[['관리 유형','매립형 덕트 공간 단위 · 장비 수량 및 경로 미확정']]:groups.filter(k=>by.has(k)).map(k=>[k,by.get(k).join(' · ')]),dim:dim[c.id]||null,shapes:shapes(c.id),handles:raw?.handles||[],source:c.source,status:c.state};
}
function draw(cv,desc,az,el){
 const ctx=cv.getContext('2d');if(!ctx)return;
 const g=mesh.make(desc.mesh,...desc.ratio,desc.color),W=cv.width,H=cv.height,scale=Math.min(W,H)*.82/Math.hypot(...desc.ratio),ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el),right=[ca,sa,0],up=[-sa*se,ca*se,ce],front=[sa*ce,-ca*ce,se],dot=(a,b)=>a.reduce((x,y,i)=>x+y*b[i],0),project=p=>[W/2+scale*dot(p,right),H/2-scale*dot(p,up)],tri=[];
 ctx.fillStyle='#e7eef4';ctx.fillRect(0,0,W,H);
 for(const [po,pc,io,ic,c] of g.parts)for(let j=io;j<io+ic;j+=3){const ps=[0,1,2].map(k=>{const i=po+3*g.ind[j+k];return [g.v[i],g.v[i+1],g.v[i+2]-desc.ratio[2]/2]});const a=ps[1].map((x,i)=>x-ps[0][i]),d=ps[2].map((x,i)=>x-ps[0][i]),n=[a[1]*d[2]-a[2]*d[1],a[2]*d[0]-a[0]*d[2],a[0]*d[1]-a[1]*d[0]],shade=.6+.4*Math.abs(dot(n,[.3,-.5,.812])/(Math.hypot(...n)||1));tri.push({p:ps.map(project),z:ps.reduce((s,p)=>s+dot(p,front),0),fill:'rgb('+c.map(x=>Math.round(x*255*shade)).join(',')+')'})}
 tri.sort((a,b)=>a.z-b.z);for(const t of tri){ctx.beginPath();t.p.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=t.fill;ctx.fill();ctx.strokeStyle=t.fill;ctx.lineWidth=.6;ctx.stroke()}
}
const css=e('style');css.textContent='.e121-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;margin:10px 0}.e121-panel{border:1px solid #d6e1eb;border-radius:10px;padding:12px;min-width:0;background:#fff}.e121-panel h4{margin:0 0 8px}.e121-panel dl{display:grid;grid-template-columns:minmax(95px,.8fr) minmax(0,1.5fr);gap:5px 8px;font-size:13px;margin:8px 0}.e121-panel dt{font-weight:600;color:#526a80}.e121-panel dd{margin:0;overflow-wrap:anywhere}.e121-panel canvas{display:block;width:100%;height:auto;aspect-ratio:1.6;border-radius:8px}.e121-bar{display:flex;gap:5px;flex-wrap:wrap;margin:7px 0}.e121-bar button{min-height:36px;padding:6px 9px;font-size:13px}.e121-panel p{font-size:13px;overflow-wrap:anywhere}.e121-note{background:#fff5df;border-radius:6px;padding:7px;color:#775123}.e121-panel details{font-size:13px;overflow-wrap:anywhere}.e121-panel select{width:100%;max-width:100%;font-size:13px}@media(max-width:900px){.e121-layout{grid-template-columns:1fr}}';document.head.append(css);
function row(dl,k,v){dl.append(e('dt',k),e('dd',v||'미기록'))}
function panel(c,local){
 const p=profile(c),root=e('div',undefined,'e121-layout'),data=e('section',undefined,'e121-panel'),geo=e('section',undefined,'e121-panel');root.append(data,geo);
 data.append(e('h4','설비 사양 · 출처별 구분'));const dl=e('dl');row(dl,'기준 분류',c.kind);row(dl,'수량 기준',c.quantity);for(const [k,v] of p.fields)row(dl,k,v);if(p.dim)row(dl,'설계 외곽 W×D×H',p.dim.join(' × ')+' mm');row(dl,'자료 출처',p.source);row(dl,'기준 상태',p.status);data.append(dl);
 const raw=e('details');raw.append(e('summary','사양 원문·CAD 식별자'),e('p',p.raw||'사양 미기록'),e('p',p.handles.length?'CAD handle: '+p.handles.join(' · '):'별도 CAD handle 미등록'));data.append(raw);
 const actual=e('details');actual.append(e('summary','현장 명판·설치 기록 '+(local===null?'읽기 실패':(local||[]).length+'건')));
 if(local?.length)for(const r of local){const d=e('dl');for(const [k,t] of [['maker','제조사'],['model','실물 모델명'],['serial','제조번호'],['capacity','명판 정격·용량'],['power','전원·정격 전력'],['location','실제 위치'],['install','설치일·연도'],['relation','계통 근거']])row(d,t,r.values?.[k]||r[k]||'미기록');row(d,'확인 근거',r.evidence);row(d,'확인일',r.date);actual.append(d)}
 else actual.append(e('p',local===null?'저장소를 읽지 못했습니다.':'실물 명판·설치일은 아직 검증 기록이 없습니다. 설계 자료를 실물 정보로 대체하지 않습니다.'));data.append(actual,b('명판·실물 정보 입력',()=>api.open(c.id)));
 geo.append(e('h4','설비 입체 미리보기'));
 if(!p.shapes.length){geo.append(e('p',c.type==='duct'?'천장 내부 설비의 위치·외형이 확인되지 않아 매립형 덕트의 개별 장비 형상을 생성하지 않습니다.':'해당 설계 항목의 독립 형상은 미등록입니다. 임의 외형이나 배치를 만들지 않습니다.','e121-note'));return root}
 let desc=p.shapes[p.shapes.length-1],az=-.72,el=.57;const cv=e('canvas');cv.width=480;cv.height=300;cv.setAttribute('role','img');const meta=e('p'),warn=e('p',undefined,'e121-note'),bar=e('div',undefined,'e121-bar');const redraw=()=>{cv.setAttribute('aria-label',desc.name+' 설비 참고 형상');draw(cv,desc,az,el);meta.textContent=desc.name+' · '+desc.parts;warn.textContent=(desc.dim?'설계 외곽 '+desc.dim+' · 실제 설치 치수 아님. ':'예시 비율 · 실측 치수 아님. ')+desc.note};
 if(p.shapes.length>1){const sel=e('select');sel.setAttribute('aria-label','독립 형상 선택');for(const s of p.shapes){const o=e('option',s.name);o.value=s.key;sel.append(o)}sel.value=desc.key;sel.onchange=()=>{desc=p.shapes.find(s=>s.key===sel.value)||desc;redraw()};geo.append(sel)}
 bar.append(b('입체',()=>{az=-.72;el=.57;redraw()}),b('정면',()=>{az=0;el=0;redraw()}),b('측면',()=>{az=Math.PI/2;el=0;redraw()}),b('회전',()=>{az+=Math.PI/4;redraw()}),b('크게 보기',()=>lib.go(desc.key)));
 geo.append(cv,bar,meta,warn,e('p',c.markers.length?'건물 속 기존 참조 위치는 아래 3D 버튼에서 확인합니다.':'건물 내 설치 위치는 미확정입니다. 독립 참고 형상만 표시합니다.','muted'));redraw();return root;
}
window.eco121={profile,panel,hasShape:id=>shapes(id).length>0,hasDim:id=>!!dim[id]};
})();