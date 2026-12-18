import {runTrial,verifyAll} from './engine.mjs';
// Local execution profile. Does not implement portable peer loading, MCP or LLM routing.
export function createRuntime(manifest,network,evidence){
 if(manifest.networks?.length!==1)throw Error('Expected exactly one local network.');
 const meta=manifest.networks[0], tool=network.tools?.[0];
 if(meta.name!=='glassbox-lonk'||network.tools?.length!==1||meta.front_man!=='plink'||
    tool?.name!==meta.front_man||tool.tools?.length!==0)throw Error('Invalid local agent graph.');
 const schema=tool.function.parameters;
 return Object.freeze({
  run(args){
   if(!args||Array.isArray(args)||typeof args!=='object'||Object.keys(args).length!==schema.required.length)
    throw Error('Expected seed, trial and condition.');
   for(const key of schema.required){
    const v=args[key],s=schema.properties[key];
    if(s.type==='integer'&&(!Number.isInteger(v)||v<s.minimum||v>s.maximum))throw Error('Invalid '+key);
    if(s.enum&&!s.enum.includes(v))throw Error('Invalid '+key);
   }
   return runTrial(evidence,args.seed,args.trial,args.mode);
  },
  audit(){return verifyAll(evidence);}
 });
}
