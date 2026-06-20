# Admin Dashboard — Spec
### Tailored for Samuel Xanda Portfolio

A password-gated `/admin` route showing the data collected by the tracking system in `context/analytics/`.

## Auth model — read this first
There's no real user/session auth here. It's a **shared secret**: `ADMIN_DASHBOARD_KEY`, set as a Netlify environment variable. `Admin.tsx` shows a password-style input; on submit it sends the key as an `x-admin-key` header to `/api/stats`, and on success stores it in `sessionStorage` so it doesn't have to be re-entered each visit.

This is proportionate for a personal portfolio's visit counts — it is **not** a general-purpose auth system. The actual protection lives entirely in `netlify/functions/stats.ts` (returns 401 without the correct key). Anyone could technically load the `/admin` route's JS bundle and see the password form; they just can't get data without the key.

## Files
- `stats.ts` → goes to `netlify/functions/stats.ts`
- `Admin.tsx` → goes to project root, sibling to `StartProject.tsx`

## API contract — `GET /api/stats?days=30`
Header required: `x-admin-key: <ADMIN_DASHBOARD_KEY>`. Returns 401 if missing/wrong, 200 with JSON otherwise. `days` defaults to 30, clamped 1–365.

Response shape:
```ts
{
  totals: { sessions: number; unique_visitors: number };
  topReferrers: { referrer_domain: string; sessions: number }[];
  dailyVisitors: { day: string; unique_visitors: number }[];
  topPages: { path: string; views: number }[];
  deviceBreakdown: { device_type: string; count: number }[];
  newVsReturning: { new_visitors: number; returning_visitors: number }; // all-time, not range-scoped
  tierInterest: { tier_id: string; clicks: number }[];
  contactChannels: { platform: string; clicks: number }[];
  formConversion: { submissions: number; sessions: number };
  countries: { country: string; sessions: number }[];
}
```

## Routing — code-split, don't bundle eagerly
The portfolio's last build already warned about a large main JS chunk (831 kB). The admin dashboard is visited by one person, ever — it shouldn't add weight to what every visitor downloads. Load it lazily:

```tsx
import { lazy, Suspense } from 'react';
const Admin = lazy(() => import('./Admin'));

// inside <Routes>
<Route
  path="/admin"
  element={
    <Suspense fallback={null}>
      <Admin />
    </Suspense>
  }
/>
```

## No new dependencies
Charts are plain Tailwind-styled `<div>` bars (see `Bar` component in `Admin.tsx`) — no charting library added. Keeps this feature's footprint near-zero on top of the existing bundle-size concern.

## Setup checklist
1. Add `ADMIN_DASHBOARD_KEY` in Netlify: Site settings → Environment variables (any random string you'll remember — e.g. generate one with `openssl rand -hex 16`).
2. For local testing with `netlify dev`, also add it to a local `.env` file (gitignored) or run `netlify env:set ADMIN_DASHBOARD_KEY <value>` if the site is linked.
3. Copy `stats.ts` → `netlify/functions/stats.ts`.
4. Copy `Admin.tsx` → project root.
5. Add the lazy-loaded `/admin` route to `App.tsx`.
6. Test with `netlify dev`: visit `/admin`, confirm a wrong key shows "Invalid key", a correct key shows the dashboard.
