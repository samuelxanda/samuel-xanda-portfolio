// netlify/functions/stats.ts — Netlify Function (Request/Response API)
// Requires: npm install @neondatabase/serverless
// Requires: DATABASE_URL and ADMIN_DASHBOARD_KEY set in Site settings → Environment variables

import type { Context, Config } from '@netlify/functions';
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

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
      sql`
        SELECT COUNT(*) AS sessions, COUNT(DISTINCT visitor_id) AS unique_visitors
        FROM sessions
        WHERE started_at > now() - make_interval(days => ${days})
      `,
      sql`
        SELECT referrer_domain, COUNT(*) AS sessions
        FROM sessions
        WHERE started_at > now() - make_interval(days => ${days})
        GROUP BY referrer_domain
        ORDER BY sessions DESC
        LIMIT 10
      `,
      sql`
        SELECT date_trunc('day', started_at) AS day, COUNT(DISTINCT visitor_id) AS unique_visitors
        FROM sessions
        WHERE started_at > now() - make_interval(days => ${days})
        GROUP BY day
        ORDER BY day
      `,
      sql`
        SELECT path, COUNT(*) AS views
        FROM page_views
        WHERE viewed_at > now() - make_interval(days => ${days})
        GROUP BY path
        ORDER BY views DESC
        LIMIT 10
      `,
      sql`
        SELECT device_type, COUNT(*) AS count
        FROM sessions
        WHERE started_at > now() - make_interval(days => ${days})
        GROUP BY device_type
        ORDER BY count DESC
      `,
      sql`
        SELECT
          COUNT(*) FILTER (WHERE visit_count = 1) AS new_visitors,
          COUNT(*) FILTER (WHERE visit_count > 1) AS returning_visitors
        FROM visitors
      `,
      sql`
        SELECT event_data->>'tierId' AS tier_id, COUNT(*) AS clicks
        FROM events
        WHERE event_name = 'tier_cta_click'
          AND created_at > now() - make_interval(days => ${days})
        GROUP BY tier_id
        ORDER BY clicks DESC
      `,
      sql`
        SELECT event_data->>'platform' AS platform, COUNT(*) AS clicks
        FROM events
        WHERE event_name = 'contact_link_click'
          AND created_at > now() - make_interval(days => ${days})
        GROUP BY platform
        ORDER BY clicks DESC
      `,
      sql`
        SELECT
          (SELECT COUNT(*) FROM events
            WHERE event_name = 'inquiry_form_submitted'
              AND created_at > now() - make_interval(days => ${days})) AS submissions,
          (SELECT COUNT(*) FROM sessions
            WHERE started_at > now() - make_interval(days => ${days})) AS sessions
      `,
      sql`
        SELECT country, COUNT(*) AS sessions
        FROM sessions
        WHERE started_at > now() - make_interval(days => ${days})
          AND country IS NOT NULL
        GROUP BY country
        ORDER BY sessions DESC
        LIMIT 10
      `,
    ]);

    return new Response(
      JSON.stringify({
        totals: totals[0],
        topReferrers,
        dailyVisitors,
        topPages,
        deviceBreakdown,
        newVsReturning: newVsReturning[0],
        tierInterest,
        contactChannels,
        formConversion: formConversion[0],
        countries,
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
