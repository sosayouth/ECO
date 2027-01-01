(()=>{'use strict';
const M=window.eco142,V=window.eco140,R=window.eco87;if(!M||!V||!R)return;
const cards=M.catalog(),by=new Map(cards.map(c=>[c.id,c])),objects=R.getIndex().map(x=>x.o);
const rows=[
 ['CP-101','1대','라인형 · Ø32 · 0.75kW · 67 L/min · 양정 11m · 3/380/60','천장 복사 냉난방','cad-rad-ceiling-pipe'],
 ['FP-101','1대','라인형 · Ø32 · 0.75kW · 52 L/min · 양정 12m · 3/380/60','바닥 복사 냉난방','cad-rad-floor'],
 ['DP-101','1대','라인형 · Ø32 · 0.75kW · 42 L/min · 양정 10m · 3/380/60','제습기 복사 냉난방','cad-rad-dehumid'],
 ['HPP-101','1대','라인형 · Ø40 · 1.5kW · 200 L/min · 양정 11m · 3/380/60','히트펌프용 냉온수','cad-rad-pipe'],
 ['BT-101','1대','500 L · 65/65 mm · STS304 · Ø750×H1000 mm · 단열 50t','2층 창고','2F::storage'],
 ['ET-101','1대','50 L · BLADDER · Ø400×H690 mm · 25A · SS400','옥탑층 기계실','RF::PH103 기계실'],
 ['DH-101','1대','DA2000 · 242.7 L/day · 2,000 CMH · 200 Pa · 3.5 kW · 1052×535×798 mm · 114 kg','천장형 제습장치 · M404 2층 제습덕트','cad-rad-dehumid']
].map(([id,qty,spec,loc,ref])=>({id,qty,spec,loc,ref,objects:objects.filter(o=>ref.includes('::')?o.rk===ref&&o.layer==='floor':o.layer===ref)})).filter(r=>by.has(r.id));
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
const note=r=>'M003 설계 '+r.qty+' · '+r.spec+' · '+r.loc+' · 개별 설치 좌표 미확정';
function buttons(host,r){if(!r.objects.length)return;const room=r.ref.includes('::');const floors=[...new Set(r.objects.map(o=>o.floor))];for(const f of floors){const os=r.objects.filter(o=>o.floor===f);host.append(b((room?'공간 참고 보기':'관련 계통 참고 보기')+' · '+f,()=>V.showRefs(os.map(o=>o.id),f,r.id+' '+(room?'설계 지정 공간':'관련 계통 참고'),room?'arch':'mech','candidate')))}}
const old=window.eco153?.panel;if(old){const prev=window.eco153.searchNote;window.eco153.searchNote=id=>[prev?.(id),rows.find(r=>r.id===id)?note(rows.find(r=>r.id===id)):null].filter(Boolean).join(' · ');window.eco153.panel=function(id,opt){const host=old(id,opt),r=rows.find(x=>x.id===id);if(r){host.append(e('h4','복사 냉난방 장비일람표 M003'),e('p',note(r)));buttons(host,r)}return host}}
const host=document.getElementById('mechanical159');if(host){const d=e('details');d.append(e('summary','복사 냉난방 장비 7종 · 설계 수량 및 공간·계통'),e('p','장비별 수량 및 사양은 설계 일람표 기준입니다. 3D 버튼은 설계 공간 또는 관련 계통만 표시하며 해당 장비 설치점은 아닙니다.'));for(const r of rows){const line=e('div');line.style.cssText='padding:6px 0;border-bottom:1px solid #dce4ea';line.append(e('strong',r.id+' · '+r.qty),e('p',r.spec+' · '+r.loc),b('관리정보',()=>M.preview(r.id)));buttons(line,r);d.append(line)}host.append(d)}
window.eco160Equipment={summary:()=>rows.map(r=>({id:r.id,qty:r.qty,refs:r.objects.length,room:r.ref.includes('::')}))};
window.eco160Topology?.render();
})();
