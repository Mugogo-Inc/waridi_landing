'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './HeroScene.module.css';
import { createHeroScene, type HeroSceneApi } from './heroScene';

type Props = {
  /** Path to the transparent logo-rose PNG (served from /public). */
  roseSrc?: string;
  /** Show the Calm / Coastal / Gust / Pause pill. Set false in production if not wanted. */
  showControls?: boolean;
  className?: string;
};

const WINDS = [
  { label: 'Calm breeze', v: 0.6 },
  { label: 'Coastal wind', v: 1 },
  { label: 'Ocean gust', v: 2 },
];

export default function HeroScene({ roseSrc = '/images/waridi-rose.png', showControls = true, className = '' }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const apiRef = useRef<HeroSceneApi | null>(null);
  const [wind, setWind] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!rootRef.current || !canvasRef.current) return;
    apiRef.current = createHeroScene(rootRef.current, canvasRef.current, { roseSrc });
    return () => { apiRef.current?.destroy(); apiRef.current = null; };
  }, [roseSrc]);

  return (
    <div ref={rootRef} className={`${styles.root} ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
      {showControls && (
        <div className={styles.controls}>
          {WINDS.map((w) => (
            <button key={w.v} type="button" className={wind === w.v ? styles.on : ''}
              onClick={() => { setWind(w.v); apiRef.current?.setWind(w.v); }}>{w.label}</button>
          ))}
          <button type="button" onClick={() => { const p = !paused; setPaused(p); apiRef.current?.setPaused(p); }}>
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      )}
    </div>
  );
}
