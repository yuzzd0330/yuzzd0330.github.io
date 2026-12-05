(()=>{'use strict';
const paths={
chart:'M4 4v16h16M8 15l4-6 4 3 4-7',
shield:'M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6',
search:'M16 16l5 5 M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0',
table:'M4 4h16v16H4z M4 9h16 M4 14h16 M9 4v16 M14 9v11',
book:'M12 5v15 M12 5C8 2 4 3 2 4v15c3-1 6-1 10 1 4-2 7-2 10-1V4c-3-1-6-1-10 1',
compass:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M16 8l-3 5-5 3 3-5z',
code:'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',
people:'M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21v-3c0-4 12-4 12 0v3 M17 4c5 0 5 8 0 8 M18 15c4 0 4 3 4 6',
music:'M9 18V5l11-2v13 M9 8l11-2 M9 18c0 4-7 4-7 1s7-4 7-1 M20 16c0 4-7 4-7 1s7-4 7-1',
crystal:'M8 3h8l6 7-10 12L2 10z M2 10h20 M8 3l-2 7 6 12 6-12-2-7',
pen:'M4 16l-1 5 5-1L21 7l-4-4z M14 6l4 4 M4 16l4 4',
target:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
school:'M2 8l10-5 10 5-10 5z M6 11v7c4 3 8 3 12 0v-7 M22 8v10'
};
function svg(name){return `<svg class="site-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.compass}"/></svg>`}
function icons(scope=document){scope.querySelectorAll('.site-icon-slot').forEach(el=>{if(!el.querySelector('svg'))el.innerHTML=svg(el.dataset.icon)});}
icons();
// A consistent reveal system for both static and dynamically rendered pages.
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const watched=new WeakSet();let observer;
if(!reduce&&'IntersectionObserver'in window){document.documentElement.classList.add('motion-ready');observer=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}},{threshold:.06});}
function motion(scope=document){scope.querySelectorAll('.project,.featured-card,.profile-hero,.profile-section,.interest-lines article,.working-style article,.hobby-grid article,.detail-title,.detail-overview,.evidence-item,.story-part,.file-row,.insight-panel,.intro,.archive-stage-filters,.portfolio-download,.featured-section>.section-heading,.stats,.filter-bar,.toolbar,.resume-entry,.award-card').forEach((el,i)=>{if(watched.has(el))return;watched.add(el);el.classList.add('reveal');el.style.setProperty('--reveal-delay',Math.min(i%3,2)*75+'ms');if(observer)observer.observe(el);else el.classList.add('visible')});}
const root=document.getElementById('main');
function enhanceArchive(){if(!root)return;
const profile=root.querySelector('.profile-page');
if(profile){root.querySelectorAll('.profile-section h2').forEach((h,i)=>{if(!h.querySelector('svg'))h.insertAdjacentHTML('afterbegin',svg(h.textContent.includes('兴趣与创作')?'crystal':['compass','people','school','crystal'][i]))});root.querySelectorAll('.hobby-grid article').forEach((el,i)=>{if(!el.querySelector('.hobby-symbol'))el.insertAdjacentHTML('afterbegin',`<span class="hobby-symbol">${svg(['music','crystal','pen','code','target','book'][i])}</span>`)});}
const intro=root.querySelector('.intro');if(intro&&!intro.querySelector('.archive-art'))intro.insertAdjacentHTML('beforeend',`<div class="archive-art" aria-hidden="true"><img src="assets/highlights/cxmt-investor.png" alt=""><img src="assets/apple-valuation-summary.png" alt=""><span>Evidence / Models / Research</span></div>`);
root.querySelectorAll('.project .project-bottom').forEach(el=>{if(!el.querySelector('.explore-label'))el.insertAdjacentHTML('beforeend','<span class="explore-label">探索项目</span>')});
motion(root);
}
enhanceArchive();motion();
if(root){let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;enhanceArchive()})}).observe(root,{childList:true});}
// Topic tabs retain substantive text at every step.
const cases={judgment:['压力缓解有依据，持续性仍需检验。','价格回升提高可变现净值，规模与较低单位成本缩小成本与可变现净值的差距。但改善可能同时包含周期与结构因素，不能直接把较低减值等同于长期风险消失。'],basis:['年度损失与期末准备，需要分开读。','2023–2025 年的年度损失为 11.50、1.83、0.47 十亿元人民币，期末准备比例为 25.30%、12.48%、2.69%。前者反映当期损失，后者反映期末余额的减值程度；还应结合存货规模与在产品占比，检验结论是否一致。'],role:['负责投资者评价，保留判断条件。','我负责 Part 6，结合年度损失、期末准备比例、存货规模与在产品占比进行评价，区分周期性价格回升和结构性改善，并提出后续检验：当 DRAM 价格走弱时，成本与产品结构改善能否持续。完整展示为团队共同成果。']};
document.querySelectorAll('[data-case-view]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-case-view]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const [title,text]=cases[b.dataset.caseView];const out=document.querySelector('#cxmt-case-answer');out.innerHTML='<h4>'+title+'</h4><p>'+text+'</p>';out.animate?.([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:reduce?0:260});});
// Shared on-page image inspection for the new editorial layouts.
let zoomDialog;
document.querySelectorAll('[data-zoom-src]').forEach(b=>b.onclick=()=>{
 if(!zoomDialog){
  zoomDialog=document.createElement('dialog');zoomDialog.className='image-dialog';
  zoomDialog.innerHTML='<header><span></span><button class="zoom-close" aria-label="关闭图片"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header><div class="zoom-toolbar"><button data-z="out" aria-label="缩小">−</button><output>100%</output><button data-z="in" aria-label="放大">＋</button><button data-z="fit">适合窗口</button><a target="_blank" rel="noopener">打开原图 ↗</a></div><div class="zoom-viewport"><img alt="" draggable="false"></div>';
  document.body.append(zoomDialog);zoomDialog.querySelector('.zoom-close').onclick=()=>zoomDialog.close();
  zoomDialog.addEventListener('click',e=>{if(e.target===zoomDialog)zoomDialog.close()});
  const v=zoomDialog.querySelector('.zoom-viewport'),im=v.querySelector('img');let scale=1,base=0,drag;
  const fit=()=>{base=Math.min(im.naturalWidth,v.clientWidth);scale=1;paint()};
  const paint=()=>{im.style.width=base*scale+'px';zoomDialog.querySelector('output').value=Math.round(scale*100)+'%'};
  im.onload=fit;zoomDialog.fit=fit;
  zoomDialog.querySelectorAll('[data-z]').forEach(x=>x.onclick=()=>{if(x.dataset.z==='fit')return fit();scale=Math.max(.5,Math.min(6,scale*(x.dataset.z==='in'?1.5:1/1.5)));paint()});
  im.ondblclick=()=>{scale=scale>1?1:2;paint()};
  v.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;drag={x:e.clientX,y:e.clientY,left:v.scrollLeft,top:v.scrollTop};v.setPointerCapture(e.pointerId)});
  v.addEventListener('pointermove',e=>{if(drag){v.scrollLeft=drag.left+drag.x-e.clientX;v.scrollTop=drag.top+drag.y-e.clientY}});
  v.addEventListener('pointerup',()=>drag=null);v.addEventListener('pointercancel',()=>drag=null);
 }
 zoomDialog.querySelector('header span').textContent=b.dataset.zoomTitle;
 const im=zoomDialog.querySelector('img');im.alt=b.dataset.zoomTitle;zoomDialog.querySelector('.zoom-toolbar a').href=b.dataset.zoomSrc;
 zoomDialog.showModal();im.src=b.dataset.zoomSrc;if(im.complete&&im.naturalWidth)zoomDialog.fit();
});
// Icons represent the work domain, never an invented employer mark.
document.querySelectorAll('.resume-section h2').forEach((h,i)=>h.insertAdjacentHTML('afterbegin',svg(['school','shield','people','code'][i])));
document.querySelectorAll('#internships .resume-entry').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',`<span class="entry-symbol">${svg(['chart','shield','search'][i])}</span>`));
})();
