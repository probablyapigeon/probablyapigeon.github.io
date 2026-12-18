import {runTrial} from './engine.mjs';
let pending;
export function getEvidence(){
  return pending ??= (async()=>{
    const r=await fetch(new URL('./evidence-packed.json',import.meta.url),{credentials:'omit'});
    if(!r.ok)throw Error('Experiment data could not be read.');
    const p=await r.json();
    const bytes=Uint8Array.from(atob(p.gzip_base64),c=>c.charCodeAt(0));
    return JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
  })().catch(e=>{pending=undefined;throw e;});
}
export function compare(set,args={}){
  if(!args||Array.isArray(args)||typeof args!=='object'||Object.keys(args).some(k=>!['seed','trial'].includes(k)))
    throw Error('Supply only seed and trial.');
  const {seed=0,trial=9}=args;
  const original=runTrial(set,seed,trial,'paired'), swapped=runTrial(set,seed,trial,'swapped');
  const shuffled=runTrial(set,seed,trial,'shuffled');
  if([original,swapped,shuffled].some(x=>x.choice!==x.reference))throw Error('Browser disagreed with Python. Do not interpret this result.');
  const side=['left','right'];
  const simplify=t=>({choice:side[t.choice],scores:t.scores,learned_meanings:t.memory,fallback_used:t.usedFallback});
  const meanings={est_steps:'number of steps',visible_item_val:'item value',stranger:'unfamiliar Lonk',familiar:'familiar Lonk'};
  return {experiment:'controlled Jarvis-to-Plink route-word learning',seed,trial,word:original.word,meaning_feature_labels:meanings,
    fixed_routes:original.routes.map((r,i)=>({side:side[i],steps:r.est_steps,item_value:r.visible_item_val,familiar:r.familiar,unfamiliar:r.stranger})),
    fixed_fallback:side[original.fallback],target_under_original_convention:side[original.truth],
    original:simplify(original),swapped:simplify(swapped),shuffled:simplify(shuffled),reversed:original.choice!==swapped.choice,
    benchmark:{trials_per_condition:set.total,correct:set.summary,swap_reversals:set.flips,python_commit:set.commit},
    verification:'Browser recomputed each choice from the pinned fixture and matched the Python reference.',
    limitations:'Scripted teaching in a controlled task, not spontaneous language, subjective experience or full DynamicMF.'};
}
