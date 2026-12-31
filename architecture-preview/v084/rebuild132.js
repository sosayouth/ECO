(()=>{'use strict';
const $=id=>document.getElementById(id),V=window.eco131;if(!V||!$('pipe128'))return;
const e=(t,v,c)=>{const x=document.createElement(t);if(v!=null)x.textContent=v;if(c)x.className=c;return x},b=(t,fn)=>{const x=e('button',t);x.type='button';x.onclick=fn;return x};
const D=window.eco132;
const spec=JSON.parse($('specData876').textContent),specMap=new Map(spec.map(s=>[s.id,s])),refs=new Map();
for(const s of spec)for(const id of s.anchors||[]){if(!refs.has(id))refs.set(id,[]);refs.get(id).push(s)}
for(const [id,oid] of window.eco129Geometry.by){const s=specMap.get(id);if(s)refs.set(oid,[s])}
const floorNames={B1:'지하 1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층',RF:'옥상·옥탑'};
const audit=e('details',null,'advanced130');audit.id='rebuild131';audit.append(e('summary','배관·설비 정합 검토 결과 (V1.32)'));
const body=e('section',null,'p128');audit.append(body);$('pipe128').append(audit);
body.append(e('h3','소방 배관 층별 등록 현황'),e('p','2017년 6월 소방 준공도 p.4 계통도, p.6~10 층별 평면 및 기존 MF CAD 선형 대조. 아래는 모델에 등록된 객체 수로 실제 시공 수량이 아닙니다.'));
const table=e('table',null,'p128table'),head=e('tr');for(const t of ['층','스프링클러 선형','소화전 선형','관경 연결','입상 후보'])head.append(e('th',t));const thead=e('thead');thead.append(head);table.append(thead);const tb=e('tbody');
for(const f of Object.keys(floorNames)){const a=getGroup('FIRE_'+f),tr=e('tr');for(const val of [floorNames[f],a.filter(o=>o.layer==='fs-spr-pipe').length,a.filter(o=>o.layer==='fs-hydrant-pipe').length,[...D.known.values()].filter(x=>x.floor===f).length,V.risers.filter(r=>r.from===f).length])tr.append(e('td',String(val)));tb.append(tr)}table.append(tb);body.append(table);
body.append(e('p','준공 계통도: 소화전 가지관 50, 상층 분기 65, 입상부 100 표기가 확인됩니다. 이 값은 계통도 표기이며 각 CAD 선형의 실제 관경으로 일괄 적용하지 않습니다. 지상층 스프링클러 선형 미등록은 미설치 확정이 아닙니다.','p128warn'),b('입상관 후보 3D 보기',()=>window.eco128.apply('riser131','CORE')));
body.append(e('h3','준공 평면도 관경별 3D 조회'),e('p',D.tubes.size+'개 지상층 CAD 선형을 입체 원통으로 변경하고 '+D.known.size+'개 선형을 2017 준공 평면도 표기와 연결했습니다. 표시 외경 0.14m는 실제 외경이 아니며 높이도 기존 열람용 Z입니다.'));
const dnbar=e('div',null,'p128row');for(const dn of [50,65,80]){const n=[...D.known.values()].filter(x=>x.dn===dn).length;dnbar.append(b(dn+'A · '+n+'개',()=>window.eco128.apply('dn'+dn,'CORE')))}body.append(dnbar);
const plan=e('table',null,'p128table'),ph=e('tr');for(const t of ['2017 준공 평면도','옥내소화전함 범례','스프링클러 범례','연결된 관경'])ph.append(e('th',t));const pth=e('thead');pth.append(ph);plan.append(pth);const pb=e('tbody');for(const [f,r] of Object.entries(D.rows)){const tr=e('tr');for(const t of [floorNames[f]+' '+r.sheet+' (p.'+r.page+')',r.hydrants+'개','기재 없음',[...new Set(Object.values(r.dn))].sort((a,b)=>a-b).map(d=>d+'A').join(' · ')])tr.append(e('td',t));pb.append(tr)}plan.append(pb);body.append(plan,e('p','2017년 지상 1~4층 준공 평면도의 범례 및 표시를 확인했습니다. 당시 스프링클러 범례 기재 없음은 현재 설치 여부·증설 여부를 확정하지 않습니다. 100A는 계통도 입상 표기이며 후보 입상관의 실측 관경은 미확정입니다.','p128warn'));
body.append(e('h3','원본 해독 및 미배치 검토'),e('p','우수 C-011/012, 오수 C-013/014, 급수 C-015: AC1027 원본 파일 확보·현 환경 변환 불가. M-501~503: AC1015 원본/백업 읽기 실패. M-302~308: 외곽·표제 일부만 판독, 배관 레이어 미확보. E102~105: AC1024 원본 파일 확보·변환 대기. 건물 공통좌표에 맞는 배관·저류조·변압기·발전기 외곽은 아직 미정합입니다.'));
body.append(e('p','빗물저류조 V-301·저장조 V-302는 WL 3000H 설계 표기만 확인되어 개별 외곽·높이·연결관은 미생성. 300 TON 시운전 기록은 개별 조에 배분하지 않습니다. SF/EF는 설계 공간 및 사양만 연결합니다.'));
body.append(b('저류·저장 설계 근거',()=>window.eco128.showRegister('rain')),b('설비 검색',()=>window.eco129?.find('변압기')));
body.append(e('h3','환기설비 3D 형상 및 사양 연결'),e('p',V.erv.size+'개 기존 M210 CAD 기호를 외함·덕트 접속부 참고 형상으로 변경했습니다. 350~500 및 800~1000 CMH 도면 형식군만 연결하며 개별 장비번호를 확정하지 않습니다.'),b('전열교환기 검색',()=>window.eco129?.find('ERV')));
const insp=e('div',null,'p128in');insp.hidden=true;$('inspectInfo86').append(insp);let last=null;
const old=updateInspect86;updateInspect86=function(){old();const o=visible.find(x=>x.id===selected),id=o?.id||'';if(id===last)return;last=id;insp.replaceChildren();insp.hidden=true;if(!o)return;
 const family=V.erv.get(id),matches=family?family.map(x=>specMap.get(x)).filter(Boolean):refs.get(id)||[];
 const pipe=['fs-spr-pipe','fs-hydrant-pipe',V.riserLayer].includes(o.layer);
 if(!matches.length&&!pipe)return;insp.hidden=false;insp.append(e('strong','규격·사양 연결 (설계 근거)'));
 if(pipe){const d=D.known.get(id);insp.append(e('p',d?'설계 호칭경: '+d.dn+'A · 2017년 '+d.sheet+' 준공 평면도 p.'+d.page+' 직접 대응. 실제 외경·설치 높이 미확인.':'관경: 개별 선형 미확정 · 표시 두께는 실제 관경이 아닙니다. 준공 MF-003 계통도 표기와 개별 배관의 대응은 별도 대조 필요.'),b('층별 배관 정합 결과',()=>{audit.open=true;const btn=document.querySelector('#layerPanel85 .tool130 button:nth-child(4)');btn?.click();audit.scrollIntoView({block:'nearest'})}));if(o.layer===V.riserLayer)insp.append(e('p',o.reviewAction));}
 if(matches.length){insp.append(e('p',family?'CAD 풍량 형식군의 후보 사양 (개별 일치 아님)':matches.length>1?'복수 설계 ID가 공유하는 참조 위치 (개별 일치 아님)':'설계 ID 직접 참조 (실물 명판·치수 미확인)'));
 for(const s of matches){insp.append(e('strong',s.id+' · '+s.name),e('p',s.spec),e('small',s.source),b('관리카드 '+s.id,()=>window.eco120?.go(s.id)))}}};
})();