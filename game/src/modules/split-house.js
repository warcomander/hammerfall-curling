// Split House: one named curling mechanic in the shot-decision pipeline.
export function splitHouse(ctx){ ctx.split = ctx.mineInHouse>0 && ctx.theirsInHouse>0; ctx.touched.push('split-house'); return ctx; }
