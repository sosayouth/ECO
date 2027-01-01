(()=>{'use strict';
// All dimensions are display envelopes, not surveyed equipment dimensions.
function make(kind,w=1,d=1,h=1,color=[.57,.64,.67],x=0,y=0,z=0){
 if(![w,d,h,x,y,z].every(Number.isFinite)||w<=0||d<=0||h<=0)throw Error('Invalid shape envelope');
 const v=[],ind=[],parts=[],dark=[.24,.30,.34],steel=[.53,.61,.65],light=[.76,.81,.82],rubber=[.17,.22,.24],gold=[.75,.60,.27],c=color;
 const pos=(a,b,k)=>[x+a*w,y+b*d,z+k*h];
 function part(points,ix,col){const po=v.length,io=ind.length;for(const p of points)v.push(...pos(...p));ind.push(...ix);parts.push([po,points.length*3,io,ix.length,col])}
 function box(a,b,k,s,t,l,col=c){const A=a-s/2,B=a+s/2,C=b-t/2,D=b+t/2;part([[A,C,k],[B,C,k],[B,D,k],[A,D,k],[A,C,k+l],[B,C,k+l],[B,D,k+l],[A,D,k+l]],[0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7],col)}
 // Elliptic cylinders with selectable axis. 12 facets to keep full-building CPU rendering lightweight.
 function cyl(axis,a,b,k,rx,ry,len,col=c,inner=0,n=12){const points=[],ix=[];const p=(t,ang,r)=>axis==='z'?[a+rx*r*Math.cos(ang),b+ry*r*Math.sin(ang),k+t*len]:axis==='y'?[a+rx*r*Math.cos(ang),b+t*len,k+ry*r*Math.sin(ang)]:[a+t*len,b+rx*r*Math.cos(ang),k+ry*r*Math.sin(ang)];
 for(const t of [0,1])for(let i=0;i<n;i++)points.push(p(t,i*2*Math.PI/n,1));
 for(let i=0;i<n;i++){let j=(i+1)%n;ix.push(i,j,n+j,i,n+j,n+i)}
 if(inner){for(const t of [0,1])for(let i=0;i<n;i++)points.push(p(t,i*2*Math.PI/n,inner));for(let i=0;i<n;i++){let j=(i+1)%n;ix.push(i,2*n+i,2*n+j,i,2*n+j,j,n+i,n+j,3*n+j,n+i,3*n+j,3*n+i,2*n+i,3*n+i,3*n+j,2*n+i,3*n+j,2*n+j)}}else{for(let i=1;i<n-1;i++)ix.push(0,i+1,i,n,n+i,n+i+1)}
 part(points,ix,col)}
 function base(){box(0,0,0,1,1,.08,dark)}
 function horiz(){base();box(0,0,.08,.65,.76,.10,steel);for(const a of [-.26,.26]){box(a,-.18,.16,.12,.24,.11,steel);box(a,.23,.16,.12,.24,.11,steel)}
 cyl('y',0,-.39,.43,.34,.23,.41,c);cyl('y',0,-.42,.43,.38,.27,.08,steel);
 cyl('y',0,.04,.43,.25,.18,.35,dark);for(let i=0;i<4;i++)cyl('y',0,.08+i*.071,.43,.27,.20,.026,steel);
 cyl('y',0,-.49,.43,.14,.11,.10,light,.6);cyl('z',0,-.20,.66,.13,.12,.24,steel);cyl('z',0,-.20,.89,.18,.16,.05,light,.62);
 box(.24,.19,.60,.20,.20,.10,dark)}
 function jockey(){base();box(0,0,.08,.68,.88,.09,steel);cyl("y",0,-.40,.43,.28,.26,.26,c);cyl("y",0,-.44,.43,.32,.29,.055,steel);cyl("y",0,-.12,.43,.26,.22,.50,dark);for(let i=0;i<4;i++)cyl("y",0,-.08+i*.11,.43,.28,.24,.035,steel);cyl("z",0,-.26,.67,.10,.10,.18,steel);cyl("y",0,-.49,.43,.10,.10,.09,light,.62);box(.17,.04,.67,.22,.20,.12,steel)}
 function booster(){base();for(const a of [-.44,.44])box(a,0,.08,.07,.90,.06,steel);for(let i=-1;i<=1;i++){let a=i*.29;box(a,.06,.08,.23,.74,.07,steel);cyl('z',a,-.12,.15,.10,.22,.40,c);for(let j=0;j<3;j++)cyl('z',a,-.12,.21+j*.11,.112,.25,.025,steel);cyl('z',a,-.12,.55,.084,.17,.32,dark);box(a+.07,-.12,.70,.075,.16,.09,steel);cyl('z',a,.29,.16,.075,.13,.30,steel)}
 cyl('x',-.47,.29,.29,.085,.07,.94,steel);cyl('x',-.47,-.36,.18,.075,.06,.94,light)}
 function submerged(){base();cyl('z',0,0,.08,.34,.37,.16,steel);cyl('z',0,0,.24,.27,.30,.53,c);cyl('z',0,0,.77,.25,.27,.10,dark);for(let i=0;i<6;i++){let a=i*Math.PI/3;box(.27*Math.cos(a),.30*Math.sin(a),.28,.055,.055,.43,steel)}cyl('z',.28,0,.23,.13,.15,.62,steel);cyl('z',.28,0,.84,.16,.19,.07,light,.58);box(0,0,.87,.20,.12,.10,dark)}
 function cabinet(mcc=false){base();box(0,.015,.08,.97,.94,.92,c);box(0,-.465,.11,.89,.035,.85,light);for(const a of [-.46,.46])box(a,-.48,.11,.025,.013,.85,steel);box(0,-.48,.91,.88,.015,.04,steel);if(mcc){for(let i=0;i<4;i++){box(0,-.487,.14+i*.20,.83,.018,.16,i%2?steel:c);box(.29,-.499,.19+i*.20,.08,.002,.055,dark)}}else{box(.29,-.495,.44,.055,.008,.14,dark);box(-.14,-.487,.67,.24,.018,.12,dark);for(let i=0;i<3;i++)box(-.16+i*.16,-.495,.73,.04,.008,.035,gold)}for(let i=0;i<4;i++)box(0,-.492,.16+i*.025,.54,.010,.009,dark)}
 function outdoor(){ // External casing concept; no manufacturer-specific fan or internal layout asserted.
 base();box(0,0,.08,.98,.95,.82,c);box(0,-.475,.18,.84,.026,.65,dark);
 for(let i=0;i<9;i++)box(0,-.495,.20+i*.065,.81,.010,.018,light);
 for(const a of [-.46,.46]){box(a,.02,.10,.04,.91,.80,steel);box(a,-.49,.12,.04,.015,.76,light)}
 box(0,0,.90,.98,.95,.055,steel);
 // A continuous grille represents ventilation, not a count of fans.
 box(0,0,.955,.78,.72,.015,rubber);for(let i=0;i<8;i++)box(-.34+i*.097,0,.972,.018,.73,.012,light);
 box(0,.41,.13,.84,.03,.70,c);box(.31,.43,.43,.035,.012,.13,dark);
 }
 function ahu(){base();box(0,0,.08,.98,.95,.90,c);for(const a of [-.43,.43])box(a,0,.08,.04,.94,.90,steel);box(0,0,.92,.94,.93,.05,steel);for(const a of [-.32,0,.32]){box(a,-.479,.15,.29,.020,.75,light);box(a+.105,-.496,.45,.04,.008,.12,dark)}for(let i=0;i<6;i++)box(-.32,-.495,.22+i*.095,.23,.008,.024,dark);box(0,0,.98,.73,.72,.02,steel);}
 function generator(){base();box(-.14,.02,.10,.52,.69,.19,steel);box(-.15,.02,.29,.43,.55,.31,c);for(let i=0;i<4;i++)box(-.30+i*.10,.02,.61,.07,.48,.09,dark);cyl('x',.07,0,.42,.30,.25,.33,steel);box(-.44,0,.10,.10,.80,.73,dark);for(let i=0;i<5;i++)box(-.385,0,.18+i*.11,.018,.73,.035,light);box(.35,-.35,.10,.22,.24,.57,c);box(.35,-.48,.48,.16,.018,.12,dark)}
 function transformer(){base();box(0,.12,.10,.91,.70,.10,dark);box(0,.22,.20,.91,.20,.63,steel);for(let a of [-.29,0,.29]){cyl('z',a,-.07,.20,.12,.30,.57,c,.35);for(let j=0;j<4;j++)cyl('z',a,-.07,.24+j*.12,.13,.32,.025,gold,.6)}box(0,0,.78,.91,.80,.10,dark);for(let a of [-.29,0,.29])cyl('z',a,-.02,.88,.055,.10,.10,light)}
 function switchgear(){base();box(0,0,.08,.93,.90,.89,dark);for(let i=0;i<4;i++){let a=-.33+i*.22;box(a,0,.14,.18,.83,.67,c);box(a,-.47,.19,.12,.02,.57,light);box(a,.03,.82,.12,.24,.15,gold)}box(0,-.488,.39,.30,.02,.17,rubber);box(0,-.499,.44,.14,.002,.08,gold)}
 function fan(){base();cyl('y',0,-.40,.53,.46,.42,.80,steel,.83);cyl('y',0,-.44,.53,.49,.45,.04,light,.82);cyl('y',0,.40,.53,.49,.45,.04,light,.82);cyl('y',0,-.19,.53,.13,.12,.38,dark);for(let i=0;i<6;i++){let a=i*Math.PI/3;const p=(r,t)=>[r*Math.cos(a+t),0,.53+r*Math.sin(a+t)*.92];part([p(.11,-.18),p(.39,-.25),p(.36,.16),p(.14,.48)],[0,1,2,0,2,3],c)}}
 function verticalTank(){base();cyl('z',0,0,.10,.40,.40,.73,c);cyl('z',0,0,.83,.39,.39,.08,steel);cyl('z',0,0,.91,.105,.105,.08,light,.55);cyl('y',0,-.49,.27,.11,.10,.14,steel,.55);cyl('y',0,.35,.69,.11,.10,.14,steel,.55)}
 function rectTank(){box(0,0,.06,.98,.98,.94,c);box(0,0,0,1,1,.06,dark);for(const a of [-.31,0,.31]){box(a,-.496,.1,.015,.008,.88,steel);box(-.496,a,.1,.008,.015,.88,steel)}for(const k of [.32,.62,.92]){box(0,-.498,k,.99,.004,.012,steel);box(-.498,0,k,.004,.99,.012,steel)}}
 function erv(){box(0,0,.12,.86,.82,.76,c);box(0,-.42,.18,.76,.025,.62,light);for(const a of [-.24,.24]){cyl('y',a,-.50,.48,.13,.24,.10,steel,.72);cyl('y',a,.40,.48,.13,.24,.10,steel,.72)}box(0,0,.88,.74,.7,.06,steel);box(-.36,0,.03,.12,.66,.09,dark);box(.36,0,.03,.12,.66,.09,dark)}
 function wallHeater(){box(0,0,.12,.91,.87,.81,c);box(0,-.45,.20,.83,.035,.63,light);box(0,-.48,.31,.18,.024,.12,dark);for(const a of [-.19,.19])cyl('z',a,0,.01,.07,.10,.13,steel,.55)}
 function standHeater(){verticalTank();box(0,-.40,.33,.33,.07,.32,light);box(0,-.44,.43,.13,.015,.08,dark)}
 function centrifugal(){base();cyl('y',-.12,-.28,.49,.34,.34,.47,c);cyl('y',-.12,-.35,.49,.26,.26,.08,light,.72);box(.17,.01,.48,.28,.46,.34,c);box(.17,.01,.78,.38,.54,.12,steel);cyl('y',-.12,.20,.49,.18,.18,.21,dark)}
 function jetFan(){box(0,.02,.02,.60,.65,.08,steel);cyl('y',0,-.44,.55,.45,.37,.88,c,.78);for(const y of [-.49,.44])cyl('y',0,y,.55,.48,.40,.05,steel,.76);cyl('y',0,-.18,.55,.15,.13,.36,dark)}
 function filterUnit(){base();cyl('z',0,0,.10,.36,.38,.72,c);cyl('z',0,0,.82,.40,.42,.08,steel);cyl('y',0,-.49,.68,.13,.11,.18,light,.64);cyl('y',0,.31,.25,.13,.11,.18,light,.64);box(0,-.39,.39,.21,.045,.15,dark)}
 function meter(){cyl('x',-.49,0,.40,.28,.25,.98,steel,.62);box(0,0,.28,.45,.66,.30,c);box(0,0,.56,.34,.48,.26,dark);box(0,-.245,.62,.24,.02,.13,light)}
 function dehumidifier(){box(0,0,.12,.96,.85,.76,c);box(0,-.44,.18,.90,.04,.58,light);for(let i=0;i<7;i++)box(0,-.47,.24+i*.065,.75,.01,.022,dark);box(0,.44,.23,.82,.04,.49,steel);for(const a of [-.40,.40])box(a,0,.05,.12,.76,.07,dark)}
 function screenUnit(){base();box(0,0,.12,.97,.91,.71,c);box(0,-.46,.24,.8,.025,.49,dark);for(let i=0;i<8;i++)box(-.35+i*.10,-.48,.25,.025,.015,.47,light);box(0,0,.83,.86,.81,.10,steel);cyl('y',0,.45,.55,.15,.15,.04,light,.60)}
 function capacitor(){base();for(const a of [-.29,0,.29]){box(a,0,.12,.24,.8,.64,c);for(const b of [-.23,.23])cyl('z',a,b,.77,.06,.12,.16,steel)}box(0,0,.08,.91,.94,.05,dark)}
 function sprinkler(up=true,combined=false){const stem=up?.22:.65;box(0,0,stem,.22,.22,.14,steel);cyl('z',0,0,up?.05:.84,.10,.10,.15,steel);for(const a of [-.18,.18])box(a,0,up?.36:.25,.075,.10,.38,c);cyl('z',0,0,up?.76:.18,.39,.39,.05,steel);cyl('z',0,0,.43,.045,.045,.26,gold);if(combined){cyl('z',0,0,.10,.40,.40,.05,steel);box(0,0,.16,.15,.15,.25,steel)}}
 function extinguisher(){base();cyl('z',0,0,.08,.37,.38,.68,c);cyl('z',0,0,.76,.20,.20,.10,steel);box(0,0,.86,.44,.13,.085,dark);box(.35,0,.50,.07,.08,.40,dark);box(.29,0,.88,.22,.10,.05,dark)}
 function detector(smoke=false){cyl('z',0,0,.09,.48,.48,.12,steel);cyl('z',0,0,.21,.40,.40,.58,c);cyl('z',0,0,.79,.31,.31,.10,light);if(smoke)for(let i=0;i<10;i++){let a=i*Math.PI/5;box(.32*Math.cos(a),.32*Math.sin(a),.65,.055,.055,.08,dark)}box(.16,-.15,.885,.065,.065,.02,gold)}
 function hydrant(){box(0,0,.06,.98,.94,.94,c);box(0,-.48,.12,.9,.035,.84,light);box(0,-.499,.55,.58,.002,.20,c);box(.35,-.50,.34,.055,.005,.10,dark)}
 function exitLamp(){box(0,0,.12,.98,.96,.76,steel);box(0,-.49,.19,.85,.025,.62,c);box(0,-.507,.45,.61,.008,.10,light)}
 function callpoint(){box(0,0,.06,.96,.94,.86,c);cyl('y',0,-.50,.54,.22,.20,.05,light);cyl('y',0,-.55,.54,.13,.12,.025,dark)}

 // V1.24 independent design-reference shapes. No installed dimensions or locations inferred.
 function cassette(n){box(0,0,.26,.90,.89,.68,c);box(0,0,.06,1,1,.20,light);box(0,0,.035,.60,.51,.025,dark);for(let i=0;i<7;i++)box(-.25+i*.083,0,.012,.018,.49,.024,steel);
   const slot=(a,b,s,t)=>{box(a,b,.015,s,t,.04,dark);box(a,b,.005,s*.92,t*.24,.018,steel)};
   slot(0,-.39,.78,.12);if(n>=2)slot(0,.39,.78,.12);if(n===4){slot(-.40,0,.12,.65);slot(.40,0,.12,.65)}}
 function ducted(){box(0,0,.18,.76,.68,.73,c);box(0,-.38,.27,.72,.08,.54,steel);box(0,.38,.27,.72,.08,.54,steel);for(const y of [-.44,.44]){box(0,y,.35,.61,.10,.40,dark);for(let i=0;i<5;i++)box(-.24+i*.12,y,.36,.03,.12,.37,light)}box(.35,0,.37,.08,.38,.33,light);for(const x of [-.34,.34])box(x,0,.06,.08,.65,.12,steel)}
 function ductProbe(){box(0,0,.62,.86,.82,.36,c);box(0,-.43,.70,.65,.02,.20,light);cyl('z',0,0,.07,.08,.10,.55,steel);cyl('z',0,0,.015,.075,.09,.08,dark)}
 function ambientSensor(){box(0,0,.10,.91,.88,.82,c);box(0,-.46,.20,.80,.04,.65,light);for(let i=0;i<5;i++)box(0,-.49,.29+i*.09,.61,.015,.03,dark)}
 function ductSmoke(){box(0,0,.18,.90,.87,.74,c);box(0,-.45,.34,.47,.035,.37,light);for(const x of [-.24,.24])cyl('z',x,0,.02,.06,.10,.17,steel);box(.31,-.47,.62,.08,.02,.10,gold)}
 function pressureSwitch(){box(0,0,.21,.85,.80,.73,c);box(0,-.42,.34,.73,.04,.45,light);for(const x of [-.22,.22])cyl('z',x,0,.015,.085,.10,.20,steel,.5);box(.30,-.45,.72,.12,.025,.08,dark)}
 function actuator(){box(0,0,.10,.91,.86,.75,c);box(0,0,.85,.70,.70,.06,steel);cyl('z',.18,0,.91,.17,.19,.08,dark,.45);box(-.28,-.45,.31,.18,.035,.24,light)}
 function flowSwitch(){box(0,0,.45,.80,.78,.50,c);cyl('z',0,0,.03,.12,.12,.42,steel);box(0,-.41,.58,.52,.03,.18,light);box(.08,0,.02,.14,.15,.12,dark)}
 function levelController(){box(0,0,.04,.93,.90,.91,c);box(0,-.47,.13,.82,.04,.72,light);box(0,-.495,.50,.64,.009,.25,dark);for(const x of [-.20,0,.20])box(x,-.494,.25,.10,.009,.10,steel)}
 function solenoid(){cyl('x',-.48,0,.29,.23,.24,.96,steel,.5);box(0,0,.18,.39,.59,.30,c);box(0,0,.48,.33,.43,.42,dark);box(.17,0,.60,.18,.27,.18,steel)}
 function controlValve(){cyl('x',-.48,0,.30,.25,.25,.96,steel,.56);cyl('z',0,0,.12,.29,.38,.41,c);cyl('z',0,0,.53,.11,.15,.17,steel);cyl('z',0,0,.70,.26,.32,.18,steel);box(0,0,.88,.10,.22,.09,dark)}
 function butterfly(){cyl('y',0,-.40,.38,.43,.34,.80,steel,.65);box(0,0,.40,.08,.12,.29,c);cyl('z',0,0,.71,.10,.14,.12,steel);box(0,0,.83,.65,.27,.13,dark)}
 function controlConsole(){box(0,0,.05,.91,.86,.54,c);box(0,0,.59,.98,.90,.08,steel);box(0,.20,.67,.85,.15,.28,dark);box(0,.108,.70,.72,.025,.20,light);box(-.18,-.20,.665,.45,.32,.03,dark)}
 function rack(){base();box(0,0,.09,.94,.92,.90,c);box(0,-.47,.12,.85,.035,.84,dark);for(let i=0;i<6;i++)box(0,-.49,.18+i*.12,.74,.02,.025,steel);box(.37,-.50,.46,.045,.008,.13,light)}
 function reel(){box(0,0,.85,.52,.67,.13,steel);box(0,0,.73,.21,.38,.12,steel);cyl('y',0,-.38,.40,.39,.35,.76,c);for(const y of [-.40,.38])cyl('y',0,y,.40,.42,.38,.02,steel);box(0,0,.015,.13,.15,.12,dark)}

 function wc(){cyl('z',0,-.08,.08,.30,.28,.36,light);cyl('z',0,-.08,.44,.41,.36,.12,c,.70);box(0,.30,.15,.58,.30,.74,light)}
 function urinal(){box(0,.33,.18,.62,.22,.74,light);cyl('z',0,.02,.20,.40,.36,.52,c,.72)}
 function lavRound(){cyl('z',0,0,.42,.47,.44,.18,c,.72);box(0,.28,.08,.18,.19,.34,light);cyl('z',0,.34,.60,.045,.05,.27,steel);cyl('y',0,.14,.84,.045,.04,.22,steel)}
 function lavSquare(){box(0,0,.41,.92,.88,.08,light);for(const x of [-.42,.42])box(x,0,.49,.08,.88,.18,c);for(const y of [-.40,.40])box(0,y,.49,.77,.08,.18,c);cyl('z',0,.31,.67,.045,.05,.20,steel)}
 function cleanSink(){lavSquare();for(const x of [-.35,.35])box(x,0,.05,.09,.09,.36,steel)}
 function shower(){box(0,.34,.05,.11,.12,.75,steel);cyl('y',0,.02,.83,.23,.05,.32,steel);cyl('z',0,.02,.78,.24,.25,.06,light)}
 function rollHolder(){box(0,.33,.18,.85,.14,.65,steel);cyl('x',-.40,-.05,.48,.31,.30,.80,light,.20)}
 function towelBar(){for(const x of [-.43,.43])box(x,0,.37,.12,.75,.20,steel);cyl('x',-.48,-.32,.50,.045,.09,.96,steel)}
 function soapDish(){box(0,0,.23,.94,.92,.15,light);for(const x of [-.43,.43])box(x,0,.38,.07,.88,.20,c)}
 function tap(){cyl('z',0,0,.08,.22,.24,.56,steel);cyl('y',0,-.44,.60,.15,.12,.44,steel);box(0,0,.76,.64,.18,.10,dark)}
 function dryer(){box(0,0,.10,.91,.85,.83,c);box(0,-.45,.20,.75,.03,.62,light);box(0,0,.04,.60,.55,.05,dark)}
 function outlet(n){box(0,0,.06,.94,.92,.86,light);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(.70/n);cyl('y',x,-.49,.50,.27/n,.20,.05,dark);for(const z of [.42,.58])box(x,-.50,z,.08/n,.006,.025,light)}}
 function floorBox(){box(0,0,.06,.98,.95,.83,steel);box(0,0,.89,.90,.87,.065,light);box(0,-.20,.955,.40,.16,.03,dark)}
 function ceilingStrip(){box(0,0,.20,.98,.90,.64,steel);box(0,0,.06,.91,.82,.14,light)}
 function ceilingRound(){cyl('z',0,0,.25,.48,.48,.60,steel);cyl('z',0,0,.06,.44,.44,.19,light)}
 function emergencyLamp(){ceilingStrip();box(.33,0,.02,.13,.39,.05,gold)}
 function speaker(){ceilingRound();for(let x=-.30;x<=.30;x+=.12)box(x,0,.025,.035,.55,.035,dark)}
 function commJack(){box(0,0,.06,.95,.90,.86,light);box(0,-.47,.35,.46,.04,.30,dark)}
 function commBox(){cabinet(false)}
 function intercom(){box(0,0,.04,.94,.85,.91,light);box(-.24,-.48,.14,.23,.06,.72,dark);box(.20,-.46,.60,.29,.035,.15,steel)}
 function floodLamp(){box(0,0,.24,.94,.66,.73,steel);box(0,-.35,.32,.83,.08,.58,light);for(const x of [-.45,.45])box(x,0,.05,.06,.52,.50,dark);box(0,.05,.01,.90,.12,.06,dark)}
 function resistor(){cyl('x',-.22,0,.46,.22,.17,.44,c);for(const x of [-.46,.22])cyl('x',x,0,.46,.036,.027,.24,steel);for(const x of [-.15,.04,.16])box(x,0,.32,.032,.45,.29,dark)}
 // Schematic only: no manufacturer-specific outer casing, dimensions or mounting implied.
 function lampFl2(){box(0,0,.68,.95,.88,.16,steel);for(const y of [-.24,.24]){cyl('x',-.43,y,.43,.095,.20,.86,light);for(const x of [-.43,.43])box(x,y,.37,.075,.23,.30,dark)}}
 function lampSingle(){box(0,0,.60,.92,.9,.17,steel);cyl('x',-.40,0,.44,.14,.18,.80,light)}
 function lampLED(){box(0,0,.52,.84,.84,.19,steel);box(0,0,.40,.70,.70,.12,light);for(const x of [-.19,0,.19])for(const y of [-.19,0,.19])box(x,y,.36,.09,.09,.04,gold)}
 function firstFlushSymbol(){box(0,0,.15,.64,.62,.67,c);cyl('x',-.5,0,.53,.12,.12,.18,steel);cyl('x',.32,0,.53,.12,.12,.18,steel);cyl('z',0,0,0,.10,.10,.15,steel);box(0,-.33,.42,.25,.025,.18,light)}
 function tankOutline(){for(const x of [-.46,.46])for(const y of [-.46,.46])box(x,y,.04,.06,.06,.92,steel);for(const z of [.04,.90]){for(const y of [-.46,.46])box(0,y,z,.97,.06,.06,c);for(const x of [-.46,.46])box(x,0,z,.06,.97,.06,c)}}

 ({lampFl2,lampSingle,lampLED,firstFlushSymbol,wc,urinal,lavRound,lavSquare,cleanSink,shower,rollHolder,towelBar,soapDish,tap,dryer,outletOne:()=>outlet(1),outletTwo:()=>outlet(2),outletMixed:()=>outlet(2),outletGroup:()=>outlet(3),floorBox,ceilingStrip,ceilingRound,emergencyLamp,speaker,commJack,commBox,intercom,tankOutline,floodLamp,resistor,cassette1:()=>cassette(1),cassette2:()=>cassette(2),cassette4:()=>cassette(4),ducted,ductProbe,ambientSensor,ductSmoke,pressureSwitch,actuator,flowSwitch,levelController,solenoid,controlValve,butterfly,controlConsole,rack,reel,capacitor,sprUp:()=>sprinkler(true),sprDown:()=>sprinkler(false),sprBoth:()=>sprinkler(true,true),extinguisher,heatDetector:()=>detector(false),smokeDetector:()=>detector(true),hydrant,exitLamp,callpoint,verticalTank,rectTank,erv,wallHeater,standHeater,centrifugal,jetFan,filterUnit,meter,dehumidifier,screenUnit,pump:horiz,jockey,booster,submerged,cabinet:()=>cabinet(false),mcc:()=>cabinet(true),outdoor,ahu,generator,transformer,switchgear,fan}[kind]||(()=>cabinet(false)))();
 return {v:new Float32Array(v),ind:new Uint16Array(ind),parts};
}
window.eco109Mesh={make};
})();
