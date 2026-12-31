(()=>{'use strict';
const $=id=>document.getElementById(id),api=window.eco91,audit=window.eco110,viewer=window.eco87,lib=window.eco121,work=window.eco120,check=window.eco90,net=window.eco116;
if(!api||!audit||!viewer||!lib||!work||!check||!net||!$('page-quality'))return;
const e=(t,v,cls)=>{const n=document.createElement(t);if(v!==undefined)n.textContent=String(v);if(cls)n.className=cls;return n},b=(t,f)=>{const n=e('button',t);n.type='button';n.onclick=f;return n},unique=a=>[...new Set(a)],norm=x=>String(x??'').normalize('NFKC').toLowerCase(),isShape=id=>/^EQ106-/.test(id),isText=id=>/^EQ107-/.test(id);
const floorNames={B1:'지하 1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층',RF:'옥상·옥탑',ACCESS:'접근 구조',SITE:'대지·조경',REVIEW:'검토 가이드'};
const categories={
 ghp:['GHP·EHP 실외기',c=>/^(GHP-[1-9]|EHP-10|체육관 EHP-[12])$/.test(c.id)],
 hvacDesign:['냉난방 설계 형식',c=>/^(IAC-|OAC-)/.test(c.id)],
 rain:['빗물·저수 및 우수처리',c=>/^(T-101|M-10[1-5]|RT-101|V-30[12]|RP-)/.test(c.id)],
 pump:['급수·배수 펌프',c=>/^P-10[1-5]$/.test(c.id)],
 firepump:['소화펌프',c=>/^PUMP-/.test(c.id)],
 air:['공조·전열교환',c=>/^(AHU-|CDU-|ERV-|SF-|EF-)/.test(c.id)],
 heat:['복사냉난방·온수',c=>/^(HP-|CP-|FP-|DP-|HPP-|BT-|ET-|DH-|EHW-|BOILER-)/.test(c.id)],
 panel:['분전반',c=>/^PANEL-/.test(c.id)],
 mcc:['MCC',c=>/^MCC-/.test(c.id)],
 eps:['EPS·TPS·전력장비',c=>/^(PANEL-|TR-|GEN-|ELEC-|MCC-)/.test(c.id)],
 duct:['환기·매립형 덕트',c=>/^DUCT-|^SF-|^EF-|^ERV-/.test(c.id)],
 control:['자동제어·관제·동파방지',c=>/^(CTRL-|HEAT-)/.test(c.id)],
 fire:['소방 기구·감지기',c=>/소방|감지기|소화|스프링클러/.test(c.kind+' '+c.name)],
 electric:['조명·전열',c=>/조명|전열|콘센트|등기구/.test(c.kind+' '+c.name)],
 fixed:['주요 고정 장비',c=>/^(T-101|P-10[1-5]|PUMP-|MCC-|PANEL-|TR-|GEN-|AHU-|CDU-|HP-|CP-|DP-|HPP-|BT-|ET-|BOILER-|SF-|EF-|ERV-|IAC-|OAC-|RT-|RP-|V-30[12]|M-10[1-5]|CTRL-CCMS|HEAT-HCP)/.test(c.id)]
};
const conflict=new Map([
 ['T-101','M003: 총 94.5t/PES · 2017 준공 청소 기록: 95㎥/STS · 시운전: 171t. 서로 다른 기록의 범위·실물 명판·유효용량 대조 필요.'],
 ['P-102','M003 설계와 2017 배수펌프 시운전 기록의 유량·양정·출력 차이. 같은 장비로 확인되기 전까지 별개 근거로 유지.'],
 ['P-103','M003 설계와 2017 배수펌프 시운전 기록의 유량·양정·출력 차이. 같은 장비로 확인되기 전까지 별개 근거로 유지.'],
 ['EHP-10','실외기 대장 공급층 표기와 무한소사 매립형 덕트 연결 기록의 범위 대조 필요.'],
 ['DUCT-2F','무한소사·방재실·05계통 연결은 확정하지 않음. 현장 명판·계통표 및 점검구 확인.']
]);
const cls={field:'현장·대장 참조',shape:'외형 참고',shared:'공통·복수 위치 후보',candidate:'문자·인접 위치 후보',room:'공간·CAD 참조',unplaced:'개별 설치 위치 미연계',history:'과거·집계 참고'};
function classify(card,row,index,owners,shape,dim){
 const existing=unique(card.markers).filter(id=>index.has(id)),missing=unique(card.markers).filter(id=>!index.has(id)),possible=unique(row?.possible||[]).filter(id=>index.has(id)),lost=unique(row?.lostCandidates||[]);
 const directShapes=existing.filter(isShape),shared=unique([...directShapes,...possible].filter(id=>(owners.get(id)?.size||0)>1)),allShared=unique([...existing,...possible].filter(id=>(owners.get(id)?.size||0)>1));
 const historical=/^HIST-/.test(card.id)||/과거|시운전/.test(card.kind)&&!row;
 const concealed=/^DUCT-/.test(card.id),field=/^(GHP-[1-9]|EHP-10)$/.test(card.id)&&directShapes.length>0;
 const stage=historical?'history':concealed?'room':shared.length?'shared':field?'field':directShapes.length?'shape':possible.length||existing.some(isText)?'candidate':existing.length?'room':'unplaced';
 const tasks=[];
 if(missing.length||lost.length)tasks.push(['ID','참조 ID 재대조']);
 if(!historical&&!row)tasks.push(['REGISTER','정합 등록부 연결 범위 확인']);
 if(shared.length)tasks.push(['SHARED','공통·복수 외형 후보 분리']);
 if(conflict.has(card.id))tasks.push(['SOURCE',conflict.get(card.id)]);
 if(concealed)tasks.push(['DUCT','천장 내부 배치·점검구·실제 연결 확인']);
 if(stage==='unplaced'||stage==='room'&&!concealed&&!historical)tasks.push(['LOC','개별 설치 위치·명판 확인']);
 if(stage==='candidate')tasks.push(['LOC','문자·인접 위치 후보를 실제 설치와 대조']);
 if(shape&&!directShapes.length&&!historical)tasks.push(['SHAPE','독립 형상은 있으나 건물 내 개별 외형 참조 미연결']);
 if(!shape&&!historical&&categories.fixed[1](card))tasks.push(['SHAPE','고정 장비 독립 형상 보완 검토']);
 return {card,row,existing,missing,possible,lost,directShapes,shared,allShared,stage,shape,dim,concealed,tasks,priority:tasks.some(x=>['ID','REGISTER','SOURCE','SHARED','DUCT'].includes(x[0]))?'대조 우선':tasks.length?'현장·형상 보완':'참조 유지'};
}
let cache=null;
function scan(){
 if(cache)return cache;
 const src=audit.scan(),idx=viewer.getIndex(),index=new Map(),duplicates=new Map(),owners=new Map(),catalog=api.listCards().map(c=>api.reference(c.id)).filter(Boolean),rows=new Map(src.rows.map(r=>[r.id,r]));
 for(const x of idx){if(index.has(x.id))duplicates.set(x.id,(duplicates.get(x.id)||2)+Number(duplicates.has(x.id)));else index.set(x.id,x)}
 function own(id,c){if(!owners.has(id))owners.set(id,new Set());owners.get(id).add(c)}
 for(const c of catalog){for(const id of c.markers)own(id,c.id);for(const id of rows.get(c.id)?.possible||[])own(id,c.id)}
 const result=catalog.map(c=>classify(c,rows.get(c.id),index,owners,lib.hasShape(c.id),lib.hasDim(c.id)));
 const byFloor=new Map(Object.keys(floorNames).map(f=>[f,[]]));for(const x of idx){const f=['ACCESS','SITE','REVIEW'].includes(x.o.group)?x.o.group:x.o.floor||x.f;if(byFloor.has(f))byFloor.get(f).push(x);}
 const invalidBoxes=idx.filter(x=>!Array.isArray(x.o.box)||x.o.box.length!==6||!x.o.box.every(Number.isFinite)||[0,1,2].some(i=>x.o.box[i]>x.o.box[i+3]));
 const expected=JSON.parse($('payload').textContent).pvEvidence;
 const pv=idx.filter(x=>x.o.layer==='pv-module'),front=idx.filter(x=>x.o.layer==='column-woodlab-front'),rear=idx.filter(x=>x.o.layer==='column-woodlab-review'),ceiling=idx.filter(x=>x.o.layer==='b1-ceiling'),floor=idx.filter(x=>x.o.floor==='B1'&&x.o.layer==='floor');
 return cache={src,idx,index,duplicates,owners,result,byFloor,invalidBoxes,pv,expected,front,rear,ceiling,floor};
}
const root=e('section',undefined,'q123');root.id='integration123';$('page-quality').prepend(root);
const style=e('style');style.textContent='.q123{background:white;border:1px solid #d2dfea;border-radius:12px;padding:clamp(10px,2vw,20px);margin:10px 0 18px;scroll-margin-top:70px;min-width:0}.q123 h2,.q123 h3{margin:5px 0 10px}.q123 p{margin:6px 0;overflow-wrap:anywhere}.q123 .q123-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:8px;margin:12px 0}.q123 .q123-stat{padding:10px;border:1px solid #d9e3ee;border-top:3px solid #375aae;border-radius:8px;background:#f1f5fa;min-width:0;text-align:left}.q123 .q123-stat strong{font-size:1.45rem;display:block;color:#23467e}.q123 .q123-stat[aria-pressed=true]{background:#dce9fb;border-color:#315c91}.q123 .q123-buttons,.q123quick{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.q123 .q123-buttons button,.q123quick button{min-height:42px;white-space:normal;overflow-wrap:anywhere}.q123 .q123-filters{display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px;margin:10px 0}.q123 .q123-filters label{display:grid;gap:4px;font-size:13px;min-width:0}.q123 input,.q123 select{width:100%;min-width:0;min-height:42px}.q123 .q123-row{border:1px solid #d9e3ee;border-left:4px solid #6084b3;border-radius:8px;margin:7px 0;padding:10px;overflow-wrap:anywhere}.q123 .q123-row[data-priority="대조 우선"]{border-left-color:#bf8a39}.q123 .q123-note{background:#fff4dc;border-radius:7px;padding:9px}.q123 .q123-pill{font-size:.8rem;color:#365a89;background:#eaf0f9;border-radius:5px;padding:3px 6px;display:inline-block}.q123 .q123-small{font-size:13px;color:#536b80}.q123 table{width:100%;border-collapse:collapse}.q123 th,.q123 td{text-align:left;padding:7px 8px;border-bottom:1px solid #d9e3ee;font-size:13px}.q123 .q123-table{overflow-x:auto}.q123quick{padding:7px 0;border-top:1px solid #d4dfe8;margin-top:5px}.q123quick .q123-small{font-size:12px;color:#546b80;flex:1 1 150px}.q123selected{padding:8px;background:#edf3fa;border-radius:8px;margin:6px 0;overflow-wrap:anywhere}.q123selected p{font-size:13px;margin:4px 0}.q123selected button{min-height:44px;white-space:normal}@media(max-width:760px){.q123 .q123-filters{grid-template-columns:1fr}.q123 .q123-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.q123 .q123-buttons button,.q123quick button{min-height:44px;flex:1 1 auto}}html.ecoHomeEmbed .q123quick,html.ecoHomeEmbed .q123selected{display:none!important}';document.head.append(style);
root.append(e('h2','건축·설비 최종 정합'),e('p','도면·대장·독립 입체 형상·건물 내 참조점을 한 번에 비교합니다. 결과는 원본 확인을 위한 작업 목록이며 실제 설치 수량이나 안전판정이 아닙니다.','q123-small'));
const status=e('p','전체 모델 검사는 요청 시 실행합니다.','q123-small');status.setAttribute('role','status');const actions=e('div',undefined,'q123-buttons');actions.append(b('통합 정합 검사 실행',()=>open()),b('기존 공종별 검증',()=>{$('auditQuality97')?.scrollIntoView({block:'start'})}));root.append(actions,status);
const body=e('div');body.hidden=true;root.append(body);const stats=e('div',undefined,'q123-grid'),arch=e('details'),filters=e('div',undefined,'q123-filters'),list=e('div'),count=e('p',undefined,'q123-small'),pager=e('div',undefined,'q123-buttons');body.append(stats,arch,e('h3','설비별 정합·보완 목록'),filters,count,list,pager);
const query=e('input');query.type='search';query.placeholder='ID·설비명·공간·사양';const family=e('select'),state=e('select');function opt(s,k,t){const o=e('option',t);o.value=k;s.append(o)}opt(family,'','전체 설비');for(const [k,[t]] of Object.entries(categories))opt(family,k,t);opt(state,'','전체 정합 상태');opt(state,'priority','대조 우선');opt(state,'unplaced','개별 위치 미연계');opt(state,'shape-unplaced','독립 형상 있음 · 건물 외형 미연계');opt(state,'no-shape','고정 장비 독립 형상 미등록');opt(state,'reference-id','참조 ID 미발견');opt(state,'source','자료 차이 대조');for(const [k,t] of Object.entries(cls))if(k!=='unplaced')opt(state,k,t);
for(const [t,n] of [['설비 검색',query],['설비 분류',family],['정합 상태',state]]){const l=e('label',t);l.append(n);filters.append(l)}
let page=0,shown=[];const prev=b('이전',()=>{page--;render()}),next=b('다음',()=>{page++;render()}),pg=e('span');pager.append(prev,pg,next,b('대조 목록 CSV',()=>csv()));
function showModel(id){const a=scan();if(a.duplicates.has(id)||!a.index.has(id)){status.textContent='참조 ID가 없거나 중복되어 위치를 특정할 수 없습니다.';return}window.eco83.tab('viewer');viewer.openModel(a.index.get(id).o)}
function floorView(f,fn){window.eco83.tab('viewer');setScope(f);$('mode85').querySelector('[data-mode=single]').click();$('quick83').querySelector('[data-preset=archOnly]').click();if(fn)fn();$('floors').scrollIntoView({block:'start'})}
function renderArch(a){
 arch.replaceChildren(e('summary','건축·태양광 및 층별 객체 점검'));
 const grid=e('div',undefined,'q123-grid');const tests=[
 ['지하 1층 바닥·상부 슬래브',a.floor.length+' / '+a.ceiling.length+'개',a.floor.length&&a.ceiling.length?'분리 등록 확인':'분리 등록 재검토',()=>floorView('B1',()=>$('b1View875').querySelector('[data-b1="ceiling"]').click())],
 ['2층 테라스','상부 구조 비교','가림 해제는 검토용, 철거·시공 판정 아님',()=>floorView('2F',()=>{$('terraceReview877').open=true;$('terraceReview877').querySelector('[data-area877="south"]').click()})],
 ['3층 우드아울LAB',a.front.length+' / '+a.rear.length+'개','전면 현장 기억 / 후면 CAD 후보 · 실측 미확정',()=>floorView('WOOD')],
 ['4층 난간','확인 대상','선택된 부분의 도면·현장 존재 여부를 대조해야 함',()=>floorView('4F')],
 ['옥상 태양광',a.pv.length+' / '+a.expected.design_module_count+'개',a.pv.length===a.expected.design_module_count?'설계 모듈 수와 모델 수 일치 · 실제 설치 미확정':'설계 모듈 수와 모델 수 재대조',()=>floorView('RF',()=>$('solar85').click())]
 ];for(const [title,num,note,fn] of tests){const n=e('article',undefined,'q123-row');n.append(e('strong',title),e('p',num),e('p',note,'q123-small'),b('3D 검토',fn));grid.append(n)}arch.append(grid,e('p','기존 도면 좌표와 형상은 변경하지 않았습니다. 구조·마감·시공 오류는 원본 도면 또는 현장 근거가 확보되었을 때만 수정합니다.','q123-note'));
 const wrap=e('div',undefined,'q123-table'),table=e('table'),head=e('thead'),hr=e('tr');for(const t of ['층','모델 객체','건축 그룹','설비 외형·문자','태양광 모듈'])hr.append(e('th',t));head.append(hr);const tb=e('tbody');for(const [f,arr] of a.byFloor){const r=e('tr');for(const t of [floorNames[f],arr.length,arr.filter(x=>x.o.group===f&&['B1','1F','2F','3F','4F','RF'].includes(f)).length,arr.filter(x=>isShape(x.id)||isText(x.id)).length,arr.filter(x=>x.o.layer==='pv-module').length])r.append(e('td',t));tb.append(r)}table.append(head,tb);wrap.append(table);arch.append(wrap,e('p','층별 건축 그룹은 렌더링 객체 수이며 부재 수량이 아닙니다. 외부·검토 가이드 등 별도 그룹은 모델 총수에만 포함될 수 있습니다.','q123-small'));
}
function metric(label,n,filter){const x=filter?b('',()=>{family.value='';state.value=filter;query.value='';page=0;render()}):e('div');x.className='q123-stat';if(filter)x.setAttribute('aria-pressed',String(state.value===filter));x.append(e('strong',n),e('span',label));return x}
function renderMetrics(a){const r=a.result;stats.replaceChildren(metric('전체 관리카드',r.length),metric('대조 우선 카드',r.filter(x=>x.priority==='대조 우선').length,'priority'),metric('독립 형상 · 외형 미연계',r.filter(x=>x.shape&&!x.directShapes.length).length,'shape-unplaced'),metric('개별 위치 미연계',r.filter(x=>x.stage==='unplaced').length,'unplaced'),metric('자료 차이 대조',r.filter(x=>conflict.has(x.card.id)).length,'source'),metric('모델 ID 중복',a.duplicates.size),metric('비정상 경계상자',a.invalidBoxes.length));}
function matches(r){const s=state.value,c=r.card,f=family.value;if(f&&!categories[f]?.[1](c))return false;const hay=norm([c.id,c.name,c.kind,c.location,c.spec,c.source,...r.tasks.flat()].join(' '));if(!norm(query.value).trim().split(/\s+/).every(x=>hay.includes(x)))return false;return !s||s==='priority'&&r.priority==='대조 우선'||s==='shape-unplaced'&&r.shape&&!r.directShapes.length||s==='no-shape'&&!r.shape&&categories.fixed[1](c)||s==='reference-id'&&(r.missing.length||r.lost.length)||s==='source'&&conflict.has(c.id)||s===r.stage}
function record(r){const c=r.card,n=e('article',undefined,'q123-row');n.dataset.priority=r.priority;n.append(e('span',r.priority+' · '+cls[r.stage],'q123-pill'),e('h3',c.name+' · '+c.id),e('p',c.location+' · '+c.quantity,'q123-small'),e('p',c.spec||'사양 미기록'),e('p',c.source,'q123-small'),e('p','직접 참조 '+r.existing.length+' · 외형 참조 '+r.directShapes.length+' · 인접 후보 '+r.possible.length+' · 독립 형상 '+(r.shape?'있음':'없음')+' · 설계 치수 '+(r.dim?'있음':'미등록'),'q123-small'));
 if(r.tasks.length){const ul=e('ul');for(const [,t] of r.tasks)ul.append(e('li',t));n.append(ul)}if(r.missing.length||r.lost.length)n.append(e('p','미발견 참조: '+unique([...r.missing,...r.lost]).join(' / '),'q123-note'));
 const buttons=e('div',undefined,'q123-buttons');buttons.append(b('통합 관리카드',()=>work.go(c.id)));if(check.has(c.id))buttons.append(b('현장점검',()=>check.open(c.id)));if(r.shape)buttons.append(b('독립 입체 형상',()=>window.eco109.go(window.eco109.descriptorFor(c.id)[0].key)));const targets=unique([...r.directShapes,...r.possible,...r.existing]);if(targets.length===1)buttons.append(b('3D 참조 보기',()=>showModel(targets[0])));n.append(buttons);
 if(targets.length>1){const d=e('details');d.append(e('summary','3D 참조 '+targets.length+'개 선택'));const z=e('div',undefined,'q123-buttons');for(const id of targets)z.append(b((r.allShared.includes(id)?'공통 ':r.possible.includes(id)?'후보 ':'참조 ')+id,()=>showModel(id)));d.append(z);n.append(d)}return n}
function render(){const a=scan();renderMetrics(a);shown=a.result.filter(matches).sort((x,y)=>Number(y.priority==='대조 우선')-Number(x.priority==='대조 우선')||x.card.id.localeCompare(y.card.id,'ko'));page=Math.max(0,Math.min(page,Math.ceil(shown.length/8)-1));count.textContent=shown.length+' / '+a.result.length+'개 관리카드 · 실제 장비 수량 아님';pg.textContent=(page+1)+' / '+Math.max(1,Math.ceil(shown.length/8))+'쪽';prev.disabled=page===0;next.disabled=(page+1)*8>=shown.length;list.replaceChildren(...shown.slice(page*8,page*8+8).map(record));if(!shown.length)list.append(e('p','해당 조건의 관리카드 없음. 실제 설비가 없다는 뜻은 아닙니다.','q123-small'))}
function open(f='',s='',q=''){window.eco83.tab('quality');try{const a=scan();family.value=Object.hasOwn(categories,f)?f:'';state.value=s;query.value=q;page=0;body.hidden=false;renderArch(a);render();status.textContent='모델 '+a.idx.length.toLocaleString('ko-KR')+'개 참조 객체 비교 완료 · 동일 실물 확정 없음 · 운영 DB 변경 없음';root.scrollIntoView({block:'start'})}catch(err){status.textContent='정합 검사 실패. 기존 3D 및 관리카드는 계속 이용할 수 있습니다.';console.error('ECO123',err)}}
function csv(){const quote=x=>{let s=String(x??'');if(/^[\s]*[=+@-]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};const rows=[['관리 참조 ID','명칭','위치','정합 단계','우선 구분','독립 형상','설계 치수','직접 참조','인접 후보','공통 참조','미발견','확인 업무','출처'],...shown.map(r=>[r.card.id,r.card.name,r.card.location,cls[r.stage],r.priority,r.shape?'있음':'미등록',r.dim?'있음':'미등록',r.existing.join(' / '),r.possible.join(' / '),r.allShared.join(' / '),unique([...r.missing,...r.lost]).join(' / '),r.tasks.map(x=>x[1]).join(' / '),r.card.source])];const u=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'})),a=e('a');a.href=u;a.download='ECOON_V1.24_건축설비_정합대조.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
for(const n of [query,family,state])n.addEventListener(n===query?'input':'change',()=>{page=0;render()});
const quick=$('eqChapter122');if(quick){const bar=e('div',undefined,'q123quick'),msg=e('span','설비 외형·설계 사양·미연계 항목까지 함께 찾아볼 수 있습니다.','q123-small');let active='';const map={eqGhp:'ghp',eqPump:'pump',eqFirePump:'firepump',eqAir:'air',eqHeat:'heat',eqPanel:'panel',eqMcc:'mcc',eqEps:'eps',eqDuct:'duct',eqControl:'control',eqFireDevice:'fire',eqElectric:'electric'};const selectedBtn=b('선택 설비 관리·정합',()=>open(active));selectedBtn.disabled=true;bar.append(msg,selectedBtn,b('전체 건축·설비 정합',()=>open()),b('실내기 설계 형상',()=>window.eco109.find('IAC')),b('냉난방 설계 관리카드',()=>open('hvacDesign')));quick.append(bar);function sync(){const k=[...quick.querySelectorAll('[data-preset][aria-pressed="true"]')].map(x=>map[x.dataset.preset]).filter(Boolean);active=k.length===1?k[0]:'';selectedBtn.disabled=!active;msg.textContent=active?categories[active][0]+' · 위치 미연계 설계·대장 기록도 함께 확인 (전체 층 기준)':'설비 외형·설계 사양·미연계 항목을 함께 확인';selectedBtn.textContent=active?categories[active][0]+' 관리·정합':'선택 설비 관리·정합'}const obs=new MutationObserver(sync);obs.observe(quick.querySelector('#eqQuick122'),{subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync()}
const nav=$('qualityNav99');if(nav)nav.prepend(b('건축·설비 종합 정합',()=>open()));const w=$('facilityWorkbench120');if(w){const t=e('div',undefined,'q123quick');t.append(b('관리카드·3D 최종 정합',()=>open()),b('주요 고정 장비 보완 목록',()=>open('fixed')));w.insertBefore(t,w.children[2]||null)}
// Keep the existing selected-object inspector. Add a single compact route, with direct vs candidate provenance.
const directById=new Map();for(const x of api.listCards()){const c=api.reference(x.id);if(c)for(const id of c.markers){if(!directById.has(id))directById.set(id,[]);directById.get(id).push(c)}}
const ins=$('inspectInfo86');if(ins){const n=e('div',undefined,'q123selected');n.hidden=true;ins.append(n);let previous='';function update(){const id=visible.find(x=>x.id===selected)?.id||'';if(id===previous)return;previous=id;n.replaceChildren();n.hidden=true;if(!id||!/^EQ10[67]-|^HVAC-/.test(id))return;const direct=directById.get(id)||[];n.hidden=false;n.append(e('p',isText(id)?'문자 위치 후보 · 설치 확정 아님':isShape(id)?'외형 참고 · 실제 치수·배치 미확정':'현장·공간 참조 · 실물 동일성 미확정'));if(direct.length===1)n.append(b(direct[0].id+' 통합 관리',()=>work.go(direct[0].id)));else if(direct.length>1)n.append(e('p','공통 참조 '+direct.length+'개 · 실제 장비 수량 아님'),b('관련 후보 카드',()=>work.fromObject(id)));else n.append(b('연계 후보 확인',()=>work.fromObject(id)));}const old=updateInspect86;updateInspect86=function(){old();update()};update()}
window.eco123={open,scan,classify};const p=new URLSearchParams(location.search);if(p.get('view')==='integration-check')open(p.get('family')||'',p.get('state')||'',p.get('q')||'');
})();
