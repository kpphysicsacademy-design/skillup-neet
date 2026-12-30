/* Shared standalone Maths Learn / Simulator shell. Preserve each page's engine and educational content. */
(() => {
  'use strict';
  const file=location.pathname.split('/').pop();
  const match=file.match(/^maths-.+-(learn|simulator)\.html$/i);
  if(!match)return;
  const mode=match[1], other=mode==='learn'?'simulator':'learn';
  const root=document.documentElement;
  root.classList.add('su-maths-study');
  root.dataset.mathsStudyMode=mode;
  const $=(s,el=document)=>el.querySelector(s);
  const $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
  const archive='/maths-chord-properties-class9-quiz-archive.html';
  function target(href,kind){
    try{
      const u=new URL(href,location.href);
      if(u.origin!==location.origin || !/^\/maths-[^/]+\.html$/i.test(u.pathname))return '';
      return (kind==='quiz'?(/-(?:quiz|practice)\.html$/i.test(u.pathname)||u.pathname===archive):u.pathname.endsWith('-'+kind+'.html'))?u.pathname:'';
    }catch(_){return '';}
  }
  function isHome(a){try{return new URL(a.href,location.href).pathname==='/maths-home.html'}catch(_){return false}}
  const kinds=['quiz','learn','simulator'];
  function modeLink(a){return kinds.some(k=>target(a.href,k));}
  function header(){
    let h=$$('header').find(x=>!x.matches('.hero,.page-hero,.study-hero')&&!$('h1',x)&&($('a[href]',x)||$('.brand',x)));
    let row=h&&($('.nav,.top',h)||h);
    if(!h){
      const old=$$('body > nav.nav,body > nav.top,.wrap > .top:first-child,.wrap > nav.nav:first-child,.wrap > nav.top:first-child').find(x=>!$('h1,h2',x)&&$('a[href]',x));
      h=document.createElement('header');
      if(old){old.before(h);h.append(old);row=old;}
      else{row=document.createElement('div');row.className='nav';h.append(row);document.body.prepend(h);}
    }
    h.classList.add('su-mp-header');
    row.classList.add('su-mp-header-row');
    const links=$$('a[href]',row).filter(a=>!a.closest('.home-menu,.home-menu-panel'));
    let brand=$('.brand',row)||Array.from(row.children).find(el=>/^(B|STRONG)$/.test(el.tagName)&&/skillup/i.test(el.textContent));
    const back=links.find(a=>a!==brand&&(a.classList.contains('back')||/^\s*←/.test(a.textContent)))||links.find(a=>a!==brand&&isHome(a))||document.createElement('a');
    const homeHref=links.find(isHome)?.getAttribute('href')||'maths-home.html';
    back.href=homeHref;
    back.classList.remove('brand');
    back.classList.add('back','su-mp-back');
    back.textContent='←';
    back.removeAttribute('aria-labelledby');back.setAttribute('aria-label','Back to Maths path');
    row.prepend(back);
    // Header links are consolidated into the two topic buttons below.
    for(const a of links)if(a!==back&&a!==brand&&(modeLink(a)||isHome(a)))a.remove();
    if(!brand||brand===back){brand=document.createElement('span');}
    else if(brand.matches('a')){
      const replacement=document.createElement('span');brand.replaceWith(replacement);brand=replacement;
    }
    brand.classList.add('brand');
    brand.replaceChildren(document.createTextNode('SkillUp '),Object.assign(document.createElement('span'),{textContent:'Maths'}));
    back.after(brand);
    // Old menus and redundant labels are not part of the new topic navigation.
    for(const el of Array.from(row.children))if(el!==brand&&el!==back&&!(el.matches('#xp,#streak,#hearts')||$('#xp,#streak,#hearts',el)))el.classList.add('su-ms-header-extra');
    return h;
  }
  function hero(){
    const title=$('main h1,.wrap h1,body > h1')||$('h1');
    let box=title?.closest('.hero,.intro,.page-hero,.study-hero');
    if(!box&&title){
      box=document.createElement('section');box.className='hero';
      const before=title.previousElementSibling,after=title.nextElementSibling;
      title.before(box);
      if(before?.matches('.eyebrow,.kicker,.chapter,.muted')&&!before.querySelector('a,button,input'))box.append(before);
      box.append(title);
      if(after?.matches('p,.sub,.muted,.lead,.subtitle')&&!after.querySelector('a,button,input'))box.append(after);
    }
    if(!box){
      box=document.createElement('section');box.className='hero';
      const h=document.createElement('h1');h.textContent=document.title.split(/\s*[|·–—]\s*/)[0]||'Maths';
      box.append(h);($('main,.wrap')||document.body).prepend(box);
    }
    box.classList.add('su-ms-hero');
    return box;
  }
  function primaryLink(a,box){
    if(a.closest('.su-mp-header,.home-menu,.home-menu-panel,.su-ms-modes'))return false;
    if(a.closest('.su-ms-hero,.hero,.intro,.topic-actions,.topic-links,.study-links,nav[aria-label*="topic" i]'))return true;
    const container=a.closest('.links,.actions,.nav-links,.study-nav,.mode-links')||a;
    const firstContent=$('main .card,main .panel,main .study-card,.wrap > .card,.wrap > .panel,.wrap > .study-card');
    if(firstContent&&!(container.compareDocumentPosition(firstContent)&Node.DOCUMENT_POSITION_FOLLOWING))return false;
    return container.parentElement===box.parentElement||container.parentElement===box;
  }
  function withContext(href,key){
    if(!key)return href;
    const u=new URL(href,location.href);u.searchParams.set('fromQuiz',key);
    return u.pathname+u.search+u.hash;
  }
  async function init(){
    if(root.dataset.mathsStudyReady||root.dataset.mathsStudyInitializing)return;
    root.dataset.mathsStudyInitializing='true';
    const original=$$('a[href]').map(a=>({a,href:a.getAttribute('href')}));
    let route={},loaded=false;
    try{
      const r=await fetch('/assets/maths-study-routes.json?v=20261231-maths-study-v2');
      if(!r.ok)throw Error('route registry unavailable');
      route=(await r.json())[file]||{};loaded=true;
    }catch(e){console.warn('Maths study route registry:',e.message);}
    const requested=new URLSearchParams(location.search).get('fromQuiz');
    const context=requested&&Object.prototype.hasOwnProperty.call(route.contexts||{},requested)?route.contexts[requested]:null;
    const selected=context||route;
    header();const box=hero();
    // Remove only duplicated top-level mode navigation. Retain lesson-specific
    // links inside instructional cards (e.g. a practice exercise for another subtopic).
    for(const {a} of original){
      if(!a.isConnected||!primaryLink(a,box)||(!modeLink(a)&&!isHome(a)))continue;
      const parent=a.parentElement;
      a.remove();
      if(parent!==box&&!parent.children.length&&!parent.textContent.trim()&&parent.matches('nav,.links,.topic-actions,.topic-links,.study-links,.actions,.nav-links,.study-nav,.mode-links'))parent.remove();
    }
    const nav=document.createElement('nav');nav.className='topic-actions su-mp-modes su-ms-modes';nav.setAttribute('aria-label','Learning modes');
    for(const kind of ['quiz',other]){
      const label=kind==='quiz'?'Quiz':kind==='learn'?'Learn':'Simulator';
      let href=selected[kind];
      if(!loaded)href=original.find(x=>target(x.href,kind))?.href;
      if(href&&target(href,kind)){
        const a=document.createElement('a');
        a.href=kind===other&&context?withContext(href,requested):href;
        // Preserve relative hrefs on ordinary direct links (including version parameters).
        a.setAttribute('href',kind===other&&context?withContext(href,requested):href);
        a.textContent=label;a.setAttribute('aria-label',label);nav.append(a);
      }else{
        const span=document.createElement('span');span.textContent=label;span.setAttribute('aria-disabled','true');span.setAttribute('aria-label',label+' not available yet');span.title=label+' is not available for this topic yet';nav.append(span);
      }
    }
    box.append(nav);
    const absent=$$('[aria-disabled="true"]',nav);
    if(absent.length){const p=document.createElement('p');p.className='su-mp-unavailable';p.textContent=absent.map(e=>e.textContent).join(' and ')+(absent.length===1?' is':' are')+' not available yet.';box.append(p);}
    root.dataset.mathsStudyReady='true';delete root.dataset.mathsStudyInitializing;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
