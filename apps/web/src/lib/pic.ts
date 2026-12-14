import manifest from './pic-manifest.json';

const M = manifest as Record<string, { widths: number[]; w: number; h: number }>;

/**
 * Props for an <img> of a picture in assets/media. Phones get a small WebP copy, laptops a larger one;
 * the original file stays as the fallback. `sizes` says how wide the picture is drawn.
 * Copies are made by scripts/make-image-variants.py.
 */
export function pic(file: string | null | undefined, sizes = '100vw'): { src: string; srcSet?: string; sizes?: string } {
  if (!file) return { src: '' };
  const m = M[file];
  if (!m) return { src: `/media/${file}` };
  const base = file.replace(/\.\w+$/, '');
  return { src: `/media/${file}`, srcSet: m.widths.map(w => `/media/w/${base}-${w}.webp ${w}w`).join(', '), sizes };
}

import food from './food-manifest.json';

const F = food as Record<string, { widths: number[]; w: number; h: number }>;

/**
 * Props for an <img> of an isolated food picture (transparent background) by menu slug, or null when the item
 * has none yet. Copies are made by scripts/make-food-assets.py from the masters in assets/source/food.
 * Width and height are the picture's own, so the browser holds its space before it loads.
 */
export function iso(slug: string, sizes = '100vw'): { src: string; srcSet: string; sizes: string; width: number; height: number } | null {
  const m = F[slug];
  if (!m) return null;
  const mid = m.widths.includes(800) ? 800 : m.widths[m.widths.length - 1];
  return { src: `/media/food/${slug}-${mid}.webp`, srcSet: m.widths.map(w => `/media/food/${slug}-${w}.webp ${w}w`).join(', '), sizes, width: m.w, height: m.h };
}
