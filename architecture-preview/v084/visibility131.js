(()=>{'use strict';
const $=id=>document.getElementById(id), lib=window.eco109, view=window.eco87, geo=window.eco129Geometry;
if(!lib||!view||!geo||!$('eqChapter122'))return;
const el=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n},btn=(t,fn)=>{const n=el('button',t);n.type='button';n.onclick=fn;return n};
const spec=new Map(JSON.parse($('specData876').textContent).map(r=>[r.id,r])),cad=JSON.parse($('v81Data').textContent),candidates=new Map(cad.rows.map(r=>[r.id,r.candidate_objects||[]]));
const defs=lib.entries(),idDefs=new Map(),alias=new Map(),refs=new Map();
for(const d of defs)for(const id of d.ids){if(!idDefs.has(id))idDefs.set(id,[]);idDefs.get(id).push(d)}
for(const [id,ds] of idDefs){const s=spec.get(id),direct=[...(s?.anchors||[])],candidate=(candidates.get(id)||[]).map(r=>'EQ106-'+r.id);
 if(/^GHP-[1-9]$|^EHP-10$/.test(id))direct.push('EQ106-'+id);
 if(geo.by.has(id))direct.unshift(geo.by.get(id));
 const unique=a=>[...new Set(a)];refs.set(id,{direct:unique(direct),candidate:unique(candidate)});
 const terms=[id,s?.name,...ds.map(d=>d.name)].filter(Boolean).join(' ');
 for(const key of unique(direct.concat(candidate))){alias.set(key,(alias.get(key)||'')+' '+terms)}
}
// Type-only drawing references are not individual asset assignments.
const familyRules={
 'FIRE-DESIGN-UP':o=>o.layer==='fs-spr-up',
 'FIRE-DESIGN-DOWN':o=>o.layer==='fs-spr-down',
 'FIRE-DESIGN-COMBINED':o=>o.layer==='fs-spr-combined',
 'FIRE-DESIGN-ABC':o=>o.layer==='fs-extinguisher'&&/^Dry-ex$/i.test(o.sourceLayer||''),
 'FIRE-DESIGN-CLEAN':o=>o.layer==='fs-extinguisher'&&String(o.sourceLayer).includes('청정'),
 'FIRE-REF-ED03':o=>o.layer==='fs-heat-diff'&&!o.id.startsWith('W19-'),
 'FIRE-REF-ED04':o=>o.layer==='fs-heat-fixed'&&!o.id.startsWith('W19-'),
 'FIRE-REF-ED01':o=>o.layer==='fs-smoke'&&!o.id.startsWith('W19-'),
 'FIRE-REF-HYD':o=>o.layer==='fs-hydrant'&&o.sourceLayer==='hydrant(옥내)'&&!o.id.startsWith('W19-'),
 'FIRE-REF-EXIT':o=>o.layer==='fs-exit'&&!o.id.startsWith('W19-')
};
for(const id of idDefs.keys()){if(/^ERV-10[1-4]$/.test(id))familyRules[id]=o=>o.layer==='cad-erv-unit'&&!!window.eco131?.erv.get(o.id)?.includes(id);if(/^IAC-(?:[1-9]|1[0-3])$/.test(id))familyRules[id]=o=>o.layer==='cad-hvac-unit';if(/^OAC-[1-3]$/.test(id))familyRules[id]=o=>o.layer==='cad-hvac-outdoor'}
const families=new Map();
function family(id){if(!familyRules[id])return [];if(!families.has(id))families.set(id,[...idx().values()].filter(r=>familyRules[id](r.o)));return families.get(id)}
function showFamily(id){const test=familyRules[id],found=family(id);if(!test||!found.length)return;window.eco83.tab('viewer');window.eco85.manual();setScope('CORE');window.eco85.manual();active=new Set(found.map(r=>r.o.layer));objectGroupFilter122=test;roomKey='';subtypeKey='';search='';for(const k of ['search','roomFilter','subtypeFilter'])$(k).value='';$('preset').value='custom';selected='';isolated=false;updateButtons();rebuild();fit(visible);draw();$('scene').scrollIntoView({block:'center'});$('modeStatus85').textContent='동종 CAD 기호 · '+id+' · 개별 기기·사양 대응 미확정';}
const compact=x=>String(x||'').normalize('NFKC').toLowerCase().replace(/[\s\-–_]/g,'');
const pipeNames=[['rain','우수 배관 빗물 우수관 저류조 저장조','C-010~012 / M-501~503'],['sewer','하수 배관 오수관 오수 배수','C-013~014 / M-301~310'],['mains','상수 배관 급수관 수도관 시수','C-015 / M-301~310'],['fireall','소방 배관 스프링클러 소화전','MF-005~009'],['rainarea','우수저류 저장 관련 공간 빗물저장조','건축 B1 / M701~716']];
let index=null;function idx(){if(!index)index=new Map(view.getIndex().map(r=>[r.id,r]));return index}
function resolve(id){const rr=refs.get(id)||{direct:[],candidate:[]},m=idx(),direct=rr.direct.map(x=>m.get(x)).filter(Boolean),possible=rr.candidate.map(x=>m.get(x)).filter(Boolean);const shapes=direct.filter(x=>/^(EQ106-|EQ107-|EQ129-)/.test(x.id));const markers=direct.filter(x=>!shapes.includes(x));return {shapes,markers,possible,family:family(id)}}
function openObject(r){window.eco83.tab('viewer');view.openModel(r.o)}
function addLink(row,id){const ds=idDefs.get(id)||[];if(!ds.length)return;const rr=resolve(id);if(rr.shapes.length)row.append(btn('3D 형상 위치',()=>openObject(rr.shapes[0])));else if(rr.markers.length)row.append(btn('3D 도면 참조',()=>openObject(rr.markers[0])));else if(rr.possible.length)row.append(btn('3D 인접 블록 후보',()=>openObject(rr.possible[0])));else if(rr.family.length)row.append(btn('동종 CAD 기호 '+rr.family.length+'개',()=>showFamily(id)));
 row.append(btn('독립 입체 형상',()=>lib.go(ds[0].key)));if(!rr.shapes.length&&!rr.markers.length&&!rr.possible.length&&!rr.family.length)row.append(el('small','건물 좌표 미정합 · 독립 형상만'));
}
const panel=el('section',undefined,'p128');panel.id='equipVisibility129';$('eqChapter122').before(panel);
panel.append(el('h3','설비명·관리번호 통합 찾기'));
const row=el('div',undefined,'p128row'),q=el('input');q.type='search';q.placeholder='예: T-101, 변압기, 우수, GHP-4';q.setAttribute('aria-label','설비 및 배관 통합 검색');q.style.flex='1';q.style.minWidth='160px';const state=el('select');state.setAttribute('aria-label','설비 위치 연결 상태');for(const [k,n] of [['all','모든 설계 형상'],['located','위치 참조 있음'],['family','동종 기호만 연계'],['unplaced','개별·동종 위치 미연계']])state.add(new Option(n,k));row.append(q,state,btn('찾기',()=>{page=0;render()}));panel.append(row);
const quick=el('div',undefined,'p128row');for(const t of ['저수조','변압기','분전반','급수','소방','우수'])quick.append(btn(t,()=>{q.value=t;state.value='all';page=0;render()}));panel.append(quick);
const status=el('p',defs.length+'종 독립 입체 형상 · '+idDefs.size+'개 설계·관리 참조 ID. 검색하면 건물 위치 연계 여부를 확인합니다.','p128status');status.setAttribute('role','status');const results=el('div',undefined,'p128cards'),pager=el('div',undefined,'p128row');panel.append(status,results,pager);
let page=0;const limit=12;
function render(){const words=q.value.trim().split(/\s+/).map(compact).filter(Boolean),matches=a=>words.every(w=>compact(a).includes(w));const list=[];
 if(state.value==='all'&&words.length)for(const [id,n,src] of pipeNames)if(matches(n+' '+src))list.push({pipe:id,title:n,src});
 for(const [id,ds] of idDefs){const s=spec.get(id),text=[id,s?.name,s?.kind,s?.location,s?.spec,...ds.map(d=>d.name)].join(' ');if(!matches(text))continue;
 const rr=resolve(id),located=rr.shapes.length||rr.markers.length||rr.possible.length;if(state.value==='located'&&!located||state.value==='family'&&(located||!rr.family.length)||state.value==='unplaced'&&(located||rr.family.length))continue;list.push({id,ds,s,rr,title:s?.name||id})}
 const query=compact(q.value);list.sort((a,b)=>{const rank=x=>x.pipe?0:compact(x.id)===query?1:compact(x.title).includes(query)?2:3;return rank(a)-rank(b)||a.title.localeCompare(b.title,'ko')});
 const pages=Math.max(1,Math.ceil(list.length/limit));page=Math.min(page,pages-1);status.textContent=list.length+'개 결과 · 설계 ID·배관 분류 수이며 설치 대수 아님';results.replaceChildren();pager.replaceChildren();
 for(const x of list.slice(page*limit,(page+1)*limit)){const card=el('article',undefined,'p128card');card.append(el('strong',x.title));
  if(x.pipe){card.append(el('p',x.src,'muted'),el('p',['rain','sewer','mains'].includes(x.pipe)?'배관 선형 미정합 · 도면 확보':'기존 CAD 선형·공간 참조','p128tag'),btn('배관 표시 상태',()=>window.eco128.apply(x.pipe,'CORE')));results.append(card);continue}
  const rr=x.rr,where=rr.shapes.length?(rr.shapes.every(r=>/^EQ107-|^EQ129-/.test(r.id))?'문자 위치 후보 · 실물 미확정':'건물 3D 형상 참고'):rr.markers.length?'도면 기호·문자 참조':rr.possible.length?'인접 CAD 블록 후보':rr.family.length?'동종 CAD 기호 '+rr.family.length+'개 · 개별 설비 미대응':'건물 좌표 미정합 · 독립 형상만';
  card.append(el('p',x.id+' · '+(x.s?.location||'관리 기록'),'muted'),el('span',where,'p128tag'));
  if(x.s)card.append(el('p',x.s.spec,'muted'));
  const actions=el('div',undefined,'p128row');
  for(const r of rr.shapes.slice(0,3))actions.append(btn(r.id.startsWith('EQ129-')?'문자 위치 후보 3D':r.id.startsWith('EQ107-')?'위치 후보 3D':'3D 형상 '+r.f,()=>openObject(r)));
  for(const r of rr.markers.slice(0,2))actions.append(btn('도면 참조 '+r.f,()=>openObject(r)));
  for(const r of rr.possible.slice(0,2))actions.append(btn('인접 블록 후보 '+r.f,()=>openObject(r)));
  if(rr.family.length)actions.append(btn('동종 CAD 기호 보기 ('+rr.family.length+'개)',()=>showFamily(x.id)));for(const d of x.ds)actions.append(btn('입체 형상 · '+d.name,()=>lib.go(d.key)));
  if(window.eco91?.has(x.id))actions.append(btn('관리카드',()=>window.eco120.go(x.id)));
  card.append(actions);results.append(card)}
 if(!list.length)results.append(el('p','일치하는 등록 형상 없음. 실제 설비가 없다는 의미는 아닙니다.','muted'));
 if(pages>1){const prev=btn('이전',()=>{page--;render()}),next=btn('다음',()=>{page++;render()});prev.disabled=page===0;next.disabled=page===pages-1;pager.append(prev,el('span',(page+1)+' / '+pages),next)}
}
q.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();page=0;render()}});state.onchange=()=>{page=0;render()};
const seeAll=btn('독립 형상 전체·미배치 확인',()=>{q.value='';state.value='unplaced';page=0;render();panel.scrollIntoView({block:'start'})});panel.append(seeAll);
const inspect=$('inspectInfo86'),add=el('div',undefined,'p128in');add.hidden=true;inspect.append(add);let last='';const old=updateInspect86;
updateInspect86=function(){old();const o=visible.find(x=>x.id===selected);if(last===(o?.id||''))return;last=o?.id||'';add.hidden=true;add.replaceChildren();if(!o)return;const ids=[...refs].filter(([,rr])=>rr.direct.includes(o.id)||rr.candidate.includes(o.id)).map(([id])=>id);if(!ids.length)return;add.hidden=false;add.append(el('strong','연관 설비 형상·관리기록'));for(const id of ids){add.append(el('p',id+' · '+(spec.get(id)?.name||''),'muted'));for(const d of idDefs.get(id))add.append(btn(d.name+' 입체 참고',()=>lib.go(d.key)));if(window.eco91.has(id))add.append(btn('관리카드',()=>window.eco120.go(id)))}};
window.eco129={aliasFor:o=>alias.get(o.id)||'',addActions:(r,actions)=>{if(r.kind!=='model')addLink(actions,r.id)},find:value=>{window.eco83.tab('viewer');q.value=value||'';state.value='all';page=0;render();panel.scrollIntoView({block:'start'})}};
const p=new URLSearchParams(location.search);if(p.get('view')==='equipment-visibility')window.eco129.find(p.get('q')||'');
})();