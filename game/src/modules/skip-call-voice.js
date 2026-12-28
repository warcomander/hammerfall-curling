// Skip Call Voice: one named curling mechanic in the shot-decision pipeline.
export function skipCallVoice(ctx){ ctx.voice = ctx.call.toUpperCase()+' — weight '+(ctx.weight*100|0); ctx.touched.push('skip-call-voice'); return ctx; }
