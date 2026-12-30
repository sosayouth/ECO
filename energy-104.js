"use strict";
/* ECO:ON V1.05: public aggregate evidence only; no customer or account identifiers. */
window.ECOEnergy=(()=>{
 const E={period:"2026.11.05~12.04",days:30,amount:3948260,quantity:12985,contract:600,billing:180,peak:136,base:1497600,energy:1829937,climate:116865,fuel:64925,lagging:-14976,leading:8985,subtotal:3503336,vat:350334,fund:94590,pfLag:97,pfLead:92,previous:8611,lastYear:13085,loads:[4474,4805,3706],rates:[94.3,140.4,197.9]};
 const G={period:"2026.11.11~12.08",days:28,amount:1365520,quantity:990.8186,heat:42409.0177,heatUnit:42.802,correction:.9938,readNow:46174,readPrev:45177,printedReading:991,energy:1237040,meter:4350,vat:124139,rounding:-9,previous:363.7308,lastYear:1501.242,rates:[29.2200,30.1222,20.6096]};
 const tariff={winter:[94.3,140.4,197.9],spring:[87.3,109.8,140.5],summer:[87.3,140.2,222.3]};
 const factor=.433, vat=.10, fund=.027, add=14, mix=E.loads.map(x=>x/E.quantity), seasons={winter:"겨울철",spring:"봄·가을철",summer:"여름철"};
 const f=(n,d=0)=>Number.isFinite(n)?n.toLocaleString("ko-KR",{maximumFractionDigits:d}):"—", money=n=>f(n)+"원", num=(n,d=2)=>f(n,d), total=a=>a.reduce((s,x)=>s+x,0), season=m=>m<=2||m>=11?"winter":m>=6&&m<=8?"summer":"spring";
 const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
 function section(t){const a=el("article",null,"card section");a.append(el("h2",t));return a}
 function p(a,x,c="muted"){a.append(el("p",x,c))}
 function table(a,headers,rows){const w=el("div",null,"tablewrap"),t=el("table"),th=el("thead"),hr=el("tr"),tb=el("tbody");headers.forEach(x=>hr.append(el("th",x)));th.append(hr);for(const row of rows){const tr=el("tr");row.forEach(x=>tr.append(el("td",String(x))));tb.append(tr)}t.append(th,tb);w.append(t);a.append(w)}
 function cards(a,items){const g=el("div",null,"grid facility-metrics");for(const [title,value,note] of items){const c=el("div",null,"annual-tile");c.append(el("span",title),el("strong",value),el("small",note,"muted"));g.append(c)}a.append(g);return g}
 function url(a,title,href){const x=el("a",title);x.href=href;x.target="_blank";x.rel="noopener noreferrer";a.append(x)}
 function field(a,title,opts,initial,change){const l=el("label",title),s=el("select");for(const [v,t] of opts){const o=el("option",t);o.value=v;s.append(o)}s.value=initial;l.append(s);a.append(l);s.onchange=()=>change(s.value);return s}
 function pvShares(profile){return profile==="low"?[1,0,0]:profile==="mid"?[0,1,0]:profile==="high"?[0,0,1]:mix}
 function pvWeighted(key,profile){const shares=pvShares(profile);return total(tariff[key].map((x,i)=>x*shares[i]))}
 function pvMultiplier(tax){return tax?1+vat+fund:1}
 function pvRate(key,profile,tax){return (pvWeighted(key,profile)+add)*pvMultiplier(tax)}
 function pvStats(rows,ratio=1,profile="mix",tax=true,carbonPrice=10000){
  const calc=rs=>{const gen=total(rs.map(r=>r.generation)),used=gen*ratio;const cost=total(rs.map(r=>{const rate=pvWeighted(season(+r.date.slice(5,7)),profile)+add;return r.generation*ratio*rate*pvMultiplier(tax)}));return {gen,used,cost,carbon:used*factor/1000,value:used*factor/1000*carbonPrice}};
  return {all:calc(rows),actual:calc(rows.filter(r=>r.actual)),estimated:calc(rows.filter(r=>!r.actual))};
 }
 function pvEvidence(a,rows,z,ratio,profile,tax,price){
  const r=z.all,shares=pvShares(profile),periods=[...new Set(rows.map(x=>x.date.slice(0,7)))].sort();
  const e=el("section",null,"section");a.append(e);e.append(el("h3","태양광 예산 절감액 산출근거·산식"));
  p(e,"산정 대상: "+periods.map(x=>x.slice(0,4)+"."+x.slice(5)).join(", ")+" · 발전 기록이 있는 기간만 산정. 연간 확정 절감액 아님.");
  p(e,"설비 근거: 106.26 kWp 태양광 발전설비(사용전검사 확인서 및 2026.12.22 모니터 표기). ESS·매전·역송 기능이 없는 것으로 현장 전달받았으나 자가소비율은 별도 계측 전까지 가정값입니다. 설비 용량 자체가 아니라 발전 기록을 산식에 사용합니다.");
  const formula=el("div",null,"notice");e.append(formula);
  p(formula,"① 자가소비량 = 발전량 × 자가소비율 = "+num(r.gen,1)+" kWh × "+ratio+"% = "+num(r.used,1)+" kWh","");
  p(formula,"② 회피단가 = (계절별 경부하·중간부하·최대부하 요금의 가중평균 + 기후환경요금 9원 + 연료비조정요금 5원) × "+(tax?"(1 + 부가세 0.10 + 기금 0.027) = 가산계수 1.127":"1 (세금·기금 제외)"),"");
  p(formula,"③ 예상 절감액 = Σ(월별 발전량 × 자가소비율 × 해당 계절 회피단가) = "+money(r.cost),"");
  p(e,"요금제: 2026년 12월 전기요금 고지서의 일반용(을) 고압A 선택Ⅱ · 검침기간 "+E.period+". 시간대별 실제 태양광 발전량이 없어 기본값은 아래 구매전력 비중을 대용합니다.");
  table(e,["시간대","12월 구매량(kWh)","구매전력 비중","현재 적용 비중"],["경부하","중간부하","최대부하"].map((n,i)=>[n,f(E.loads[i]),num(mix[i]*100,2)+"%",num(shares[i]*100,2)+"%"]).concat([["합계",f(E.quantity),"100%","100%"]]));
  table(e,["계절(월)","경부하","중간부하","최대부하","가중평균","최종 회피단가(원/kWh)"],[["winter","겨울(11~2월)"],["spring","봄·가을(3~5, 9~10월)"],["summer","여름(6~8월)"]].map(([k,n])=>[n,...tariff[k].map(x=>num(x,2)),num(pvWeighted(k,profile),4),num(pvRate(k,profile,tax),4)]));
  p(e,"계절별 발전량을 합산한 계산 내역:");
  const groups=["winter","spring","summer"].map(k=>[k,pvStats(rows.filter(x=>season(+x.date.slice(5,7))===k),ratio/100,profile,tax,price).all]).filter(([k,x])=>rows.some(y=>season(+y.date.slice(5,7))===k));
  table(e,["계절","발전량(kWh)","자가소비량(kWh)","회피단가(원/kWh)","예상 절감액(원)"],groups.map(([k,x])=>[seasons[k],num(x.gen,1),num(x.used,1),num(pvRate(k,profile,tax),4),f(x.cost)]).concat([["합계",num(r.gen,1),num(r.used,1),r.used?num(r.cost/r.used,4):"—",f(r.cost)]]));
  p(e,"합계 = "+groups.map(([k,x])=>f(x.cost)+"원("+seasons[k]+")").join(" + ")+" ≈ "+money(r.cost)+". 단가와 개별 금액은 표시용 반올림이며 합계는 반올림 전 계산값을 사용합니다.");
  p(e,"발전 실측 기록에 따른 추정 절감액 "+money(z.actual.cost)+" / 월평균 보정 발전량에 따른 추정 절감액 "+money(z.estimated.cost)+". 기본요금·역률 조정·매전수익·설비 설치 및 유지비는 포함하지 않으며, 이미 납부한 요금에서 다시 빼는 금액이 아닙니다. 12월 계약·요율을 적용한 비교 시나리오입니다.");
  p(e,"온실가스 감축량 = 자가소비량 × 0.4330 ÷ 1,000 = "+num(r.carbon,3)+" tCO₂eq. 탄소 환산 가치 = 감축량 × "+money(price)+"/t = "+money(r.value)+" (가정 가치이며 실제 예산 절감액과 합산하지 않음).");
 }
 function pvPanel(rows,heading="태양광 자가소비·온실가스 감축 시나리오"){
  const a=section(heading);if(!rows.length){p(a,"선택 기간 발전 기록 미등록 · 절감액 및 감축량 산정 불가");return a}
  p(a,"조건부 추정 · 자가소비율, 시간대별 발전량 및 역송량 실측 미확보. 기본요금 절감·매전 수입은 포함하지 않습니다.","notice");
  const ctrl=el("div",null,"controls"),out=el("div");a.append(ctrl,out);
  let ratio=100,profile="mix",tax=true,price=10000;
  function draw(){out.replaceChildren();const z=pvStats(rows,ratio/100,profile,tax,price),r=z.all;
   const monthSet=[...new Set(rows.map(x=>+x.date.slice(5,7)))].sort((a,b)=>a-b),grid=monthSet.map(m=>PUBLISHED.find(x=>x.year===2026&&x.month===m+1)?.utility.electric.quantity);
   const imports=grid.every(Number.isFinite)?total(grid):null,share=imports!==null&&imports+r.used>0?r.used/(imports+r.used)*100:null;
   cards(out,[["예상 전기요금 절감액",money(r.cost),"회피 변동요금 · 조건부"],["예상 온실가스 감축량",num(r.carbon)+" tCO₂eq","소비단 전력배출계수 적용"],["예상 자가소비량",num(r.used,1)+" kWh","자가소비율 "+ratio+"% 가정"],["탄소 감축 환산 가치",money(r.value),"가정 단가 "+money(price)+"/t · 수익 아님"],["전력 자급률(추정)",share===null?"—":num(share,1)+"%","한전 구매량 + 가정 자가소비 · 직전월 대응"],["설비 발전량 / 용량",num(r.gen/106.26,1)+" kWh/kWp","106.26 kWp · 선택 기간"]]);
   table(out,["자료 구분","발전량(kWh)","자가소비 가정(kWh)","절감액(원)","감축량(tCO₂eq)"],[["실측 발전 기록",z.actual],["월평균 보정",z.estimated],["합계",r]].map(([k,x])=>[k,num(x.gen,1),num(x.used,1),f(x.cost),num(x.carbon)]));
   pvEvidence(out,rows,z,ratio,profile,tax,price);
   const byMonth=monthSet.map(m=>({m,...pvStats(rows.filter(x=>+x.date.slice(5,7)===m),ratio/100,profile,tax,price).all}));
   interactiveChart(out,byMonth.map(x=>x.m+"월"),[{name:"예상 전기요금 절감액",values:byMonth.map(x=>x.cost),color:"#3559c7"}],{unit:"원",title:"월별 태양광 예상 절감액"});
   table(out,["발전월","계절","발전(kWh)","회피단가(원/kWh)","예상 절감액(원)","감축량(tCO₂eq)"],byMonth.map(x=>[x.m+"월",seasons[season(x.m)],num(x.gen,1),num(pvRate(season(x.m),profile,tax)),f(x.cost),num(x.carbon)]));
   p(out,"구매전력 비교는 고지월 직전 월 대응(월별 검침일 미확보)이며 자급률은 동일 달력월 실측값이 아닙니다. 실제 발전 기록도 자가소비·시간대 미확인으로 절감액은 추정입니다. 미등록 발전월은 0으로 처리하지 않습니다.");
  }
  const label=el("label","자가소비율 가정 (%)"),slider=el("input");slider.type="range";slider.min=0;slider.max=100;slider.step=5;slider.value=100;slider.setAttribute("aria-label","자가소비율 가정");label.append(slider);ctrl.append(label);slider.oninput=()=>{ratio=+slider.value;draw()};
  field(ctrl,"시간대 분포 가정",[["mix","12월 구매전력 비중 대용"],["low","경부하 100%"],["mid","중간부하 100%"],["high","최대부하 100%"]],profile,x=>{profile=x;draw()});
  field(ctrl,"세금·기금",[["yes","부가세·기금 포함"],["no","부가세·기금 제외"]],"yes",x=>{tax=x==="yes";draw()});
  const cl=el("label","탄소 환산 단가 가정 (원/t)"),ci=el("input");ci.type="number";ci.min=0;ci.max=1000000;ci.step=1000;ci.value=price;cl.append(ci);ctrl.append(cl);ci.onchange=()=>{price=Math.max(0,Math.min(1000000,+ci.value||0));ci.value=price;draw()};
  draw();
  p(a,"회피단가: 일반용(을) 고압A 선택Ⅱ 계절별 전력량요금 + 12월 고지서 기후환경 9원·연료비 5원/kWh. 세금 포함 시 부가세 10%·기금 2.7% 가정(원단위 절사 미적용). 12월 계약·요율을 과거 발전월에 적용한 참고 시나리오이며 과거 실제 요율로 확정하지 않습니다.");
  p(a,"전력배출계수 0.4330 tCO₂eq/MWh(2025.12 공표, 2021~2023 평균 소비단). 공식 기관 보고 적용계수는 제출 지침에 따라 별도 확인합니다.");
  const links=el("p",null,"muted");url(links,"한전 일반용 요금표","https://cyber.kepco.co.kr/ckepco/front/jsp/CY/E/E/CYEEHP00102.jsp");links.append(" · ");url(links,"한국에너지공단 전력배출계수","https://tips.energy.or.kr/carbon/Ggas_tatistics03.do");a.append(links);
  return a;
 }
 function summary(withLink=true){
   const a=section("전기·도시가스 고지서 확인 · 2026년 12월");
   cards(a,[["한전 구매전력",f(E.quantity)+" kWh",E.period+" · "+E.days+"일"],["도시가스 보정사용량",num(G.quantity,4)+" m³",G.period+" · "+G.days+"일"],["가스 사용열량",num(G.heat,4)+" MJ","고지서 열량 · "+num(G.heat/3.6,1)+" kWh 환산"],["전기·가스 청구액",money(E.amount+G.amount),"기존 등록금액과 일치"]]);
   p(a,"고지월과 사용기간 구분: 전기·가스의 12월 고지액은 예산상 12월에 유지합니다. 날씨 상관분석의 과거 비교는 직전월 대용이며, 실제 일별 기온·이용 자료가 없는 검침기간은 정밀 일치로 표시하지 않습니다.");
   if(withLink){const l=el("a","고지서 세부 분석 및 요금제 검토");l.href="#budget";a.append(l)}return a
 }
 function billPanel(){
   const a=summary(false);const e=el("div");a.append(e);e.append(el("h3","전기 계약 및 시간대별 사용량"));
   cards(e,[["계약전력","600 kW","일반용(을) 고압A 선택Ⅱ"],["요금적용전력","180 kW","계약전력 30%"],["최대수요전력","136 kW","계약 대비 22.7%"],["기본요금",money(E.base),"전체 청구액 대비 "+num(E.base/E.amount*100,1)+"%"]]);
   interactiveChart(e,["계약전력","요금적용전력","당월 최대수요"],[{name:"전력(kW)",values:[600,180,136],color:"#3559c7"}],{unit:"kW",toggle:false,title:"전력 계약과 수요 비교"});
   const loadNames=["경부하","중간부하","최대부하"];interactiveChart(e,loadNames,[{name:"구매전력",values:E.loads,color:"#3559c7"}],{unit:"kWh",title:"12월 시간대별 구매전력"});
   table(e,["시간대","사용량(kWh)","비중","겨울 단가(원/kWh)","사용분 회피단가(세금 전)"],loadNames.map((n,i)=>[n,f(E.loads[i]),num(mix[i]*100,1)+"%",num(E.rates[i],2),num(E.rates[i]+add,2)]));
   table(e,["청구 항목","금액(원)"],[["기본요금",E.base],["전력량요금",E.energy],["기후환경요금(9원/kWh)",E.climate],["연료비조정(5원/kWh)",E.fuel],["지상역률 97% 할인",E.lagging],["진상역률 92% 할증",E.leading],["공급가액",E.subtotal],["부가가치세",E.vat],["전력산업기반기금",E.fund],["최종 청구금액",E.amount]].map(([k,v])=>[k,f(v)]));
   cards(e,[["청구 평균단가",num(E.amount/E.quantity)+" 원/kWh","고정비 포함 · 회피단가 아님"],["변동요금 단가",num((E.energy+E.climate+E.fuel)/E.quantity)+" 원/kWh","기본요금·역률·세금 제외"],["변동요금(세금 포함 가정)",num((E.energy+E.climate+E.fuel)/E.quantity*1.127)+" 원/kWh","12월 구매전력 가중평균"],["전월 / 전년동월 사용량",num((E.quantity/E.previous-1)*100,1)+"% / "+num((E.quantity/E.lastYear-1)*100,1)+"%","고지월 기준 비교"]]);
   e.append(el("h3","선택요금 비교: 12월 사용패턴 동일 가정"));
   const options=[["Ⅰ",7220,[99.8,145.9,203.4]],["Ⅱ (현재)",8320,E.rates],["Ⅲ",9810,[93.7,139.8,186.7]]];
   const baseCost=E.billing*8320+total(E.loads.map((v,i)=>v*E.rates[i]));
   table(e,["선택","기본요금(원)","전력량요금(원)","합계(원)","현행 대비 차이(원)"],options.map(([name,rate,rates])=>{const b=E.billing*rate,u=total(E.loads.map((v,i)=>v*rates[i]));return [name,f(b),f(u),f(b+u),f(b+u-baseCost)]}));
   table(e,["계절","경부하(원/kWh)","중간부하(원/kWh)","최대부하(원/kWh)"],Object.entries(tariff).map(([k,v])=>[seasons[k],...v.map(x=>num(x,2))]));p(e,"동일 요금적용전력 180kW 가정 · 역률·기후환경·연료비·세금 제외. 이 한 달의 차이는 연간 절감 확정액이 아닙니다. 계약전력 최저 적용 기준, 연간 최대수요·시설 부하·증설을 확인한 뒤 선택요금 또는 계약 변경 여부 검토.");
   const l=el("p",null,"muted");url(l,"한전 기본요금 산정기준","https://cyber.kepco.co.kr/ckepco/front/jsp/CY/G/A/CYGAPP001.jsp?pagenum=2&sn=570");e.append(l);
   e.append(el("h3","도시가스 · 냉난방공조용"));
   cards(e,[["보정 사용량",num(G.quantity,4)+" m³","28일 · 고지서 직접 확인"],["고지 사용열량",num(G.heat,4)+" MJ","단위열량 "+num(G.heatUnit,4)+" MJ/m³ · 일평균 "+num(G.heat/G.days,1)+" MJ"],["가스 사용분 단가",num(G.energy/G.heat,4)+" 원/MJ","실제 사용금액 ÷ 사용열량"],["청구 평균단가",num(G.amount/G.heat,4)+" 원/MJ","계량기 비용·부가세 포함"],["전월 대비",num((G.quantity/G.previous-1)*100,1)+"%","2026년 11월 기록"],["전년동월 대비",num((G.quantity/G.lastYear-1)*100,1)+"%","2025년 12월 기록"]]);
   table(e,["가스 청구 항목","금액(원)"],[["기본요금",0],["사용금액",G.energy],["계량기 비용",G.meter],["부가세",G.vat],["10원 미만 할인",G.rounding],["청구금액",G.amount]].map(([k,v])=>[k,f(v)]));
   table(e,["2026.12.01 이후 고지 단가","원/MJ"],[["기타월","29.2200"],["동절기","30.1222"],["업무용 냉방","20.6096"]]);
   const gasCtrl=el("div",null,"controls"),gasResult=el("div");e.append(el("h3","가스 요금 민감도 · 열량 기준"),gasCtrl,gasResult);let gasRate=G.rates[0],heatChange=0;function gasDraw(){gasResult.replaceChildren();const heat=G.heat*(1+heatChange/100),use=heat*gasRate,net=use+G.meter;cards(gasResult,[["가정 열량",num(heat,1)+" MJ","고지 열량 대비 "+heatChange+"%"],["사용요금 추정",money(use),"선택 단가 "+num(gasRate,4)+"원/MJ"],["청구액 추정",money(net*1.1),"계량기 비용 4,350원·부가세 10% 가정"]]);p(gasResult,"단일 단가 적용 참고값 · 실제 고지액과 별도. 정산·절사 미반영.")}field(gasCtrl,"가스 요율 가정",G.rates.map((v,i)=>[String(v),["기타월","동절기","업무용 냉방"][i]+" "+num(v,4)+"원/MJ"]),String(gasRate),v=>{gasRate=+v;gasDraw()});const gl=el("label","사용열량 변화(%)"),gi=el("input");gi.type="number";gi.min=-100;gi.max=100;gi.value=0;gl.append(gi);gasCtrl.append(gl);gi.onchange=()=>{heatChange=Math.max(-100,Math.min(100,+gi.value||0));gi.value=heatChange;gasDraw()};gasDraw();p(e,"실제 사용분 평균단가는 검침기간 경계 및 요율 변동을 포함할 수 있으며, 위 12월 1일 이후 공시 단가를 해당 고지 전체 또는 과거 사용량에 소급 적용하지 않습니다.");
   p(e,"계량 검증: 지침 46,174−45,177=997m³, 온압보정계수 0.9938 적용 시 990.8186m³로 고지 사용량과 일치. 스캔상 검침량 표기 991m³와 지침 차이는 원본 재확인 필요. 사용열량은 보정 사용량×42.8020=42,409.0177MJ로 일치.");
   p(e,"2026.12 가스 원본 단위 m³ 확인. 고지서의 전월 364m³·전년동월 1,501m³는 기존 기록의 반올림값과 일치. 나머지 과거 가스 단위 및 월별 열량은 추정 변환하지 않습니다. 가스 온실가스 직접배출량은 순발열량 기준 확인 후 별도 산정.");
   return a;
 }
 return {E,G,factor,pvStats,pvPanel,summary,billPanel,tariff};
})();
