// Stone physics: pebbled-ice friction, spin curl that grows as speed falls,
// sweeping that cuts friction and bends the line, elastic stone collisions.
import { SHEET } from './config.js';
export function stepStone(st, dt, ice, sweeping){
  const sp = Math.hypot(st.vx, st.vy); if (sp <= 0.001){ st.vx = st.vy = 0; return; }
  const mu = ice.mu * (sweeping ? 0.8 : 1);
  const dec = mu * dt, ns = Math.max(0, sp - dec);
  const curl = st.spin * ice.curl * dt * (1.6 - Math.min(1.4, sp)) * (sweeping ? 1.5 : 1);
  const px = -st.vy/sp, py = st.vx/sp;           // perpendicular: curl bends sideways
  st.vx = st.vx/sp*ns + px*curl*sp; st.vy = st.vy/sp*ns + py*curl*sp;
  st.x += st.vx*dt; st.y += st.vy*dt; st.rot += st.spin*dt*2;
  if (ns < 0.02){ st.vx = st.vy = 0; }
}
export function collideStones(a, b){
  const dx = b.x-a.x, dy = b.y-a.y, d = Math.hypot(dx,dy), min = SHEET.stoneR*2;
  if (d === 0 || d >= min) return false;
  const nx = dx/d, ny = dy/d, push = (min-d)/2;
  a.x -= nx*push; a.y -= ny*push; b.x += nx*push; b.y += ny*push;
  const rvx = b.vx-a.vx, rvy = b.vy-a.vy, vn = rvx*nx + rvy*ny;
  if (vn < 0){ const j = -vn*0.96;                 // near-elastic granite
    a.vx -= j*nx; a.vy -= j*ny; b.vx += j*nx; b.vy += j*ny; return true; }
  return false;
}
export function anyMoving(stones){ return stones.some(s => s.live && (s.vx||s.vy)); }
export function launchVelocity(weight, aimX, ice){
  // weight 0..1 maps to a stopping distance from guard-short to through-house
  const dist = 24.5 + weight*25, v = Math.sqrt(2*ice.mu*dist);
  const dx = aimX, dy = SHEET.teeY - SHEET.hackY, L = Math.hypot(dx,dy);
  return { vx: v*dx/L, vy: v*dy/L };
}
