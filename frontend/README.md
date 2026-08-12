# LIFF Event Booking App

Next.js 14 (App Router) + TypeScript + Tailwind. Built to match this flow:

1. **Home** — static invitation view, or (if already booked) Agenda + View Pass buttons
2. **Event details** — static agenda/speakers, "Accept Invitation" button (hidden if already booked)
3. **Confirm seat** — prefilled from LINE profile if logged in, otherwise manual entry; submits a booking
4. **Success → Home** — now shows Agenda + View Pass instead of View Invitation
5. **View Pass** — QR code for check-in
6. **Agenda (revisit)** — same event page, Accept Invitation hidden

## Rendering strategy

| Page | Rendering | Notes |
|---|---|---|
| `/` (home) | SSG | Static shell; CTA set decided client-side in `HomeActions.tsx` |
| `/event` | SSG (+ISR-ready) | Agenda/speakers from `lib/event-data.ts`; swap in a real CMS fetch with `next: { revalidate }` |
| `/confirm` | SSG (client component) | No server-fetched content — the whole page is client logic |
| `/pass` | SSG (client component) | QR/ticket data is fetched client-side per user, never cached |

All per-user personalization (booking status, profile prefill, ticket data) happens **client-side after LIFF initializes**, via the API routes under `app/api/*`. This works regardless of how the surrounding page was rendered — see `lib/liff-provider.tsx` and `lib/use-booking-status.ts`.

## Setup

```bash
npm install
cp .env.local.example .env.local
# fill in NEXT_PUBLIC_LIFF_ID and LINE_LIFF_CHANNEL_ID from the LINE Developers Console
npm run dev
```

Open the LIFF URL from inside LINE (or use the LIFF browser/simulator) to test `liff.login()`, profile prefill, etc. — most of the LIFF SDK won't behave meaningfully in a plain desktop browser tab.

## Known stubs to replace before production

- `lib/mock-db.ts` — in-memory store; swap for a real database.
- `app/api/bookings/route.ts` — trusts `lineUserId` from the client body; wire in `/api/auth/verify` (LINE ID token verification) before trusting it.
- `lib/event-data.ts` — returns hardcoded event content; replace with your CMS/API call.
- `app/api/ticket/route.ts` — QR payload is plain JSON; sign it (e.g. JWT) so your scanner can verify authenticity, not just parse it.
- `public/banner.jpg`, `public/speakers/*.jpg` — 1×1 placeholders, replace with real assets.
