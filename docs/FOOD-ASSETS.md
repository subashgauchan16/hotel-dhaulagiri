# Food presentation: what was built, what the pictures are, what is still to do

Branch `heritage-redesign`. Restore point before this work: branch `checkpoint/pre-food-showcase`.
Not deployed. `main` is untouched.

## What this phase is

The benchmark the brief asked for first: one complete working showcase, led by the chicken thali, with the
mutton and veg thalis included so the dish-to-dish transition can be judged. The rest of the menu is **not**
converted yet (see the inventory).

## What changed on the site

- **Signature showcase** (`ThaliStage`) at the top of `/menu` and in place of the thali photograph on `/`:
  a large cut-out plate on a dark table, a large word behind it, a separate shadow, faint steam, previous/next,
  a three-plate picker, swipe on phones, arrow keys on a keyboard.
- **Serving and clearing**: choosing another thali draws the plate on the table away to one side; a beat later
  the next comes in from the other side, a little high, and settles while its shadow gathers. The name,
  description, price and the word behind change with it. Nothing spins or bounces.
- **Build your thali**: the yellow ring and its circular crop are gone. The chosen thali is the plate itself;
  extras are set down beside it as labelled chips. Prices, limits and the order note are unchanged.
- **Menu cards and dish pages** for the three thalis use the cut-out plate on a quiet table with its own shadow.
- **Full menu** still follows the showcase on `/menu`, unchanged in function.

## What it is technically

Photographic 2.5D: flat cut-out pictures moved with CSS transforms and perspective, a separate shadow layer,
a light that follows the pointer inside the plate's outline, and CSS steam. It is **not** a 3D model and the
plate does not turn. No 3D engine, no WebGL, no video and no animation library were added.
With reduced motion switched on, the plate simply sits on the table and changes without movement.

## Asset inventory

| Menu item | Original | Isolated cut-out | Used in the showcase | Status |
|---|---|---|---|---|
| Chicken Thakali Thali | `thali-chicken.jpg` | yes, 2048 px master | yes (benchmark) | Provisional (generated) |
| Mutton Thakali Thali | `thali-mutton.jpg` | yes, 2048 px master | yes | Provisional (generated) |
| Veg Thakali Thali | `thali-veg.jpg` | yes, 2048 px master | yes | Provisional (generated) |
| Chicken Chilli | `chilli.jpg` | not yet | no | Photograph in use; cut-out to do |
| Momo | none | none | no | No picture exists |
| Gorkha Strong | `gorkha.webp` (already a cut-out) | existing | no | To relight with condensation and shadow |
| Tuborg | `tuborg.webp` (already a cut-out) | existing | no | To relight with condensation and shadow |
| Chiya | `chiya.jpg` (AI, made for rewards) | not yet | no | Cut-out cup with steam to do |

Masters: `assets/source/food/<slug>.webp`. Web copies at 200 / 400 / 800 / 1400 px:
`assets/media/food/<slug>-<width>.webp`, made by `scripts/make-food-assets.py`.

## Record of generated and provisional pictures

- The three thali cut-outs were made with an AI image editor **from the hotel's existing thali pictures**
  (which were themselves generated images the owner supplied). The instruction was to keep the plate, bowls,
  food and arrangement, remove everything outside the plate, and rebuild the parts of the rim the original frame
  cut off. So: the rim edges are reconstructed, and small details of the food may differ from the source.
- The veg thali was made twice: the first result filled the frame and sat at a steeper angle than the others;
  the second matches the chicken thali's camera angle, and its background was removed in a separate step.
  Its edge is slightly rougher than the other two.
- Nothing was generated for dishes without a source picture. No new menu items, names, prices or descriptions.
- All three are marked `provisional-generated` in `packages/core/src/data/food-assets.ts` and in the dashboard.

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

| Page | Largest picture shown: before → after | Layout shift: before → after | Download: before → after |
|---|---|---|---|
| `/` | 2.0 s → 1.8 s | 0.016 → 0.016 | 1,189 KB → 1,226 KB |
| `/menu` | 3.5 s → 3.8 s | 0.053 → 0.004 | 960 KB → 1,155 KB |
| `/build` | 3.3 s → 3.5 s | 0.000 → 0.001 | 698 KB → 697 KB |
| `/menu/chicken-thali` | not measured before → 3.0 s | – → 0.024 | – → 644 KB |

`/menu` is slower to its first large picture by about 0.3 s and about 195 KB heavier: the cut-out plate is
larger than the photograph it replaces, and the other two plates are fetched after the page has loaded so that
switching is instant. Only the first plate loads up front. Not measured: real phones, the deployed site,
frame rate during the transition.

## Checks run

- Type checks and the 10 core tests pass; website and dashboard build.
- Automated WCAG 2.1 A/AA scan on `/`, `/menu`, `/menu/chicken-thali`, `/build` at phone and desktop width: no violations.
- Swipe left and right changes the dish; arrow keys change it; hidden dishes are inert; the dish name is announced.
- No page scrolls sideways at 390 px or 1366 px.
- Not done: testing on a real phone, a screen reader run by a person, low-end device frame rate.

## Not done in this phase (waiting for the benchmark to be approved)

- Chicken Chilli, momo, chiya and the two bottles in the same system; a drinks showcase.
- Layered build-your-thali (rice, dal, vegetables, meat, pickles as separate pieces). That needs each component
  photographed or generated on its own; today the whole plate changes and extras appear as chips.
- Floating ingredients, image-to-video films, depth maps, true 3D models.
- The phone app.
