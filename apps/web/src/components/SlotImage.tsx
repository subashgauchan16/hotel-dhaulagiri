import { mediaSlot } from '@dhaulagiri/core';
import { pic } from '@/lib/pic';

/**
 * A picture from the media list. The alt text and focal point come from the slot, so replacing the file
 * (or, later, uploading a new one from the dashboard) never breaks a layout: the crop follows the focal point.
 */
export function SlotImage({ slot, className, eager = false, decorative = false, sizes = '100vw' }: { slot: string; sizes?: string; className?: string; eager?: boolean; decorative?: boolean }) {
  const m = mediaSlot(slot);
  return <img className={className} {...pic(m.file, sizes)} alt={decorative ? '' : m.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" style={{ ['--focus' as string]: `${m.focus[0]}% ${m.focus[1]}%`, objectPosition: `${m.focus[0]}% ${m.focus[1]}%` }} />;
}
