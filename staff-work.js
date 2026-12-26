"use strict";
(()=>{
const host=document.getElementById("staff-work");
const $=x=>document.getElementById(x), mk=(t,v,cl)=>{const a=document.createElement(t);if(v!=null)a.textContent=v;if(cl)a.className=cl;return a};
let generation=0,mode="",role="",tab="monthly",year=2027,month=1,journalYear=2027,locked=false;
const states={draft:"작성 중",submitted:"검토 대기",approved:"승인",rejected:"반려"};
const facility="sosa", call=(name,p={})=>rpc(name,{p_facility:facility,...p});
function button(c,label,fn,secondary=false){const b=mk("button",label,secondary?"secondary":"");b.type="button";b.onclick=fn;c.append(b);return b}
function field(c,label,type="number",value="",options=[]){const l=mk("label",label),e=mk(type==="select"?"select":type==="textarea"?"textarea":"input");if(type==="select"){options.forEach(([v,t])=>{const op=mk("option",t);op.value=v;e.append(op)})}else if(type!=="textarea"){e.type=type;if(type==="number"){e.min="0";e.step="any"}}e.value=value??"";l.append(e);c.append(l);return e}
function num(e){if(e.value.trim()==="")return null;const v=Number(e.value);if(!Number.isFinite(v)||v<0)throw Error("숫자 확인");return v}
function live(mark){return mark===generation&&!host.hidden}
function status(text){const s=host.querySelector('[data-work-status]');if(s)s.textContent=text}
function fields(c){const g=mk("div",null,"work-fields");c.append(g);return g}
function clear(){generation++;host.replaceChildren();host.hidden=true;role="";locked=false}
document.addEventListener("ecoon-reset",clear);
document.addEventListener("ecoon-login",e=>{role=e.detail.role;if(!["editor","reviewer"].includes(role)){clear();return;}host.hidden=false;tab="monthly";render()});
function shell(){host.replaceChildren();host.append(mk("h2","자료 입력·검토"));const nav=mk("div",null,"work-tabs");button(nav,"월별 공공요금·운영",()=>{tab="monthly";render()},tab!=="monthly");button(nav,"태양광·정비 일지",()=>{tab="journal";render()},tab!=="journal");host.append(nav);const s=mk("p","","work-status");s.dataset.workStatus="1";s.setAttribute("role","status");host.append(s);const body=mk("div");host.append(body);return body}
async function render(){const mark=++generation;locked=false;const body=shell();status("권한·API 연결 확인 중");try{if(tab==="monthly")await monthly(body,mark);else await journal(body,mark)}catch(e){if(live(mark))status("업무 API가 아직 활성화되지 않았거나 접근 권한이 없습니다. 기존 조회 기능은 유지됩니다.")}}
async function busy(mark,fn){if(locked||!live(mark))return;locked=true;try{await fn()}catch(e){if(live(mark))status("처리 실패: 권한·입력값·최신 개정 상태를 확인하고 다시 조회하세요.")}finally{locked=false}}
async function monthly(body,mark){
 const g=fields(body),ys=field(g,"연도","select",String(year),Array.from({length:10},(_,i)=>[String(2027+i),2027+i+"년"])),ms=field(g,"월","select",String(month),Array.from({length:12},(_,i)=>[String(i+1),i+1+"월"]));ys.onchange=()=>{year=+ys.value;render()};ms.onchange=()=>{month=+ms.value;render()};
 const r=await call("monthly_detail_v13",{p_year:year,p_month:month});if(!live(mark))return;
 status(r?(r.revision+"차 · "+(states[r.state]||r.state)+" · "+(r.reason||"")):"신규 기록 · 미입력");
 const g2=fields(body),utility={};for(const [k,n] of [["electric","전기"],["gas","도시가스"],["water","수도"]]){const u=r?.utility?.find(x=>x.kind===k)||{};utility[k]={amount:field(g2,n+" 금액(원)","number",u.amount),quantity:field(g2,n+" 사용량"+(k==="gas"?"(원본 단위 미확정)":k==="electric"?"(kWh)":"(m³)"),"number",u.quantity),tariff:field(g2,n+" 공식단가(선택)","number",u.official_tariff)}}
 const o=r?.operations||{},ops={};for(const [k,n] of [["visits","이용 인원"],["youth","청소년 이용"],["scheduled_days","예정 운영일"],["actual_days","실제 운영일"]])ops[k]=field(g2,n,"number",o[k]);
 body.append(mk("p","미기록은 공란으로 두세요. 기존 2017~2026년 기록은 이 입력 메뉴에서 변경하지 않습니다.","muted"));
 const canEdit=role==="editor"&&r?.state!=="submitted";for(const f of g2.querySelectorAll("input"))f.disabled=!canEdit;
 if(canEdit)button(body,"임시저장",()=>busy(mark,async()=>{const payload={year,month,utility:Object.fromEntries(Object.entries(utility).map(([k,v])=>[k,Object.fromEntries(Object.entries(v).map(([a,b])=>[a,num(b)]))])),...Object.fromEntries(Object.entries(ops).map(([k,v])=>[k,num(v)]))};await call("save_monthly_draft",{p_payload:payload,p_expected_revision:r?.id??null});if(live(mark))await render()}));
 if(role==="editor"&&r?.state==="draft")button(body,"검토 제출",()=>busy(mark,async()=>{if(!window.confirm("저장된 개정본을 검토용으로 제출하시겠습니까? 제출 후 수정이 잠깁니다."))return;await call("transition_monthly_v13",{p_revision:r.id,p_state:"submitted",p_reason:null});if(live(mark))await render()}),true);
 if(role==="reviewer"&&r?.state==="submitted"){const reason=field(body,"검토 의견","textarea");for(const [s,t] of [["approved","승인"],["rejected","반려"]])button(body,t,()=>busy(mark,async()=>{if(s==="rejected"&&!reason.value.trim()){status("반려 사유를 입력하세요.");return}if(!window.confirm(t+" 처리하시겠습니까?"))return;await call("transition_monthly_v13",{p_revision:r.id,p_state:s,p_reason:reason.value.trim()||null});if(live(mark))await render()}),s==="rejected")}
}
const kinds=[["solar","태양광"],["runtime","계량기"],["repair","정비·수리"],["efficiency","효율 기록"]];
async function journal(body,mark){
 const g=fields(body),yr=field(g,"일지 연도","select",String(journalYear),Array.from({length:11},(_,i)=>[String(2026+i),2026+i+"년"]));yr.onchange=()=>{journalYear=+yr.value;render()};
 const rows=await call("asset_journal_v14",{p_year:journalYear,p_mode:"work"});if(!live(mark))return;status("등록 일지 "+rows.length+"개 · 선택 후 상세 확인");
 const list=mk("div",null,"work-tabs");body.append(list);for(const r of rows)button(list,(r.observed_date||"")+" "+(kinds.find(v=>v[0]===r.kind)?.[1]||r.kind)+" "+(r.asset_id||"")+" · "+(states[r.state]||r.state),()=>edit(r),true);
 const form=mk("div");body.append(form);if(role==="editor")button(body,"신규 일지",()=>edit(null),true);
 function edit(r){form.replaceChildren();const x=fields(form),kind=field(x,"종류","select",r?.kind||"solar",kinds),date=field(x,"기록일","date",r?.observed_date||journalYear+"-01-01"),asset=field(x,"설비","select",r?.asset_id||"GHP-1",Array.from({length:9},(_,i)=>["GHP-"+(i+1),"GHP-"+(i+1)])),ref=field(x,"정비 관리번호(영문·숫자)","text",r?.reference||""),src=field(x,"증빙·출처","text",r?.payload?.source||"");const details=mk("div");form.append(details);
 const editAllowed=role==="editor"&&r?.state!=="submitted";if(r){kind.disabled=date.disabled=asset.disabled=ref.disabled=true}src.disabled=!editAllowed;
 function draw(){details.replaceChildren();const g=fields(details),p=r?.payload||{},v={};const k=kind.value,add=(key,label,type="number",opts=[])=>v[key]=field(g,label,type,p[key]??"",opts);
 asset.parentElement.hidden=k==="solar";ref.parentElement.hidden=k!=="repair";
 if(k==="solar"){add("generation","발전량(kWh)");add("self_consumed","자가소비량(kWh)");add("avoided_rate","회피단가(원/kWh)")}else if(k==="runtime"){add("counter_hours","누적 계량값(h)");v.reset=field(g,"초기화 여부","select",String(p.reset??false),[["false","아니오"],["true","예"]])}else if(k==="repair"){add("description","정비 내용","textarea");add("cost","비용(원)")}else{add("metric","효율 지표","select",[["COP","COP"],["APF","APF"],["EER_W_W","EER(W/W)"],["GUE","GUE"]]);if(!v.metric.value)v.metric.value="COP";add("rating","효율 수치");add("basis","기준","select",[["rated","정격"],["measured","실측"]]);if(!v.basis.value)v.basis.value="rated"}
 for(const e of Object.values(v))e.disabled=!editAllowed;
 if(editAllowed)button(details,"일지 임시저장",()=>busy(mark,async()=>{const payload={source:src.value.trim()};for(const [key,e]of Object.entries(v)){payload[key]=key==="reset"?e.value==="true":["description","metric","basis"].includes(key)?e.value.trim():num(e)}if(!src.value.trim())throw Error("source");await call("save_asset_journal_v14",{p_kind:k,p_asset:k==="solar"?null:asset.value,p_date:date.value,p_reference:k==="repair"?ref.value:null,p_payload:payload,p_expected:r?.id??null});if(live(mark))await render()}));
 if(role==="editor"&&r?.state==="draft")button(details,"일지 검토 제출",()=>busy(mark,async()=>{if(!window.confirm("저장된 일지를 제출하시겠습니까?"))return;await call("transition_asset_journal_v14",{p_revision:r.id,p_state:"submitted",p_reason:null});if(live(mark))await render()}),true);
 if(role==="reviewer"&&r?.state==="submitted"){const reason=field(g,"검토 의견","textarea");for(const [s,t]of [["approved","승인"],["rejected","반려"]])button(details,t,()=>busy(mark,async()=>{if(s==="rejected"&&!reason.value.trim())return status("반려 사유를 입력하세요.");if(!window.confirm(t+" 처리하시겠습니까?"))return;await call("transition_asset_journal_v14",{p_revision:r.id,p_state:s,p_reason:reason.value.trim()||null});if(live(mark))await render()}),s==="rejected")}
 }
 kind.onchange=draw;draw();form.append(mk("p","현재 DB 장비대장에 등록된 GHP 9대만 입력할 수 있습니다. EHP 및 매립형 설비의 대장 동기화는 별도 검증 대상입니다.","muted"));
 }if(role==="editor")edit(null);
}
})();