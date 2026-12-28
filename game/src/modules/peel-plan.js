// Peel Plan: one named curling mechanic in the shot-decision pipeline.
export function peelPlan(ctx){ ctx.peel = ctx.call==='takeout' && ctx.guards>0; ctx.touched.push('peel-plan'); return ctx; }
