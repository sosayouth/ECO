(()=>{'use strict';
// Index projected CAD device points against actual room slab triangles. No coordinate movement or installed-type inference.
const roomAPI=window.eco143,model=window.eco142,viewer=window.eco87,T=window.ecoTax140;
if(!roomAPI||!model||!viewer||!T)return;
const rooms=roomAPI.rooms(),byRoom=new Map(rooms.map(r=>[r.key,r])),index=viewer.getIndex(),byId=new Map(index.map(r=>[r.id,r.o]));
const floorTriangles=new Map(),links=new Map(),roomObjects=new Map(),ambiguous=new Set(),outside=new Set();
const allowed=new Set(['cad-hvac-unit','cad-hvac-outdoor','cad-erv-unit','el-light-symbol','el-outlet-symbol','fs-spr-up','fs-spr-down','fs-spr-combined','fs-heat-diff','fs-heat-fixed','fs-smoke','fs-hydrant','fs-exit','fs-extinguisher','cad-water-fixture','cad-water-fixture-unmatched']);
const eligible=o=>allowed.has(o.layer)||/^equip-|^hvac-(indoor|duct|outdoor)$/.test(o.layer)||/^W19-/.test(o.id);
for(const {o} of index){if(o.layer!=='floor'||!byRoom.has(o.rk)||o.group!==o.floor)continue;
 const tr=[];for(const [po,,io,ic] of o.parts||[])for(let i=io;i<io+ic;i+=3){const p=[0,1,2].map(j=>{const k=po+3*o.ind[i+j];return [o.v[k],o.v[k+1],o.v[k+2]]});if(!p.every(a=>a.every(Number.isFinite)&&Math.abs(a[2]-o.box[5])<.045))continue;
 const area=Math.abs((p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[1][1]-p[0][1])*(p[2][0]-p[0][0]));if(area>.00001)tr.push(p)}
 if(tr.length){if(!floorTriangles.has(o.floor))floorTriangles.set(o.floor,[]);floorTriangles.get(o.floor).push({key:o.rk,box:o.box,tr})}
}
function inTri(x,y,t){const cross=(a,b)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]),a=cross(t[0],t[1]),b=cross(t[1],t[2]),c=cross(t[2],t[0]);return (a>=-1e-7&&b>=-1e-7&&c>=-1e-7)||(a<=1e-7&&b<=1e-7&&c<=1e-7)}
const locate=(x,y,f)=>[...new Set((floorTriangles.get(f)||[]).filter(z=>x>=z.box[0]&&x<=z.box[3]&&y>=z.box[1]&&y<=z.box[4]&&z.tr.some(t=>inTri(x,y,t))).map(z=>z.key))];
for(const {o} of index){if(!eligible(o)||!o.box||!floorTriangles.has(o.floor))continue;
 const x=(o.box[0]+o.box[3])/2,y=(o.box[1]+o.box[4])/2,keys=locate(x,y,o.floor);
 if(keys.length!==1){(keys.length?ambiguous:outside).add(o.id);continue}const key=keys[0];links.set(o.id,key);if(!roomObjects.has(key))roomObjects.set(key,[]);roomObjects.get(key).push(o.id);
}
// Separate linear CAD reference groups: only a unique common room at all nine XY samples.
const lineLayers=new Set(['cad-water-sewer','cad-water-drain','cad-water-vent','cad-water-reuse','cad-water-unknown-a','cad-water-unknown-b','fs-spr-pipe','fs-spr-fitting','fs-hydrant-pipe','cad-duct-supply','cad-duct-exhaust','cad-duct-return','cad-rad-pipe','cad-rad-riser','cad-rad-ceiling-pipe','el-tray','el-ground']);
const lineLinks=new Map(),lineRooms=new Map(),lineCross=new Map(),lineCrossRooms=new Map(),lineUnlocated=new Set();let lineTotal=0;
for(const {o} of index){if(!lineLayers.has(o.layer)||!o.box||!floorTriangles.has(o.floor))continue;lineTotal++;const b=o.box,keys=[];
 for(const a of [0,.5,1])for(const c of [0,.5,1])keys.push(locate(b[0]+a*(b[3]-b[0]),b[1]+c*(b[4]-b[1]),o.floor));
 if(keys.some(k=>k.length!==1||k[0]!==keys[0][0])){const hit=[...new Set(keys.flat())];if(!hit.length){lineUnlocated.add(o.id);continue}lineCross.set(o.id,hit);for(const k of hit){if(!lineCrossRooms.has(k))lineCrossRooms.set(k,[]);lineCrossRooms.get(k).push(o.id)}continue}const k=keys[0][0];lineLinks.set(o.id,k);if(!lineRooms.has(k))lineRooms.set(k,[]);lineRooms.get(k).push(o.id);
}
function lineGroups(key,cross=false){const gs=new Map();for(const id of (cross?lineCrossRooms:lineRooms).get(key)||[]){const o=byId.get(id),c=T.object(o),k=o.layer;if(!gs.has(k))gs.set(k,{d:c.d,label:(typeof labels!=='undefined'&&labels[k])||k,ids:[]});gs.get(k).ids.push(id)}return [...gs.values()]}
// Visual refinement only for existing generic mechanical CAD symbols; mesh dimensions exactly use original glyph bounds.
let upgraded=0;
for(const {o} of index){if(!['cad-hvac-unit','cad-hvac-outdoor'].includes(o.layer))continue;
 const b=o.box.slice(),w=b[3]-b[0],d=b[4]-b[1],h=b[5]-b[2];if(!(w>0&&d>0&&h>0))continue;
 const v=[],ind=[],parts=[],add=(x0,y0,z0,x1,y1,z1,c)=>{const po=v.length,io=ind.length;v.push(x0,y0,z0,x1,y0,z0,x1,y1,z0,x0,y1,z0,x0,y0,z1,x1,y0,z1,x1,y1,z1,x0,y1,z1);ind.push(0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7);parts.push([po,8,io,36,c])};
 const outdoor=o.layer==='cad-hvac-outdoor',c=outdoor?[.77,.51,.22]:[.12,.53,.66];add(b[0],b[1],b[2],b[3],b[4],b[5],c);
 // inset contrasting symbol face, not a manufacturer-specific panel or cassette type.
 add(b[0]+w*.15,b[1]+d*.15,b[2],b[3]-w*.15,b[4]-d*.15,b[2]+h*.07,[.70,.86,.87]);
 o.original148={v:o.v,ind:o.ind,parts:o.parts};Object.assign(o,{v:new Float32Array(v),ind:new Uint16Array(ind),parts,shape148:true});o.reviewAction=[o.reviewAction,'CAD 기호의 기존 좌표·높이 범위를 유지한 입체 표식. 1·2·4WAY/덕트 및 제품 외형·실물 수량은 미확정.'].filter(Boolean).join(' / ');upgraded++;
}
const topicNames={hvac:'냉난방',vent:'공조·환기',lighting:'조명',outlet:'콘센트·전열',spr:'스프링클러',alarm:'감지·경보',hydrant:'소화전',evac:'피난',water:'급수·위생',drain:'배수',power:'전력'},names={mech:'기계',elec:'전기',fire:'소방'};
function groups(key){const out=new Map();for(const id of roomObjects.get(key)||[]){const o=byId.get(id),c=T.object(o),d=c.d;if(!names[d])continue;const k=d+'::'+c.t;if(!out.has(k))out.set(k,{d,t:c.t,label:topicNames[c.t]||T.label(d,c.t)||names[d],ids:[]});out.get(k).ids.push(id)}return [...out.values()].sort((a,b)=>Object.keys(names).indexOf(a.d)-Object.keys(names).indexOf(b.d)||a.label.localeCompare(b.label,'ko'))}
window.eco148={groups,roomFor:id=>links.get(id),lineRoomFor:id=>lineLinks.get(id),lineCrossFor:id=>lineCross.get(id)||[],lineGroups,counts:()=>({linked:links.size,ambiguous:ambiguous.size,outside:outside.size,rooms:roomObjects.size,upgraded,lineTotal,lineLinked:lineLinks.size,lineUnmatched:lineTotal-lineLinks.size,lineCross:lineCross.size,lineUnlocated:lineUnlocated.size}),lookup:(x,y,f)=>locate(x,y,f),byId:id=>byId.get(id),rooms:()=>rooms};
if(typeof document==='undefined')return;
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
const panel=document.getElementById('roomBar143'),inspect=document.querySelector('.m144links');if(!panel)return;
const box=e('section');box.id='roomCad148';const css=e('style');css.textContent='#roomCad148{border:1px solid #cddae6;border-radius:8px;padding:7px 9px;margin:4px 0;background:#fff}#roomCad148 h4{margin:0 0 6px;font-size:14px}#roomCad148 p{font-size:12px;margin:4px 0;color:#526b80}#roomCad148 .r148buttons{display:flex;flex-wrap:wrap;gap:5px}#roomCad148 button{min-height:36px;font-size:12px;padding:5px 8px;text-align:left;border-left:4px solid var(--disc,#64748b)}#roomCad148[hidden]{display:none}#roomCad148 details{margin:5px 0}#roomCad148 summary{font-size:12px;cursor:pointer;color:#365777}#roomCad148 .r148header{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}#roomCad148 .r148header p{margin:0}';document.head.append(css);panel.after(box);
const palette={mech:'#187c87',elec:'#a96c07',fire:'#c12e3d'};
function render(key){box.replaceChildren();if(!byRoom.has(key)){box.hidden=true;return}box.hidden=false;const gs=groups(key),cnt=gs.reduce((n,g)=>n+g.ids.length,0);const header=e('div');header.className='r148header';header.append(e('h4',byRoom.get(key).name+' · 공간 내 도면 기호'),e('p',cnt+'개 표시 요소 · XY 투영 기준, 실제 설치·수량 미확정'));box.append(header);
 if(!cnt)box.append(e('p','공간 경계와 유일하게 대응하는 기호가 없습니다.'));
 const major=e('div');major.className='r148buttons';const show=(ids,caption,d)=>window.eco140.showRefs(ids,byRoom.get(key).floor,byRoom.get(key).name+' · '+caption,d,'design');if(cnt)major.append(b('전체 공종 '+cnt,()=>show(gs.flatMap(g=>g.ids),'전체 설비','all')));for(const d of Object.keys(names)){const ids=gs.filter(g=>g.d===d).flatMap(g=>g.ids);if(!ids.length)continue;const z=b(names[d]+' '+ids.length,()=>show(ids,names[d],d));z.style.setProperty('--disc',palette[d]);major.append(z)}box.append(major);const detail=e('details');detail.append(e('summary','공종별 세부 기호'));const wrap=e('div');wrap.className='r148buttons';for(const g of gs){const z=b(names[g.d]+' · '+g.label+' '+g.ids.length,()=>window.eco140.showRefs(g.ids,byRoom.get(key).floor,byRoom.get(key).name+' · '+g.label,g.d,'design'));z.style.setProperty('--disc',palette[g.d]);wrap.append(z)}detail.append(wrap);if(cnt)box.append(detail);
 const ls=lineGroups(key),lc=ls.reduce((s,g)=>s+g.ids.length,0);if(lc){const lf=e('details');lf.append(e('summary','배관·덕트·트레이 '+lc+'개 도면 요소'),e('p','XY 외곽의 9점 샘플이 같은 공간에 속하는 선형만 표시합니다. 실제 설치·연결 관계를 확정하지 않습니다.'));const lw=e('div');lw.className='r148buttons';for(const g of ls){const z=b(g.label+' '+g.ids.length,()=>show(g.ids,g.label,g.d));z.style.setProperty('--disc',palette[g.d]||'#64748b');lw.append(z)}lf.append(lw);box.append(lf)}
 const cs=lineGroups(key,true),cc=cs.reduce((s,g)=>s+g.ids.length,0);if(cc){const cf=e('details');cf.append(e('summary','경계·공용 통과 후보 '+cc+'개'),e('p','XY 범위 샘플이 공간 경계 일부에 닿습니다. 여러 공간에 중복 표시될 수 있으며 실제 통과·배관 연결은 미확정.'));const cw=e('div');cw.className='r148buttons';for(const g of cs){const z=b(g.label+' '+g.ids.length,()=>window.eco140.showRefs(g.ids,byRoom.get(key).floor,byRoom.get(key).name+' · 경계 후보 '+g.label,g.d,'candidate'));z.style.setProperty('--disc',palette[g.d]||'#64748b');cw.append(z)}cf.append(cw);box.append(cf)}


}
render(roomAPI.selected());window.addEventListener('eco:room-selected',ev=>render(ev.detail));
// Object selection exposes the projected room separately from confirmed field room names.
if(inspect){let last='';const extra=e('div');extra.id='roomLink148';inspect.after(extra);const old=updateInspect86;updateInspect86=function(){old();if(last===selected)return;last=selected;extra.replaceChildren();const key=links.get(selected)||lineLinks.get(selected);if(!key){const cs=lineCross.get(selected)||[];if(cs.length){extra.append(e('p','XY 경계 대조 후보 · 실제 통과 여부 미확정'));for(const k of cs)extra.append(b(byRoom.get(k).name,()=>roomAPI.focus(k)))}return;}extra.append(e('p','도면 XY 대응 공간: '+byRoom.get(key).name+' (설치 공간 확정 아님)'),b('공간·연계 설비 보기',()=>roomAPI.focus(key)))}} 
if(typeof rebuild==='function')rebuild();
})();
