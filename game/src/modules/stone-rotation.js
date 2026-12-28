// Stone Rotation: one named curling mechanic in the shot-decision pipeline.
export function stoneRotation(ctx){ ctx.rotation = ctx.spin*2.4; ctx.touched.push('stone-rotation'); return ctx; }
