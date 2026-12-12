/**
 * Hotel Dhaulagiri design tokens. One source for the website, dashboard and mobile app.
 * Palette: oxblood and burgundy (the dining room), warm ivory (rice, lamp light),
 * muted gold (brass lamps, coin necklaces), charcoal and earth (stone, timber).
 */
export const color = {
  oxblood: '#3b0d13',
  oxbloodDeep: '#170608',
  burgundy: '#5c1620',
  ivory: '#f1e8d8',
  ivoryDim: '#d9cdb8',
  gold: '#c9a561',
  goldDeep: '#8f6f33',
  rose: '#e39480',
  charcoal: '#21120f',
  earth: '#6b4a34',
  stone: '#8a8178',
  leaf: '#2f7a45',
  amber: '#b9661c',
  danger: '#a3232b',
  white: '#ffffff',
} as const;

export const font = {
  display: 'Instrument Serif',
  label: 'Barlow Condensed',
  body: 'Barlow',
  nepali: 'Mukta',
} as const;

export const fontStack = {
  display: `"${font.display}", "Cormorant Garamond", Georgia, serif`,
  label: `"${font.label}", "Arial Narrow", Arial, sans-serif`,
  body: `"${font.body}", "Helvetica Neue", Arial, sans-serif`,
  nepali: `"${font.nepali}", "Noto Sans Devanagari", sans-serif`,
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 40, xxxl: 64 } as const;
export const radius = { sm: 6, md: 10, lg: 14, pill: 999 } as const;

/** One motion language: the same spring feel on web (CSS) and mobile (Animated.spring). */
export const motion = {
  spring: { tension: 170, friction: 22 },
  springSoft: { tension: 110, friction: 20 },
  easeOut: 'cubic-bezier(.2,.7,.2,1)',
  durationMs: { fast: 200, base: 450, slow: 800 },
} as const;

/** CSS custom properties for the web apps, generated from the tokens above. */
export const cssVars = `:root{${Object.entries(color).map(([k, v]) => `--c-${k}:${v}`).join(';')};--f-display:${fontStack.display};--f-label:${fontStack.label};--f-body:${fontStack.body};--f-nepali:${fontStack.nepali};--ease:${motion.easeOut}}`;

/**
 * A Dhaka-textile-inspired band: stepped diamonds, drawn as an SVG tile.
 * Use it for borders and dividers only, never as a full background.
 */
export function dhakaTile(a: string = color.gold, b: string = color.rose): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="16" viewBox="0 0 48 16"><g fill="none" stroke="${a}" stroke-width="1.2"><path d="M12 1 L23 8 L12 15 L1 8 Z"/><path d="M36 1 L47 8 L36 15 L25 8 Z"/></g><path d="M12 5 L16.5 8 L12 11 L7.5 8 Z" fill="${b}"/><path d="M36 5 L40.5 8 L36 11 L31.5 8 Z" fill="${a}"/><path d="M24 6 l2 2 -2 2 -2 -2z M0 6 l2 2 -2 2z M48 6 l-2 2 2 2z" fill="${b}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
