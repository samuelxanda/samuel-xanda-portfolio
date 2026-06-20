// netlify/functions/stats.ts — Netlify Function (Request/Response API)
// Requires: npm install pg @types/pg
// Requires: DATABASE_URL and ADMIN_DASHBOARD_KEY set in Site settings → Environment variables

import type { Context, Config } from '@netlify/functions';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });

export default async (req: Request, _context: Context): Promise<Response> => {
  if (req.method !== 'GET') {
    return new Response(null, { status: 405 });
  }

  // Auth: shared-secret header, compared to ADMIN_DASHBOARD_KEY.
  // This is enough for a personal portfolio's traffic stats — not a
  // general-purpose auth system. Don't reuse this pattern for anything
  // more sensitive than visit counts.
  const key = req.headers.get('x-admin-key');
  if (!key || key !== process.env.ADMIN_DASHBOARD_KEY) {
    return new Response(JSON.stringify({ error: 'unauthorized' }), { status: 401 });
  }

  const url = new URL(req.url);
  const days = Math.max(1, Math.min(365, Number(url.searchParams.get('days') ?? '30')));

  try {
    const [
      totals,
      topReferrers,
      dailyVisitors,
      topPages,
      deviceBreakdown,
      newVsReturning,
      tierInterest,
      contactChannels,
      formConversion,
      countries,
    ] = await Promise.all([
      pool.query(
        `SELECT COUNT(*)::int AS sessions, COUNT(DISTINCT visitor_id)::int AS unique_visitors
         FROM sessions
         WHERE started_at > now() - make_interval(days => $1)`,
        [days]
      ),
      pool.query(
        `SELECT referrer_domain, COUNT(*)::int AS sessions
         FROM sessions
         WHERE started_at > now() - make_interval(days => $1)
         GROUP BY referrer_domain
         ORDER BY sessions DESC
         LIMIT 10`,
        [days]
      ),
      pool.query(
        `SELECT date_trunc('day', started_at) AS day, COUNT(DISTINCT visitor_id)::int AS unique_visitors
         FROM sessions
         WHERE started_at > now() - make_interval(days => $1)
         GROUP BY day
         ORDER BY day`,
        [days]
      ),
      pool.query(
        `SELECT path, COUNT(*)::int AS views
         FROM page_views
         WHERE viewed_at > now() - make_interval(days => $1)
         GROUP BY path
         ORDER BY views DESC
         LIMIT 10`,
        [days]
      ),
      pool.query(
        `SELECT device_type, COUNT(*)::int AS count
         FROM sessions
         WHERE started_at > now() - make_interval(days => $1)
         GROUP BY device_type
         ORDER BY count DESC`,
        [days]
      ),
      pool.query(
        `SELECT
           COUNT(*) FILTER (WHERE visit_count = 1)::int AS new_visitors,
           COUNT(*) FILTER (WHERE visit_count > 1)::int AS returning_visitors
         FROM visitors`
      ),
      pool.query(
        `SELECT event_data->>'tierId' AS tier_id, COUNT(*)::int AS clicks
         FROM events
         WHERE event_name = 'tier_cta_click'
           AND created_at > now() - make_interval(days => $1)
         GROUP BY tier_id
         ORDER BY clicks DESC`,
        [days]
      ),
      pool.query(
        `SELECT event_data->>'platform' AS platform, COUNT(*)::int AS clicks
         FROM events
         WHERE event_name = 'contact_link_click'
           AND created_at > now() - make_interval(days => $1)
         GROUP BY platform
         ORDER BY clicks DESC`,
        [days]
      ),
      pool.query(
        `SELECT
           (SELECT COUNT(*)::int FROM events
             WHERE event_name = 'inquiry_form_submitted'
               AND created_at > now() - make_interval(days => $1)) AS submissions,
           (SELECT COUNT(*)::int FROM sessions
             WHERE started_at > now() - make_interval(days => $1)) AS sessions`,
        [days]
      ),
      pool.query(
        `SELECT country, COUNT(*)::int AS sessions
         FROM sessions
         WHERE started_at > now() - make_interval(days => $1)
           AND country IS NOT NULL
         GROUP BY country
         ORDER BY sessions DESC
         LIMIT 10`,
        [days]
      ),
    ]);

    return new Response(
      JSON.stringify({
        totals: totals.rows[0],
        topReferrers: topReferrers.rows,
        dailyVisitors: dailyVisitors.rows,
        topPages: topPages.rows,
        deviceBreakdown: deviceBreakdown.rows,
        newVsReturning: newVsReturning.rows[0],
        tierInterest: tierInterest.rows,
        contactChannels: contactChannels.rows,
        formConversion: formConversion.rows[0],
        countries: countries.rows,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('stats error:', err);
    return new Response(JSON.stringify({ error: 'failed to load stats' }), { status: 500 });
  }
};

// Serves at /api/stats. If public/_redirects' catch-all SPA rule
// intercepts it, add above the catch-all:
//   /api/stats  /.netlify/functions/stats  200
export const config: Config = {
  path: '/api/stats',
};
