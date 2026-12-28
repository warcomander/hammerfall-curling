// Crowd Murmur: one named curling mechanic in the shot-decision pipeline.
export function crowdMurmur(ctx){ ctx.crowd = ctx.stoneNo>=14 ? 'arena holding its breath' : 'murmur'; ctx.touched.push('crowd-murmur'); return ctx; }
