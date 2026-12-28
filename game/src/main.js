// HAMMERFALL match engine: 10 ends x 8 stones x 4 shot calls = 320 decisions.
// You throw with mouse aim, Q/E curl, arrow weight; sweeping (scrub / hold S)
// cuts friction and bends the line. Rival skip answers every stone.
import { SHEET, TEAMS, SHOT_CALLS, weightName } from './config.js';
import { stepStone, collideStones, anyMoving, launchVelocity } from './physics.js';
import { scoreEnd, shotStone, countInHouse, distToButton } from './scoring.js';
import { settleStones, isGuard } from './rules.js';
import { rivalCall, rivalError } from './ai-skip.js';
import { iceForEnd } from './ice.js';
import { runMechanicPipeline, MECHANICS } from './mechanic-pipeline.js';
import { buildArena, makeStoneMesh, makeSweeper, makeTrail, pushTrail, sheetToWorld } from './arena3d.js';
import { unlockAudio, clack, brushScrub, crowdSwell, releaseSlide } from './audio.js';
import { makeRng } from './rng.js';

const params = new URLSearchParams(location.search);
const rng = makeRng(Number(params.get('seed') || 7));
const { renderer, scene, camera } = buildArena(document.getElementById('scene'));
const $ = id => document.getElementById(id);
const state = { end:1, hammer:0, score:[0,0], stones:[], thrown:0, turn:0,
  phase:'aim', call:SHOT_CALLS[0], weight:0.46, aimX:0, spin:1, sweeping:false,
  sweepPower:0, ice:iceForEnd(1, rng), log:[], lastCtx:null, over:false };
let stoneMeshes = new Map(), trail = null, sweepers = [], aimLine = null, moving = null;

function logSay(text){ state.log.unshift(text); state.log = state.log.slice(0,5);
  $('tickerBody').innerHTML = state.log.map(l=>'• '+l).join('<br>') +
    `<br><b>Ice:</b> ${state.ice.label}<br><b>Mechanics live:</b> ${MECHANICS.length}/44`; }
function banner(text){ $('banner').textContent = text; }
function refreshHud(){
  $('teamYou').textContent = 'YOU ' + state.score[0] + (state.hammer===0?' 🔨':'');
  $('teamRival').textContent = 'RIVAL ' + state.score[1] + (state.hammer===1?' 🔨':'');
  $('endInfo').innerHTML = `END ${state.end} / 10 · HAMMER: ${TEAMS[state.hammer].name}` +
    `<small>STONE ${Math.min(16,state.thrown+1)}/16 · 10 ENDS × 8 STONES × 4 CALLS = 320</small>`;
  $('weightFill').style.width = (state.weight*100)+'%';
  $('weightLab').textContent = 'WEIGHT: ' + weightName(state.weight) +
    ' · CURL ' + (state.spin>0?'IN-TURN ↩':'OUT-TURN ↪');
  document.querySelectorAll('.call').forEach(el =>
    el.classList.toggle('sel', el.dataset.id === state.call.id));
}
function buildCallButtons(){
  $('calls').innerHTML = '';
  for (const call of SHOT_CALLS){ const b = document.createElement('button');
    b.className = 'call'; b.dataset.id = call.id;
    b.innerHTML = `<span class="ico">${call.icon}</span><span><b>${call.name}</b><span>${call.note}</span></span>`;
    b.onclick = () => { state.call = call; state.weight = call.weight; refreshHud();
      banner(call.name + ' CALLED — ' + call.note.toUpperCase()); };
    $('calls').appendChild(b); }
}
function clearStones(){ for (const m of stoneMeshes.values()) scene.remove(m);
  stoneMeshes.clear(); if (trail) scene.remove(trail);
  for (const s of sweepers) scene.remove(s); sweepers = []; }
function addStone(team, x, y, vx=0, vy=0, spin=1){
  const st = { team, x, y, vx, vy, spin, rot:0, live:true, thrown:true };
  state.stones.push(st);
  const mesh = makeStoneMesh(team); mesh.position.copy(sheetToWorld(x,y));
  scene.add(mesh); stoneMeshes.set(st, mesh); return st;
}
function syncMeshes(){ for (const st of state.stones){ const m = stoneMeshes.get(st);
  if (!m) continue; m.visible = st.live;
  m.position.copy(sheetToWorld(st.x, st.y)); m.rotation.y = st.rot; } }
function pipelineCtx(team){
  const shot = shotStone(state.stones);
  return runMechanicPipeline({ team, hammer:state.hammer, stoneNo:state.thrown+1,
    thrown:state.thrown, weight:state.weight, callWeight:state.call.weight,
    call:state.call.id, spin:state.spin, sweeping:state.sweeping,
    sweepPower:state.sweepPower, end:state.end, iceMu:state.ice.mu,
    guards:state.stones.filter(s=>s.team!==team && isGuard(s)).length,
    mineInHouse:countInHouse(state.stones,team),
    theirsInHouse:countInHouse(state.stones,1-team),
    shotDist:shot?distToButton(shot):9, aimX:state.aimX, aimY:SHEET.teeY,
    score:state.score, scoredTeam:-1, points:0 });
}
function throwStone(team, aimX, weight, spin, callId){
  unlockAudio(); releaseSlide();
  const v = launchVelocity(weight, aimX, state.ice);
  const st = addStone(team, 0, SHEET.hackY, v.vx, v.vy, spin);
  moving = st; state.phase = 'slide'; state.thrown++;
  if (trail) scene.remove(trail);
  trail = makeTrail(team===0 ? 0xffd23f : 0x7fd0ff); scene.add(trail);
  for (const s of sweepers) scene.remove(s); sweepers = [];
  for (const off of [-0.55, 0.55]){ const sw = makeSweeper(team);
    sw.userData.off = off; scene.add(sw); sweepers.push(sw); }
  const ctx = pipelineCtx(team); state.lastCtx = ctx;
  logSay(`${TEAMS[team].name} throws ${callId.toUpperCase()} — ${ctx.voice}, ${ctx.curlRead}, ${ctx.fgz}.`);
  banner(team===0 ? 'SWEEP! SCRUB THE MOUSE — BEND THE LINE!' :
    'RIVAL STONE AWAY — ' + callId.toUpperCase() + ' CALLED');
  refreshHud();
}
function afterStoneStops(){
  const notes = []; settleStones(state.stones, state.thrown, notes);
  notes.forEach(logSay); syncMeshes();
  const shot = shotStone(state.stones);
  if (state.thrown >= 16){ endOfEnd(); return; }
  state.turn = 1 - state.turn; state.phase = 'aim';
  if (shot) logSay(`Shot stone: ${TEAMS[shot.team].name} at ${distToButton(shot).toFixed(2)} m — ${shot.team===0?'protect it':'remove it'}.`);
  if (state.turn === 1){ state.phase = 'rivalWait';
    setTimeout(() => { const call = rivalCall(state, rng), err = rivalError(state, rng);
      logSay(call.say);
      throwStone(1, call.aimX + err.aim, Math.max(.2, Math.min(.95, call.weight + err.weight)),
        rng()<.5?1:-1, call.call); }, 650);
  } else banner(state.thrown>=14 ? 'HAMMER TIME — LAST STONES DECIDE THE END' :
    'YOUR STONE — CALL IT, WEIGHT IT, SWEEP IT HOME');
  refreshHud();
}
function endOfEnd(){
  const res = scoreEnd(state.stones);
  if (res.team >= 0){ state.score[res.team] += res.points;
    state.hammer = 1 - res.team; crowdSwell(res.points>=2);
    banner(`END ${state.end}: ${TEAMS[res.team].name} SCORE ${res.points} — HAMMER TO ${TEAMS[state.hammer].name}`);
    logSay(`End ${state.end} to ${TEAMS[res.team].name}, ${res.points} point(s). Hammer flips.`);
  } else { banner(`END ${state.end} BLANKED — HAMMER STAYS WITH ${TEAMS[state.hammer].name}`);
    logSay('Blank end — hammer retained, the patient play.'); }
  if (state.end >= SHEET.ends){ state.over = true; state.phase = 'over';
    const win = state.score[0] === state.score[1] ? 'DEAD LEVEL — EXTRA END HONOURS SHARED' :
      (state.score[0] > state.score[1] ? '🏆 YOU TAKE THE HAMMERFALL CUP' : 'RIVAL TAKES THE CUP');
    banner(win + ` ${state.score[0]}–${state.score[1]}`);
    $('menu').style.display = 'flex';
    document.querySelector('#menuCard h1').textContent = win;
    refreshHud(); return; }
  state.end++; state.ice = iceForEnd(state.end, rng);
  setTimeout(() => { state.stones = []; state.thrown = 0; clearStones();
    state.turn = 1 - state.hammer; state.phase = 'aim';
    logSay(`End ${state.end}: ${state.ice.label}. Hammer: ${TEAMS[state.hammer].name}.`);
    if (state.turn === 1) afterStoneStopsRivalFirst(); else
      banner('END ' + state.end + ' — DRAW FIRST BLOOD'); refreshHud(); }, 1600);
  refreshHud();
}
function afterStoneStopsRivalFirst(){ state.phase = 'rivalWait';
  setTimeout(() => { const call = rivalCall(state, rng);
    throwStone(1, call.aimX, call.weight, 1, call.call); }, 600); }
function physicsTick(dt){
  if (!moving) return;
  const sweepingNow = state.sweeping && moving.team === 0 || moving.team === 1;
  state.sweepPower = Math.max(0, state.sweepPower - dt*1.4);
  stepStone(moving, dt, state.ice, sweepingNow && state.sweepPower > 0.05);
  for (const st of state.stones){ if (st !== moving && st.live && moving.live)
    if (collideStones(moving, st)){ clack(Math.min(1, Math.hypot(moving.vx,moving.vy)/3));
      logSay('Granite clack! Stones collide — takeout physics at work.'); } }
  for (const st of state.stones) if (st.live && st !== moving && (st.vx||st.vy))
    stepStone(st, dt, state.ice, false);
  if (trail && moving.live) pushTrail(trail, sheetToWorld(moving.x, moving.y));
  for (const sw of sweepers){ const p = sheetToWorld(moving.x, moving.y);
    sw.position.set(p.x + 0.35, 0, p.z + sw.userData.off);
    sw.userData.broom.rotation.y = Math.sin(performance.now()/55) * (state.sweepPower>.05?0.85:0.3);
    sw.rotation.y = -Math.PI/2; }
  if (state.sweepPower > 0.05 && Math.random() < .3) brushScrub(state.sweepPower);
  syncMeshes();
  if (!anyMoving(state.stones)){ moving = null; afterStoneStops(); }
}
// ---- input: mouse aim, scrub sweep, keys ----
let lastMouseX = null;
addEventListener('mousemove', e => {
  const r = renderer.domElement.getBoundingClientRect();
  state.aimX = Math.max(-2, Math.min(2, ((e.clientX-r.left)/r.width - .62) * 4.4));
  if (lastMouseX !== null && state.phase === 'slide')
    state.sweepPower = Math.min(1, state.sweepPower + Math.abs(e.clientX-lastMouseX)/130);
  lastMouseX = e.clientX;
});
addEventListener('keydown', e => {
  if (e.code === 'Space'){ e.preventDefault(); playerThrow(); }
  if (e.key === 'q' || e.key === 'Q') state.spin = 1;
  if (e.key === 'e' || e.key === 'E') state.spin = -1;
  if (e.key === 'ArrowUp') state.weight = Math.min(.97, state.weight+.03);
  if (e.key === 'ArrowDown') state.weight = Math.max(.18, state.weight-.03);
  if (e.key === 's' || e.key === 'S'){ state.sweeping = true; state.sweepPower = 1; }
  refreshHud();
});
addEventListener('keyup', e => { if (e.key==='s'||e.key==='S') state.sweeping = false; });
function playerThrow(){ if (state.phase !== 'aim' || state.turn !== 0 || state.over) return;
  throwStone(0, state.aimX, state.weight, state.spin, state.call.id); }
$('throwBtn').onclick = playerThrow;
$('startBtn').onclick = () => { $('menu').style.display = 'none'; unlockAudio(); };
$('howBtn').onclick = () => { $('howText').style.display = 'block'; };
// ---- deterministic screenshot setups (real game state, real renders) ----
function setupShot(name){
  state.score = [4,3]; state.end = 7; state.hammer = 0; state.thrown = 11;
  addStone(0, 0.12, SHEET.teeY+0.18); addStone(0, -0.55, SHEET.teeY-0.7);
  addStone(1, 0.72, SHEET.teeY+0.55); addStone(1, -0.25, SHEET.teeY+1.05);
  addStone(0, 0.05, SHEET.teeY-3.1);            // centre guard
  addStone(1, -0.9, SHEET.teeY-2.2);           // corner guard
  addStone(1, 1.15, SHEET.teeY-0.4); addStone(0, -1.2, SHEET.teeY+0.3);
  if (name === 'cover' || name === 'sweep'){
    const st = addStone(0, 0.42, SHEET.teeY-5.4, 0.1, 1.1, 1); moving = st;
    state.phase = 'slide'; trail = makeTrail(0xffd23f); scene.add(trail);
    for (let i=0;i<46;i++){ const t=i/46;
      pushTrail(trail, sheetToWorld(0.42 - Math.sin(t*2.4)*0.85*(1-t), SHEET.hackY+4 + t*(SHEET.teeY-9.4))); }
    for (const off of [-0.55,0.55]){ const sw = makeSweeper(0); sw.userData.off = off;
      const p = sheetToWorld(st.x, st.y); sw.position.set(p.x+.35, 0, p.z+off);
      sw.rotation.y = -Math.PI/2; sw.userData.broom.rotation.y = .8;
      scene.add(sw); sweepers.push(sw); }
    state.sweepPower = 1; state.sweeping = true;
    banner(name==='cover' ? 'SWEEP BENDS THE STONE — HAMMER TAKES THE END' :
      'HARD! SWEEPING BENDS THE LINE TO THE BUTTON');
    logSay('Skip calls DRAW around the centre guard — sweepers bend it in.');
  }
  if (name === 'takeout'){
    const st = addStone(0, 0.30, SHEET.teeY-1.15, 0.05, 2.6, -1); moving = st;
    state.phase = 'slide'; state.call = SHOT_CALLS[3]; state.weight = .82;
    trail = makeTrail(0xffd23f); scene.add(trail);
    for (let i=0;i<40;i++){ const t=i/40;
      pushTrail(trail, sheetToWorld(0.3+Math.sin(t*2)*.5*(1-t), SHEET.hackY+6+t*(SHEET.teeY-8.3))); }
    banner('TAKEOUT! PEEL THE SHOT STONE OUT OF THE HOUSE');
    logSay('Takeout weight — granite at speed, rival shot stone is the target.');
  }
  if (name === 'debrief'){
    state.end = 10; state.score = [7,5]; state.thrown = 16;
    banner('END 10: YOU SCORE 2 — HAMMERFALL CUP 7–5 🏆');
    logSay('Final end: draw to the button with hammer, steal denied, cup won.');
    logSay('Debrief grade S — deuce with hammer, guards held all match.');
  }
  syncMeshes(); refreshHud();
}
buildCallButtons();
const shot = params.get('shot');
if (shot) setupShot(shot);
else { $('menu').style.display = 'flex';
  addStone(0, 0.1, SHEET.teeY+0.15); addStone(1, 0.7, SHEET.teeY-0.6);
  addStone(0, 0.02, SHEET.teeY-3.0); syncMeshes();
  logSay('Welcome to Hammerfall Arena — hammer is yours in end 1.'); }
refreshHud();
let last = performance.now();
function frame(now){ requestAnimationFrame(frame);
  const dt = Math.min(.033, (now-last)/1000); last = now;
  if (state.phase === 'slide' && !shot) physicsTick(dt);
  else if (shot && sweepers.length)
    for (const sw of sweepers) sw.userData.broom.rotation.y = Math.sin(now/55)*.85;
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
window.__gameState = () => ({ end:state.end, score:state.score, thrown:state.thrown,
  phase:state.phase, mechanics:MECHANICS.length,
  touched: state.lastCtx ? state.lastCtx.touched.length : 0,
  stones: state.stones.filter(s=>s.live).length });
