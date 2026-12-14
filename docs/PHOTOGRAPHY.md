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

## The Dhaka band, trims and motif

All woven pieces are cut from one picture, `assets/source/dhaka-reference.png` (the approved prototype sheet),
by `scripts/cut-dhaka.py`. Nothing is drawn: the script finds where each strip repeats, cuts whole repeats and
blends a few pixels at the join so the cloth tiles without a seam. It never stretches the cloth.

| File | Cut from | Used for |
|---|---|---|
| `dhaka-band.webp` | the large strip | header accent, hero divider, footer, the opening edge of the story section |
| `dhaka-trim.webp` | thin strip 1 (stars and diamonds) | membership card, booking and form panels |
| `dhaka-trim-b.webp` | thin strip 2 (stepped chevrons) | menu section accents, menu book cover |
| `dhaka-trim-c.webp` | thin strip 3 (eight-point stars) | small content dividers |
| `dhaka-motif.webp` | the compact diamond in the large strip | section marks, separators, loading |

The sheet is a **design-direction prototype**, not an authenticated historical cloth, and the site does not
claim otherwise.

To move to the family's own cloth: lay a strip flat, light it evenly from both sides, photograph it square-on
(2000 px or longer along the strip), save it as `assets/source/dhaka-reference.png`, update the strip
positions at the top of `scripts/cut-dhaka.py`, and run it. File names stay the same, so no page changes.

## The Thakali flag

The flag is not a picture file. It is drawn by the `ThakaliFlag` component from `thakaliFlag` in
`packages/tokens`: four equal horizontal bands, red, green, white, black from the top, 16 wide by 9 tall,
colours measured from the image the family supplied. Rules kept in code and in use:

- The order, proportions and colours are never changed, and nothing is added to it.
- A hairline around it is a mount so the white and black bands show on any background; it is not part of the flag.
- Its colours are not used for membership tiers, status or general interface colour.
- The site states no meanings for the colours. If the family wants them told, they supply the words.
