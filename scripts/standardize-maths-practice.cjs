/* Assemble Maths practice pages without modifying their quiz logic or content. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
const version = '20261231-maths-practice-v1';
const apply = process.argv.includes('--apply');
const files = fs.readdirSync(root).sort();
const fileSet = new Set(files);
const quizzes = files.filter(f=>/^maths-.+-(quiz|practice)\.html$/i.test(f));
const registry = {};
function localModeLink(href,mode) {
  if (/^(?:[a-z]+:|\/\/)/i.test(href)) return null;
  const file = href.split(/[?#]/)[0].replace(/^\.?\//,'');
  return /^maths-[^/]+\.html$/.test(file) && file.endsWith('-'+mode+'.html') && fileSet.has(file) ? href.replace(/&amp;/g,'&') : null;
}
for (const page of quizzes) {
  const filename=path.join(root,page);
  const html=fs.readFileSync(filename,'utf8');
  const markup=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<!--[\s\S]*?-->/g,'');
  const integrated=['tabquiz','tablearn','tabsimulator'].every(id=>new RegExp("\\bid=[\"']"+id+"[\"']").test(markup));
  const route = {};
  if (integrated) route.integrated=true;
  else {
    const anchors=Array.from(markup.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["']/gi),m=>m[1]);
    for (const mode of ['learn','simulator']) {
      const existing=anchors.map(href=>localModeLink(href,mode)).find(Boolean);
      const sibling=page.replace(/-(?:quiz|practice)\.html$/,'-'+mode+'.html');
      if (existing) route[mode]=existing;
      else if (fileSet.has(sibling)) route[mode]=sibling;
    }
  }
  registry[page]=route;
  if (!/<\/head\s*>/i.test(html)) throw new Error('Missing head element: '+page);
  if (!apply) continue;
  // Versioned explicit tags guarantee coverage even if a legacy page omits shared-nav.
  let output=html.replace(/<!-- maths-practice-standard:start -->[\s\S]*?<!-- maths-practice-standard:end -->\s*/g,'');
  output=output.replace(/(<script\b[^>]*?\bsrc=["'])(\/?shared-nav\.js)(?:\?[^"']*)?(["'])/gi,'$1$2?v='+version+'$3');
  const injection='<!-- maths-practice-standard:start -->\n<link rel="stylesheet" href="/assets/maths-practice.css?v='+version+'">\n<script defer src="/assets/maths-practice.js?v='+version+'"></script>\n<!-- maths-practice-standard:end -->\n';
  output=output.replace(/<\/head\s*>/i,injection+'$&');
  if (output!==html) fs.writeFileSync(filename,output);
}
if (!quizzes.length) throw new Error('No Maths practice routes found');
const standalone=Object.values(registry).filter(r=>!r.integrated);
const report={routes:quizzes.length,integrated:quizzes.length-standalone.length,standalone:standalone.length,missingLearn:standalone.filter(r=>!r.learn).length,missingSimulator:standalone.filter(r=>!r.simulator).length};
if (apply) fs.writeFileSync(path.join(root,'assets','maths-practice-routes.json'),JSON.stringify(registry,null,2)+'\n');
console.log('Maths practice routes:',JSON.stringify(report));
