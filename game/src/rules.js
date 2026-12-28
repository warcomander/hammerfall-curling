// The sport's own rules, enforced: hog line, free-guard zone, out of play.
import { SHEET } from './config.js';
import { inHouse } from './scoring.js';
export function pastHogLine(st){ return st.y + SHEET.stoneR >= SHEET.hogY || inHouse(st); }
export function outOfPlay(st){
  return Math.abs(st.x) > SHEET.width/2 + SHEET.stoneR || st.y > SHEET.teeY + SHEET.houseR + 1.2
      || st.y < 0;
}
export function isGuard(st){ return st.live && !inHouse(st) && st.y > SHEET.hogY && st.y < SHEET.teeY; }
export function freeGuardProtected(st, stonesThrown){
  // Before the fifth stone of the end, guards in the free-guard zone cannot be removed.
  return stonesThrown < 5 && isGuard(st);
}
export function settleStones(stones, stonesThrown, log){
  for (const st of stones){ if (!st.live) continue;
    if (outOfPlay(st)){ st.live = false; log.push('Stone out of play — pulled.'); }
    else if (!pastHogLine(st) && st.thrown){ st.live = false;
      log.push('Hog line! Stone stopped short — pulled.'); } }
}
