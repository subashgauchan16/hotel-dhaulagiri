/** The woven Dhaka band as fabric. `level` picks the primary band or the thinner trim. Decorative. */
export function DhakaBand({ level = 'band', vertical = false, className = '' }: { level?: 'band' | 'trim'; vertical?: boolean; className?: string }) {
  return <div className={`dhaka${level === 'trim' ? ' trim' : ''}${vertical ? ' v' : ''} ${className}`} aria-hidden="true" />;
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
