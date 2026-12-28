// Debrief Grade: one named curling mechanic in the shot-decision pipeline.
export function debriefGrade(ctx){ ctx.grade = ctx.points>=3?'S':ctx.points===2?'A':ctx.points===1?'B':'C'; ctx.touched.push('debrief-grade'); return ctx; }
