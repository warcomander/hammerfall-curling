// House Rings Read: one named curling mechanic in the shot-decision pipeline.
export function houseRingsRead(ctx){ ctx.rings = ctx.shotDist<0.15?'button':ctx.shotDist<0.61?'four-foot':ctx.shotDist<1.22?'eight-foot':'twelve-foot'; ctx.touched.push('house-rings-read'); return ctx; }
