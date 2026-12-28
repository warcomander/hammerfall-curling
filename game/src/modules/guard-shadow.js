// Guard Shadow: one named curling mechanic in the shot-decision pipeline.
export function guardShadow(ctx){ ctx.shadow = ctx.guards*0.4; ctx.touched.push('guard-shadow'); return ctx; }
