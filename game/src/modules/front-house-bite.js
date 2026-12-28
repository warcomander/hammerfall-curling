// Front House Bite: one named curling mechanic in the shot-decision pipeline.
export function frontHouseBite(ctx){ ctx.bite = ctx.weight<0.42 && ctx.call==='draw'; ctx.touched.push('front-house-bite'); return ctx; }
