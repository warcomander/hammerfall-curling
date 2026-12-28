// Tee Line Depth: one named curling mechanic in the shot-decision pipeline.
export function teeLineDepth(ctx){ ctx.depth = ctx.aimY>38.4 ? 'back house' : 'front house'; ctx.touched.push('tee-line-depth'); return ctx; }
