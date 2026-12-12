# Architecture

## Shape

npm workspaces, no build step for shared code: `packages/*` export TypeScript source, and each app compiles it (Next via `transpilePackages`, Expo via Metro's monorepo support).

```
packages/tokens  ──┐
packages/core   ──┼──> apps/web        (customers, browser)
assets/media    ──┼──> apps/mobile     (customers, iOS and Android)
                  └──> apps/dashboard  (staff)
```

## Decisions and why

- **One source of truth for content.** Menu, rooms, tiers and hotel facts live in `packages/core/src/data`. Change a price there and the website, app and dashboard all change.
- **Provenance on every figure.** `priceStatus` and `listing` are `'confirmed' | 'sample'`. The UI shows a "Sample price" or "Proposed item" tag for anything not confirmed, so nothing invented can pass as real.
- **Services behind interfaces.** Screens call `services.rooms.request(...)`, never data directly. Every call returns `Result<T>` (`ok` or an error with a code), which forces loading, empty and error states. Mocks live beside the interfaces in `services.ts`.
- **Mocks never fake an outcome.** Payment, ordering, sign-in and redemption return `not_connected`.
- **Tokens generate CSS.** `cssVars` from `packages/tokens` is injected in each web layout; mobile imports the same objects.
- **Loyalty counts visits, not spend.** Pahuna (guest), Saathi (friend), Pariwar (family).
- **Conventional navigation alongside the film.** The journey is the home page only. Menu, Stay, Rewards and Find us are ordinary pages reachable from the top bar at any time.
- **Dashboard is plain.** Light surface, tables, status chips, no cinematic motion.

## Motion language

`tokens.motion` holds one spring and one ease. Web uses the ease in CSS transitions; mobile uses the spring in `Animated.spring` (pills, card tilt). Both respect reduced-motion settings: the website skips the film clips and transitions, the app skips the card sheen and dish float.

## Deliberately left out

- **GSAP, Motion, Three.js, React Three Fiber.** No GLB models exist, so a 3D viewer would have nothing to show. `MenuItem.model` and `ProductStage` are the hook for one. Transitions are CSS and the platform `Animated` API, which keeps the bundle small for slower phones.
- **Persistence in the app.** State is in memory. Add storage with the backend.
- **Device-motion lighting on the card.** Needs `expo-sensors`; the card tilts by drag instead.
- **Nepali translation beyond greetings, names and tab labels.**

## Assumptions

- Bed counts per room number: 208 and 308 are the five-bed rooms; singles 201, 202, 301, 302; triples 206, 207, 306, 307; the rest twins.
- Exchange rates are fixed at Nepal Rastra Bank's 11 Dec 2026 figures in `money.ts`.
- The Devanagari spelling of the Thakali greeting (`i18n.ts`, `GREETING`) is unconfirmed.
