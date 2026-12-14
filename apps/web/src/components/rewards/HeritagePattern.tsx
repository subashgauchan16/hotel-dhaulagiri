/** The woven band, as a horizontal rule or a vertical strip. Decorative, so hidden from screen readers. */
export function HeritageBand({ vertical = false, className = '' }: { vertical?: boolean; className?: string }) {
  return <div className={`hband${vertical ? ' v' : ''} ${className}`} aria-hidden="true" />;
}

/** A small separator: a rule, the woven diamond cut from the Dhaka reference, a rule. */
export function Ornament({ className = '' }: { className?: string }) {
  return <span className={`orn ${className}`} aria-hidden="true"><span className="motif" /></span>;
}
