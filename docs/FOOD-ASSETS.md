# Food presentation: what was built, what the pictures are, what is still to do

Branch `heritage-redesign`. Restore point before this work: branch `checkpoint/pre-food-showcase`.
Not deployed. `main` is untouched.

## Where this stands

Phase 1 (approved by the owner on 14 December 2026): the chicken thali benchmark, with mutton and veg.
Phase 2 (this update): the same system applied to chicken chilli, chiya and the bottled drinks, plus the items
and prices the owner added: fried chicken 280, french fries 290, ramen noodles 180, sadheko bhatmas 150, cola /
Fanta / Sprite 80 a bottle, local raksi 110 a glass and 200 a bottle. Chicken chilli is confirmed at 350.

## What is on the site

- **Thali showcase** (`ThaliStage`, in `FoodStage.tsx`) at the top of `/menu` and on `/`: the dish in the middle,
  its neighbours waiting at the sides, a large word behind, a separate shadow, faint steam, a light over the table
  tinted by the dish, previous/next, a picker, drag with a mouse, swipe on phones, arrow keys on a keyboard.
- **Drinks showcase** (`DrinkStage`) on `/menu`: chiya first, then raksi by the glass and the bottle, the two
  beers, and the three soft drinks. Each stands at its own height on the same table.
- **Moving along the row**: choosing another dish slides the whole row, so the next one comes to the middle and
  grows as the last is drawn aside. Nothing spins or bounces. This follows the reference video's row of plates,
  without its colours, lettering style or floating ingredients.
- **Build your thali**: the yellow ring is gone; the chosen thali is the plate itself; extras are set down beside
  it as labelled chips. Prices, limits and the order note are unchanged.
- **Menu cards and dish pages** use the cut-out pictures on a quiet table with their own shadow.
- **Welcome page rail** shows the plates and drinks; the thalis have the stage above it.

## What it is technically

Photographic 2.5D: flat cut-out pictures moved with CSS transforms and perspective, a separate shadow layer,
a light that follows the pointer inside the plate's outline, and CSS steam. It is **not** a 3D model and the
plate does not turn. No 3D engine, no WebGL, no video and no animation library were added.
With reduced motion switched on, the plate simply sits on the table and changes without movement.

## Asset inventory

| Menu item | Price (NPR) | Source | Isolated | In a showcase | Status |
|---|---|---|---|---|---|
| Chicken Thakali Thali | 450 | `thali-chicken.jpg` | yes | thali | Provisional: made from the existing picture |
| Mutton Thakali Thali | 550 | `thali-mutton.jpg` | yes | thali | Provisional: made from the existing picture |
| Veg Thakali Thali | 300 | `thali-veg.jpg` | yes | thali | Provisional: made from the existing picture |
| Chicken Chilli | 350 | `chilli.jpg` | yes | no | Provisional: made from the existing picture |
| Fried Chicken | 280 | none | yes | no | Provisional: generated from a description |
| French Fries | 290 | none | yes | no | Provisional: generated from a description |
| Ramen Noodles (meat and egg 180, meat 140, egg 120) | see left | none | one shared picture | no | Provisional: generated; shows neither meat nor egg |
| Sadheko Bhatmas | 150 | none | yes | no | Provisional: generated from a description |
| Momo (chicken 120, veg 110) | see left | none | one shared picture | no | Provisional: generated from a description |
| Chiya | 50 (sample) | `chiya.jpg` (AI, made earlier) | yes | drinks | Provisional: made from the existing picture |
| Local Raksi, glass | 110 | none | yes | drinks | Provisional: generated from a description |
| Local Raksi, bottle | 200 | none | yes | drinks | Provisional: generated from a description |
| Gorkha Strong | 550 (sample) | `gorkha.webp` | existing cut-out | drinks | As supplied; label untouched; low resolution |
| Tuborg | 500 (sample) | `tuborg.webp` | existing cut-out | drinks | As supplied; label untouched; low resolution |
| Cola | 80 | none | yes | drinks | Provisional: generated, shown as a plain unlabelled bottle |
| Fanta | 80 | none | yes | drinks | Provisional: generated, shown as a plain unlabelled bottle |
| Sprite | 80 | none | yes | drinks | Provisional: generated, shown as a plain unlabelled bottle |

Masters: `assets/source/food/<slug>.webp`. Web copies at up to 200 / 400 / 800 / 1400 px:
`assets/media/food/<slug>-<width>.webp`, made by `scripts/make-food-assets.py`.

## Record of generated and provisional pictures

- **Made from existing pictures** (thalis, chicken chilli, chiya): an AI image editor was told to keep the dish
  and its arrangement, remove everything outside it, and rebuild any rim the original frame cut off. Small
  details may differ from the source. The veg thali's edge is slightly rougher than the others.
- **Generated from a written description** (fried chicken, fries, ramen, sadheko bhatmas, raksi glass and bottle,
  the three soft drinks): there is no source photograph. The vessel, plating and portion are guesses and may not
  match what the hotel serves.
- **Soft drinks** are shown as plain unlabelled glass bottles on purpose: brand labels and bottle shapes were not
  generated. A photograph of the real bottles should replace them.
- **Beer bottles** are the cut-outs already in the project, used as they are so their labels stay exactly as
  supplied. Only the white disc they stood on was removed.
- **Descriptions** of the new items (for example "Roasted soybeans tossed with onion, chilli and spices") are plain
  placeholders written for the site, not the kitchen's own words. Ramen is marked "ask our staff" for meat and egg.
- "Sadheko bhatta" was entered as **Sadheko Bhatmas** (spiced roasted soybeans). Change the name if the family
  writes it differently.
- Momo: one generated picture is used for both veg and chicken.
- Every generated picture is marked `provisional-generated` in `packages/core/src/data/food-assets.ts` and in the
  dashboard's Media library.

## Replacing a picture with a real photograph

1. Photograph the plate from the same three-quarter angle on a plain surface.
2. Remove the background in any editor and save it over `assets/source/food/<slug>.webp` (or `.png`).
3. Run `python3 scripts/make-food-assets.py`.
4. In `food-assets.ts`, set `approval` to `owner-supplied` or `approved`, and update `alt` if needed.

No layout or animation code changes. Fields are also ready for a depth map, a short film and a 3D model per
item; all are empty today.

## Still needed on the administrative side

- Picture storage and staff sign-in. Until both exist the dashboard's Media library is read-only and says so.
- An upload path that makes the cut-out and the sized copies on the server (today a script does it).
- Approval workflow: who may mark a picture approved.

## Performance (local production build, phone 390 px, 1.6 Mbps / 150 ms / 4× slower CPU, single runs)

| Page | Largest picture shown: before food work → now | Layout shift: before → now | Download: before → now |
|---|---|---|---|
| `/` | 2.0 s → 2.0 s | 0.016 → 0.016 | 1,189 KB → 1,232 KB |
| `/menu` | 3.5 s → 3.8 s | 0.053 → 0.020 | 960 KB → 1,185 KB |
| `/build` | 3.3 s → 3.5 s | 0.000 → 0.004 | 698 KB → 699 KB |
| `/menu/chicken-thali` | not measured before → 3.1 s | – → 0.024 | – → 648 KB |

`/menu` is about 0.3 s slower to its first large picture and about 225 KB heavier before any scrolling: the
cut-out plate is larger than the photograph it replaces, and the neighbouring plates are fetched after the page has
loaded so that switching is instant. The drinks showcase and the full menu load their pictures as they are
scrolled to. Not measured: real phones, the deployed site, frame rate during a transition.

## Checks run

- Type checks and the 10 core tests pass; website and dashboard build.
- Automated WCAG 2.1 A/AA scan on `/`, `/menu`, `/build` and three dish pages at phone and desktop width: no violations.
- Swipe changes the thali both ways; stepping through all eight drinks returns to the first; hidden dishes are inert.
- No page scrolls sideways at 390 px or 1366 px.
- Not done: testing on a real phone, a screen reader run by a person, low-end device frame rate.

## Not done

- Layered build-your-thali (rice, dal, vegetables, meat, pickles as separate pieces). That needs each component
  photographed or generated on its own; today the whole plate changes and extras appear as chips.
- Floating ingredients, short dish films, depth maps, true 3D models.
- A showcase for the plates to share: they appear as cards and on their own pages.
- The phone app lists the new items and prices but has no pictures for them yet.
