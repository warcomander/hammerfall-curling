// End scoring: closest stone wins, count every stone nearer than the rival's best.
import { SHEET } from './config.js';
export function distToButton(st){ return Math.hypot(st.x, st.y - SHEET.teeY); }
export function inHouse(st){ return distToButton(st) <= SHEET.houseR + SHEET.stoneR; }
export function scoreEnd(stones){
  const live = stones.filter(s => s.live && inHouse(s))
                     .sort((a,b) => distToButton(a) - distToButton(b));
  if (!live.length) return { team:-1, points:0, shot:null };
  const winner = live[0].team; let points = 0;
  for (const s of live){ if (s.team !== winner) break; points++; }
  return { team:winner, points, shot:live[0] };
}
export function shotStone(stones){
  const live = stones.filter(s => s.live && inHouse(s))
                     .sort((a,b) => distToButton(a) - distToButton(b));
  return live[0] || null;
}
export function countInHouse(stones, team){
  return stones.filter(s => s.live && s.team===team && inHouse(s)).length;
}
