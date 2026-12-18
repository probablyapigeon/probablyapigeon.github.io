import {compare,getEvidence} from './lab-data.mjs';
export const inputSchema={type:'object',properties:{seed:{type:'integer',minimum:0,maximum:31,description:'Training seed. Defaults to 0.'},trial:{type:'integer',minimum:0,maximum:31,description:'Held-out trial index, counting from 0. Defaults to 9.'}},additionalProperties:false};
export async function runPublicReplay(args={}){return compare(await getEvidence(),args);}
export function replayAction(extra={}){
 return {name:'run_lonk_replay',description:'Recompute a pinned Plink fork under original, swapped, and shuffled lessons. Returns actual routes, meanings, scores and verified outcomes. Reads public evidence only and changes nothing.',effect:'read',inputSchema,execute:runPublicReplay,...extra};
}
export function registerActions(actions){actions.register(replayAction());}
