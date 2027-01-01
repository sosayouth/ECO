(()=>{'use strict';
const $=id=>document.getElementById(id),T=window.ecoTax140,api=window.eco120,V=window.eco83;if(!T||!api||!V||!$('ecoTabs'))return;
const e=(t,v,c)=>{const n=document.createElement(t);if(v!=null)n.textContent=v;if(c)n.className=c;return n},b=(t,fn)=>{const n=e('button',t);n.type='button';n.onclick=fn;return n},a=(t,url)=>{const n=e('a',t);n.href=url;return n};
const params=new URLSearchParams(location.search),deep=params.get('view')||'building',validD=d=>T.catalog.some(x=>x.id===d),validT=(d,t)=>!t||!!T.find(d,t);
let d=validD(params.get('discipline'))?params.get('discipline'):(deep==='facility-catalog'?'mech':'arch'),t=validT(d,params.get('topic'))?params.get('topic')||'':'',mode='viewer';
const css=e('style');css.textContent=`
.i140{margin:8px 0 12px;background:white;border:1px solid #cfdce8;border-radius:11px;padding:12px}.i140 .i140major{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}.i140 button,.i140 a{min-height:40px;border:1px solid #cedbe8;border-radius:7px;background:#f6f9fc;color:#234766;padding:7px 9px;font-weight:600}.i140 .i140major button{font-size:17px;display:flex;align-items:center;justify-content:center;gap:7px}.i140 .i140major small{font-size:11px;color:inherit;font-weight:500}.i140 button[aria-pressed=true]{background:#254f78;color:white;border-color:#254f78}.i140 .i140minor,.i140 .i140actions{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:9px}.i140 .i140minor button{font-size:13px;min-height:36px}.i140 .i140mode{display:flex;gap:7px;margin:11px 0 0;padding-top:9px;border-top:1px solid #e2e9f0;flex-wrap:wrap}.i140 .i140mode button{flex:1 1 100px}.i140 .i140note{font-size:12px;color:#526b80;margin:8px 0 0;overflow-wrap:anywhere}.i140 .i140actions a{display:inline-flex;align-items:center;text-decoration:none;font-size:13px}.i140 .i140actions button{font-size:13px}.i140[hidden],.i140-hide{display:none!important}#i140Doc{margin:8px 0;padding:12px;background:#fff;border:1px solid #d3e0ea;border-radius:10px}#i140Doc .i140actions{display:flex;flex-wrap:wrap;gap:7px}#i140Doc h2{font-size:17px;margin:0 0 8px}
@media(max-width:700px){.i140{padding:9px}.i140 .i140major button{flex-direction:column;gap:1px;font-size:15px;min-height:49px;padding:4px}.i140 .i140minor button{min-height:36px;font-size:12px}.i140 .i140mode button{font-size:13px}}
`;document.head.append(css);
const host=e('section',null,'i140'),major=e('div',null,'i140major'),minor=e('div',null,'i140minor'),modebar=e('div',null,'i140mode'),notes=e('p',null,'i140note'),actions=e('div',null,'i140actions');host.id='facilityDirectory140';host.setAttribute('aria-label','도면 공종별 시설 목차');host.append(major,minor,modebar,notes,actions);$('ecoTabs').before(host);
const oldBar=document.querySelector('.u139bar');if(oldBar)oldBar.classList.add('i140-hide');
const tabs=$('ecoTabs');for(const el of tabs.querySelectorAll('[data-tab="viewer"],[data-tab="ledger"],[data-tab="cad"]'))el.classList.add('i140-hide');
const doc=e('section');doc.id='i140Doc';doc.hidden=true;$('page-cad').prepend(doc);
const title=(x,y)=>T.label(x,y),scopeName=()=>P.names[scope]||scope;
let busy=false,lastViewScope='',lastViewStyle='';
// V1.41: directory context and visible disciplines are independent.
const ids=T.catalog.map(c=>c.id),styles={arch:'#64748b',mech:'#0d9488',elec:'#ca8a04',fire:'#dc2626'};
let viewStyle=['single','multi','ghost'].includes(params.get('display'))?params.get('display'):'single';
let checked=new Set((params.get('layers')||'').split(',').filter(k=>ids.includes(k)));
if(!checked.size)checked.add(d);
let topicBy=Object.fromEntries(ids.map(k=>[k,validT(k,params.get('topic_'+k))?params.get('topic_'+k)||'':'']));
topicBy[d]=t;
let alpha=Math.max(0.05,Math.min(0.8,Number(params.get('opacity'))||.2));
const overlay=e('section',null,'i141'),modeRow=e('div',null,'i141row'),layerRow=e('div',null,'i141row'),alphaRow=e('label',null,'i141alpha'),summary=e('p',null,'i140note'),range=e('input'),percent=e('span');
overlay.id='overlay141';overlay.setAttribute('aria-label','공종 중첩 표시 설정');
range.type='range';range.min='5';range.max='80';range.step='5';range.value=String(Math.round(alpha*100));range.setAttribute('aria-label','건축 불투명도');
alphaRow.append('건축 불투명도 ',range,percent);overlay.append(e('strong','3D 공종 표시'),modeRow,layerRow,alphaRow,summary);
$('viewAdvanced139').before(overlay);
const addCss=e('style');addCss.textContent=`.i141{margin:8px 0 10px;background:#fff;border:1px solid #cfdce8;border-radius:10px;padding:10px}.i141row{display:flex;flex-wrap:wrap;gap:6px;margin-top:7px;align-items:center}.i141 button{flex:1 1 95px;min-height:40px;border:1px solid #cedbe8;border-radius:7px;background:#f6f9fc;color:#234766;font-weight:650;padding:7px}.i141 button[aria-pressed=true]{background:#e4eef8;border:2px solid #285e96;color:#183e61}.i141dot{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px}.i141alpha{display:flex;align-items:center;gap:7px;margin-top:8px;font-size:13px;color:#526b80}.i141alpha input{max-width:140px}.i141alpha[hidden],.i141[hidden]{display:none!important}.i141 button:disabled{opacity:.55}@media(max-width:700px){.i141{padding:8px}.i141 button{min-height:40px;flex:1 1 28%;font-size:12px}}`;document.head.append(addCss);
function classify(o){const c=T.object(o);if(c.d!=='unclassified')return c;if(PRESETS.archOnly.includes(o.layer))return {d:'arch',t:'structure'};return c}
function viewMatch(o){const c=classify(o);
 if(viewStyle==='single')return T.match(c,d,t);
 if(viewStyle==='ghost'&&c.d==='arch')return true;
 return checked.has(c.d)&&(!topicBy[c.d]||topicBy[c.d]===c.t);
}
function renderOverlay(){modeRow.replaceChildren();layerRow.replaceChildren();for(const [key,name] of [['single','단독 보기'],['multi','중첩 보기'],['ghost','건축 반투명']]){const z=b(name,()=>{if(viewStyle==='single'&&key!=='single'){checked=new Set([d]);topicBy[d]=t;if(key==='ghost'&&d==='arch')checked.add('mech')}if(key==='single'){topicBy[d]=t}else if(key==='ghost'){checked.add('arch')}viewStyle=key;apply()});z.setAttribute('aria-pressed',String(viewStyle===key));modeRow.append(z)}
 for(const c of T.catalog){const z=b(c.name,()=>{if(viewStyle==='single'){d=c.id;t=topicBy[d]||''}else{if(checked.has(c.id)){if(checked.size>1)checked.delete(c.id)}else checked.add(c.id)}apply()});const dot=e('span',null,'i141dot');dot.style.background=styles[c.id];z.prepend(dot);z.setAttribute('aria-pressed',String(viewStyle==='single'?d===c.id:checked.has(c.id)||viewStyle==='ghost'&&c.id==='arch'));z.disabled=viewStyle==='ghost'&&c.id==='arch';layerRow.append(z)}
 const all=b('전체 공종',()=>{viewStyle='multi';checked=new Set(ids);topicBy=Object.fromEntries(ids.map(k=>[k,'']));t='';apply()});all.setAttribute('aria-pressed',String(viewStyle==='multi'&&ids.every(k=>checked.has(k)&&!topicBy[k])));layerRow.append(all);
 alphaRow.hidden=viewStyle!=='ghost';range.value=String(Math.round(alpha*100));percent.textContent=range.value+'%';
 summary.textContent=viewStyle==='single'?'공종 목차에서 선택한 유형만 표시합니다.':viewStyle==='ghost'?'건축은 반투명 배경으로 표시됩니다. 나머지 공종은 자유롭게 선택하세요.':'건축·기계·전기·소방 중 원하는 공종을 자유롭게 조합하세요. 건축 없이도 중첩할 수 있습니다.';
}
range.oninput=()=>{alpha=Number(range.value)/100;ghostAlpha85=alpha;percent.textContent=range.value+'%';draw();updateURL()};

function updateURL(){const u=new URL(location.href);u.searchParams.set('discipline',d);if(t)u.searchParams.set('topic',t);else u.searchParams.delete('topic');u.searchParams.set('display',viewStyle);u.searchParams.set('layers',[...checked].join(','));u.searchParams.set('opacity',String(alpha));for(const k of ids){if(topicBy[k])u.searchParams.set('topic_'+k,topicBy[k]);else u.searchParams.delete('topic_'+k)}if(mode==='manage')u.searchParams.set('view','facility-catalog');else if(mode==='viewer'){u.searchParams.set('view','building');u.searchParams.set('floor',scope)}else if(mode==='docs')u.searchParams.set('view','facility-docs');history.replaceState(null,'',u.href)}
function renderNav(){renderOverlay();major.replaceChildren();minor.replaceChildren();modebar.replaceChildren();actions.replaceChildren();for(const c of T.catalog){const n=b(c.name,()=>{d=c.id;t=mode==='viewer'&&viewStyle!=='single'?topicBy[d]||'':'';if(mode==='viewer'&&viewStyle!=='single')checked.add(d);apply()});n.append(e('small',c.code));n.setAttribute('aria-pressed',String(d===c.id));major.append(n)}const c=T.catalog.find(x=>x.id===d);for(const [id,name] of [['','전체'],...c.topics]){const n=b(name,()=>{t=id;if(mode==='viewer'&&viewStyle!=='single'){topicBy[d]=t;checked.add(d)}apply()});n.setAttribute('aria-pressed',String(t===id));minor.append(n)}
 for(const [k,n] of [['viewer','3D 시설 보기'],['manage','설비관리'],['docs','도면·계통 자료']]){const z=b(n,()=>{mode=k;if(k==='viewer'&&viewStyle!=='single')t=topicBy[d]||'';apply()});z.setAttribute('aria-pressed',String(mode===k));modebar.append(z)}notes.textContent=c.name+(t?' › '+title(d,t):' 전체')+' · '+(T.find(d,t)?.[2]||'도면 공종 기준')+(mode==='viewer'?' · '+scopeName():'');
 if(mode==='viewer'){actions.append(b('전체 건물 보기',()=>{busy=true;try{d='arch';t='';viewStyle='single';checked=new Set(['arch']);topicBy.arch='';setScope('FULL');renderNav();filterView();updateURL()}finally{busy=false}}))}
 if(mode==='manage'&&d==='mech'&&(!t||['hvac','vent'].includes(t)))actions.append(a('냉난방 운영대장·정비이력 (기존 화면)','../../?legacy=hvac#asset'));
}
function filterView(){V.tab('viewer');const a=items(),fn=o=>viewMatch(o)&&!(o.layer==='b1-ceiling'&&!(viewStyle==='single'&&d==='arch'&&t==='floor')),found=a.filter(fn);window.eco85.manual();ghost85=viewStyle==='ghost';ghostAlpha85=alpha;fade=1;$('fadeValue').value='100';objectGroupFilter122=fn;active=new Set(found.map(o=>o.layer));roomKey=subtypeKey=search=selected='';isolated=false;for(const id of ['roomFilter','subtypeFilter','search'])$(id).value='';$('preset').value='custom';updateButtons();rebuild();if(found.length&&(lastViewScope!==scope||viewStyle==='single'||lastViewStyle==='single'||!lastViewStyle)){fit(visible);draw()}lastViewScope=scope;lastViewStyle=viewStyle;
 const labelsNow=viewStyle==='single'?[title(d,t)]:ids.filter(k=>checked.has(k)||viewStyle==='ghost'&&k==='arch').map(k=>title(k,viewStyle==='ghost'&&k==='arch'?'':topicBy[k]));
 notes.textContent=labelsNow.join(' + ')+' · '+scopeName()+' · '+found.length.toLocaleString()+'개 표시 요소 (실제 수량 아님)'+(!found.length?' · 이 범위에 표시된 도면 요소가 없습니다.':'');doc.hidden=true}
const docs={
 arch:[['건축 3D 모델','page-viewer'],['건축·설비 정합 검토','integration123']],
 mech:[['기계설비 계통·준공 기록','systems111'],['기계·급배수 설계 근거','mep879'],['배관·저수시설','pipeRegister128'],['기계설비 사양','spec876']],
 elec:[['전력·자동제어 설계','controls88'],['분전반·MCC 자료','panels94'],['전기·조명·전열 대조','audit97'],['전기 설비 사양','spec876']],
 fire:[['소방 설계·전기기호 검토','audit97'],['기계·전기·소방 계통','systems116'],['소방 배관 근거','pipeRegister128'],['소방 설비 사양','spec876']]
};
function openDoc(id){if(id==='page-viewer'){mode='viewer';apply();return}if(id==='integration123')V.tab('quality');else V.tab('cad');const x=$(id);if(x)x.scrollIntoView({block:'start'})}
function hideSections(){for(const n of $('page-cad').querySelectorAll(':scope > .u139section')){n.hidden=true;n.open=false}}
function renderDocs(){V.tab('cad');hideSections();doc.hidden=false;doc.replaceChildren();doc.append(e('h2',title(d,t)+' 도면·계통 자료'),e('p',T.find(d,t)?.[2]||T.catalog.find(c=>c.id===d).code+' 공종 설계자료'));const row=e('div',null,'i140actions');for(const [n,id] of docs[d])if($(id))row.append(b(n,()=>openDoc(id)));doc.append(row);const index=$('page-cad').querySelector('.u139index');if(index)index.classList.add('i140-hide');const more=e('details');more.append(e('summary','전체 설계자료 목차'));if(index){const clone=e('div');for(const old of index.querySelectorAll('button'))clone.append(b(old.textContent,()=>old.click()));more.append(clone);doc.append(more)}}
function manage(){V.tab('cad');hideSections();doc.hidden=true;const index=$('page-cad').querySelector('.u139index');if(index)index.classList.add('i140-hide');api.goTopic(d,t);const foot=$('facilityWorkbench120');if(foot){const old=$('i140manageNote');old?.remove();const p=e('p',d==='arch'?'건축은 부재·공간 도면 참조가 중심입니다. 등록 관리카드가 없는 경우 3D 보기 또는 도면·계통 자료에서 확인하세요.':'선택한 공종·하위 목차에 해당하는 설계·관리카드만 표시합니다.','i140note');p.id='i140manageNote';foot.prepend(p)}}
function apply(){busy=true;try{renderNav();if(mode==='viewer')filterView();else if(mode==='manage')manage();else renderDocs();updateURL()}finally{busy=false}}
$('floors').addEventListener('click',()=>{if(!busy&&mode==='viewer'){busy=true;try{renderNav();filterView();updateURL()}finally{busy=false}}});
const orig=api.go;api.go=function(id='',query=''){const card=api.catalog?.find(c=>c.id===id),cl=card&&T.asset(card);if(cl&&validD(cl.d)){d=cl.d;t=validT(d,cl.t)?cl.t:''}mode='manage';renderNav();hideSections();doc.hidden=true;const index=$('page-cad').querySelector('.u139index');if(index)index.classList.add('i140-hide');const r=orig.apply(this,arguments);updateURL();return r};
const openModel=window.eco87.openModel;window.eco87.openModel=function(o){const cl=T.object(o);if(validD(cl.d)){d=cl.d;t=validT(d,cl.t)?cl.t:''}mode='viewer';viewStyle='single';checked=new Set([d]);topicBy[d]=t;objectGroupFilter122=null;const r=openModel.apply(this,arguments);renderNav();updateURL();return r};
const from=api.fromObject;api.fromObject=function(id){const o=window.eco87.getIndex().find(r=>r.id===id)?.o;if(o){const c=T.object(o);if(validD(c.d)){d=c.d;t=validT(d,c.t)?c.t:''}}mode='manage';renderNav();const r=from.apply(this,arguments);updateURL();return r};
if(deep==='facility-catalog'){mode='manage';apply()}else if(deep==='facility-docs'){mode='docs';apply()}else if(deep==='building'&&params.has('discipline')){const f=params.get('floor');if(f&&['B1','1F','2F','3F','4F','RF','FULL','CORE','SITE','ACCESS','WOOD'].includes(f))setScope(f);apply()}else{renderNav();if(deep==='home')host.hidden=true}
window.eco140={apply,context:()=>({d,t,mode,viewStyle,checked:[...checked],topics:{...topicBy},opacity:alpha}),onCard(id){const card=api.catalog?.find(c=>c.id===id),cl=card&&T.asset(card);if(cl&&validD(cl.d)){d=cl.d;t=validT(d,cl.t)?cl.t:''}mode='manage';renderNav();doc.hidden=true;const index=$('page-cad').querySelector('.u139index');if(index)index.classList.add('i140-hide');updateURL()}};
})();

