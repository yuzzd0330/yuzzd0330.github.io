(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const external=`<svg class="external-cue" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 3h7v7M21 3l-9 9M10 5H4v15h15v-6"/></svg>`;
function divider(){const d=document.createElement('div');d.className='nature-rule';d.setAttribute('aria-hidden','true');d.innerHTML='<img src="assets/garden-static/bird-transparent.png" alt="" loading="lazy">';return d;}
document.querySelectorAll('body:not(.personal-archive) main > .section').forEach(s=>s.prepend(divider()));
// Height animation preserves native details semantics and keyboard activation.
const folds=new WeakSet();const animations=new WeakMap();
function bindFolds(scope=document){scope.querySelectorAll('.smooth-details').forEach(d=>{if(folds.has(d))return;folds.add(d);const summary=d.querySelector('summary'),body=d.querySelector('.fold-body');summary.addEventListener('click',e=>{if(reduced)return;e.preventDefault();const old=animations.get(d);if(old)return;const opening=!d.open;if(opening)d.open=true;const height=body.scrollHeight;const anim=body.animate([{height:opening?'0px':height+'px',opacity:opening?.25:1},{height:opening?height+'px':'0px',opacity:opening?1:.25}],{duration:390,easing:'cubic-bezier(.2,.7,.2,1)'});animations.set(d,anim);anim.onfinish=()=>{if(!opening)d.open=false;animations.delete(d)};anim.oncancel=()=>animations.delete(d)});});}
bindFolds();
function arrows(scope=document){
 scope.querySelectorAll('a.work-chip,a.text-link,.profile-project-links a,.deck-open,.explore-label').forEach(a=>{
  const cue=a.querySelector('.link-cue,.jump-cue');if(cue){cue.className='jump-cue';cue.textContent='↗'}
  else if(!a.querySelector('.jump-cue'))a.insertAdjacentHTML('beforeend','<span class="jump-cue" aria-hidden="true">↗</span>');
 });
 scope.querySelectorAll('a .external-cue').forEach(svg=>svg.outerHTML='<span class="jump-cue" aria-hidden="true">↗</span>');
 scope.querySelectorAll('a.pill:not([download])').forEach(a=>{if(!a.getAttribute('href')?.startsWith('#')&&!a.querySelector('.jump-cue'))a.insertAdjacentHTML('beforeend','<span class="jump-cue" aria-hidden="true">↗</span>')});
}
function profileEnhance(){const root=document.querySelector('.profile-page');if(!root||root.dataset.refined)return;root.dataset.refined='true';
 const frame=document.createElement('div');frame.className='garden-frame static-garden-frame';frame.setAttribute('aria-hidden','true');
 frame.innerHTML='<svg class="native-vine native-vine-left" viewBox="0 0 145 2172" aria-hidden="true"><image href="assets/garden-static/garden-vines-long.png" width="724" height="2172"/></svg><svg class="native-vine native-vine-right" viewBox="579 0 145 2172" aria-hidden="true"><image href="assets/garden-static/garden-vines-long.png" width="724" height="2172"/></svg>';root.prepend(frame);

 root.querySelectorAll('.profile-project-links a svg').forEach(svg=>svg.remove());arrows(root);
}
arrows();profileEnhance();const root=document.getElementById('main');if(root)new MutationObserver(()=>{profileEnhance();arrows(root)}).observe(root,{childList:true});
})();
