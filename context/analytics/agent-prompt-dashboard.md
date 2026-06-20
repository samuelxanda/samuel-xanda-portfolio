# Task: Add the analytics admin dashboard

## Context
This builds on the visitor tracking system already implemented (`netlify/functions/track.ts`, `lib/tracker.ts`). Now I want a `/admin` route showing that data — referrers, daily visitors, top pages, device breakdown, service tier interest, contact channel preference, and inquiry form conversion rate.

Reference files are in `context/analytics/`: `dashboard-spec.md` (read this first — auth model, API contract, routing approach), `stats.ts`, `Admin.tsx`. Both code files are already TypeScript and already tailored to this project's design tokens (dark mode colors, fonts) and component conventions — copy them in as-is, don't rewrite their logic or restyle them.

## What to do

1. **Backend**: Copy `context/analytics/stats.ts` to `netlify/functions/stats.ts`.

2. **Frontend**: Copy `context/analytics/Admin.tsx` to the project root (sibling to `StartProject.tsx`). It imports `Button` from `./components/ui/button` and `Input` from `./components/ui/input` — both already exist in this project, no changes needed there.

3. **Route it in `App.tsx`** — and this part matters: **lazy-load it**, don't add it as a normal eager import. The last build already warned about an 831 kB main chunk; this dashboard is for one person and shouldn't add to what every portfolio visitor downloads:
   ```tsx
   import { lazy, Suspense } from 'react';
   const Admin = lazy(() => import('./Admin'));

   // inside <Routes>, alongside the existing /start-project route
   <Route
     path="/admin"
     element={
       <Suspense fallback={null}>
         <Admin />
       </Suspense>
     }
   />
   ```

4. **Env var**: `stats.ts` checks `process.env.ADMIN_DASHBOARD_KEY`. I'll set the real value in Netlify's dashboard myself. For local testing, add a placeholder to a local `.env` file if one doesn't exist (make sure `.env` is gitignored — check first, don't commit secrets).

5. **Verify locally**: run `netlify dev`, visit `/admin`. Confirm:
   - Wrong key → shows "Invalid key", no data leaks.
   - Correct key → dashboard renders with the bar charts and stat cards.
   - Switching the 7d/30d/90d range refetches and updates the numbers.
   - `/api/stats` isn't intercepted by the `public/_redirects` SPA catch-all (same gotcha as `/api/track` — if it happens, you already know the fix from the tracking setup).

6. **Don't**: add any new npm dependencies (no charting library — `Admin.tsx` already does bars with plain Tailwind divs), touch the existing routes/components beyond adding the one new `<Route>`, or build any additional auth beyond the shared-secret header already implemented.

## Definition of done
- `netlify dev` runs clean.
- `/admin` shows a password gate, rejects wrong keys with a 401 from `/api/stats`, and renders the full dashboard with a correct key.
- `npm run build` still completes successfully, and the admin code does not appear in the main entry chunk (check the build output — `Admin` should show up as its own separate chunk file, not folded into `index-*.js`).
