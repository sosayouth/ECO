(()=>{'use strict';
const V=window.eco140,R=window.eco87;if(!V||!R)return;
const floors=['B1','1F','2F','3F','4F','RF'],fn={B1:'지하1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층',RF:'옥상·옥탑'};
const all=R.getIndex().map(x=>x.o),records=[
 {id:'smoke',name:'광전식 연기감지기',layer:'fs-smoke',sheet:2,p:16,qty:[30,10,21,6,8,3],detail:['자동화재 4 + 스프링클러 26','10','자동화재 19 + 계단 2','6','자동화재 7 + 계단 1','자동화재 1 + 계단 1 + E/V 1'],card:'FIRE-REF-ED01'},
 {id:'diff',name:'차동식 스포트형 감지기',layer:'fs-heat-diff',sheet:2,p:16,qty:[64,12,15,14,19,1],detail:['자동화재 6 + 스프링클러 58','12','15','14','19','1'],card:'FIRE-REF-ED03'},
 {id:'fixed',name:'정온식 스포트형 감지기',layer:'fs-heat-fixed',sheet:2,p:16,qty:[5,null,null,null,null,null],detail:['스프링클러 5'],card:'FIRE-REF-ED04'},
 {id:'exit',name:'피난구·통로 유도등',layer:'fs-exit',sheet:3,p:22,qty:[34,19,9,17,17,2],detail:['피난구 18 + 거실 9 + 복도 1 + 객석 6','피난구 13 + 거실 5 + 계단 1','피난구 5 + 거실 1 + 계단 2 + 복도 1','피난구 12 + 거실 1 + 계단 2 + 복도 1+1','피난구 11 + 거실 1 + 계단 2 + 복도 2+1','피난구 1 + 계단 1'],card:'FIRE-REF-EXIT'},
 {id:'visual',name:'시각경보장치',layer:'fs-visual',sheet:4,p:28,qty:[16,13,8,12,17,null],detail:['16','13','8','12','17']}
].map(k=>({...k,rows:floors.map((f,i)=>{const sheet='EF'+k.sheet+'0'+(i+1),refs=all.filter(o=>o.floor===f&&o.layer===k.layer&&String(o.src).startsWith(sheet+' / ')),q=k.qty[i],state=q===null?'범례 미기재':q===refs.length?'수량 일치':'수량 차이';return{floor:f,sheet,page:k.id==='visual'&&i===5?null:k.p+i,qty:q,refs:refs.map(o=>o.id),state,detail:k.detail[i]||''}})}));
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},button=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
const lookup=new Map();for(const k of records)for(const row of k.rows)for(const id of row.refs)lookup.set(id,{k,row});
const extra=all.filter(o=>o.floor==='3F'&&String(o.src).startsWith('2019 전기소방 EF-04')&&['fs-smoke','fs-heat-diff'].includes(o.layer));
const note=k=>{const q=k.rows.reduce((a,r)=>a+(r.qty??0),0),n=k.rows.reduce((a,r)=>a+r.refs.length,0);return '2017 소방 준공도 '+k.rows[0].sheet+'~'+k.rows[k.id==='visual'?4:5].sheet+' 범례 '+q+' / CAD '+n+'개. '+(k.id==='exit'?'유도등 세부 유형 단위 미정합. 층별 재검토 필요.':k.id==='diff'?'2층 범례 15 / CAD 16개.':'')+' 2019 우드아울LAB 설계와 별도.'};
const describe=(k,r)=>fn[r.floor]+' · '+(r.page?r.sheet+' (2017 준공도 '+r.page+'쪽)':'해당 층 원본 평면도 미확보')+' · '+k.name+' · '+(r.qty===null?'범례 미기재':'범례 '+r.qty+' / CAD 기호 '+r.refs.length)+' · '+r.state+(r.detail?' · '+r.detail:'')+(k.id==='exit'?' · 세부 유형별 CAD 분류 미확정':'');
const show=(k,r)=>V.showRefs(r.refs,r.floor,k.name+' · '+r.sheet,'fire','design');
window.eco156={records:()=>records.map(k=>({id:k.id,rows:k.rows.map(r=>({...r,refs:[...r.refs]}))})),wood:()=>extra.map(o=>o.id)};
const audit=document.getElementById('lineReview151');
if(audit){
 const fold=e('details');fold.id='fire156Electric';fold.append(e('summary','감지기·유도등·시각경보 정합'),e('p','2017 소방 전기 준공도 EF201~206, EF301~306, EF401~405 범례와 3D CAD 기호를 비교합니다. 범례 수량 / CAD 기호 수를 누르면 해당 층의 3D만 표시됩니다.'));
 const sc=e('div');sc.style.cssText='overflow-x:auto;margin:8px 0';const tbl=e('table');tbl.style.cssText='border-collapse:collapse;width:100%;min-width:600px;font-size:12px;text-align:center';
 const head=e('tr');for(const t of ['설비',...floors.map(f=>fn[f])]){const th=e('th',t);th.style.cssText='background:#e8eef4;padding:7px;white-space:nowrap';head.append(th)}tbl.append(head);
 const msg=e('p','2층 차동식 감지기와 일부 유도등은 수량 차이 검토 대상입니다. 2019년 설계는 별도 집계합니다.');msg.style.cssText='color:#78350f;font-weight:600';
 for(const k of records){const tr=e('tr'),th=e('th',k.name);th.style.cssText='text-align:left;padding:7px;border-bottom:1px solid #dce4ea';tr.append(th);for(const r of k.rows){const td=e('td');td.style.cssText='padding:4px;border-bottom:1px solid #dce4ea;white-space:nowrap';const label=r.qty===null?'—':r.qty+' / '+r.refs.length,btn=button(label,()=>{msg.textContent=describe(k,r);if(r.refs.length)show(k,r)});btn.setAttribute('aria-label',fn[r.floor]+' '+k.name+' '+label+' '+r.state);btn.style.cssText='min-width:45px;color:'+(r.state==='수량 일치'?'#166534':r.state==='범례 미기재'?'#64748b':'#b45309');td.append(btn);tr.append(td)}tbl.append(tr)}
 sc.append(tbl);fold.append(sc,msg);
 if(extra.length){const count=l=>extra.filter(o=>o.layer===l).length;fold.append(e('p','2019 우드아울LAB 전기소방 EF-04: 차동식 '+count('fs-heat-diff')+'개 · 연기 '+count('fs-smoke')+'개 CAD 설계 기호 (2017 합계 제외)'),button('2019 우드아울LAB 감지기 3D 보기',()=>V.showRefs(extra.map(o=>o.id),'3F','2019 우드아울LAB 감지기','fire','design')))}
 fold.append(e('p','기타 화재탐지 기호(발신기·종단저항 등)는 원본 블록별 분류 정합 전이므로 여기서 수량 일치로 판정하지 않습니다. 실제 설치 수량·회로·제품·방향·높이는 현장 확인 대상입니다.'));audit.append(fold);
}
if(window.eco153){const prev=window.eco153.searchNote,panel=window.eco153.panel;window.eco153.searchNote=id=>[prev?.(id),...records.filter(k=>k.card===id).map(note)].filter(Boolean).join(' · ');if(panel)window.eco153.panel=function(id,opt){const host=panel(id,opt);for(const k of records.filter(x=>x.card===id))host.append(e('h4','소방 전기 준공도 대조'),e('p',note(k)));return host}}
const anchor=document.querySelector('.m144links');if(anchor&&typeof updateInspect86==='function'){
 const box=e('div');box.id='fire156Inspect';anchor.after(box);let last;const prior=updateInspect86;updateInspect86=function(){prior();if(last===selected)return;last=selected;box.replaceChildren();const hit=lookup.get(selected);if(!hit)return;box.append(e('strong','소방 전기 준공도면 대조'),e('p',describe(hit.k,hit.row)),e('p','2017 도면 XY 기준 · 구분용 입체 형상'),button('같은 층·설비 전체 보기',()=>show(hit.k,hit.row)))};
}
})();
