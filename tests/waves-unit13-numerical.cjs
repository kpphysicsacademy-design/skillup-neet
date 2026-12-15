const fs=require('node:fs'),assert=require('node:assert/strict');
const names=["wave-motion","transverse-waves","longitudinal-waves","wave-parameters","wavelength","wave-frequency","wave-speed","progressive-wave","wave-equation","phase-difference","superposition-principle","interference","standing-waves","nodes","antinodes","string-waves","speed-of-transverse-wave-on-string","sound-waves","beats","doppler-effect"];
function qualify(n,s){
const draw=s.match(/function draw\(\)\{([\s\S]*?)\}q\('energyT'\)/)[1];
const inputs=[...s.matchAll(/<input[^>]*type="range"[^>]*>/g)].map(m=>Object.fromEntries([...m[0].matchAll(/(\w+)="([^"]*)"/g)].map(a=>[a[1],a[2]])));
let checks=0;
for(const mode of ['min','max','value','mixed','special']){
const dom={};const q=id=>dom[id]??=({value:'',innerHTML:'',setAttribute(){}});
for(const [i,x] of inputs.entries())q(x.id).value=mode==='mixed'?x[i%2?'min':'max']:mode==='special'?x.value:x[mode];
if(mode==='special'){if(n==='beats')q('energyN').value=q('energyT').value;if(n==='doppler-effect')q('energyN').value=q('wavePosition').value=0;if(['interference','superposition-principle'].includes(n)){q('energyT').value=q('energyN').value=1;q('wavePosition').value=180;}}
new Function('q',draw)(q);
const out=Object.fromEntries([...q('energyResults').innerHTML.matchAll(/<span>(.*?)<strong>(.*?)<\/strong><\/span>/g)].map(m=>[m[1],m[2]]));
const a=+q('energyT').value,b=+q('energyN').value,p=+q('wavePosition').value,t=+q('waveTime').value,A=+q('waveAmplitude').value;
function near(k,v,tol=.0051){assert.ok(Number.isFinite(parseFloat(out[k]))&&Math.abs(parseFloat(out[k])-v)<=tol,n+' '+mode+' '+k+': '+out[k]+' expected '+v);checks++}
if(n==='beats'){near('Beat frequency',Math.abs(a-b));near('Average frequency',(a+b)/2);near('Maximum amplitude',2*p);if(a===b){assert.equal(out['Beat period'],'No beats');checks++}else near('Beat period',1/Math.abs(a-b));}
else if(n==='doppler-effect'){near('Observed frequency',a*(343+p)/(343-b));near('Frequency shift',a*(p+b)/(343-b));}
else if(['superposition-principle','interference'].includes(n)){const R=Math.hypot(a+b*Math.cos(p*Math.PI/180),b*Math.sin(p*Math.PI/180));near('Resultant amplitude',R);if(n==='interference')near('Relative intensity (I/C)',R*R);}
else if(['standing-waves','nodes','antinodes','string-waves','speed-of-transverse-wave-on-string'].includes(n)){const v=n.includes('string')?Math.sqrt(b/+q('stringDensity').value):b;near('Wavelength',2*a/p);near('Frequency',p*v/(2*a));near('Nodes',p+1);near('Antinodes',p);if(n.includes('string'))near('Wave speed',v);near(n==='antinodes'?'Antinode spacing':'Node spacing',a/p);}
else{const f=n==='wave-frequency'?1/a:a,v=n==='sound-waves'?331.3+.606*b:n==='wavelength'?b:f*b,l=v/f;near('Frequency',f);near('Wavelength',l);near('Wave speed',v);near('Period',1/f);if('Wave number'in out)near('Wave number',2*Math.PI/l);if('Angular frequency'in out)near('Angular frequency',2*Math.PI*f);if(n==='progressive-wave')near('Displacement at x = 1 m',A*Math.sin(2*Math.PI*(1/l-f*t)));if(n==='wave-equation')near('Displacement at x = '+p+' m',A*Math.sin(2*Math.PI*(p/l-f*t)));if(n==='phase-difference')near('Spatial phase difference',2*Math.PI*p/l);}
}return checks;
}
if(require.main===module){let total=0;for(const n of names){const count=qualify(n,fs.readFileSync('physics-'+n+'.html','utf8'));console.log(n,count);total+=count;}assert.equal(total,485);console.log('Numerical assertions:',total);}
module.exports={qualify,names};
