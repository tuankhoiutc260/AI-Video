// FFmpeg: frame sequence + ambience -> H.264 / yuv420p / AAC MP4.   node scripts/encode.mjs [--frames render/frames] [--out output/DEMO_10S.mp4]
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { ROOT, arg } from './common.mjs';
import { VIDEO, PATHS } from '../config/scene.config.js';

export function encode(framesDir = arg('frames', PATHS.frames), out = arg('out', PATHS.output)) {
  const dir = path.resolve(ROOT, framesDir), output = path.resolve(ROOT, out);
  const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
  if (files.length !== VIDEO.durationInFrames) throw new Error(`expected ${VIDEO.durationInFrames} frames in ${dir}, found ${files.length}`);
  const m = files[0].match(/^(.*?)(\d+)\.(jpe?g|png)$/i);
  const pattern = path.join(dir, `${m[1]}%0${m[2].length}d.${m[3]}`);
  const start = Number(m[2]);
  const audio = path.resolve(ROOT, PATHS.audio), hasAudio = fs.existsSync(audio);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  const args = ['-y', '-loglevel', 'error', '-framerate', String(VIDEO.fps), '-start_number', String(start), '-i', pattern];
  if (hasAudio) args.push('-i', audio);
  args.push('-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-r', String(VIDEO.fps), '-vf', `scale=${VIDEO.width}:${VIDEO.height}:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p`);
  if (hasAudio) args.push('-c:a', 'aac', '-b:a', '160k', '-shortest');
  args.push('-movflags', '+faststart', output);
  const r = spawnSync('ffmpeg', args, { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('ffmpeg failed');
  console.log(`[encode] wrote ${output}`);
  return output;
}
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(ROOT, 'scripts/encode.mjs')) encode();
