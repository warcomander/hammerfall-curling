// Second Shot Cover: one named curling mechanic in the shot-decision pipeline.
export function secondShotCover(ctx){ ctx.cover = ctx.mineInHouse>=2 ? 'second shot covered' : 'exposed'; ctx.touched.push('second-shot-cover'); return ctx; }
