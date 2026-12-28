// Comeback Line: one named curling mechanic in the shot-decision pipeline.
export function comebackLine(ctx){ ctx.comeback = ctx.diff<0 && ctx.endsLeft<=3; ctx.touched.push('comeback-line'); return ctx; }
