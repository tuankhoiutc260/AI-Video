// Drives headless Edge over the DevTools protocol (no npm packages) and pipes frames to FFmpeg.
//   node render.mjs <profileDir> [--stills 0,60,120]
// PAGE (env, required) is the page to film, served by a local static server. It sets document.title='ready'
// and exposes window.render(frame). Other env: OUT, AUDIO, NOAUDIO, FRAMES, START, PORT, CANVAS, STILLS, EDGE.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const EDGE = process.env.EDGE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = +process.env.PORT || 9333, FRAMES = +process.env.FRAMES || 300, START = +process.env.START || 0, FPS = 30;
const profile = process.argv[2];
const stillArg = process.argv.indexOf('--stills');
const stills = stillArg > 0 ? process.argv[stillArg + 1].split(',').map(Number) : null;
const sleep = ms => new Promise(r => setTimeout(r, ms));

const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
let ws, nextId = 0;
const pending = new Map();
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++nextId;
  const timer = setTimeout(() => { pending.delete(id); reject(new Error(method + ' timed out')); }, 90000);
  pending.set(id, { resolve: v => { clearTimeout(timer); resolve(v); }, reject: e => { clearTimeout(timer); reject(e); } });
  ws.send(JSON.stringify({ id, method, params }));
});

try {
  let target;
  for (let i = 0; i < 100 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find(t => t.type === 'page'); } catch { /* not up yet */ }
  }
  if (!target) throw new Error('Edge did not start');
  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = e => {
    const msg = JSON.parse(e.data), p = pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    msg.error ? p.reject(new Error(msg.error.message)) : p.resolve(msg.result);
  };
  await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: process.env.PAGE });
  const evaluate = async expression => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'page error');
    return r.result.value;
  };
  for (let i = 0; i < 150; i++) { if (await evaluate('document.title') === 'ready') break; await sleep(200); }
  if (await evaluate('document.title') !== 'ready') throw new Error('page never became ready');

  const capture = async f => {
    // canvas pages hand over their own pixels, which avoids headless screenshot tiling glitches
    if (process.env.CANVAS) return Buffer.from((await evaluate(`(async () => { await render(${f}); return document.querySelector('canvas').toDataURL('image/jpeg', 0.93); })()`)).split(',')[1], 'base64');
    await evaluate(`render(${f}); new Promise(r => { requestAnimationFrame(() => requestAnimationFrame(r)); setTimeout(r, 250); })`);
    return Buffer.from((await send('Page.captureScreenshot', { format: 'jpeg', quality: 93 })).data, 'base64');
  };

  const shot = async f => {
    for (let attempt = 1; ; attempt++) {
      try { return await capture(f); } catch (e) {
        if (attempt === 4) throw e;
        console.log(`frame ${f}: ${e.message}, retry ${attempt}`);
        await send('Page.bringToFront').catch(() => {});
      }
    }
  };

  if (stills) {
    for (const f of stills) fs.writeFileSync(path.join(process.env.STILLS || HERE, `still_${f}.jpg`), await shot(f));
    console.log('stills', stills.join(' '));
  } else {
    const out = process.env.OUT || path.join(HERE, 'video.mp4');
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', ...(process.env.NOAUDIO ? [] : ['-i', process.env.AUDIO || path.join(HERE, 'audio.wav')]),
      '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-color_range', 'tv', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
      '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((res, rej) => ff.on('close', c => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));
    const start = Date.now();
    for (let f = START; f < START + FRAMES; f++) {
      const jpg = await shot(f);
      if (!ff.stdin.write(jpg)) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 60 === 0) console.log(`frame ${f}/${FRAMES}`);
    }
    ff.stdin.end();
    await done;
    console.log(`done in ${((Date.now() - start) / 1000).toFixed(0)} s -> ${out}`);
  }
} finally {
  try { await send('Browser.close'); } catch { edge.kill(); }
}
process.exit(0);
