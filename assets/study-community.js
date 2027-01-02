/* Study Buddy Community: read only the signed-in account's existing role and
 * membership documents. Do not read posts/progress, join groups, grant roles,
 * enable rooms, or share planner data from this workspace. */
(function(root){
  "use strict";
  const byPath=(db,path)=>db.doc(path).get({source:"server"});
  async function record(db,path){
    try {
      const doc=await byPath(db,path);
      return doc.exists?doc.data():null;
    } catch (_) { return undefined; }
  }
  const approvedRole=doc=>doc?.enabled===true&&["mentor","admin"].includes(doc.role)?doc.role:null;
  async function readAccess(db,uid,stillOwns=()=>true){
    if(!db||typeof uid!=="string"||!uid||uid.includes("/")||!stillOwns())return null;
    const [member,moderator,config]=await Promise.all([
      record(db,"skillup_communities/skillup-main/members/"+uid),
      record(db,"skillup_community_moderators/"+uid),
      record(db,"skillup_study_config/live")
    ]);
    if(!stillOwns())return null;
    const role=approvedRole(moderator);
    const live=config?.enabled===true;
    // Teacher records are only readable when the supervised service is enabled.
    const teacher=live?await record(db,"skillup_study_teachers/"+uid):null;
    if(!stillOwns())return null;
    return {
      membership:member===undefined?"Unavailable":member?.user_id===uid?"Member":member===null?"Not joined":"Unavailable",
      mentor:moderator===undefined?"Unavailable":role==="admin"?"Approved administrator":role==="mentor"?"Approved mentor":"Not approved",
      teacher:config===undefined?"Unavailable":!live?"Service disabled":teacher===undefined?"Unavailable":teacher?.enabled===true?"Verified teacher":"Not verified",
      rooms:config===undefined?"Availability unavailable":live?"Administrator enabled · assigned access required":"Not available · disabled",
      role
    };
  }
  if(typeof module==="object"&&module.exports){module.exports={readAccess,approvedRole};return}
  const panel=document.getElementById("study-community");
  if(!panel||panel.hidden)return;
  const $=id=>document.getElementById(id),api=root.SkillUpAuth;
  const ids=["hub-membership","hub-mentor","hub-teacher","hub-room-state"];
  let generation=0,owner=null;
  const current=()=>api?.auth?.currentUser?.uid||null;
  function reset(message,signIn=false){
    $("hub-account-status").textContent=message;
    $("hub-signin").hidden=!signIn;
    for(const id of ids)$(id).textContent=id==="hub-room-state"?"Availability not verified":"—";
    $("hub-moderator-link").hidden=true;
    $("hub-mentor-link").hidden=true;
  }
  async function account(user){
    const uid=user?.uid||null;
    if(uid!==current())return;
    const ticket=++generation;owner=uid;
    reset(uid?"Checking your existing community access…":"Sign in to view your own community membership and role status.",!uid);
    if(!uid)return;
    if(!api?.db){reset("Community account service unavailable. Refresh to retry.");return}
    const owns=()=>generation===ticket&&owner===uid&&current()===uid;
    const info=await readAccess(api.db,uid,owns);
    if(!info||!owns())return;
    $("hub-membership").textContent=info.membership;
    $("hub-mentor").textContent=info.mentor;
    $("hub-teacher").textContent=info.teacher;
    $("hub-room-state").textContent=info.rooms;
    $("hub-account-status").textContent="Signed in. Only your own membership and role status are shown. No private study data is shared.";
    // These links reveal no new permissions; destinations still enforce the
    // administrator-provisioned moderator role and their existing rules.
    $("hub-moderator-link").hidden=!info.role;
    $("hub-mentor-link").hidden=!info.role;
  }
  function unavailable(){
    generation++;owner=null;reset("Community account service unavailable. Refresh to retry.");
  }
  if(api?.auth?.onAuthStateChanged)api.auth.onAuthStateChanged(account,unavailable);
  else unavailable();
  root.addEventListener("pagehide",e=>{if(e.persisted){generation++;owner=null;reset("Checking your account…")}});
  root.addEventListener("pageshow",e=>{if(e.persisted)account(api?.auth?.currentUser||null)});
})(typeof window!=="undefined"?window:this);
