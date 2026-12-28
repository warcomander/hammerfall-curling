// Ice that changes end to end: fresh pebble runs keen, late ends swing more.
export function iceForEnd(end, rng){
  const keen = 0.92 + end*0.012 + rng()*0.05;
  return { mu: 1.05*keen, curl: 0.018 + end*0.0015, label:
    end<=3 ? 'fresh pebble — keen and straight' :
    end<=7 ? 'pebble wearing — curl grows' : 'late ice — big swing, sweep early' };
}
export function sweepCarry(sweepPower){ return 1 + sweepPower*0.35; }
