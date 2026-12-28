// Raise Tap: one named curling mechanic in the shot-decision pipeline.
export function raiseTap(ctx){ ctx.raise = ctx.call==='takeout' && ctx.weight>0.7; ctx.touched.push('raise-tap'); return ctx; }
