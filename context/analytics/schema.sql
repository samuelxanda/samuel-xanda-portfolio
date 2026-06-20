-- Portfolio analytics schema (Neon Postgres)
-- Tailored for Samuel Xanda Portfolio

CREATE TABLE visitors (
  id UUID PRIMARY KEY,
  first_seen TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_seen TIMESTAMPTZ NOT NULL DEFAULT now(),
  visit_count INT NOT NULL DEFAULT 1
);

CREATE TABLE sessions (
  id UUID PRIMARY KEY,
  visitor_id UUID REFERENCES visitors(id),
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ended_at TIMESTAMPTZ,
  entry_path TEXT,
  exit_path TEXT,
  referrer TEXT,
  referrer_domain TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  device_type TEXT,
  user_agent TEXT,
  language TEXT,
  timezone TEXT,
  country TEXT,
  city TEXT
);

CREATE TABLE page_views (
  id BIGSERIAL PRIMARY KEY,
  session_id UUID REFERENCES sessions(id),
  path TEXT NOT NULL,
  viewed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- events.event_name values used in this project (see lib/tracker.ts):
--   hero_cta_click          { target: 'projects' | 'contact' }            -- Hero.tsx
--   tier_cta_click          { tierId: string }                            -- ServiceCard.tsx
--   inquiry_form_submitted  { tier: string }                              -- StartProject.tsx
--   contact_link_click      { platform: 'linkedin'|'github'|'instagram'|'email'|'whatsapp' } -- Contact.tsx
CREATE TABLE events (
  id BIGSERIAL PRIMARY KEY,
  session_id UUID REFERENCES sessions(id),
  event_name TEXT NOT NULL,
  event_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_sessions_started_at ON sessions(started_at);
CREATE INDEX idx_page_views_session ON page_views(session_id);
CREATE INDEX idx_page_views_path ON page_views(path);
CREATE INDEX idx_events_session ON events(session_id);
CREATE INDEX idx_events_name ON events(event_name);
