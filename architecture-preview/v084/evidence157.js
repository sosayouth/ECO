(()=>{'use strict';
const M=window.eco142,V=window.eco140,R=window.eco87;if(!M||!V||!R)return;
const fs=['B1','1F','2F','3F','4F'],fn={B1:'지하1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층',RF:'옥상·옥탑'};
const all=R.getIndex().map(x=>x.o),cards=M.catalog(),by=new Map(cards.map(c=>[c.id,c]));
const get=(layer,src)=>all.filter(o=>o.layer===layer&&String(o.src).startsWith(src));
const erv=get('cad-erv-unit','M21'),lights=get('el-light-symbol','E701'),outlets=get('el-outlet-symbol','E801'),ground=get('el-ground','E901');
const lamp=[
 ['FA','FL2/28W RACE WAY',32,277],['FB','FL2/28W P.P',26,278],['FC','FL2/28W 형광직부',18,279,'FC(B)와 동일 여부 미확정'],['LA','LED45W 매입 직사각',294,280,'설계 40W'],['LB','LED45W 매입 정사각',61,281,'설계 40W'],['LD','LED20W DL',386,282],['LE','LED10W DL',30,283,'설계 11W'],['LF','LED12W 직부',24,284],['LG','LED150W 팬던트',20,285,'기존 도면 카드 160W 투광등'],['DA','EL1/20W DL',63,286,'설계 LED15W'],['EA','EL1/20W 벽부',29,287],['EB','EL1/20W 주물벽부',4,288,'계약 항목만 확인'],['EC','EL1/20W 직부',17,289],['ED','MH1/100W RAMP',5,290],['EF','EL1/20W 망벽부',3,291,'설계 LED12W'],['OL','LED1/60W 옥외',8,17]
];
const panels=['L-B1','L-B1-A','L-1','L-1-A','L-2','L-DK','L-3','L-4','LE-B1','L-CH','L-E','P-A','P-ELEV','P-GH','L-O'];
const mechanical=[
 ['전열교환기','24대','M210~214 CAD 기호 '+erv.length+'개 · 형식별 확정 연결과 미확정 구분',['ERV-101','ERV-102','ERV-103','ERV-104'],'3D 전열교환기'],
 ['GHP','46대','시운전 범위(실내·실외) 미기재 · 실외기 9대와 직접 비교하지 않음',[]],
 ['공조기','1대','기존 AHU-101 참조(본체·명칭의 복수 객체)', ['AHU-101']],
 ['복사냉난방 / 수처리','각 1식','시운전 결과 · 개별 장비 수량 미기재',[]],
 ['급수 저수조','171톤 1조','T-101 설계 총 94.5톤 / 유효 74톤 · 범위 및 현장 대조 필요',['T-101']],
 ['우수 저류조','300톤 1조','V-301/V-302 간 용량 배분·실제 형상 확정 전',['V-301','V-302']],
 ['급수 가압펌프','1조','P-101 설계 3대 · 세트/대 단위 구별',['P-101']],
 ['기계실 배수펌프','250 LPM × 13 m × 2.2 kW, 2대','P-102 설계 150 LPM × 11 m × 0.95 kW · 대응 확인 필요',['P-102']],
 ['주차장·PIT 배수펌프','150 LPM × 12 m × 0.95 kW, 4대','P-103 설계 사양과 일부 일치 · P-104/105 별도 확인',['P-103','P-104','P-105']],
 ['기계실 급기팬','8,000 CMH × 20 mmAQ × 2.2 kW, 2대','시운전 보고 수치 · 개별 연결 미확인',[]],
 ['기계실 배기팬','3,500 CMH × 20 mmAQ × 2.2 kW, 2대','SF/EF-102 설계 전기실 0.75 kW · 동일 설비 단정 불가',['SF-102','EF-102']],
 ['화장실 시로코팬','4,700 CMH × 30 mmAQ × 1.5 kW, 1대','EF-104 설계 사양 참조',['EF-104']],
 ['벽부팬','500 CMH × 3 mmAQ × 0.04 kW 등, 11대','EF-106 설계 참조 · 개별 대응 미확인',['EF-106']],
 ['전기온수기','240 L 등 14대','EHW-101(30 L) / 102(500 L)와 별개 범위 검토',['EHW-101','EHW-102']]
];
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,cb)=>{const x=e('button',s);x.type='button';x.onclick=cb;return x};
const show=(os,f,name,d)=>V.showRefs(os.filter(o=>o.floor===f).map(o=>o.id),f,name,d,'design');
const notes=new Map(),add=(id,s)=>notes.set(id,[...(notes.get(id)||[]),s]);
for(const [id,s,q,row,why] of lamp){const key=id==='FC'?'LIGHT-FC-B':'LIGHT-'+id;add(key,'전기 계약내역서 내역서 '+row+'행: '+id+' '+s+' '+q+' SET'+(why?' · '+why:'')+' · 실제 설치·CAD 형식 대응 미확정');}add('LIGHT-LC','계약내역서 해당 형식의 별도 행 미확인 · 설계 자료 유지');
panels.forEach((id,i)=>add('PANEL-'+id,'전기 계약내역서 '+(117+i)+'행: '+id+' 1면 · 도면 참조 수와 설치 수량 별도'));
['E','F','G'].forEach((id,i)=>add('MCC-'+id,'전기 계약내역서 '+(660+i)+'행: MCC-'+id+' 1면'));
add('GEN-E201','전기 계약내역서 58행: 디젤발전기 200kW 1대 · 설계와 일치');
for(const [n,q,s,ids] of mechanical)for(const id of ids)add(id,'2017 기계설비 시운전 결과보고서 5쪽: '+n+' '+q+' · '+s);
const linkedErv=new Set(['ERV-101','ERV-102','ERV-103','ERV-104'].flatMap(id=>(by.get(id)?.refs||[]).map(r=>r.id)).filter(id=>erv.some(o=>o.id===id)));
const floorButtons=(os,name,d)=>{const row=e('div');row.style.cssText='display:flex;flex-wrap:wrap;gap:4px;margin:5px 0';for(const f of fs){const n=os.filter(o=>o.floor===f).length;if(n)row.append(b(fn[f]+' '+n+'개',()=>show(os,f,name,d)))}return row};
const cardButtons=(ids)=>{const row=e('div');row.style.cssText='display:flex;flex-wrap:wrap;gap:4px';for(const id of ids)if(by.has(id))row.append(b(by.get(id).name,()=>M.preview(id)));return row};
const sum=(a)=>a.reduce((s,x)=>s+x[2],0);
window.eco157={summary:()=>({erv:erv.length,ervLinked:linkedErv.size,lamps:sum(lamp.filter(x=>x[0]!=='OL')),outdoor:8,lightCAD:lights.length,outlet:240,outletCAD:outlets.length,panels:panels.length,panelDirect:panels.filter(x=>by.get('PANEL-'+x)?.refs.length).length,ground:ground.length}),notes:id=>notes.get(id)||[]};
const audit=document.getElementById('lineReview151');
if(audit){
 const fold=e('details');fold.id='evidence157';fold.append(e('summary','계약·시운전 설비 수량 대조'),e('p','2017 기계설비 시운전 결과보고서 5쪽 / 전기공사 계약내역서 내역서 행 기준. 설치 확정 수량이 아닌 자료별 비교입니다.'));
 const choose=e('select');choose.setAttribute('aria-label','대조 자료 선택');for(const [v,n] of [['mech','기계 시운전'],['elec','전기 주요설비'],['lamp','조명·전열']]){const opt=e('option',n);opt.value=v;choose.append(opt)}const content=e('div');fold.append(choose,content);
 const table=(headers,rows)=>{const wrap=e('div');wrap.style.cssText='overflow-x:auto;margin:8px 0';const t=e('table');t.style.cssText='border-collapse:collapse;width:100%;font-size:12px;min-width:450px';for(const [i,r] of [headers,...rows].entries()){const tr=e('tr');for(const v of r){const cell=e(i?'td':'th');cell.style.cssText='text-align:left;padding:7px;border-bottom:1px solid #dce4ea;vertical-align:top'+(i?'':';background:#e8eef4');if(typeof v==='string')cell.textContent=v;else cell.append(v);tr.append(cell)}t.append(tr)}wrap.append(t);return wrap};
 const render=()=>{content.replaceChildren();
 if(choose.value==='mech'){
 content.append(e('h4','전열교환기 CAD 위치 대조'),e('p','시운전 24대 / CAD '+erv.length+'개 · 설계 세부 형식 참조 '+linkedErv.size+'개 · 세부 형식 미연결 '+(erv.length-linkedErv.size)+'개. 기존 표시 범위 유지, 형상은 구분용입니다.'),floorButtons(erv,'전열교환기 CAD 참조','mech'));
 content.append(table(['설비','시운전 수량·사양','설계 비교 및 관리카드'],mechanical.map(([n,q,s,ids])=>{const x=e('div');x.append(e('p',s),cardButtons(ids));return[n,q,x]})));
 }else if(choose.value==='elec'){
 const sel=e('select');sel.setAttribute('aria-label','분전반 선택');for(const id of panels){const o=e('option',id+(by.get('PANEL-'+id)?.refs.length?'':' · 위치 미연결'));o.value=id;sel.append(o)}
 const row=e('div');row.append(sel,b('관리카드 열기',()=>M.preview('PANEL-'+sel.value)));
 content.append(table(['설비','계약 수량','도면 연결'],[['분전반','15면 (117~131행)',row],['MCC','3면 (660~662행)',cardButtons(['MCC-E','MCC-F','MCC-G'])],['수배전반 CS-1~5','5면 (59~63행)','개별 3D 위치 미연결'],['비상발전기','200 kW 1대 (58행)',cardButtons(['GEN-E201'])],['피뢰침','3m 7식 / 5m 1식 (447~448행)','피뢰침 개별 좌표 미연결'],['접지봉','18개 (434행)','18Φ × 500 mm'],['접지단자함','8개 (444행)','SUS 5 CCT'],['서지 방전 접지모듈','6개 (449행)','위치 미연결']]),e('p','분전반 15면 중 직접 CAD 참조 '+panels.filter(x=>by.get('PANEL-'+x)?.refs.length).length+'종 · 개별 참조 수와 실제 수량은 별도. E901 관련 접지선 '+ground.length+'개는 피뢰침 위치가 아닙니다.'),floorButtons(ground,'E901 접지 관련 선형 (피뢰침 위치 아님)','elec'));
 }else{
 content.append(e('p','실내 조명 계약 '+sum(lamp.filter(x=>x[0]!=='OL'))+' SET / E701 CAD 기호 '+lights.length+'개. 옥외 OL 8 SET 별도. 형식별 CAD 블록 대응과 집계 범위 미확정으로 차이를 누락으로 단정하지 않습니다.'),floorButtons(lights,'E701 조명 CAD 기호','elec'),table(['형식','계약 사양','SET','행 / 비교'],lamp.map(([id,s,q,r,n])=>[id,s,String(q),r+'행'+(n?' · '+n:'')])),e('p','전열 콘센트 계약 240개(84+3+98+44+11, 336~340행) / E801 CAD 기호 '+outlets.length+'개. 조명공사 구간 7개(273행)는 중복 범위 검토 전 별도. P-09/P-10과 콘센트 상세 유형의 대응 미확정.'),floorButtons(outlets,'E801 전열 CAD 기호','elec'));
 }
 };choose.onchange=render;render();audit.append(fold);
}
if(window.eco153){const prev=window.eco153.searchNote,panel=window.eco153.panel;window.eco153.searchNote=id=>[prev?.(id),...(notes.get(id)||[])].filter(Boolean).join(' · ');if(panel)window.eco153.panel=function(id,opt){const host=panel(id,opt);if(notes.has(id)){host.append(e('h4','계약·시운전 자료 대조'));for(const n of notes.get(id))host.append(e('p',n))}return host}}
const anchor=document.querySelector('.m144links');if(anchor&&typeof updateInspect86==='function'){const box=e('div');box.id='evidence157Inspect';anchor.after(box);let last;const prev=updateInspect86;updateInspect86=function(){prev();if(last===selected)return;last=selected;box.replaceChildren();const o=erv.find(x=>x.id===selected);if(o){box.append(e('strong','전열교환기 시운전 자료 대조'),e('p','시운전 결과 총 24대 · CAD 분류 '+o.review+' · '+(linkedErv.has(o.id)?'설계 형식 참조 연결':'세부 형식 미연결')+' · 형상·포트 방향은 실측 아님'),b('같은 층 전열교환기 보기',()=>show(erv,o.floor,'전열교환기 CAD 참조','mech')))}}}
})();
