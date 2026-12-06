// PixiJS module: Character stays a flat 2D sprite (the original kit exports, untouched). Pixi handles expression cross-fades,
// squash/pop on change, bounce, wave wobble, train vibration, interior shade and the warm firebox glow.
// The Pixi canvas is handed to Three.js as a texture on an upright billboard inside the cab window.
import { Application, Sprite, Container, Texture } from 'pixi.js';
import { expressionAt, clamp } from '../shared/timeline.js';

const load = (url) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });

// Bake the interior shade (darker toward the bottom / left) and the warm glow (from the firebox side) into alpha-masked textures.
function bake(img, w, h) {
  const mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const shade = mk(), glow = mk();
  let g = shade.getContext('2d'); g.drawImage(img, 0, 0, w, h); g.globalCompositeOperation = 'source-atop';
  let gr = g.createLinearGradient(0, h * 0.28, 0, h * 0.62); gr.addColorStop(0, 'rgba(18,10,6,0)'); gr.addColorStop(1, 'rgba(18,10,6,0.55)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  gr = g.createLinearGradient(0, 0, w * 0.75, 0); gr.addColorStop(0, 'rgba(20,16,26,0.28)'); gr.addColorStop(1, 'rgba(20,16,26,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over';
  g = glow.getContext('2d'); g.drawImage(img, 0, 0, w, h); g.globalCompositeOperation = 'source-atop';
  gr = g.createRadialGradient(w * 1.02, h * 0.5, 0, w * 1.02, h * 0.5, w * 0.95); gr.addColorStop(0, 'rgba(255,110,30,0.42)'); gr.addColorStop(0.6, 'rgba(255,90,20,0.14)'); gr.addColorStop(1, 'rgba(255,90,20,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  return { shade: Texture.from(shade), glow: Texture.from(glow) };
}

export async function createCharacterPixi(urls, w, h) {
  const app = new Application();
  await app.init({ width: w, height: h, backgroundAlpha: 0, antialias: true, preference: 'webgl', autoStart: false, sharedTicker: false, preserveDrawingBuffer: true, resolution: 1, powerPreference: 'low-power' });
  app.ticker.stop();
  const root = new Container(); app.stage.addChild(root);
  root.pivot.set(w / 2, h); root.position.set(w / 2, h);           // scale/rotate around the feet
  const layers = {};
  for (const [id, url] of Object.entries(urls)) {
    const img = await load(url);
    const c = new Container();
    const base = new Sprite(Texture.from(img)); base.width = w; base.height = h;
    const { shade, glow } = bake(img, w, h);
    const sh = new Sprite(shade); sh.width = w; sh.height = h;
    const gl = new Sprite(glow); gl.width = w; gl.height = h; gl.blendMode = 'normal';
    c.addChild(base, sh, gl); c.visible = false; root.addChild(c);
    layers[id] = { c, gl };
  }
  const order = Object.keys(layers);

  function render(frame) {
    const e = expressionAt(frame);
    for (const id of order) layers[id].c.visible = false;
    const cur = layers[e.id];
    if (e.prev && e.fade < 1) { layers[e.prev].c.visible = true; layers[e.prev].c.alpha = 1; }
    cur.c.visible = true; cur.c.alpha = e.fade;
    // warm flicker glow, stronger while happy
    const fl = 0.75 + 0.18 * Math.sin(frame * 0.9) + 0.07 * Math.sin(frame * 2.3 + 1);
    for (const id of order) layers[id].gl.alpha = fl * 0.9;
    // motion
    const t = frame / 30, x = e.sinceChange, k = Math.exp(-x / 5);
    let pop = 1 + (e.index > 0 ? 0.07 * k * Math.sin(Math.min(x, 12) * 0.9) : 0);
    let hop = e.id === 'surprised' ? -h * 0.03 * Math.max(0, 1 - x / 9) * Math.abs(Math.sin(x * 0.55)) : 0;
    const wave = e.id === 'happy_wave' ? Math.sin(t * 7.2) * 0.028 : Math.sin(t * 1.3) * 0.006;
    const breathe = 1 + 0.006 * Math.sin(t * 2.4);
    root.scale.set(pop * breathe * (e.id === 'surprised' ? 1 + 0.025 * k : 1), pop * breathe);
    root.rotation = wave;
    root.position.set(w / 2 + Math.sin(frame * 1.7) * 1.2, h + hop + Math.sin(frame * 2.3) * 1.4 + Math.sin(frame * 0.47) * 2);
    app.render();
  }
  return { canvas: app.canvas, render, destroy: () => app.destroy(true) };
}
