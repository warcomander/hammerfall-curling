// Weight Window: one named curling mechanic in the shot-decision pipeline.
export function weightWindow(ctx){ ctx.inWindow = Math.abs(ctx.weight-ctx.callWeight)<0.06; ctx.touched.push('weight-window'); return ctx; }
