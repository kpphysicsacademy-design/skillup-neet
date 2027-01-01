const {test,expect}=require('@playwright/test');
const base='http://127.0.0.1:8765';
async function mock(page,mode){
 await page.route('**/*',async r=>{
  const url=new URL(r.request().url());
  if(url.origin!==base)return r.abort();
  if(url.pathname==='/central-config.js')return r.fulfill({contentType:'application/javascript',body:''});
  if(url.pathname==='/central-auth.js')return r.fulfill({contentType:'application/javascript',body:`
   const mode=${JSON.stringify(mode)}, auth={currentUser:mode==='guest'?null:{uid:mode==='teacher'?'teacher':'learner'},onAuthStateChanged(fn){setTimeout(()=>fn(auth.currentUser),0)}};
   const date=Date.now()+25*60000, stamp={toMillis:()=>Date.now()};
   const roomData={teacher_id:'teacher',subject:'Physics',exam:'NEET',open:true,created_at:stamp,ends_at:{toMillis:()=>date},retention_until:{toMillis:()=>date+7*86400000}};
   function snap(ref,data){return {ref,id:ref.id,exists:data!==null,data:()=>data,metadata:{fromCache:false,hasPendingWrites:false}}}
   function ref(path){
     const id=path.split('/').at(-1);
     const self={path,id,collection(k){return ref(path+'/'+k)},doc(k='ABCDEFGHIJKLMNOPQRST'){return ref(path+'/'+k)},where(){return self},limit(){return self},orderBy(){return self},
     async get(){if(path==='skillup_study_config/live'){if(mode==='denied')throw Error('denied');return snap(self,{enabled:mode!=='disabled'})}if(path==='skillup_study_teachers/'+auth.currentUser.uid)return snap(self,mode==='teacher'?{enabled:true}:null);if(path==='skillup_study_rooms/ABCDEFGHIJKLMNOPQRST')return snap(self,roomData);return snap(self,null)},
     onSnapshot(opts,fn){let timer=setTimeout(async()=>{if(path==='skillup_study_rooms'){fn({metadata:{fromCache:false,hasPendingWrites:false},docs:[snap(ref(path+'/ABCDEFGHIJKLMNOPQRST'),roomData)]});return}
     if(path.endsWith('/messages')){fn({metadata:{fromCache:false,hasPendingWrites:false},docs:[snap(ref(path+'/example'),{alias:'Teacher',kind:'teacher',text:'Review Newton laws.',published_at:stamp})]});return}
     if(path.endsWith('/pending')){fn({metadata:{fromCache:false,hasPendingWrites:false},docs:[snap(ref(path+'/learner'),{alias:'Learner A123',message_id:'1234567890ABCDEFGHIJ',status:'pending',text:'Explain force.',created_at:stamp})]});return}
     if(path.endsWith('/members')||path.endsWith('/reports')){fn({metadata:{fromCache:false,hasPendingWrites:false},docs:[]});return}
     fn(await self.get())},0);return ()=>clearTimeout(timer)}
     };return self;
   }
   window.SkillUpAuth={auth,db:{collection:ref}};
  `});
  return r.continue();
 });
}
for(const width of [320,390,768,1440])test('teacher review interface '+width,async({page})=>{
 await page.setViewportSize({width,height:900}); await mock(page,'teacher');
 await page.goto(base+'/study-rooms.html');
 await expect(page.getByRole('heading',{name:'Start a supervised session'})).toBeVisible();
 await page.getByRole('button',{name:'Open room',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Physics study room'})).toBeVisible();
 await expect(page.getByText('Review Newton laws.')).toBeVisible();
 await expect(page.getByText('Explain force.')).toBeVisible();
 await expect(page.getByRole('button',{name:'Approve',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Reject',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Post to room'})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});
for(const [mode,title] of [['guest','Sign in to join a classroom'],['disabled','Live rooms are not enabled'],['denied','Live rooms awaiting activation']])test('fail closed: '+mode,async({page})=>{
 await mock(page,mode);await page.goto(base+'/study-rooms.html');await expect(page.getByRole('heading',{name:title})).toBeVisible();await expect(page.locator('#messageForm')).toBeHidden();await expect(page.locator('#teacherPanel')).toBeHidden();await expect(page.locator('#joinPanel')).toBeHidden();
});
test('student has code entry but no role escalation or room directory',async({page})=>{
 await mock(page,'student');await page.goto(base+'/study-rooms.html');
 await expect(page.getByRole('heading',{name:'Join your classroom'})).toBeVisible();
 await expect(page.getByRole('textbox',{name:'Room code'})).toBeVisible();
 await expect(page.locator('#teacherPanel')).toBeHidden();
 await expect(page.locator('#activePanel')).toBeHidden();
});
