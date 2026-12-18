import {createRuntime} from './runtime.mjs';
const $=id=>document.getElementById(id);
const sides=['Left','Right'];
const features={est_steps:'steps',visible_item_val:'item value',stranger:'unfamiliar Lonk',familiar:'familiar Lonk'};
const phrase=a=>!a?'No unique meaning':a[0]==='est_steps'?(a[1]>0?'Longer path':'Shorter path'):a[0]==='visible_item_val'?(a[1]>0?'Higher item value':'Lower item value'):(a[1]>0?'With a ':'Without a ')+features[a[0]];
let data,runtime,mode='paired',active=false;
function render(){
 const t=runtime.run({seed:Number($('seed').value),trial:Number($('trial').value),mode});
 if(t.choice!==t.reference)throw Error('The selected fork disagrees with Python.');
 $('phase').textContent=active?({paired:'ORIGINAL MEMORY',swapped:'SWAPPED MEMORY',shuffled:'SHUFFLED CONTROL'}[mode]):'BEFORE THE LESSON';
 for(const [i,r] of t.routes.entries()){
  $('route'+i).textContent=sides[i]+' · '+r.est_steps+' steps · item '+r.visible_item_val+
     (r.familiar?' · familiar Lonk':'')+(r.stranger?' · unfamiliar Lonk':'');
  $('p'+i).classList.toggle('active',active&&t.choice===i);
 }
 $('map-title').textContent=active?'Plink takes the '+sides[t.choice].toLowerCase()+' path.':'Two paths meet at Plink’s starting point.';
 $('plink').setAttribute('class',active?sides[t.choice].toLowerCase():'');
 $('result').textContent=active?'Cue: '+t.word+' · Plink chose '+sides[t.choice]+'. '+(t.choice===t.truth?'Matches Jarvis’s original meaning.':'Doesn’t match Jarvis’s original meaning.'):'The fork and cue are ready. Start with the original lesson, then swap only the two meanings.';
 $('raw').textContent=active?JSON.stringify(t,null,2):'No decision yet.';
 $('swap').disabled=!active||mode!=='paired';
 $('reset').disabled=!active;
 $('teach').textContent=active?'Rerun lesson':'Teach & run';
 if(!active){$('meter').textContent='Run the lesson to see which meaning Plink learned for each word.';return;}
 const memory=document.createElement('div');memory.className='table';
 for(const word of data.runs[t.seed].words){
  const row=document.createElement('div');row.className='row';
  const label=document.createElement('code');label.textContent=word;
  const value=document.createElement('span');value.textContent=phrase(t.memory[word]);row.append(label,value);memory.append(row);
 }
 const f=(title,body,cls='')=>{
  const p=document.createElement('p');p.className='fact '+cls;
  const b=document.createElement('b');b.textContent=title;p.append(b,document.createTextNode(' '+body));return p;
 };
 $('meter').replaceChildren(memory,
   f(mode==='swapped'?'Changed:':'Condition:',mode==='swapped'?phrase(t.baseMemory[t.word])+' → '+phrase(t.memory[t.word]):mode==='paired'?'Learned from 32 scripted demonstrations.':'Same demonstrations, but labels were shuffled during training.',mode==='swapped'?'changed':''),
   f('Held fixed:','Cue, routes, and tie-break for this fork.'),
   f('Route scores:',t.scores?'Left '+t.scores[0]+' · Right '+t.scores[1]+(t.usedFallback?' · tied, fallback used':''):'No unique association; used fixed fallback.'),
   f('Python replay:',sides[t.reference]+' · browser decision matches.')
 );
}
function guarded(fn){return()=>{try{fn()}catch(e){$('error').hidden=false;$('error').textContent=e.message;}};}
function chooseTrial(){
 const entries=data.runs[Number($('seed').value)].tests;
 $('trial').replaceChildren(...entries.map((r,i)=>new Option('Map '+(1+Math.floor(i/2))+' · '+r.word,i)));
 // Find a readable conflict between route length and item value when available.
 const index=entries.findIndex((r,i)=>i%2===1&&
  (r.routes[0].est_steps<r.routes[1].est_steps)!==(r.routes[0].visible_item_val>r.routes[1].visible_item_val));
 $('trial').value=Math.max(0,index);
}
try{
 const read=async p=>{const r=await fetch(p);if(!r.ok)throw Error('Could not load '+p);return r.json();};
 const meta=await read('./local-manifest.json');
 const [definition,packed]=await Promise.all([read(meta.networks[0].hocon),read('./evidence-packed.json')]);
 const bytes=Uint8Array.from(atob(packed.gzip_base64), c=>c.charCodeAt(0));
 const evidenceJSON=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 const evidence=JSON.parse(evidenceJSON);
 $('download-evidence').href=URL.createObjectURL(new Blob([evidenceJSON],{type:'application/json'}));
 data=evidence;runtime=createRuntime(meta,definition,data);
 $('seed').replaceChildren(...data.runs.map(r=>new Option('Seed '+r.seed,r.seed)));chooseTrial();
 for(const k of ['paired','shuffled','swapped'])$(k).textContent=data.summary[k].toLocaleString('en-US')+' / '+data.total.toLocaleString('en-US');
 $('source').href='https://github.com/probablyapigeon/GLASSBOX_LONK/blob/'+data.commit+'/experiments/route_words/experiment_route_word_teaching.py';
 for(const k of ['teach','seed','trial','control','audit'])$(k).disabled=false;
 $('teach').onclick=guarded(()=>{mode=$('control').value;active=true;render()});
 $('swap').onclick=guarded(()=>{mode='swapped';render()});
 $('reset').onclick=guarded(()=>{active=false;mode='paired';$('control').value='paired';render()});
 $('seed').onchange=guarded(()=>{chooseTrial();render()});
 $('trial').onchange=guarded(render);
 $('control').onchange=guarded(()=>{mode=$('control').value;render()});
 $('audit').onclick=guarded(()=>{const v=runtime.audit();$('audit-result').textContent=v.decisions.toLocaleString('en-US')+' / '+v.decisions.toLocaleString('en-US')+' browser decisions matched Python, including '+v.flips.toLocaleString('en-US')+' swap reversals.';});
 render();
}catch(e){$('error').hidden=false;$('error').textContent=e.message;$('result').textContent='The demo could not start.';}
