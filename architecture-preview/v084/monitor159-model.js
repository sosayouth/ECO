(()=>{'use strict';
if(new URLSearchParams(location.search).get('view')==='home')return;
const $=id=>document.getElementById(id),T=window.ecoTax140,lib=window.eco109,mesh=window.eco109Mesh,api=window.eco120,viewer=window.eco87;if(!T||!lib||!mesh||!api||!viewer||!$('scene'))return;
const records=api.catalog,idx=viewer.getIndex(),by=new Map(idx.map(r=>[r.id,r.o])),audit=window.eco110.scan(),auditBy=new Map(audit.rows.map(r=>[r.id,r]));
const extras=new Map();function add(id,ref){if(!extras.has(id))extras.set(id,[]);extras.get(id).push(ref)}
for(const [id,ref] of window.eco129Geometry?.by||[])add(id,ref);
for(const a of [...(window.eco137Data||[]),...(window.eco138Data||[]),...(window.eco136Data||[]),...(window.eco146Geometry||[]),...(window.eco147Geometry||[]),...(window.eco149Geometry||[])])if(a.asset)add(a.asset,a.id);
// V1.44: explicit original CAD layer + block-name matching; no geometry or physical quantities inferred.
const fireLinks144=[["FIRE-REF-ED03","fs-heat-diff","Fire"],["FIRE-REF-ED04","fs-heat-fixed","Fire"],["FIRE-REF-ED01","fs-smoke","Fire"],["FIRE-REF-HYD","fs-hydrant","hydrant(옥내)"],["FIRE-REF-EXIT","fs-exit","Exit"],["FIRE-DESIGN-UP","fs-spr-up","sp-head(up72)"],["FIRE-DESIGN-DOWN","fs-spr-down","sp-head(dn72)"],["FIRE-DESIGN-COMBINED","fs-spr-combined","sp-head(updn72-x)"],["FIRE-DESIGN-ABC","fs-extinguisher","Dry-ex"],["FIRE-DESIGN-CLEAN","fs-extinguisher","extinguisher(청정)"]];const linkedFire144=new Map();
for(const [id,layer,block] of fireLinks144){const ids=idx.filter(({o})=>o.id.startsWith('CAD80-')&&o.group.startsWith('FIRE_')&&o.layer===layer&&String(o.src||'').split(' / ')[1]===block).map(r=>r.id);linkedFire144.set(id,ids);for(const ref of ids)add(id,ref)}

// V1.45: M003 schedule + M201 floor schematic + M210 capacity band + architectural room bounds.
// These are design type correlations, not installed model/physical position certifications.
const ervRoom145={"ERV-104":{"106C83":"B1::auditorium","106C84":"B1::auditorium"},"ERV-101":{"106D7D":"4F::activity"},"ERV-102":{"106D0B":"2F::library","106D81":"4F::view","106D83":"4F::dance-a"},"ERV-103":{"106CC2":"1F::cafe","106CC3":"1F::cafe","106D0A":"2F::office","106D0C":"2F::office","106D40":"3F::multipurpose-b","106D41":"3F::program-c","106D42":"3F::counsel","106D43":"3F::program-a","106D7E":"4F::special-a","106D7F":"4F::special-a","106D80":"4F::special-b","106D82":"4F::dance-b"}};
const groupMeta145=new Map([...linkedFire144.keys()].map(id=>[id,{disc:'fire',label:'동일 CAD 블록 분류',kind:'exact'}]));
const matched145=new Set(),designRoom145=new Map();
for(const [id,ref] of [...(window.eco173Rain?.assets||[]),...(window.eco174?.assets||[])]){if(!by.has(ref))continue;add(id,ref);linkedFire144.set(id,[ref]);designRoom145.set(ref,'B1::rain');groupMeta145.set(id,{disc:'mech',label:'M503 설비 평면 원본 기호 위치 · 실제 설치 미확정',kind:'design'})}
for(const [id,ms] of Object.entries(ervRoom145)){const refs=[];for(const [handle,rk] of Object.entries(ms)){const ref='CAD-M210-'+handle,o=by.get(ref);if(!o||o.layer!=='cad-erv-unit'||o.floor!==rk.split('::')[0])continue;refs.push(ref);matched145.add(ref);designRoom145.set(ref,rk);add(id,ref)}if(refs.length){linkedFire144.set(id,refs);groupMeta145.set(id,{disc:'mech',label:'M003·M201·M210 공간·풍량 대조',kind:'design'})}}
for(const id of ['SS-1','WC-2','LAV-1','LAV-2','UR-1','UR-2','SPEC-W19-EMG','SPEC-W19-SPK','SPEC-W19-LED40','SPEC-W19-LED15']){
 const r=records.find(x=>x.id===id);const refs=[...(extras.get(id)||[]),...(r?.markers||[])].filter(x=>by.has(x));if(!refs.length)continue;linkedFire144.set(id,[...new Set(refs)]);groupMeta145.set(id,{disc:/EMG|SPK/.test(id)?'fire':id.startsWith('SPEC-W19')?'elec':'mech',label:id.startsWith('SPEC-W19')?'2019 증축 CAD 기호':'M309 기구 표기·배수 접속점',kind:'exact'});
}
const typeGroups145=[
 {id:"dehumid-duct",name:"복사냉난방 제습 덕트",disc:"mech",layer:"cad-rad-dehumid",keys:"복사 제습 덕트 급기 배기 DH-101",cards:[],kind:"design",note:"M401 덕트 선형 · DH-101 기기 설치 좌표와 연결 미확정"},
 {id:"rad-floor",name:"바닥 복사 코일",disc:"mech",layer:"cad-rad-floor",keys:"바닥 복사 냉난방 코일 배관",cards:[],kind:"design"},
 {id:"rad-riser-review",name:"복사냉난방 입상관 층간 대조",disc:"mech",layers:["cad-rad-riser","cad-rad-riser-review152"],keys:"복사 입상관 층간 배관",cards:[],kind:"candidate",note:"M401 층간 도면 대조 · 점선은 위치 비교용"},
 {"id": "refrig", "name": "냉매 배관", "disc": "mech", "layers": ["cad-hvac-refrigerant"], "keys": "냉매 배관 냉난방 GHP EHP", "cards": [], "kind": "design"},
 {"id": "condensate", "name": "응축수·드레인 배관", "disc": "mech", "layers": ["cad-hvac-drain"], "keys": "응축수 드레인 배수 냉난방", "cards": [], "kind": "design"},
 {"id": "hvaccontrols", "name": "냉난방·환기 제어·통신 선형", "disc": "mech", "layers": ["cad-hvac-control", "cad-hvac-communication", "cad-erv-control", "cad-erv-communication"], "keys": "냉난방 환기 제어 통신 배선", "cards": [], "kind": "design"},
 {"id": "lightswire", "name": "전등 배선", "disc": "elec", "layers": ["el-light-wire"], "keys": "전등 조명 배선 전선", "cards": [], "kind": "design"},
 {"id": "outletwire", "name": "콘센트·전열 배선", "disc": "elec", "layers": ["el-outlet-wire"], "keys": "콘센트 전열 배선 전선", "cards": [], "kind": "design"},
 {"id": "powerwire", "name": "간선·냉난방 전원 배선", "disc": "elec", "layers": ["el-feeder", "el-hvac-power"], "keys": "전력 간선 냉난방 전원 배선 전선", "cards": [], "kind": "design"},
 {"id": "firewire", "name": "소방 감지·피난·시각경보 배선", "disc": "fire", "layers": ["fs-alarm-wire", "fs-exit-wire", "fs-visual-wire"], "keys": "소방 감지기 경보 배선 전선 유도등", "cards": [], "kind": "design"},
 {"id": "diffuser", "name": "급배기 디퓨저·기호", "disc": "mech", "layers": ["cad-duct-diffuser", "cad-m009-sa", "cad-m009-ea"], "keys": "디퓨저 급기 배기 환기", "cards": [], "kind": "design"},
 {"id": "radpanel", "name": "복사냉난방 천장 패널", "disc": "mech", "layers": ["cad-rad-panel", "cad-rad-passive"], "keys": "복사 패널 냉난방 천장 수동 패널", "cards": [], "kind": "design"},

 {id:'wc1-review',name:'WC-1 양변기 · 일람표 코드 불일치',disc:'mech',layer:'cad-water-fixture-unmatched',keys:'WC-1 양변기 화장실 누락 정합',cards:[],kind:'design',note:'M309 명칭·접속점 6개. M003 개별 코드 없음 · 수량 합산 금지'},
 {id:'sewer',name:'오수 배관 (S)',disc:'mech',layer:'cad-water-sewer',keys:'오수 하수 오수관 하수관 배관 위생 M302 M-302',cards:[],kind:'design'},
 {id:'drain',name:'배수 배관 (D)',disc:'mech',layer:'cad-water-drain',keys:'배수관 배수 배관 위생 M302 M-302',cards:[],kind:'design'},
 {id:'ventpipe',name:'통기 배관 (V)',disc:'mech',layer:'cad-water-vent',keys:'통기 배관 통기관 M302 M-302',cards:[],kind:'design'},
 {id:'waterunknown',name:'급수·급탕 여부 미확정 선형',disc:'mech',layers:['cad-water-unknown-a','cad-water-unknown-b'],keys:'상수 상수관 급수 급탕 배관 미분류',cards:[],kind:'candidate',note:'M309 미분류 레이어 - 및 -- · 급수·급탕으로 확정하지 않음'},
 {id:'gas2018',name:'3층 도시가스 배관 · 2018 공사 평면 참고',disc:'mech',layer:'cad-gas-2018',keys:'도시가스 가스관 가스배관 SPPG 50A 3층 옥외 2018 연장',cards:[],kind:'candidate',note:'공사 계통도 내 평면 표시 구간만 상대 XY 대조 · 실측/연결/표고 미확정'},
 {id:'rainplan173',name:'빗물처리시설 설계 배치',disc:'mech',layers:['cad-rain-manhole','cad-rain-partition','cad-rain-equipment','cad-rain-pipe'],keys:'우수 빗물 저류조 저장조 맨홀 펌프 여과기 배관 M502 M503 M-502 M-503',cards:[],kind:'design',note:'M502·503 원본 위치 기반 기계 26개 설계 참고 객체. 실제 수량·설치 표고 미확정'},
 {id:'rainpipe',name:'빗물 이용 배관·옥상 배수구',disc:'mech',layers:['cad-water-reuse','cad-rain-drain-symbol'],keys:'우수 우수관 빗물 배관 저류 저장조 옥상 배수구 F-D',cards:[],kind:'candidate'},
 {id:'sprpipe',name:'스프링클러 배관·부속',disc:'fire',layers:['fs-spr-pipe','fs-spr-fitting'],keys:'소방 배관 스프링클러 소화수',cards:[],kind:'design'},
 {id:'hydrantpipe',name:'소화전 배관·입상관',disc:'fire',layers:['fs-hydrant-pipe','fs-riser-candidate131'],keys:'소방 배관 소화전 입상관 소화수',cards:[],kind:'candidate',note:'수평 선형과 입상관 대조 후보 · 실제 수직 연결 미확정'},
 {id:'ground',name:'피뢰·접지 도면 선형',disc:'elec',layer:'el-ground',keys:'피뢰침 피뢰 접지 접지선',cards:[],kind:'design'},
 {id:'tray',name:'전력 케이블트레이',disc:'elec',layer:'el-tray',keys:'전선 전력 배선 케이블트레이',cards:[],kind:'design'},
 {id:'duct',name:'급기·배기·환류 덕트',disc:'mech',layers:['cad-duct-supply','cad-duct-exhaust','cad-duct-return','cad-duct-roof-ea','cad-duct-roof-fan'],keys:'덕트 공조 환기 급기 배기',cards:[],kind:'design'},
 {id:'radiant',name:'복사냉난방 배관·입상관',disc:'mech',layers:['cad-rad-pipe','cad-rad-riser','cad-rad-ceiling-pipe'],keys:'복사 냉난방 배관 냉온수 입상관',cards:[],kind:'design'},

 {id:'light',name:'조명 CAD 기호 전체',disc:'elec',layer:'el-light-symbol',prefix:'CAD-E701-',keys:'전등 조명 LED 등기구 E701',cards:records.filter(r=>r.id.startsWith('LIGHT-')).map(r=>r.id)},
 {id:'outlet',name:'콘센트 CAD 기호 전체',disc:'elec',layer:'el-outlet-symbol',prefix:'CAD-E801-',keys:'콘센트 전열 시스템박스 E801',cards:records.filter(r=>r.id.startsWith('OUTLET-')).map(r=>r.id)},
 {id:'sump',name:'PIT 배수 집수정 참고',disc:'mech',layer:'cad-a102-sump',keys:'집수정 배수 PIT 승강기',cards:['P-104','P-105']},
 {id:'rain',name:'빗물이용 수조 명칭 참고',disc:'mech',layer:'cad-rain-label',prefix:'CAD136-A102-V30',keys:'빗물 우수 저류 저장조 여과 펌프',cards:['RT-101','M-101','M-102','M-103','M-104','M-105','RP-101A/B','RP-102A/B','RP-103A/B','RP-104']},
 {id:'drain-access154',kind:'design',name:'청소구·바닥배수구 관경 표기',disc:'mech',layer:'cad-water-drain-access154',keys:'청소구 바닥배수구 바닥 배수구 점검구 C.O F.D CO FD 관경 50 100 M309',cards:[],note:'M309 지시선 끝점 7개 · Ø50/100 도면 문자 · 실물 위치·수량 미확정'},
 {id:'fixture',kind:'design',name:'지하 1층 위생기구 접속점',disc:'mech',layer:'cad-water-fixture',keys:'양변기 소변기 세면기 화장실 위생기구',cards:[]},

 {id:'erv',name:'전열교환기 CAD 위치',disc:'mech',layer:'cad-erv-unit',prefix:'CAD-M210-',keys:'전열교환기 환기 ERV 급기 배기',cards:['ERV-101','ERV-102','ERV-103','ERV-104']},
 {id:'indoor',name:'냉난방 실내기 CAD 위치',disc:'mech',layer:'cad-hvac-unit',keys:'냉난방 에어컨 실내기 IAC 카세트 덕트',cards:Array.from({length:13},(_,i)=>'IAC-'+(i+1))},
 {id:'outdoor',name:'냉난방 실외기 CAD 위치',disc:'mech',layer:'cad-hvac-outdoor',keys:'냉난방 에어컨 실외기 OAC GHP EHP',cards:['OAC-1','OAC-2','OAC-3']},
 {id:'level',name:'수위 제어 CAD 문자 위치',disc:'mech',layer:'sys-control-label',keys:'수위 조절기 LIC LS 자동제어',cards:['CTRL-LIC-1','CTRL-LIC-2','CTRL-LS-1STEP','CTRL-LS-2STEP']}
].map(g=>({...g,refs:idx.filter(({o})=>(o.layer===g.layer||g.layers?.includes(o.layer))&&(!g.prefix||o.id.startsWith(g.prefix))&&(g.id!=='level'||/^(LIC|LS-1) ·/.test(o.name))).map(r=>r.id)}));
// Candidate-only reference groups used in integrated search.
 for(const [id,name,keys,disc,ids,note] of [
 ['erv-101-b1-159','ERV-101 지하1층 설계 유형 후보','ERV-101 350 전열교환기 준비실','mech',['CAD-M210-106C5D'],'M003·M201 수량 및 M210 풍량 구간 대조 · 실제 위치/형식 미확정'],
 ['erv-104-1f-159','ERV-104 1층 설계 유형 후보','ERV-104 1000 전열교환기 다목적실','mech',['CAD-M210-106CC0','CAD-M210-106CC1'],'M003·M201 1층 2대 및 M210 풍량 구간 대조 · 실제 위치/형식 미확정'],
 ['erv-large-b1-159','지하1층 ERV-103/104 미구분 후보','ERV-103 ERV-104 800 1000 전열교환기','mech',['CAD-M210-106C5C','CAD-M210-106C5E','CAD-M210-106C85'],'3개 중 ERV-103 1대 / ERV-104 2대 설계 잔여 · 개별 매칭 미확정'],
 ['pit-159','PIT 배수펌프 관련 건축 참고','P-104 PIT 배수펌프','arch',['AB1-283bb6cbf660','AB1-f10cb2410545'],'A101 일반 PIT 구조 · 펌프 설치점 아님'],
 ['elevpit-159','승강기 PIT 배수펌프 관련 건축 참고','P-105 승강기 PIT 배수펌프','arch',['AB1-3585f77e89c9'],'A101 ELEV. PIT 평면 외곽 · 펌프 깊이·위치 아님']
 ]){const refs=ids.filter(k=>by.has(k));if(refs.length)typeGroups145.push({id,name,keys,disc,kind:'candidate',refs,cards:[],note})}

const candidate145=new Map();
for(const g of typeGroups145)for(const id of g.cards){let refs=g.refs;
 if(g.id==='erv'){const band=id==='ERV-101'||id==='ERV-102'?'350-500':'800-1000';const fs=id==='ERV-101'?['B1','4F']:id==='ERV-102'?['2F','4F']:id==='ERV-104'?['B1','1F']:['B1','1F','2F','3F','4F'];refs=refs.filter(r=>!matched145.has(r)&&by.get(r).name.includes(band)&&fs.includes(by.get(r).floor))}
 if(g.id==='sump'&&id==='P-105')refs=refs.filter(r=>r!=='CAD166-A101-PIT-SUMP1000');
 if(g.id==='level')refs=refs.filter(r=>id.includes('LIC')?by.get(r).name.startsWith('LIC ·'):by.get(r).name.startsWith('LS-1 ·'));
 if(refs.length)candidate145.set(id,{group:g,refs});
}

// V1.59: M003 schedule and M201 floor counts match M210 capacity groups.
 // Narrow candidate sets only; never assign an installed unit or exact room by elimination.
 const erv159={
 'ERV-101':['CAD-M210-106C5D'],
 'ERV-102':[],
 'ERV-103':['CAD-M210-106C5C','CAD-M210-106C5E','CAD-M210-106C85'],
 'ERV-104':['CAD-M210-106C5C','CAD-M210-106C5E','CAD-M210-106C85','CAD-M210-106CC0','CAD-M210-106CC1']
 };
 const ervGroup159=typeGroups145.find(g=>g.id==='erv');
 for(const [id,pool] of Object.entries(erv159)){
   const refs=pool.filter(k=>ervGroup159?.refs.includes(k)&&!matched145.has(k));
   candidate145.delete(id);
   if(refs.length)candidate145.set(id,{group:ervGroup159,refs});
 }

const directBody=o=>o&&/^equip-/.test(o.layer);
const unique=a=>[...new Set(a)];
for(const [id] of [...(window.eco173Rain?.assets||[]),...(window.eco174?.assets||[])])candidate145.delete(id);
const models=records.map(c=>{
 const row=auditBy.get(c.id),descs=lib.descriptorFor(c.id),refs=unique([...(row?.valid||c.markers||[]),...(extras.get(c.id)||[]),...(row?.possible||[])]).filter(id=>by.has(id));
 return {c,descs,refs,classification:T.asset(c),originalBody:refs.some(id=>directBody(by.get(id)))};
});
// Only individually linked, already-modelled CAD symbols/callouts are enhanced.
// The reference centre remains unchanged. No installation location, size or count is inferred.
const eligible=new Set(['PANEL-P-A','PANEL-P-GH','SF-101','SF-102','EF-101','EF-102','EF-103','GEN-E201','TR-E201','SPEC-W19-DIFF','SPEC-W19-SMOKE','SPEC-W19-CALL','SPEC-W19-HYD','SPEC-W19-EXT','SPEC-W19-REEL','SPEC-W19-EMG','SPEC-W19-SPK','SPEC-W19-LED40','SPEC-W19-LED15']);
let upgraded=0;
for(const r of models){if(!eligible.has(r.c.id)||r.originalBody||!r.descs.length)continue;const d=r.descs.at(-1);
 for(const id of r.refs){const o=by.get(id);if(!o||o.shape142||!(/^(CAD138-M009-|CAD137-A102-B11[67]|CAD81-E501-|W19-)/.test(id)))continue;
  const old=o.box.slice(),center=[0,1,2].map(i=>(old[i]+old[i+3])/2),isSymbol=id.startsWith('W19-'),max=isSymbol?.48:.90,k=max/Math.max(...d.ratio),[w,l,h]=d.ratio.map(v=>v*k);
  // Colour distinguishes reference glyphs from installed equipment; all dimensions display-only.
  const color=isSymbol?d.color:[.48,.32,.73],g=mesh.make(d.mesh,w,l,h,color,center[0],center[1],center[2]-h/2);
  if(!g.v.length||!Array.from(g.v).every(Number.isFinite))continue;
  const box=[0,1,2].map(i=>Math.min(...Array.from(g.v).filter((_,j)=>j%3===i))).concat([0,1,2].map(i=>Math.max(...Array.from(g.v).filter((_,j)=>j%3===i))));
  o.original142={box:old,v:o.v,ind:o.ind,parts:o.parts};Object.assign(o,g,{box,shape142:r.c.id});
  const note=(isSymbol?'2019 도면 개별 기호 중심':'설계 문자·공간 지시점')+'에 연결한 축소 입체 참고기호입니다. 기존 CAD 중심 좌표 유지. 설치 중심·외형·크기·방향·수량은 확정하지 않습니다.';
  o.name+=' · 입체 참고';o.reviewAction=[o.reviewAction,note].filter(Boolean).join(' / ');o.review=[o.review,note].filter(Boolean).join(' / ');upgraded++;
 }
}
// Existing projected plan symbol centres are preserved. Envelope is display-only.
const ervMesh=lib.descriptorFor('ERV-101').at(-1);let upgraded145=0;
for(const id of typeGroups145.find(g=>g.id==='erv').refs){const o=by.get(id);if(!o||!ervMesh||o.shape142)continue;const old=o.box.slice(),center=[0,1,2].map(i=>(old[i]+old[i+3])/2),k=.85/Math.max(...ervMesh.ratio),[w,l,h]=ervMesh.ratio.map(x=>x*k),g=mesh.make('erv',w,l,h,[.14,.53,.57],center[0],center[1],center[2]-h/2);if(!g.v.length||!Array.from(g.v).every(Number.isFinite))continue;
const box=[0,1,2].map(i=>Math.min(...Array.from(g.v).filter((_,j)=>j%3===i))).concat([0,1,2].map(i=>Math.max(...Array.from(g.v).filter((_,j)=>j%3===i))));o.original142={box:old,v:o.v,ind:o.ind,parts:o.parts};Object.assign(o,g,{box,shape145:true});o.reviewAction=[o.reviewAction,'M210 CAD 기호 중심의 입체 참고 형상 · 높이·외함 규격·개별 설치 모델은 현장 확인 필요'].filter(Boolean).join(' / ');upgraded145++;
}
const stat=r=>!r.descs.length?'no-shape':r.descs.every(d=>d.conceptOnly)?(r.refs.length?'concept-linked':'concept'):r.originalBody?'body':r.refs.some(id=>by.get(id)?.shape142||by.get(id)?.shape145||by.get(id)?.shape146||by.get(id)?.shape149||by.get(id)?.shape173)?'reference':r.refs.length?'marker':'unplaced';
const rows=models.map(r=>({...r,status:stat(r)})),tags={body:'건물 외형 참조',reference:'도면기호 입체 참조',marker:'CAD 기호 위치',unplaced:'좌표 미연계', 'no-shape':'형상 미등록',concept:'개념 모형 · 좌표 미연계','concept-linked':'개념 모형 · 위치 참고'},color={arch:'#536a88',mech:'#187c87',elec:'#a96c07',fire:'#c12e3d',unclassified:'#64748b'};
const e=(tag,t,cls)=>{const n=document.createElement(tag);if(t!=null)n.textContent=t;if(cls)n.className=cls;return n},b=(t,fn)=>{const n=e('button',t);n.type='button';n.onclick=fn;return n},option=(sel,v,n)=>{const o=e('option',n);o.value=v;sel.append(o)};
const css=e('style');css.textContent=`
.m142{background:#fff;border:1px solid #cddae6;border-radius:10px;padding:10px;margin:8px 0;min-width:0}.m142 h3{font-size:15px;margin:0 0 6px}.m142 p{font-size:12px;margin:5px 0;color:#54687c;overflow-wrap:anywhere}.m142 .m142stats{display:flex;gap:5px;flex-wrap:wrap;margin:5px 0}.m142stats button{flex:1 1 77px;font-size:12px;padding:5px;min-height:38px;text-align:center;border:1px solid #d7e1ec;border-radius:6px;background:#f5f8fc;color:#33465b}.m142stats button strong{display:block;font-size:17px}.m142stats button[aria-pressed=true]{outline:2px solid #305c94;background:#edf4ff}.m142 select,.m142 input{width:100%;min-height:36px;margin:4px 0}.m142card{border:1px solid #d8e1eb;border-left:4px solid var(--mcolor);border-radius:7px;padding:6px;margin:5px 0;display:grid;grid-template-columns:76px minmax(0,1fr);gap:6px;align-items:center}.m142card canvas{width:76px;height:62px;border-radius:5px;background:#e7eef4}.m142card strong{display:block;font-size:13px;overflow-wrap:anywhere}.m142card small{display:block;font-size:11px;color:#56677a}.m142card button{min-height:30px;font-size:11px;padding:4px 6px;margin:3px 3px 0 0;white-space:normal}.m142nav{display:flex;gap:5px;align-items:center;justify-content:space-between}.m142nav button{min-height:32px;font-size:12px}.m142summary{display:flex;gap:7px;align-items:center;flex-wrap:wrap;margin:5px 0;color:#334c69;font-size:12px}.m142summary button{font-size:12px;min-height:34px}.m142detail canvas{width:100%;max-width:300px;aspect-ratio:1.6;display:block}.m142detail{background:#f2f6fa;border-radius:7px;padding:8px;margin:6px 0}.m142detail[hidden]{display:none!important}.m142 .m142status{font-weight:600}.m142 .m142status.unplaced{color:#8a570b}.m142 .m142status.reference{color:#6c439c}
`;document.head.append(css);
const root=e('section',null,'m142');root.id='modelCoverage142';root.setAttribute('aria-label','건물 모델과 설비 입체 형상 연결');const head=e('h3','설비 3D 형상'),stats=e('div',null,'m142stats'),q=e('input'),sel=e('select'),status=e('p'),list=e('div'),detail=e('div',null,'m142detail'),nav=e('div',null,'m142nav');q.type='search';q.placeholder='설비명·관리번호';q.setAttribute('aria-label','설비 형상 검색');sel.setAttribute('aria-label','형상 공종');for(const [k,n] of [['all','전체 설비 공종'],['selected','현재 표시 공종'],...T.catalog.map(x=>[x.id,x.name])])option(sel,k,n);
let filter='has-shape',page=0,activeDetail='',reviewIds=null,reviewLabel='';const prev=b('이전',()=>{page--;render()}),next=b('다음',()=>{page++;render()}),pager=e('span');nav.append(prev,pager,next);root.append(head,stats,e('p','도면·대장 관리카드 기준. 좌표 미연계 형상은 별도 참고이며, 실제 위치로 임의 배치하지 않습니다.'),sel,q,status,list,nav,detail);detail.hidden=true;
const review=e('details'),reviewBody=e('div');review.append(e('summary','좌표 미연계·개념 모형 정합 현황'),reviewBody);root.insertBefore(review,sel);review.id='unplacedReview152';const reviewReset=b('전체 형상으로 복귀',()=>{reviewIds=null;reviewLabel='';filter='has-shape';page=0;render()});reviewReset.hidden=true;root.insertBefore(reviewReset,sel);
for(const disc of T.catalog){const rr=rows.filter(r=>r.classification.d===disc.id),unplaced=rr.filter(r=>r.status==='unplaced').length,concept=rr.filter(r=>r.status==='concept'||r.status==='concept-linked').length,missing=rr.filter(r=>r.status==='no-shape').length;if(unplaced||concept||missing){const line=e('p',disc.name+' · 좌표 미연계 '+unplaced+' / 개념 모형 '+concept+' / 형상 미등록 '+missing);if(unplaced)line.append(b('미배치 보기',()=>{reviewIds=null;reviewLabel='';sel.value=disc.id;filter='unplaced';page=0;render()}));if(rr.some(r=>r.status==='concept'))line.append(b('개념·미배치',()=>{sel.value=disc.id;filter='concept';page=0;render()}));if(rr.some(r=>r.status==='concept-linked'))line.append(b('개념·위치참고',()=>{sel.value=disc.id;filter='concept-linked';page=0;render()}));if(missing)line.append(b('미등록 보기',()=>{sel.value=disc.id;filter='no-shape';page=0;render()}));reviewBody.append(line)}}
reviewBody.append(e('p','M201·M210 B1 대강당 ERV-104 설계 유형 기호 2개 연결. E701·E801 원본은 AC1024 형식으로 현재 해석기 미지원. 조명 개념 모형은 광원·정격 설명용이며 개별 기호 매칭 아님. M302·M501~503의 급수·우수·저류조는 추가 정합 필요.'));
const search=$('page-viewer').querySelector('.u139search');if(search)search.before(root);else $('scene').after(root);
const summary=e('div',null,'m142summary');summary.id='shapeSummary142';const sumText=e('strong'),goto=b('설비 형상·누락 확인',()=>{root.scrollIntoView({block:'start'});q.focus()});summary.append(sumText,goto);$('scene').before(summary);
function drawShape(cv,d){const ctx=cv.getContext('2d');if(!ctx)return;const g=mesh.make(d.mesh,...d.ratio,d.color),W=cv.width,H=cv.height,scale=Math.min(W,H)*.83/Math.hypot(...d.ratio),az=-.72,el=.57,ca=Math.cos(az),sa=Math.sin(az),ce=Math.cos(el),se=Math.sin(el),R=[ca,sa,0],U=[-sa*se,ca*se,ce],F=[sa*ce,-ca*ce,se],dot=(a,b)=>a.reduce((x,y,i)=>x+y*b[i],0),project=p=>[W/2+scale*dot(p,R),H/2-scale*dot(p,U)],tri=[];ctx.fillStyle='#e7eef4';ctx.fillRect(0,0,W,H);for(const [po,pc,io,ic,c] of g.parts)for(let i=io;i<io+ic;i+=3){const ps=[0,1,2].map(j=>{const k=po+3*g.ind[i+j];return[g.v[k],g.v[k+1],g.v[k+2]-d.ratio[2]/2]});tri.push({z:ps.reduce((s,p)=>s+dot(p,F),0),p:ps.map(project),c:'rgb('+c.map(x=>Math.round(x*255)).join(',')+')'})}tri.sort((a,b)=>a.z-b.z);for(const t of tri){ctx.fillStyle=t.c;ctx.beginPath();t.p.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fill()}}
function preview(r){const parent=root.closest('details');if(parent)parent.open=true;activeDetail=r.c.id;detail.hidden=false;detail.replaceChildren(e('strong',r.c.name),e('p',tags[r.status]+' · '+r.c.location));if(r.descs.length){detail.append(e('p',r.descs.at(-1).note||''));const cv=e('canvas');cv.width=400;cv.height=250;cv.setAttribute('role','img');cv.setAttribute('aria-label',r.c.name+' 독립 설비 참고 형상');detail.append(cv);drawShape(cv,r.descs.at(-1));if(r.descs.length>1){const v=e('select');for(const d of r.descs)option(v,d.key,d.name);v.value=r.descs.at(-1).key;v.onchange=()=>drawShape(cv,r.descs.find(d=>d.key===v.value));detail.append(v)}}
 const addGroup=(ids,meta)=>{if(!ids?.length)return;const sel=e('select');sel.setAttribute('aria-label',meta.kind==='candidate'?'유형 후보 표시 층':'기호 표시 층');const floors=[...new Set(ids.map(id=>by.get(id).floor))];for(const f of floors)option(sel,f,(P.names[f]||f)+' · '+ids.filter(id=>by.get(id).floor===f).length+'개 기호');if(floors.length>1)option(sel,'CORE','본체 전체 · '+ids.length+'개 기호');if(floors.includes(scope))sel.value=scope;else if(scope==='CORE'&&floors.length>1)sel.value='CORE';detail.append(e('p',meta.label+' · '+ids.length+'개 CAD 참조 (설치 수량 아님)'),sel,b(meta.kind==='candidate'?'해당 층 후보 보기':'해당 층 기호 보기',()=>window.eco140.showRefs(ids.filter(id=>sel.value==='CORE'||by.get(id).floor===sel.value),sel.value,r.c.name,meta.disc,meta.kind)))};
 if(linkedFire144.has(r.c.id))addGroup(linkedFire144.get(r.c.id),groupMeta145.get(r.c.id));
 const cand=candidate145.get(r.c.id);if(cand)addGroup(cand.refs,{disc:cand.group.disc,label:cand.group.id==='rain'||cand.group.id==='sump'?'관련 설비 구역 참고 · 개별 위치 미연계':'유형 후보 · 개별 관리번호 미연계',kind:'candidate'});
 const scheduleNote={'EF-105':'M201 계통도: B1·1F·4F 각각 x2 표기(총 6); M003 사양 200 CMH. 설치 실물 및 개별 좌표는 미확정.','EF-106':'M201 계통도: 1F x1 + x2 표기(총 3); M003 사양 500 CMH. 설치 실물 및 개별 좌표는 미확정.','EF-107':'M201 계통도: B1 주차장 기류유인팬 x2 표기; M003 사양 1,800 CMH. 설치 실물 및 개별 좌표는 미확정.'};if(scheduleNote[r.c.id])detail.append(e('p',scheduleNote[r.c.id]));if(window.eco153)detail.append(window.eco153.panel(r.c.id,{direct:false,candidates:false}));detail.append(e('p',r.c.spec||'사양 미기록'),e('p','도면 근거: '+(r.c.source||'미기록')),b('설비관리 보기',()=>api.go(r.c.id)),b('닫기',()=>{detail.hidden=true;activeDetail=''}));detail.scrollIntoView({block:'nearest'})}
function openRef(r){if(linkedFire144.has(r.c.id)||candidate145.has(r.c.id)){preview(r);return}const id=r.refs.find(id=>directBody(by.get(id)))||r.refs.find(id=>by.get(id)?.shape142)||r.refs[0];if(id){if(!window.eco140.focusRef(by.get(id)))viewer.openModel(by.get(id))}}
function scopeRows(){const k=sel.value,ctx=window.eco140?.context(),selectedD=ctx?.viewStyle==='single'?[ctx.d]:ctx?.checked||[];return rows.filter(r=>k==='all'||k==='selected'&&selectedD.includes(r.classification.d)||k===r.classification.d)}
const cats=[['has-shape','형상 전체'],['body','외형 참조'],['reference','입체 기호'],['marker','CAD 기호'],['unplaced','미배치'],['concept','개념·미배치'],['concept-linked','개념·위치참고'],['no-shape','형상 없음']];
function render(){const base=scopeRows().filter(r=>!reviewIds||reviewIds.has(r.c.id)),counts=Object.fromEntries(cats.map(([k])=>[k,base.filter(r=>k==='has-shape'?r.descs.length:r.status===k).length]));stats.replaceChildren();for(const [k,n] of cats){const z=b(n,()=>{reviewIds=null;reviewLabel='';filter=k;page=0;render()});z.prepend(e('strong',counts[k]));z.setAttribute('aria-pressed',String(filter===k));stats.append(z)}
 const words=q.value.trim().toLowerCase().split(/\s+/).filter(Boolean),found=base.filter(r=>(filter==='has-shape'?r.descs.length:r.status===filter)&&words.every(w=>[r.c.id,r.c.name,r.c.kind,r.c.location,r.c.source,r.c.spec].join(' ').toLowerCase().includes(w)));page=Math.max(0,Math.min(page,Math.ceil(found.length/5)-1));reviewReset.hidden=!reviewIds;status.textContent=(reviewLabel?reviewLabel+' · ':'')+found.length+'개 관리카드 · 실제 장비 수량 아님';list.replaceChildren();for(const r of found.slice(page*5,page*5+5)){const box=e('article',null,'m142card');box.style.setProperty('--mcolor',color[r.classification.d]||color.unclassified);const cv=e('canvas');cv.width=152;cv.height=124;cv.setAttribute('aria-label',r.c.name+' 참고 형상');if(r.descs.length)drawShape(cv,r.descs.at(-1));else{const c=cv.getContext('2d');if(c){c.fillStyle='#e7eef4';c.fillRect(0,0,152,124);c.fillStyle='#5e7185';c.font='20px sans-serif';c.textAlign='center';c.fillText('미등록',76,67)}}const info=e('div');info.append(e('strong',r.c.name),e('small',r.c.location||'위치 미확정'),e('small',tags[r.status],'m142status '+r.status),e('small',r.c.source||'도면 근거 미기록'));info.append(b('형상·정보',()=>preview(r)));if(r.refs.length||candidate145.has(r.c.id))info.append(b(r.refs.length?'3D 위치':'CAD 유형 후보',()=>openRef(r)));box.append(cv,info);list.append(box)}if(!found.length)list.append(e('p','선택 조건에 해당하는 카드 없음'));pager.textContent=(page+1)+' / '+Math.max(1,Math.ceil(found.length/5));prev.disabled=page===0;next.disabled=(page+1)*5>=found.length;
}
q.oninput=sel.onchange=()=>{page=0;detail.hidden=true;render()};
const totals=Object.fromEntries(cats.map(([k])=>[k,rows.filter(r=>k==='has-shape'?r.descs.length:r.status===k).length]));sumText.textContent='설비 형상 '+totals['has-shape']+'개 카드 · 건물 참조 '+(totals.body+totals.reference+totals.marker+totals['concept-linked'])+' · 좌표 미연계 '+(totals.unplaced+totals.concept)+' (개념 '+(totals.concept+totals['concept-linked'])+')';render();
window.eco142={catalog:()=>rows.map(r=>({id:r.c.id,name:r.c.name,kind:r.c.kind,location:r.c.location,source:r.c.source,spec:r.c.spec,d:r.classification.d,status:r.status,statusLabel:tags[r.status],refs:r.refs.map(id=>({id,floor:by.get(id).floor,rk:designRoom145.get(id)||by.get(id).rk})),group:linkedFire144.has(r.c.id),groupKind:groupMeta145.get(r.c.id)?.kind,candidates:(candidate145.get(r.c.id)?.refs||[]).map(id=>({id,floor:by.get(id).floor})),hasShape:!!r.descs.length,conceptOnly:r.status==='concept'||r.status==='concept-linked'})),open:id=>{const r=rows.find(r=>r.c.id===id);if(r)openRef(r)},preview:id=>{const r=rows.find(r=>r.c.id===id);if(r)preview(r)},byObject:id=>rows.filter(r=>r.refs.includes(id)).map(r=>({id:r.c.id,name:r.c.name,status:tags[r.status],spec:r.c.spec,source:r.c.source})),candidateByObject:id=>rows.filter(r=>candidate145.get(r.c.id)?.refs.includes(id)).map(r=>({id:r.c.id,name:r.c.name,spec:r.c.spec,source:r.c.source})),typeGroups:()=>typeGroups145.map(g=>({...g,refs:g.refs.map(id=>({id,floor:by.get(id).floor}))})),reviewFilter:(ids,label)=>{reviewIds=new Set(ids);reviewLabel=label;sel.value='all';q.value='';filter='has-shape';page=0;detail.hidden=true;render();const parent=root.closest('details');if(parent)parent.open=true;list.scrollIntoView({block:'nearest'})},refresh:()=>{if(sel.value==='selected')render()},counts:()=>({...totals,upgraded,upgraded145,designMatches:matched145.size,candidateCards:candidate145.size,linkedAll:rows.filter(r=>r.refs.length).length,fixtureRefs:(window.eco146Geometry||[]).length+(window.eco147Geometry||[]).length,marker:rows.filter(r=>r.status==='marker').length,all:rows.length})};
if(window.eco83.current()==='viewer'){rebuild()}
})();

