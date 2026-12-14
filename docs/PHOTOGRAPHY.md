# Photography: what to shoot and how pictures are replaced

Every picture slot on the website is listed in `packages/core/src/data/media.ts` and shown in the dashboard
under **Media library**. Each slot records the file, the words a screen reader hears, the focal point, the
shape the layout gives it, and what the real photograph should show.

## Replacing a picture today

1. Save the new photograph over the old file in `assets/media/` (same name), as a `.jpg`.
2. Run `python3 scripts/make-image-variants.py` (needs Pillow). It makes the small WebP copies phones receive.
3. If the subject sits somewhere else in the frame, change `focus` for that slot in `media.ts`
   (percent from the left, percent from the top). Crops follow it; no layout needs editing.
4. Change the slot's `status` to `owner-supplied`, and update `alt` if the picture shows something different.

Uploading from the dashboard is not built. It needs picture storage and staff sign-in first
(see `docs/BACKEND-INTEGRATION.md`). Storage keys must stay on the server, never in the website code.

## Shot list

| Slot | Shape (phone / desktop) | Smallest width | What to shoot |
|---|---|---|---|
| Front of the hotel (welcome page) | 9:16 / 16:9 | 2400 px | Dusk, signboard lit, door open. Keep the lower third calm: the headline sits there. Shoot wide enough to crop both tall and wide. |
| Thalis (veg, chicken, mutton) | 4:3 | 1800 px | Same plate, table, angle and light for all three so they sit together. Slightly above, warm side light. |
| Other dishes and drinks | 4:3 (bottles 3:4) | 1600 px | Same table and light as the thalis. |
| Rooms (single, twin, triple, five-bed) | 4:3, twin also 16:9 | 1800–2400 px | From the doorway in daylight, beds made. Show only what the room has. |
| Dining room and cabin | 3:4 and 3:2 | 1600 px | Empty and laid in evening light; and with guests, with their agreement. |
| Chiya | 1:1 / 4:3 | 1400 px | The cup the hotel really serves, steaming. |
| Dhaka cloth | repeating strip | 2000 px long | See below. |

General: natural warm light, no flash, no heavy filters, nothing staged that a guest would not find.
Landscape originals at the widths above give enough room for every crop.

## The Dhaka band

The woven band across the site (`dhaka-band.webp`, `dhaka-trim.webp`, `dhaka-motif.webp`) is cut from a
generated textile reference, joined so it repeats without a seam. It is **provisional**. Its motifs have not
been checked against real Nepali Dhaka and are not presented as historically authentic.

To replace it with the family's own cloth: lay a strip flat, light it evenly from both sides, photograph it
square-on at 2000 px or longer along the strip, and send it. The band, trim and motif are cut from that one
photograph and every page updates.
