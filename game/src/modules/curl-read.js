// Curl Read: one named curling mechanic in the shot-decision pipeline.
export function curlRead(ctx){ ctx.curlRead = ctx.spin>0 ? 'in-turn' : 'out-turn'; ctx.touched.push('curl-read'); return ctx; }
