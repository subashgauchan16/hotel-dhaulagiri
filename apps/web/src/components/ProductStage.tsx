'use client';
import { useRef } from 'react';
import { foodAssets, type MenuItem } from '@dhaulagiri/core';
import { iso, pic } from '@/lib/pic';
import '../app/food.css';

/**
 * Presents a dish. A dish with an isolated picture is shown as the plate itself on a quiet table, with its own
 * shadow; the rest are photographs. None of this is a 3D model. When a GLB exists (item.model), load a lazy React Three Fiber viewer here.
 */
export function ProductStage({ item, size = 'lg' }: { item: MenuItem; size?: 'sm' | 'lg' }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return; const r = el.getBoundingClientRect();
    el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 12}deg`);
    el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
  };
  const rest = () => { ref.current?.style.setProperty('--rx', '0deg'); ref.current?.style.setProperty('--ry', '0deg'); };
  const cut = iso(item.slug, size === 'sm' ? '(min-width: 900px) 300px, 90vw' : '(min-width: 900px) 600px, 96vw');
  if (cut) return (
    <div ref={ref} className={`stage stage-${size} stage-iso${cut.width < cut.height * 0.9 ? ' tall' : ''}`} onPointerMove={size === 'lg' ? move : undefined} onPointerLeave={size === 'lg' ? rest : undefined}>
      <span className="iso-shadow" />
      <img className="iso" {...cut} alt={foodAssets(item.slug)?.alt ?? `${item.name}: ${item.blurb}`} loading={size === 'lg' ? 'eager' : 'lazy'} fetchPriority={size === 'lg' ? 'high' : undefined} />
    </div>
  );
  return (
    <div ref={ref} className={`stage stage-${size}`} style={{ ['--accent' as string]: item.accent }} onPointerMove={move} onPointerLeave={rest}>
      {item.image
        ? <img className={item.cutout ? 'stage-cutout' : 'stage-photo'} {...pic(item.image, '(min-width: 900px) 420px, 100vw')} alt={`${item.name}: ${item.blurb}`} loading="lazy" />
        : <div className="stage-missing" role="img" aria-label={`No photo of ${item.name} yet`}><span>Photo needed</span><small>{item.name}</small></div>}
      <span className="stage-note">{item.image ? 'Photograph' : 'Placeholder'} · no 3D model yet</span>
    </div>
  );
}
