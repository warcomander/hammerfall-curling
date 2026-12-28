// Last Stone Pressure: one named curling mechanic in the shot-decision pipeline.
export function lastStonePressure(ctx){ ctx.pressure = ctx.stoneNo>=15 ? 1.5 : 1; ctx.touched.push('last-stone-pressure'); return ctx; }
