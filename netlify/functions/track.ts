// netlify/functions/track.ts — Netlify Function (Request/Response API)
// Requires: npm install pg @types/pg
// Requires: DATABASE_URL set in Site settings → Environment variables

import type { Context, Config } from '@netlify/functions';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 1 });

type EventType = 'session_start' | 'pageview' | 'event' | 'session_end';

interface TrackingBody {
  type: EventType;
  visitorId?: string;
  sessionId: string;
  entryPath?: string;
  exitPath?: string;
  path?: string;
  referrer?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  deviceType?: string;
  language?: string;
  timezone?: string;
  eventName?: string;
  data?: Record<string, unknown>;
}

function classifyReferrer(referrer: string | null | undefined): string {
  if (!referrer) return 'direct';
  try {
    const domain = new URL(referrer).hostname.replace('www.', '');
    if (domain.includes('google')) return 'google';
    if (domain.includes('twitter') || domain.includes('x.com')) return 'twitter';
    if (domain.includes('linkedin')) return 'linkedin';
    if (domain.includes('github')) return 'github';
    if (domain.includes('youtube')) return 'youtube';
    return domain;
  } catch {
    return 'unknown';
  }
}

const BOT_PATTERN = /bot|crawler|spider|crawling|googlebot|bingbot|facebookexternalhit/i;

export default async (req: Request, context: Context): Promise<Response> => {
  if (req.method !== 'POST') {
    return new Response(null, { status: 405 });
  }

  const userAgent = req.headers.get('user-agent') || '';
  if (BOT_PATTERN.test(userAgent)) {
    return new Response(null, { status: 204 }); // don't record bot traffic
  }

  let body: TrackingBody;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'invalid json' }), { status: 400 });
  }

  // Netlify resolves geolocation for us — no header parsing needed
  const geo = context.geo;
  const country = geo?.country?.code ?? null;
  const city = geo?.city ?? null;

  try {
    switch (body.type) {
      case 'session_start':
        await pool.query(
          `INSERT INTO visitors (id) VALUES ($1)
           ON CONFLICT (id) DO UPDATE
           SET last_seen = now(), visit_count = visitors.visit_count + 1`,
          [body.visitorId]
        );
        await pool.query(
          `INSERT INTO sessions (
            id, visitor_id, entry_path, referrer, referrer_domain,
            utm_source, utm_medium, utm_campaign, device_type,
            user_agent, language, timezone, country, city
          ) VALUES (
            $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14
          )
          ON CONFLICT (id) DO NOTHING`,
          [
            body.sessionId, body.visitorId, body.entryPath,
            body.referrer, classifyReferrer(body.referrer),
            body.utm_source, body.utm_medium, body.utm_campaign,
            body.deviceType, userAgent, body.language, body.timezone,
            country, city,
          ]
        );
        break;

      case 'pageview':
        await pool.query(
          'INSERT INTO page_views (session_id, path) VALUES ($1, $2)',
          [body.sessionId, body.path]
        );
        break;

      case 'event':
        await pool.query(
          'INSERT INTO events (session_id, event_name, event_data) VALUES ($1, $2, $3)',
          [body.sessionId, body.eventName, JSON.stringify(body.data ?? {})]
        );
        break;

      case 'session_end':
        await pool.query(
          'UPDATE sessions SET ended_at = now(), exit_path = $1 WHERE id = $2',
          [body.exitPath, body.sessionId]
        );
        break;

      default:
        return new Response(JSON.stringify({ error: 'unknown event type' }), { status: 400 });
    }

    return new Response(null, { status: 204 });
  } catch (err) {
    console.error('tracking error:', err);
    return new Response(JSON.stringify({ error: 'tracking failed' }), { status: 500 });
  }
};

// Serves this function at /api/track. If public/_redirects' catch-all
// SPA rule intercepts it first, add an explicit rule above it:
//   /api/track  /.netlify/functions/track  200
export const config: Config = {
  path: '/api/track',
};
