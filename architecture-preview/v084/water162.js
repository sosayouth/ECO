(()=>{'use strict';
const M=window.eco142,V=window.eco140,R=window.eco87;if(!M||!V||!R)return;
const by=new Map(R.getIndex().map(r=>[r.id,r.o]));
const structural=[
 ['AB1-b550df9b6cd3','빗물관리층 바닥','A-102 / A-301·304','+48.60 m','-4.00 m',-4],
 ['AB1-5aad129b4b8a','빗물저류조 하부 바닥','A-301·304','+45.43 m','-7.17 m',-7.17],
 ['AB1-1c58688a8aaa','빗물 하부 공간 외곽','A-301·304','+45.43~48.60 m','-7.17~-4.00 m',null]
];
const marks=['CAD136-A102-V301','CAD136-A102-V302'];
const tank=['CAD137-A102-T101-ALT','CAD879-M008-5B7','EQ129-T-101'];
const refs=ids=>ids.filter(id=>by.has(id)).map(id=>({id,floor:by.get(id).floor}));
const levels=[['지상 1층','52.60',0],['지하 1층','48.60',-4],['기계실','46.18',-6.42],['빗물저류조','45.43',-7.17]];
const capacities=[['A-102 건축 평면도','62 t','5,000 × 5,000 × 3,200','외접 직육면체 80 m³ · 유효용량 산식 미기재'],['M-003 기계 장비일람표','총 94.5 t / 유효 74.0 t','6,000 × 4,500 × 3,500','외접 직육면체 94.5 m³ · 소화용수 27 t 표기'],['M-801 기계 상세도','94.5 표기','—','M-003 총용량과 동일 수치 · 표기 단독 비교']];
const group=(id,name,keys,ids,disc,note)=>({id,name,keys,disc,kind:'candidate',note,cards:[],refs:refs(ids)});
const groups=[
 group('rain-section162','빗물저류조 하부 구조 · 단면 높이','우수 빗물 저류조 빗물저류조 저장조 빗물저장조 하부 구조 단면 높이 A301 A304 EL 45.43',structural.map(r=>r[0]),'arch','A-301·304 E.L. +45.43 m · 기존 구조 참조, 개별 탱크 형상 아님'),
 group('tank-source162','T-101 저수조 도면 대안 비교','T-101 저수조 물탱크 용량 62 94.5 74 A102 M003 M801',tank,'mech','A-102와 M-003 상이 · 같은 설비 후보의 다른 근거, 중복 수량 아님')
].filter(g=>g.refs.length);
const old=M.typeGroups;M.typeGroups=()=>[...old(),...groups];
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
const show=(ids,label,d)=>{const a=refs(ids);if(a.length)V.showRefs(a.map(r=>r.id),'B1',label,d,'candidate')};
const table=(headers,rows)=>{const sc=e('div');sc.style.cssText='overflow-x:auto';const t=e('table');t.style.cssText='width:100%;min-width:440px;font-size:12px;border-collapse:collapse';for(const [i,row] of [headers,...rows].entries()){const tr=e('tr');for(const x of row){const td=e(i?'td':'th');td.style.cssText='padding:6px;text-align:left;border-bottom:1px solid #dce4ea'+(i?'':';background:#e8eef4');if(typeof x==='string')td.textContent=x;else td.append(x);tr.append(td)}t.append(tr)}sc.append(t);return sc};
function render(){
 const root=document.getElementById('lineReview151');if(!root)return;
 const fold=e('details');fold.id='water162';fold.append(e('summary','저류·저수시설 단면 높이 및 용량 대조'));
 fold.append(e('p','건축 A-301·304 두 단면에서 빗물저류조 E.L. +45.43 m를 대조했습니다. 기준 지상 1층 +52.60 m를 모델 Z=0으로 환산하면 -7.17 m입니다. 지하층 바닥보다 3.17 m 낮습니다. 기존 하부 구조는 이 기준 높이와 일치합니다.'));
 fold.append(table(['구역','도면 E.L. (m)','모델 Z (m)'],levels.map(([n,l,z])=>[n,l,z.toFixed(2)])));
 const controls=e('div');controls.style.cssText='display:flex;flex-wrap:wrap;gap:6px';controls.append(b('하부 구조 3D',()=>show(structural.map(r=>r[0]),'빗물관리층·저류조 하부 구조','arch')),b('저류·저장조 명칭 위치',()=>show(marks,'A-102 빗물저류·저장조 명칭 위치','mech')),b('저수조 도면 비교 3D',()=>show(tank,'T-101 상이한 도면 근거','mech')));fold.append(controls);
 fold.append(e('p','3D의 하부 바닥·외곽은 건축 참고 구조입니다. 내부 칸막이·관통부·실제 벽체 두께·저류조와 저장조의 독립 외곽 및 연결관은 미확정입니다.'));
 fold.append(e('h4','T-101 저수조 · 서로 다른 설계 수치'),table(['근거','용량 표기','치수 (mm)','비교'],capacities),e('p','6.0 × 4.5 × 3.5 = 94.5 m³. 유효 74.0 t와 소화용수 27 t의 관계는 원문 표기를 유지하며 27 t를 더하지 않습니다. A-102의 62 t도 추가 탱크로 합산하지 않습니다. V-301/V-302의 용량과는 별도입니다.'),b('T-101 관리정보',()=>M.preview('T-101')));
 fold.append(e('p','미확정: M-501~503 원본과 토목 C-011~015의 위치·연결관은 현재 변환 결과로 추가 좌표를 검증하지 못했습니다. 기존 계통 참고와 CAD 확인 완료 요소를 유지합니다.'));root.append(fold);
 const oldPanel=window.eco153?.panel;if(oldPanel){const prevNote=window.eco153.searchNote;const note=id=>id==='T-101'?'A-102 62 t / M-003 94.5 t·유효 74.0 t / 소화용수 27 t · 도면 간 차이':/^V-30[12]$/.test(id)?'A-102 B119 하부 빗물관리층 · A-301·304 단면 저류조 EL 45.43 m · 개별 외곽 미확정':'';window.eco153.searchNote=id=>[prevNote?.(id),note(id)].filter(Boolean).join(' · ');window.eco153.panel=function(id,opt){const host=oldPanel(id,opt);if(note(id)){host.append(e('h4','도면 간 정합'),e('p',note(id)),b(id==='T-101'?'상이한 저수조 근거 3D':'빗물 하부 구조 3D',()=>id==='T-101'?show(tank,'T-101 도면 비교','mech'):show(structural.map(r=>r[0]),'빗물저류조 하부 구조','arch')))}return host}}
 const anchor=document.querySelector('.m144links');if(anchor&&typeof updateInspect86==='function'){const box=e('div');box.id='water162Inspect';anchor.after(box);let last;const prev=updateInspect86;updateInspect86=function(){prev();if(last===selected)return;last=selected;box.replaceChildren();const r=structural.find(r=>r[0]===selected);if(r)box.append(e('strong',r[1]),e('p',r[2]+' · 도면 '+r[3]+' / 모델 '+r[4]+' · 개별 탱크 형상 아님'),b('저류·저장조 명칭 위치',()=>show(marks,'빗물시설 명칭 위치','mech')));else if(marks.includes(selected))box.append(e('p','A-102 명칭 중심 후보 · 하부 구조 단면 높이 -7.17 m (설비 마커 높이 아님)'),b('하부 구조 3D',()=>show(structural.map(r=>r[0]),'빗물저류조 하부 구조','arch')));else if(tank.includes(selected))box.append(e('p','T-101 도면 간 용량 차이 · 62 / 94.5 / 유효 74 t · 동일 여부 확인 전 합산 금지'),b('근거 대조',()=>{root.open=true;fold.open=true;fold.scrollIntoView({block:'nearest'})}))};updateInspect86()}
}
window.eco162Water={levels,capacities,structural,groups,refs};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render,{once:true});else render();
})();
