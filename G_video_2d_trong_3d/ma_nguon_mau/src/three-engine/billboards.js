// Upright 2D billboards inside the 3D scene: Character (live Pixi canvas) and the station extras (kit presets).
import * as THREE from 'three';
import { CHARACTER, EXTRAS, RAIL_Y } from '../../config/scene.config.js';
import { locoZ } from '../shared/timeline.js';

function billboard(map, w, h, color = '#ffffff') {
  // toneMapped:false keeps the original kit colours untouched; `color` only dims them to the local light level
  const mat = new THREE.MeshBasicMaterial({ map, transparent: false, alphaTest: 0.35, side: THREE.DoubleSide, color, toneMapped: false });
  mat.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>' + String.fromCharCode(10) + ' gl_FragColor.a = 0.5;'); };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), mat);   // origin at the feet
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5 });
  mesh.castShadow = true; mesh.receiveShadow = false;
  return mesh;
}
const faceCamera = (m, cam) => { m.rotation.y = Math.atan2(cam.position.x - m.position.x, cam.position.z - m.position.z); };

export function buildBillboards(scene, loader, characterCanvas) {
  const characterTex = new THREE.CanvasTexture(characterCanvas);
  characterTex.colorSpace = THREE.SRGBColorSpace; characterTex.anisotropy = 8; characterTex.generateMipmaps = true;
  const character = billboard(characterTex, CHARACTER.width, CHARACTER.height, '#e9e2d8');   // slight warm grade so he sits in the light
  scene.add(character);

  const extras = EXTRAS.map(([file, x, z, h], i) => {
    const t = loader.load(`characters/${file}.png`); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const m = billboard(t, h * 0.618, h, '#d9cdbb');
    m.position.set(x, 1.0, z); m.userData.i = i; scene.add(m);
    return m;
  });
  return {
    character, characterTex,
    update(f, cam) {
      character.position.set(CHARACTER.pos[0], CHARACTER.pos[1] + RAIL_Y, CHARACTER.pos[2] + locoZ(f));
      faceCamera(character, cam);
      characterTex.needsUpdate = true;
      extras.forEach((m, i) => { faceCamera(m, cam); m.rotation.z = Math.sin(f * 0.07 + i * 2) * 0.012; });
    },
  };
}
