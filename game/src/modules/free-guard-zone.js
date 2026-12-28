// Free Guard Zone: one named curling mechanic in the shot-decision pipeline.
export function freeGuardZone(ctx){ ctx.fgz = ctx.thrown<5 ? 'guards protected' : 'guards live'; ctx.touched.push('free-guard-zone'); return ctx; }
