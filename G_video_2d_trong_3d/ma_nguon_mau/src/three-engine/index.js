// Three.js engine: builds the whole autumn station once, then renders any frame as a pure function of the frame number.
import * as THREE from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { QUALITY, VIDEO, SUN, FOG, EXPOSURE, SCENE } from '../../config/scene.config.js';
import { cameraAt, locoZ } from '../shared/timeline.js';
import { createCharacterPixi } from '../pixi-engine/character-pixi.js';
import { buildTerrain } from './terrain.js';
import { buildLoco } from './loco.js';
import { buildStation } from './station.js';
import { buildTrees, buildFarForest, treePlacements } from './trees.js';
import { buildGrass, buildGroundLeaves, buildRocksAndWood, buildBushes, buildFallingLeaves, buildNearLeaves, windUniform } from './vegetation.js';
import { buildBillboards } from './billboards.js';
import { createDof } from './dof.js';
import { buildNhaGo } from './scenes/nha_go.js';
import { CHARACTER } from '../../config/scene.config.js';

// brightest texel of an equirect half-float HDR -> sun direction in texture space
function findSun(tex) {
  const { data, width: W, height: H } = tex.image;
  let best = 0, bi = 0;
  for (let p = 0; p < W * H; p++) {
    const o = p * 4, v = Math.max(data[o], data[o + 1], data[o + 2]);
    if (v > best) { best = v; bi = p; }
  }
  const i = bi % W, j = (bi / W) | 0;
  return { theta: ((i + 0.5) / W - 0.5) * Math.PI * 2, elev: (0.5 - (j + 0.5) / H) * Math.PI };
}

export class Engine {
  constructor({ canvas, quality = 'final', renderScale = 1, base = '' }) {
    this.canvas = canvas; this.q = QUALITY[quality] || QUALITY.final; this.scale = renderScale; this.base = base; this.ready = false;
  }

  async init() {
    const { q, base } = this;
    const W = Math.round(VIDEO.width * this.scale), H = Math.round(VIDEO.height * this.scale);
    const r = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: q.antialias, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    r.setPixelRatio(1); r.setSize(W, H, false);
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.SRGBColorSpace; r.autoClear = true;
    this.renderer = r;

    const scene = new THREE.Scene(); this.scene = scene;
    const camera = new THREE.PerspectiveCamera(40, VIDEO.width / VIDEO.height, 0.1, 700); this.camera = camera;

    const manager = new THREE.LoadingManager(); let started = false;
    manager.onStart = () => { started = true; };
    const done = new Promise((res) => { manager.onLoad = res; });
    const loader = new THREE.TextureLoader(manager); loader.setPath(base);

    // ---- sky + image based lighting (Poly Haven HDRI, CC0)
    const hdr = await new HDRLoader().setPath(base).loadAsync('textures/hdri/sky.hdr');
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    const sunTex = findSun(hdr);
    const rot = sunTex.theta - THREE.MathUtils.degToRad(SUN.azimuthDeg);
    const pm = new THREE.PMREMGenerator(r);
    const envRT = pm.fromEquirectangular(hdr);
    scene.environment = envRT.texture; scene.environmentIntensity = 1.0; scene.environmentRotation.set(0, rot, 0);
    scene.background = hdr; scene.backgroundRotation.set(0, rot, 0); scene.backgroundIntensity = 1.0;
    pm.dispose();
    const az = THREE.MathUtils.degToRad(SUN.azimuthDeg), el = Math.min(sunTex.elev, THREE.MathUtils.degToRad(SUN.elevationDeg + 8));
    this.sunDir = new THREE.Vector3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
    scene.fog = new THREE.FogExp2(FOG.color, FOG.density);

    const sun = new THREE.DirectionalLight(SUN.color, SUN.intensity);
    sun.position.copy(this.sunDir).multiplyScalar(90); sun.target.position.set(-2, 1, 4);
    sun.castShadow = true; sun.shadow.mapSize.set(q.shadowMap, q.shadowMap);
    const sc = sun.shadow.camera; sc.left = -38; sc.right = 38; sc.top = 38; sc.bottom = -38; sc.near = 5; sc.far = 190;
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; sun.shadow.radius = 3;
    scene.add(sun, sun.target); this.sun = sun;
    scene.add(new THREE.HemisphereLight('#bcd2e8', '#6b4a2c', 0.35));

    // ---- world
    const station = SCENE.id === 'ga_tau';
    buildTerrain(scene, loader, q, { rails: station });
    if (station) { buildStation(scene, loader, q); this.loco = buildLoco(scene, loader, q); } else this.loco = buildNhaGo(scene, loader);
    buildTrees(scene, loader, q, treePlacements(q, SCENE.noTrees, station));
    if (q.farTrees > 0) buildFarForest(scene, q);
    buildGrass(scene, q);
    buildGroundLeaves(scene, q);
    buildRocksAndWood(scene, loader, q);
    buildBushes(scene, loader, q);
    this.leaves = buildFallingLeaves(scene, q);

    // ---- Character (Pixi) as a billboard in the cab window
    this.pixi = await createCharacterPixi({
      neutral: `${base}characters/character_neutral.png`, surprised: `${base}characters/character_surprised.png`, happy_wave: `${base}characters/character_happy_wave.png`,
    }, CHARACTER.pixel.w, CHARACTER.pixel.h);
    this.bb = buildBillboards(scene, loader, this.pixi.canvas);

    if (started) await done;
    this.dof = createDof(r, W, H, q.antialias ? 4 : 0); scene.add(camera); this.near = buildNearLeaves(camera);
    this.ready = true;
  }

  renderFrame(f) {
    const c = cameraAt(f), cam = this.camera;
    cam.position.set(...c.pos); cam.fov = c.fov; cam.updateProjectionMatrix(); cam.lookAt(...c.target);
    this.loco.update(f);
    this.pixi.render(f);
    this.bb.update(f, cam);
    this.leaves.update(f, [0, 0, locoZ(f)]);
    this.near(f);
    windUniform.value = f / VIDEO.fps;
    this.dof.render(this.scene, cam, { focus: c.focus, K: c.dof, exposure: EXPOSURE, scale: this.scale });
    return c;
  }
}
