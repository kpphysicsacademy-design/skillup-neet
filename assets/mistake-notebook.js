/* Shared, read-only projection of the signed-in learner's saved Test Centre mistakes.
 * The original attempt and its scoring are never changed by a correction. */
(function(root,factory){
  const topics=typeof module==="object"&&module.exports?require("./daily-topic-metadata.js"):root.PraxioDailyTopics;
  const model=factory(topics);
  if(typeof module==="object"&&module.exports)module.exports=model;
  else root.PraxioMistakeNotebook=model;
})(typeof window!=="undefined"?window:this,function(topics){
  "use strict";
  const label=v=>typeof v==="string"?v.trim().slice(0,120):"";
  const validAnswer=v=>typeof v==="string"&&v.trim()!==""||typeof v==="number"&&Number.isFinite(v);
  const skipped=v=>v==null||v==="";
  const identity=m=>JSON.stringify([m.subject,m.question,m.correct,m.selected??null]);
  function correctionKey(attemptTopic,index){return attemptTopic+"-mistake-"+index}
  function empty(){return {entries:[],groups:[],total:0,pending:0,corrected:0,incorrect:0,skipped:0}}
  function build(rows,owner){
    if(typeof owner!=="string"||!owner)return empty();
    const owned=Array.isArray(rows)?rows.filter(r=>r&&r.user_id===owner&&r.completed===true):[];
    const saved=new Map(owned.filter(r=>r.subject==="TestCentreCorrection"&&typeof r.topic==="string").map(r=>[r.topic,r]));
    const entries=[],seen=new Set();
    for(const attempt of owned){
      if(attempt.subject!=="TestCentre"||typeof attempt.topic!=="string"||!attempt.topic||seen.has(attempt.topic)||!Array.isArray(attempt.mistake_review))continue;
      seen.add(attempt.topic);
      const responses=new Map();
      for(const r of Array.isArray(attempt.responses)?attempt.responses:[]){
        if(!r||!["wrong","incorrect","skipped"].includes(r.outcome)||typeof r.question!=="string"||!validAnswer(r.correct))continue;
        const key=identity(r),q=responses.get(key)||[];q.push(r);responses.set(key,q);
      }
      attempt.mistake_review.forEach((m,index)=>{
        if(!m||typeof m.question!=="string"||!m.question.trim()||!validAnswer(m.correct))return;
        const response=responses.get(identity(m))?.shift(),meta=topics?.savedFields(response||m)||{};
        const subject=label(m.subject)||label(response?.subject)||"Practice";
        const concept=label(m.concept)||label(response?.concept)||label(meta.concept);
        const chapter=label(m.chapter_title)||label(response?.chapter_title)||label(meta.chapter_title)||label(m.chapter)||label(response?.chapter)||label(meta.chapter);
        const topic=concept||chapter||subject,level=concept?"Concept":chapter?"Chapter":"Subject only";
        const conceptId=label(m.concept_id)||label(response?.concept_id)||label(meta.concept_id);
        const key=correctionKey(attempt.topic,index),correction=saved.get(key);
        const corrected=!!correction&&correction.question===m.question&&correction.correct_answer===m.correct;
        entries.push({...m,subject,topic,level,conceptId,attemptTopic:attempt.topic,exam:label(attempt.exam)||attempt.topic.split("-")[0],correctionKey:key,corrected,outcome:skipped(m.selected)?"skipped":"incorrect"});
      });
    }
    const groups=new Map();
    for(const m of entries){
      if(m.corrected)continue;
      const key=JSON.stringify([m.subject,m.level,m.topic,m.conceptId]),g=groups.get(key)||{key,subject:m.subject,topic:m.topic,level:m.level,conceptId:m.conceptId,pending:0,incorrect:0,skipped:0};
      g.pending++;g[m.outcome]++;groups.set(key,g);
    }
    const pending=entries.filter(m=>!m.corrected);
    const levels={"Concept":0,"Chapter":1,"Subject only":2};
    return {entries,groups:[...groups.values()].sort((a,b)=>levels[a.level]-levels[b.level]||b.incorrect-a.incorrect||b.pending-a.pending||a.topic.localeCompare(b.topic)),total:entries.length,pending:pending.length,corrected:entries.length-pending.length,incorrect:pending.filter(m=>m.outcome==="incorrect").length,skipped:pending.filter(m=>m.outcome==="skipped").length};
  }
  function url(group,status="pending"){
    const params=new URLSearchParams({view:"mistakes",status:status==="all"?"all":"pending"});
    if(group){params.set("subject",group.subject);params.set("topic",group.topic);params.set("level",group.level);if(group.conceptId)params.set("concept",group.conceptId)}
    return "daily-progress.html?"+params.toString();
  }
  function matchesAnswer(entry,value){
    if(!entry||!validAnswer(entry.correct)||value==null||String(value).trim()==="")return false;
    if(Array.isArray(entry.options)&&entry.options.length)return entry.options.includes(value)&&value===entry.correct;
    const v=String(value).trim(),key=String(entry.correct).trim();
    if(typeof entry.correct==="number"||/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(key))return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(v)&&Number.isFinite(Number(v))&&Number(v)===Number(key);
    return v.toLowerCase()===key.toLowerCase();
  }
  function correctionRecord(entry){
    return {subject:"TestCentreCorrection",topic:entry.correctionKey,completed:true,question:entry.question,correct_answer:entry.correct};
  }
  return Object.freeze({build,empty,url,matchesAnswer,correctionRecord});
});
