# Heritage redesign: what changed, what was kept, what is still open

Branch `heritage-redesign`. Restore point: tag `pre-heritage-redesign` (the site as it was on `main`).
Not deployed to production. `main` is untouched.

## What changed

- **One design system** for every customer page: crimson `#992D35`, forest `#163B2B`, ivory `#F5EFE3`,
  parchment `#E9DFCD`, charcoal `#222321`; Fraunces for headings, Inter for interface text,
  Noto Serif Devanagari for Nepali. Tokens live in `packages/tokens`.
- **Dhaka band as cloth, not drawing**: raster tiles cut from the supplied textile reference, used at three
  levels: the main band (under the header, above the footer, on the welcome hero), a narrow trim (forms,
  menu book, cards), and a single diamond motif (dividers, loader, favicon). Never stretched: it repeats at
  its own proportions.
- **Three thin trims and a motif** cut from the same reference sheet (`scripts/cut-dhaka.py`): one for cards and
  forms, one for menu accents, one for small dividers. The header accent now uses the primary band.
- **Thakali flag** as its own `ThakaliFlag` component (four equal bands: red, green, white, black; 16:9), kept
  apart from the Dhaka cloth: a presentation on Our story, a small flag beside the brand in the footer, the phone
  menu and the membership card, on the welcome page's story section, and a fine four-colour rule closing the footer.
- **Header and footer** shared by every page. Phone menu is a drawer that closes with Escape and returns focus.
- **New welcome page** at `/` with seven sections: hero, the thali table, what we are known for, stay,
  our story with the family advert (English captions added), membership, find us.
- **The walk-in film** moved from `/` to `/journey`, linked from the hero and footer.
- **Menu, dish, build, table, stay, story, rewards, find us** restyled in the same system.
- **Smaller pictures**: every photograph now has 400 / 800 / full-width WebP copies; phones get the small one.
- **Dashboard**: read-only Media library page listing every picture slot.

## Kept exactly as it was

- Technology: Next.js website, Expo app, Next.js dashboard, shared `core` and `tokens` packages.
- Every route: `/menu`, `/menu/[slug]`, `/build`, `/table`, `/stay`, `/story`, `/rewards`, `/visit`.
  `/` still exists (new page); the film it used to show is at `/journey`.
- Menu items, thali prices (300 / 450 / 550), sample-price labels, room list and counts.
- Currency changer and price conversion.
- Membership tiers and thresholds (0 / 5 / 15 visits), reward rules, visit counting. Core tests: 10 of 10 pass.
- Booking and table requests: still requests the guest sends; nothing is charged, held or confirmed.
- Service contracts in `packages/core` (no API or data-shape change other than the added media list).
- The phone app is unchanged in this branch.

## Measured (local production build, phone 390 px, throttled to 1.6 Mbps / 150 ms / 4× slower CPU)

| Page | Largest picture or text shown: before → after | Layout shift: before → after | Download: before → after |
|---|---|---|---|
| `/` | 1.1 s (film page) → 1.9 s (new welcome page) | 0.009 → 0.016 | 2,665 KB → 1,166 KB |
| `/journey` (film) | – → 0.9 s | – → 0.005 | – → 1,480 KB |
| `/menu` | 8.9 s → 3.5 s | 0.170 → 0.053 | 2,010 KB → 931 KB |
| `/stay` | 4.8 s → 3.3 s | 0.062 → 0.018 | 1,445 KB → 724 KB |
| `/rewards` | 4.7 s → 3.2 s | 0.001 → 0.000 | 1,432 KB → 794 KB |
| `/story` | 2.6 s → 0.8 s | 0.012 → 0.000 | 1,230 KB → 633 KB |
| `/visit` | 3.8 s → 1.9 s | 0.005 → 0.000 | 1,143 KB → 573 KB |

These are single runs on a development machine, not field data. `/menu`, `/stay`, `/rewards` and `/build`
are still above the 2.5 s mark usually aimed for on this slow profile; fonts (about 270–350 KB) are the
largest remaining cost. Not measured: real phones, the deployed site.

## Accessibility checks run

- Automated WCAG 2.1 A/AA scan (axe-core) on nine pages at phone and desktop width: no violations after two
  fixes on `/menu` (placeholder text contrast; the photo strip can now be reached by keyboard).
- Keyboard: skip link first, drawer opens with Enter, focus stays inside, Escape closes and returns focus.
- Reduced motion: animations and reveals are switched off when the device asks.
- No page scrolls sideways at 390 px or 1366 px.
- Not done: screen-reader testing by a person, testing on real devices, a Nepali speaker's check of the wording.

## Still placeholder

- Dhaka band (provisional, see `docs/PHOTOGRAPHY.md`).
- Hotel front, dining room, room pictures, chiya: AI renderings. Thali pictures: generated images the owner sent.
- Room prices, Chicken Chilli / momo / beer / chiya prices, thali extras: labelled as sample prices.
- Table plan and sitting times: sample.
- Member on the rewards page and welcome page: a labelled demonstration member.
- Rewards themselves: samples until the hotel confirms them.

## Decisions for the owner

1. Approve this design for the live site, or list changes.
2. Is the welcome page the right front door, with the film one tap away? Or should the film stay first?
3. A photograph of a real Dhaka strip from Nepal, to replace the approved prototype band when ready.
4. Whether the family wants the meaning of the flag's colours told on Our story, and in what words.
5. Real prices (owner is confirming with family), rewards, opening hours and the three phone numbers. The owner will supply a hand-designed table layout; the sample plan stays until then.
6. Whether to carry the new palette and cloth band into the phone app.
7. Whether to build sign-in and picture storage next, so the dashboard can upload photos.
