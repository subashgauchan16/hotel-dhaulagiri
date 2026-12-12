# Hotel Dhaulagiri

A TypeScript monorepo for Hotel Dhaulagiri, a Thakali family hotel and restaurant at Prithvi Chowk, Pokhara.

| Folder | What it is | Stack |
|---|---|---|
| `apps/web` | Public website: cinematic journey, menu, dish pages, room booking request, rewards, contact | Next.js 16, React 19 |
| `apps/mobile` | iOS and Android app: onboarding, Home, Dining, Stay, Rewards, Profile | Expo SDK 58, Expo Router, React Native 0.88 |
| `apps/dashboard` | Management dashboard prototype ("Dhaulagiri Desk") | Next.js 16 |
| `packages/tokens` | Colours, fonts, spacing, motion, the Dhaka band | TypeScript |
| `packages/core` | Types, menu and room data, booking logic, currency, mock services, tests | TypeScript, zod |
| `assets/media` | The single copy of every photo and film | |
| `legacy/original-site` | The original single-page site, untouched | HTML |
| `docs/` | Architecture, production assets needed, backend integration | |

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run web          # website on http://localhost:3000
npm run dashboard    # dashboard on http://localhost:3001
npm run mobile       # Expo dev server; scan the QR code with Expo Go, or press i / a
```

## Check it

```bash
npm test             # 7 unit tests on the shared logic
npm run typecheck    # all five workspaces
npm run build        # production builds of the website and dashboard
```

## What is real and what is a demonstration

Real: the thali prices (Rs 300, 450, 550), the address, the room numbers (201–208, 301–308, 401), two five-bed rooms, the family's photos and films.

Sample, and labelled as such in every app: room prices, drink and side-dish prices, which room number has how many beds, the proposed dishes (momo, chiya), rewards, the member, and all dashboard data. Phone numbers were read off the signboard and need confirming.

Not connected: sign-in, ordering, payments, notifications, live availability, redemption. The mock services return `not_connected` for these and the apps say so on screen. A booking is a *request* the guest sends to the hotel themselves.

See `docs/` for the rest.

## Putting the website online (Vercel)

1. On vercel.com, sign in with GitHub and choose **Add New → Project**, then import this repository.
2. Set **Root Directory** to `apps/web`. Leave everything else as detected (Next.js).
3. Deploy. The build copies `assets/media` into the site first (`prebuild` in `apps/web/package.json`).

The dashboard deploys the same way as a second project with Root Directory `apps/dashboard`.
Every push to `main` redeploys. Prices marked "sample", the demo member and the dashboard figures
are demonstration data until the hotel confirms them; nothing takes payment or confirms a booking.
