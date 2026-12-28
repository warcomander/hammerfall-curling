// Button Bait: one named curling mechanic in the shot-decision pipeline.
export function buttonBait(ctx){ ctx.bait = ctx.shotDist<0.3 ? 'sitting shot' : 'open house'; ctx.touched.push('button-bait'); return ctx; }
