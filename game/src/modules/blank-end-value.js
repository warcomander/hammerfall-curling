// Blank End Value: one named curling mechanic in the shot-decision pipeline.
export function blankEndValue(ctx){ ctx.blankValue = ctx.hammer===ctx.team ? 'blank keeps hammer' : 'force one'; ctx.touched.push('blank-end-value'); return ctx; }
