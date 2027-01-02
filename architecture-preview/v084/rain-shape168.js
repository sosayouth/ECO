(()=>{'use strict';
const M=window.eco109Mesh;if(!M)return;
const prev=M.make;
M.make=function(kind,w=1,d=1,h=1,color=[.57,.64,.67],x=0,y=0,z=0){
 if(kind!=='rainFloat168')return prev.apply(this,arguments);
 if(![w,d,h,x,y,z].every(Number.isFinite)||Math.min(w,d,h)<=0)throw Error('Invalid shape envelope');
 // Guide p.188 product photo: visible central cylinder, rounded floating head, open support cage and bottom ring.
 // All normalized dimensions and colors are illustrative, not measured.
 const v=[],ind=[],parts=[],n=24,steel=[.58,.64,.66],light=[.78,.82,.83],dark=[.26,.33,.36];
 function rings(profile,col,inner=false){
  const po=v.length,io=ind.length;
  for(const [r,k] of profile)for(let i=0;i<n;i++){const a=i*2*Math.PI/n;v.push(x+r*w*Math.cos(a),y+r*d*Math.sin(a),z+k*h)}
  for(let j=0;j<profile.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;ind.push(a,b,b+n,a,b+n,a+n)}
  parts.push([po,v.length-po,io,ind.length-io,col])
 }
 rings([[.0,.09],[.17,.09],[.18,.12],[.18,.70],[.0,.70]],steel);
 rings([[.0,.68],[.34,.68],[.34,.74],[.30,.78],[.25,.78],[.23,.87],[.21,.92],[.17,.97],[.0,1]],light);
 rings([[.25,.015],[.33,.015],[.33,.04],[.25,.04],[.25,.015]],dark);
 for(let j=0;j<4;j++){const ang=(j+.5)*Math.PI/2,a=.29*Math.cos(ang),b=.29*Math.sin(ang);const po=v.length,io=ind.length;for(const k of [.035,.70])for(let i=0;i<8;i++){const t=i*Math.PI/4;v.push(x+(a+.012*Math.cos(t))*w,y+(b+.012*Math.sin(t))*d,z+k*h)}for(let i=0;i<8;i++){let q=(i+1)%8;ind.push(i,q,q+8,i,q+8,i+8)}parts.push([po,v.length-po,io,ind.length-io,dark])}
 return {v:new Float32Array(v),ind:new Uint16Array(ind),parts};
};
})();
