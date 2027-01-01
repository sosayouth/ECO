(()=>{'use strict';
if(new URLSearchParams(location.search).get('view')==='home'||!window.eco143||!window.eco142||!window.eco140)return;
const $=id=>document.getElementById(id),V=window.eco140,R=window.eco143,M=window.eco142,A=window.eco120;
const viewer=$('page-viewer'),aside=viewer.querySelector('aside.panel'),scene=$('scene');if(!aside||!scene)return;
const n=(tag,text,cls)=>{const x=document.createElement(tag);if(text!=null)x.textContent=text;if(cls)x.className=cls;return x},btn=(text,fn,cls)=>{const x=n('button',text,cls);x.type='button';x.onclick=fn;return x},details=(title,child)=>{const x=n('details',null,'m144details');x.append(n('summary',title));if(child)x.append(child);return x};
const norm=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[\s_–-]/g,'');
const floorNames={B1:'지하 1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층',RF:'옥상·옥탑'};
const rooms=R.rooms(),roomBy=new Map(rooms.map(r=>[r.key,r])),assets=M.catalog(),assetsBy=new Map(assets.map(a=>[a.id,a]));
// M003 equipment schedule: explicit room names only; individual installation coordinates remain unknown.
// Existing field-name overlay resolves design room labels to today's room names.
const schedule={
 'ERV-101':['4F::activity'],
 'ERV-102':['2F::library','4F::view','4F::dance-a'],
 'ERV-103':['B1::band-b','1F::cafe','2F::office','3F::counsel','3F::program-a','3F::multipurpose-b','3F::program-c','4F::special-a','4F::special-b','4F::dance-b'],
 'ERV-104':['B1::auditorium','B1::dance'],
 'EF-106':['1F::service','1F::gym-storage-a','1F::gym-storage-b'],
 'EF-107':['B1::parking'],
 'EHW-101':['2F::wc','3F::wc-f','3F::wc-m'],
 'EHW-102':['4F::shower'],
 'BT-101':['2F::storage'],
 'ET-101':['RF::PH103 기계실']
};
for(const a of assets){a.roomRefs=new Set(a.refs.map(r=>r.rk).filter(k=>roomBy.has(k)));a.scheduleRefs=new Set((schedule[a.id]||[]).filter(k=>roomBy.has(k)&&String(a.source).includes('M003')))}
// Explicit system schedule room references, not installation coordinates.
const controlsRoom={'CTRL-DDC-1':['B1::machine'],'CTRL-FP-1':['B1::machine'],'CTRL-CWV':['B1::machine']};
for(const a of assets)a.contextRefs=new Set((controlsRoom[a.id]||[]).filter(k=>roomBy.has(k)&&String(a.source).includes('M701')));
const aliases={'GEN-E201':'비상발전기 발전기','TR-E201':'변압기 트랜스','P-101':'급수펌프 상수펌프 부스터펌프 가압펌프','P-102':'배수펌프 집수정펌프','T-101':'저수조 물탱크 급수탱크','EF-107':'환기 주차장 제트팬','FIRE-REF-ED03':'소방 차동 감지기','FIRE-REF-ED04':'소방 정온 감지기','FIRE-REF-ED01':'소방 연기 감지기','FIRE-REF-HYD':'소방 옥내소화전','FIRE-REF-EXIT':'소방 피난 유도등','FIRE-DESIGN-UP':'소방 스프링클러 헤드 상향','FIRE-DESIGN-DOWN':'소방 스프링클러 헤드 하향','FIRE-DESIGN-COMBINED':'소방 스프링클러 헤드 상하향','FIRE-DESIGN-ABC':'소방 ABC 분말 소화기','FIRE-DESIGN-CLEAN':'소방 청정 소화기'};
const dname={arch:'건축',mech:'기계',elec:'전기',fire:'소방'};
const css=n('style');css.textContent=`
#shapeSummary142[hidden]{display:none!important}
#facilityDirectory140.i140{padding:8px 10px;margin:5px 0 8px}
#facilityDirectory140 .i140mode button{min-height:38px;font-size:14px}
#facilityDirectory140 .i140note{margin:5px 0 0}#facilityDirectory140 .i140actions{margin:4px 0}
#facilityDirectory140 .i142directory{margin-top:3px}#facilityDirectory140 .i142directory>summary{padding:3px 0}
#ecoTabs .u139searchTab{display:none!important}
#page-viewer .floorbar{gap:5px;margin:6px 0}#page-viewer .floorbar button{min-height:36px;padding:5px 9px;font-size:13px}
#floors button[value="ACCESS"],#floors button[value="SITE"],#floors button[value="WOOD"]{display:none}
#floorExtra144{display:inline-flex;gap:4px;align-items:center;margin:0 0 4px;font-size:12px}
#floorExtra144 select{min-height:34px;width:auto;max-width:190px;padding:4px 7px;font-size:12px}
#overlay141{padding:7px 9px;margin:5px 0 7px}#overlay141 .i141row{margin-top:3px;gap:4px}
#overlay141 .i141row button{min-height:37px;font-size:13px;padding:5px 4px;flex:1 1 76px}
#overlay141 .i141row .i142icon{width:18px;height:18px;margin-right:3px}#overlay141>strong{display:none}
#overlay141 .i140note{margin:4px 0 0;font-size:11px}
#viewAdvanced139{margin:4px 0 6px}
#roomBar143{padding:5px 8px;margin:5px 0;background:#f5f8fb}
#roomBar143 .r143controls{display:flex;gap:6px;align-items:center}
#roomBar143 .r143controls select{width:auto!important;min-width:0;max-width:220px;min-height:33px;flex:0 1 auto}
#roomBar143 .r143controls p{margin:0;font-size:11px;flex:1 1 160px}
#roomBar143>details{display:none}
#roomBar143 .m144details{display:block}
#roomBar143 .m144details .r143old{display:flex;flex-wrap:wrap;gap:5px;margin:5px 0}
#roomBar143 .m144details .r143old input,#roomBar143 .m144details .r143old select{flex:1 1 43%;min-width:100px;width:auto;max-width:none}
.m144details{border:1px solid #d3dfe9;border-radius:8px;background:#fff;margin:7px 0;padding:7px 9px;min-width:0}
.m144details>summary{cursor:pointer;font-size:13px;font-weight:650;color:#294962;line-height:1.4}
.m144details[open]>summary{margin-bottom:6px}
#quickFind144{border:1px solid #c9d7e4;border-radius:10px;background:#fff;padding:9px 11px;margin:7px 0;min-width:0}
#quickFind144 .m144row{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
#quickFind144 .m144row strong{white-space:nowrap;font-size:14px;color:#294962}
#quickFind144 input{flex:1 1 180px;min-width:100px;width:auto;min-height:38px;font-size:14px;background:#f7f9fc}
#quickFind144 button,.m144room button,.m144links button{font-size:12px;min-height:33px;padding:4px 8px}
#quickFind144 .m144result{border-top:1px solid #dce5ee;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:center;padding:7px 0}
#quickFind144 .m144result strong,.m144room strong{font-size:13px;display:block;overflow-wrap:anywhere}
#quickFind144 .m144result small,.m144room small,.m144links small{display:block;font-size:11px;color:#596f82;line-height:1.5;overflow-wrap:anywhere}
#quickFind144 .m144group{font-size:12px;font-weight:650;color:#557085;margin:8px 0 4px}
#quickFind144 .m144resultActions{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}
#quickFind144 .m144results{max-height:330px;overflow:auto;overscroll-behavior:contain;margin-top:6px}
#quickFind144 .m144results[hidden],#quickFind144 .m145filters[hidden]{display:none}#quickFind144 .m145filters{margin-top:5px}#quickFind144 select{min-height:33px;font-size:12px;max-width:160px;padding:3px 6px}#quickFind144 .m144resultActions select{max-width:140px}
#quickFind144 .m144muted,.m144room p,.m144links p{margin:4px 0;color:#526b80;font-size:12px;line-height:1.45}
#quickFind144 .m144primary{background:#254f78;color:#fff;border-color:#254f78}
#quickFind144 .m144secondary{color:#335d82;background:#f5f9fd}
.m144room{padding:8px 0;min-width:0}.m144room h3{font-size:15px;margin:0 0 5px}
.m144room .m144asset{padding:6px 0;border-top:1px solid #dce5ee}.m144room .m144asset button{margin:4px 4px 0 0}
#page-viewer aside.panel .inspect86{padding:7px 0;border:0;border-top:1px solid #dce5ee;margin:5px 0;min-width:0;box-shadow:none}
#page-viewer aside.panel .inspect86 h2{font-size:15px;overflow-wrap:anywhere}
#page-viewer aside.panel .inspect86 button{min-height:34px;font-size:12px;padding:5px 7px}
#page-viewer aside.panel .m142{border:0;padding:3px 0;margin:4px 0}
#m144GroupNotice{display:flex;gap:6px;align-items:center;justify-content:space-between;background:#fceee9;border:1px solid #e8c2ba;border-radius:7px;padding:6px 8px;font-size:12px;color:#8e382a;margin:4px 0}
#m144GroupNotice[hidden]{display:none}#m144GroupNotice button{min-height:32px;font-size:12px}
@media(min-width:1200px){#overlay141{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.7fr);gap:4px 8px}#overlay141 .i140note,#overlay141 .i141alpha{grid-column:1/-1}}
@media(max-width:760px){#quickFind144{padding:7px}#quickFind144 .m144row strong{font-size:13px}#quickFind144 .m144row input{flex:1 1 125px}#quickFind144 .m144result{grid-template-columns:1fr}#quickFind144 .m144resultActions{justify-content:flex-start}#quickFind144 .m144results{max-height:280px}#overlay141 .i141row button{font-size:12px;flex:1 1 66px}#overlay141 .i141row .i142icon{width:15px;height:15px}#roomBar143 .r143controls p{flex-basis:100%}.m144details{margin:5px 0}}
`;document.head.append(css);
// Secondary floor ranges remain reachable without occupying three persistent buttons.
const extra=n('label',null),xs=n('select');extra.id='floorExtra144';extra.append('기타 구역 ',xs);xs.setAttribute('aria-label','외부·특정 구역');for(const [v,t] of [['','선택'],['ACCESS','접근 구조'],['SITE','대지·조경'],['WOOD','우드아울LAB 인접 영역']]){const o=n('option',t);o.value=v;xs.append(o)}xs.onchange=()=>{const b=[...$('floors').children].find(x=>x.value===xs.value);if(b)b.click()};$('floors').after(extra);
$('floors').addEventListener('click',()=>{xs.value=['ACCESS','SITE','WOOD'].includes(scope)?scope:''});
if(['ACCESS','SITE','WOOD'].includes(scope))xs.value=scope;
// Reduce the room label controls to one selector; preserve prior per-room tools in a secondary disclosure.
const rb=$('roomBar143'),rr=rb.querySelector('.r143controls'),old=n('div',null,'r143old'),rm=details('공간명 상세 검색·근거');old.append($('roomSearch143'),$('roomChoose143'),$('roomFocus143'));const ps=[...rb.querySelectorAll(':scope > p')],pd=rb.querySelector(':scope > details');rr.append(ps[0]);rm.append(old,ps[1],pd);rb.append(rm);
const shape=$('modelCoverage142'),shapeFold=details('설비 형상·누락 검토',shape);aside.insertBefore(shapeFold,aside.querySelector('.u139search')||aside.firstChild);const oldSearch=aside.querySelector('.u139search');const legacy=details('상세 통합 검색',oldSearch);shapeFold.after(legacy);
const oldJump=$('shapeSummary142');if(oldJump)oldJump.hidden=true;
const counts=M.counts(),coverage=shapeFold.querySelector('summary');coverage.textContent='설비 형상·누락 검토 ('+counts['has-shape']+'/'+counts.all+' 카드 형상 · '+counts.linkedAll+' 위치 참조)';
const notice=n('div',null);notice.id='m144GroupNotice';notice.hidden=true;const noticeText=n('span');notice.append(noticeText,btn('이전 보기 복원',()=>V.restore3D()));scene.before(notice);const groupStyle=n('style');groupStyle.textContent='#m144GroupNotice:not([hidden]) + #scene #roomOverlay143{display:none!important}';document.head.append(groupStyle);
const roomPanel=n('section',null,'m144room'),roomTitle=n('h3','공간별 설비'),roomBody=n('div');roomPanel.append(roomTitle,roomBody);const first=aside.querySelector('.sep');if(first)first.after(roomPanel);else aside.prepend(roomPanel);roomPanel.after(shapeFold,legacy);
const inspect=viewer.querySelector('.inspect86');if(inspect)roomPanel.before(inspect);const linked=n('div',null,'m144links');if(inspect)inspect.append(linked);
const openCard=a=>A.go(a.id),focusAsset=a=>{if(a.group){shapeFold.open=true;M.preview(a.id)}else M.open(a.id)},previewAsset=a=>{shapeFold.open=true;M.preview(a.id)};
function assetActions(a,box){if(a.refs.length)box.append(btn(a.group?'층별 기호':'3D 위치',()=>focusAsset(a),'m144primary'));if(!a.refs.length&&a.candidates?.length)box.append(btn('CAD 유형 후보',()=>previewAsset(a),'m144secondary'));if(a.hasShape)box.append(btn('형상',()=>previewAsset(a)));box.append(btn('관리 정보',()=>openCard(a)))}
function updateRoom(key){const r=roomBy.get(key);roomBody.replaceChildren();if(!r){roomBody.append(n('p','공간명을 검색하면 해당 공간의 연계 설비와 설계 일람표를 확인할 수 있습니다.'));return}
 roomBody.append(n('strong',r.name),n('small',floorNames[r.floor]+' · '+r.source));
 const found=assets.filter(a=>a.roomRefs.has(key)||a.scheduleRefs.has(key)||a.contextRefs.has(key));roomBody.append(n('p',found.length+'개 연계 관리카드 · 실제 설비 수량 아님'));
 if(!found.length){roomBody.append(n('p','개별 설비 또는 설계 일람표와 직접 연결된 기록이 없습니다.'));return}
 const render=(list,host)=>{for(const a of list){const x=n('div',null,'m144asset');x.append(n('strong',a.name),n('small',a.roomRefs.has(key)?(a.groupKind==='design'?'M003·M201·M210 공간·풍량 대조 · 실물 미확정':'모델 공간 연결 · '+a.statusLabel) :a.contextRefs.has(key)?'M701~716 설계 일람표 공간 지정 · 개별 설치 좌표 미확정':'M003 설계 일람표 공간 지정 · 개별 설치 좌표 미확정'));if(a.roomRefs.has(key)&&a.refs.length)x.append(btn('3D 위치',()=>{const ref=a.refs.find(x=>x.rk===key);const index=window.eco87.getIndex().find(x=>x.id===ref.id);if(index)V.focusRef(index.o)}));if(a.hasShape)x.append(btn('형상',()=>previewAsset(a)));x.append(btn('관리 정보',()=>openCard(a)));host.append(x)}};
 render(found.slice(0,5),roomBody);if(found.length>5){const more=details('다른 연계 설비 '+(found.length-5)+'개');render(found.slice(5),more);roomBody.append(more)}
}
updateRoom(R.selected());window.addEventListener('eco:room-selected',ev=>updateRoom(ev.detail));
// Inverse link from a selected CAD symbol to its own card, without a separate menu.
let lastId=null;function reverse(){if(selected===lastId)return;lastId=selected;linked.replaceChildren();if(!selected)return;const cards=M.byObject(selected);if(cards.length){linked.append(n('p','연결된 설비 관리카드'));for(const c of cards){linked.append(btn(c.name,()=>A.go(c.id)),n('small',c.status));}}const candidates=M.candidateByObject(selected);if(candidates.length){const c=details('대조할 설계 유형 '+candidates.length+'종 (개별 번호 미확정)');for(const a of candidates)c.append(btn(a.name,()=>A.go(a.id)));linked.append(c)}}
const oldInspect=updateInspect86;updateInspect86=function(){oldInspect();reverse()};reverse();
// Single common lookup rather than independent room, model and management search inputs.
const bar=n('section');bar.id='quickFind144';bar.setAttribute('aria-label','공간·설비 통합 찾기');const row=n('div',null,'m144row'),q=n('input'),searchBtn=btn('검색',()=>run(0),'m144primary'),clear=btn('닫기',()=>{q.value='';results.hidden=true;filters.hidden=true;results.replaceChildren()});q.type='search';q.placeholder='공간명 · 설비명 · 관리번호 (예: 꿈이소사, GHP-4)';q.setAttribute('aria-label','공간·설비 통합 검색');row.append(n('strong','공간·설비 찾기'),q,searchBtn,clear);const results=n('div',null,'m144results');results.hidden=true;results.setAttribute('role','region');results.setAttribute('aria-label','통합 검색 결과');bar.append(row,results);viewer.prepend(bar);
const match=(fields,words)=>{const h=norm(fields.join(' '));return words.every(x=>h.includes(x))};let timer;const typeFilter=n('select'),floorFilter=n('select');for(const [v,t] of [['all','전체 결과'],['room','공간만'],['asset','설비만'],['cad','CAD 위치만']]){const x=n('option',t);x.value=v;typeFilter.append(x)}for(const [v,t] of [['all','모든 층'],['current','현재 층']]){const x=n('option',t);x.value=v;floorFilter.append(x)}typeFilter.setAttribute('aria-label','검색 결과 종류');floorFilter.setAttribute('aria-label','검색 범위');const filters=n('div',null,'m144row m145filters');filters.append(typeFilter,floorFilter);filters.hidden=true;row.after(filters);typeFilter.onchange=floorFilter.onchange=()=>run(0);const typeGroups=M.typeGroups();
function run(page=0){clearTimeout(timer);const query=q.value.trim(),words=query.split(/\s+/).map(norm).filter(Boolean);results.replaceChildren();results.hidden=!words.length;filters.hidden=!words.length;if(!words.length)return;const onFloor=f=>floorFilter.value!=='current'||!floorNames[scope]||f===scope;const type=typeFilter.value;
 const foundRoom=rooms.filter(r=>(type==='all'||type==='room')&&onFloor(r.floor)&&match([r.name,r.design,floorNames[r.floor]],words)).sort((a,b)=>Number(norm(b.name)===norm(query))-Number(norm(a.name)===norm(query))||a.name.localeCompare(b.name,'ko'));
 const foundAsset=assets.filter(a=>(type==='all'||type==='asset')&&(floorFilter.value!=='current'||!floorNames[scope]||a.refs.some(r=>r.floor===scope)||a.candidates?.some(r=>r.floor===scope)||[...a.roomRefs,...a.scheduleRefs,...a.contextRefs].some(k=>roomBy.get(k)?.floor===scope))&&match([a.id,a.name,a.kind,a.location,a.source,dname[a.d],aliases[a.id],...[...a.roomRefs,...a.scheduleRefs,...a.contextRefs].map(k=>roomBy.get(k)?.name)],words)).sort((a,b)=>Number(norm(b.id)===norm(query))-Number(norm(a.id)===norm(query))||Number(norm(b.name)===norm(query))-Number(norm(a.name)===norm(query))||a.name.localeCompare(b.name,'ko'));
 const resultLine=(name,info,actions)=>{const x=n('div',null,'m144result'),left=n('div'),ac=n('div',null,'m144resultActions');left.append(n('strong',name),n('small',info));actions(ac);x.append(left,ac);results.append(x)};
 const foundGroups=typeGroups.filter(g=>(type==='all'||type==='cad')&&g.refs.some(r=>onFloor(r.floor))&&match([g.name,g.keys],words));
 if(foundGroups.length&&page===0){results.append(n('div','CAD 위치 바로 보기','m144group'));for(const g of foundGroups){const refs=g.refs.filter(r=>onFloor(r.floor));resultLine(g.name,refs.length+(g.id==='fixture'?'개 CAD 배수 접속점 · 실물 위치 미확정':'개 설계 기호·문자 위치 · 개별 모델 미확정'),ac=>{const f=n('select');f.setAttribute('aria-label',g.name+' 층');for(const floor of [...new Set(refs.map(r=>r.floor))]){const x=n('option',floorNames[floor]+' · '+refs.filter(r=>r.floor===floor).length+'개');x.value=floor;f.append(x)}if(refs.some(r=>r.floor===scope))f.value=scope;ac.append(f,btn('위치 보기',()=>{results.hidden=true;V.showRefs(refs.filter(r=>r.floor===f.value).map(r=>r.id),f.value,g.name,g.disc,g.id==='fixture'?'design':'candidate')},'m144primary'))})}}
 const activeRoom=foundRoom.slice(page*5,(page+1)*5),activeAsset=foundAsset.slice(page*6,(page+1)*6);
 if(foundRoom.length){results.append(n('div','공간 '+foundRoom.length+'곳','m144group'));for(const r of activeRoom)resultLine(r.name,floorNames[r.floor]+' · '+(r.field?'현장명':'CAD 참고'),ac=>ac.append(btn('3D 위치·설비',()=>{results.hidden=true;R.focus(r.key)},'m144primary')))}
 if(foundAsset.length){results.append(n('div','설비 '+foundAsset.length+'개 관리카드','m144group'));for(const a of activeAsset)resultLine(a.name,[dname[a.d],a.location,a.statusLabel].filter(Boolean).join(' · '),ac=>assetActions(a,ac))}
 if(!foundRoom.length&&!foundAsset.length&&!foundGroups.length)results.append(n('p','일치하는 공간명 또는 관리카드가 없습니다. 상세 도면 검색에서 확인할 수 있습니다.','m144muted'));
 const pages=Math.max(Math.ceil(foundRoom.length/5),Math.ceil(foundAsset.length/6)),nav=n('div',null,'m144row');
 if(pages>1){const p=btn('이전',()=>run(page-1)),nx=btn('다음',()=>run(page+1));p.disabled=!page;nx.disabled=page>=pages-1;nav.append(p,n('span',(page+1)+' / '+pages),nx)}
 nav.append(btn('상세 도면 검색',()=>{results.hidden=true;legacy.open=true;window.eco139.search(query);oldSearch.scrollIntoView({block:'start'})},'m144secondary'));results.append(nav)
}
q.oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>run(0),180)};q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();run(0)}if(e.key==='Escape'){results.hidden=true}};q.onfocus=()=>{if(q.value.trim())run(0)};
const initialFind=new URLSearchParams(location.search).get('find');if(initialFind){q.value=initialFind;run(0)}
window.eco144={groupNotice:(name,count,kind)=>{noticeText.textContent=name+' · '+(kind==='candidate'?'CAD 유형 후보':kind==='design'?'설계 대조 기호':'CAD 기호')+' '+count+'개만 표시';notice.hidden=false},clearGroupNotice:()=>notice.hidden=true,audit:()=>({roomCards:assets.filter(a=>a.scheduleRefs.size).length,roomLinks:assets.reduce((a,r)=>a+r.scheduleRefs.size,0),fireCards:assets.filter(a=>a.group&&a.d==='fire').length,fireObjects:assets.filter(a=>a.group&&a.d==='fire').reduce((a,r)=>a+r.refs.length,0),designMatches:counts.designMatches,candidateCards:counts.candidateCards})};
})();
