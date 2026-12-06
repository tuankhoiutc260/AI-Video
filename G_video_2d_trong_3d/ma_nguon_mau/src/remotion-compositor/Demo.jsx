import React from 'react';
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { SHOTS, VIDEO } from '../../config/scene.config.js';
import { Stage } from './Stage.jsx';
import { Phude } from './Phude.jsx';

// Babylon.js smoke/steam frames (pre-rendered with transparency, see scripts/render-smoke.mjs) laid over the 3D frames.
const Smoke = () => {
  const f = useCurrentFrame();
  return <Img src={staticFile(`smoke/f_${String(f).padStart(4, '0')}.png`)} style={{ position: 'absolute', inset: 0, width: VIDEO.width, height: VIDEO.height }} />;
};

// Grade: warm vignette, gentle fade in/out and a soft dip at every hard cut.
const Grade = () => {
  const f = useCurrentFrame();
  const cuts = SHOTS.slice(1).map((s) => s.from);
  const dip = Math.max(0, ...cuts.map((c) => 1 - Math.min(1, Math.abs(f - c) / 3)));
  const fade = interpolate(f, [0, 10, VIDEO.durationInFrames - 12, VIDEO.durationInFrames - 1], [1, 0, 0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(30,14,4,0.38) 100%)', mixBlendMode: 'multiply' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(255,196,120,0.06), rgba(40,60,90,0.05))', mixBlendMode: 'soft-light' }} />
      <AbsoluteFill style={{ background: '#140c06', opacity: Math.max(dip * 0.55, fade) }} />
    </>
  );
};

export const Demo = ({ quality, renderScale, smoke, captions }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    <Stage quality={quality} renderScale={renderScale} />
    {smoke ? <Smoke /> : null}
    <Grade />
    {captions ? <Phude /> : null}
  </AbsoluteFill>
);
