import {boot} from './runtime/index.js';
try{
 const {engine}=await boot('#agent-app',{originUrl:new URL('./guide-config-v1/',import.meta.url).href,sandboxWorkerUrl:new URL('./runtime/sandbox-worker.js',import.meta.url).href});
 document.querySelector('#assistant-status').textContent=engine.byokKey?'Guide connected.':'The guide needs a model provider key. The manual replay does not.';
}catch(error){document.querySelector('#assistant-status').textContent='The guide did not load. The manual replay is still available.';console.error(error);}
