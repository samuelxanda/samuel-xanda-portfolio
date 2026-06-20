# Task: Add self-hosted visitor analytics tracking

## Context
This is "Samuel Xanda Portfolio" — Vite + React 19 + TypeScript + React Router v7, deployed on Netlify (SPA routing via `public/_redirects`, no `netlify.toml`). It's mostly a single scroll page (`App.tsx` handles Hero/About/Projects/Services/Process/Contact as sections via scroll-spy) plus one real second route: `/start-project` (`StartProject.tsx`).

Reference spec & starter files live in `context/analytics/`: `analytics-spec.md`, `schema.sql`, `tracker.ts`, `track.ts`. Read `analytics-spec.md` first for the full data model, event list, and architecture. The starter `.ts` files are already TypeScript and already tailored to this project's structure and event names — copy them in as-is, don't rewrite their logic.

## What to do

1. **Database**: Run `context/analytics/schema.sql` against my Neon database to create the `visitors`, `sessions`, `page_views`, and `events` tables.

2. **Backend**: Copy `context/analytics/track.ts` to `netlify/functions/track.ts` (this directory doesn't exist yet in the project — create it). Install:
   ```
   npm install @neondatabase/serverless
   npm install -D @netlify/functions
   ```
   It reads `process.env.DATABASE_URL` — I'll set that in Netlify's dashboard myself, don't hardcode anything. Since there's no `netlify.toml`, Netlify auto-detects `netlify/functions/` by default, and the file's `export const config = { path: '/api/track' }` should route it to `/api/track` without needing redirect rules.

   **Important**: `public/_redirects` has a catch-all SPA rule (`/* /index.html 200`). Verify in step 6 that this doesn't intercept `/api/track` before it reaches the function. If it does, add an explicit rule **above** the catch-all in `public/_redirects`:
   ```
   /api/track  /.netlify/functions/track  200
   /*          /index.html               200
   ```

3. **Frontend**: Copy `context/analytics/tracker.ts` to `lib/tracker.ts` (matching the existing `lib/utils.ts` convention).

4. **Wire it up**:
   - Call `initTracking()` once in `App.tsx` (alongside the existing dark-mode/scroll-spy setup logic), or in `index.tsx` if that's cleaner — your call.
   - This project uses `react-router-dom` v7 with `<BrowserRouter><Routes>`. Call `trackPageview(location.pathname)` on mount and whenever `location.pathname` changes, using `useLocation()` in a `useEffect`. In practice this fires once for `/` and again only if someone visits `/start-project`.

5. **Custom events** — wire `trackEvent()` into these specific existing elements (don't add tracking beyond this list, keep it to real intent signals):
   - `components/Hero.tsx` — "View Projects" and "Contact Me" CTA buttons → `trackEvent('hero_cta_click', { target: 'projects' })` / `{ target: 'contact' }`
   - `components/ServiceCard.tsx` — each tier's CTA link (goes to `/start-project?tier=X`) → `trackEvent('tier_cta_click', { tierId })`
   - `StartProject.tsx` — on successful form submission (the existing success branch that shows the thank-you message) → `trackEvent('inquiry_form_submitted', { tier: tierLabel })`
   - `components/Contact.tsx` — each social/contact link (LinkedIn, GitHub, Instagram, email, WhatsApp) → `trackEvent('contact_link_click', { platform: 'linkedin' | 'github' | 'instagram' | 'email' | 'whatsapp' })`

6. **Verify locally**: run `netlify dev` (not `vite` alone — the function won't be reachable through plain Vite). Confirm:
   - Loading `/` creates a `sessions` row.
   - `/api/track` actually hits the function and isn't swallowed by the SPA redirect (see step 2 note).
   - Clicking a tier CTA creates an `events` row with `tier_cta_click`.
   - Submitting the inquiry form creates an `events` row with `inquiry_form_submitted`.

7. **Don't touch**: the existing Netlify Forms submission logic, scroll-spy logic, or any unrelated component. Don't fix the duplicate `PhoneInput.tsx`, the double Tailwind loading (CDN + PostCSS), or other issues from the project report — those are separate tasks, not part of this one.

## Notes
- `package.json` already has `"type": "module"` — Netlify Functions auto-detect TypeScript, no extra config needed for `track.ts`.
- `track.ts` uses the Netlify Functions v2 `Request`/`Response` API, not the old `exports.handler` style — keep it that way, it's intentional.
- Skip building the admin dashboard for now — separate task.

## Definition of done
- `netlify dev` runs clean, no console errors.
- `sessions` row created on page load with correct `entry_path` and `referrer_domain`.
- `page_views` row created when navigating to `/start-project`.
- `events` rows created for `tier_cta_click`, `inquiry_form_submitted`, `contact_link_click`, and `hero_cta_click`.
- `npm run build` still completes successfully.
