// Draw Around: one named curling mechanic in the shot-decision pipeline.
export function drawAround(ctx){ ctx.around = ctx.call==='draw' && ctx.guards>0; ctx.touched.push('draw-around'); return ctx; }
