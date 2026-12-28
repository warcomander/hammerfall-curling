// Sweep Bend: one named curling mechanic in the shot-decision pipeline.
export function sweepBend(ctx){ ctx.bend = ctx.sweeping ? ctx.spin*1.5 : ctx.spin; ctx.touched.push('sweep-bend'); return ctx; }
