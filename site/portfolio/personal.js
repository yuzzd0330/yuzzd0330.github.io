(()=>{'use strict';
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.personal-links');
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'关闭菜单':'菜单'});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver'in window&&!reduced){document.documentElement.classList.add('motion-ready');const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));}
const progress=document.querySelector('.progress-line');function updateProgress(){const range=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.transform=`scaleX(${range>0?scrollY/range:0})`;}
addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const works=[
{kicker:'INVENTORY / CXMT',title:'改善，需要证据。',desc:'年度减值损失 · RMB bn',foot:'来源：小组展示第 26 页 · Part 6 投资者评价',caption:'区分周期回升与结构改善',id:'bmt5100-cxmt',html:`<div class="mini-chart" aria-label="年度减值损失：2023年11.50，2024年1.83，2025年0.47，十亿元人民币"><div class="mini-bar" style="--h:94%"><small>11.50</small><em>2023</em></div><div class="mini-bar" style="--h:15%"><small>1.83</small><em>2024</em></div><div class="mini-bar" style="--h:4%"><small>0.47</small><em>2025</em></div></div><p class="hero-finding">损失下降只是起点：还要区分价格周期、单位成本与产品结构的作用。</p>`},
{kicker:'FORECASTING / APPLE',title:'把假设，连接到利润。',desc:'FY2026 · 课程模型全年预测',foot:'来源：原工作簿 C2 Annual IS Forecast',caption:'收入结构、利润率与EPS的连接',id:'apple-valuation',html:`<div class="hero-model"><div class="model-main"><span>NET SALES · 营业收入</span><strong>$477.52<span>bn</span></strong></div><div class="model-row"><span>Products<small>产品收入</small></span><b>$353.59 bn</b></div><div class="model-row"><span>Services<small>服务收入</small></span><b>$123.93 bn</b></div><div class="model-eps"><span>稀释 EPS</span><strong>$8.87</strong></div></div><p class="hero-finding">分产品构建收入，再通过利润率、费用、税率与股数衔接 EPS。</p>`},
{kicker:'RESEARCH / SURF',title:'沿着异常，回到事实。',desc:'跨行业会计舞弊模式研究 · *ST 天沃案例',foot:'来源：团队研究海报与原项目档案',caption:'财务异常，需要交叉核验',id:'surf',html:`<div class="hero-evidence"><div class="evidence-paper"><img src="assets/surf-1.jpg" alt="SURF团队研究海报局部"><span>团队研究海报</span></div><div class="evidence-steps"><div><b>财务数据</b><small>Python 清洗与比率计算</small></div><div><b>披露核对</b><small>核验跨年度异常变化</small></div><div><b>监管资料</b><small>区分风险线索与已认定事实</small></div></div></div><p class="hero-finding">用业务背景解释指标变化，以披露和监管材料限定结论。</p>`}
];
const tabs=document.querySelectorAll('[data-work-tab]');
if(tabs.length){
 const studio=document.querySelector('.hero-studio');
 const blue=[
 ['我的判断','损失减少，还不等于风险消失。','结合存货规模、在产品占比与准备比例，区分价格周期回升和成本、产品结构改善。','个人负责 · Part 6 投资者评价'],
 ['模型如何成立','每一个结果，都应该能回到假设。','由产品与服务收入出发，连接毛利率、费用、税率和稀释股数，解释利润与 EPS。','个人负责 · 季度及全年利润表预测'],
 ['研究中的边界','异常是起点，核验才让判断前进。','把指标变化与业务背景、信息披露及监管资料交叉核对，让线索和已认定事实各有位置。','个人负责 · *ST 天沃案例数据分析']
 ];
 studio.querySelector('.hero-work').remove();studio.querySelector('.hero-caption').remove();
 const deck=document.createElement('div');deck.className='hero-decks';
 deck.innerHTML=works.map((w,i)=>`<div class="hero-pair" data-pair="${i}" role="tabpanel" id="work-panel-${i}" aria-labelledby="work-tab-${i}"><a href="projects.html#project/${w.id}" class="hero-work" data-panel="${w.id}" aria-label="查看${w.title}完整作品"><div class="work-head"><span>${w.kicker}</span><span>研究手记</span></div><h2>${w.title}</h2><p class="work-desc">${w.desc}</p><div>${w.html}</div><p class="chart-foot">${w.foot}</p><span class="deck-open">查看完整作品 <b class="jump-cue" aria-hidden="true">↗</b></span></a><div class="hero-caption"><small>${blue[i][0]} · ANALYSIS NOTE</small><h3>${blue[i][1]}</h3><p>${blue[i][2]}</p><span class="caption-role">${blue[i][3]}</span></div></div>`).join('');
 studio.insertBefore(deck,studio.querySelector('.hero-tabs'));
 const pairs=[...deck.children];let current=-1,busy=false,queued=null,lastWidth=0;
 function fitDeck(){
  deck.style.removeProperty('--white-height');deck.style.removeProperty('--blue-height');
  const whites=pairs.map(p=>p.querySelector('.hero-work')),blues=pairs.map(p=>p.querySelector('.hero-caption'));
  const wh=Math.max(...whites.map(c=>c.offsetHeight)),bh=Math.max(...blues.map(c=>c.offsetHeight));
  deck.style.setProperty('--white-height',wh+'px');deck.style.setProperty('--blue-height',bh+'px');deck.style.height=(wh+bh+54)+'px';
 }
 new ResizeObserver(entries=>{const width=entries[0].contentRect.width;if(Math.abs(lastWidth-width)<1)return;lastWidth=width;fitDeck()}).observe(studio);
 const contentObserver=new ResizeObserver(fitDeck);deck.querySelectorAll('.hero-work,.hero-caption').forEach(el=>contentObserver.observe(el));
 deck.querySelectorAll('img').forEach(img=>img.addEventListener('load',fitDeck,{once:true}));document.fonts?.ready.then(fitDeck);fitDeck();
 function tabsState(i){tabs.forEach((t,n)=>{t.id='work-tab-'+n;t.setAttribute('aria-controls','work-panel-'+n);t.setAttribute('aria-selected',String(n===i));t.tabIndex=n===i?0:-1})}
 function setWork(i){
  if(busy){queued=i;return}if(i===current)return;
  const old=current<0?null:pairs[current],next=pairs[i],direction=current<0||i>current?1:-1;current=i;tabsState(i);deck.classList.add('is-switching');
  pairs.forEach((pair,n)=>{pair.dataset.rank=(n-i+3)%3;pair.setAttribute('aria-hidden',String(n!==i));pair.inert=n!==i;pair.style.zIndex=n===i?4:1;pair.classList.remove('is-leaving')});
  if(!old||reduced){deck.classList.remove('is-switching');return;}
  busy=true;old.classList.add('is-leaving');old.style.zIndex=5;
  next.style.zIndex=6;
  const duration=720,easing='cubic-bezier(.4,0,.2,1)',animations=[];
  for(const selector of ['.hero-work','.hero-caption']){
   const from=old.querySelector(selector),to=next.querySelector(selector);
   animations.push(from.animate([{opacity:1,transform:'translateX(0) scale(1)'},{opacity:0,transform:`translateX(${-direction*22}px) scale(.99)`}],{duration,easing,fill:'both'}));
   animations.push(to.animate([{opacity:0,transform:`translateX(${direction*30}px) scale(.99)`},{opacity:1,transform:'translateX(0) scale(1)'}],{duration,easing,fill:'both'}));
  }
  Promise.all(animations.map(a=>a.finished.catch(()=>{}))).then(()=>{deck.classList.remove('is-switching');old.classList.remove('is-leaving');old.style.zIndex=1;next.style.zIndex=4;animations.forEach(a=>a.cancel());busy=false;const target=queued;queued=null;if(target!==null&&target!==current)setWork(target)});
 }
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>setWork(i));t.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%tabs.length;if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();setWork(next);tabs[next].focus()}})});setWork(0);
}
})();
