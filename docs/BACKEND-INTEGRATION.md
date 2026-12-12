# Backend integration

Nothing here is built. This is the list of what to connect, in a sensible order.

## How to swap a mock for a real service

1. Write a class that satisfies the interface in `packages/core/src/services.ts` (for example `RoomService`).
2. Replace the entry in the exported `services` object.
3. Set `IS_DEMO` to `false` when all customer-facing services are live, and remove the demo notes.

## Supabase / PostgreSQL

Suggested tables: `menu_items`, `room_types`, `rooms`, `reservations`, `orders`, `order_lines`, `members`, `visits`, `rewards`, `redemptions`, `inventory_items`, `staff`. The shapes in `types.ts` map one to one.

- **Availability** is the first thing to make real: a reservation must lock a room for its dates (an exclusion constraint on room and date range), or two guests can request the same room.
- **Row-level security**: customers see their own rows; staff roles (`owner`, `manager`, `reception`, `kitchen`, `service`) map to the permissions on the dashboard's Staff page.
- **Auth**: phone number with one-time code suits Nepal better than email.

## Payments

`PaymentService.pay('esewa' | 'khalti' | 'cash', amountNpr)`. Both gateways need a server-side verification step; never mark an order paid from the client. Until then the apps take requests and guests pay at the hotel.

## Notifications

`NotificationService.send`. Expo push for the app; SMS or WhatsApp for booking confirmations.

## Other

- **Rates**: replace the constants in `money.ts` with a daily fetch.
- **Dashboard editing**: every dashboard page is read-only. Menu and price editing should write to `menu_items` and is the most useful first write.
- **App storage**: persist language, currency, intro-seen and basket.
- **Offline menu**: cache `menu.list()` in the app.
