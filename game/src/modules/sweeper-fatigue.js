// Sweeper Fatigue: one named curling mechanic in the shot-decision pipeline.
export function sweeperFatigue(ctx){ ctx.fatigue = Math.min(1, ctx.sweepPower*ctx.stoneNo/16); ctx.touched.push('sweeper-fatigue'); return ctx; }
