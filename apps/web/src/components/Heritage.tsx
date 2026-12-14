/**
 * The woven Dhaka band as fabric, cut from the reference textile. `level` picks the primary band (header, hero,
 * footer, major transitions) or one of the three thin trims: `trim` for cards and forms, `trim-b` for menu
 * accents, `trim-c` for small dividers. Decorative, so hidden from screen readers.
 */
export function DhakaBand({ level = 'band', vertical = false, className = '' }: { level?: 'band' | 'trim' | 'trim-b' | 'trim-c'; vertical?: boolean; className?: string }) {
  const cls = level === 'band' ? '' : level === 'trim' ? ' trim' : ` trim ${level === 'trim-b' ? 'b' : 'c'}`;
  return <div className={`dhaka${cls}${vertical ? ' v' : ''} ${className}`} aria-hidden="true" />;
}
/** The signature woven diamond. */
export function Motif({ size, className = '' }: { size?: number; className?: string }) {
  return <span className={`motif ${className}`} aria-hidden="true" style={size ? { ['--ms' as string]: `${size}px` } : undefined} />;
}
/** A rule with the motif in it, to open or close a section. */
export function CulturalDivider({ align = 'center' }: { align?: 'center' | 'start' }) {
  return <div className={`divider${align === 'start' ? ' start' : ''}`} aria-hidden="true"><Motif /></div>;
}
/** The loading mark: the motif, turning slowly. */
export function Loader({ label = 'Loading' }: { label?: string }) {
  return <div className="loader" role="status"><Motif /><span>{label}</span></div>;
}
