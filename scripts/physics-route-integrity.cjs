#!/usr/bin/env node
// Read-only Physics route inventory. Run from repository root: node scripts/physics-route-integrity.cjs
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const ctx={window:{}};vm.runInNewContext(read('physics-400-concepts-base.js'),ctx);
const units=ctx.window.SKILLUP_PHYSICS_400;
const router=read('physics-path-concept-3.html').match(/<script>\(function\(\)\{'use strict';[\s\S]*?<\/script>/)[0].slice(8,-9);
const rows=[],groups={};
for(const [,unit,concepts] of units)for(const concept of concepts){
 let target;vm.runInNewContext(router,{URLSearchParams,location:{search:'?concept='+encodeURIComponent(concept),replace:x=>target=x},sessionStorage:{setItem(){}},document:{referrer:'',body:{}}},{timeout:1000});
 const file=target?.split('?')[0],exists=!!file&&fs.existsSync(path.join(root,file)),html=exists?read(file):'';
 const title=html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'';
 const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
 const identities=[...new Set([...html.matchAll(/\bconcept\s*:\s*['"]([^'"]+)['"]/g)].map(m=>m[1]))];
 const modes=Object.fromEntries(['Practice','Learn','Simulator'].map(m=>[m,new RegExp('\\b'+m+'\\b','i').test(html)]));
 rows.push({unit,concept,file,exists,title,titleMatches:norm(title).includes(norm(concept)),identities,modes});
 if(file)(groups[file]??=[]).push({unit,concept});
}
const overlaps=Object.entries(groups).filter(([,v])=>v.length>1);
const missing=rows.filter(r=>!r.exists),titleReview=rows.filter(r=>r.exists&&!r.titleMatches),modeReview=rows.filter(r=>r.exists&&Object.values(r.modes).some(x=>!x)),identityReview=rows.filter(r=>r.exists&&r.identities.length!==1);
const identityGroups={};for(const r of rows)for(const id of r.identities)(identityGroups[id]??=new Set()).add(r.file);
const identityOverlaps=Object.entries(identityGroups).filter(([,v])=>v.size>1).map(([id,v])=>[id,[...v]]);
const summary={units:units.length,entries:rows.length,uniqueDestinations:Object.keys(groups).length,missing:missing.length,titleReview:titleReview.length,modeReview:modeReview.length,identityReview:identityReview.length,overlaps:overlaps.length,identityOverlaps:identityOverlaps.length};
console.log(JSON.stringify({summary,missing,titleReview,modeReview,identityReview,overlaps,identityOverlaps,rows},null,2));
if(units.length!==20||units.some(u=>u[2].length!==20)||rows.length!==400||missing.length)process.exitCode=1;
// Title, mode and identity markers are heuristics, not runtime acceptance.
