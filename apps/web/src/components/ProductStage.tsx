'use client';
import { useRef } from 'react';
import type { MenuItem } from '@dhaulagiri/core';
import { pic } from '@/lib/pic';

/**
 * Presents a dish. Today every dish is a photograph that floats and leans with the pointer.
 * It is NOT a 3D model. When a GLB exists (item.model), load a lazy React Three Fiber viewer here.
 */
export function ProductStage({ item, size = 'lg' }: { item: MenuItem; size?: 'sm' | 'lg' }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return; const r = el.getBoundingClientRect();
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
  };
  const rest = () => { ref.current?.style.setProperty('--rx', '0deg'); ref.current?.style.setProperty('--ry', '0deg'); };
  return (
    <div ref={ref} className={`stage stage-${size}`} style={{ ['--accent' as string]: item.accent }} onPointerMove={move} onPointerLeave={rest}>
      {item.image
        ? <img className={item.cutout ? 'stage-cutout' : 'stage-photo'} {...pic(item.image, '(min-width: 900px) 420px, 100vw')} alt={`${item.name}: ${item.blurb}`} loading="lazy" />
        : <div className="stage-missing" role="img" aria-label={`No photo of ${item.name} yet`}><span>Photo needed</span><small>{item.name}</small></div>}
      <span className="stage-note">{item.image ? 'Photograph' : 'Placeholder'} · no 3D model yet</span>
    </div>
  );
}
