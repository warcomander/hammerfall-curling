// Deuce Hunt: one named curling mechanic in the shot-decision pipeline.
export function deuceHunt(ctx){ ctx.deuce = ctx.hammer===ctx.team && ctx.mineInHouse>=2; ctx.touched.push('deuce-hunt'); return ctx; }
