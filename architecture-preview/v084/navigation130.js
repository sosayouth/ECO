(()=>{'use strict';
const $=id=>document.getElementById(id),make=(tag,t,cls)=>{const n=document.createElement(tag);if(t!=null)n.textContent=t;if(cls)n.className=cls;return n},button=(t,fn)=>{const b=make('button',t);b.type='button';b.addEventListener('click',fn);return b};
const lp=$('layerPanel85'),floor=$('floors'),eq=$('eqChapter122'),pipe=$('pipe128'),find=$('equipVisibility129'),quick=$('quick83');if(!lp||!eq||!pipe||!find||!quick)return;
// Existing DOM elements retain their original listeners, IDs, and data.
const css=make('style');css.textContent=`
#layerPanel85 .tool130[hidden],#layerPanel85 .slot130[hidden],#layerPanel85 .layerTop85[hidden]{display:none!important}
#layerPanel85 .tool130{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:0 0 9px;border-bottom:1px solid #dce5ed;margin-bottom:7px}
.tool130 button{min-height:42px;flex:1 1 auto;font-weight:650;white-space:nowrap;background:#f5f7fa;border:1px solid #d4e0ec}
.tool130 button[aria-pressed=true]{background:#234f78;color:#fff;border-color:#234f78}
.slot130{min-width:0}.slot130>.p128{margin:4px 0;padding:9px;border:0;background:transparent}.slot130>.p128 h3{font-size:15px;margin:0 0 5px}
#layerPanel85 .layerTop85{margin:6px 0}.slot130 #eqChapter122{margin:0;padding:0;border:0}
#eqQuick122.menu130-eq{display:block}.menu130-eq .eqgroup130{margin:7px 0}.eqgroup130>strong{display:block;color:#435970;font-size:12px;font-weight:700;margin:0 0 4px}.eqgroup130>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:6px}
#eqQuick122.menu130-eq button{min-height:42px}
#layerPanel85 .advanced130{margin-top:8px;border:1px solid #d5e0ea;border-radius:8px;background:#f7f9fb;padding:8px}.advanced130 summary{font-weight:650;color:#314b65;cursor:pointer}.advanced130>div{padding-top:7px;display:flex;flex-wrap:wrap;gap:6px}.advanced130>p{margin:7px 0 0}
.arch130{display:grid;grid-template-columns:repeat(auto-fit,minmax(106px,1fr));gap:6px;margin:6px 0}.arch130 button[aria-pressed=true]{background:#e6effa;border:2px solid #2a5e8d;color:#173d61}.arch130 button{font-size:13px;min-height:42px}
.slot130 #b1View875,.slot130 #terrace876,.slot130 #terraceReview877,.slot130 #wood2019{margin:7px 0;padding:9px}
#layerPanel85 #modeStatus85{overflow-wrap:anywhere}.slot130 #equipVisibility129 .p128cards{max-height:300px;overflow:auto;overscroll-behavior:contain}.slot130 #equipVisibility129 .p128cards:empty{display:none}
#layerPanel85 .p128grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr))}.slot130 #pipe128 .p128row{margin:5px 0}
.dir130{display:flex;flex-direction:column;gap:8px;position:relative;background:white;border:1px solid #d4e0e9;border-radius:11px;padding:10px 12px;margin:7px 0 15px}.dir130-main{display:flex;flex-wrap:wrap;gap:6px}.dir130-main button{background:#f0f5fa;color:#224564;border-color:#cbdbea;font-weight:650;min-height:42px}
.dir130 details{padding:5px 0;border-top:1px solid #e3eaf1}.dir130 details summary{cursor:pointer;font-weight:650;font-size:13px;color:#37536b}.dir130-groups{display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));margin-top:8px}.dir130-groups>div{border:1px solid #dce5ed;border-radius:8px;padding:8px}.dir130-groups strong{display:block;font-size:13px;margin-bottom:6px}.dir130-groups .dir130-main button{font-weight:500;font-size:13px;min-height:38px}
.dir130-old{display:none!important}#floors,.dir130{scroll-margin-top:76px}.navhome130{display:none!important}
#page-viewer .floorbar{gap:5px}.floor-caption130{font-size:12px;font-weight:650;color:#425b72;margin:2px 0}
@media(max-width:760px){#floors,.dir130{scroll-margin-top:118px}#page-viewer .floorbar{display:flex;overflow-x:auto;flex-wrap:nowrap;padding:2px 0 5px;scrollbar-width:thin}#page-viewer .floorbar button{flex:0 0 auto;white-space:nowrap;font-size:13px;min-height:39px;padding:7px 10px}
#layerPanel85 .tool130{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.tool130 button{font-size:13px;padding:7px 4px;white-space:normal;min-height:41px}
#layerPanel85 #quick83.quick85{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}#layerPanel85 #quick83 button{font-size:12px;min-height:39px;padding:4px}
#layerPanel85 .layerTop85 #mode85 button{min-height:38px;padding:5px 10px}.eqgroup130>div{grid-template-columns:repeat(2,minmax(0,1fr))}.arch130{grid-template-columns:repeat(3,minmax(0,1fr))}.slot130 #equipVisibility129 .p128cards{max-height:270px}.dir130-main button{flex:1 1 135px;font-size:13px;padding:8px 6px}.dir130-groups{grid-template-columns:1fr}.navhome130{justify-content:flex-start}}
html.ecoHomeEmbed .floor-caption130,html.ecoHomeEmbed .navhome130{display:none!important}
`;document.head.append(css);
const nav=make('div',null,'tool130');nav.id='viewTools130';nav.setAttribute('role','group');nav.setAttribute('aria-label','3D 조회 도구');const slots={},buttons={};const info=lp.querySelector('.modeInfo85'),head=lp.querySelector('.layerTop85');
const toolDefs=[['trade','공종 선택'],['arch','건축 부재'],['equipment','설비별 보기'],['pipe','배관·저수'],['find','설비 찾기']];
let activeTool='trade';function activate(k){if(!slots[k])return;activeTool=k;for(const key of Object.keys(slots)){slots[key].hidden=key!==k;buttons[key].setAttribute('aria-pressed',String(key===k))}if(head)head.hidden=!['trade','equipment'].includes(k)}
for(const [k,n] of toolDefs){const t=button(n,()=>activate(k));t.dataset.tool130=k;t.setAttribute('aria-pressed','false');t.setAttribute('aria-controls','viewSlot130-'+k);buttons[k]=t;nav.append(t);const slot=make('div',null,'slot130');slot.id='viewSlot130-'+k;slots[k]=slot;lp.insertBefore(slot,info)}
lp.prepend(nav);if(head){lp.insertBefore(head,slots.trade);const title=head.querySelector('strong');if(title)title.textContent='표시 방식'}
slots.trade.append(quick);slots.arch.append(make('div',null,'arch130'));slots.equipment.append(eq);slots.pipe.append(pipe);slots.find.append(find);
const archbar=slots.arch.firstElementChild;const archDefs=[['archOnly','건축 전체'],['walls','벽체·격벽'],['columns','기둥'],['floors','바닥·구조·지붕'],['doors','문·문틀'],['windows','창호'],['stairs','계단'],['railings','난간']];
function syncArch(){for(const b of archbar.children)b.setAttribute('aria-pressed',String($('preset').value===b.dataset.arch130))}
for(const [key,name] of archDefs){const b=button(name,()=>{window.eco85.manual();roomKey='';subtypeKey='';search='';selected='';isolated=false;for(const id of ['roomFilter','subtypeFilter','search'])$(id).value='';setPreset(key);$('fitFiltered').click();syncArch()});b.dataset.arch130=key;b.setAttribute('aria-pressed','false');archbar.append(b)}
for(const id of ['b1View875','terrace876','terraceReview877','wood2019']){const item=$(id);if(item)slots.arch.append(item)}
// One place for equipment types, separated from design/validation actions.
const eqgrid=$('eqQuick122');eqgrid.classList.add('menu130-eq');const eqGroups=[['냉난방·기계',['eqGhp','eqAir','eqDuct','eqHeat','eqPump']],['전기·제어',['eqPanel','eqMcc','eqEps','eqElectric','eqControl']],['소방',['eqFirePump','eqFireDevice']]];
const eqbuttons=new Map([...eqgrid.querySelectorAll('button[data-preset]')].map(b=>[b.dataset.preset,b]));
for(const [label,keys] of eqGroups){const group=make('div',null,'eqgroup130'),items=make('div');group.append(make('strong',label),items);for(const key of keys){const b=eqbuttons.get(key);if(b)items.append(b)}eqgrid.append(group)}
const adv=make('details',null,'advanced130'),adbody=make('div');adv.append(make('summary','설비 설계·관리·검증 도구'),adbody);
for(const node of [...eq.children])if(node.classList.contains('eq122-more')||node.classList.contains('q123quick'))adbody.append(node);
const refs=$('equipmentRegisterOpen107')?.closest('p');if(refs){refs.style.margin='0';adbody.append(refs)}
eq.append(adv);
const extra=make('div',null,'p128row');extra.append(button('시설 전체 통합 검색',()=>{window.eco83.tab('overview');$('unifiedSearch99').scrollIntoView({block:'start'});$('query87').focus({preventScroll:true})}));find.append(extra);
const caption=make('div','조회 범위','floor-caption130');floor.before(caption);
quick.addEventListener('click',e=>{if(e.target.closest('button'))activate('trade')},true);eqgrid.addEventListener('click',e=>{if(e.target.closest('button[data-preset]'))activate('equipment')},true);floor.addEventListener('click',syncArch);$('preset').addEventListener('change',syncArch);
if(window.eco128){const fn=window.eco128.apply;window.eco128.apply=function(...args){activate('pipe');return fn.apply(this,args)}}
if(window.eco129){const fn=window.eco129.find;window.eco129.find=function(...args){activate('find');return fn.apply(this,args)}}
const params=new URLSearchParams(location.search),v=params.get('view');activate(v==='pipe-3d'?'pipe':v==='equipment-visibility'?'find':/^equipment(?:-candidates)?$/.test(v||'')?'equipment':'trade');syncArch();
// Compact, purpose-based directory on each data page. Existing targets and cross-links remain unchanged.
const tabs=$('ecoTabs');const tabNames={viewer:'3D 보기',overview:'시설 현황·검색',ledger:'설비 관리',cad:'설계·계통',quality:'점검·검증'};
for(const b of tabs.querySelectorAll('button[data-tab]'))b.textContent=tabNames[b.dataset.tab]||b.textContent;
const dirs={
 ledger:{old:'ledgerNav99',main:[['설비 관리카드','asset91'],['시설 상세','facility89'],['점검·정비 계획','lifecycle105'],['현장 확인·대장','mep']],groups:[['이력·대조',[['설계·현장 사양 대조','reconcile878'],['냉난방·실외기 대조','v78Panel'],['우드아울LAB 공사 이력','woodAudit102'],['이전 현장 자료','legacyLedger86']]],['자료 관리',[['내 입력 백업','localBackup99']]]]},
 cad:{old:'designNav99',main:[['시설 통합 관리','facilityWorkbench120'],['설비 계통 관계도','systems116'],['설비 입체 형상','equipmentShape109'],['통합 설계 사양','spec876'],['배관·피뢰·저수시설','pipeRegister128']],groups:[['전기·자동제어',[['전력·자동제어','controls88'],['관제점 정합','control92'],['기기·밸브','devices93'],['분전반·MCC','panels94'],['조명·전열·소방','audit97']]],['기계·급배수',[['기계설비 계통·준공 기록','systems111'],['기계·급배수 도면','mep879']]],['설비 위치·형상',[['설비실·계통별 정합','equipmentWorkspace108'],['설비실·자산 탐색','equipmentRooms114'],['3D 형상·CAD 비교','equipmentGeometry115'],['미연계 설비 보완','equipmentPosition112'],['전기·소방 기호','equipmentSymbols113'],['설비 연결·누락 점검','equipmentAudit110'],['기존 설비 등록부','equipRegister107']]]]},
 quality:{old:'qualityNav99',main:[['공간별 설비 위치','location125'],['건축·설비 통합 정합','integration123'],['현장점검','check90'],['공종별 누락 검증','auditQuality97']],groups:[['상세 검증',[['객체 검증·미정합','quality82']]]]}
};
const navs=new Map();
function go(id,old){const n=$(id);if(!n)return;if(id==='quality82'&&n.hidden){window.eco83.quality().then(()=>n.scrollIntoView({block:'start'}));return}if(id==='localBackup99'){const d=n.querySelector('details');if(d)d.open=true}n.scrollIntoView({block:'start'})}
function buildLinks(list,parent,old){for(const [label,id] of list)if($(id)){const b=button(label,()=>go(id,old));b.dataset.target130=id;parent.append(b)}}
for(const [k,d] of Object.entries(dirs)){const page=$('page-'+k),old=$(d.old);if(!page)continue;const nav=make('nav',null,'dir130');nav.id='directory130-'+k;nav.setAttribute('aria-label',tabNames[k]+' 바로가기');const main=make('div',null,'dir130-main');buildLinks(d.main,main,old);nav.append(main);const more=make('details'),groups=make('div',null,'dir130-groups');more.append(make('summary','세부 메뉴'),groups);for(const [label,links] of d.groups){const group=make('div'),row=make('div',null,'dir130-main');buildLinks(links,row,old);if(!row.children.length)continue;group.append(make('strong',label),row);groups.append(group)}nav.append(more);page.prepend(nav);navs.set(k,nav);if(old)old.classList.add('dir130-old')}
// Most-used ledger views are at the top; no removal of legacy data or actions.
const ledger=$('page-ledger'),ledgerDir=navs.get('ledger');if(ledger&&ledgerDir){let after=ledgerDir;for(const id of ['asset91','facility89','lifecycle105','mep']){const n=$(id);if(n&&n.parentElement===ledger){after.after(n);after=n}}}
const ret=make('div',null,'navhome130');ret.hidden=true;const topButton=button('현재 메뉴 맨 위',()=>{const page=$('page-'+window.eco83.current());(navs.get(window.eco83.current())||page)?.scrollIntoView({block:'start'})});ret.append(topButton);tabs.after(ret);
const syncPage=()=>{ret.hidden=window.eco83.current()==='viewer'};const tabOrig=window.eco83.tab;window.eco83.tab=function(...args){const r=tabOrig.apply(this,args);syncPage();return r};for(const b of tabs.querySelectorAll('button[data-tab]'))b.addEventListener('click',()=>{syncPage();if(b.dataset.tab==='viewer')floor.scrollIntoView({block:'start'});else (navs.get(b.dataset.tab)||$('page-'+b.dataset.tab))?.scrollIntoView({block:'start'})});syncPage();
window.eco130={activate,tool:()=>activeTool};
})();