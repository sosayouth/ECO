(()=>{'use strict';
const M=window.eco142,R=window.eco153;if(!M||!R)return;
const source='2017.06 소사청소년수련관 신축공사 유지관리지침서 · PDF 180–188쪽(우수처리시설), 4쪽(층별면적).';
const data=[
 ['M-101','초기우수배제장치','누수·전동밸브 작동','매일 / 정기','185'],
 ['M-102','빗물오염물질 제거장치','누수','매일 / 정기','185'],
 ['M-103','빗물자동여과기','하우징·배관 누수, 공기 배출, 필터','매일 / 정기 · 필터 연 3회(당시 지침)','185, 188'],
 ['M-105','자율부상형 수처리장치','살균·저수조 순환, UV 램프 점등','정기 · UV 램프 연 1회(당시 지침)','185, 188'],
 ['RP-101A/B','비상배출펌프','빗물저류조 배수 · 가동·누수·이상 여부','매일 / 정기','185, 188'],
 ['RP-102A/B','여과수펌프','자동여과기 이송 · 가동·누수·이상 여부','매일 / 정기','185, 188'],
 ['RP-104','우수이용펌프','조경용수 공급 · 가동·누수·이상 여부','매일 / 정기','185, 188'],
 ['','우수처리 제어반',' 제어반·표시등 상태, 펌프·살균·블로워 제어','매일 / 정기','183, 185, 188'],
 ['','배관·밸브·수위센서','누수·동작 상태·압력계 / 수위 신호','배관·밸브 매일 / 정기 · 센서 주기 미기재','185, 188']
];
const e=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x};
const b=(s,f)=>{const x=e('button',s);x.type='button';x.onclick=f;return x};
const byId=new Map(data.filter(r=>r[0]).map(r=>[r[0],r]));
function show(){const d=document.getElementById('rainGuide168');if(!d)return;for(let p=d;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;d.scrollIntoView({block:'start'})}
function render(){
 const host=document.getElementById('rain165');if(!host||document.getElementById('rainGuide168'))return;
 const fold=e('details');fold.id='rainGuide168';fold.append(e('summary','우수처리시설 · 준공 유지관리 근거 및 장비 확인'),e('p',source+' 현재 상태나 법정 점검 기준을 확정한 자료는 아닙니다.'));
 const area=e('p','빗물저류조 공간: 33.60㎡(지침서 PDF 4쪽 층별면적). 공간 면적이며 수조 용량/수면 면적이 아닙니다.');
 fold.append(area,e('p','M-501의 펌프 7대 설계 수량(2+2+2+1) 및 1대씩 예비 표기를 대조: 명판 정격 합계 8.5kW, 각 쌍 1대 기준 산술 합계 4.8kW(M-501 총전력 표기와 일치). 실제 동시 운전·전력소비·현장 설치 수량은 미확인. 유지관리지침서는 우수이송펌프 RP-103A/B를 별도로 식별하지 않아 현장 확인 대상으로 유지.'));
 const wrap=e('div');wrap.style.cssText='overflow-x:auto;max-width:100%';const t=e('table');t.style.cssText='width:100%;min-width:570px;border-collapse:collapse;font-size:13px';
 const tr=e('tr');for(const s of ['설비','관리 항목','지침서 주기','PDF 쪽']){const h=e('th',s);h.scope='col';h.style.cssText='text-align:left;padding:7px;background:#e8eef5';tr.append(h)}const head=e('thead');head.append(tr);t.append(head);const body=e('tbody');
 for(const [id,name,checks,freq,page] of data){const r=e('tr');for(const [i,s] of [name,checks,freq,page].entries()){const c=e('td',s);c.style.cssText='padding:7px;border-bottom:1px solid #dbe3e9;vertical-align:top';if(i===0&&id)c.replaceChildren(b(name,()=>{location.href='?v=1700&view=facility-catalog&discipline=mech&floor=B1&find='+encodeURIComponent(id)}));r.append(c)}body.append(r)}t.append(body);wrap.append(t);fold.append(wrap);
 fold.append(e('p','수처리장치 M-105는 PDF 188쪽 사진에 보이는 원통형 몸체·부상부·하부 지지 구조를 참고해 독립 3D 형상을 개선했습니다. 건축 내 설치 좌표 및 실제 제품 치수는 미확정입니다.'),b('M-105 입체 형상 확인',()=>{location.href='?v=1700&view=equipment-shapes&shape=conceptRainFloat'}));
 host.append(fold);
 const old=R.panel;R.panel=function(id,opt){const el=old(id,opt);const r=byId.get(id);if(r){el.append(e('h4','준공 유지관리지침서 근거'),e('p',r[2]+' · '+r[3]+' · PDF '+r[4]+'쪽. 현재 점검 결과 아님.'),b('우수처리 유지관리 근거',()=>{location.href='?v=1700&view=pipe-network#rainGuide168'}))}else if(id==='RP-103A/B'){el.append(e('p','M-501 장비일람표에 있으나 PDF 183–188쪽에서 별도 명칭 미확인. 현장 확인 필요.'),b('우수처리 유지관리 근거',()=>{location.href='?v=1700&view=pipe-network#rainGuide168'}))}return el};
 const oldNote=R.searchNote;R.searchNote=id=>[oldNote?.(id),byId.has(id)?'2017 유지관리지침서 근거 확인':''].filter(Boolean).join(' · ');
 if(location.hash==='#rainGuide168')requestAnimationFrame(show);
}
window.eco168RainGuide={source,data};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render,{once:true});else render();
})();
