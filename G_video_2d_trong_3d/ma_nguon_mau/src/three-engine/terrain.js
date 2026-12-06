// Ground, railway (ballast, sleepers, rails), far hills. All CC0 Poly Haven textures (downscaled by scripts/prepare-assets.sh).
import * as THREE from 'three';
import { RAIL_Y } from '../../config/scene.config.js';
import { groundY, fbm, loadTex, rng } from './util.js';

export function pbr(loader, base, repeat, extra = {}) {
  return new THREE.MeshStandardMaterial({
    map: loadTex(loader, `textures/${base}_diff.jpg`, { repeat }),
    normalMap: loadTex(loader, `textures/${base}_nor.jpg`, { srgb: false, repeat }),
    roughnessMap: loadTex(loader, `textures/${base}_rough.jpg`, { srgb: false, repeat }),
    roughness: 1, normalScale: new THREE.Vector2(0.8, 0.8), ...extra,
  });
}

export function buildTerrain(scene, loader, q, opts = {}) {
  const rails = opts.rails !== false;
  // --- ground: one big displaced plane, autumn leaf litter texture blended with mud via vertex colours
  const S = 420, N = 200;
  const g = new THREE.PlaneGeometry(S, S, N, N);
  g.rotateX(-Math.PI / 2);
  const pos = g.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i) + 40;
    pos.setZ(i, pos.getZ(i) + 40);
    const y = groundY(x, z);
    pos.setY(i, y);
    const n = fbm(x * 0.05, z * 0.05, 3), ax = Math.abs(x);
    // warm brown/orange leaf carpet, darker mud patches, slightly greener far away
    c.setRGB(0.9 + n * 0.25, 0.7 + n * 0.22, 0.52 + n * 0.15);
    const far = Math.min(1, Math.max(0, (ax - 30) / 120));
    c.lerp(new THREE.Color('#8f7a4a'), far * 0.6);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  const gm = pbr(loader, 'ground', [90, 90], { vertexColors: true });
  const ground = new THREE.Mesh(g, gm);
  ground.receiveShadow = true;
  scene.add(ground);

  // mud strip in the corridor beside the ballast for variety
  if (rails) {
  // --- ballast bed
    const bed = new THREE.Shape();
    bed.moveTo(-1.9, 0); bed.lineTo(1.9, 0); bed.lineTo(1.25, RAIL_Y); bed.lineTo(-1.25, RAIL_Y); bed.closePath();
    const bg = new THREE.ExtrudeGeometry(bed, { depth: 300, bevelEnabled: false });
    bg.translate(0, 0, -120);
    const bm = pbr(loader, 'gravel', [3, 120], { color: '#b9a98e' });
    // shape-extrude UVs are in metres; rescale so the gravel tiles nicely
    const uv = bg.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.35, uv.getY(i) * 0.35);
    const ballast = new THREE.Mesh(bg, new THREE.MeshStandardMaterial({
      map: loadTex(loader, 'textures/gravel_diff.jpg'), normalMap: loadTex(loader, 'textures/gravel_nor.jpg', { srgb: false }),
      roughnessMap: loadTex(loader, 'textures/gravel_rough.jpg', { srgb: false }), color: '#b3a58c', roughness: 1,
    }));
    ballast.receiveShadow = true; ballast.castShadow = false;
    scene.add(ballast);
  
    // --- sleepers (instanced)
    const sleepGeo = new THREE.BoxGeometry(2.7, 0.15, 0.26);
    const sleepMat = pbr(loader, 'planks', [1, 1], { color: '#6d5a48' });
    const nSleep = 330;
    const sleepers = new THREE.InstancedMesh(sleepGeo, sleepMat, nSleep);
    const R = rng(5), m = new THREE.Matrix4(), tint = new THREE.Color();
    for (let i = 0; i < nSleep; i++) {
      m.makeRotationY((R() - 0.5) * 0.03);
      m.setPosition((R() - 0.5) * 0.06, RAIL_Y - 0.045, -120 + i * 0.62);
      sleepers.setMatrixAt(i, m);
      tint.setScalar(0.65 + R() * 0.5);
      sleepers.setColorAt(i, tint);
    }
    sleepers.receiveShadow = true; sleepers.castShadow = true;
    scene.add(sleepers);
  
    // --- rails: steel with a rusty side
    const railMat = new THREE.MeshStandardMaterial({ map: loadTex(loader, 'textures/rust_diff.jpg', { repeat: [1, 150] }), color: '#8a7766', metalness: 0.75, roughness: 0.42 });
    const rails = new THREE.Group();
    for (const sx of [-0.7175, 0.7175]) {
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.07, 300), railMat);
      head.position.set(sx, RAIL_Y + 0.065, 30);
      const web = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.08, 300), railMat);
      web.position.set(sx, RAIL_Y + 0.0, 30);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.025, 300), railMat);
      foot.position.set(sx, RAIL_Y - 0.065, 30);
      for (const o of [head, web, foot]) { o.castShadow = true; o.receiveShadow = true; rails.add(o); }
    }
    scene.add(rails);
  }

  return { ground };
}
