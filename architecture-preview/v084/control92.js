(()=>{'use strict';
const root=document.getElementById('control92');if(!root)return;
const rows=[
{n:'DDC-1 설계 소계',v:[9,22,null,5],t:36,checks:[1,2,5,6,7,8],cards:['CTRL-DDC-1']},
{n:'DDC-2 설계 소계',v:[8,10,3,4],t:25,checks:[1,2,3,4,5],cards:['CTRL-DDC-2']},
{n:'냉난방 (GHP·EHP)',v:[188,235,47,47],t:517,checks:[4,9],cards:[]},
{n:'환기유니트',v:[48,24,24,24],t:120,checks:[5,9],cards:[]},
{n:'천장 복사난방',v:[58,29,29,29],t:145,checks:[4,8],cards:[]},
{n:'우수시스템',v:[10,20,null,5],t:35,checks:[6,8],cards:[]}
],printed=[321,340,102,114],printedTotal=877,calc=printed.map((_,i)=>rows.reduce((a,r)=>a+(r.v[i]??0),0)),total=rows.reduce((a,r)=>a+r.t,0);
const labels=['디지털 출력 (DO)','디지털 입력 (DI)','아날로그 출력 (AO)','아날로그 입력 (AI)'];
const checkNames=['DDC 판넬·전원·통신','센서·밸브 I/O','기계장비 운전 프로그램','냉난방 계통','공조 계통','저수조 계통','장비 및 계통 연계','우수·복사난방 연계','EHP/GHP·전열교환기 연계'];
const el=(tag,t,cls)=>{const x=document.createElement(tag);if(t!=null)x.textContent=t;if(cls)x.className=cls;return x};
const button=(t,fn)=>{const b=el('button',t);b.type='button';b.onclick=fn;return b};
const get=id=>document.getElementById(id);
const checks=(list,target)=>{for(const i of list){const id='CTRL-2017-'+String(i).padStart(2,'0');if(window.eco90?.has(id))target.append(button(checkNames[i-1]+' 점검 기록',()=>window.eco90.open(id)))}};
const cards=(list,target)=>{for(const id of list){if(window.eco91?.has(id))target.append(button(id+' 관리카드',()=>window.eco91.open(id)))}};
let active=-1;
function render(){const filter=get('controlFilter92').value;const body=get('controlRows92');body.replaceChildren();for(const [i,r] of rows.entries()){if(filter==='direct'&&i>=2||filter==='communication'&&i<2)continue;const tr=el('tr');const td=el('td');const b=button(r.n,()=>{active=i;render()});b.setAttribute('aria-pressed',String(active===i));td.append(b);tr.append(td);for(const n of [...r.v,r.t])tr.append(el('td',n==null?'—':n.toLocaleString('ko-KR')));body.append(tr)}
const detail=get('controlDetail92');detail.replaceChildren();if(active<0){detail.append(el('p','계통명을 선택하면 관계가 있는 과거 점검 항목과 기존 설비 관리카드를 확인할 수 있습니다.'))}else{const r=rows[active];detail.append(el('h3',r.n+' · '+r.t+'점'),el('p','M704 설계 소계. 2017년 체크리스트는 주제 기준 연결이며 개별 관제점 또는 현재 장비와의 동일성은 미확인입니다.'));const actions=el('div',null,'toolbar');checks(r.checks,actions);cards(r.cards,actions);detail.append(actions)}}
const bars=get('controlBars92');labels.forEach((name,i)=>{const item=el('div');item.append(el('strong',name),el('span',' · 원본 '+printed[i]+' / 재계산 '+calc[i]+(calc[i]!==printed[i]?' (+1)':'')));const track=el('div',null,'controlTrack92');const bar=el('div');bar.style.width=(calc[i]/Math.max(...calc)*100)+'%';bar.style.background=calc[i]!==printed[i]?'#b66b17':'#326a9f';track.append(bar);item.append(track);bars.append(item)});
get('controlFilter92').onchange=()=>{active=-1;render()};
const links=get('controlHistory92');checks([1,2,3,4,5,6,7,8,9],links);
cards(['CTRL-CCMS','CTRL-DDC-1','CTRL-DDC-2','CTRL-FP-1','CTRL-FP-OA'],get('controlCards92'));
get('controlJump92').onclick=()=>{window.eco83.tab('cad');root.scrollIntoView({block:'start'})};
window.eco92={counts:()=>({printed:printedTotal,recomputed:total,printedTypes:[...printed],recomputedTypes:[...calc],groups:rows.length,historical:checkNames.length}),open:()=>{window.eco83.tab('cad');root.scrollIntoView({block:'start'})}};
render();if(new URLSearchParams(location.search).get('view')==='control-review')window.eco92.open();
})();