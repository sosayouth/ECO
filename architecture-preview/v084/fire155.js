(()=>{'use strict';
const M=window.eco142,V=window.eco140,R=window.eco87;if(!M||!V||!R)return;
const floors=['B1','1F','2F','3F','4F'],fn={B1:'지하1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층'};
const objects=R.getIndex().map(x=>x.o),original=(o,i)=>o.floor===floors[i]&&String(o.src).startsWith('MF00'+(5+i)+' / '),block=o=>String(o.src).split(' / ')[1];
const kinds=[
 {key:'hyd',name:'옥내소화전함',qty:[5,3,2,2,3],match:o=>block(o)==='hydrant(옥내)',spec:'일반형'},
 {key:'abc',name:'ABC 분말소화기',qty:[12,10,6,6,9],match:o=>block(o)==='Dry-ex',spec:'3.3 kg'},
 {key:'clean',name:'청정소화기',qty:[3,1,null,null,null],match:o=>block(o)==='extinguisher(청정)',spec:'HCFC-123 · 3.0 kg'},
 {key:'escape',name:'완강기',qty:[null,null,null,1,1],match:o=>block(o)==='fire_escape_apparatus(완강기)'},
 {key:'connection',name:'연결송수구',qty:[null,1,null,null,null],match:o=>block(o)==='department connection',spec:'쌍구형'},
 {key:'municipal',name:'상수도 소화전',qty:[null,1,null,null,null],match:o=>block(o)==='In-hyd',spec:'MF006 범례 대조'},
 {key:'valve',name:'프리액션 밸브',qty:[1,null,null,null,null],match:o=>block(o)==='valve(preaction)'},
 {key:'small',name:'소공간자동식소화장치',qty:[1,null,null,null,null],match:o=>/HFC-125|소공간자동식/.test(o.name+' '+o.src),spec:'HFC-125 · 9.0 kg'},
 {key:'spr',name:'스프링클러 헤드',qty:[327,null,null,null,null],match:o=>['fs-spr-up','fs-spr-down','fs-spr-combined'].includes(o.layer),spec:'지하층 범례 상세: 상향 68℃ 116·11·30, 하향 72℃ 120, 하향 68℃ 11, 드라이펜던트 하향 68℃ 30·3 / 72℃ 6'}
];
const records=kinds.map(k=>({...k,rows:floors.map((f,i)=>{const refs=objects.filter(o=>original(o,i)&&k.match(o)),q=k.qty[i];return {floor:f,source:'MF-00'+(5+i),page:6+i,qty:q,refs:refs.map(o=>o.id),state:q===null?(refs.length?'비교 필요':'범례 미기재'):k.key==='spr'?'단위 상이':q===refs.length?'수량 일치':refs.length?'수량 차이':'3D 참조 미확보'}})}));
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
const refIndex=new Map();for(const k of records)for(const row of k.rows)for(const id of row.refs)refIndex.set(id,{k,row});
const messages={
 'FIRE-DESIGN-ABC':'2017 준공도 MF005~009: 범례 43대, 기존 CAD 참조 42개. 1층 10대 대비 9개(1곳 위치 재확인). 2019년 우드아울LAB 별도.',
 'FIRE-DESIGN-CLEAN':'2017 준공도 MF005~009: 지하1층 3대, 1층 1대(기존 CAD 참조 각각 3, 1). HCFC-123 · 3.0 kg.',
 'FIRE-REF-HYD':'2017 준공도 MF005~009: 옥내소화전함 15개 범례 / CAD 15개. 1층 상수도 소화전 및 연결송수구는 별도 각 1개. 2019 우드아울LAB 설계 별도.',
 'FIRE-DESIGN-UP':'MF005 스프링클러 범례와 CAD 기호의 분류·단위가 다름. 1~4층 MF006~009 범례에는 헤드 수량 미기재.',
 'FIRE-DESIGN-DOWN':'MF005 스프링클러 범례와 CAD 기호의 분류·단위가 다름. 1~4층 MF006~009 범례에는 헤드 수량 미기재.',
 'FIRE-DESIGN-COMBINED':'MF005 상하향 복합 기호는 단일 헤드 수량으로 환산하지 않음. 준공도 범례 총 327헤드 / 기존 CAD 상·하·복합 기호 총 357개.'
};
window.eco155={records:()=>records.map(k=>({key:k.key,name:k.name,rows:k.rows.map(r=>({...r,refs:[...r.refs]}))})),searchNote:id=>messages[id]||''};
if(window.eco153){const prior=window.eco153.searchNote,previousPanel=window.eco153.panel;window.eco153.searchNote=id=>[prior?.(id),messages[id]].filter(Boolean).join(' · ');if(previousPanel)window.eco153.panel=function(id,opt){const host=previousPanel(id,opt);if(messages[id])host.append(e('h4','2017 준공도 수량 근거'),e('p',messages[id]));return host}}

function show(k,row){return V.showRefs(row.refs,row.floor,k.name+' · '+row.source,'fire','design')}
function detail(k,row){return fn[row.floor]+' · '+row.source+' (2017 소방 준공도 PDF '+row.page+'쪽) · '+k.name+' · '+(k.spec||'')+' · '+(row.qty===null?'범례 미기재':'범례 '+row.qty)+' / CAD 참조 '+row.refs.length+' · '+row.state+(k.key==='spr'&&row.floor==='B1'?' (상향 144, 하향 163, 복합 50개 기호; 헤드 수량과 직접 비교 불가)':'')}
const review=document.getElementById('lineReview151');
if(review){
 const fold=e('details');fold.id='fire155Audit';fold.append(e('summary','소방 준공도면 수량 대조'),e('p','2017년 5월 준공도 MF-005~009 범례와 기존 3D CAD 기호를 층별로 비교합니다. 각 숫자는 범례 수량 / 3D 참조 수이며, 선택하면 해당 기호를 표시합니다. 2019년 우드아울LAB 증설은 별도 설계이므로 아래 원본 비교 수량에서 제외합니다.'));
 const sc=e('div');sc.style.cssText='overflow-x:auto;margin:8px 0';const tbl=e('table');tbl.style.cssText='border-collapse:collapse;width:100%;min-width:540px;font-size:12px;text-align:center';const head=e('tr');for(const t of ['설비',...floors.map(f=>fn[f])]){const th=e('th',t);th.style.cssText='background:#e8eef4;padding:7px;white-space:nowrap';head.append(th)}tbl.append(head);
 const msg=e('p','1층 ABC 분말소화기는 범례 10대 / CAD 9개입니다. 지하층 소공간자동식소화장치 1대의 3D 위치도 미확정입니다.');msg.style.cssText='margin:5px 0;color:#78350f;font-weight:600';
 for(const k of records){const tr=e('tr'),th=e('th',k.name);th.style.cssText='text-align:left;padding:7px;border-bottom:1px solid #dce4ea';tr.append(th);for(const row of k.rows){const td=e('td');td.style.cssText='padding:4px;border-bottom:1px solid #dce4ea;white-space:nowrap';const label=row.qty===null&&!row.refs.length?'—':(row.qty??'—')+' / '+row.refs.length;const btn=b(label,()=>{msg.textContent=detail(k,row);if(row.refs.length)show(k,row)});btn.setAttribute('aria-label',fn[row.floor]+' '+k.name+' '+label+' '+row.state);btn.style.cssText='min-width:45px;color:'+(row.state==='수량 일치'?'#166534':row.state==='범례 미기재'?'#64748b':row.state==='단위 상이'?'#1e40af':'#b45309');td.append(btn);tr.append(td)}tbl.append(tr)}
 sc.append(tbl);fold.append(sc,msg,e('p','— = 도면 범례 미기재. 지상층에 실제 설비가 없다거나 현장 수량이 일치한다는 판정이 아닙니다. 스프링클러는 헤드 수량과 복합 CAD 기호를 직접 비교하지 않습니다. 배관 미추출 구간 및 2019년 이후 변경은 별도 검토가 필요합니다.'));review.append(fold);
}
const anchor=document.querySelector('.m144links');
if(anchor&&typeof updateInspect86==='function'){
 const box=e('div');box.id='fire155Inspect';anchor.after(box);let last;const prior=updateInspect86;updateInspect86=function(){prior();if(last===selected)return;last=selected;box.replaceChildren();const hit=refIndex.get(selected);if(!hit)return;box.append(e('strong','2017 소방 준공도면 대조'),e('p',detail(hit.k,hit.row)),b('같은 층·설비 전체 보기',()=>show(hit.k,hit.row)))};
}
})();
