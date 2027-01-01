// Extend existing common search, no new primary navigation or equipment cards.
(()=>{'use strict';const M=window.eco142,R=window.eco87;if(!M||!R||!M.typeGroups)return;
const base=M.typeGroups,objects=R.getIndex().map(r=>r.o);
const lights=objects.filter(o=>o.layer==='el-light-symbol'&&String(o.src).startsWith('E701 / ')),outlets=objects.filter(o=>o.layer==='el-outlet-symbol'&&String(o.src).startsWith('E801 / '));
const wood=objects.filter(o=>String(o.src).startsWith('2019 전기 E-05'));
const create=(id,name,keys,os,note)=>({id,name,keys,disc:'elec',kind:'design',note,cards:[],refs:os.map(o=>({id:o.id,floor:o.floor}))});
const rows=[create('ltg158','조명 LTG 계열 CAD 블록','조명 전등 LTG',lights.filter(o=>/-LTG$/.test(o.review||'')),'원본 LTG 명칭으로 분류 · 계약 등기구 유형과 대응 미확정')];
for(const [prefix,os] of [['E701',lights],['E801',outlets]])for(const k of [...new Set(os.map(o=>o.review).filter(Boolean))].sort())rows.push(create(prefix+'-'+k,k+' ('+prefix+' 원본 유형)',k,os.filter(o=>o.review===k),'원본 블록명 · 설치 수량·제품 사양·구수 미확정'));
rows.push(create('woodlight158','2019 우드아울LAB 조명','우드아울 우드아울LAB 목공 조명 전등',wood.filter(o=>o.layer==='el-light-symbol'),'2019 신설 설계 · 기존 E701 집계 제외'),create('woodreel158','2019 우드아울LAB 자동전선릴','우드아울 우드아울LAB 목공 자동전선릴 콘센트 전열',wood.filter(o=>o.layer==='el-outlet-symbol'),'2019 신설 설계 · 기존 E801 집계 제외'));
M.typeGroups=()=>[...base().map(g=>g.id==='ground'?{...g,note:'접지 관련 선형 · 피뢰침/접지봉 개별 위치 아님'}:g.id==='light'?{...g,note:'E701 전체 원본 블록 · LTG 계열 및 기타 기호 포함, 설치 수량 아님'}:g),...rows.filter(g=>g.refs.length)];
})();
