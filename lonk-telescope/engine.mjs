export const FEATURES=['est_steps','visible_item_val','stranger','familiar'];
export function learn(rows){
 const evidence=new Map();
 for(const [word,routes,chosen] of rows){
  if(!evidence.has(word)) evidence.set(word,Object.fromEntries(FEATURES.map(k=>[k,0])));
  const a=routes[chosen],b=routes[1-chosen],e=evidence.get(word);
  for(const k of FEATURES)e[k]+=Number(a[k]>b[k])-Number(a[k]<b[k]);
 }
 const memory={};
 for(const [word,c] of evidence){
  const keys=[...FEATURES].sort((a,b)=>Math.abs(c[b])-Math.abs(c[a]));
  if(Math.abs(c[keys[0]])>Math.abs(c[keys[1]]))memory[word]=[keys[0],c[keys[0]]>0?1:-1];
 }
 return {memory,evidence:Object.fromEntries(evidence)};
}
export function decide(association,routes,fallback){
 if(!association)return {choice:fallback,scores:null,usedFallback:true};
 const [feature,direction]=association;
 const scores=routes.map(x=>direction*Number(x[feature]));
 return {choice:scores[0]===scores[1]?fallback:Number(scores[1]>scores[0]),scores,usedFallback:scores[0]===scores[1]};
}
export function runTrial(set,seed,trial,mode){
 if(!Number.isInteger(seed)||seed<0||seed>=set.runs.length)throw Error('Unknown seed.');
 if(!Number.isInteger(trial)||trial<0||trial>=set.runs[seed].tests.length)throw Error('Unknown trial.');
 if(!['paired','swapped','shuffled'].includes(mode))throw Error('Unknown condition.');
 const run=set.runs[seed], row=run.tests[trial], base=learn(run.paired.examples), mixed=learn(run.shuffled.examples);
 const [a,b]=run.words;
 const memory=mode==='shuffled'?mixed.memory:mode==='swapped'?{[a]:base.memory[b],[b]:base.memory[a]}:base.memory;
 return {seed,trial,mode,word:row.word,routes:row.routes,fallback:row.fallback,truth:row.correct,
  memory,baseMemory:base.memory,counts:(mode==='shuffled'?mixed:base).evidence,
  ...decide(memory[row.word],row.routes,row.fallback),reference:row.choices[mode]};
}
export function verifyAll(set){
 const totals={paired:0,shuffled:0,swapped:0};let decisions=0, flips=0;
 const same=(a,b)=>Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>JSON.stringify(a[k])===JSON.stringify(b[k]));
 for(const run of set.runs){
  for(const source of ['paired','shuffled']){
   if(!same(learn(run[source].examples).memory,run[source].memory))throw Error('Memory mismatch: '+run.seed+'/'+source);
  }
  for(let i=0;i<run.tests.length;i++){
   const outputs={};
   for(const mode of Object.keys(totals)){
    const t=runTrial(set,run.seed,i,mode);
    if(t.choice!==t.reference)throw Error('Python parity mismatch: '+run.seed+'/'+i+'/'+mode);
    totals[mode]+=Number(t.choice===t.truth);outputs[mode]=t.choice;decisions++;
   }
   flips+=Number(outputs.paired!==outputs.swapped);
  }
 }
 if(!same(totals,set.summary)||flips!==set.flips)throw Error('Aggregate mismatch.');
 return {totals,flips,decisions};
}
