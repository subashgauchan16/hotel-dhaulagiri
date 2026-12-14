'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/** A section that rises gently into place the first time it is scrolled to. */
export function Reveal({ as: Tag = 'div', className = '', labelledBy, children }: { as?: 'div' | 'section'; className?: string; labelledBy?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }), { threshold: 0.08 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <Tag ref={ref as never} className={`rv ${className}`} aria-labelledby={labelledBy}>{children}</Tag>;
}
