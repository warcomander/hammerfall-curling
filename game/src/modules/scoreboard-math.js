// Scoreboard Math: one named curling mechanic in the shot-decision pipeline.
export function scoreboardMath(ctx){ ctx.diff = ctx.score[0]-ctx.score[1]; ctx.touched.push('scoreboard-math'); return ctx; }
