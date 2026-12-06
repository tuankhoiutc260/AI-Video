// Depth of field: scene -> linear HDR target (+depth texture) -> gather blur by circle of confusion -> ACES + sRGB.
// Character (flat 2D sprite) marks its pixels with alpha 0.5 so its original colours skip the filmic curve.
import * as THREE from 'three';

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const DOF_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor; uniform sampler2D tDepth;
uniform float near, far, focus, K, maxCoc; uniform vec2 px;
float lin(float d){ float z = d * 2.0 - 1.0; return 2.0 * near * far / (far + near - z * (far - near)); }
float coc(float z){ return min(maxCoc, K * abs(z - focus) / max(z, 0.01)); }
void main(){
  vec4 c0 = texture2D(tColor, vUv);
  float z0 = lin(texture2D(tDepth, vUv).r);
  float c = coc(z0);
  if (K <= 0.0) { gl_FragColor = c0; return; }
  float jit = fract(sin(dot(vUv, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831;
  vec4 acc = vec4(c0.rgb, 1.0); float am = c0.a, wsum = 1.0;
  const int N = 36;
  for (int i = 1; i <= N; i++) {
    float fi = float(i);
    float r = sqrt(fi / float(N)), a = fi * 2.39996323 + jit;
    vec2 off = vec2(cos(a), sin(a)) * r;
    vec2 uv = vUv + off * maxCoc * px;
    float dist = r * maxCoc;                     // distance of the tap in pixels
    float zs = lin(texture2D(tDepth, uv).r);
    float cs = coc(zs);
    // taps behind the centre may not bleed into a sharper centre; taps in front always can
    float reach = zs < z0 ? cs : min(cs, c);
    float w = smoothstep(dist - 1.0, dist + 1.0, reach);
    vec4 s = texture2D(tColor, uv);
    acc.rgb += s.rgb * w; am += s.a * w; wsum += w;
  }
  gl_FragColor = vec4(acc.rgb / wsum, am / wsum);
}`;

const FINAL_FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor; uniform float exposure;
vec3 aces(vec3 x){ x *= exposure / 0.6; const mat3 inM = mat3(0.59719,0.07600,0.02840, 0.35458,0.90834,0.13383, 0.04823,0.01566,0.83777);
  const mat3 outM = mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602);
  vec3 v = inM * x; vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return clamp(outM * (a / b), 0.0, 1.0); }
vec3 toSrgb(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
void main(){
  vec4 s = texture2D(tColor, vUv);
  float m = smoothstep(0.7, 0.3, s.a) * step(0.05, s.a);   // 0.5 = Character / untouched colours
  vec3 mapped = aces(max(s.rgb, 0.0));
  vec3 raw = clamp(s.rgb, 0.0, 1.0);
  gl_FragColor = vec4(toSrgb(mix(mapped, raw, m)), 1.0);
}`;

export function createDof(renderer, W, H, samples) {
  const depthTexture = new THREE.DepthTexture(W, H); depthTexture.type = THREE.UnsignedIntType; depthTexture.format = THREE.DepthFormat;
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples, depthTexture, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const rt2 = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
  const quadGeo = new THREE.BufferGeometry();
  quadGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  quadGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
  const mk = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
  const dofMat = mk(DOF_FRAG, { tColor: { value: rt.texture }, tDepth: { value: depthTexture }, near: { value: 0.1 }, far: { value: 700 }, focus: { value: 10 }, K: { value: 0 }, maxCoc: { value: 24 }, px: { value: new THREE.Vector2(1 / W, 1 / H) } });
  const finMat = mk(FINAL_FRAG, { tColor: { value: rt2.texture }, exposure: { value: 0.8 } });
  const quad = new THREE.Mesh(quadGeo, dofMat); quad.frustumCulled = false;
  const sc = new THREE.Scene(); sc.add(quad); const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  return {
    render(scene, camera, { focus, K, exposure, scale }) {
      renderer.setRenderTarget(rt); renderer.clear(); renderer.render(scene, camera);
      dofMat.uniforms.near.value = camera.near; dofMat.uniforms.far.value = camera.far;
      dofMat.uniforms.focus.value = focus; dofMat.uniforms.K.value = K * scale; dofMat.uniforms.maxCoc.value = Math.max(2, Math.min(24, K) * scale);
      quad.material = dofMat; renderer.setRenderTarget(rt2); renderer.render(sc, cam);
      finMat.uniforms.exposure.value = exposure; quad.material = finMat; renderer.setRenderTarget(null); renderer.render(sc, cam);
    },
  };
}
