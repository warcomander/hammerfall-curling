// Freeze Angle: one named curling mechanic in the shot-decision pipeline.
export function freezeAngle(ctx){ ctx.freeze = ctx.call==='freeze' ? 'dead weight, nose on' : ''; ctx.touched.push('freeze-angle'); return ctx; }
