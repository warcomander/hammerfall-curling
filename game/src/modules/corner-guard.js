// Corner Guard: one named curling mechanic in the shot-decision pipeline.
export function cornerGuard(ctx){ ctx.corner = ctx.call==='guard' && Math.abs(ctx.aimX)>0.7; ctx.touched.push('corner-guard'); return ctx; }
