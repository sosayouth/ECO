(()=>{'use strict';
if(new URLSearchParams(location.search).get('view')==='home'||!$('scene'))return;
const floors=['B1','1F','2F','3F','4F','RF'],floorText={B1:'지하 1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층',RF:'옥상·옥탑'};
const make=(tag,t,cl)=>{const n=document.createElement(tag);if(t!=null)n.textContent=t;if(cl)n.className=cl;return n};
const opt=(n,v,t)=>{const o=make('option',t);o.value=v;n.append(o)};
const css=make('style');css.textContent=`
#roomBar143{margin:8px 0;border:1px solid #c9d7e4;border-radius:9px;padding:8px 10px;background:#f5f8fb;color:#20384d}
#roomBar143 .r143controls{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
#roomBar143 strong{font-size:14px;white-space:nowrap}
#roomBar143 select,#roomBar143 input,#roomBar143 button{min-height:36px;padding:5px 8px;font-size:13px}
#roomSearch143{flex:1;min-width:112px;max-width:210px}
#roomChoose143{flex:1;min-width:120px;max-width:280px}
#roomBar143 p{font-size:12px;line-height:1.4;margin:5px 0 0;color:#50677c}
#roomOverlay143{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2}
#roomOverlay143 .r143label{pointer-events:auto;cursor:pointer;position:absolute;transform:translate(-50%,-50%);white-space:nowrap;max-width:190px;overflow:hidden;text-overflow:ellipsis;padding:3px 6px;border-radius:5px;border:1px solid #fff;font-size:12px;line-height:1.2;font-weight:650;color:#153e66;background:rgba(255,255,255,.95);box-shadow:0 1px 4px #a0b6c5;text-align:center}
#roomOverlay143 .r143cad{color:#536578;background:rgba(241,245,249,.93);border-color:#aebdca;font-weight:500}
#roomOverlay143 .r143chosen{background:#184c79;color:white;border-color:#fff;z-index:1}
#roomBar143 details{font-size:12px;color:#526a80;margin-top:5px}
#roomBar143 summary{cursor:pointer}
@media(max-width:600px){#roomOverlay143 .r143label{font-size:10px;padding:2px 4px;max-width:130px}#roomBar143 .r143controls{gap:5px}#roomSearch143,#roomChoose143{max-width:none}}
`;document.head.append(css);
const panel=make('section');panel.id='roomBar143';panel.setAttribute('aria-label','공간명 표시 및 검색');
const row=make('div',null,'r143controls'),title=make('strong','공간명'),mode=make('select'),q=make('input'),choose=make('select'),go=make('button','위치 보기'),status=make('p'),detail=make('p'),pending=make('details'),pendTitle=make('summary','현장명 중 위치 대조가 남은 공간');
mode.id='roomMode143';mode.setAttribute('aria-label','공간명 표시 모드');for(const [v,t] of [['auto','자동 · 층별 표시'],['field','현장명만'],['all','현장명 + CAD명'],['off','숨기기']])opt(mode,v,t);
q.id='roomSearch143';q.type='search';q.placeholder='공간 이름 검색';q.setAttribute('aria-label','공간 이름 검색');choose.id='roomChoose143';choose.setAttribute('aria-label','공간 선택');go.type='button';go.id='roomFocus143';
row.append(title,mode,q,choose,go);panel.append(row,status,detail,pending);pending.append(pendTitle,make('p','세부 구획 위치·형상 대조 필요: 지하 1층 준비실·엔진실·코인노래방·발전기실, 1층 야외드론장·햇살소사·3D프린터 내부실, 3층 정이소사3·우드아울LAB 내부 구획, 4층 발상소사 내부 구획·소통소사·정이소사4. 현장 확인본에 명칭이 있어도 독립 공간의 CAD 경계가 아직 확인되지 않은 곳은 임의 좌표를 넣지 않았습니다.'));
$('scene').before(panel);
const overlay=make('div');overlay.id='roomOverlay143';overlay.setAttribute('aria-label','3D 공간명');$('scene').append(overlay);
const registry=new Map(),fv=new Map();
const eligible=o=>o.layer==='floor'&&o.rk&&o.group===o.floor;
for(const f of floors){for(const o of getGroup(f).filter(eligible)){if(!fv.has(o.rk))fv.set(o.rk,[]);fv.get(o.rk).push(o)}}
function area(o){return Math.max(0,o.box[3]-o.box[0])*Math.max(0,o.box[4]-o.box[1])}
function pointInFloor(o){ // choose a top surface triangle centre nearest the floor bounding-box centre
 const b=o.box,mid=[(b[0]+b[3])/2,(b[1]+b[4])/2],w=b[3]-b[0],h=b[4]-b[1];let best=null,score=Infinity;
 for(const [po,,io,ic] of o.parts||[]){for(let i=io;i<io+ic;i+=3){
  const ps=[0,1,2].map(j=>{const k=po+3*o.ind[i+j];return [o.v[k],o.v[k+1],o.v[k+2]]});
  if(!ps.every(p=>p.every(Number.isFinite))||!ps.every(p=>p[2]>=b[5]-.045))continue;
  const a=Math.abs((ps[1][0]-ps[0][0])*(ps[2][1]-ps[0][1])-(ps[2][0]-ps[0][0])*(ps[1][1]-ps[0][1]))/2;if(a<.015)continue;
  const p=[0,1,2].map(j=>(ps[0][j]+ps[1][j]+ps[2][j])/3),s=Math.hypot((p[0]-mid[0])/Math.max(w,1),(p[1]-mid[1])/Math.max(h,1))-.01*Math.min(a,10);
  if(s<score){score=s;best=p}
 }}
 return best;
}
const fallback147={"B1::wc":["중앙 화장실","A-102 B111 건축 모델 구역"],"B1::core":["중앙 코어·청소구역","A-102 코어 및 M309 청소 씽크 배수 접속점 참고"],"1F::core-wc":["중앙 화장실","A-103 건축 모델 구역"],"1F::cafe-wc":["북카페 화장실","A-103 건축 모델 구역"],"1F::cafe-service":["북카페 서비스 구역","A-103 건축 모델 후보"],"1F::gym-storage-a":["체육관 창고 106a","A-103 건축 모델 구역"],"1F::gym-storage-b":["체육관 창고 106b","A-103 건축 모델 구역"],"1F::service":["통신·방재 구역","A-103 103 건축 모델 구역"],"2F::wc":["화장실","A-104 건축 모델 구역"],"2F::storage":["창고","A-104 건축 모델 구역"],"4F::shower":["샤워실","A-106 건축 모델 구역"]};
for(const [key,objs] of fv){const fb=fallback147[key],r=P.roomEvidence[key]||(fb?{design:fb[0],sheet:fb[1]}:null);if(!r||!(r.current||r.design||r.field_reference_2025))continue;
 const o=objs.slice().sort((a,b)=>area(b)-area(a))[0],base=pointInFloor(o);if(!base)continue;
 const current=!!r.fieldPage143,field=current?r.current:r.current||r.field_reference_2025||'',name=field||r.design;
 if(!name)continue;
 // Use a known HVAC field room marker where the room slab represents a compound area, if within its XY bounds.
 const b=o.box,mark=P.groups['HVAC_'+o.floor]?getGroup('HVAC_'+o.floor).find(x=>x.rk===key&&['hvac-indoor','hvac-duct'].includes(x.layer)):null;
 if(mark){const x=(mark.box[0]+mark.box[3])/2,y=(mark.box[1]+mark.box[4])/2;if(x>b[0]&&x<b[3]&&y>b[1]&&y<b[4]){base[0]=x;base[1]=y}}
 registry.set(key,{key,o,base,name,field,current,design:r.design||'',source:current?'2026.12.23 피난대피도 '+r.fieldPage143+'쪽':r.sheet||'CAD',status:current?'현장 명칭':'기존 도면 참고'});
}
const sort=(a,b)=>floors.indexOf(a.o.floor)-floors.indexOf(b.o.floor)||Number(b.current)-Number(a.current)||a.name.localeCompare(b.name,'ko');
const entries=[...registry.values()].sort(sort);let lastScope='',chosen='',shownCount=0;
function inScope(r){return ['FULL','CORE'].includes(scope)||scope===r.o.floor||scope==='WOOD'&&r.key==='3F::roof-activity'}
function populate(){const prev=choose.value;choose.replaceChildren();opt(choose,'','공간 선택');const query=q.value.trim().toLowerCase();
 const es=entries.filter(r=>(query||inScope(r))&&(!query||[r.name,r.design,r.key,floorText[r.o.floor]].join(' ').toLowerCase().includes(query)));
 for(const r of es)opt(choose,r.key,floorText[r.o.floor]+' · '+r.name+(r.current?'':' (도면)'));
 if(es.some(r=>r.key===prev))choose.value=prev;else if(query&&es.length===1)choose.value=es[0].key;
 go.disabled=!choose.value;lastScope=scope;
}
function selection(){go.disabled=!choose.value;const r=registry.get(choose.value);detail.textContent=r?floorText[r.o.floor]+' · '+r.name+' · '+r.status+' · '+r.source+(r.design&&r.design!==r.name?' / 설계명: '+r.design:''):''}
function focus(){const r=registry.get(choose.value);if(!r)return;chosen=r.key;if(scope!==r.o.floor&&!(scope==='WOOD'&&r.key==='3F::roof-activity')){const b=[...$('floors').children].find(b=>b.value===r.o.floor);if(b)b.click();else setScope(r.o.floor)}
 if(mode.value==='off')mode.value='auto';
 target=[r.base[0],r.base[1],r.base[2]+1+offset(r.o)];span=Math.max(11,Math.min(36,Math.hypot(r.o.box[3]-r.o.box[0],r.o.box[4]-r.o.box[1])+3));zoom=1;
 populate();choose.value=r.key;selection();draw();window.dispatchEvent(new CustomEvent('eco:room-selected',{detail:r.key}));
}
function render(a){
 if(lastScope!==scope){if(chosen){const c=registry.get(chosen);if(c&&scope!==c.o.floor&&!(scope==='WOOD'&&chosen==='3F::roof-activity')){chosen='';window.dispatchEvent(new CustomEvent('eco:room-selected',{detail:''}))}}populate();selection()}
 const m=mode.value,single=floors.includes(scope)||scope==='WOOD',show=m!=='off'&&(m!=='auto'||single||(scope==='CORE'&&explosion>=2));
 const candidates=entries.filter(r=>inScope(r)&&(m!=='field'||r.current));
 overlay.replaceChildren();shownCount=0;
 if(show&&(ready||planReady)&&a.w>50&&a.h>50&&!isolated){
  const occupied=[],tag=$('objectTag86');if(tag&&!tag.hidden){const br=tag.getBoundingClientRect(),sc=$('scene').getBoundingClientRect();occupied.push([br.left-sc.left,br.top-sc.top,br.right-sc.left,br.bottom-sc.top])}
  const mobile=a.w<550,arr=candidates.map(r=>{const p=[r.base[0],r.base[1],r.base[2]+offset(r.o)+.68];return {r,p,screen:project86(p,a)}}).filter(x=>clip86(x.p)&&inside86(x.screen,a));
  arr.sort((x,y)=>Number(y.r.key===chosen)-Number(x.r.key===chosen)||Number(y.r.current)-Number(x.r.current)||y.screen.z-x.screen.z||area(y.r.o)-area(x.r.o));
  const limit=single?(mobile?15:27):(mobile?12:30);
  for(const {r,screen:p} of arr){if(shownCount>=limit)break;const t=make('span',(single?'':floorText[r.o.floor]+' · ')+r.name,'r143label'+(!r.current?' r143cad':'')+(chosen===r.key?' r143chosen':''));
   t.title=r.name+' · '+r.source+' · 선택하여 공간별 설비 보기';t.setAttribute('role','button');t.tabIndex=0;t.setAttribute('aria-label',r.name+' 공간·설비 보기');t.addEventListener('pointerdown',e=>e.stopPropagation());t.onclick=e=>{e.stopPropagation();window.eco143.focus(r.key)};t.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();window.eco143.focus(r.key)}};t.style.left=p.x+'px';t.style.top=p.y+'px';overlay.append(t);
   const w=t.offsetWidth,h=t.offsetHeight,bb=[p.x-w/2-3,p.y-h/2-3,p.x+w/2+3,p.y+h/2+3];
   if(bb[0]<2||bb[1]<2||bb[2]>a.w-2||bb[3]>a.h-2||occupied.some(b=>bb[0]<b[2]&&bb[2]>b[0]&&bb[1]<b[3]&&bb[3]>b[1])){t.remove();continue}
   occupied.push(bb);shownCount++;
  }
 }
 status.textContent=(show?'공간명 '+shownCount+' / '+candidates.length+'개 표시 · 공간명을 누르면 설비 보기 · 겹친 명칭은 확대하거나 검색':'전체 건물 자동 숨김 · 층 선택 또는 표시 모드 변경')+' · 파란 글자: 현장명 / 회색: 도면 참고';
 if(m==='off')status.textContent='공간명 숨김 · 기존 설비·객체 표시 유지';
}
choose.onchange=selection;q.oninput=()=>{populate();selection()};q.onkeydown=e=>{if(e.key==='Enter'&&!go.disabled)focus()};go.onclick=focus;mode.onchange=()=>draw();
const orig=renderLabels86;renderLabels86=function(a){orig(a);render(a)};
window.eco143={rooms:()=>entries.map(r=>({key:r.key,name:r.name,source:r.source,field:r.current,point:r.base,design:r.design,floor:r.o.floor})),focus:key=>{const r=registry.get(key);if(!r)return false;q.value=r.name;populate();choose.value=key;selection();focus();$('scene').scrollIntoView({block:'center'});return true},selected:()=>chosen,visible:()=>shownCount};
populate();selection();draw();
})();
