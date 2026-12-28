// Granite Clack: one named curling mechanic in the shot-decision pipeline.
export function graniteClack(ctx){ ctx.clack = ctx.weight>0.7 ? 'hard clack' : 'soft tap'; ctx.touched.push('granite-clack'); return ctx; }
