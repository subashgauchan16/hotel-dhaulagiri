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
