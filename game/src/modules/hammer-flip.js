// Hammer Flip: one named curling mechanic in the shot-decision pipeline.
export function hammerFlip(ctx){ ctx.nextHammer = ctx.scoredTeam>=0 ? 1-ctx.scoredTeam : ctx.hammer; ctx.touched.push('hammer-flip'); return ctx; }
