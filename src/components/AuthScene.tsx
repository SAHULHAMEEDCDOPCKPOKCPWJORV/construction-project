'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import IsoScene, { type SceneData } from './IsoScene';
/** Three towers, shortest at the back, which leaves the top left free for the words. */
const TOWERS = [4, 7, 11];
/** The sign-in picture. The towers rise to `level` (0 to 1), so filling in the form builds the site. */
export default function AuthScene({ level, className = '' }: { level: number; className?: string }) {
  const [now, setNow] = useState(0), at = useRef(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) { at.current = level; setNow(level); return; }
    const from = at.current, t0 = performance.now(), ms = 500 + Math.abs(level - from) * 2600; let id = 0;
    const step = (t: number) => { const k = Math.min(1, Math.max(0, (t - t0) / ms)); at.current = from + (level - from) * (1 - (1 - k) ** 3); setNow(at.current); if (k < 1) id = requestAnimationFrame(step); };
    id = requestAnimationFrame(step); return () => cancelAnimationFrame(id);
  }, [level]);
  // Quarter floors are fine enough for the eye and spare most of the redraws. The last floor stays open, so the cranes stay up.
  const key = TOWERS.map(n => Math.round(now * n * 4) / 4).join(), data = useMemo<SceneData>(() => ({ kind: 'building', groups: key.split(',').map((v, t) => ({ units: Array.from({ length: TOWERS[t] }, (_, i) => ({ p: Math.max(0, Math.min(i === TOWERS[t] - 1 ? 99 : 100, (+v - i) * 100)) })) })) }), [key]);
  return <IsoScene data={data} className={className} ghost="#5f7fb8" label="Three towers under construction" />;
}
