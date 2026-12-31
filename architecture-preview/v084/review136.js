(()=>{'use strict';
const $=id=>document.getElementById(id),e=(t,v,c)=>{const n=document.createElement(t);if(v!=null)n.textContent=v;if(c)n.className=c;return n},b=(t,fn)=>{const n=e('button',t);n.type='button';n.onclick=fn;return n};
const rows=window.eco136Data,pipe=window.eco128;if(!rows||!pipe||!$('water135'))return;
const panel=e('section',null,'p128');panel.id='rain136';$('water135').before(panel);
const open=()=>{window.eco83.tab('cad');panel.scrollIntoView({block:'start'})};
function show(r,context=true){pipe.apply(context?'raincontext136':'rainlabels136','B1');if(visible.some(o=>o.id===r.id)){selectObject(r.id);draw();$('scene').scrollIntoView({block:'center'})}}
panel.append(e('h2','지하 1층 빗물저류·저장조 · 도면 명칭 정합'),e('p','건축 A-102에 하부 빗물저류조와 하부 빗물저장조가 각각 표기되어 있습니다. 기존 건축 하부 외곽에 도면 문자의 상대 위치를 표시했습니다.'),e('p','두 위치는 문자 중심의 후보 마커입니다. 탱크의 실제 중심·외곽·칸막이·관 연결이 아닙니다. 높이도 표시용이며 현장 확인이 필요합니다.','p128warn'));
const controls=e('div',null,'p128row');controls.append(b('명칭 위치만 3D',()=>pipe.apply('rainlabels136','B1')),b('하부 구조 + 명칭 위치 3D',()=>pipe.apply('raincontext136','B1')));panel.append(controls);
const cards=e('div',null,'p128cards');
for(const r of rows){const c=e('div',null,'p128card'),h=e('h3',r.name+' '+r.asset);h.style.borderLeft='5px solid '+r.color;h.style.paddingLeft='8px';c.append(h,e('p','A-102 · (하부-'+r.name+')'),e('p','기계설비 ID는 명칭 기준 대응 · 물리적 형상 미확정','muted'),b('3D 명칭 위치 확인',()=>show(r)),b('설계 관리카드',()=>window.eco120?.go(r.asset)),b('계통 관계도',()=>window.eco116.go('rain',r.asset)));cards.append(c)}panel.append(cards);
const d=e('details');d.open=true;d.append(e('summary','저수조 T-101 및 집수정 · 도면 간 차이 확인'),e('p','A-102 건축도면: 저수조 62 Ton / 5,000 × 5,000 × 3,200H 표기.'),e('p','M-003 / M-801 기계설비 설계 자료와 관리·준공 자료에는 다른 용량 또는 규격이 기록되어 있습니다. 동일 시설 여부와 유효·총 용량 차이를 확인하기 전 수치를 병합하지 않습니다.'),e('p','A-102 집수정 표기: 1,000 × 1,000 × 1,000 및 1,500 × 1,500 × 1,000. V1.37 A-102 지시선·기호 좌표와 설계 외형 참조를 별도 확인할 수 있습니다. 실제 내측 치수·설치 높이는 미확정입니다.'),b('T-101 기존 관리카드',()=>window.eco120?.go('T-101')),b('M-301 원본 계통도',()=>window.eco133.go()));panel.append(d);
const quick=e('div',null,'p128row');quick.append(b('빗물저류·저장조 도면 명칭 정합',open));$('pipe128').insertBefore(quick,$('pipe128').children[1]||null);
const info=e('div',null,'p128in');info.hidden=true;$('inspectInfo86').append(info);let last=null,prev=updateInspect86;updateInspect86=function(){prev();const r=rows.find(x=>x.id===selected);if((r?.id||'')===last)return;last=r?.id||'';info.replaceChildren();info.hidden=!r;if(r)info.append(e('strong','A-102 명칭 위치 후보 · '+r.name),e('p','설비 형상이나 실측점이 아닙니다.'),b('도면 근거 확인',open),b('관리카드',()=>window.eco120?.go(r.asset)),b('계통 관계도',()=>window.eco116.go('rain',r.asset)))};
window.eco136={open,show};if(new URLSearchParams(location.search).get('view')==='rain-review')open();
})();
