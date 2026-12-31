(()=>{'use strict';
const $=id=>document.getElementById(id),e=(t,v,c)=>{const n=document.createElement(t);if(v!=null)n.textContent=v;if(c)n.className=c;return n},b=(t,fn)=>{const n=e('button',t);n.type='button';n.onclick=fn;return n};
const rows=window.eco138Data,pipe=window.eco128;if(!rows||!pipe||!$('a102review137'))return;
const panel=e('section',null,'p128');panel.id='vent138';$('a102review137').after(panel);
const byId=new Map(rows.map(r=>[r.id,r])),byAsset=new Map(rows.map(r=>[r.asset,r]));
function open(){window.eco83.tab('cad');panel.scrollIntoView({block:'start'})}
function show(r){if(typeof r==='string')r=byId.get(r)||byAsset.get(r);if(!r)return;pipe.apply(r.layer==='cad-m009-sa'?'sa138':'ea138','B1');if(visible.some(o=>o.id===r.id)){selectObject(r.id);draw();$('scene').scrollIntoView({block:'center'})}}
panel.append(e('h2','M-009 기계실·동측 환기설비 명칭 정합'),e('p','급기팬 2개·배기팬 3개 설계 명칭을 원 CAD 문자 삽입점에서 직접 추출했습니다. 건축 외벽 및 D.A. 외곽을 기준으로 상대 맞춤하고 M-201 계통도 명칭과 대조했습니다. 숫자는 명칭 참조점 개수이지 실물 수량이 아닙니다.'),e('p','파랑: 급기 · 주황: 배기. 마름모는 설계 문자 위치이며 실제 팬 중심이나 외형이 아닙니다. SA·EA 레이어 90개 원본 요소는 블록 내부 좌표로 추출되어 실제 배치 좌표를 확정할 수 없어 덕트 선형으로 표시하지 않습니다.','p128warn'));
const a=e('div',null,'p128row');a.append(b('급기 명칭 2개',()=>pipe.apply('sa138','B1')),b('배기 명칭 3개',()=>pipe.apply('ea138','B1')),b('전체 환기 명칭 + 건축',()=>pipe.apply('ventctx138','B1')));panel.append(a);
const cards=e('div',null,'p128cards');for(const r of rows){const c=e('div',null,'p128card');c.append(e('h3',r.name),e('p',r.source,'muted'),e('p',r.note),b('3D 명칭 참조 보기',()=>show(r)),b('설비 관리카드',()=>window.eco120?.go(r.asset)));cards.append(c)}panel.append(cards);
const x=e('div',null,'p128row');x.append(b('M-009 급기·배기 명칭 정합',open));$('pipe128').insertBefore(x,$('pipe128').children[1]||null);
const info=e('div',null,'p128in');info.hidden=true;$('inspectInfo86').append(info);let last=null,prev=updateInspect86;updateInspect86=function(){prev();const r=byId.get(selected);if((r?.id||'')===last)return;last=r?.id||'';info.replaceChildren();info.hidden=!r;if(r)info.append(e('strong',r.name),e('p',r.note),b('M-009 설계 근거 확인',open),b('설비 관리카드',()=>window.eco120?.go(r.asset)))};
window.eco138={open,show,byId,byAsset};
if(new URLSearchParams(location.search).get('view')==='vent-review')open();
})();
