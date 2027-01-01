(()=>{'use strict';
const catalog=[
 {id:'arch',name:'건축',code:'A',topics:[['structure','벽체·기둥·구조','A-102~108 · A-301~'],['floor','바닥·천장·지붕','A-102~108 · 단면도'],['openings','문·창호','건축 평면·창호도'],['access','계단·난간·출입','건축 평면·단면도'],['site','대지·조경·외부','배치·조경도']]},
 {id:'mech',name:'기계',code:'M',topics:[['hvac','냉난방·공조','M-003 · M-101~112'],['vent','환기·덕트','M-009 · M-201~214'],['radiant','복사냉난방','복사냉난방 설계도'],['water','급수·급탕·저수조','M-008 · M-301~310 · M-801~802'],['drain','배수·오수·통기','M-301~310 · C-013~014'],['rain','우수·저류·빗물이용','M-501~503 · C-010~012'],['gas','가스','M-002 · M-301'],['control','자동제어·동파방지','M-601~602 · M-701~716'],['review','기계 미분류·확인 필요','개별 설계 근거']]},
 {id:'elec',name:'전기',code:'E',topics:[['power','수변전·발전기·분전반','E-201 · E-401~'],['lighting','조명·전등','전등 설비 평면도'],['outlet','콘센트·전열','전열 설비 평면도'],['ground','피뢰·접지','E-901~911 · E-1201~1203'],['solar','태양광 발전','A-107~108 · 태양광 상세'],['comm','통신·방송(일반)','통신 설계도'],['review','전기 미분류·확인 필요','개별 설계 근거']]},
 {id:'fire',name:'소방',code:'MF · 소방 전기',topics:[['spr','스프링클러·배관','MF-003~011'],['hydrant','소화전·소화펌프·소화용수','MF-003~011'],['ext','소화기·피난기구','소방 평면도'],['detect','감지기·발신기·경보','소방 전기 평면도'],['exit','유도등·비상조명','소방 전기 평면도'],['broadcast','비상방송·시각경보','소방 전기 평면도'],['review','소방 미분류·확인 필요','개별 설계 근거']]}
];
const pick=(d,t)=>({d,t}),txt=x=>String(x??''),has=(s,r)=>r.test(s);
function asset(r){const id=txt(r.id).toUpperCase(),n=txt(r.name)+' '+txt(r.kind),s=txt(r.source),loc=txt(r.location),a=n+' '+s;
 if(id==='BOILER-REF-B1')return pick('mech','water');
 if(/FIRE|^FP-FIRE|^SPEC-W19-(?:DIFF|SMOKE)/.test(id)||/소방|소화|스프링클러|비상방송|유도등|감지기|시각경보|완강기/.test(n)&&!/덕트용|자동제어/.test(n)||/^MF[-\s]?\d/i.test(s)){
 if(/스프링클러/.test(n)||/FIRE-DESIGN-(?:UP|DOWN|COMBINED)/.test(id))return pick('fire','spr');
 if(/소화펌프|소화전|소화용수|가압송수/.test(n)||/HYD/.test(id))return pick('fire','hydrant');
 if(/소화기|완강기|피난기구/.test(n))return pick('fire','ext');
 if(/유도등|비상조명/.test(n))return pick('fire','exit');
 if(/비상방송|시각경보/.test(n))return pick('fire','broadcast');
 if(/감지|발신|경보|종단저항|수신기/.test(n))return pick('fire','detect');return pick('fire','review')}
 if(/체육관 EHP/i.test(id)||/EHP/.test(n)&&/실외기/.test(n))return pick('mech','hvac');
 if(/^(WC-|UR-|LAV-|FIX-|SS-|SH-|CK-)/.test(id))return pick('mech','water');
 if(/^SPEC-W19-(EMG|SPK)$/.test(id))return pick('fire',id.endsWith('EMG')?'exit':'broadcast');
 if(/^SPEC-W19-COMM-/.test(id))return pick('elec','comm');
 if(/태양광|인버터/.test(n)||/^PV-/.test(id))return pick('elec','solar');
 if(/피뢰|접지/.test(n))return pick('elec','ground');
 if(/분전반|배전반|변압기|발전기|동력제어반|수변전|전력장비|MCC|EPS/.test(n)||/^(PANEL|TR-|GEN-|MCC)/.test(id))return pick('elec','power');
 if(/^ERV-/.test(id)||/전열교환기/.test(n))return pick('mech','vent');
 if(/^IAC-1[23]$/.test(id))return pick('mech','vent');
 if(/^(IAC-|OAC-)/.test(id))return pick('mech','hvac');
 if(/조명|전등|LED/.test(n))return pick('elec','lighting');
 if(/콘센트|전열|전선릴/.test(n))return pick('elec','outlet');
 if(/통신|일반 방송/.test(n))return pick('elec','comm');
 if(/우수|빗물|저류/.test(n)||/^(RP-|RT-|V-30|M-10[1-5])/.test(id))return pick('mech','rain');
 if(/복사냉난방|복사 냉|바닥 코일|천장 패널/.test(n)||/^(HP-|CP-|FP-|DP-|HPP-)/.test(id))return pick('mech','radiant');
 if(/가스관|가스배관/.test(n))return pick('mech','gas');
 if(/자동제어|동파방지|관제/.test(n)||/^CTRL-/.test(id))return pick('mech','control');
 if(/환기|급기|배기|송풍|전열교환|덕트/.test(n)||/^(SF-|EF-|ERV-)/.test(id))return pick('mech','vent');
 if(/배수|오수|통기|집수정/.test(n)||/^P-10[2-5]/.test(id))return pick('mech','drain');
 if(/급수|급탕|저수|위생기구|위생·급탕/.test(n)||/^(P-101|T-101)/.test(id))return pick('mech','water');
 if(/냉난방|공조|실외기|실내기|히트펌프|GHP|EHP/.test(n)||/^(AHU|CDU|GHP|EHP)/.test(id))return pick('mech','hvac');
 if(/^E[-\s]?\d/i.test(s)||/전기/.test(n))return pick('elec','review');if(/^M[-\s]?\d/i.test(s)||/기계/.test(n))return pick('mech','review');
 return pick('unclassified','review');
}
function object(o){const l=txt(o.layer),g=txt(o.group),n=txt(o.name),src=txt(o.src);
 if(o.id==='EQ106-BOILER')return pick('mech','water');
 if(l==='sys-pump-label')return pick('fire','hydrant');
 if(l==='sys-control-label')return pick('mech','control');
 if(l==='sys-mep-label'){const a=asset({name:n,source:src,kind:'기계'});return a.d==='unclassified'?pick('mech','review'):a}
 if(/^pv-/.test(l)||g==='PV_RF')return pick('elec','solar');
 if(/^fs-|^equip-fire|^sys-fire-label/.test(l)||g.startsWith('FIRE_')){
 if(/spr/.test(l)||l==='fs-valve')return pick('fire','spr');if(/hydrant/.test(l))return pick('fire','hydrant');if(/extinguisher|escape/.test(l))return pick('fire','ext');if(/smoke|heat|alarm/.test(l))return pick('fire','detect');if(/exit|emergency-light/.test(l))return pick('fire','exit');if(/broadcast|visual/.test(l))return pick('fire','broadcast');const a=asset({name:n,kind:'소방',source:src});return a.d==='fire'?a:pick('fire','review')}
 if(/^el-|^equip-electric|^sys-panel-label|^cad-a102-room|^cad-ground/.test(l)||g.startsWith('ELECTRIC_')){
 if(/ground/.test(l))return pick('elec','ground');if(/light/.test(l))return pick('elec','lighting');if(/outlet/.test(l))return pick('elec','outlet');if(/tray|feeder|panel|power|cad-a102-room/.test(l))return pick('elec','power');const a=asset({name:n,kind:'전기',source:src});return a.d==='elec'?a:pick('elec','review')}
 if(l==='cad-water-fixture-unmatched')return pick('mech','water');
 if(/^cad-water-unknown/.test(l))return pick('mech','review');
 if(/^cad-water-(?:sewer|drain|vent)|^cad-a102-sump/.test(l))return pick('mech','drain');
 if(/^cad-rain|^cad-water-reuse/.test(l))return pick('mech','rain');
 if(/^cad-water-|^cad-a102-tank/.test(l))return pick('mech','water');
 if(/^cad-m009-|^cad-erv|^cad-duct|^cad-hall|^hvac-duct/.test(l))return pick('mech','vent');
 if(/^cad-rad|^rad-/.test(l)||g.startsWith('RADIANT_'))return pick('mech','radiant');
 if(/^(cad-hvac-(?:control|communication))/.test(l))return pick('mech','control');
 if(/^hvac-|^cad-hvac|^equip-hvac|^equip-label-hvac/.test(l)||g.startsWith('HVAC_'))return pick('mech','hvac');
 if(/^equip-mech|^equip-label-mech|^sys-pump-label/.test(l)||g.startsWith('CADHVAC_')){const a=asset({name:n,source:src,kind:'기계'});return a.d==='unclassified'?pick('mech','review'):a}
 if(/^(wall|column|structure)$|^column-/.test(l))return pick('arch','structure');
 if(/^(floor|roof|parapet|b1-ceiling)$/.test(l))return pick('arch','floor');
 if(/^(door|window|opening|facade)(?:$|-)/.test(l))return pick('arch','openings');
 if(/^(stair|railing|external-access)$/.test(l))return pick('arch','access');
 if(/^(land-|site-|civil-)/.test(l)||g==='SITE'||g==='ACCESS')return pick('arch','site');
 if(/^(other|woodlab-boundary-review)$/.test(l))return pick('arch','structure');
 if(g.startsWith('CADHVAC_')||g.startsWith('HVAC_')||g.startsWith('RADIANT_'))return pick('mech','review');
 return pick('unclassified','review');
}
const find=(d,t)=>catalog.find(x=>x.id===d)?.topics.find(x=>x[0]===t),match=(r,d,t)=>r.d===d&&(!t||r.t===t),label=(d,t)=>find(d,t)?.[1]||catalog.find(x=>x.id===d)?.name||'전체';
window.ecoTax140={catalog,asset,object,match,label,find};
})();

