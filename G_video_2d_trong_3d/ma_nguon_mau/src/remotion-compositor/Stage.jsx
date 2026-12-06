import React, { useLayoutEffect, useRef } from 'react';
import { delayRender, continueRender, cancelRender, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Engine } from '../three-engine/index.js';

// One engine per page. Remotion renders frame after frame in the same tab, so the 3D world is built once.
const cache = { engine: null, promise: null, key: '' };
const getEngine = (canvas, quality, renderScale) => {
  const key = `${quality}:${renderScale}`;
  if (!cache.promise || cache.key !== key) {
    cache.key = key;
    const base = staticFile('x').replace(/x$/, '');
    const eng = new Engine({ canvas, quality, renderScale, base });
    cache.promise = eng.init().then(() => eng);
  }
  return cache.promise;
};

export const Stage = ({ quality, renderScale }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const ref = useRef(null);
  useLayoutEffect(() => {
    const h = delayRender(`3D frame ${frame}`, { timeoutInMilliseconds: 600000 });
    getEngine(ref.current, quality, renderScale)
      .then((eng) => { eng.renderFrame(frame); continueRender(h); })
      .catch((e) => { console.error(e); cancelRender(e); });
  }, [frame, quality, renderScale]);
  return <canvas ref={ref} width={Math.round(width * renderScale)} height={Math.round(height * renderScale)} style={{ width, height, display: 'block' }} />;
};
