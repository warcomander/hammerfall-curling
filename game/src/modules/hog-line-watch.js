// Hog Line Watch: one named curling mechanic in the shot-decision pipeline.
export function hogLineWatch(ctx){ ctx.hogRisk = ctx.weight<0.3 ? 'short!' : 'safe'; ctx.touched.push('hog-line-watch'); return ctx; }
