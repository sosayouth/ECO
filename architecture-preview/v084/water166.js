(()=>{'use strict';
const M=window.eco142,R=window.eco87,V=window.eco140;if(!M||!R||!V)return;
const id='CAD166-A101-PIT-SUMP1000',oldIds=['CAD137-A102-SUMP1000','CAD137-A102-SUMP1500'],arch=['AB1-283bb6cbf660','AB1-f10cb2410545','AB1-3585f77e89c9'];
const by=new Map(R.getIndex().map(r=>[r.id,r.o])), all=[id,...oldIds].filter(i=>by.has(i));
const note='A-101 PIT층 평면도: 집수정 1,000×1,000×1,000mm, 원본 지시선 끝과 X 기호 중심 (215.13, 102.41), 일반 PIT EL46.90. P-104 설계 용도 관련 후보이며 개별 펌프·배관 연결 및 현장 설치는 미확정.';
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
const focus=(ids,title,disc='mech')=>{const a=ids.filter(i=>by.has(i));if(a.length)V.showRefs(a,'B1',title,disc,'candidate')};
function detail(host){const h=e('div');h.id='sump166';h.style.cssText='padding:10px;margin:10px 0;border:1px solid #cbd5e1;border-radius:8px;background:#f5fafc';
 h.append(e('h3','PIT·기계실·전기실 집수정 3D 확인'),e('p','A-101 PIT층 1개 + A-102 지하층 2개 도면 기호를 구분합니다. 실제 설치 수량·펌프 연결을 단정하지 않습니다.'));
 const controls=e('div');controls.style.cssText='display:flex;gap:6px;flex-wrap:wrap';controls.append(b('집수정 3개 함께 보기',()=>focus(all,'A-101·102 집수정 설계 외형')),b('PIT층 신규 집수정',()=>focus([id],'A-101 일반 PIT 집수정')),b('PIT 건축 구조',()=>focus(arch,'A-101 일반 PIT·승강기 PIT','arch')),b('P-104 관리정보',()=>M.preview('P-104')));h.append(controls);
 const sc=e('div');sc.style.overflowX='auto';const tbl=e('table');tbl.style.cssText='border-collapse:collapse;width:100%;min-width:450px;font-size:13px;margin-top:8px';
 [['도면','위치','외형 설계 치수','확인'],['A-101','일반 PIT','1000×1000×1000 mm',b('3D',()=>focus([id],'A-101 일반 PIT 집수정'))],['A-102','기계실 인접','1000×1000×1000 mm',b('3D',()=>focus([oldIds[0]],'A-102 기계실 인접 집수정'))],['A-102','동측 전력실 인접','1500×1500×1000 mm',b('3D',()=>focus([oldIds[1]],'A-102 동측 집수정'))]].forEach((r,i)=>{const tr=e('tr');r.forEach(v=>{const td=e(i?'td':'th');td.style.cssText='padding:6px;border-bottom:1px solid #dce4ea;text-align:left';typeof v==='string'?td.textContent=v:td.append(v);tr.append(td)});tbl.append(tr)});sc.append(tbl);h.append(sc,e('p','신규 일반 PIT 집수정은 기준 지상 1층 EL52.60m 대비 상단 Z=-5.70m, 설계 깊이 1m로 바닥 Z=-6.70m 표시. 기존 PIT 슬래브의 외곽·높이를 유지하고 설계 집수정 1㎡에 해당하는 개구를 반영했습니다. 실제 시공 개구 및 배관 접속은 미확인입니다. 벽 두께는 표시용입니다.'));
 const next=host.querySelector('#rain165');if(next)next.after(h);else host.prepend(h);
}
function render(){const host=document.getElementById('pipeRegister128')||document.getElementById('lineReview151');if(host&&!document.getElementById('sump166'))detail(host);
 const old=window.eco153?.panel;if(old){const prev=window.eco153.searchNote;window.eco153.searchNote=key=>[prev?.(key),key==='P-104'?note:''].filter(Boolean).join(' · ');window.eco153.panel=function(key,opt){const el=old(key,opt);if(key==='P-104'&&by.has(id))el.append(e('h4','A-101 일반 PIT 집수정'),e('p',note),b('설계 집수정 3D',()=>focus([id],'A-101 일반 PIT 집수정')));return el}}
 const a=document.querySelector('.m144links');if(a&&typeof updateInspect86==='function'){const el=e('div');el.id='sump166Inspect';a.after(el);const prev=updateInspect86;let last;updateInspect86=function(){prev();if(last===selected)return;last=selected;el.replaceChildren();if(selected===id)el.append(e('p',note),b('P-104 설계 관리정보',()=>M.preview('P-104')),b('PIT 건축 구조',()=>focus(arch,'A-101 PIT 건축 구조','arch')))};updateInspect86()}
}
window.eco166Sump={id,all,arch,note};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render,{once:true});else render();
})();
