/* SkillUp Physics — one presentation adapter for legacy and combined topic engines.
 * Navigation uses the engines' own links/buttons; no quiz state or auth access.
 */
(function(){
 'use strict';
 const body=document.body;
 if(!body?.hasAttribute('data-physics-central'))return;
 const main=document.querySelector('main')||document.querySelector('.wrap');
 if(!main)return;
 const design=body.dataset.unitDesign;
 if(!document.querySelector('main'))main.dataset.physicsMain='true';
 const modes=['learn','simulator','practice'];
 const modeName={learn:'Learn',simulator:'Simulator',practice:'Practice'};
 const modeOf=value=>{
  const val=String(value||'').trim().toLowerCase().replace(/[^a-z]/g,'');
  return /^(?:sim|simulate|simulation|simulator)$/.test(val)?'simulator':
   /^(?:practice|quiz)$/.test(val)?'practice':val==='learn'?'learn':null;
 };
 const controlMode=el=>modeOf(el.dataset.unitMode||el.dataset.page||el.dataset.module||el.dataset.mode||el.dataset.tab||el.dataset.panel||el.dataset.thermal)||modeOf(el.textContent);
 const controls=nav=>[...nav.querySelectorAll('a,button')].filter(el=>controlMode(el));
 const flag=(el,key,on)=>{if(el&&el.hasAttribute(key)!==on)el.toggleAttribute(key,on)};
 const topicTitle=body.dataset.physicsTitle||'Physics';
 function subtitle(mode){
  const label=document.querySelector('header :is(.brand,.sp-brand,.site-brand) small,header .learn-head small');
  if(label&&mode){const value='Physics · '+modeName[mode];if(label.textContent!==value)label.textContent=value;}
 }
 function possibleNav(){
  const identified=main.querySelector('#moduleNav,#elasticNav,#energyNav,#dimensionNav,#moduleTabs,#topicTabs,#modeTabs,#studyTabs,.thermal-nav');
  if(identified)return identified;
  return [...main.querySelectorAll('nav,.tabs,.page-tabs,.study-tabs,.topic-tabs,.elastic-nav,.module-nav,.mode-nav')].find(nav=>controls(nav).length>=2)||null;
 }
 function originalHeading(){
  return [...main.querySelectorAll('h1')].find(h=>!h.hasAttribute('data-physics-generated')&&h.id!=='question'&&!h.closest('#quiz,#finish,#finishSlot,.finish,.result-card'))||null;
 }
 function removeRedundancy(){
  for(const el of main.querySelectorAll('.page-step,.law-step,.pq-step,.step-label,.study-step'))if(/^\s*(?:step\s*)?[123]\s*\/\s*3(?:\s*[·•—-]\s*(?:practice|learn|simulator))?\s*$/i.test(el.textContent))flag(el,'data-physics-redundant',true);
  for(const el of main.querySelectorAll('.hero>p,.hero>div,.page-hero>p,.page-hero>div')){
   if(el.children.length===0&&/^\s*(?:step\s*[123]\s*\/\s*3\s*[·•—-]\s*(?:practice|learn|simulator)|complete the 30-question practice set and review your result\.)\s*$/i.test(el.textContent))flag(el,'data-physics-redundant',true);
  }
 }
 function makeSplitHeader(){
  let heading=main.querySelector('[data-physics-generated="title"]'),nav=main.querySelector('[data-physics-generated="navigation"]');
  // Older topic pages use a .wrap rather than <main>; construct the same accessible shell.
  if(!heading&&body.dataset.physicsSplit==='true'){
   heading=document.createElement('h1');heading.dataset.unitHeading='true';heading.dataset.physicsGenerated='title';
   heading.append(document.createTextNode(topicTitle+' '));
   const span=document.createElement('span');span.className='unit-mode-title';span.textContent='· '+modeName[design];heading.append(span);
   nav=document.createElement('nav');nav.dataset.unitNav='true';nav.dataset.physicsGenerated='navigation';nav.setAttribute('aria-label','Learning modes');
   for(const mode of modes.filter(m=>m!==design)){
    const href=body.getAttribute('data-physics-'+mode+'-url');
    if(!href)continue;
    const a=document.createElement('a');a.href=href;a.dataset.unitMode=mode;a.textContent=modeName[mode];nav.append(a);
   }
   const header=main.querySelector(':scope>header');
   if(header)header.after(heading,nav);else main.prepend(heading,nav);
  }
  if(heading&&nav&&controls(nav).length===2){
   const nestedHeader=main.querySelector(':scope>header');if(nestedHeader&&heading.previousElementSibling!==nestedHeader)nestedHeader.after(heading,nav);
   // Hide only old topic navigation (all controls must be independent local links).
   for(const old of main.querySelectorAll('nav,.tabs,.page-tabs,.study-tabs,.topic-tabs,.law-nav,.batch-nav')){
    if(old===nav||old.contains(nav)||old.closest('header'))continue;
    const all=controls(old);
    if(all.length>=2&&all.every(el=>el.tagName==='A'))flag(old,'data-physics-legacy-nav',true);
   }
   const old=originalHeading();if(old)flag(old,'data-physics-legacy-heading',true);
  }else{
   // Incomplete legacy topics keep real destinations instead of inventing missing content.
   const old=originalHeading();if(old)old.dataset.unitHeading='true';
   const native=possibleNav();if(native)native.dataset.unitNav='true';
  }
  subtitle(design);removeRedundancy();
 }
 if(design!=='combined'){makeSplitHeader();return;}
 let nav,heading,requested=modeOf(new URLSearchParams(location.search).get('mode')),applied=!requested,observer,lastActive;
 function activeMode(){
  for(const k of ['elasticPage','energyPage','physicsPage','module','page','mode','tab']){
   const mode=modeOf(main.dataset[k]);if(mode)return mode;
  }
  if(heading){
   const m=heading.textContent.match(/(?:[·•—–-]\s*)(Learn|Simulator|Practice)(?:\s*[·•—–-]?\s*[123]\s*\/\s*3)?\s*$/i);
   if(m)return modeOf(m[1]);
  }
  const active=nav?.querySelector('[aria-current="page"],[aria-selected="true"],.active,.selected');
  return active?controlMode(active):null;
 }
 function stripCounter(el){if(!el)return;for(const node of el.childNodes){if(node.nodeType===3){const value=node.textContent.replace(/\s*(?:[·•—–-]\s*)?[123]\s*\/\s*3\s*$/,'');if(value!==node.textContent)node.textContent=value;}}}
 function syncCombined(){
  if(!nav||!nav.isConnected)nav=possibleNav();
  if(!heading||!heading.isConnected)heading=originalHeading();
  if(heading){heading.dataset.unitHeading='true';stripCounter(heading);}
  if(nav)nav.dataset.unitNav='true';
  const active=activeMode(),items=nav?controls(nav):[];
  if(active){subtitle(active);lastActive=active;}
  for(const control of items){
   const mode=controlMode(control);
   stripCounter(control);
   control.dataset.unitMode=mode;
   // Controllers with two alternative buttons already own visibility. For older
   // three-tab controllers hide only the active tab, without replacing its node.
   flag(control,'data-physics-current',items.length>=3&&active===mode);
  }
  if(!applied&&active===requested)applied=true;
  if(!applied&&requested&&nav){
   const choice=items.find(el=>controlMode(el)===requested&&!el.disabled);
   if(choice){applied=true;choice.click();queueMicrotask(syncCombined);}
  }
  if(nav&&heading&&!observer){
   observer=new MutationObserver(syncCombined);
   observer.observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-selected','aria-current','class','hidden']});
   observer.observe(heading,{childList:true,subtree:true,characterData:true});
   observer.observe(main,{attributes:true,attributeFilter:['data-elastic-page','data-energy-page','data-physics-page','data-page','data-mode','data-tab','data-module']});
  }
 }
 syncCombined();removeRedundancy();
 if(!nav||!heading)document.addEventListener('DOMContentLoaded',syncCombined,{once:true});
 window.addEventListener('load',syncCombined,{once:true});
})();
