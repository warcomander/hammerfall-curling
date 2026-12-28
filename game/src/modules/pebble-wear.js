// Pebble Wear: one named curling mechanic in the shot-decision pipeline.
export function pebbleWear(ctx){ ctx.pebble = Math.max(0, 100-ctx.end*8); ctx.touched.push('pebble-wear'); return ctx; }
