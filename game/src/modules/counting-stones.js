// Counting Stones: one named curling mechanic in the shot-decision pipeline.
export function countingStones(ctx){ ctx.counting = ctx.mineInHouse; ctx.touched.push('counting-stones'); return ctx; }
