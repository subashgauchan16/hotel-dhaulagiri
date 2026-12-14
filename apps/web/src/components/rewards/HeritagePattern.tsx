/** The woven band, as a horizontal rule or a vertical strip. Decorative, so hidden from screen readers. */
export function HeritageBand({ vertical = false, className = '' }: { vertical?: boolean; className?: string }) {
  return <div className={`hband${vertical ? ' v' : ''} ${className}`} aria-hidden="true" />;
}

/** A small separator: a rule, three woven diamonds, a rule. */
export function Ornament({ className = '' }: { className?: string }) {
  return (
    <svg className={`orn ${className}`} viewBox="0 0 120 14" width="120" height="14" aria-hidden="true" focusable="false">
      <path d="M0 7h40M80 7h40" stroke="currentColor" strokeWidth="1" opacity=".45" />
      <path d="M60 1l6 6-6 6-6-6z" fill="var(--h-crimson)" /><path d="M60 4.4l2.6 2.6-2.6 2.6-2.6-2.6z" fill="var(--h-ivory)" />
      <path d="M49 3.5l3.5 3.5-3.5 3.5-3.5-3.5zM71 3.5l3.5 3.5-3.5 3.5-3.5-3.5z" fill="var(--h-forest)" />
    </svg>
  );
}
