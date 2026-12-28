// Deterministic seeded random so screenshot setups and replays are stable.
export function makeRng(seed){ let s = (seed>>>0) || 1;
  return function nextRandom(){ s = (s*1664525 + 1013904223)>>>0; return s/4294967296; }; }
export function rngRange(rng, lo, hi){ return lo + rng()*(hi-lo); }
