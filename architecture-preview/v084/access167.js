(()=>{'use strict';
const A=window.eco167Access,M=window.eco142,R=window.eco87,V=window.eco140;
if(!A||!M||!R||!V)return;
const ids=[A.id,A.slab,'AB1-f10cb2410545','AB1-283bb6cbf660'],sump='CAD166-A101-PIT-SUMP1000';
const by=new Map(R.getIndex().map(r=>[r.id,r.o]));
const group={id:'pit-access167',name:'PIT층 상부 점검구 및 접근 구조',keys:'점검구 PIT 상부점검구 접근 개구 1000 1000 A-101 A-102 집수정 P-104',disc:'arch',kind:'candidate',note:'A-101 위치·A-102 1000×1000 설계 치수 · 실제 개구 및 덮개 미확인',refs:ids.filter(x=>by.has(x)).map(id=>({id,floor:'B1'})),cards:[]};
const old=M.typeGroups;M.typeGroups=()=>[...old(),group];
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x};
const b=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
function show(a,title,disc='arch'){const v=a.filter(i=>by.has(i));if(v.length)V.showRefs(v,'B1',title,disc,'candidate')}
const note='A-101 상부점검구 지시선과 A-102 PIT층 점검구설치(1000X1000) 기호를 교차 확인. 설계 1m×1m. 독립 도면 상대 맞춤 X 차이 약 0.31m; A-101 PIT 내부 기준으로 설계 참조 개구를 표시합니다. 실제 덮개·재질·시공 위치·개방 상태 미확인.';
function render(){
 const host=document.getElementById('sump166');if(host&&!document.getElementById('access167')){
  const h=e('section');h.id='access167';h.style.cssText='border-top:1px solid #dce4ea;margin-top:10px;padding-top:8px';
  h.append(e('h4','PIT 상부 점검구 · 설계 접근 위치'),e('p',note));const ctrl=e('div');ctrl.style.cssText='display:flex;flex-wrap:wrap;gap:6px';
  ctrl.append(b('점검구 3D 확대',()=>show([A.id],'A-101·102 PIT 상부 점검구')),b('점검구와 PIT 구조',()=>show(ids,'PIT 점검구·슬래브·하부 구조')),b('PIT 집수정 3D',()=>show([sump],'A-101 PIT 집수정','mech')));h.append(ctrl);host.append(h);
 }
 const rain=document.getElementById('rain165');if(rain&&!document.getElementById('rain167Evidence')){
  const d=e('details');d.id='rain167Evidence';d.append(e('summary','원본 계통 표기 · 관경·범위 구분'));
  const list=e('ul');for(const txt of ['우수 유입(100A) · M-501 TXT FID 38: 계통 표기 관경 100A. 실제 모든 우수관의 관경이 아님.','외부 우수관로 연결 · TXT 32 / 우수맨홀 · TXT 33: 외부 접속이 설계상 표시됨. 실제 위치·경로·수량 미확정.','우수 유입관 처리장 내 후렌지 마감 · TEXT 154: 처리장 인터페이스 표기. 외부 구간을 임의 연장하지 않음.','OUT OF SCOPE · TXT 39 / TEXT 152; OWNER SCOPE · TXT 42: 원본 범위 표기를 유지. 경계 밖 시설의 배치 확정 아님.'])list.append(e('li',txt));d.append(list);rain.append(d)
 }
 const panel=window.eco153?.panel;if(panel){window.eco153.panel=function(key,opt){const el=panel(key,opt);if(key==='P-104')el.append(e('h4','PIT 접근 위치'),e('p',note),b('점검구·PIT 구조 보기',()=>show(ids,'PIT 접근 구조')));return el}}
 const a=document.querySelector('.m144links');if(a&&typeof updateInspect86==='function'){const el=e('div');el.id='access167Inspect';a.after(el);const prev=updateInspect86;let last;updateInspect86=function(){prev();if(last===selected)return;last=selected;el.replaceChildren();if(selected===A.id||selected===A.slab)el.append(e('p',note),b('PIT 전체 구조',()=>show(ids,'PIT 접근 구조')),b('집수정 보기',()=>show([sump],'PIT 집수정','mech')))};updateInspect86()}
 if(location.hash==='#access167'){const h=document.getElementById('access167');if(h){for(let p=h;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;requestAnimationFrame(()=>h.scrollIntoView({block:'start'}))}}
}
window.eco167Access.group=group;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render,{once:true});else render();
})();
