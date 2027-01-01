(()=>{'use strict';
const M=window.eco142,R=window.eco87,V=window.eco140;if(!M||!R||!V)return;
const cards=M.catalog(),by=new Map(cards.map(c=>[c.id,c])),objects=R.getIndex().map(x=>x.o),obj=new Map(objects.map(o=>[o.id,o])),fs=['B1','1F','2F','3F','4F'],fn={B1:'지하1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층'};
const erv=objects.filter(o=>o.layer==='cad-erv-unit'&&String(o.src).startsWith('M210'));
const types=['ERV-101','ERV-102','ERV-103','ERV-104'],matrix=[[1,0,1,4],[0,0,2,2],[0,1,2,0],[0,0,4,0],[1,2,4,0]];
const schedule=[
 ['ERV-101','2대','350 CMH','B1 준비실·4F 자치활동실'],['ERV-102','3대','500 CMH','2F 북카페-2·4F 전망휴게실·댄스-A'],['ERV-103','13대','800 CMH','B1·1F~4F 일람표 공간 지정'],['ERV-104','6대','1,000 CMH','B1 대강당·댄스-C / 1F 다목적실-A'],
 ['SF-101','1대','덕트 인라인 급기','B1 기계실'],['SF-102','1대','덕트 인라인 급기','B1 전기실'],['EF-101','1대','덕트 인라인 배기','B1 기계실'],['EF-102','1대','덕트 인라인 배기','B1 전기실'],['EF-103','1대','덕트 인라인 배기','B1 주차장'],['EF-104','1대','시로코 배기','B1~4F 화장실 배기 계통'],['EF-105','6대','200 CMH · Ø150 · 0.04 kW','B1 댄스-C 화장실·1F 북카페-1 화장실·4F 샤워실 / M201 층별 2대'],['EF-106','3대','500 CMH · Ø250 · 0.04 kW','1F 통신실/방재실·체육활동장 창고 / M201 1+2대'],['EF-107','2대','1,800 CMH · 0.45 kW','B1 주차장 / M201 2대'],
 ['P-101','1SET','200 L/min ×3 · 40m · 3.7kW ×3','B1 기계실'],['P-102','2대','150 L/min · 11m · 0.95kW','B1 기계실'],['P-103','2대','150 L/min · 12m · 0.95kW','B1 재활용폐기물창고'],['P-104','1대','50 L/min · 11m · 0.4kW','일반 PIT층'],['P-105','1대','50 L/min · 11m · 0.4kW','승강기 PIT층'],
 ['EHW-101','14대','30 L · 2 kW','B1~4F 화장실 및 북카페 주방·2F 탕비실'],['EHW-102','2대','500 L · 5 kW','4F 남·여 샤워실'],['T-101','1조','94.5톤 총 / 74톤 유효','B1 기계실 · 6,000×4,500×3,500 mm · 소화용수 27톤 표기'],['AHU-101','1대','체육활동장 공조','힘이소사 계통'],['CDU-101','2대','AHU-101 공급용 · R-407C','1층 옥외 설치 지정']
];
const pits=[{id:'P-104',title:'일반 PIT 구조 참고',ids:['AB1-283bb6cbf660','AB1-f10cb2410545'],note:'M003 1대 / M301 계통도 P-104 / A101 일반 PIT 구조. 펌프 위치·수심·접속점 미확정.'},{id:'P-105',title:'승강기 PIT 평면 참고',ids:['AB1-3585f77e89c9'],note:'M003 1대 / M301 계통도 P-105 / A101 ELEV. PIT 별도 외곽. 펌프 위치·깊이·접속점 미확정.'}].map(p=>({...p,ids:p.ids.filter(id=>obj.has(id))}));
const linked=new Set(types.flatMap(id=>(by.get(id)?.refs||[]).map(r=>r.id)));
const candidates=erv.filter(o=>!linked.has(o.id));
const rows=fs.map((f,i)=>{const a=erv.filter(o=>o.floor===f),low=a.filter(o=>String(o.review).includes('350-500')).length,hi=a.filter(o=>String(o.review).includes('800-1000')).length;return{f,design:matrix[i],low,hi,cad:a.length,linked:a.filter(o=>linked.has(o.id)).length}});
const sums=types.map((_,i)=>matrix.reduce((s,r)=>s+r[i],0));
const candidateRows=[['ERV-101','B1 350~500 구간에서 1개 후보','CAD-M210-106C5D'],['ERV-104','1F 800~1000 구간의 잔여 2개 후보','CAD-M210-106CC0','CAD-M210-106CC1'],['ERV-103/104','B1 800~1000 잔여 3개(103 1대·104 2대)','CAD-M210-106C5C','CAD-M210-106C5E','CAD-M210-106C85']].map(([id,n,...ids])=>({id,n,ids:ids.filter(k=>obj.has(k))}));
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
const table=(h,rows)=>{const sc=e('div');sc.style.cssText='overflow-x:auto;margin:6px 0';const t=e('table');t.style.cssText='border-collapse:collapse;width:100%;min-width:480px;font-size:12px';for(const [i,row] of [h,...rows].entries()){const tr=e('tr');for(const v of row){const c=e(i?'td':'th');c.style.cssText='padding:6px;border-bottom:1px solid #dce4ea;text-align:left;vertical-align:top'+(i?'':';background:#e8eef4');if(typeof v==='string')c.textContent=v;else c.append(v);tr.append(c)}t.append(tr)}sc.append(t);return sc};
const show=(ids,f,caption,d='mech')=>V.showRefs(ids,f,caption,d,'candidate');
const notes=new Map(schedule.map(([id,q,s,loc])=>[id,'M003 장비일람표: '+q+' · '+s+' · '+loc+' (설계 수량, 현장 설치 미확정)']));
const add=(id,s)=>notes.set(id,[notes.get(id),s].filter(Boolean).join(' · '));
add('ERV-101','M201/M210 층·풍량 대조: 지하1층 1개 설계 유형 후보');
add('ERV-103','M201/M210 잔여: 지하1층 800~1000 기호 3개 중 1대, 개별 대응 미확정');
add('ERV-104','M201/M210 잔여: 1층 2개 설계 유형 후보, 지하1층 3개 중 2대, 개별 대응 미확정');
for(const p of pits)add(p.id,p.note);
const host=document.getElementById('evidence157');
if(host){
 const fold=e('details');fold.id='mechanical159';fold.append(e('summary','기계 장비일람표·미배치 위치 대조'),e('p','M003 장비일람표 23개 항목의 설계 수량과 M201 환기 계통도/M210 CAD 표시를 구분합니다.'));
 fold.append(e('h4','전열교환기 층별 수량·풍량 구간 정합'),e('p','설계 24대(350~500 CMH 5대 / 800~1000 CMH 19대) · 시운전 24대 · CAD 24개. 같은 수량은 실제 제품 설치 확인을 의미하지 않습니다.'));
 fold.append(table(['층','101 / 102 / 103 / 104','CAD 350~500 / 800~1000','세부 유형 참조'],rows.map(r=>[fn[r.f],r.design.join(' / '),r.low+' / '+r.hi,r.linked+' / '+r.cad])));
 fold.append(e('p','세부 유형 기존 연결 '+linked.size+'개 · 잔여 '+candidates.length+'개. 그중 3개는 단일 유형 후보, 지하1층 대용량 3개는 개별 대응 미확정.'));
 for(const c of candidateRows){if(!c.ids.length)continue;const row=e('div');row.style.cssText='display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin:5px 0';row.append(e('span',c.id+' · '+c.n),b('3D 후보 보기',()=>show(c.ids,obj.get(c.ids[0]).floor,c.id+' 설계 유형 후보')));fold.append(row)}
 fold.append(e('h4','PIT 배수펌프 설치 구역 참고'));for(const p of pits){fold.append(e('p',p.note));if(p.ids.length)fold.append(b(p.title,()=>show(p.ids,'B1',p.title,'arch')));if(by.has(p.id))fold.append(b(p.id+' 관리카드',()=>M.preview(p.id)))}
 const detail=e('details');detail.append(e('summary','M003 설계 장비 수량·사양 23개 항목'),table(['설비','수량','사양·지정 구역'],schedule.map(([id,q,s,loc])=>[by.has(id)?b(id,()=>M.preview(id)):id,q,s+' · '+loc])));fold.append(detail);host.append(fold);
}
if(window.eco153){const prev=window.eco153.searchNote,panel=window.eco153.panel;window.eco153.searchNote=id=>[prev?.(id),notes.get(id)].filter(Boolean).join(' · ');if(panel)window.eco153.panel=function(id,opt){const box=panel(id,opt);if(notes.has(id)){box.append(e('h4','M003 설계 수량·위치 근거'),e('p',notes.get(id)));const p=pits.find(x=>x.id===id);if(p?.ids.length)box.append(b(p.title,()=>show(p.ids,'B1',p.title,'arch')))}return box}}
const anchor=document.querySelector('.m144links');if(anchor&&typeof updateInspect86==='function'){const box=e('div');box.id='evidence159Inspect';anchor.after(box);let last;const prev=updateInspect86;updateInspect86=function(){prev();if(last===selected)return;last=selected;box.replaceChildren();const p=pits.find(x=>x.ids.includes(selected));if(p)box.append(e('strong','관련 배수펌프 설계 정보 (설치점 아님)'),e('p',p.note),b(p.id+' 관리카드',()=>M.preview(p.id)));const c=candidateRows.find(x=>x.ids.includes(selected));if(c)box.append(e('strong','전열교환기 설계 유형 후보'),e('p',c.n+' · 설치 제품 확인 전'),b('동일 후보 보기',()=>show(c.ids,obj.get(c.ids[0]).floor,c.id+' 설계 유형 후보')))}}
window.eco159={summary:()=>({rows,sums,erv:erv.length,linked:linked.size,unlinked:candidates.length,uniqueCandidate:candidateRows.slice(0,2).reduce((a,c)=>a+c.ids.length,0),unresolved:candidateRows[2].ids.length,pits:pits.map(p=>({id:p.id,ids:p.ids})),schedule:schedule.length}),notes:id=>notes.get(id)};
})();
