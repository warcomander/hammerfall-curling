// Steal Watch: one named curling mechanic in the shot-decision pipeline.
export function stealWatch(ctx){ ctx.steal = ctx.hammer!==ctx.team && ctx.mineInHouse>0; ctx.touched.push('steal-watch'); return ctx; }
