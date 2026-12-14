import { thakaliFlag } from '@dhaulagiri/tokens';

const LABEL = 'The Thakali flag: four level bands of equal height. From the top: red, green, white, black.';

/**
 * The Thakali flag, drawn exactly as supplied by the family: four equal horizontal bands, red, green, white
 * and black from top to bottom, 16 wide by 9 tall. Nothing is added to it and its colours are its own, not the
 * site palette. It stands for cultural identity; the woven Dhaka band is the separate, decorative asset.
 *
 * Size it with `width` (pixels) or with CSS on `className`; the height always follows the 16:9 shape.
 * `decorative` hides it from screen readers where the flag is already named nearby.
 */
export function ThakaliFlag({ width, className = '', decorative = false }: { width?: number; className?: string; decorative?: boolean }) {
  const h = 9 / thakaliFlag.bands.length;
  return (
    <svg className={`tflag ${className}`} viewBox="0 0 16 9" preserveAspectRatio="xMidYMid meet" shapeRendering="crispEdges" style={width ? { width } : undefined}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': LABEL })} focusable="false">
      {thakaliFlag.bands.map((b, i) => <rect key={b.name} x="0" y={i * h} width="16" height={h} fill={b.color} />)}
    </svg>
  );
}

/**
 * A fine four-colour rule in the flag's order (red, green, white, black, top to bottom). A quiet signature,
 * not the flag itself, so it is always decorative.
 */
export function FlagRule({ className = '' }: { className?: string }) {
  return <span className={`tflag-rule ${className}`} aria-hidden="true" />;
}
