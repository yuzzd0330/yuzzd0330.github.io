(()=>{'use strict';
const bound=new WeakSet();
function charts(){
 document.querySelectorAll('.mini-chart').forEach(chart=>{
  if(bound.has(chart))return;bound.add(chart);
  const bars=[...chart.querySelectorAll('.mini-bar')];
  const note=document.createElement('p');note.className='chart-selection';note.setAttribute('aria-live','polite');note.textContent='点选年份，查看对应数值';chart.after(note);
  function select(bar){bars.forEach(b=>{b.classList.toggle('is-selected',b===bar);b.setAttribute('aria-pressed',String(b===bar))});note.textContent=bar.querySelector('em').textContent+' 年 · 年度存货减值损失 '+bar.querySelector('small').textContent+' 十亿元人民币';}
  bars.forEach(bar=>{bar.setAttribute('role','button');bar.tabIndex=0;bar.setAttribute('aria-pressed','false');bar.setAttribute('aria-label',bar.querySelector('em').textContent+' 年，年度存货减值损失 '+bar.querySelector('small').textContent+' 十亿元人民币');bar.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();select(bar)});bar.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();select(bar)}})});
 });
 document.querySelectorAll('.live-chart-bars').forEach(chart=>{
  if(bound.has(chart))return;bound.add(chart);
  chart.closest('.insight-panel')?.querySelectorAll('[data-metric]').forEach(b=>b.addEventListener('click',()=>chart.querySelectorAll('.live-chart-bar').forEach(bar=>bar.setAttribute('aria-pressed','false'))));
  chart.querySelectorAll('.live-chart-bar').forEach(bar=>{bar.setAttribute('aria-pressed','false');bar.addEventListener('click',()=>{chart.querySelectorAll('.live-chart-bar').forEach(b=>b.setAttribute('aria-pressed',String(b===bar)))});});
 });
}
charts();const main=document.querySelector('main');if(main)new MutationObserver(charts).observe(main,{childList:true,subtree:true});
})();
