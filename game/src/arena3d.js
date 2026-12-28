// Three.js arena: pebbled sheet seen from above, granite stones with handles,
// sweepers with brooms, brush trail, boards, crowd stands and floodlights.
import { SHEET, TEAMS } from './config.js';
const S = 0.62;                                   // world units per metre
export function sheetToWorld(x, y){ return new THREE.Vector3((y-20)*S, 0, x*S); }
function iceTexture(){
  const c = document.createElement('canvas'); c.width = 2048; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0,0,0,256);
  grad.addColorStop(0,'#cfeaff'); grad.addColorStop(.5,'#eef9ff'); grad.addColorStop(1,'#bfe2f7');
  g.fillStyle = grad; g.fillRect(0,0,2048,256);
  for (let i=0;i<9000;i++){ g.fillStyle = `rgba(255,255,255,${Math.random()*.5})`;
    g.fillRect(Math.random()*2048, Math.random()*256, 2, 2); }        // pebble
  const X = y => y/46*2048, Y = x => 128 + x/2.6*128;
  g.strokeStyle = '#1d6fd1'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(X(SHEET.hogY),0); g.lineTo(X(SHEET.hogY),256); g.stroke(); // hog line
  g.strokeStyle = '#c1122f'; g.beginPath(); g.moveTo(X(SHEET.teeY),0);
  g.lineTo(X(SHEET.teeY),256); g.stroke();                                       // tee line
  g.strokeStyle = '#333'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(0,128); g.lineTo(2048,128); g.stroke();                // centre line
  const rings = [[1.83,'#1d6fd1'],[1.22,'#ffffff'],[0.61,'#c1122f'],[0.15,'#ffffff']];
  for (const [r,col] of rings){ g.fillStyle = col; g.beginPath();
    g.ellipse(X(SHEET.teeY),128, r*2048/46, r*128/2.6, 0, 0, Math.PI*2); g.fill(); }
  g.fillStyle = '#0b3d91'; g.font = '900 30px Verdana';
  g.fillText('HAMMERFALL ARENA', X(6), 42); g.fillText('SWEEP!', X(24), 232);
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; return tex;
}
export function buildArena(container){
  const renderer = new THREE.WebGLRenderer({ antialias:true });
  renderer.setSize(1280, 480); renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x081a2e);
  scene.fog = new THREE.Fog(0x081a2e, 26, 60);
  const camera = new THREE.PerspectiveCamera(38, 1280/480, 0.1, 120);
  camera.position.set(7.8, 8.6, 3.4); camera.lookAt(9.2, 0, 0);
  scene.add(new THREE.HemisphereLight(0xdff2ff, 0x1a2c44, 1.15));
  const key = new THREE.DirectionalLight(0xffffff, 1.9);
  key.position.set(6, 18, 7); key.castShadow = true; scene.add(key);
  const ice = new THREE.Mesh(new THREE.PlaneGeometry(46*S, 5.4*S),
    new THREE.MeshStandardMaterial({ map:iceTexture(), roughness:0.32, metalness:0.05 }));
  ice.rotation.x = -Math.PI/2; ice.position.x = (23-20)*S; ice.receiveShadow = true; scene.add(ice);
  // boards with sponsor stripes
  for (const side of [-1,1]){ const board = new THREE.Mesh(
    new THREE.BoxGeometry(46*S, 0.55, 0.18),
    new THREE.MeshStandardMaterial({ color: side<0?0xc1122f:0x144a8a, roughness:.6 }));
    board.position.set(3*S, 0.28, side*1.78); scene.add(board); }
  // crowd stands: instanced heads in team colours
  const crowd = new THREE.InstancedMesh(new THREE.SphereGeometry(0.14, 8, 6),
    new THREE.MeshStandardMaterial({ roughness:.8 }), 900);
  const m = new THREE.Matrix4(), col = new THREE.Color(); let ci = 0;
  for (let i=0;i<900;i++){ const side = i%2?1:-1, row = (i/90|0)%5;
    m.setPosition(-13 + (i%90)*0.32, 1.1 + row*0.42, side*(3.6 + row*0.48));
    crowd.setMatrixAt(ci, m);
    crowd.setColorAt(ci, col.setHSL(Math.random(), .65, .55)); ci++; }
  scene.add(crowd);
  for (const sx of [-11, 0, 11]){ const stand = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.3, 3.2), new THREE.MeshStandardMaterial({ color:0x10283f }));
    stand.position.set(sx, 0.8, -4.3); scene.add(stand);
    const stand2 = stand.clone(); stand2.position.z = 4.3; scene.add(stand2); }
  // floodlight pylons
  for (const [lx,lz] of [[-12,-4],[12,-4],[-12,4],[12,4]]){
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,5),
      new THREE.MeshStandardMaterial({ color:0x8899aa }));
    pole.position.set(lx, 2.5, lz); scene.add(pole);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(.55,.26,.12),
      new THREE.MeshBasicMaterial({ color:0xfff6c9 }));
    lamp.position.set(lx, 5.1, lz); lamp.lookAt(6,0,0); scene.add(lamp); }
  return { renderer, scene, camera };
}
export function makeStoneMesh(team){
  const grp = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.175, 0.13, 28),
    new THREE.MeshStandardMaterial({ color:0x8d99a6, roughness:.35, metalness:.25 }));
  body.position.y = 0.065; body.castShadow = true; grp.add(body);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.05, 28),
    new THREE.MeshStandardMaterial({ color:TEAMS[team].color, roughness:.4 }));
  band.position.y = 0.105; grp.add(band);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.09),
    new THREE.MeshStandardMaterial({ color:0x222222 }));
  post.position.y = 0.17; grp.add(post);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.09,.026,10,22,Math.PI),
    new THREE.MeshStandardMaterial({ color:TEAMS[team].color, roughness:.35 }));
  handle.position.y = 0.215; grp.add(handle);
  return grp;
}
export function makeSweeper(team){
  const grp = new THREE.Group(); grp.scale.setScalar(0.62);
  const suit = new THREE.MeshStandardMaterial({ color:TEAMS[team].color, roughness:.7 });
  const legs = new THREE.Mesh(new THREE.CapsuleGeometry(.13,.5,4,10), suit);
  legs.position.y = .5; legs.castShadow = true; grp.add(legs);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.17,.42,4,10), suit);
  torso.position.y = 1.12; torso.rotation.z = .5; grp.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.16,14,12),
    new THREE.MeshStandardMaterial({ color:0xf2c49b, roughness:.6 }));
  head.position.set(.28, 1.52, 0); grp.add(head);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(.17,14,8,0,Math.PI*2,0,1.2), suit);
  cap.position.copy(head.position); grp.add(cap);
  const broom = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1.5),
    new THREE.MeshStandardMaterial({ color:0x8a5a2b }));
  shaft.rotation.z = 1.0; broom.add(shaft);
  const brush = new THREE.Mesh(new THREE.BoxGeometry(.5,.09,.16),
    new THREE.MeshStandardMaterial({ color:0xffd23f, roughness:.9 }));
  brush.position.set(.62,-.62,0); broom.add(brush);
  broom.position.set(.45,.85,0); grp.add(broom); grp.userData.broom = broom;
  return grp;
}
export function makeTrail(color){
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(3*240), 3));
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent:true, opacity:.95 }));
  line.frustumCulled = false; line.userData.points = [];
  return line;
}
export function pushTrail(line, pos){
  const pts = line.userData.points; pts.push(pos.clone()); if (pts.length>240) pts.shift();
  const attr = line.geometry.getAttribute('position');
  pts.forEach((p,i)=>attr.setXYZ(i,p.x,0.06,p.z));
  line.geometry.setDrawRange(0, pts.length); attr.needsUpdate = true;
}
