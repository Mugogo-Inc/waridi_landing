'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './HeroVideo.module.css';

/** Phones / portrait screens get the 9:16 clip, everything else the 16:9 clip. */
const MOBILE_QUERY = '(orientation: portrait), (max-width: 760px)';

const SRC = {
  desktop: { video: '/videos/hero-desktop.mp4', poster: '/images/hero-desktop-poster.jpg' },
  mobile: { video: '/videos/hero-mobile.mp4', poster: '/images/hero-mobile-poster.jpg' },
} as const;

type Mode = keyof typeof SRC;

export default function HeroVideo({ className = '' }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<Mode | null>(null);
  const [canPlay, setCanPlay] = useState(false);

  // Pick the clip on the client (poster is shown meanwhile, so no layout shift / hydration mismatch)
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const update = () => setMode(mq.matches ? 'mobile' : 'desktop');
    update();
    mq.addEventListener('change', update);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    // Client-only media query read; the poster renders on the first paint, so there is no flash.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCanPlay(!reduce && !saveData); // otherwise: poster image only
    return () => mq.removeEventListener('change', update);
  }, []);

  // Play only while the hero is visible and the tab is active (saves battery/data)
  useEffect(() => {
    const v = videoRef.current;
    const el = rootRef.current;
    if (!v || !el) return;
    v.muted = true; // React doesn't reliably set the muted attribute; autoplay needs it
    const play = () => v.play().catch(() => {});
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : v.pause()));
    io.observe(el);
    const onVis = () => (document.hidden ? v.pause() : play());
    document.addEventListener('visibilitychange', onVis);
    play();
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, [mode, canPlay]);

  return (
    <div ref={rootRef} className={`${styles.root} ${className}`} aria-hidden="true">
      <div className={styles.back} />
      <picture>
        <source media={MOBILE_QUERY} srcSet={SRC.mobile.poster} />
        {/* plain <img> on purpose: do not run the poster through next/image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.poster} src={SRC.desktop.poster} alt="" fetchPriority="high" />
      </picture>
      {mode && canPlay && (
        <video
          key={mode}
          ref={videoRef}
          className={styles.video}
          src={SRC[mode].video}
          poster={SRC[mode].poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      )}
    </div>
  );
}
