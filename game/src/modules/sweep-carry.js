// Sweep Carry: one named curling mechanic in the shot-decision pipeline.
export function sweepCarry(ctx){ ctx.carry = ctx.sweeping ? 1.35 : 1; ctx.touched.push('sweep-carry'); return ctx; }
