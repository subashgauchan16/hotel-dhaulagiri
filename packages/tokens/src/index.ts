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

/**
 * Heritage palette for the Rewards experience: crimson, forest green, ivory and charcoal.
 * Used with the woven band below. The colours are a design choice; the product does not claim
 * that any of them stands for a clan, and no tier is tied to one.
 */
export const heritage = {
  crimson: '#992D35', crimsonDeep: '#7A2029',
  /** Deep forest green: membership, navigation and premium surfaces. */
  forest: '#163B2B', forestDeep: '#0F2A1F', forestSoft: '#2C5A44',
  /** Warm ivory: primary backgrounds. */
  ivory: '#F5EFE3',
  /** Natural parchment: secondary surfaces. */
  parchment: '#E9DFCD', ivoryDeep: '#E9DFCD',
  /** Traditional white: contrast and textile highlights. */
  white: '#F9F5EB', paper: '#F9F5EB',
  charcoal: '#222321', wovenBlack: '#171714', ink: '#3A3B38', mute: '#66655E',
  /** Muted earth: secondary natural accents. */
  earth: '#9A8065',
} as const;
export const heritageFont = {
  display: `"Fraunces", "Cormorant Garamond", Georgia, serif`,
  ui: `"Inter", "Manrope", "Helvetica Neue", Arial, sans-serif`,
  nepali: `"Noto Serif Devanagari", "Mukta", serif`,
} as const;
/** 8-point spacing scale. */
export const space8 = [0, 8, 16, 24, 32, 48, 64, 96] as const;
export const heritageShadow = {
  card: '0 1px 0 rgba(255,255,255,.35) inset, 0 28px 44px -24px rgba(34,35,33,.55), 0 6px 12px -6px rgba(34,35,33,.35)',
  lift: '0 18px 30px -20px rgba(34,35,33,.45)',
} as const;

const uri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

/**
 * A woven-style geometric band in crimson, green, ivory and charcoal: stepped diamonds between
 * striped borders. It is an original pattern in the manner of Himalayan weaving, not a copy of a
 * particular textile, flag or sacred symbol. `vertical` gives the same weave turned for card edges.
 */
/** The band's repeating tile, 40 by 28 units, as shapes. Shared by the web (CSS image) and the app (drawn with SVG). */
export const HERITAGE_TILE: { w: number; h: number; shapes: { d: string; fill: 'crimson' | 'forest' | 'ivory' | 'charcoal' }[] } = {
  w: 40, h: 28,
  shapes: [
    { d: 'M0 0h40v28H0z', fill: 'crimson' },
    { d: 'M0 0h40v2H0z M0 26h40v2H0z', fill: 'charcoal' }, { d: 'M0 2h40v1.6H0z M0 24.4h40v1.6H0z', fill: 'ivory' }, { d: 'M0 3.6h40v2H0z M0 22.4h40v2H0z', fill: 'forest' },
    { d: 'M20 7 L30 14 L20 21 L10 14 Z', fill: 'ivory' }, { d: 'M20 9.8 L26 14 L20 18.2 L14 14 Z', fill: 'forest' }, { d: 'M20 12.2 L22.6 14 L20 15.8 L17.4 14 Z', fill: 'ivory' },
    { d: 'M0 9.5 L6.5 14 L0 18.5 Z M40 9.5 L33.5 14 L40 18.5 Z', fill: 'charcoal' }, { d: 'M0 12 L2.9 14 L0 16 Z M40 12 L37.1 14 L40 16 Z', fill: 'ivory' },
    { d: 'M9 7.2h2v2H9z M29 7.2h2v2h-2z M9 18.8h2v2H9z M29 18.8h2v2h-2z', fill: 'ivory' },
  ],
};
export function heritageBand(vertical = false): string {
  const { w, h, shapes } = HERITAGE_TILE;
  const body = shapes.map(sh => `<path d="${sh.d}" fill="${heritage[sh.fill]}"/>`).join('');
  return uri(vertical
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="${h}" height="${w}" viewBox="0 0 ${h} ${w}"><g transform="matrix(0 1 1 0 0 0)">${body}</g></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`);
}
/** Fine paper grain, tiled. */
export const paperGrain = uri(`<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter><rect width="220" height="220" filter="url(#n)" opacity=".5"/></svg>`);
/**
 * The woven Dhaka band as photographic fabric, in three levels. Files live in assets/media.
 * They are cut from a generated reference and are PROVISIONAL until a real Dhaka cloth is photographed;
 * replacing these files (same names, seamless left-to-right) changes the band everywhere.
 */
export const dhaka = {
  /** Primary heritage band: the large strip of the reference. Header accent, hero divider, footer, major section transitions. */
  band: 'dhaka-band.webp', bandVertical: 'dhaka-band-v.webp', bandRatio: 412 / 288,
  /** Secondary trims: the three thin strips of the reference. Membership card, forms, menu accents, small dividers. */
  trim: 'dhaka-trim.webp', trimVertical: 'dhaka-trim-v.webp', trimRatio: 440 / 123,
  trimB: 'dhaka-trim-b.webp', trimBRatio: 518 / 94,
  trimC: 'dhaka-trim-c.webp', trimCRatio: 564 / 100,
  /** Micro motif: the compact diamond between the stars of the large strip. Headings, separators, loading. */
  motif: 'dhaka-motif.webp',
  /** All cut by scripts/cut-dhaka.py from assets/source/dhaka-reference.png: an approved prototype, not an authenticated historical cloth. */
  source: 'assets/source/dhaka-reference.png',
} as const;

/**
 * The Thakali flag as supplied by the family: four equal horizontal bands, top to bottom, 16:9.
 * These colours belong to the flag only. They are never used for membership tiers, status or general interface colour.
 */
export const thakaliFlag = {
  ratio: [16, 9] as const,
  bands: [
    { name: 'Red', nameNe: 'रातो', color: '#CB0F29' },
    { name: 'Green', nameNe: 'हरियो', color: '#0C8617' },
    { name: 'White', nameNe: 'सेतो', color: '#FFFFFF' },
    { name: 'Black', nameNe: 'कालो', color: '#121212' },
  ],
} as const;

/** Scoped CSS custom properties for the heritage design system. */
export const heritageVars = `${Object.entries(heritage).map(([k, v]) => `--h-${k}:${v}`).join(';')};--hf-display:${heritageFont.display};--hf-ui:${heritageFont.ui};--hf-nepali:${heritageFont.nepali};--h-band:${heritageBand()};--h-band-v:${heritageBand(true)};--h-grain:${paperGrain};--h-shadow-card:${heritageShadow.card};--h-shadow-lift:${heritageShadow.lift};--h-ease:${motion.easeOut};--h-fast:${motion.durationMs.fast}ms;--h-base:${motion.durationMs.base}ms;--h-slow:${motion.durationMs.slow}ms`;
