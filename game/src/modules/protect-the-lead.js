// Protect The Lead: one named curling mechanic in the shot-decision pipeline.
export function protectTheLead(ctx){ ctx.protect = ctx.diff>2 && ctx.endsLeft<=2; ctx.touched.push('protect-the-lead'); return ctx; }
