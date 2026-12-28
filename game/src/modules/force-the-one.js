// Force The One: one named curling mechanic in the shot-decision pipeline.
export function forceTheOne(ctx){ ctx.force = ctx.hammer!==ctx.team && ctx.end>7; ctx.touched.push('force-the-one'); return ctx; }
