# Portfolio Analytics — Spec
### Tailored for Samuel Xanda Portfolio (Vite + React 19 + TypeScript + React Router v7, Netlify)

Self-hosted visitor tracking. No third-party scripts, no cookie banner needed (first-party, no cross-site tracking).

## Project shape this is built for
- Mostly a single scroll page: `App.tsx` renders Hero → About → Projects → Services → Process → Contact as sections via scroll-spy.
- One real second route: `/start-project` (`StartProject.tsx`), the inquiry form.
- No `netlify/functions/` exists yet — this introduces it.
- No `netlify.toml` — deploy config lives in the Netlify UI; SPA routing is handled by `public/_redirects`.

## Data flow
1. `lib/tracker.ts` runs in the browser, generates/reuses a visitor ID (localStorage) and session ID (sessionStorage).
2. On first load of a session, it sends a `session_start` event with referrer, UTM params, device info.
3. On route change (`/` ↔ `/start-project`), it sends a `pageview` event.
4. On tab close, it sends `session_end` via `sendBeacon`.
5. `netlify/functions/track.ts` receives all events, enriches with `context.geo`, writes to Neon.

## Data model (Postgres / Neon)
- **visitors** — one row per unique browser
- **sessions** — one row per tab session, holds referrer/UTM/device/geo
- **page_views** — one row per route view
- **events** — custom interactions, see below

See `schema.sql` for full DDL.

## Custom events used on this site

| event_name | data shape | fired from |
|---|---|---|
| `hero_cta_click` | `{ target: 'projects' \| 'contact' }` | `components/Hero.tsx` — "View Projects" / "Contact Me" buttons |
| `tier_cta_click` | `{ tierId: string }` | `components/ServiceCard.tsx` — tier CTA link to `/start-project?tier=X` |
| `inquiry_form_submitted` | `{ tier: string }` | `StartProject.tsx` — success branch after the Netlify Forms submit |
| `contact_link_click` | `{ platform: 'linkedin'\|'github'\|'instagram'\|'email'\|'whatsapp' }` | `components/Contact.tsx` — each social/contact link |

## API contract — `POST /api/track`

| type | required fields |
|---|---|
| `session_start` | visitorId, sessionId, entryPath, referrer, utm_source/medium/campaign, deviceType, language, timezone |
| `pageview` | visitorId, sessionId, path |
| `event` | sessionId, eventName, data |
| `session_end` | sessionId, exitPath |

Server reads `user-agent` from the request and geolocation from `context.geo` — client doesn't send these.

## A routing gotcha specific to this project
`public/_redirects` has a catch-all SPA rule (`/* /index.html 200`). This can intercept `/api/track` before it reaches the function. Test this first. If it happens, add an explicit rule **above** the catch-all:
```
/api/track  /.netlify/functions/track  200
/*          /index.html               200
```

## Privacy notes
- No raw IP stored — only country/city derived from Netlify's geo resolution.
- No third-party cookies. Visitor/session IDs are first-party, generated client-side.

## Dashboard queries (examples)

```sql
-- Top referrer domains, last 30 days
SELECT referrer_domain, COUNT(*) AS sessions
FROM sessions
WHERE started_at > now() - interval '30 days'
GROUP BY referrer_domain
ORDER BY sessions DESC;

-- Daily unique visitors
SELECT date_trunc('day', started_at) AS day, COUNT(DISTINCT visitor_id) AS unique_visitors
FROM sessions
GROUP BY day
ORDER BY day;

-- Tier interest: which service tiers get clicked most
SELECT event_data->>'tierId' AS tier, COUNT(*) AS clicks
FROM events
WHERE event_name = 'tier_cta_click'
GROUP BY 1
ORDER BY 2 DESC;

-- Inquiry form conversion rate (submissions / sessions)
SELECT
  (SELECT COUNT(*) FROM events WHERE event_name = 'inquiry_form_submitted') AS submissions,
  (SELECT COUNT(*) FROM sessions) AS sessions;

-- Which contact channel people prefer
SELECT event_data->>'platform' AS platform, COUNT(*)
FROM events
WHERE event_name = 'contact_link_click'
GROUP BY 1
ORDER BY 2 DESC;
```

## Wiring into App.tsx

```tsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initTracking, trackPageview } from './lib/tracker';

// once, near the existing dark-mode/scroll-spy setup
useEffect(() => { initTracking(); }, []);

// on route change
const location = useLocation();
useEffect(() => { trackPageview(location.pathname); }, [location.pathname]);
```

Call `trackEvent('tier_cta_click', { tierId: tier.id })` etc. directly from the relevant `onClick` handlers — see table above for exact event names and shapes.

## Setup checklist
1. Run `schema.sql` against your Neon database.
2. Add `DATABASE_URL` in Netlify: Site settings → Environment variables.
3. `npm install @neondatabase/serverless`
4. `npm install -D @netlify/functions` (for the `Context`/`Config` types used in `track.ts`)
5. Create `netlify/functions/track.ts` from the reference file.
6. Create `lib/tracker.ts` from the reference file.
7. Wire `initTracking()` / `trackPageview()` into `App.tsx`, and `trackEvent()` calls into Hero, ServiceCard, StartProject, and Contact as listed above.
8. Test with `netlify dev` and check the `public/_redirects` gotcha above.
