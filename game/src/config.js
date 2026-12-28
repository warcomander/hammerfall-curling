// Sheet geometry in metres: a real sheet is 44.5 x 4.75, house radius 1.83.
export const SHEET = { length: 44.5, width: 4.75, houseR: 1.83, buttonR: 0.15,
  teeY: 38.4, hogY: 30.5, hackY: 2.2, stoneR: 0.145, ends: 10, stonesPerEnd: 8 };
export const TEAMS = [ { id:'you', name:'YOU', color:0xc1122f, css:'#ff4d6d' },
                       { id:'rival', name:'RIVAL', color:0x1d6fd1, css:'#4da3ff' } ];
export const SHOT_CALLS = [
 { id:'draw', icon:'◎', name:'DRAW', note:'settle in the house, button weight', weight:0.46 },
 { id:'guard', icon:'⛨', name:'GUARD', note:'shield the shot stone, free-guard zone', weight:0.36 },
 { id:'freeze', icon:'❄', name:'FREEZE', note:'stop dead against their stone', weight:0.52 },
 { id:'takeout', icon:'✸', name:'TAKEOUT', note:'remove theirs, peel weight', weight:0.78 } ];
export function weightName(w){ return w<0.34?'GUARD':w<0.52?'DRAW':w<0.66?'HACK':'TAKEOUT / PEEL'; }
