// Script -> timeline compiler (pure function, no DOM): sentences with emotion + shot NAME -> frames, camera shots,
// expression keyframes and caption groups. Shot names are looked up in config/canh.js, so scripts never hold coordinates.
import { SCENES } from '../../config/canh.js';

const median = (a) => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const clone = (o) => JSON.parse(JSON.stringify(o));

// Caption grouping (style evidence in C12): 1-2 words per group, long words alone, short words paired.
export function groupWords(words, longLen = 7, maxChars = 11) {
  const out = []; let i = 0;
  while (i < words.length) {
    const w = words[i], n = words[i + 1];
    const bare = (x) => x.replace(/[^\p{L}\p{N}]/gu, '');
    if (n && bare(w).length < longLen && bare(n).length < longLen && w.length + n.length + 1 <= maxChars) { out.push([i, i + 1]); i += 2; }
    else { out.push([i]); i += 1; }
  }
  return out;
}

export function compile(script, fps = 30) {
  const scene = SCENES[script.scene]; if (!scene) throw new Error(`unknown scene "${script.scene}" (have: ${Object.keys(SCENES).join(', ')})`);
  const secPerWord = script.secPerWord ?? 0.28, pause = script.pause ?? 0.25, lead = script.lead ?? 0.4, tail = script.tail ?? 0.8, maxHold = script.maxHold ?? 0.55;
  const warnings = [], sentences = [], captions = [];
  let t = lead;
  for (const [si, s] of script.sentences.entries()) {
    const words = s.text.trim().split(/\s+/);
    const weights = words.map((w) => w.replace(/[^\p{L}\p{N}]/gu, '').length + 2);
    const total = words.length * secPerWord * (s.speed ? 1 / s.speed : 1), wsum = weights.reduce((a, b) => a + b, 0);
    let acc = t; const ws = weights.map((w) => { const a = acc; acc += (w / wsum) * total; return [a, acc]; });
    const groups = groupWords(words);
    groups.forEach((g, gi) => {
      const a = ws[g[0]][0], b = ws[g[g.length - 1]][1], nextA = groups[gi + 1] ? ws[groups[gi + 1][0]][0] : b + Math.min(maxHold, pause);
      captions.push({ text: g.map((k) => words[k]).join(' '), from: Math.round(a * fps), to: Math.max(Math.round(a * fps) + 1, Math.round(Math.min(nextA, b + maxHold) * fps) - 1), sentence: si });
    });
    sentences.push({ text: s.text, emotion: s.emotion || 'neutral', shot: s.shot || 'wide', from: Math.round(t * fps), to: Math.round((t + total) * fps) });
    t += total + pause;
  }
  const totalFrames = Math.round((t - pause + tail) * fps);
  // shots: boundaries at sentence starts; consecutive sentences with the same shot share one move
  const shots = [];
  sentences.forEach((s, i) => {
    const last = shots[shots.length - 1];
    if (last && last.name === s.shot) return;
    shots.push({ name: s.shot, from: i === 0 ? 0 : s.from });
  });
  shots.forEach((s, i) => { s.to = i + 1 < shots.length ? shots[i + 1].from - 1 : totalFrames - 1; });
  const shotList = shots.map((s, i) => {
    const p = scene.shots[s.name]; if (!p) throw new Error(`scene ${script.scene} has no shot "${s.name}" (have: ${Object.keys(scene.shots).join(', ')})`);
    if (s.to - s.from < 24) warnings.push(`shot ${s.name} #${i} is only ${s.to - s.from + 1} frames long`);
    return { id: `${i + 1}_${s.name}`, from: s.from, to: s.to, ...clone(p) };
  });
  const expression = [];
  sentences.forEach((s, i) => {
    const last = expression[expression.length - 1];
    if (last && last.id === s.emotion) return;
    expression.push({ id: s.emotion, from: i === 0 ? 0 : s.from });
  });
  expression.forEach((e, i) => { e.to = i + 1 < expression.length ? expression[i + 1].from - 1 : totalFrames - 1; });
  const holds = captions.map((c) => (c.to - c.from + 1) / fps), wordsPerGroup = script.sentences.reduce((a, s) => a + s.text.trim().split(/\s+/).length, 0) / captions.length;
  const stats = { seconds: +(totalFrames / fps).toFixed(2), frames: totalFrames, captionGroups: captions.length, wordsPerGroup: +wordsPerGroup.toFixed(2), groupsPerSecond: +(captions.length / (totalFrames / fps)).toFixed(2), medianHoldSeconds: +median(holds).toFixed(2) };
  if (stats.medianHoldSeconds < 0.3 || stats.medianHoldSeconds > 0.45) warnings.push(`median caption hold ${stats.medianHoldSeconds}s is outside 0.30-0.45s: change secPerWord`);
  return { scene: script.scene, fps, totalFrames, loco: scene.loco, character: scene.character, smoke: scene.smoke, noTrees: scene.noTrees, shots: shotList, expression, captions, sentences, stats, warnings };
}
