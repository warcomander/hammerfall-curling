// Hammer Advantage: one named curling mechanic in the shot-decision pipeline.
export function hammerAdvantage(ctx){ ctx.hammerEdge = ctx.hammer===ctx.team ? 1.4 : 0.7; ctx.touched.push('hammer-advantage'); return ctx; }
