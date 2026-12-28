// Ice Keenness: one named curling mechanic in the shot-decision pipeline.
export function iceKeenness(ctx){ ctx.keen = ctx.iceMu<1.05 ? 'keen ice' : 'heavy ice'; ctx.touched.push('ice-keenness'); return ctx; }
