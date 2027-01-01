(()=>{'use strict';
const M=window.eco142,V=window.eco140,viewer=window.eco87;if(!M||!V||!viewer)return;
const cards=M.catalog(),by=new Map(cards.map(c=>[c.id,c])),objects=viewer.getIndex().map(x=>({...x.o,id:x.id})),obj=new Map(objects.map(o=>[o.id,o]));
const notes={
'PANEL-P-ELEV':['E401 결선도-14','ELCB 4P 125AF / 60AT · 37kA. 승강기 계통 결선도 표기이며 외함 좌표 아님.','승강기 전원반 명판·전기실 배치도 대조'],
'CP-101':['M003 / M401~408','천장 복사 공급펌프 정격과 관련 복사패널 도면을 구분.','펌프 명판·기계실 배관 접속 위치'],
'FP-101':['M003 / M405 이후 바닥 복사 도면','바닥 회로 도면은 펌프 본체 좌표가 아님.','분배기·펌프 명판 및 배관 접속'],
'DP-101':['M003 / M404','제습 회로 공급펌프. 제습 덕트 도면은 펌프 본체 좌표가 아님.','펌프 명판 및 냉수 공급·환수'],
'HPP-101':['M003 / 복사 냉난방 평면','히트펌프 공급 회로 설계 정격. 개별 펌프 연결 및 설치 높이 미확정.','히트펌프·펌프 명판 및 접속점'],
'DH-101':['M003 / M404 2층 복사 냉난방 제습덕트 평면도 내 장비일람표','DA2000 천장형 · 1대(설계) · 1,052 × 535 × 798 mm (L×H×D) · 114 kg · 242.7 L/day · 2,000 CMH · 200 Pa · 3,500 W · 냉수 2,250 L/h · 1/220/60. 2층 제습덕트의 개별 장치 설치점은 미확정.','천장 점검구·장비 명판·실제 설치점'],
'OAC-4':['M003 장비일람표','T-W0600P2SJ · 4WAY · 냉방 6,000 W / 난방 7,200 W. 개별 설치점 미확정.','현장 실내기·실외기 관리번호 및 명판'],
'CTRL-DDC-2':['M701~716 / M201','공조실 관제반 규격 A. 공조실 및 AHU 참고와 본체 설치 좌표는 별개.','공조실 벽면·관제반 명판'],
'CTRL-FP-OA':['M701~716','옥외 현장반 규격 C · 백엽상 관련. 외함·배치 위치 미확정.','옥외 현장반·백엽상 현장 위치'],
'CTRL-CCMS':['M701~716 중앙감시반 상세도','냉난방·환기·급배수·빗물 관제 대상. 중앙감시반 상세도는 설치 평면 아님.','방재실·중앙감시반 명판 및 실제 관제 대상'],
'CTRL-THO':['M701~716','외기 온습도 검출기 일람표.','옥외 센서·제어반 입출력 대조'],
'CTRL-HD':['M701~716','덕트용 습도 검출기 일람표.','덕트 센서 삽입점 및 제어도 대조'],
'CTRL-TD':['M701~716','덕트용 온도 검출기 일람표.','덕트 센서 삽입점 및 제어도 대조'],
'CTRL-MD':['M701~716','직결형 댐퍼조작기 일람표.','댐퍼별 액추에이터 및 제어도 대조'],
'CTRL-SD':['M701~716','덕트용 연감지기 일람표. 소방 감지기 위치와 자동 동일시하지 않음.','덕트 감지기 설치·연동 기록'],
'CTRL-DPS':['M701~716','덕트용 차압 스위치 일람표.','센서·차압 취출점 및 제어도 대조'],
'CTRL-FS':['M701~716','액체유동스위치 일람표. 원문 괄호 환산 표기는 추가 대조.','배관 장착점·명판·단위 확인'],
'HEAT-HCP-01':['M601 지하1층 동파방지 열선 평면도','HCP-01 2.5 kW · 1Φ2W 220V · 30A. P1·P2 회로 표기 확인. Thermostat KIT #1 1 kW는 별도 표기. 건축 좌표 정합 미확정.','열선판넬 위치·P1/P2 실제 경로 및 시공 자료']
};
for(const id of ['P-101','T-101','CTRL-CWV'])notes[id]=['M301 위생배관 계통도 (축척 NONE)','시상수도 메타기함·CW·급수펌프 P101 표기. 계통도는 평면 좌표의 근거가 아님.','급수 인입·저수조·펌프 연결 실물 대조'];
for(const id of ['P-102','P-103','P-104','P-105'])notes[id]=['M301 위생배관 계통도 (축척 NONE) / M309~310','P102×2·P103×2·P104·P105 및 D/PD·S·V 표기. 개별 경로를 임의 연결하지 않음.','펌프별 배수 대상 및 관로 현장 대조'];
for(const id of ['RP-101A/B','RP-102A/B','RP-103A/B','RP-104','RT-101','V-301','V-302'])notes[id]=['M301 계통도 / M501 / A102','RD·R·초기우수배제장치·우수이용펌프 연결 표기. 계통상 개별 시공 경로와 장비 배치는 미확정.','우수저류·이용 설비 명판 및 연결 관로 확인'];
const defs=[
['ceiling','천장 복사 회로',['CP-101'],['cad-rad-panel','cad-rad-passive','cad-rad-ceiling-pipe'],[],'M401~408 복사 설계 범위'],
['floor','바닥 복사 회로',['FP-101'],['cad-rad-floor'],[],'바닥 복사 코일 도면'],
['dehumid','2층 제습 덕트',['DP-101','DH-101'],['cad-rad-dehumid'],[],'M404 제습덕트 설계 범위'],
['radiant','복사 냉온수 배관',['HPP-101','CTRL-FS'],['cad-rad-pipe','cad-rad-riser','cad-rad-riser-review152'],[],'관련 복사 배관 도면 · 개별 펌프 접속 미확정'],
['water','급수펌프·저수조 참고',['P-101','T-101','CTRL-CWV'],[],['P-101','T-101'],'M301 계통 명칭 및 기존 위치 참조'],
['drain','오수·배수 배관',['P-102','P-103','P-104','P-105'],['cad-water-sewer','cad-water-drain','cad-water-vent','cad-a102-sump'],[],'M309~310 배관 및 A102 집수정 도면'],
['rain','빗물 이용 설비 참고',['RP-101A/B','RP-102A/B','RP-103A/B','RP-104','RT-101','V-301','V-302'],['cad-rain-label','cad-water-reuse'],[],'우수 명칭·배관 후보 · 개별 연결 미확정'],
['ahu','공조기 위치 참고',['CTRL-DDC-2'],[],['AHU-101'],'공조 설계 참고 · 관제반 좌표 아님'],
['duct','공조·환기 덕트 설계 범위',['CTRL-HD','CTRL-TD','CTRL-MD','CTRL-SD','CTRL-DPS'],['cad-duct-supply','cad-duct-return','cad-duct-exhaust'],[],'관련 유형 도면 · 센서별 실제 접속 미확정']
];
const groups=defs.map(([key,name,assets,layers,linked,reason])=>{const refs=[...new Set([...objects.filter(o=>layers.includes(o.layer)).map(o=>o.id),...linked.flatMap(id=>(by.get(id)?.refs||[]).map(r=>r.id))])].filter(id=>obj.has(id));return {key,name,assets:assets.filter(id=>by.has(id)),refs,reason}}).filter(g=>g.refs.length);
const related=new Map();for(const g of groups)for(const id of g.refs){if(!related.has(id))related.set(id,[]);related.get(id).push(g)}
const floorNames={B1:'지하 1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층',RF:'옥상',SITE:'외부',WOOD:'우드아울LAB'};
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
function floorOf(id){return obj.get(id)?.floor}
function groupView(host,refs,caption,disc,kind,reason){
 refs=[...new Set(refs)].filter(id=>floorOf(id));if(!refs.length)return;
 const row=e('div');row.style.cssText='display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:6px 0';
 const pick=e('select');pick.setAttribute('aria-label',caption+' 층');const floors=[...new Set(refs.map(floorOf))];
 for(const f of floors){const q=e('option',(floorNames[f]||f)+' · '+refs.filter(id=>floorOf(id)===f).length+'개');q.value=f;pick.append(q)}
 const current=typeof scope==='string'?scope:V.context()?.scope;if(floors.includes(current))pick.value=current;
 row.append(pick,b('3D 도면 보기',()=>V.showRefs(refs.filter(id=>floorOf(id)===pick.value),pick.value,caption,disc,kind)));host.append(e('strong',caption),e('p',reason+' · 표시 요소 '+refs.length+'개(설치 수량 아님)'),row);
}
function showDirect(id){const c=by.get(id);if(!c?.refs.length)return false;const f=typeof scope==='string'?scope:V.context()?.scope;const r=c.refs.find(r=>r.floor===f)||c.refs[0];return V.showRefs(c.refs.filter(x=>x.floor===r.floor).map(x=>x.id),r.floor,c.name,c.d,c.groupKind||'design')}
function panel(id,opt={}){const c=by.get(id),p=e('section');p.className='eco153-evidence';p.style.cssText='border-top:1px solid #d9e2ea;padding-top:10px;margin-top:10px';if(!c)return p;
 if(opt.direct!==false){p.append(e('h4','3D 위치 및 도면 근거'));if(c.refs.length)groupView(p,c.refs.map(r=>r.id),'직접 3D 참조',c.d,c.groupKind||'design','도면·공간 참조 · 현장 실물 동일성 별도 확인');else p.append(e('p','직접 3D 참조 미등록 · 실제 배치 미확정'));}
 if(opt.candidates!==false&&c.candidates.length)groupView(p,c.candidates.map(r=>r.id),'CAD 유형·구역 후보',c.d,'candidate','개별 설비 위치 미확정');
 if(notes[id]){const [src,detail,check]=notes[id];p.append(e('h4','추가 도면 대조'),e('p',src),e('p',detail),e('p','확인 필요: '+check))}
 const match=groups.filter(g=>g.assets.includes(id));if(match.length){p.append(e('h4','관련 계통 도면'),e('p','개별 장비 연결·위치 확정과 구분합니다.'));for(const g of match)groupView(p,g.refs,g.name,'mech','design',g.reason)}
 return p;
}
window.eco153={searchNote:id=>(notes[id]||[]).join(' '),panel,hasDirect:id=>!!by.get(id)?.refs.length,hasBody:id=>by.get(id)?.status==='body',showDirect,summary:()=>({notes:Object.keys(notes).length,groups:groups.map(g=>({key:g.key,count:g.refs.length,cards:g.assets.length})),direct:cards.filter(c=>c.refs.length).length,cards:cards.length}),related:id=>(related.get(id)||[]).map(g=>({key:g.key,name:g.name,assets:g.assets}))};
const anchor=document.querySelector('.m144links');if(anchor&&typeof updateInspect86==='function'){
 const box=e('div');box.id='related153';anchor.after(box);let last;const prev=updateInspect86;updateInspect86=function(){prev();if(last===selected)return;last=selected;box.replaceChildren();const gs=related.get(selected);if(!gs?.length)return;const d=e('details');d.append(e('summary','관련 계통 관리카드 (장비 연결 미확정)'));for(const g of gs){d.append(e('p',g.name+' · '+g.reason));for(const id of g.assets){const c=by.get(id);d.append(b(c.name,()=>window.eco142.preview(id)))}}box.append(d)};
}
})();
