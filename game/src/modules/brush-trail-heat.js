// Brush Trail Heat: one named curling mechanic in the shot-decision pipeline.
export function brushTrailHeat(ctx){ ctx.trailHeat = Math.round(ctx.sweepPower*100); ctx.touched.push('brush-trail-heat'); return ctx; }
