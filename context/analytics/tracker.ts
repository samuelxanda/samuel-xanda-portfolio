// lib/tracker.ts — visitor tracking for Samuel Xanda Portfolio
// First-party only, no cookies, no third-party scripts.
// Writes to Neon via netlify/functions/track.ts.

const ENDPOINT = '/api/track';

type DeviceType = 'mobile' | 'tablet' | 'desktop';

interface SessionStartPayload {
  type: 'session_start';
  visitorId: string;
  sessionId: string;
  entryPath: string;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  deviceType: DeviceType;
  language: string;
  timezone: string;
}

interface PageviewPayload {
  type: 'pageview';
  visitorId: string;
  sessionId: string;
  path: string;
}

interface EventPayload {
  type: 'event';
  sessionId: string;
  eventName: string;
  data: Record<string, unknown>;
}

interface SessionEndPayload {
  type: 'session_end';
  sessionId: string;
  exitPath: string;
}

type TrackingPayload =
  | SessionStartPayload
  | PageviewPayload
  | EventPayload
  | SessionEndPayload;

function getOrCreateId(storage: Storage, key: string): string {
  let id = storage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    storage.setItem(key, id);
  }
  return id;
}

function getUTMParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
  };
}

function getDeviceType(): DeviceType {
  const ua = navigator.userAgent;
  if (/tablet|ipad/i.test(ua)) return 'tablet';
  if (/mobi|android/i.test(ua)) return 'mobile';
  return 'desktop';
}

function send(payload: TrackingPayload, useBeacon = false): void {
  const body = JSON.stringify(payload);
  if (useBeacon && navigator.sendBeacon) {
    navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'application/json' }));
  } else {
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {}); // tracking failures should never break the app
  }
}

/**
 * Call once at app startup — e.g. a useEffect in App.tsx.
 */
export function initTracking(): void {
  const visitorId = getOrCreateId(localStorage, 'visitor_id');
  const sessionId = getOrCreateId(sessionStorage, 'session_id');
  const isNewSession = !sessionStorage.getItem('session_started');
  sessionStorage.setItem('session_started', '1');

  if (isNewSession) {
    send({
      type: 'session_start',
      visitorId,
      sessionId,
      entryPath: window.location.pathname,
      referrer: document.referrer || null,
      ...getUTMParams(),
      deviceType: getDeviceType(),
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
  }

  trackPageview(window.location.pathname);

  window.addEventListener('beforeunload', () => {
    send({ type: 'session_end', sessionId, exitPath: window.location.pathname }, true);
  });
}

/**
 * Call on route change — pair with useLocation() from react-router-dom.
 * On this site that means: once on initial mount ("/"), and again if
 * someone navigates to "/start-project".
 */
export function trackPageview(path: string): void {
  const visitorId = localStorage.getItem('visitor_id');
  const sessionId = sessionStorage.getItem('session_id');
  if (!visitorId || !sessionId) return;
  send({ type: 'pageview', visitorId, sessionId, path });
}

/**
 * Custom conversion events. Known event names used on this site:
 *   'hero_cta_click'         { target: 'projects' | 'contact' }                — Hero.tsx
 *   'tier_cta_click'         { tierId: string }                                — ServiceCard.tsx
 *   'inquiry_form_submitted' { tier: string }                                  — StartProject.tsx
 *   'contact_link_click'     { platform: 'linkedin'|'github'|'instagram'|'email'|'whatsapp' } — Contact.tsx
 */
export function trackEvent(eventName: string, data: Record<string, unknown> = {}): void {
  const sessionId = sessionStorage.getItem('session_id');
  if (!sessionId) return;
  send({ type: 'event', sessionId, eventName, data });
}
