// Back Line Danger: one named curling mechanic in the shot-decision pipeline.
export function backLineDanger(ctx){ ctx.backDanger = ctx.weight>0.9; ctx.touched.push('back-line-danger'); return ctx; }
