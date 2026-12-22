/* Owner-scoped local page completion; legacy anonymous records remain untouched. */
(function(root){
 const kinds=['learn','sim','practice'];
 function mount({concept,kind,auth,storage,element,panel,slot,reload,combined=false}){
  let owner=null, initialized=false;
  const key=uid=>'skillup-physics-'+concept+'-pages-v2:'+encodeURIComponent(uid);
  function read(uid){try{const s=JSON.parse(storage.getItem(key(uid))||'{}');return Object.fromEntries(kinds.map(k=>[k,s[k]===true]));}catch{return {};}}
  function draw(){if(element)element.textContent=owner?'Progress: '+kinds.filter(k=>read(owner)[k]).length+'/3 pages completed':'Sign in to track page progress';}
  function complete(pageKind=kind){if(!kinds.includes(pageKind))return;if(!owner||auth.currentUser?.uid!==owner)return;try{storage.setItem(key(owner),JSON.stringify({...read(owner),[pageKind]:true}));if(pageKind==='learn'){const raw=concept.replace(/-/g,' ');storage.setItem('skillup-last-learn:'+encodeURIComponent(owner)+':Physics',JSON.stringify({concept:raw,at:Date.now()}));}}catch{}draw();}
  draw();
  if(!auth)return;
  auth.onAuthStateChanged(user=>{
   const next=user?.uid||null;
   if(initialized&&owner!==next){owner=null;draw();reload();return;}
   initialized=true;owner=next;draw();
  },()=>{owner=null;draw();});
  if(!combined&&kind==='learn'&&panel){
   const last=panel.lastElementChild;
   if(last&&'IntersectionObserver' in root){
    const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){complete('learn');observer.disconnect();}},{threshold:0.6});
    observer.observe(last);
   }else{
    let done=false;
    const onScroll=()=>{if(done)return;const rect=panel.getBoundingClientRect();if(rect.bottom<=root.innerHeight+80){done=true;complete('learn');root.removeEventListener('scroll',onScroll);}};
    root.addEventListener('scroll',onScroll,{passive:true});
   }
  }
  if(!combined&&kind==='sim'&&panel){panel.addEventListener('input',()=>complete());panel.addEventListener('change',()=>complete());panel.addEventListener('click',e=>{if(e.target.closest('[data-preset]'))complete();});}
  if(!combined&&kind==='practice'&&slot)new MutationObserver(()=>{if(slot.children.length)complete();}).observe(slot,{childList:true});
  return {complete};
 }
 root.PhysicsPageCompletion={mount};
 if(typeof module!=='undefined')module.exports={mount};
})(typeof window==='undefined'?globalThis:window);
