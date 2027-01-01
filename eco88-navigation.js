(()=>{'use strict';
const script=document.currentScript,base=new URL('.',script.src);
const sections=[['home','종합현황','⌂'],['viewer','시설 모니터링(3D)','▧'],['asset','설비관리','⚙'],['safety','안전보건','✓'],['report','종합 분석','▥'],['analysis','날씨 상관 관계 분석','≋'],['budget','수도광열비 관리·예측','₩'],['solar','태양광','☀'],['esg','ESG 성과','◇'],['workflow','입력·검토·승인','▤'],['admin','직원 관리업무','↗']];
function key(a){if(a.classList.contains('nav-admin'))return'admin';if(a.dataset.section)return a.dataset.section;if(a.hasAttribute('data-safety100'))return'safety';const u=new URL(a.getAttribute('href'),location.href);if(u.pathname.endsWith('/safety.html'))return'safety';if(u.pathname.includes('/architecture-preview/'))return'viewer';return u.hash.slice(1)}
function linkLabel(a,label,icon){const mark=document.createElement('span');mark.className='eco102-icon';mark.setAttribute('aria-hidden','true');mark.textContent=icon;const text=document.createElement('span');text.className='eco102-label';text.textContent=label;a.replaceChildren(mark,text)}
for(const el of document.querySelectorAll('.eco88-sidebar')){
const btn=el.querySelector('.eco88-toggle'),nav=el.querySelector('.portal-nav');if(!btn||!nav)continue;
const inner=nav.querySelector('.nav-inner')||nav,links=new Map();for(const a of inner.querySelectorAll('a')){const k=key(a);if(k&&!links.has(k))links.set(k,a)}
if(!links.has('safety')){const a=document.createElement('a');a.href=new URL('safety.html',base).href;a.dataset.safety100='';links.set('safety',a)}
if(links.has('asset')){links.get('asset').remove();links.delete('asset')}if(links.has('viewer'))links.get('viewer').href=new URL('architecture-preview/v084/?v=1510&view=building',base).href;
const known=sections.filter(([k])=>links.has(k));for(const [k,label,icon]of known)linkLabel(links.get(k),label,icon);
const group=(label,keys)=>{const g=document.createElement('div');g.className='eco102-group';g.setAttribute('role','group');g.setAttribute('aria-label',label);const h=document.createElement('div');h.className='eco102-group-title';h.textContent=label;g.append(h);for(const k of keys)if(links.has(k))g.append(links.get(k));return g};
if(links.has('home'))inner.append(links.get('home'));
inner.append(group('시설·안전',['viewer','safety']),group('에너지·환경',['report','analysis','budget','solar','esg']));
const detail=document.createElement('details');detail.className='eco102-admin';const summary=document.createElement('summary');summary.textContent='관리업무';detail.append(summary);
for(const k of ['workflow','admin'])if(links.has(k))detail.append(links.get(k));inner.append(detail);
const brand=el.querySelector('.eco88-brand small');if(brand)brand.textContent='소사청소년센터 · 시설·에너지·안전';
el.classList.add('eco102-nav');const active=()=>{if(links.get('workflow')?.getAttribute('aria-current')==='page'||location.hash==='#workflow')detail.open=true};active();window.addEventListener('hashchange',active);
const set=open=>{el.dataset.open=String(open);btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'메뉴 닫기 ×':'메뉴 ☰'};
el.dataset.enhanced='';set(false);btn.addEventListener('click',()=>set(el.dataset.open!=='true'));nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});el.addEventListener('keydown',e=>{if(e.key==='Escape'&&el.dataset.open==='true'){set(false);btn.focus()}});
}
const viewerHeading=document.querySelector('.eco88-viewer .viewer-heading h1');if(viewerHeading)viewerHeading.textContent='시설 모니터링(3D)';
})();