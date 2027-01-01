(()=>{'use strict';
const V=window.eco140,M=window.eco142,R=window.eco87;if(!V||!M||!R)return;
const all=R.getIndex().map(r=>r.o),cards=M.catalog(),by=new Map(cards.map(c=>[c.id,c])),fs=['B1','1F','2F','3F','4F'],fn={B1:'지하1층','1F':'1층','2F':'2층','3F':'3층','4F':'4층',RF:'옥상·옥탑'};
const light=all.filter(o=>o.layer==='el-light-symbol'&&String(o.src).startsWith('E701 / ')),power=all.filter(o=>o.layer==='el-outlet-symbol'&&String(o.src).startsWith('E801 / ')),ground=all.filter(o=>o.layer==='el-ground'&&String(o.src).startsWith('E901 / ')),wood=all.filter(o=>String(o.src).startsWith('2019 전기 E-05')&&['el-light-symbol','el-outlet-symbol'].includes(o.layer));
const code=o=>String(o.review||'미분류'),ltg=light.filter(o=>/-LTG$/.test(code(o))),extra=light.filter(o=>!/-LTG$/.test(code(o)));
const groups=(os)=>[...new Set(os.map(code))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})).map(k=>({k,os:os.filter(o=>code(o)===k)}));
const gl=groups(light),gp=groups(power);
const make=(t,s)=>{const x=document.createElement(t);if(s!=null)x.textContent=s;return x},b=(s,fn)=>{const x=make('button',s);x.type='button';x.onclick=fn;return x};
const show=(os,f,label)=>V.showRefs(os.filter(o=>f==='CORE'||o.floor===f).map(o=>o.id),f,label,'elec','design');
const buttons=(os,label)=>{const row=make('div');row.style.cssText='display:flex;flex-wrap:wrap;gap:4px;margin:6px 0';for(const f of ['CORE',...fs]){const n=os.filter(o=>f==='CORE'||o.floor===f).length;if(n)row.append(b((f==='CORE'?'본체 전체':fn[f])+' '+n+'개',()=>show(os,f,label)))}return row};
const table=(rows)=>{const wrap=make('div');wrap.style.cssText='overflow-x:auto;margin:8px 0';const t=make('table');t.style.cssText='border-collapse:collapse;width:100%;min-width:470px;font-size:12px;text-align:center';const h=make('tr');for(const k of ['원본 블록',...fs.map(f=>fn[f]),'합계']){const x=make('th',k);x.style.cssText='background:#e8eef4;padding:6px;white-space:nowrap';h.append(x)}t.append(h);
 for(const {k,os} of rows){const tr=make('tr'),cell=make('th',k);cell.style.cssText='text-align:left;padding:6px;border-bottom:1px solid #dce4ea';tr.append(cell);for(const f of [...fs,'CORE']){const td=make('td');td.style.cssText='padding:4px;border-bottom:1px solid #dce4ea';const n=os.filter(o=>f==='CORE'||o.floor===f).length;if(n){const x=b(String(n),()=>show(os,f,k+' CAD 블록'));x.setAttribute('aria-label',(f==='CORE'?'본체 전체':fn[f])+' '+k+' '+n+'개');td.append(x)}else td.textContent='—';tr.append(td)}t.append(tr)}wrap.append(t);return wrap};
const needs=[
 ['PANEL-P-ELEV','승강기 전원 분전반','E401 결선도-14 · 외함 좌표 미확정'],
 ['P-104','PIT 배수펌프','M301 / M309~310 · 개별 설치점 미확정'],
 ['P-105','승강기 PIT 배수펌프','M301 / M309~310 · 개별 설치점 미확정'],
 ['EHW-101','전기온수기 30 L','기계 장비일람표 · 실제 위치 미확정'],
 ['EHW-102','전기온수기 500 L','기계 장비일람표 · 실제 위치 미확정'],
 ['EF-105','배기팬 EF-105','기계 설계 · 개별 위치 미확정'],
 ['EF-106','벽부팬 EF-106','시운전과 설계 범위 차이 · 개별 위치 미확정'],
 ['EF-107','배기팬 EF-107','기계 설계 · 개별 위치 미확정']
].filter(([id])=>by.has(id));
const audit=document.getElementById('lineReview151');
if(audit){
 const fold=make('details');fold.id='electrical158';fold.append(make('summary','전등·전열 CAD 유형별 위치 및 미배치 설비'),make('p','원본 블록 이름 보존 · 계약 형식과 직접 대응 미확정. 숫자를 누르면 해당 층·블록만 모델에서 확인할 수 있습니다.'));
 const picker=make('select');picker.setAttribute('aria-label','CAD 위치 대조 유형');
 for(const [k,n] of [['light','조명 도면'],['outlet','전열 도면'],['ground','피뢰·접지'],['pending','미배치 설비']]){const o=make('option',n);o.value=k;picker.append(o)}const content=make('div');fold.append(picker,content);
 function render(){content.replaceChildren();
 if(picker.value==='light'){content.append(make('p','E701 총 '+light.length+'개 · LTG 이름 계열 '+ltg.length+'개 / 기타 블록 '+extra.length+'개. 기타는 등기구 수량에 포함할 수 있는지 미확정.'),buttons(ltg,'조명 LTG 계열 설계 블록'),table(gl),make('p','2019 우드아울LAB 조명 설계 객체 '+wood.filter(o=>o.layer==='el-light-symbol').length+'개는 기존 E701 집계와 분리합니다.'),b('2019 우드아울LAB 조명 보기',()=>show(wood.filter(o=>o.layer==='el-light-symbol'),'3F','2019 우드아울LAB 조명')))}
 else if(picker.value==='outlet'){content.append(make('p','E801 전열 원본 P-09 / P-10 블록 '+power.length+'개. 구수·차단 기능·방수 여부의 계약 항목별 대응 미확정.'),table(gp),make('p','2019 우드아울LAB 자동전선릴 '+wood.filter(o=>o.layer==='el-outlet-symbol').length+'개는 별도 설계입니다.'),b('2019 우드아울LAB 자동전선릴 보기',()=>show(wood.filter(o=>o.layer==='el-outlet-symbol'),'3F','2019 우드아울LAB 자동전선릴')))}
 else if(picker.value==='ground'){content.append(make('p','E901 접지 관련 선형 '+ground.length+'개. 계약서 피뢰침 8식·접지봉 18개·단자함 8개·서지 모듈 6개의 개별 좌표는 아직 확인되지 않았습니다.'),buttons(ground,'E901 접지 관련 선형'),make('p','원본 선형을 피뢰침 및 접지봉 위치라고 가정하지 않으며, 옥상 개별 설비에는 임의 객체를 추가하지 않습니다.'))}
 else{content.append(make('p','아래 설비는 관리카드와 설계 근거를 볼 수 있으나 정확한 위치가 확인되기 전에는 실물 객체로 배치하지 않습니다.'));for(const [id,n,reason] of needs){const row=make('div');row.style.cssText='border-bottom:1px solid #dce4ea;padding:7px 0';row.append(make('strong',n),make('p',reason+' · '+(by.get(id).refs.length?'CAD 참조 '+by.get(id).refs.length+'개':'직접 위치 미연결')),b('관리카드 열기',()=>M.preview(id)));content.append(row)}content.append(make('p','수배전반 CS-1~5: 계약서 5면 · 외함 위치 미연결. 전기설비 배치도와 명판 추가 확인 필요.'))}
 }picker.onchange=render;render();audit.append(fold);
}
const hit=new Map([...light,...power,...ground,...wood].map(o=>[o.id,o]));
const anchor=document.querySelector('.m144links');if(anchor&&typeof updateInspect86==='function'){const box=make('div');box.id='electrical158Inspect';anchor.after(box);let last;const prev=updateInspect86;updateInspect86=function(){prev();if(last===selected)return;last=selected;box.replaceChildren();const o=hit.get(selected);if(!o)return;const isWood=wood.includes(o),os=isWood?wood.filter(x=>x.layer===o.layer):[...light,...power,...ground].filter(x=>x.layer===o.layer&&code(x)===code(o));box.append(make('strong',isWood?'2019 우드아울LAB 설계':'원본 CAD 블록 · '+code(o)),make('p',String(o.src)+' · '+(isWood?'2019 신설 설계 / 원본 계약 집계 제외':'계약 설비 형식·실제 설치 사양 미확정')),b('같은 층·유형 보기',()=>show(os,o.floor,isWood?'2019 우드아울LAB 설계':code(o)+' CAD 블록')))}}
window.eco158={summary:()=>({light:light.length,ltg:ltg.length,extra:extra.length,types:gl.map(g=>[g.k,g.os.length]),power:power.length,powerTypes:gp.map(g=>[g.k,g.os.length]),ground:ground.length,wood:wood.length,pending:needs.map(([id])=>id)}),refs:(kind,k,f)=>(kind==='light'?light:kind==='outlet'?power:[]).filter(o=>code(o)===k&&(f==='CORE'||o.floor===f)).map(o=>o.id)};
})();
