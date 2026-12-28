// Rival skip: reads the house and calls draw / guard / freeze / takeout like a skip.
import { SHEET } from './config.js';
import { shotStone, countInHouse } from './scoring.js';
import { isGuard } from './rules.js';
export function rivalCall(state, rng){
  const shot = shotStone(state.stones), mine = countInHouse(state.stones, 1);
  const theirs = countInHouse(state.stones, 0), last = state.thrown >= 15;
  if (shot && shot.team === 0){
    const guard = state.stones.find(s => s.team===0 && isGuard(s)
      && Math.abs(s.x - shot.x) < 0.5 && s.y < shot.y);
    if (guard && state.thrown >= 5) return { call:'takeout', aimX:guard.x, weight:0.82,
      say:'Rival skip: peel the guard, then the house opens.' };
    if (Math.abs(shot.x) < 0.4 && !last) return { call:'freeze', aimX:shot.x, weight:0.54,
      say:'Rival skip calls the freeze — stop dead on yours.' };
    return { call:'takeout', aimX:shot.x, weight:0.8,
      say:'Rival skip: takeout on your shot stone.' };
  }
  if (mine >= 2 && !last) return { call:'guard', aimX:(rng()-0.5)*0.8, weight:0.37,
    say:'Rival guards the house they own.' };
  if (theirs === 0 && mine === 0) return { call:'draw', aimX:(rng()-0.5)*0.6, weight:0.46,
    say:'Rival draws to the button.' };
  return { call:'draw', aimX:(rng()-0.5)*1.4, weight:0.47,
    say:'Rival draws around the guard.' };
}
export function rivalError(state, rng){
  const late = state.end >= 8 ? 0.7 : 1;      // rival sharpens late in the match
  return { aim:(rng()-0.5)*0.55*late, weight:(rng()-0.5)*0.07*late };
}
export { SHEET };
