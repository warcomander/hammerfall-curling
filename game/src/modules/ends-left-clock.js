// Ends Left Clock: one named curling mechanic in the shot-decision pipeline.
export function endsLeftClock(ctx){ ctx.endsLeft = 10-ctx.end; ctx.touched.push('ends-left-clock'); return ctx; }
