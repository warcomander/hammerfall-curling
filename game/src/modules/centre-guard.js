// Centre Guard: one named curling mechanic in the shot-decision pipeline.
export function centreGuard(ctx){ ctx.centre = ctx.call==='guard' && Math.abs(ctx.aimX)<=0.7; ctx.touched.push('centre-guard'); return ctx; }
