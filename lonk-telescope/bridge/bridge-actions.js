import {replayAction} from '../site-actions.js';
export function registerActions(actions){
  // Deliberately not shared with unknown external origins in this private preflight.
  actions.register(replayAction({availability:'bridge',callerOrigins:[location.origin]}));
}
