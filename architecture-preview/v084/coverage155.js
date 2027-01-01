(()=>{'use strict';
const model=window.eco142,view=window.eco140,reader=window.eco87,ann=window.eco154Annotations||[];if(!model||!view||!reader)return;
const objects=reader.getIndex().map(x=>x.o),by=new Map(objects.map(o=>[o.id,o])),cards=new Map(model.catalog().map(c=>[c.id,c]));
const floors=['B1','1F','2F','3F','4F','RF'],fn={'B1':'지하1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층',RF:'옥상·옥탑'};
const rows=[
 ['배수·오수·통기','mech',['cad-water-drain','cad-water-sewer','cad-water-vent','cad-water-drain-access154'],'M309 확대도에서 추출한 B1 일부. M302~308 평면도 제목은 확인했으나 M302 원본에서 설비 레이어를 추출하지 못해 상층 선형을 확보하지 못함.'],
 ['급수·급탕 미분류','mech',['cad-water-unknown-a','cad-water-unknown-b'],'M309 레이어 - / --. 급수·급탕으로 확정하지 않음. M301은 계통도(축척 NONE).'],
 ['우수·빗물 이용','mech',['cad-water-reuse','cad-rain-label'],'M309 우수이용 후보, A102 설계 명칭. 실제 연결과 상층 우수관은 미확정.'],
 ['냉매·응축수','mech',['cad-hvac-refrigerant','cad-hvac-drain'],'M102~106 원본 평면도 제목 확인; 기구별 연결·실제 높이 미확정.'],
 ['복사 냉난방','mech',['cad-rad-pipe','cad-rad-riser','cad-rad-dehumid','cad-rad-floor','cad-rad-ceiling-pipe','cad-rad-riser-review152'],'M401~407 설계 도면 일부. M408~412 추가 상세도에서 건축·공간 선형 외 추가 설비 좌표 미확보.'],
 ['공조·환기 덕트','mech',['cad-duct-supply','cad-duct-exhaust','cad-duct-return','cad-duct-roof-ea','cad-hall-exhaust','cad-hall-outside'],'기존 공조·환기 설계 평면을 기반으로 표시. 실제 덕트 접속·높이 미확정.'],
 ['냉난방 제어·통신','mech',['cad-hvac-control','cad-hvac-communication','cad-erv-control','cad-erv-communication'],'M107 계통도 및 M108~112 평면도 제목 확인. 제어 단자별 연결은 미확정.'],
 ['전력·트레이·접지','elec',['el-feeder','el-hvac-power','el-tray','el-ground'],'배선 일부 및 트레이·접지 도면. 전선 수량, 회로 종단은 미확정.'],
 ['조명·전열 배선','elec',['el-light-wire','el-outlet-wire'],'E701/E801 선형. 회로별 실제 연결 및 설치 경로 미확정.'],
 ['스프링클러','fire',['fs-spr-pipe','fs-spr-fitting','fs-spr-up','fs-spr-down','fs-spr-combined'],'MF005 지하층 선형·기호. 2017 준공도 MF006~009 지상층 범례에는 스프링클러 헤드 수량 미기재. 현재 설치 여부와는 별개.'],
 ['소화전·입상관','fire',['fs-hydrant-pipe','fs-hydrant','fs-riser-candidate131'],'수평 선형과 층간 위치 대조 후보를 함께 집계. 입상 연결은 미확정.'],
 ['소방 감지·피난 배선','fire',['fs-alarm-wire','fs-exit-wire','fs-visual-wire'],'소방 전기 평면 CAD 선형. 실제 회로 연결 및 증설 일치 여부 별도 확인.']
].map(([name,d,layers,note])=>({name,d,layers,note,refs:objects.filter(o=>layers.includes(o.layer))}));
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,fn)=>{const x=e('button',s);x.type='button';x.onclick=fn;return x};
const api=window.eco154={refCount:id=>cards.get(id)?.refs.length||0,searchNote:id=>window.eco153?.searchNote(id)||'',coverage:()=>rows.map(r=>({name:r.name,counts:Object.fromEntries(floors.map(f=>[f,r.refs.filter(o=>o.floor===f).length]))})),annotations:()=>ann.map(x=>({...x}))};
const review=document.getElementById('lineReview151');
if(review){
 const fold=e('details');fold.id='coverage154';fold.append(e('summary','층별 배관·배선 반영 현황'),e('p','숫자는 현재 모델에 표시되는 CAD 요소 수입니다. 미표시는 설비 부재가 아니라 해당 층·종류의 3D 자료 미확보 또는 미반영을 뜻합니다. 수치를 누르면 해당 범위만 표시됩니다.'));
 const sc=e('div');sc.style.cssText='overflow-x:auto;margin:8px 0';const table=e('table');table.style.cssText='border-collapse:collapse;width:100%;min-width:560px;font-size:12px;text-align:center';const head=e('tr');for(const t of ['도면 분류',...floors.map(f=>fn[f])]){const c=e('th',t);c.style.cssText='padding:6px;background:#e8eef4;white-space:nowrap';head.append(c)}table.append(head);
 const colors={mech:'#16758a',elec:'#a96c07',fire:'#b72b3a'};
 const message=e('p','도면 분류 또는 수치를 선택하면 확인 근거가 표시됩니다.');message.style.cssText='margin:5px 0;color:#405b75';
 for(const r of rows){const tr=e('tr'),name=e('th');name.style.cssText='text-align:left;border-bottom:1px solid #dce4ea;padding:5px;color:'+colors[r.d];name.append(b(r.name,()=>{message.textContent=r.name+' · '+r.note}));tr.append(name);for(const f of floors){const refs=r.refs.filter(o=>o.floor===f),td=e('td');td.style.cssText='border-bottom:1px solid #dce4ea;padding:4px;white-space:nowrap';if(refs.length){const u=b(String(refs.length),()=>{message.textContent=r.name+' · '+r.note;view.showRefs(refs.map(o=>o.id),f,r.name,r.d,/미분류|우수|입상관/.test(r.name)?'candidate':'design')});u.setAttribute('aria-label',r.name+' '+fn[f]+' '+refs.length+'개 도면 보기');u.style.cssText='min-width:38px;font-weight:650;color:'+colors[r.d];td.append(u)}else{const u=b('—',()=>{message.textContent=fn[f]+' · '+r.name+' 미표시. '+r.note});u.setAttribute('aria-label',r.name+' '+fn[f]+' 미표시 근거');u.style.cssText='color:#64748b;min-width:30px';td.append(u)}tr.append(td)}table.append(tr)}sc.append(table);fold.append(sc,message);review.append(fold);
}
const anchor=document.querySelector('.m144links');if(anchor&&typeof updateInspect86==='function'){
 const box=e('div');box.id='annotation154';anchor.after(box);let last;const orig=updateInspect86;updateInspect86=function(){orig();if(last===selected)return;last=selected;box.replaceChildren();const ref=ann.find(a=>a.id===selected),hits=ann.filter(a=>a.near===selected);if(ref){box.append(e('strong','도면 규격: Ø'+ref.diam+' · '+ref.kind),e('p','M309 지시선 끝점 기준 · '+(ref.count===2?'×2 표기, 개별 두 번째 위치 미확정 · ':'')+' 실제 관경·시공 위치 미확정'));const o=by.get(ref.near);if(o)box.append(b('인접 배관 도면 참고 ('+ref.gap+'mm)',()=>view.focusRef(o)))}else if(hits.length){box.append(e('p','인접 관경 표기 · 연결 또는 해당 배관 관경 확정 아님'));for(const a of hits){const o=by.get(a.id);if(o)box.append(b(o.name,()=>view.focusRef(o)))}}};
}
})();
