// Wick Shot: one named curling mechanic in the shot-decision pipeline.
export function wickShot(ctx){ ctx.wick = Math.abs(ctx.aimX)>1.2; ctx.touched.push('wick-shot'); return ctx; }
